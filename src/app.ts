type ScreenId =
  | "boot-screen"
  | "onboarding-screen"
  | "dashboard-screen"
  | "briefing-screen"
  | "game-screen"
  | "result-screen";

type TabId = "leads" | "evidence" | "board" | "publish";
type ArchetypeId = "methodical" | "aggressive" | "networker";
type LeadId = "records" | "witness" | "bank" | "site";
type EvidenceCategory = "contract" | "money" | "witness" | "motive";

interface Archetype {
  name: string;
  icon: string;
  description: string;
}

interface Lead {
  id: LeadId;
  type: string;
  title: string;
  description: string;
  cost: number;
}

interface Evidence {
  id: string;
  title: string;
  description: string;
  type: string;
  category: EvidenceCategory;
  verified: boolean;
}

interface PersistedProfile {
  playerName: string;
  archetype: ArchetypeId;
  streak: number;
  reputation: number;
  completed: boolean;
}

interface GameState extends PersistedProfile {
  actions: number;
  maxActions: number;
  credibility: number;
  rivalProgress: number;
  elapsedSeconds: number;
  investigated: Set<LeadId>;
  evidence: Evidence[];
  falseLeadTaken: boolean;
  caseStarted: boolean;
}

const archetypes: Record<ArchetypeId, Archetype> = {
  methodical: {
    name: "Methodical",
    icon: "⌕",
    description: "You verify before you accuse. Your exposés carry weight.",
  },
  aggressive: {
    name: "Fast & Aggressive",
    icon: "ϟ",
    description: "You move before officials can bury the evidence.",
  },
  networker: {
    name: "Networker",
    icon: "⌘",
    description: "People trust you with what official records conceal.",
  },
};

const leads: Lead[] = [
  {
    id: "records",
    type: "DOCUMENT SEARCH",
    title: "Municipal records room",
    description: "Inspect the tender award, completion certificate, and payment approval.",
    cost: 2,
  },
  {
    id: "witness",
    type: "WITNESS INTERVIEW",
    title: "Maya Tamang",
    description: "The resident who first challenged the municipality's completion claim.",
    cost: 2,
  },
  {
    id: "bank",
    type: "FINANCIAL TRAIL",
    title: "Contractor payments",
    description: "Trace four transfers made after the final inspection was signed.",
    cost: 3,
  },
  {
    id: "site",
    type: "FIELD VERIFICATION",
    title: "Kalopani road site",
    description: "Compare the official progress photographs against the actual location.",
    cost: 2,
  },
];

const initialProfile: PersistedProfile = {
  playerName: "Sajha Reporter",
  archetype: "methodical",
  streak: 4,
  reputation: 82,
  completed: false,
};

const savedProfile = readProfile();
const state: GameState = {
  ...initialProfile,
  ...savedProfile,
  actions: 10,
  maxActions: 10,
  credibility: 50,
  rivalProgress: 12,
  elapsedSeconds: 0,
  investigated: new Set<LeadId>(),
  evidence: [],
  falseLeadTaken: false,
  caseStarted: false,
};

let timerId: number | undefined;
let toastTimer: number | undefined;

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing required element #${id}`);
  return element as T;
}

function all<T extends Element>(selector: string): T[] {
  return Array.from(document.querySelectorAll<T>(selector));
}

function readProfile(): Partial<PersistedProfile> {
  try {
    const raw = localStorage.getItem("parda-faas-profile");
    return raw ? (JSON.parse(raw) as Partial<PersistedProfile>) : {};
  } catch {
    return {};
  }
}

function saveProfile(): void {
  const profile: PersistedProfile = {
    playerName: state.playerName,
    archetype: state.archetype,
    streak: state.streak,
    reputation: state.reputation,
    completed: state.completed,
  };
  localStorage.setItem("parda-faas-profile", JSON.stringify(profile));
}

function setScreen(id: ScreenId): void {
  all<HTMLElement>(".screen").forEach((screen) => {
    screen.classList.toggle("active", screen.id === id);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setTab(id: TabId): void {
  all<HTMLButtonElement>(".game-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === id);
  });
  all<HTMLElement>(".tab-content").forEach((content) => {
    content.classList.toggle("active", content.id === `${id}-tab`);
  });
  if (id === "evidence") renderEvidence();
  if (id === "board") renderBoard();
  if (id === "publish") renderPublish();
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function applyProfile(): void {
  const archetype = archetypes[state.archetype];
  const playerInitials = initials(state.playerName) || "PF";

  byId("dashboard-name").textContent = `${state.playerName}.`;
  byId("leader-name").textContent = state.playerName;
  byId("leader-initials").textContent = playerInitials;
  byId("profile-btn").textContent = playerInitials;
  byId("preview-byline").textContent = state.playerName.toUpperCase();
  byId("result-name").textContent = state.playerName.toUpperCase();
  byId("method-name").textContent = archetype.name;
  byId("method-badge").textContent = archetype.icon;
  byId("method-description").textContent = archetype.description;
  byId("streak-value").textContent = String(state.streak);
  byId("reputation-value").textContent = String(state.reputation);
  byId("reputation-bar").style.width = `${Math.min(state.reputation, 100)}%`;

  const score = 2180 + Math.max(0, state.reputation - 82) * 10;
  byId("player-score").textContent = score.toLocaleString();
  byId("confidence-copy").textContent = state.completed
    ? "You broke your last case with verified evidence — top 10% this week."
    : "You have solved 8 of your last 10 cases — top 15% this week.";
}

function resetCase(): void {
  state.actions = state.maxActions;
  state.credibility = state.archetype === "methodical" ? 54 : 50;
  state.rivalProgress = 12;
  state.elapsedSeconds = 0;
  state.investigated.clear();
  state.evidence = [];
  state.falseLeadTaken = false;
  state.caseStarted = true;
  renderGame();
}

function beginCase(): void {
  if (!state.caseStarted || state.completed) resetCase();
  setScreen("game-screen");
  startClock();
}

function startClock(): void {
  if (timerId !== undefined) window.clearInterval(timerId);
  timerId = window.setInterval(() => {
    if (!byId("game-screen").classList.contains("active")) return;
    state.elapsedSeconds += 1;
    if (state.elapsedSeconds % 8 === 0 && state.rivalProgress < 88) {
      state.rivalProgress += 2;
      renderRace();
    }
    renderClock();
  }, 1000);
}

function renderClock(): void {
  const remaining = Math.max(0, 8 * 60 - state.elapsedSeconds);
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  byId("case-clock").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function effectiveCost(lead: Lead): number {
  if (state.archetype === "aggressive" && state.investigated.size === 0) {
    return Math.max(1, lead.cost - 1);
  }
  if (state.archetype === "networker" && lead.id === "witness") return 1;
  return lead.cost;
}

function renderLeads(): void {
  const grid = byId("lead-grid");
  grid.innerHTML = leads
    .map((lead) => {
      const done = state.investigated.has(lead.id);
      const cost = effectiveCost(lead);
      return `
        <button class="lead-card ${done ? "done" : ""}" data-lead="${lead.id}" ${done ? "disabled" : ""}>
          <span class="lead-type">${lead.type}</span>
          <span class="lead-status">${done ? "COMPLETE ✓" : "OPEN"}</span>
          <h3>${lead.title}</h3>
          <p>${lead.description}</p>
          <span class="lead-cost">${cost} ACTION${cost === 1 ? "" : "S"} · ${done ? "FILED" : "AVAILABLE"}</span>
        </button>`;
    })
    .join("");

  all<HTMLButtonElement>("[data-lead]").forEach((button) => {
    button.addEventListener("click", () => {
      const leadId = button.dataset.lead as LeadId;
      openLead(leadId);
    });
  });
}

function renderGame(): void {
  renderLeads();
  renderEvidence();
  renderBoard();
  renderMeters();
  renderRace();
  renderPublish();
  renderClock();
}

function renderMeters(): void {
  byId("credibility-value").textContent = String(state.credibility);
  byId("credibility-bar").style.width = `${state.credibility}%`;
  byId("credibility-bar").style.background =
    state.credibility >= 70 ? "var(--green)" : state.credibility >= 45 ? "var(--amber)" : "var(--red)";
  byId("credibility-label").textContent =
    state.credibility >= 85
      ? "Publication ready"
      : state.credibility >= 70
        ? "Credible case"
        : state.credibility >= 45
          ? "Unproven theory"
          : "Credibility at risk";

  byId("action-pips").innerHTML = Array.from({ length: state.maxActions }, (_, index) =>
    `<i class="action-pip ${index >= state.actions ? "used" : ""}"></i>`,
  ).join("");
  byId("evidence-count").textContent = String(state.evidence.length);
  byId("leads-count").textContent = String(leads.length - state.investigated.size);
}

function renderRace(): void {
  const playerProgress = Math.min(100, state.evidence.filter((item) => item.verified).length * 24);
  byId("you-race-bar").style.width = `${playerProgress}%`;
  byId("you-race-value").textContent = `${playerProgress}%`;
  byId("rival-race-bar").style.width = `${state.rivalProgress}%`;
  byId("rival-race-value").textContent = `${state.rivalProgress}%`;
  byId("dashboard-progress").style.width = `${Math.max(12, playerProgress)}%`;
}

function renderEvidence(): void {
  const locker = byId("evidence-locker");
  if (state.evidence.length === 0) {
    locker.innerHTML =
      '<div class="empty-locker">NO EVIDENCE FILED // FOLLOW A LEAD TO BEGIN</div>';
    return;
  }

  locker.innerHTML = state.evidence
    .map(
      (item) => `
        <article class="evidence-card ${item.verified ? "" : "false"}">
          <span class="evidence-type">${item.type}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <footer>
            <span>${item.category.toUpperCase()}</span>
            <span class="${item.verified ? "verified" : "unverified"}">
              ${item.verified ? "VERIFIED ✓" : "UNVERIFIED !"}
            </span>
          </footer>
        </article>`,
    )
    .join("");
}

function renderBoard(): void {
  const verifiedCategories = new Set(
    state.evidence.filter((item) => item.verified).map((item) => item.category),
  );
  const labels: Record<EvidenceCategory, string> = {
    contract: "RIGGED TENDER",
    money: "FAMILY TRANSFER",
    witness: "FALSE INSPECTION",
    motive: "PERSONAL BENEFIT",
  };

  all<HTMLElement>(".board-slot").forEach((slot) => {
    const category = slot.dataset.slot as EvidenceCategory;
    const filled = verifiedCategories.has(category);
    slot.classList.toggle("filled", filled);
    slot.innerHTML = filled
      ? `<span>✓ ${labels[category]}</span><b>${category.toUpperCase()}</b>`
      : `<span>?</span><b>${category.toUpperCase()}</b>`;
  });
}

function publishReadiness(): { verified: number; categories: number; ready: boolean } {
  const verified = state.evidence.filter((item) => item.verified).length;
  const categories = new Set(
    state.evidence.filter((item) => item.verified).map((item) => item.category),
  ).size;
  return {
    verified,
    categories,
    ready: state.credibility >= 70 && verified >= 3 && categories >= 3,
  };
}

function renderPublish(): void {
  const status = publishReadiness();
  const checks = [
    {
      pass: status.verified >= 3,
      title: "Three verified facts",
      detail: `${status.verified} verified item${status.verified === 1 ? "" : "s"} collected`,
    },
    {
      pass: status.categories >= 3,
      title: "Independent evidence types",
      detail: `${status.categories} of 4 case links established`,
    },
    {
      pass: state.credibility >= 70,
      title: "Editorial credibility",
      detail: `${state.credibility}/100 credibility score`,
    },
  ];

  byId("publish-checks").innerHTML = checks
    .map(
      (check) => `
        <div class="check-row ${check.pass ? "pass" : ""}">
          <i>${check.pass ? "✓" : "·"}</i>
          <span>${check.title}<small>${check.detail}</small></span>
        </div>`,
    )
    .join("");
  (byId("publish-btn") as HTMLButtonElement).disabled = !status.ready;
}

function addEvidence(evidence: Evidence, credibilityDelta: number): void {
  if (!state.evidence.some((item) => item.id === evidence.id)) {
    state.evidence.push(evidence);
  }
  state.credibility = Math.max(0, Math.min(100, state.credibility + credibilityDelta));
}

function spendActions(lead: Lead): boolean {
  const cost = effectiveCost(lead);
  if (state.actions < cost) {
    showToast("Not enough time. Publish what you can prove.");
    return false;
  }
  state.actions -= cost;
  state.rivalProgress = Math.min(95, state.rivalProgress + 8);
  return true;
}

function completeLead(leadId: LeadId): void {
  state.investigated.add(leadId);
  closeModal();
  renderGame();
  vibrate([35]);
  showToast("Evidence filed. The case is getting stronger.");

  if (state.investigated.size === 2 && !state.investigated.has("site")) {
    window.setTimeout(showCountermove, 650);
  }
}

function openLead(leadId: LeadId): void {
  const lead = leads.find((item) => item.id === leadId);
  if (!lead || state.investigated.has(leadId) || !spendActions(lead)) return;

  const renderers: Record<LeadId, () => string> = {
    records: recordsModal,
    witness: witnessModal,
    bank: bankModal,
    site: siteModal,
  };
  openModal(renderers[leadId]());
  bindLeadModal(leadId);
  renderMeters();
  renderRace();
}

function recordsModal(): string {
  return `
    <div class="modal-inner">
      <p class="eyebrow red">DOCUMENT SEARCH / ANCHOR WARNING</p>
      <h2>The first file names the obvious suspect.</h2>
      <p>The cover sheet blames a junior engineer. Inspect the payment table before accepting that story.</p>
      <div class="document">
        <h3>KALOPANI MUNICIPALITY — FINAL PAYMENT APPROVAL</h3>
        <table class="document-table">
          <tr><td>Contractor</td><td>Himal BuildWorks Pvt. Ltd.</td></tr>
          <tr><td>Completion</td><td>100%</td></tr>
          <tr><td>Inspection engineer</td><td>R. Shrestha</td></tr>
          <tr class="clue-text" data-document-clue><td>Authorizing official</td><td>H. B. Thapa</td></tr>
          <tr class="clue-text" data-document-clue><td>Bid competition</td><td>3 bids / same contact no.</td></tr>
          <tr><td>Final payment</td><td>NPR 47,840,000</td></tr>
        </table>
      </div>
      <p class="eyebrow">Tap the suspicious rows in the document.</p>
      <button class="primary-btn wide" data-records-finish disabled>File document evidence <span>→</span></button>
    </div>`;
}

function witnessModal(): string {
  return `
    <div class="modal-inner">
      <p class="eyebrow red">WITNESS INTERVIEW</p>
      <h2>Maya looks toward the municipal jeep.</h2>
      <p>“They came yesterday. They said I misunderstood where the road was supposed to be.”</p>
      <div class="choice-grid">
        <button class="choice-btn" data-witness-choice="patient">
          Show her your verified press credentials <small>BUILD TRUST</small>
        </button>
        <button class="choice-btn" data-witness-choice="pressure">
          Tell her this is the last chance to speak <small>FAST / HIGH RISK</small>
        </button>
        <button class="choice-btn" data-witness-choice="bribe">
          Offer NPR 2,000 for a signed statement <small>ETHICAL BREACH</small>
        </button>
      </div>
    </div>`;
}

function bankModal(): string {
  return `
    <div class="modal-inner">
      <p class="eyebrow red">FINANCIAL ANALYSIS / PATTERN TRAP</p>
      <h2>Four transfers. Only one pattern matters.</h2>
      <p>Coincidental repeating numbers are noise. Follow ownership, timing, and beneficiaries.</p>
      <div class="document">
        <h3>TRANSACTION SUMMARY — HIMAL BUILDWORKS</h3>
        <table class="document-table">
          <tr><td>11 May · Equipment Nepal</td><td>NPR 2,222,220</td></tr>
          <tr><td>13 May · Seto Consultancy</td><td>NPR 8,400,000</td></tr>
          <tr><td>14 May · Payroll batch</td><td>NPR 1,111,110</td></tr>
          <tr><td>16 May · HT Holdings</td><td>NPR 12,000,000</td></tr>
        </table>
      </div>
      <div class="choice-grid">
        <button class="choice-btn" data-bank-choice="numbers">
          Flag the repeating-number transactions <small>VISIBLE PATTERN</small>
        </button>
        <button class="choice-btn" data-bank-choice="ownership">
          Check who owns HT Holdings and Seto Consultancy <small>VERIFY BENEFICIARY</small>
        </button>
      </div>
    </div>`;
}

function siteModal(): string {
  return `
    <div class="modal-inner">
      <p class="eyebrow red">FIELD VERIFICATION</p>
      <h2>The official photograph is real. The location is not.</h2>
      <p>The completion report uses a photograph from another ward. Compare the landmark behind the excavator.</p>
      <div class="document">
        <h3>IMAGE VERIFICATION NOTES</h3>
        <table class="document-table">
          <tr><td>Official image GPS</td><td>27.9021° N, 85.6214° E</td></tr>
          <tr><td>Contract site GPS</td><td>27.8317° N, 85.7140° E</td></tr>
          <tr><td>Distance discrepancy</td><td>13.4 km</td></tr>
          <tr><td>Local inspection log</td><td>No visit recorded</td></tr>
        </table>
      </div>
      <div class="choice-grid">
        <button class="choice-btn" data-site-choice="verify">
          Archive GPS metadata and photograph the empty site <small>VERIFIED</small>
        </button>
        <button class="choice-btn" data-site-choice="publish">
          Post the empty road immediately to social media <small>UNVERIFIED RUSH</small>
        </button>
      </div>
    </div>`;
}

function bindLeadModal(leadId: LeadId): void {
  if (leadId === "records") {
    let found = 0;
    all<HTMLElement>("[data-document-clue]").forEach((row) => {
      row.addEventListener("click", () => {
        if (row.classList.contains("found")) return;
        row.classList.add("found");
        row.style.background = "rgba(230,166,55,.5)";
        found += 1;
        const finishButton = document.querySelector<HTMLButtonElement>("[data-records-finish]");
        if (finishButton && found === 2) finishButton.disabled = false;
      });
    });
    document.querySelector("[data-records-finish]")?.addEventListener("click", () => {
      addEvidence(
        {
          id: "tender",
          title: "Coordinated tender bids",
          description: "All three bidders used one contact number; the ward chair approved the winner.",
          type: "MUNICIPAL RECORD",
          category: "contract",
          verified: true,
        },
        state.archetype === "methodical" ? 17 : 14,
      );
      completeLead("records");
    });
  }

  if (leadId === "witness") {
    all<HTMLButtonElement>("[data-witness-choice]").forEach((button) => {
      button.addEventListener("click", () => resolveWitness(button.dataset.witnessChoice ?? ""));
    });
  }

  if (leadId === "bank") {
    all<HTMLButtonElement>("[data-bank-choice]").forEach((button) => {
      button.addEventListener("click", () => resolveBank(button.dataset.bankChoice ?? ""));
    });
  }

  if (leadId === "site") {
    all<HTMLButtonElement>("[data-site-choice]").forEach((button) => {
      button.addEventListener("click", () => resolveSite(button.dataset.siteChoice ?? ""));
    });
  }
}

function resolveWitness(choice: string): void {
  if (choice === "bribe") {
    addEvidence(
      {
        id: "tainted-statement",
        title: "Paid witness statement",
        description: "The account may be true, but payment makes it unusable under editorial review.",
        type: "WITNESS STATEMENT",
        category: "witness",
        verified: false,
      },
      -18,
    );
    showResolution(
      "They think your integrity can be bought—and now the witness thinks the same. Your credibility falls.",
      true,
      () => completeLead("witness"),
    );
    return;
  }

  const patient = choice === "patient";
  const bonus = state.archetype === "networker" ? 18 : patient ? 14 : 8;
  addEvidence(
    {
      id: "maya-testimony",
      title: "Inspection never happened",
      description: "Maya identifies the date officials staged photographs and confirms no engineer visited.",
      type: "RECORDED TESTIMONY",
      category: "witness",
      verified: true,
    },
    bonus,
  );
  showResolution(
    patient
      ? "Your credentials lower the risk for Maya. She gives a recorded, time-stamped statement."
      : "Pressure gets a short statement, but Maya refuses further questions.",
    false,
    () => completeLead("witness"),
  );
}

function resolveBank(choice: string): void {
  if (choice === "numbers") {
    state.falseLeadTaken = true;
    addEvidence(
      {
        id: "number-pattern",
        title: "Repeating payment figures",
        description: "The numbers look designed, but no beneficiary or project link supports the pattern.",
        type: "FINANCIAL THEORY",
        category: "money",
        verified: false,
      },
      -10,
    );
    showResolution(
      "A neat pattern is not proof. You circled the cluster after seeing it—the transfer is a red herring.",
      true,
      () => completeLead("bank"),
    );
    return;
  }

  addEvidence(
    {
      id: "family-transfer",
      title: "Payment to chair's family",
      description: "HT Holdings received NPR 12M and is owned by the ward chair's brother-in-law.",
      type: "BANK & COMPANY RECORDS",
      category: "money",
      verified: true,
    },
    state.archetype === "methodical" ? 18 : 15,
  );
  addEvidence(
    {
      id: "personal-benefit",
      title: "Hidden beneficial ownership",
      description: "Company filings connect the payment recipient directly to the approving official's family.",
      type: "OWNERSHIP RECORD",
      category: "motive",
      verified: true,
    },
    8,
  );
  showResolution(
    "Ownership records cut through the numerical noise. The public payment ends inside the chair's family.",
    false,
    () => completeLead("bank"),
  );
}

function resolveSite(choice: string): void {
  const rushed = choice === "publish";
  addEvidence(
    {
      id: "gps-proof",
      title: rushed ? "Unverified empty-road post" : "False completion photograph",
      description: rushed
        ? "The image creates attention but lacks metadata proving it is the contracted location."
        : "GPS metadata proves the official completion image was taken 13.4 km from the project.",
      type: "FIELD EVIDENCE",
      category: "contract",
      verified: !rushed,
    },
    rushed ? -8 : 14,
  );
  showResolution(
    rushed
      ? "The post spreads quickly, but your editor cannot verify the location. Speed costs credibility."
      : "The GPS mismatch proves the completion report was fabricated.",
    rushed,
    () => completeLead("site"),
  );
}

function showResolution(message: string, danger: boolean, onContinue: () => void): void {
  const content = byId("modal-content");
  content.innerHTML = `
    <div class="modal-inner">
      <p class="eyebrow ${danger ? "red" : ""}">${danger ? "CONSEQUENCE" : "BREAKTHROUGH"}</p>
      <h2>${danger ? "Your choice changed the case." : "A new link is verified."}</h2>
      <div class="modal-result ${danger ? "danger" : ""}">${message}</div>
      <button class="primary-btn wide" data-resolution-continue>File and continue <span>→</span></button>
    </div>`;
  document.querySelector("[data-resolution-continue]")?.addEventListener("click", onContinue);
}

function showCountermove(): void {
  if (!byId("game-screen").classList.contains("active")) return;
  openModal(`
    <div class="modal-inner">
      <p class="eyebrow red">OFFICIAL COUNTERMOVE</p>
      <h2>The records room is being cleared.</h2>
      <p>A municipal clerk reports that boxes are being loaded into an unmarked vehicle. The official is destroying evidence.</p>
      <div class="choice-grid">
        <button class="choice-btn" data-countermove="protect">
          Alert the district records officer <small>COST 1 ACTION / PROTECT FILES</small>
        </button>
        <button class="choice-btn" data-countermove="ignore">
          Stay on your current trail <small>RISK EVIDENCE LOSS</small>
        </button>
      </div>
    </div>`);
  vibrate([80, 50, 80]);

  all<HTMLButtonElement>("[data-countermove]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.countermove === "protect" && state.actions > 0) {
        state.actions -= 1;
        state.credibility = Math.min(100, state.credibility + 4);
        showToast("Records secured before the vehicle left.");
      } else {
        const vulnerableIndex = state.evidence.findIndex(
          (item) => item.id === "tender" && item.verified,
        );
        if (vulnerableIndex >= 0) {
          state.evidence[vulnerableIndex] = {
            ...state.evidence[vulnerableIndex]!,
            verified: false,
            description: "The original record was destroyed; only an unverified photograph remains.",
          };
          state.credibility = Math.max(0, state.credibility - 12);
          showToast("Evidence destroyed. Your copy is no longer independently verifiable.");
        } else {
          showToast("The official destroyed records before you reached them.");
        }
      }
      closeModal();
      renderGame();
    });
  });
}

function openModal(html: string): void {
  byId("modal-content").innerHTML = html;
  const backdrop = byId("modal-backdrop");
  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeModal(): void {
  const backdrop = byId("modal-backdrop");
  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

function showToast(message: string): void {
  const toast = byId("toast");
  toast.textContent = message;
  toast.classList.add("show");
  if (toastTimer !== undefined) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function vibrate(pattern: number | number[]): void {
  if ("vibrate" in navigator) navigator.vibrate(pattern);
}

function publishCase(): void {
  if (!publishReadiness().ready) return;
  if (timerId !== undefined) window.clearInterval(timerId);
  const reward = Math.max(420, 500 + state.credibility * 2 - state.elapsedSeconds);
  state.reputation = Math.min(100, state.reputation + 8);
  state.completed = true;
  saveProfile();

  byId("result-credibility").textContent = String(state.credibility);
  byId("result-rep").textContent = `+${reward}`;
  setScreen("result-screen");
  vibrate([50, 40, 110]);
}

function shareResult(): void {
  const text =
    `${state.playerName} exposed the Project Seto Bato ghost-road scheme with ` +
    `${state.credibility}% credibility in Parda Faas.`;
  if (navigator.share) {
    void navigator.share({ title: "Parda Faas — Breaking Investigation", text }).catch(() => undefined);
  } else if (navigator.clipboard) {
    void navigator.clipboard.writeText(text);
    showToast("Breaking investigation copied to clipboard.");
  } else {
    showToast("Share card ready: Project Seto Bato exposed.");
  }
}

function bindEvents(): void {
  byId("enter-btn").addEventListener("click", () => setScreen("onboarding-screen"));

  all<HTMLButtonElement>(".archetype-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.archetype = card.dataset.archetype as ArchetypeId;
      all(".archetype-card").forEach((item) => item.classList.remove("selected"));
      card.classList.add("selected");
      all<HTMLElement>(".selection-mark").forEach((mark) => {
        mark.textContent = mark.closest(".selected") ? "SELECTED" : "SELECT";
      });
    });
  });

  byId("begin-btn").addEventListener("click", () => {
    const input = byId<HTMLInputElement>("player-name");
    state.playerName = input.value.trim() || "Sajha Reporter";
    saveProfile();
    applyProfile();
    setScreen("dashboard-screen");
  });

  byId("open-case-btn").addEventListener("click", () => setScreen("briefing-screen"));
  byId("resume-case-btn").addEventListener("click", () => {
    if (state.caseStarted && !state.completed) beginCase();
    else setScreen("briefing-screen");
  });
  byId("start-investigation-btn").addEventListener("click", beginCase);
  all<HTMLElement>("[data-go-dashboard]").forEach((button) => {
    button.addEventListener("click", () => {
      closeModal();
      setScreen("dashboard-screen");
      applyProfile();
    });
  });

  all<HTMLButtonElement>(".game-tab").forEach((tab) => {
    tab.addEventListener("click", () => setTab(tab.dataset.tab as TabId));
  });

  byId("close-modal").addEventListener("click", closeModal);
  byId("modal-backdrop").addEventListener("click", (event) => {
    if (event.target === byId("modal-backdrop")) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  byId("publish-btn").addEventListener("click", publishCase);
  byId("share-btn").addEventListener("click", shareResult);
  byId("return-btn").addEventListener("click", () => {
    applyProfile();
    setScreen("dashboard-screen");
    showToast("Exposé added to your public investigator record.");
  });
  byId("profile-btn").addEventListener("click", () => {
    showToast(
      `${archetypes[state.archetype].name} investigator · ${state.reputation} reputation · ${state.streak}-day streak`,
    );
  });
}

function initialise(): void {
  const input = byId<HTMLInputElement>("player-name");
  input.value = state.playerName;
  all<HTMLButtonElement>(".archetype-card").forEach((card) => {
    const selected = card.dataset.archetype === state.archetype;
    card.classList.toggle("selected", selected);
    const marker = card.querySelector<HTMLElement>(".selection-mark");
    if (marker) marker.textContent = selected ? "SELECTED" : "SELECT";
  });
  applyProfile();
  renderGame();
  bindEvents();
}

initialise();
