const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const PALETTE = {
  orange: "#ff6b00",
  gold: "#f1c40f",
  red: "#c0392b",
  teal: "#0d7377",
  ink: "#17131b",
  cream: "#f5e9cf",
};

const characters = [
  {
    id: "balen", name: "Balen", nepali: "बालेन", role: "URBAN WARRIOR",
    archetype: "FAST & AGGRESSIVE", ability: "DEMO MODE", icon: "⚒",
    desc: "Smashes through traps and exposes nearby evidence.", quote: "“Files don't lie. People do.”",
    color: "#ff6b00", skin: "#b86f48", hair: "#171419", accent: "#202b31",
    stats: { speed: 5, intel: 3, integrity: 3 }, speed: 1.15, price: 0,
  },
  {
    id: "sudan", name: "Sudan Gurung", nepali: "सुदन गुरुङ", role: "FIELD INVESTIGATOR",
    archetype: "NETWORKER", ability: "NETWORK TAP", icon: "⌁",
    desc: "Reveals every hidden witness for ten seconds.", quote: "“Somebody always knows somebody.”",
    color: "#0d9f96", skin: "#c98358", hair: "#21171c", accent: "#114f52",
    stats: { speed: 3, intel: 5, integrity: 3 }, speed: 1.02, price: 350,
  },
  {
    id: "aasika", name: "Aasika Tamang", nepali: "आसिका तामाङ", role: "YOUTH ACTIVIST",
    archetype: "FAST & AGGRESSIVE", ability: "VIRAL POST", icon: "↗",
    desc: "Doubles the value of evidence for eight seconds.", quote: "“The truth travels faster when we push.”",
    color: "#ef476f", skin: "#c6815a", hair: "#24191d", accent: "#6e2647",
    stats: { speed: 4, intel: 3, integrity: 4 }, speed: 1.1, price: 250,
  },
  {
    id: "nikolas", name: "Nikolas Bhushal", nepali: "निकोलस भुषाल", role: "TECH ANALYST",
    archetype: "METHODICAL & THOROUGH", ability: "DATA DECRYPT", icon: "⌘",
    desc: "Instantly verifies one encrypted document.", quote: "“Noise has a pattern. So does fraud.”",
    color: "#6c63ff", skin: "#ad6a48", hair: "#13131b", accent: "#2d275c",
    stats: { speed: 2, intel: 5, integrity: 4 }, speed: .94, price: 550,
  },
  {
    id: "punya", name: "Punya Gautam", nepali: "पुण्य गौतम", role: "JOURNALIST",
    archetype: "FAST & AGGRESSIVE", ability: "BREAKING STORY", icon: "!",
    desc: "Freezes every official countermove for twelve seconds.", quote: "“If they are sweating, keep asking.”",
    color: "#e8432d", skin: "#bd7850", hair: "#23191a", accent: "#611b1d",
    stats: { speed: 5, intel: 4, integrity: 2 }, speed: 1.18, price: 450,
  },
  {
    id: "rishi", name: "Rishi Dhamala", nepali: "ऋषि धमला", role: "TV ANCHOR",
    archetype: "NETWORKER", ability: "LIVE BROADCAST", icon: "◉",
    desc: "Reveals the most credible evidence trail.", quote: "“The nation wants an answer—now!”",
    color: "#e7b416", skin: "#b56e49", hair: "#19151a", accent: "#684f0f",
    stats: { speed: 3, intel: 4, integrity: 3 }, speed: 1.04, price: 650,
  },
  {
    id: "mahabir", name: "Mahabir Pun", nepali: "महावीर पुन", role: "CALM INNOVATOR",
    archetype: "METHODICAL & THOROUGH", ability: "MOUNTAIN PATIENCE", icon: "△",
    desc: "Restores integrity and blocks bribe pressure.", quote: "“Slow work can still move mountains.”",
    color: "#43aa8b", skin: "#a76545", hair: "#d8d0c4", accent: "#245a4b",
    stats: { speed: 2, intel: 4, integrity: 5 }, speed: .92, price: 800,
  },
];

const levels = [
  {
    number: 0, label: "TUTORIAL", title: "The Missing Ward File", official: "Ward Secretary",
    location: "WARD OFFICE · KATHMANDU", difficulty: "GUIDED",
    blurb: "Learn the newsroom craft. This case cannot go cold.",
    story: "₹20 lakh allocated. The public toilet exists only on a stamped invoice.",
    note: "A clean case begins with two different kinds of proof. Find the document, then speak to the witness.",
    duration: 240, needed: 3, weather: "sunset", faction: "Bureaucracy", scene: "linear-gradient(145deg,#9f5730,#2b4051)",
    evidence: ["Stamped budget sheet", "Empty construction site", "Caretaker testimony"],
  },
  {
    number: 1, label: "CASE 01", title: "The Ghost Road", official: "Ward Councillor",
    location: "WARD 09 · KATHMANDU", difficulty: "EASY",
    blurb: "Two crore rupees. Zero metres of road. Follow the receipts.",
    story: "A road completed on paper has left schoolchildren walking through mud.",
    note: "The contractor invoice, the site photograph, and independent testimony must agree before publication.",
    duration: 190, needed: 5, weather: "sunset", faction: "Syndicate", scene: "linear-gradient(145deg,#c86e32,#344d56)",
    evidence: ["Budget allocation", "Ghost contractor invoice", "Broken road photograph", "Parent testimony", "Ward stamp mismatch"],
  },
  {
    number: 2, label: "CASE 02", title: "The Mayor’s Motorcade", official: "Municipality Mayor",
    location: "MUNICIPALITY OFFICE", difficulty: "MEDIUM",
    blurb: "The first clue is loud, warm—and planted. Question the anchor.",
    story: "Drainage funds vanished as three new official vehicles arrived.",
    note: "A convincing claim is not necessarily a credible one. Verify the procurement date against the treasury release.",
    duration: 175, needed: 5, weather: "cloud", faction: "Cartel", scene: "linear-gradient(145deg,#536b78,#151f2d)",
    evidence: ["Treasury release", "Vehicle registry", "Procurement ledger", "Engineer testimony", "Supplier connection"],
  },
  {
    number: 3, label: "CASE 03", title: "Smoke in the Ledger", official: "District Chief",
    location: "DISTRICT OFFICE", difficulty: "HARD",
    blurb: "Files burn. Numbers whisper. The quiet bureaucrat knows why.",
    story: "A relief fund was divided between companies sharing one phone number.",
    note: "Do not mistake nervousness for guilt. Trace shared identifiers across the financial documents.",
    duration: 160, needed: 6, weather: "storm", faction: "Bureaucracy", scene: "linear-gradient(145deg,#635f67,#18212c)",
    evidence: ["Relief fund table", "Duplicate phone number", "Company register", "Archived tender", "Clerk testimony", "Transfer order"],
  },
  {
    number: 4, label: "CASE 04", title: "The Marble Promise", official: "Province Minister",
    location: "PROVINCE ASSEMBLY", difficulty: "VERY HARD",
    blurb: "Fake evidence shines. A cheap envelope tests what your name costs.",
    story: "A hospital wing became an assembly hall renovation.",
    note: "Cross-check every glowing lead. Reject interference and preserve a mixed evidence trail.",
    duration: 150, needed: 6, weather: "night", faction: "Syndicate", scene: "linear-gradient(145deg,#28364c,#251624)",
    evidence: ["Hospital grant", "Assembly contract", "Architect plan", "Patient testimony", "Bank transfer", "Leaked minister wiretap"],
  },
  {
    number: 5, label: "CASE 05", title: "The Cabinet Web", official: "Cabinet Minister",
    location: "SINGHA DURBAR", difficulty: "EXPERT",
    blurb: "Every trick, every ally, every missing receipt. Break the whole network.",
    story: "An empty school, a vanished budget, and a shell network reaching the cabinet.",
    note: "Build a complete chain: financial trail, witness, leaked document, and digital record. Coincidence is not proof.",
    duration: 140, needed: 7, weather: "cold", faction: "Cartel", scene: "linear-gradient(145deg,#142b3c,#191421)",
    evidence: ["School allocation", "Shell company trail", "Leaked memorandum", "Teacher testimony", "Cabinet calendar", "Wire transfer", "Server metadata"],
  },
];

const caseTests = {
  0: {
    document: {
      type: "INVOICE AUTHENTICATION", title: "Which line proves the invoice is impossible?",
      copy: "The toilet was invoiced before the ward approved construction. Select the date that breaks the timeline.",
      rows: [["Ward approval", "18 Jestha"], ["Supplier invoice", "04 Jestha"], ["Site inspection", "27 Jestha"], ["Payment release", "29 Jestha"]],
      correct: 1, hint: "Approval must happen before a supplier can legally invoice the ward.",
      success: "The invoice predates approval by fourteen days.",
    },
    witness: {
      title: "Give the caretaker a safe way to verify.", copy: "“I unlock this plot every morning, but I cannot risk being named in your first story.”",
      options: [
        ["1 · DEMAND A NAME", "“No name, no quote. Decide now.”"],
        ["2 · OFFER ANONYMITY", "“Describe what you saw. We will withhold your identity and verify it independently.”"],
        ["3 · WRITE IT FOR THEM", "“Sign the statement we already prepared.”"],
      ],
      correct: 1, hint: "Protect the source while leaving their account open to independent verification.",
      success: "The caretaker describes an empty site and agrees to an anonymous follow-up.",
    },
    photo: { title: "The invoice says: “Construction complete.”", copy: "Find the three signs that this is still an unused site.", month: "EMPTY", hint: "Inspect the standing water, unused materials, and missing structure." },
    digital: { title: "Unlock the ward scanner log.", copy: "Enter the access trail shown by the scanner.", sequence: ["W", "A", "D", "S"], hint: "Follow the displayed keys from left to right." },
  },
  1: {
    document: {
      type: "CONTRACT CROSS-CHECK", title: "Find the contractor identity that does not match.",
      copy: "Three records name the registered road builder. One ward entry names a different company.",
      rows: [["Tender award", "Himal Roadworks"], ["Tax certificate", "Himal Roadworks"], ["Ward payment", "Summit Exports"], ["Bank beneficiary", "Himal Roadworks"]],
      correct: 2, hint: "Compare the legal entity, not the amount. Three records should name the same beneficiary.",
      success: "The ward paid Summit Exports instead of the awarded contractor.",
    },
    witness: {
      title: "Test the parent’s account without leading them.", copy: "“My children still walk through mud. Everyone says the road budget was stolen.”",
      options: [
        ["1 · ASK FOR OBSERVATION", "“What did you personally see, and on which dates?”"],
        ["2 · CONFIRM THE RUMOUR", "“So the councillor stole it—you agree?”"],
        ["3 · PROMISE AN ARREST", "“Speak now and the councillor will be jailed tonight.”"],
      ],
      correct: 0, hint: "A credible interview separates what the witness saw from what the neighbourhood believes.",
      success: "The parent provides dated observations without repeating the rumour as fact.",
    },
    photo: { title: "The councillor says: “Finished in December.”", copy: "Find three details showing the photo came from the July monsoon.", month: "JUL", hint: "Check the weather, captured date, and direction of light." },
    digital: { title: "Trace the ward stamp history.", copy: "Repeat the audit key to reveal who altered the completion record.", sequence: ["D", "W", "S", "A", "D"], hint: "Start with the highlighted key and move left to right." },
  },
  2: {
    document: {
      type: "PROCUREMENT TIMELINE", title: "Which event happened before funding existed?",
      copy: "The mayor says the drainage release paid for the vehicles. One date makes that explanation impossible.",
      rows: [["Vehicle deposit", "03 Baisakh"], ["Council approval", "11 Baisakh"], ["Treasury release", "19 Baisakh"], ["Vehicle delivery", "28 Baisakh"]],
      correct: 0, hint: "Look for a purchase commitment made before council approval and treasury release.",
      success: "The vehicle deposit was paid sixteen days before the treasury released funds.",
    },
    witness: {
      title: "Separate the engineer’s facts from suspicion.", copy: "“They told me to certify drains I never inspected. I suspect the motorcade was already ordered.”",
      options: [
        ["1 · ASK ABOUT THE MAYOR", "“Did the mayor personally threaten you?”"],
        ["2 · GET THE CERTIFICATE TRAIL", "“Show us the request, your refusal, and who received it.”"],
        ["3 · GO LIVE IMMEDIATELY", "“Repeat the motorcade claim on camera right now.”"],
      ],
      correct: 1, hint: "Ask for the document trail the engineer directly handled; do not turn suspicion into testimony.",
      success: "The engineer supplies the certification request and a timestamped refusal.",
    },
    digital: { title: "Decrypt the vehicle registry query.", copy: "Enter the registry access path before the session expires.", sequence: ["A", "S", "S", "D", "W"], hint: "Repeated keys are intentional; enter every symbol in order." },
  },
  3: {
    document: {
      type: "SHARED IDENTIFIER TEST", title: "Which record links the ‘separate’ companies?",
      copy: "The relief bidders use different names. Find the supposedly unique field they secretly share.",
      rows: [["Everest Relief", "PO Box 445"], ["Himal Supply", "PO Box 445"], ["Janata Works", "PO Box 901"], ["District Store", "PO Box 118"]],
      correct: 1, hint: "Compare contact identifiers across bidders. A repeated private mailbox can reveal common control.",
      success: "Himal Supply shares Everest Relief’s mailbox despite claiming separate ownership.",
    },
    witness: {
      title: "Let the clerk correct the record.", copy: "“I copied the bidder details, but my supervisor changed the register after the fire.”",
      options: [
        ["1 · SECURE THE ORIGINAL", "“Can you identify your original entry and explain the later change?”"],
        ["2 · ACCUSE THE CLERK", "“You altered it, so you are part of the fraud.”"],
        ["3 · OFFER CASH", "“We will pay if you hand over the register.”"],
      ],
      correct: 0, hint: "Nervousness is not guilt. Ask the clerk to distinguish their work from the altered entry.",
      success: "The clerk identifies the original handwriting and the supervisor’s later amendment.",
    },
    digital: { title: "Recover the burned registry index.", copy: "Follow the archive terminal’s recovery route.", sequence: ["S", "D", "W", "A", "S", "D"], hint: "The sequence is longer in this case; accuracy matters more than speed." },
  },
  4: {
    document: {
      type: "RESTRICTED-FUND TEST", title: "Which payment violates the hospital grant?",
      copy: "The grant permits clinical construction only. Select the beneficiary outside that purpose.",
      rows: [["Hospital foundation", "Rs. 1.20 crore"], ["Medical gas system", "Rs. 38 lakh"], ["Assembly marble", "Rs. 25 lakh"], ["Patient lift", "Rs. 17 lakh"]],
      correct: 2, hint: "Do not hunt for the largest number. Find the expense that serves the assembly rather than patients.",
      success: "A hospital-restricted account paid for assembly marble.",
    },
    witness: {
      title: "Protect the patient before asking for proof.", copy: "“My surgery was delayed when the new wing stopped. The minister’s office keeps calling my family.”",
      options: [
        ["1 · RECORD SECRETLY", "“Keep talking; the camera is already running.”"],
        ["2 · ASK FOR A PUBLIC ATTACK", "“Name the minister and accuse him directly.”"],
        ["3 · AGREE ON SAFE TERMS", "“Choose off-record, anonymous, or named. Then show us the delay notice.”"],
      ],
      correct: 2, hint: "Consent comes before evidence gathering, especially when retaliation is credible.",
      success: "The patient chooses anonymity and provides the hospital’s dated delay notice.",
    },
    digital: { title: "Trace the grant account permissions.", copy: "Repeat the bank audit route to identify the override.", sequence: ["W", "D", "A", "A", "S", "W"], hint: "Watch for the doubled A in the middle of the audit route." },
  },
  5: {
    document: {
      type: "BENEFICIARY NETWORK", title: "Which field reaches the cabinet account?",
      copy: "Company names change across transfers. Select the stable beneficiary identifier.",
      rows: [["Horizon Development", "Acct. 0091-KTM"], ["Janasewa Education", "Acct. 4410-PKR"], ["National School Trust", "Acct. 7822-BKT"], ["Cabinet Events Unit", "Acct. 1034-KTM"]],
      correct: 0, hint: "Shell names can change. Account identifiers are harder to disguise across the transfer chain.",
      success: "Horizon Development routes directly to the cabinet-linked account 0091-KTM.",
    },
    witness: {
      title: "Corroborate the teacher without exposing them.", copy: "“The school is empty, but payroll lists staff I have never met. Cabinet visitors came after dark.”",
      options: [
        ["1 · PUBLISH THEIR PHOTO", "“A face will make the story impossible to ignore.”"],
        ["2 · VERIFY INDEPENDENTLY", "“Give us dates and roles; we will check payroll and calendar records before quoting you.”"],
        ["3 · ASK FOR SPECULATION", "“Which cabinet minister do you think controls it?”"],
      ],
      correct: 1, hint: "Build a checkable trail from dates and records instead of asking the witness to guess.",
      success: "The teacher’s dates align with payroll and cabinet calendar records.",
    },
    digital: { title: "Rebuild the deleted server route.", copy: "Enter the seven-node metadata path before it is overwritten.", sequence: ["D", "S", "A", "W", "D", "D", "S"], hint: "This expert trace has seven nodes and repeats D near the end." },
  },
  6: {
    document: {
      type: "TIP-LINE FACT CHECK", title: "Which record independently confirms the anonymous tip?",
      copy: "A tip is a lead, not proof. Select the record created outside the source’s account.",
      rows: [["Anonymous transcript", "Caller claim"], ["Payroll ledger", "Six paid names"], ["Social repost", "Unverified"], ["Campaign leaflet", "Undated"]],
      correct: 1, hint: "Choose an official record that can stand even if the anonymous caller disappears.",
      success: "The payroll ledger independently confirms the tip’s central claim.",
    },
    witness: {
      title: "Verify a local source under deadline.", copy: "“I can confirm the building stays locked, but only if this call cannot be traced to me.”",
      options: [
        ["1 · MINIMIZE COLLECTION", "“No name or recording. Give us dates we can verify on location.”"],
        ["2 · REQUIRE A RECORDING", "“We cannot use this unless the whole call is saved.”"],
        ["3 · OFFER A REWARD", "“A badge is yours if the claim helps us publish.”"],
      ],
      correct: 0, hint: "Collect only what the story needs and verify the observable facts separately.",
      success: "The source gives checkable dates without surrendering identifying details.",
    },
    digital: { title: "Verify the tip-line timestamp.", copy: "Enter the rotating daily verification key.", sequence: ["W", "S", "D", "A", "W"], hint: "Use the sequence shown; today’s key will differ from campaign cases." },
  },
  7: {
    document: {
      type: "MANIFEST CONSISTENCY", title: "Which agency record breaks the cargo story?",
      copy: "Four agencies signed the manifest. One scanner result makes the declared weight impossible.",
      rows: [["Cargo manifest", "1,240 kg"], ["Customs entry", "1,240 kg"], ["X-ray estimate", "2,080 kg"], ["Airline load sheet", "1,240 kg"]],
      correct: 2, hint: "Compare independently measured weight with the copied declaration.",
      success: "The scanner measured 840 kg more than every signed manifest.",
    },
    witness: {
      title: "Coordinate a safe squad interview.", copy: "“I handled the baggage, but four agencies can identify me from one operational detail.”",
      options: [
        ["1 · SHARE WITH THE SQUAD", "“Tell every investigator now so we can move faster.”"],
        ["2 · COMPARTMENTALIZE", "“Give the editor the identifying detail; the squad receives only what each role needs.”"],
        ["3 · ASK ON THE TARMAC", "“Point out the officers while they are still nearby.”"],
      ],
      correct: 1, hint: "In a shared investigation, source protection means limiting who receives identifying details.",
      success: "The editor verifies the identity while the squad works from redacted facts.",
    },
    digital: { title: "Trace the flight-path server log.", copy: "Enter the shared squad checksum in order.", sequence: ["A", "D", "W", "S", "A", "S"], hint: "Each node represents one agency handoff; do not skip repeats." },
  },
};

const appState = {
  character: Number(localStorage.getItem("pardaSelectedCharacter") || 0),
  level: 0,
  unlocked: Number(localStorage.getItem("pardaUnlocked") || 1),
  solved: Number(localStorage.getItem("pardaSolved") || 0),
  best: Number(localStorage.getItem("pardaBest") || 0),
  profileCred: Number(localStorage.getItem("pardaCred") || 120),
  xp: Number(localStorage.getItem("pardaXP") || 0),
  caseRatings: (() => {
    try {
      const saved = JSON.parse(localStorage.getItem("pardaCaseRatings") || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch {
      return {};
    }
  })(),
  ownedCharacters: (() => {
    try {
      const saved = JSON.parse(localStorage.getItem("pardaOwnedCharacters") || '["balen"]');
      return new Set(Array.isArray(saved) ? ["balen", ...saved] : ["balen"]);
    } catch {
      return new Set(["balen"]);
    }
  })(),
  streak: 1,
};

if (!characters[appState.character] || !appState.ownedCharacters.has(characters[appState.character].id)) {
  appState.character = 0;
}

const campaign = (() => {
  const defaults = {
    heat: { Syndicate: 0, Bureaucracy: 0, Cartel: 0 },
    revenge: [],
    smear: 0,
    karma: 0,
    weakened: [],
    badges: [],
    dailyDate: "",
    dailyStreak: 0,
  };
  try {
    const saved = JSON.parse(localStorage.getItem("pardaCampaign") || "{}");
    return { ...defaults, ...saved, heat: { ...defaults.heat, ...(saved.heat || {}) } };
  } catch {
    return defaults;
  }
})();

function saveCampaign() {
  localStorage.setItem("pardaCampaign", JSON.stringify(campaign));
}

function localDateKey() {
  return new Date().toLocaleDateString("en-CA");
}

const audioEngine = {
  context: null,
  master: null,
  musicClock: 0,
  beat: 0,
  musicMuted: false,
  userMuted: localStorage.getItem("pardaSoundMuted") === "true",
  volume: Math.max(0, Math.min(1, Number(localStorage.getItem("pardaSoundVolume") || .65))),

  start() {
    if (!this.context) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        this.updateControl("unsupported");
        return false;
      }
      this.context = new AudioContextClass();
      this.master = this.context.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === "suspended") this.context.resume().then(() => this.updateControl());
    this.applyVolume();
    this.musicMuted = false;
    this.updateControl();
    return true;
  },

  applyVolume() {
    if (!this.context || !this.master) return;
    const target = this.userMuted ? .0001 : Math.max(.0001, this.volume);
    this.master.gain.cancelScheduledValues(this.context.currentTime);
    this.master.gain.setTargetAtTime(target, this.context.currentTime, .018);
  },

  toggle() {
    if (!this.context) {
      this.userMuted = false;
      this.start();
      this.okay();
    } else {
      this.userMuted = !this.userMuted;
      this.applyVolume();
      if (!this.userMuted) this.okay();
    }
    localStorage.setItem("pardaSoundMuted", String(this.userMuted));
    this.updateControl();
  },

  setVolume(percent) {
    this.volume = Math.max(0, Math.min(1, Number(percent) / 100));
    this.userMuted = this.volume === 0;
    localStorage.setItem("pardaSoundVolume", String(this.volume));
    localStorage.setItem("pardaSoundMuted", String(this.userMuted));
    if (!this.context && this.volume > 0) this.start();
    this.applyVolume();
    this.updateControl();
  },

  updateControl(state = "") {
    const control = $("#audio-control");
    const label = $("#sound-label");
    const icon = $("#sound-icon");
    const slider = $("#sound-volume");
    if (!control || !label || !icon || !slider) return;
    control.classList.toggle("muted", this.userMuted);
    control.classList.toggle("unsupported", state === "unsupported");
    slider.value = Math.round(this.volume * 100);
    if (state === "unsupported") {
      icon.textContent = "⚠";
      label.textContent = "AUDIO UNSUPPORTED";
    } else if (!this.context) {
      icon.textContent = "🔊";
      label.textContent = "ENABLE SOUND";
    } else if (this.userMuted) {
      icon.textContent = "🔇";
      label.textContent = "SOUND OFF";
    } else {
      icon.textContent = "🔊";
      label.textContent = `SOUND ${Math.round(this.volume * 100)}%`;
    }
    $("#sound-toggle")?.setAttribute("aria-pressed", String(!this.userMuted && Boolean(this.context)));
  },

  tone(frequency, duration = .08, volume = .05, type = "sine", endFrequency = frequency, delay = 0) {
    if (!this.context || !this.master) return;
    const now = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(30, endFrequency), now + duration);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(.0002, volume), now + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + .02);
  },

  noise(duration = .07, volume = .025, delay = 0) {
    if (!this.context || !this.master) return;
    const length = Math.max(1, Math.floor(this.context.sampleRate * duration));
    const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();
    filter.type = "highpass";
    filter.frequency.value = 2800;
    gain.gain.value = volume;
    source.buffer = buffer;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    const now = this.context.currentTime + delay;
    source.start(now);
  },

  updateMusic(dt, stage) {
    if (!this.context || this.musicMuted) return;
    const intervals = [.68, .42, .27];
    this.musicClock += dt;
    if (this.musicClock < intervals[stage]) return;
    this.musicClock = 0;
    this.beat++;
    const bass = [82.4, 92.5, 110, 98][this.beat % 4];
    this.tone(bass, stage === 2 ? .18 : .28, .032, "triangle", bass * .96);
    if (stage >= 1) {
      if (this.beat % 2 === 0) this.tone(64, .1, .055, "sine", 38);
      this.noise(.045, stage === 2 ? .026 : .017);
    }
    if (stage === 2) {
      this.noise(.025, .016, intervals[stage] / 2);
      this.tone(220 + (this.beat % 3) * 27, .055, .012, "square");
    }
  },

  clue(comboCount = 1) {
    const frequency = 520 * Math.pow(1.17, Math.min(5, comboCount - 1));
    this.tone(frequency, .14, .08, "sine", frequency * 1.5);
    this.tone(frequency * 1.5, .1, .035, "triangle", frequency * 1.8, .035);
  },

  uiSelect() {
    this.tone(330, .065, .07, "square", 440);
    this.tone(510, .055, .035, "triangle", 620, .035);
  },

  roomEnter() {
    this.tone(165, .13, .075, "triangle", 260);
    this.tone(330, .15, .06, "sine", 520, .075);
    this.noise(.045, .018, .04);
  },

  caseSelected() {
    this.tone(220, .1, .07, "square", 330);
    this.tone(440, .13, .055, "triangle", 660, .065);
    this.tone(660, .12, .04, "sine", 880, .13);
  },

  okay() {
    this.tone(440, .07, .045, "sine", 660);
    this.tone(660, .1, .035, "sine", 880, .055);
  },

  characterSelected() {
    this.tone(185, .12, .05, "triangle", 260);
    this.tone(370, .1, .035, "sine", 440, .07);
  },

  purchase() {
    [392, 523.3, 659.3, 784].forEach((frequency, index) =>
      this.tone(frequency, .18, .055, "triangle", frequency * 1.03, index * .075));
    this.noise(.08, .025, .28);
  },

  puzzleCorrect() {
    this.tone(523.3, .09, .06, "sine", 659.3);
    this.tone(659.3, .12, .055, "sine", 987.8, .08);
  },

  puzzleIncorrect() {
    this.tone(210, .13, .055, "sawtooth", 125);
    this.tone(145, .18, .04, "square", 90, .08);
  },

  jump() {
    this.tone(210, .11, .035, "square", 520);
  },

  land(impact = 1) {
    this.tone(92, .09, .045 * impact, "sine", 48);
    this.noise(.055, .025 * impact);
  },

  interact() {
    this.tone(360, .055, .028, "triangle", 470);
    this.tone(540, .06, .02, "sine", 610, .045);
  },

  shield() {
    this.tone(280, .22, .045, "sine", 980);
    this.tone(560, .28, .03, "triangle", 1120, .03);
  },

  special() {
    this.tone(165, .22, .055, "sawtooth", 330);
    this.tone(440, .26, .045, "triangle", 880, .06);
  },

  warning() {
    this.tone(740, .12, .045, "square", 620);
    this.tone(740, .12, .045, "square", 620, .18);
  },

  boardLink(valid = true) {
    if (valid) {
      this.tone(430, .07, .04, "triangle", 590);
      this.tone(650, .09, .03, "sine", 760, .055);
    } else {
      this.puzzleIncorrect();
    }
  },

  bubblePop() {
    this.tone(180, .16, .065, "sine", 760);
    this.noise(.09, .045, .04);
  },

  outmaneuvered() {
    this.tone(260, .22, .05, "triangle", 150);
    this.tone(165, .35, .045, "sawtooth", 72, .16);
  },

  obstacle() {
    this.noise(.1, .07);
    this.tone(105, .16, .08, "sawtooth", 58);
  },

  credibilityLoss() {
    this.tone(480, .18, .055, "triangle", 170);
    this.tone(240, .2, .035, "sawtooth", 105, .07);
  },

  caseEnd() {
    [261.6, 329.6, 392, 523.3].forEach((frequency, index) =>
      this.tone(frequency, .5, .04, "triangle", frequency * 1.01, index * .06));
  },

  credibilityTick(value) {
    this.tone(720 + (value % 12) * 18, .025, .018, "square");
  },

  bribeReject() {
    this.noise(.11, .045);
    this.tone(1050, .23, .09, "sawtooth", 3100);
    this.tone(2100, .32, .045, "sine", 1450, .035);
  },

  stamp() {
    this.tone(95, .18, .13, "sine", 42);
    this.noise(.12, .07);
  },

  silence() {
    this.musicMuted = true;
    this.musicClock = 0;
    if (this.context && this.master) {
      this.master.gain.cancelScheduledValues(this.context.currentTime);
      this.master.gain.setTargetAtTime(.0001, this.context.currentTime, .008);
    }
  },

  typewriter() {
    this.applyVolume();
    for (let i = 0; i < 11; i++) {
      this.tone(680 + (i % 3) * 90, .025, .035, "square", 540, i * .052);
      if (i % 2 === 0) this.noise(.018, .018, i * .052);
    }
  },

  crowd() {
    if (!this.context || !this.master) return;
    for (let i = 0; i < 14; i++) {
      this.tone(180 + Math.random() * 330, .35 + Math.random() * .45, .018, "sawtooth", 260 + Math.random() * 380, Math.random() * .28);
    }
    this.noise(.8, .055);
    [261.6, 329.6, 392].forEach((frequency, index) => this.tone(frequency, .75, .04, "triangle", frequency * 1.02, .08 + index * .025));
  },
};

function seededDailyTip() {
  const date = localDateKey();
  const seed = [...date].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const tips = [
    ["Ghost Teachers in Pokhara", "Payroll records list six teachers at a school where only two have ever arrived.", "Bureaucracy"],
    ["The Vanishing Health Post", "A mountain health post received medicine funds for a building that remains locked.", "Syndicate"],
    ["Birgunj Customs After Dark", "Three cargo manifests changed weight after midnight clearance.", "Cartel"],
    ["The Paper Bridge of Dharan", "A completed bridge appears in the municipal ledger—but not across the river.", "Bureaucracy"],
  ];
  const [title, story, faction] = tips[seed % tips.length];
  return {
    number: 6, label: "DAILY TIP", title, official: "Tip-Line Target",
    location: "FIELD DESK · NEPAL", difficulty: "DAILY",
    blurb: story, story, note: "You have two minutes. Verify a mixed trail and protect the source.",
    duration: 120, needed: 4, weather: ["sunset", "cloud", "storm"][seed % 3],
    faction, daily: true, scene: "linear-gradient(145deg,#5c3850,#1f3545)",
    evidence: ["Anonymous tip transcript", "Payroll ledger", "Location photograph", "Local witness testimony"],
  };
}

const squadRaid = {
  number: 7, label: "FEDERAL RAID", title: "The Airport Smuggling Ring", official: "Federal Logistics Network",
  location: "TRIBHUVAN INTERNATIONAL AIRPORT", difficulty: "SQUAD",
  blurb: "A multi-tier smuggling network spans customs, cargo, and cabinet clearances.",
  story: "Midnight cargo moved through a sealed customs lane with four agencies signing the same false manifest.",
  note: "Divide the work. Your squad shares one timer, integrity pool, and evidence board.",
  duration: 210, needed: 7, weather: "night", faction: "Cartel", squad: true,
  scene: "linear-gradient(145deg,#24344b,#171522)",
  evidence: ["Cargo manifest", "Customs gate photograph", "Scanner metadata", "Baggage handler testimony", "Shell importer ledger", "Ministerial clearance", "Flight-path server log"],
};

function getPerks() {
  return {
    puzzleTime: Math.min(5, Math.floor(appState.xp / 250)),
    shieldSpeed: appState.xp >= 400 ? 1.2 : 1,
    startingIntegrity: appState.xp >= 700 ? 8 : 0,
  };
}

function avatarSVG(character, full = false) {
  const c = character;
  const height = full ? 390 : 60;
  const width = full ? 260 : 60;
  return `<svg viewBox="0 0 260 390" width="100%" height="100%" aria-label="${c.name} cartoon portrait">
    <ellipse cx="130" cy="373" rx="90" ry="15" fill="rgba(0,0,0,.25)"/>
    <path d="M66 371 L78 232 Q82 202 107 196 L153 196 Q180 202 184 232 L196 371Z" fill="${c.accent}" stroke="#151118" stroke-width="8"/>
    <path d="M80 248 L38 301 Q29 313 41 324 Q53 334 64 320 L104 276" fill="${c.skin}" stroke="#151118" stroke-width="8" stroke-linecap="round"/>
    <path d="M180 248 L221 292 Q231 304 220 316 Q208 327 198 313 L158 276" fill="${c.skin}" stroke="#151118" stroke-width="8" stroke-linecap="round"/>
    <path d="M98 369 L101 285 M162 369 L159 285" stroke="#151118" stroke-width="11"/>
    <path d="M74 374 H117 M145 374 H190" stroke="#111016" stroke-width="20" stroke-linecap="round"/>
    <path d="M104 201 L110 176 H150 L156 201 Q131 219 104 201" fill="${c.skin}" stroke="#151118" stroke-width="7"/>
    <ellipse cx="130" cy="116" rx="69" ry="79" fill="${c.skin}" stroke="#151118" stroke-width="9"/>
    <path d="M61 104 Q59 31 130 24 Q202 28 198 108 Q178 68 147 66 Q102 75 61 104Z" fill="${c.hair}" stroke="#151118" stroke-width="8"/>
    ${c.id === "rishi" ? '<path d="M83 104 Q130 85 178 104" stroke="#111" stroke-width="7"/><rect x="78" y="96" width="45" height="29" rx="8" fill="none" stroke="#111" stroke-width="7"/><rect x="137" y="96" width="45" height="29" rx="8" fill="none" stroke="#111" stroke-width="7"/>' : ""}
    ${c.id === "nikolas" ? '<rect x="78" y="96" width="45" height="30" rx="8" fill="#b9e3ef55" stroke="#111" stroke-width="6"/><rect x="137" y="96" width="45" height="30" rx="8" fill="#b9e3ef55" stroke="#111" stroke-width="6"/><path d="M123 108h14" stroke="#111" stroke-width="5"/>' : ""}
    <path d="M85 103 Q103 91 119 102 M141 102 Q158 90 176 103" fill="none" stroke="#151118" stroke-width="7" stroke-linecap="round"/>
    <circle cx="104" cy="113" r="5" fill="#111"/><circle cx="157" cy="113" r="5" fill="#111"/>
    <path d="M129 116 L121 143 L136 145" fill="none" stroke="#6e3f31" stroke-width="5" stroke-linecap="round"/>
    <path d="M101 161 Q130 ${c.id === "punya" || c.id === "rishi" ? 178 : 169} 160 159" fill="none" stroke="#351a1d" stroke-width="6" stroke-linecap="round"/>
    ${["balen","sudan","punya","rishi","mahabir"].includes(c.id) ? '<path d="M91 151 Q129 197 169 149 Q161 191 130 195 Q100 192 91 151Z" fill="'+c.hair+'" opacity=".9"/>' : ""}
    <path d="M84 220 Q130 245 176 220" fill="none" stroke="${c.color}" stroke-width="8"/>
    <circle cx="130" cy="242" r="12" fill="${c.color}" stroke="#151118" stroke-width="5"/>
    <path d="M123 242 l5 5 10-12" fill="none" stroke="#fff" stroke-width="3"/>
  </svg>`;
}

function showScreen(id) {
  $$(".screen").forEach((screen) => screen.classList.remove("active"));
  $(`#${id}`).classList.add("active");
}

function updateProfileUI() {
  ["#profile-cred", "#level-cred"].forEach((id) => $(id).textContent = appState.profileCred);
  $("#shop-cred").textContent = appState.profileCred;
  $("#shop-balance").textContent = appState.profileCred;
  $("#solved-count").textContent = appState.solved;
  $("#best-cred").textContent = appState.best ? `${appState.best}%` : "—";
  $("#xp-value").textContent = `${appState.xp} XP`;
  $("#streak-count").textContent = Math.max(appState.streak, campaign.dailyStreak);
}

function renderCharacter() {
  const c = characters[appState.character];
  const owned = appState.ownedCharacters.has(c.id);
  $("#character-art").innerHTML = avatarSVG(c, true);
  $("#character-count").textContent = `${String(appState.character + 1).padStart(2, "0")} / 07`;
  $("#char-archetype").textContent = c.archetype;
  $("#char-archetype").style.background = c.color;
  $("#character-access").textContent = owned ? "✓ OWNED" : `🔒 ${c.price} CREDIBILITY`;
  $("#character-access").classList.toggle("locked", !owned);
  $("#char-name").textContent = c.name;
  $("#char-nepali").textContent = `${c.nepali} · ${c.role}`;
  $("#char-nepali").style.color = c.color;
  $("#char-quote").textContent = c.quote;
  $("#ability-icon").textContent = c.icon;
  $("#ability-icon").style.background = c.color;
  $("#ability-name").textContent = c.ability;
  $("#ability-desc").textContent = c.desc;
  $("#char-stats").innerHTML = Object.entries(c.stats).map(([name, value]) =>
    `<div class="stat-item">${name.toUpperCase()}<div class="stat-dots">${[1,2,3,4,5].map(n => `<i class="${n <= value ? "on" : ""}" style="${n <= value ? `background:${c.color}` : ""}"></i>`).join("")}</div></div>`
  ).join("");
  const action = $("#choose-case-btn");
  action.classList.toggle("locked-action", !owned);
  action.innerHTML = owned
    ? `<span>EQUIP & RETURN TO CITY</span><kbd>↵</kbd>`
    : `<span>UNLOCK IN SHOP · ◆ ${c.price}</span>`;
}

function renderShop() {
  updateProfileUI();
  $("#shop-grid").innerHTML = characters.map((c, index) => {
    const owned = appState.ownedCharacters.has(c.id);
    const equipped = appState.character === index;
    const affordable = appState.profileCred >= c.price;
    let action;
    if (equipped) action = `<button disabled>EQUIPPED</button>`;
    else if (owned) action = `<button data-shop-action="equip" data-character="${index}">EQUIP INVESTIGATOR</button>`;
    else action = `<button class="price" data-shop-action="buy" data-character="${index}" ${affordable ? "" : "disabled"}>
      <span>◆</span> ${affordable ? `RECRUIT FOR ${c.price}` : `${c.price} · NEED ${c.price - appState.profileCred} MORE`}
    </button>`;
    return `<article class="shop-card ${c.id === "nikolas" ? "featured" : ""}" style="--card-color:${c.color}">
      <div class="shop-card-art">${avatarSVG(c, true)}</div>
      <div class="shop-card-copy">
        <span class="shop-card-tag">${owned ? "NEWSROOM MEMBER" : c.archetype}</span>
        <h3>${c.name}</h3>
        <p><b>${c.ability}</b> — ${c.desc}</p>
        ${action}
      </div>
    </article>`;
  }).join("");
  $$("[data-shop-action]").forEach(button => button.addEventListener("click", () => {
    const index = Number(button.dataset.character);
    if (button.dataset.shopAction === "buy") purchaseCharacter(index);
    else equipCharacter(index);
  }));
}

function purchaseCharacter(index) {
  const character = characters[index];
  if (appState.ownedCharacters.has(character.id) || appState.profileCred < character.price) return;
  appState.profileCred -= character.price;
  appState.ownedCharacters.add(character.id);
  appState.character = index;
  audioEngine.purchase();
  localStorage.setItem("pardaCred", appState.profileCred);
  localStorage.setItem("pardaOwnedCharacters", JSON.stringify([...appState.ownedCharacters]));
  localStorage.setItem("pardaSelectedCharacter", index);
  renderCharacter();
  renderShop();
  const card = $(`[data-character="${index}"]`)?.closest(".shop-card");
  card?.animate(
    [{ transform: "scale(.94)", filter: "brightness(1.8)" }, { transform: "scale(1)", filter: "brightness(1)" }],
    { duration: 480, easing: "cubic-bezier(.2,1.4,.4,1)" },
  );
}

function equipCharacter(index) {
  appState.character = index;
  audioEngine.characterSelected();
  localStorage.setItem("pardaSelectedCharacter", index);
  renderCharacter();
  renderShop();
}

function renderLevels() {
  $("#level-grid").innerHTML = levels.map((level) => {
    const accessible = level.number === 0 || level.number <= appState.unlocked;
    const rating = Number(appState.caseRatings[level.number] || 0);
    const completed = rating > 0;
    const stars = completed ? `${"★".repeat(Math.max(1, Math.round(rating)))}${"☆".repeat(Math.max(0, 5 - Math.round(rating)))}` : "";
    return `<button class="level-card ${accessible ? "" : "locked"} ${completed ? "completed" : ""}" data-level="${level.number}" style="--scene:${level.scene}">
      <span class="level-number">${level.label}</span>
      <span class="difficulty">${accessible ? level.difficulty : "LOCKED"}</span>
      <h3>${level.title}</h3>
      <p>${level.blurb}</p>
      ${completed ? `<span class="case-completed-rating">COMPLETED · ${stars} ${rating.toFixed(1)}</span>` : ""}
      <span class="case-status">${completed ? "✓" : accessible ? "→" : "⌁"}</span>
    </button>`;
  }).join("");
  $$(".level-card").forEach((card) => card.addEventListener("click", () => {
    const level = Number(card.dataset.level);
    if (level !== 0 && level > appState.unlocked) {
      audioEngine.puzzleIncorrect();
      card.animate([{ transform: "translateX(-5px)" }, { transform: "translateX(5px)" }, { transform: "translateX(0)" }], { duration: 250 });
      return;
    }
    audioEngine.caseSelected();
    appState.level = level;
    game.start(level);
  }));
}

$("#enter-btn").addEventListener("click", () => {
  audioEngine.start();
  enterHub();
});
$("#prev-character").addEventListener("click", () => {
  appState.character = (appState.character + 6) % 7;
  audioEngine.characterSelected();
  renderCharacter();
});
$("#next-character").addEventListener("click", () => {
  appState.character = (appState.character + 1) % 7;
  audioEngine.characterSelected();
  renderCharacter();
});
$("#choose-case-btn").addEventListener("click", () => {
  const character = characters[appState.character];
  if (!appState.ownedCharacters.has(character.id)) {
    renderShop();
    showScreen("shop-screen");
    return;
  }
  enterHub();
});
$("#shop-btn").addEventListener("click", () => { renderShop(); showScreen("shop-screen"); });
$("#shop-back-btn").addEventListener("click", () => enterHub());
$("#back-menu-btn").addEventListener("click", () => enterHub());
$("#locker-back-btn").addEventListener("click", () => enterHub());

const canvas = $("#game-canvas");
const ctx = canvas.getContext("2d");
const keys = new Set();

const hubCanvas = $("#hub-canvas");
const hubCtx = hubCanvas.getContext("2d");
const hub = {
  running: false,
  last: 0,
  x: 60,
  vx: 0,
  near: null,
  locations: [
    { id: "editor", x: 115, w: 185, label: "EDITOR’S DESK", sub: "CHOOSE A CASE", color: PALETTE.orange },
    { id: "archives", x: 355, w: 185, label: "ARCHIVES", sub: "PAST CASES & HEAT", color: "#7968d8" },
    { id: "tip", x: 595, w: 185, label: "TIP LINE", sub: "DAILY ASSIGNMENT", color: PALETTE.gold },
    { id: "locker", x: 835, w: 185, label: "LOCKER ROOM", sub: "CHARACTERS & SHOP", color: PALETTE.teal },
    { id: "squad", x: 1075, w: 245, label: "SQUAD BOARD", sub: "FEDERAL RAID", color: PALETTE.red },
  ],
  people: [
    { x: 322, name: "Maya · Correspondent", color: "#776d80" },
    { x: 790, name: "Kiran · Field Reporter", color: "#5e6e78" },
    { x: 1350, name: "Aarav · Editor", color: "#79625f" },
  ],

  start() {
    updateProfileUI();
    $("#hub-cred").textContent = appState.profileCred;
    $("#hub-streak").textContent = campaign.dailyStreak || appState.streak;
    $("#hub-badge").textContent = campaign.badges.at(-1) || "ROOKIE PRESS PASS";
    $("#hub-heat").textContent = Math.max(...Object.values(campaign.heat));
    $("#hub-people").textContent = `${this.people.length} OTHER INVESTIGATORS ONLINE`;
    if (this.running) return;
    this.running = true;
    this.last = performance.now();
    requestAnimationFrame(time => this.loop(time));
  },

  loop(now) {
    if (!$("#hub-screen").classList.contains("active")) {
      this.running = false;
      return;
    }
    const dt = Math.min((now - this.last) / 1000, .034);
    this.last = now;
    let move = 0;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) move--;
    if (keys.has("KeyD") || keys.has("ArrowRight")) move++;
    this.vx += (move * 280 - this.vx) * Math.min(1, dt * 9);
    if (!move) this.vx *= Math.pow(.003, dt);
    this.x = Math.max(35, Math.min(1380, this.x + this.vx * dt));
    this.near = this.locations.find(location => this.x + 24 > location.x && this.x - 24 < location.x + location.w) || null;
    const prompt = $("#hub-prompt");
    prompt.classList.toggle("hidden", !this.near);
    if (this.near) prompt.querySelector("span").textContent = this.near.sub;
    this.draw(now / 1000);
    requestAnimationFrame(time => this.loop(time));
  },

  draw(time) {
    const c = hubCtx;
    const w = hubCanvas.width, h = hubCanvas.height;
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#c87848"); sky.addColorStop(.48, "#4f465d"); sky.addColorStop(1, "#211c28");
    c.fillStyle = sky; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(29,28,39,.55)";
    for (let x = 0; x < w; x += 150) c.fillRect(x, 230 + (x % 300 ? 30 : 0), 120, 250);
    c.fillStyle = "#2d2730"; c.fillRect(0, 475, w, 335);
    c.fillStyle = "#66533f"; c.fillRect(0, 475, w, 18);
    c.fillStyle = "#3b3338";
    for (let x = 0; x < w; x += 90) c.fillRect(x, 535, 56, 6);

    this.locations.forEach(location => {
      c.fillStyle = "#201a22"; c.strokeStyle = location.color; c.lineWidth = 4;
      c.beginPath(); c.roundRect(location.x, 265, location.w, 210, 7); c.fill(); c.stroke();
      c.fillStyle = location.color; c.fillRect(location.x + 12, 278, location.w - 24, 7);
      c.fillStyle = "#eee3d1"; c.font = "600 24px Teko"; c.textAlign = "center";
      c.fillText(location.label, location.x + location.w / 2, 340);
      c.fillStyle = "#8f8590"; c.font = "600 12px Teko"; c.fillText(location.sub, location.x + location.w / 2, 365);
      c.fillStyle = "#171219"; c.fillRect(location.x + location.w / 2 - 38, 386, 76, 89);
      c.fillStyle = location.color; c.beginPath(); c.arc(location.x + location.w / 2 + 24, 431, 4, 0, Math.PI * 2); c.fill();
    });
    c.textAlign = "left";
    this.people.forEach((person, i) => {
      c.save(); c.globalAlpha = .55; c.translate(person.x, 505 + Math.sin(time * 2 + i) * 2);
      c.fillStyle = "#100d13"; c.beginPath(); c.arc(0, -27, 16, 0, Math.PI * 2); c.fill();
      c.fillStyle = person.color; c.fillRect(-15, -11, 30, 45);
      c.fillStyle = "#c0b5c0"; c.font = "600 10px Teko"; c.textAlign = "center"; c.fillText(person.name, 0, 55); c.restore();
    });
    drawPlayer(c, { x: this.x - 24, y: 515, w: 48, h: 82, vx: this.vx, vy: 0, grounded: true, face: this.vx < 0 ? -1 : 1 }, characters[appState.character], time, 0);
  },

  interact() {
    if (!this.near) return;
    audioEngine.roomEnter();
    if (this.near.id === "editor") {
      renderLevels(); showScreen("level-screen");
    } else if (this.near.id === "locker") {
      renderCharacter(); showScreen("menu-screen");
    } else if (this.near.id === "archives") {
      renderArchives(); $("#archive-panel").classList.add("open");
    } else if (this.near.id === "tip") {
      renderDailyTip(); $("#tip-panel").classList.add("open");
    } else if (this.near.id === "squad") {
      renderSquadPreview(); $("#squad-panel").classList.add("open");
    }
  },
};

function enterHub() {
  keys.clear();
  showScreen("hub-screen");
  hub.start();
}

function renderArchives() {
  const factionRows = Object.entries(campaign.heat).map(([name, heat]) =>
    `<div class="archive-faction"><span>${name.toUpperCase()}</span><div class="heat-bar"><i style="width:${Math.min(100, heat)}%"></i></div><b>${heat}</b></div>`
  ).join("");
  $("#archive-content").innerHTML = `
    <div class="archive-stat"><small>CASES EXPOSED</small><b>${appState.solved}</b></div>
    <div class="archive-stat"><small>BEST CREDIBILITY</small><b>${appState.best || 0}%</b></div>
    <div class="archive-stat"><small>CAMPAIGN KARMA</small><b>${campaign.karma >= 0 ? "+" : ""}${campaign.karma}</b></div>
    <div class="archive-stat"><small>TRANSFERRED OFFICIALS</small><b>${campaign.revenge.length}</b></div>
    <div class="archive-stat"><small>PRESS BADGES</small><b>${campaign.badges.length}</b></div>
    <div class="archive-stat"><small>PERFECT FACTIONS</small><b>${campaign.weakened.length}</b></div>
    <div class="archive-factions"><p class="section-kicker">FACTION HEAT</p>${factionRows}</div>
    <div class="archive-factions"><p class="section-kicker">YOUR CIRCLE · WEEKLY</p>
      <div class="archive-faction"><span>1 · Maya</span><div>12 CASES · 96% AVG.</div><b>840</b></div>
      <div class="archive-faction"><span>2 · YOU</span><div>${appState.solved} CASES · ${appState.best || 0}% BEST</div><b>${appState.profileCred}</b></div>
      <div class="archive-faction"><span>3 · Kiran</span><div>7 CASES · 82% AVG.</div><b>510</b></div>
    </div>`;
}

function renderDailyTip() {
  const tip = seededDailyTip();
  const completed = campaign.dailyDate === localDateKey();
  $("#tip-title").textContent = tip.title;
  $("#tip-story").textContent = tip.story;
  $("#tip-status").textContent = completed ? "COMPLETED TODAY" : "AVAILABLE";
  $("#tip-reward").textContent = completed ? campaign.badges.at(-1) || "CLAIMED" : "RARE PRESS BADGE";
  $("#start-tip-btn").disabled = completed;
  $("#start-tip-btn").textContent = completed ? "TIP LINE REOPENS TOMORROW" : "INVESTIGATE TODAY’S TIP";
}

function renderSquadPreview() {
  const members = [
    [characters[appState.character].name, "GROUND LEAD"],
    ["Nima Rai", "DATA DESK"],
    ["Saru K.C.", "SOURCE NETWORK"],
    ["Dev Shrestha", "ARCHIVES"],
  ];
  $("#squad-roster-preview").innerHTML = members.map(([name, role], i) =>
    `<div class="squad-member-preview"><b>${i === 0 ? "YOU · " : ""}${name}</b><small>${role}</small></div>`
  ).join("");
}

$("#archive-close").addEventListener("click", () => $("#archive-panel").classList.remove("open"));
$("#tip-close").addEventListener("click", () => $("#tip-panel").classList.remove("open"));
$("#squad-close").addEventListener("click", () => $("#squad-panel").classList.remove("open"));
$("#start-tip-btn").addEventListener("click", () => {
  if (campaign.dailyDate === localDateKey()) return;
  $("#tip-panel").classList.remove("open");
  game.start(seededDailyTip());
});
$("#start-raid-btn").addEventListener("click", () => {
  $("#squad-panel").classList.remove("open");
  game.start(squadRaid);
});

const game = {
  running: false,
  paused: false,
  last: 0,
  cameraX: 0,
  worldWidth: 3600,
  time: 0,
  remaining: 0,
  integrity: 100,
  credibility: 0,
  found: [],
  recentFinds: [],
  cooldown: 0,
  cooldownMax: 20,
  shield: 0,
  specialTimer: 0,
  bribeActive: false,
  bribeTimer: 0,
  interferenceClock: 0,
  shake: 0,
  flash: 0,
  player: null,
  evidence: [],
  platforms: [],
  hazards: [],
  particles: [],
  nearEvidence: null,
  boardLinks: [],
  boardSelection: null,
  boardReady: false,
  challenge: null,
  bubbles: [],
  accomplice: null,
  rival: null,
  audienceClock: 0,
  bubbleEscapes: 0,
  crossExamPassed: false,
  bribesUsed: 0,
  earlyPublish: false,
  activeRevenge: null,
  smearPenalty: 0,
  squad: null,
  squadClock: 0,
  hitStop: 0,
  pendingShake: 0,
  swat: 0,
  displayCredibility: 0,
  credibilityTickValue: 0,
  magnetParticles: [],
  timerWarningPlayed: false,
  level: levels[0],

  start(indexOrLevel) {
    keys.clear();
    this.level = typeof indexOrLevel === "object" ? indexOrLevel : levels[indexOrLevel];
    appState.level = indexOrLevel;
    this.running = true;
    this.paused = false;
    this.time = 0;
    this.remaining = this.level.duration;
    this.integrity = Math.min(100, 100 + getPerks().startingIntegrity);
    this.smearPenalty = campaign.smear;
    this.credibility = -this.smearPenalty;
    if (campaign.smear) {
      campaign.smear = 0;
      saveCampaign();
    }
    this.found = [];
    this.recentFinds = [];
    this.cooldown = 0;
    this.specialTimer = 0;
    this.bribeActive = false;
    this.interferenceClock = 0;
    this.audienceClock = 0;
    this.boardLinks = [];
    this.boardSelection = null;
    this.boardReady = false;
    this.challenge = null;
    this.bubbleEscapes = 0;
    this.crossExamPassed = false;
    this.bribesUsed = 0;
    this.earlyPublish = false;
    this.hitStop = 0;
    this.pendingShake = 0;
    this.swat = 0;
    this.displayCredibility = Math.max(0, this.credibility);
    this.credibilityTickValue = Math.floor(this.displayCredibility);
    this.magnetParticles = [];
    this.timerWarningPlayed = false;
    this.squadClock = 0;
    this.squad = this.level.squad ? {
      members: [
        { name: characters[appState.character].name, role: "Ground Lead", contribution: 0, player: true },
        { name: "Nima Rai", role: "Data Desk", contribution: 0 },
        { name: "Saru K.C.", role: "Source Network", contribution: 0 },
        { name: "Dev Shrestha", role: "Archives", contribution: 0 },
      ],
      nextAction: 12,
    } : null;
    this.activeRevenge = !this.level.daily && !this.level.squad
      ? campaign.revenge.find(entry => entry.level < this.level.number) || null
      : null;
    this.cameraX = 0;
    this.worldWidth = this.level.daily ? 3000 : this.level.squad ? 4100 : 3200 + this.level.number * 240;
    this.createWorld();
    this.updateHUD();
    syncPublishControls();
    $("#case-file").classList.remove("open");
    $("#pause-panel").classList.remove("open");
    $("#publish-cinematic").classList.remove("drop", "build");
    showScreen("game-screen");
    $("#squad-hud").classList.toggle("hidden", !this.squad);
    if (this.squad) this.renderSquadHUD();
    this.openBriefing();
    this.last = performance.now();
    requestAnimationFrame((t) => this.loop(t));
  },

  openBriefing() {
    this.paused = true;
    $("#briefing-label").textContent = `${this.level.label} · ${this.level.location}`;
    $("#briefing-title").textContent = this.level.title;
    $("#briefing-story").textContent = this.level.story;
    $("#briefing-official").textContent = this.level.official;
    $("#briefing-location").textContent = this.level.location;
    $("#briefing-required").textContent = `${this.level.needed} VERIFIED LEADS`;
    const heat = campaign.heat[this.level.faction] || 0;
    const consequence = this.activeRevenge
      ? ` TRANSFER CONSEQUENCE: ${this.activeRevenge.official} has returned with a stronger protection detail.`
      : "";
    const smear = this.smearPenalty ? ` SMEAR CAMPAIGN: starting credibility reduced by ${this.smearPenalty}.` : "";
    const squad = this.squad ? " SQUAD RULE: all investigators share this timer and integrity pool." : "";
    $("#briefing-note").textContent = `${this.level.note} Faction: The ${this.level.faction} · Heat ${heat}.${consequence}${smear}${squad}`;
    $("#briefing-panel").classList.add("open");
  },

  beginCase() {
    audioEngine.start();
    audioEngine.musicMuted = false;
    audioEngine.okay();
    $("#briefing-panel").classList.remove("open");
    this.paused = false;
    this.last = performance.now();
    this.toast("ASSIGNMENT LIVE", "Find independent proof, verify it, then compile the chain with TAB.");
    if ((campaign.heat[this.level.faction] || 0) >= 25) {
      this.toast("FACTION HEAT ACTIVE", `The ${this.level.faction} has deployed extra countermeasures.`);
    }
    if (this.helpfulFactionTip) {
      this.toast("ANONYMOUS RIVAL TIP", `A competing faction highlighted: ${this.helpfulFactionTip}.`);
    }
  },

  createWorld() {
    const c = characters[appState.character];
    this.player = { x: 150, y: 515, w: 48, h: 82, vx: 0, vy: 0, grounded: false, jumps: 0, face: 1, speed: 310 * c.speed, trapped: false };
    this.platforms = [{ x: 0, y: 620, w: this.worldWidth, h: 210, type: "ground" }];
    const layout = [
      [440, 500, 240], [820, 430, 210], [1160, 530, 280], [1530, 405, 220],
      [1890, 520, 300], [2310, 390, 230], [2690, 500, 250], [3050, 425, 220],
    ];
    layout.forEach(([x,y,w], i) => {
      if (x < this.worldWidth - 100) this.platforms.push({
        x, y, w, h: 24, type: i % 3 === 0 ? "awning" : "platform",
        collapsing: this.level.number >= 3 && i % 3 === 1,
        collapseTimer: 0, fallen: false,
      });
    });
    const count = this.level.needed;
    const positions = Array.from({ length: count }, (_, i) => {
      const base = 480 + i * ((this.worldWidth - 850) / Math.max(1, count - 1));
      return this.level.daily ? Math.max(400, Math.min(this.worldWidth - 240, base + (Math.random() - .5) * 260)) : base;
    });
    this.evidence = positions.map((x, i) => {
      const onPlatform = this.platforms.find(p => x > p.x + 20 && x < p.x + p.w - 20 && p.type !== "ground");
      const label = this.level.evidence[i];
      return {
        x, y: (onPlatform ? onPlatform.y : 620) - 50, w: 38, h: 48,
        type: evidenceType(label), label,
        found: false, fake: this.level.number >= 2 && i === 0,
        phase: Math.random() * Math.PI * 2,
      };
    });
    if (this.level.number >= 2) {
      this.evidence.splice(1, 0, { x: 710, y: 570, w: 38, h: 48, type: "fake", label: "Anonymous accusation", found: false, fake: true, phase: 0 });
    }
    this.hazards = [];
    const factionHeat = campaign.heat[this.level.faction] || 0;
    const weakened = campaign.weakened.includes(this.level.faction);
    const heatHazards = weakened ? 0 : Math.floor(factionHeat / 25);
    const baseHazards = Math.min(5, this.level.number);
    const hazardCount = baseHazards + heatHazards;
    for (let i = 0; i < hazardCount; i++) {
      const spread = hazardCount > 1 ? i / (hazardCount - 1) : .5;
      this.hazards.push({ x: 850 + spread * (this.worldWidth - 1100), y: 580, w: 48, h: 40, vx: i % 2 ? -60 : 60, phase: i });
    }
    if (this.activeRevenge) {
      this.hazards.push({ x: 780, y: 570, w: 58, h: 50, vx: 115, phase: 9, revenge: true, label: this.activeRevenge.official });
    }
    this.bubbles = this.level.number >= 2 ? Array.from({ length: Math.min(3, this.level.number) }, (_, i) => ({
      x: 920 + i * 760, y: 280 + i % 2 * 110, baseY: 280 + i % 2 * 110,
      w: 58, h: 58, phase: i * 1.7, popped: false,
    })) : [];
    this.accomplice = this.level.number >= 1 ? {
      x: 1500 + this.level.number * 110, y: 540, w: 45, h: 80,
      vx: 105 + this.level.number * 16, escaped: false, caught: false,
    } : null;
    this.rival = {
      x: 80, y: 538, w: 44, h: 78, vx: 0,
      speed: 185 + this.level.number * 18, target: null, steals: 0,
    };
    const rivalHeat = Math.max(0, ...Object.entries(campaign.heat)
      .filter(([name]) => name !== this.level.faction)
      .map(([, heat]) => heat));
    if (rivalHeat >= 40 && rivalHeat > factionHeat + 15) {
      const secretTip = this.evidence.find(e => !e.fake);
      if (secretTip) {
        secretTip.revealed = true;
        this.helpfulFactionTip = secretTip.label;
      }
    } else {
      this.helpfulFactionTip = null;
    }
    this.particles = [];
  },

  loop(now) {
    if (!this.running) return;
    const dt = Math.min((now - this.last) / 1000, .034);
    this.last = now;
    if (this.hitStop > 0) {
      this.hitStop = Math.max(0, this.hitStop - dt);
      if (this.hitStop === 0 && this.pendingShake) {
        this.shake = this.pendingShake;
        this.pendingShake = 0;
      }
      this.draw();
      requestAnimationFrame((t) => this.loop(t));
      return;
    }
    if (this.challenge) {
      this.updateChallenge(dt);
    } else if (!this.paused) {
      this.update(dt);
    }
    this.draw();
    requestAnimationFrame((t) => this.loop(t));
  },

  update(dt) {
    this.time += dt;
    this.remaining -= dt;
    if (this.remaining <= 30 && !this.timerWarningPlayed) {
      this.timerWarningPlayed = true;
      audioEngine.warning();
      this.toast("THIRTY SECONDS", "The official is accelerating the cover-up.");
    }
    this.cooldown = Math.max(0, this.cooldown - dt);
    this.shield = Math.max(0, this.shield - dt);
    this.specialTimer = Math.max(0, this.specialTimer - dt);
    this.shake = Math.max(0, this.shake - dt * 25);
    this.flash = Math.max(0, this.flash - dt * 2);
    this.swat = Math.max(0, this.swat - dt * 4);
    this.interferenceClock += dt;
    this.audienceClock += dt;
    if (this.squad) this.updateSquad(dt);
    const musicStage = this.found.length >= this.level.needed ? 2 : this.found.length >= 3 ? 1 : 0;
    audioEngine.updateMusic(dt, musicStage);
    this.updateCredibilityCounter(dt);
    this.updateMagnetParticles(dt);

    if (this.remaining <= 0 || this.integrity <= 0) {
      this.outmaneuvered();
      return;
    }

    const p = this.player;
    let move = 0;
    if (keys.has("KeyA") || keys.has("ArrowLeft")) move -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) move += 1;
    const fogSlow = this.bribeActive ? .6 : 1;
    const shieldBoost = this.shield > 0 ? getPerks().shieldSpeed : 1;
    const slow = p.trapped ? 0 : (this.specialTimer > 0 && characters[appState.character].id === "punya" ? 1 : fogSlow);
    p.vx += (move * p.speed * slow * shieldBoost - p.vx) * Math.min(1, dt * 10);
    if (!move) p.vx *= Math.pow(.002, dt);
    if (move) p.face = move;
    p.vy += 1250 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.x = Math.max(15, Math.min(this.worldWidth - p.w - 15, p.x));
    const wasGrounded = p.grounded;
    const impactVelocity = p.vy;
    let landedThisFrame = false;
    p.grounded = false;
    const previousBottom = p.y + p.h - p.vy * dt;
    this.platforms.forEach((platform) => {
      if (platform.fallen) return;
      if (p.x + p.w > platform.x && p.x < platform.x + platform.w &&
          p.y + p.h >= platform.y && previousBottom <= platform.y + 8 && p.vy >= 0) {
        p.y = platform.y - p.h;
        p.vy = 0;
        p.grounded = true;
        p.jumps = 0;
        if (!wasGrounded && !landedThisFrame && impactVelocity > 180) {
          landedThisFrame = true;
          const impact = Math.min(1.6, impactVelocity / 600);
          audioEngine.land(impact);
          this.burst(p.x + p.w / 2, platform.y, "#a89379", Math.round(8 + impact * 7));
          this.shake = Math.max(this.shake, impactVelocity > 520 ? 3 : 1);
        }
        if (platform.collapsing) platform.collapseTimer += dt;
      }
      if (platform.collapsing && platform.collapseTimer > 0 && !p.grounded) {
        platform.collapseTimer += dt * .35;
      }
      if (platform.collapseTimer >= .8) {
        platform.fallen = true;
        this.toast("FILES COLLAPSED", "That cabinet could not carry the weight for long.");
        this.shake = 9;
      }
    });
    if (p.y > 850) { p.x = Math.max(80, p.x - 180); p.y = 430; p.vy = 0; this.damage(10, "A bad lead cost valuable time."); }

    this.nearEvidence = null;
    this.evidence.forEach((e) => {
      e.phase += dt * 2;
      const distance = Math.hypot((p.x + p.w / 2) - (e.x + e.w / 2), (p.y + p.h / 2) - (e.y + e.h / 2));
      if (!e.found && distance < 92) this.nearEvidence = e;
    });

    this.hazards.forEach((h) => {
      if (this.specialTimer > 0 && characters[appState.character].id === "punya") return;
      h.x += h.vx * dt;
      if (h.x < 700 || h.x > this.worldWidth - 200) h.vx *= -1;
      if (rectsOverlap(p, h) && !h.hit) {
        h.hit = true;
        setTimeout(() => h.hit = false, 1200);
        this.damage(h.revenge ? 24 : 14, h.revenge
          ? `${h.label} returned after transfer and hit the investigation hard.`
          : "An ally disrupted your investigation.");
        p.vx = -p.face * 340;
        p.vy = -300;
      }
    });

    this.bubbles.forEach((bubble) => {
      if (bubble.popped) return;
      bubble.y = bubble.baseY + Math.sin(this.time * 1.8 + bubble.phase) * 85;
      bubble.x += Math.sin(this.time + bubble.phase) * 12 * dt;
      if (rectsOverlap(p, bubble) && !p.trapped) {
        audioEngine.obstacle();
        p.trapped = true;
        p.vx = 0;
        p.vy = 0;
        this.bubbleEscapes = 0;
        bubble.trapping = true;
        this.toast("CORRUPTION BUBBLE", "Spam SPACE to break free before integrity drains.");
      }
      if (bubble.trapping && p.trapped) {
        p.x += (bubble.x + bubble.w / 2 - (p.x + p.w / 2)) * dt * 4;
        p.y += (bubble.y + bubble.h / 2 - (p.y + p.h / 2)) * dt * 4;
        this.integrity = Math.max(0, this.integrity - 5 * dt);
      }
    });

    if (this.accomplice && !this.accomplice.caught && !this.accomplice.escaped) {
      const a = this.accomplice;
      a.x += a.vx * dt;
      if (rectsOverlap(p, a)) {
        a.caught = true;
        const target = this.evidence.find(e => !e.found && !e.fake);
        if (target) target.revealed = true;
        this.credibility = Math.min(100, this.credibility + 5);
        this.combo("ACCOMPLICE TAGGED!");
        this.toast("DOCUMENTS RECOVERED", "The fleeing accountant dropped a useful trail.");
      } else if (a.x > this.worldWidth - 60) {
        a.escaped = true;
        this.toast("ACCOMPLICE ESCAPED", "A supporting clue disappeared off the record.");
      }
    }

    this.updateRival(dt);

    if (this.level.number >= 1 && this.interferenceClock > Math.max(18, 32 - this.level.number * 2)) {
      this.interferenceClock = 0;
      this.triggerInterference();
    }
    if (this.audienceClock > 7) {
      this.audienceClock = 0;
      this.updateAudience();
    }

    this.particles.forEach(pt => { pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.vy += 380 * dt; pt.life -= dt; });
    this.particles = this.particles.filter(pt => pt.life > 0);
    this.cameraX += ((p.x - canvas.width * .42) - this.cameraX) * Math.min(1, dt * 4);
    this.cameraX = Math.max(0, Math.min(this.worldWidth - canvas.width, this.cameraX));
    this.updateHUD();
    this.updatePrompt();
  },

  updateCredibilityCounter(dt) {
    const target = Math.max(0, this.credibility);
    if (Math.abs(target - this.displayCredibility) < .05) {
      this.displayCredibility = target;
      return;
    }
    const direction = Math.sign(target - this.displayCredibility);
    const speed = Math.max(28, Math.abs(target - this.displayCredibility) * 5.5);
    this.displayCredibility += direction * Math.min(Math.abs(target - this.displayCredibility), speed * dt);
    const integer = Math.floor(this.displayCredibility);
    if (integer !== this.credibilityTickValue && integer % 2 === 0) {
      this.credibilityTickValue = integer;
      audioEngine.credibilityTick(integer);
    }
  },

  updateMagnetParticles(dt) {
    this.magnetParticles.forEach(particle => {
      particle.t = Math.min(1, particle.t + dt / particle.duration);
      if (particle.t < 0) return;
      const eased = 1 - Math.pow(1 - particle.t, 3);
      const arc = Math.sin(particle.t * Math.PI) * particle.arc;
      particle.x = particle.sx + (particle.tx - particle.sx) * eased;
      particle.y = particle.sy + (particle.ty - particle.sy) * eased - arc;
      if (particle.t >= 1 && !particle.arrived) {
        particle.arrived = true;
        this.shake = Math.max(this.shake, 3);
      }
    });
    this.magnetParticles = this.magnetParticles.filter(particle => particle.t < 1);
  },

  updateRival(dt) {
    const r = this.rival;
    if (!r) return;
    const targets = this.evidence.filter(e => !e.found && !e.fake && !e.rivalClaimed);
    if (!r.target || r.target.found) {
      r.target = targets.reduce((best, e) => !best || Math.abs(e.x - r.x) < Math.abs(best.x - r.x) ? e : best, null);
    }
    if (!r.target) { r.vx *= .9; return; }
    const direction = Math.sign(r.target.x - r.x);
    r.vx += (direction * r.speed - r.vx) * Math.min(1, dt * 4);
    r.x += r.vx * dt;
    const floor = this.platforms.find(pl => !pl.fallen && r.x + r.w / 2 > pl.x && r.x + r.w / 2 < pl.x + pl.w && pl.type !== "ground");
    r.y = (floor ? floor.y : 620) - r.h;
    if (Math.abs(r.x - r.target.x) < 35 && Math.abs(this.player.x - r.target.x) > 220) {
      r.target.rivalClaimed = true;
      r.steals++;
      this.remaining -= 6;
      this.toast("RIVAL GOT THERE FIRST", "The lead remains, but you lost six seconds.");
      r.target = null;
    }
  },

  updateAudience() {
    const positive = [
      "“This investigator is onto something!” — Sushma, Ward 09",
      "“Finally, someone is checking the receipts.” — Arun, Lalitpur",
      "“That evidence chain is getting stronger.” — Civic Desk",
    ];
    const warning = [
      "“Look out—the chief is watching.” — Anonymous caller",
      "“Don't trust the first story they planted.” — Local editor",
      "“Integrity is slipping. Slow down and verify.” — Newsroom",
    ];
    const pool = this.integrity < 55 || this.credibility < 25 ? warning : positive;
    const element = $("#audience-message");
    element.style.animation = "none";
    element.textContent = pool[Math.floor(Math.random() * pool.length)];
    void element.offsetWidth;
    element.style.animation = "";
  },

  updateSquad(dt) {
    this.squadClock += dt;
    if (this.squadClock < this.squad.nextAction) return;
    this.squadClock = 0;
    this.squad.nextAction = 10 + Math.random() * 7;
    const memberIndex = 1 + Math.floor(Math.random() * (this.squad.members.length - 1));
    const member = this.squad.members[memberIndex];
    if (Math.random() < .2) {
      this.integrity = Math.max(0, this.integrity - 8);
      this.toast("SQUAD SETBACK", `${member.name} rushed a verification. Shared integrity −8.`);
    } else {
      const preferredTypes = {
        "Data Desk": ["digital", "ledger"],
        "Source Network": ["witness"],
        "Archives": ["document", "photo"],
      }[member.role] || [];
      const target = this.evidence.find(e => !e.found && !e.fake && preferredTypes.includes(e.type))
        || this.evidence.find(e => !e.found && !e.fake);
      if (target) {
        this.completeEvidence(target, member);
        this.toast("SQUAD CONTRIBUTION", `${member.name} verified ${target.label} from the ${member.role}.`);
      } else {
        member.contribution++;
        this.remaining += 4;
        this.toast("SQUAD SUPPORT", `${member.name} cleared a countermove. Shared timer +4s.`);
      }
    }
    this.renderSquadHUD();
  },

  renderSquadHUD() {
    if (!this.squad) return;
    const max = Math.max(1, ...this.squad.members.map(member => member.contribution));
    $("#squad-contributions").innerHTML = this.squad.members.map(member =>
      `<div class="squad-contributor"><span>${member.player ? "YOU · " : ""}${member.name}</span><b>${member.contribution}</b><i style="--contribution:${member.contribution / max * 100}%"></i></div>`
    ).join("");
  },

  jump() {
    if (!this.running || this.paused) return;
    const p = this.player;
    if (p.grounded || p.jumps < 2) {
      p.vy = p.jumps === 1 ? -500 : -560;
      p.jumps++;
      p.grounded = false;
      audioEngine.jump();
      this.burst(p.x + p.w / 2, p.y + p.h, "#d8c7a8", 8);
    }
  },

  investigate() {
    if (!this.running || this.paused || !this.nearEvidence) return;
    audioEngine.interact();
    const e = this.nearEvidence;
    if (e.fake) {
      e.found = true;
      this.loseCredibility(8);
      this.remaining -= 8;
      this.toast("PLANTED LEAD", "It felt convincing—but the dates do not match. −8 seconds.");
      this.combo("QUESTION THE ANCHOR!");
      this.burst(e.x, e.y, PALETTE.red, 22);
      this.shake = 8;
      return;
    }
    this.startChallenge(e);
  },

  startChallenge(evidence) {
    const c = characters[appState.character];
    const label = evidence.label.toLowerCase();
    const tests = caseTests[this.level.number] || caseTests[6];
    let kind;
    if (evidence.type === "photo" && this.level.number <= 1) kind = "photo";
    else if (this.level.number === 2 && /procurement ledger/.test(label)) kind = "shred";
    else if (this.level.number === 3 && /duplicate phone/.test(label)) kind = "shell";
    else if (this.level.number === 4 && /wiretap/.test(label)) kind = "audio";
    else if (this.level.number === 5 && /memorandum/.test(label)) kind = "redaction";
    else if (evidence.type === "witness") kind = "witness";
    else if (evidence.type === "digital") kind = "digital";
    else kind = "document";
    const bonusTime = getPerks().puzzleTime;
    const baseTimes = {
      witness: 24,
      document: 22,
      digital: 20,
      photo: 26,
      shred: 38,
      audio: 34,
      shell: 38,
      redaction: 34,
    };
    let totalTime = (baseTimes[kind] || 10) + bonusTime;
    if (kind === "document" && c.id === "nikolas") totalTime += 10;
    if (kind === "shred" && c.id === "mahabir") totalTime += 8;
    this.challenge = {
      kind,
      evidence,
      tests,
      time: totalTime,
      maxTime: totalTime,
      trust: kind === "witness" && ["sudan", "rishi"].includes(c.id) ? 55 : 30,
      sequence: [],
      sequenceIndex: 0,
      mismatch: tests.document.correct,
      foundSpots: new Set(),
      matches: new Set(),
      shellConnections: [],
      paperDamage: 0,
    };
    this.paused = true;
    $("#challenge-panel").classList.add("open");
    this.renderChallenge();
  },

  startCrossExamination() {
    const preferred = ["metadata", "calendar", "wiretap", "memorandum"]
      .map(term => this.found.find(label => label.toLowerCase().includes(term)))
      .find(Boolean) || this.found[this.found.length - 1];
    const distractors = this.found.filter(label => label !== preferred).slice(0, 2);
    while (distractors.length < 2) distractors.push(["Campaign poster photograph", "Unverified public rumour"][distractors.length]);
    const options = [preferred, ...distractors].sort(() => Math.random() - .5);
    this.challenge = {
      kind: "cross",
      evidence: null,
      time: 26 + getPerks().puzzleTime,
      maxTime: 26 + getPerks().puzzleTime,
      options,
      correctIndex: options.indexOf(preferred),
      trust: 0,
      sequence: [],
      sequenceIndex: 0,
      foundSpots: new Set(),
      matches: new Set(),
    };
    this.paused = true;
    $("#challenge-panel").classList.add("open");
    this.renderChallenge();
  },

  renderChallenge() {
    const ch = this.challenge;
    if (!ch) return;
    const panel = $("#challenge-body");
    if (ch.kind === "photo") {
      const test = ch.tests.photo || caseTests[1].photo;
      $("#challenge-type").textContent = "PHOTO FORENSICS";
      $("#challenge-title").textContent = test.title;
      $("#challenge-copy").textContent = test.copy;
      panel.innerHTML = `<div class="photo-inspection">
        <div class="photo-bridge"></div><div class="photo-calendar">MARKER<b>${test.month}</b></div>
        <div class="photo-puddle"></div><div class="photo-shadow-error"></div>
        <div class="inspection-lens" id="inspection-lens">⌕</div>
        <button class="photo-hotspot" data-spot="puddle" aria-label="Inspect puddle" style="left:13%;bottom:3px"></button>
        <button class="photo-hotspot" data-spot="calendar" aria-label="Inspect calendar" style="right:10%;top:14px"></button>
        <button class="photo-hotspot" data-spot="shadow" aria-label="Inspect shadow" style="left:45%;top:112px"></button>
      </div>`;
      panel.querySelectorAll("[data-spot]").forEach(button =>
        button.addEventListener("click", () => this.inspectPhoto(button)));
      const photo = panel.querySelector(".photo-inspection");
      photo.addEventListener("pointermove", event => {
        const bounds = photo.getBoundingClientRect();
        const lens = $("#inspection-lens");
        lens.style.left = `${event.clientX - bounds.left}px`;
        lens.style.top = `${event.clientY - bounds.top}px`;
      });
      photo.addEventListener("click", event => {
        if (event.target.closest("[data-spot]")) return;
        ch.time = Math.max(0, ch.time - 1);
        audioEngine.puzzleIncorrect();
        $("#challenge-hint").textContent = "No contradiction there. Keep inspecting the weather, date, and light.";
      });
      $("#challenge-meter-label").textContent = "DISCREPANCIES";
      $("#challenge-hint").textContent = test.hint;
    } else if (ch.kind === "shred") {
      ch.stripOrder = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - .5);
      if (ch.stripOrder.every((value, i) => value === i)) [ch.stripOrder[0], ch.stripOrder[1]] = [ch.stripOrder[1], ch.stripOrder[0]];
      $("#challenge-type").textContent = "SHREDDED TENDER · GUARD PATROL";
      $("#challenge-title").textContent = "Reconstruct the rigged specification.";
      $("#challenge-copy").textContent = "Drag the six tender strips into their original left-to-right order before security returns.";
      panel.innerHTML = `<div class="shred-workspace" id="shred-workspace"></div>`;
      this.renderShredStrips();
      $("#challenge-meter-label").textContent = "PATROL";
      $("#challenge-hint").textContent = characters[appState.character].id === "mahabir" ? "Mountain Patience perk: guard patrol slowed by 8 seconds." : "Read the sentence fragments before moving them.";
    } else if (ch.kind === "audio") {
      $("#challenge-type").textContent = "LEAKED WIRETAP";
      $("#challenge-title").textContent = "Pull the voice out of the noise.";
      $("#challenge-copy").textContent = "Balance bass, mid, and treble until the minister's voice frequency resolves.";
      panel.innerHTML = `<div class="audio-console">
        <div class="waveform" id="wiretap-wave">${Array.from({length:38},(_,i)=>`<i style="--wave:${18+Math.sin(i*.8)*12+Math.random()*48}px"></i>`).join("")}</div>
        <div class="equalizer">
          ${["Bass","Mid","Treble"].map((name,i)=>`<label class="eq-row">${name}<input type="range" min="0" max="100" value="50" data-eq="${i}"><b id="eq-${i}">50</b></label>`).join("")}
        </div>
        <div class="wiretap-subtitle" id="wiretap-subtitle">[ CONSTRUCTION NOISE · VOICE UNINTELLIGIBLE ]</div>
      </div>`;
      panel.querySelectorAll("[data-eq]").forEach(input => input.addEventListener("input", () => this.adjustWiretap()));
      $("#challenge-meter-label").textContent = "SIGNAL";
      $("#challenge-hint").textContent = "Human speech lives mostly in the middle frequencies.";
    } else if (ch.kind === "shell") {
      $("#challenge-type").textContent = "SHELL COMPANY STRING BOARD";
      $("#challenge-title").textContent = "Find the shared identity.";
      $("#challenge-copy").textContent = "Select a contractor, then connect it to its registered contact. Two different winners hide behind the same PO Box.";
      panel.innerHTML = `<div class="shell-board">
        <svg class="shell-lines" id="shell-lines" aria-hidden="true"></svg>
        <div class="shell-column">
          <button class="shell-node" data-company="c0"><b>Everest Relief Pvt.</b>Winning contractor #1</button>
          <button class="shell-node" data-company="c1"><b>Himal Supply Co.</b>Winning contractor #2</button>
          <button class="shell-node" data-company="c2"><b>Janata Works</b>Winning contractor #3</button>
        </div>
        <div class="shell-column">
          <button class="shell-node" data-contact="t0"><b>PO Box 445</b>Putalisadak, Kathmandu</button>
          <button class="shell-node" data-contact="t1"><b>Phone 01-5550142</b>Baneshwor, Kathmandu</button>
          <button class="shell-node" data-contact="t2"><b>PO Box 901</b>Lazimpat, Kathmandu</button>
        </div>
      </div>`;
      panel.querySelectorAll("[data-company]").forEach(button => button.addEventListener("click", () => this.selectShellCompany(button)));
      panel.querySelectorAll("[data-contact]").forEach(button => button.addEventListener("click", () => this.connectShellContact(button)));
      $("#challenge-meter-label").textContent = "LINKS";
      $("#challenge-hint").textContent = "Read the registration details. Guessing costs time and credibility.";
    } else if (ch.kind === "redaction") {
      $("#challenge-type").textContent = "REDACTION ERASER";
      $("#challenge-title").textContent = "Reveal the memo without tearing it.";
      $("#challenge-copy").textContent = "Hold and scrub only over the black marker. Solvent outside the redactions damages the fragile paper.";
      panel.innerHTML = `<div class="redaction-wrap"><canvas id="redaction-canvas" width="700" height="230"></canvas><span class="paper-health" id="paper-health">PAPER 100%</span></div>`;
      this.setupRedaction();
      $("#challenge-meter-label").textContent = "REVEALED";
      $("#challenge-hint").textContent = "Precision matters more than frantic movement.";
    } else if (ch.kind === "cross") {
      $("#challenge-type").textContent = "LIVE TV DENIAL · CROSS-EXAMINATION";
      $("#challenge-title").textContent = "Interrupt and object.";
      $("#challenge-copy").textContent = "The official is rewriting the record live. Select the evidence that directly contradicts the statement.";
      panel.innerHTML = `<div class="cross-statement">“I was not in Kathmandu on the 14th, and I have never communicated with that contractor.”</div>
        <div class="cross-options">${ch.options.map((option,i)=>`<button class="cross-option" data-cross="${i}"><b>EVIDENCE ${String(i+1).padStart(2,"0")}</b>${option}</button>`).join("")}</div>`;
      panel.querySelectorAll("[data-cross]").forEach(button => button.addEventListener("click", () => this.answerCross(Number(button.dataset.cross))));
      $("#challenge-meter-label").textContent = "LIVE WINDOW";
      $("#challenge-hint").textContent = "Choose the record that proves presence or direct contact—not merely suspicious behavior.";
    } else if (ch.kind === "witness") {
      const test = ch.tests.witness;
      $("#challenge-type").textContent = "WITNESS INTERVIEW";
      $("#challenge-title").textContent = test.title;
      $("#challenge-copy").textContent = test.copy;
      panel.innerHTML = `<div class="challenge-options">${test.options.map((option, index) =>
        `<button class="dialogue-option" data-dialogue="${index}"><b>${option[0]}</b><span>${option[1]}</span></button>`
      ).join("")}</div>`;
      panel.querySelectorAll("[data-dialogue]").forEach(button =>
        button.addEventListener("click", () => this.answerWitness(Number(button.dataset.dialogue))));
      $("#challenge-meter-label").textContent = "SOURCE SAFETY";
      $("#challenge-hint").textContent = `${test.hint}${["sudan", "rishi"].includes(characters[appState.character].id) ? " Networker perk: stronger starting rapport." : ""}`;
    } else if (ch.kind === "document") {
      const test = ch.tests.document;
      ch.mismatch = test.correct;
      $("#challenge-type").textContent = test.type;
      $("#challenge-title").textContent = test.title;
      $("#challenge-copy").textContent = test.copy;
      panel.innerHTML = `<div class="ledger-grid"><span class="ledger-heading">RECORD</span><span class="ledger-heading">TEST VALUE</span>${test.rows.map((row,i) =>
        `<button class="ledger-cell" data-ledger="${i}">${row[0]}</button><button class="ledger-cell" data-ledger="${i}">${row[1]}</button>`).join("")}</div>`;
      panel.querySelectorAll("[data-ledger]").forEach(button =>
        button.addEventListener("click", () => this.answerLedger(Number(button.dataset.ledger))));
      $("#challenge-meter-label").textContent = "SCAN";
      $("#challenge-hint").textContent = `${test.hint}${characters[appState.character].id === "nikolas" ? " Tech Analyst perk: +10 seconds." : ""}`;
    } else {
      const test = ch.tests.digital;
      ch.sequence = [...test.sequence];
      $("#challenge-type").textContent = "METADATA DECRYPTION";
      $("#challenge-title").textContent = test.title;
      $("#challenge-copy").textContent = test.copy;
      panel.innerHTML = `<div class="trace-sequence">${ch.sequence.map((key,i) => `<span class="trace-key ${i === 0 ? "current" : ""}" data-trace="${i}">${key}</span>`).join("")}</div>`;
      $("#challenge-meter-label").textContent = "TRACE";
      $("#challenge-hint").textContent = test.hint;
    }
    this.updateChallengeUI();
  },

  inspectPhoto(button) {
    const ch = this.challenge;
    if (!ch || ch.kind !== "photo") return;
    const spot = button.dataset.spot;
    if (ch.foundSpots.has(spot)) return;
    ch.foundSpots.add(spot);
    button.classList.add("found");
    const details = {
      puddle: this.level.number === 0 ? "Standing water on an unused plot" : "Fresh monsoon puddle",
      calendar: this.level.number === 0 ? "Site marker still reads EMPTY" : "Captured marker reads JUL",
      shadow: this.level.number === 0 ? "No completed structure casts a shadow" : "Shadow contradicts claimed time",
    };
    $("#challenge-hint").textContent = `${details[spot]} · ${ch.foundSpots.size}/3 discrepancies logged`;
    this.updateChallengeUI();
    if (ch.foundSpots.size === 3) this.finishChallenge();
  },

  renderShredStrips() {
    const ch = this.challenge;
    const workspace = $("#shred-workspace");
    if (!ch || !workspace) return;
    const fragments = ["Tender requires", "the vehicle model", "XR-7 exclusively,", "available only from", "Himal Auto Dealer", "— sole qualified bidder."];
    workspace.innerHTML = ch.stripOrder.map((id, position) =>
      `<div class="paper-strip ${id === position ? "correct" : ""}" draggable="true" data-strip-position="${position}">${fragments[id]}</div>`
    ).join("");
    workspace.querySelectorAll(".paper-strip").forEach(strip => {
      strip.addEventListener("dragstart", event => {
        ch.dragPosition = Number(strip.dataset.stripPosition);
        strip.classList.add("dragging");
        event.dataTransfer.effectAllowed = "move";
      });
      strip.addEventListener("dragend", () => strip.classList.remove("dragging"));
      strip.addEventListener("dragover", event => event.preventDefault());
      strip.addEventListener("drop", event => {
        event.preventDefault();
        const target = Number(strip.dataset.stripPosition);
        const source = ch.dragPosition;
        if (!Number.isInteger(source) || source === target) return;
        [ch.stripOrder[source], ch.stripOrder[target]] = [ch.stripOrder[target], ch.stripOrder[source]];
        ch.sequenceIndex = ch.stripOrder.filter((value, i) => value === i).length;
        if (ch.stripOrder[target] !== target && ch.stripOrder[source] !== source) audioEngine.puzzleIncorrect();
        this.renderShredStrips();
        this.updateChallengeUI();
        if (ch.sequenceIndex === ch.stripOrder.length) this.finishChallenge();
      });
    });
  },

  adjustWiretap() {
    const ch = this.challenge;
    if (!ch || ch.kind !== "audio") return;
    const values = $$("[data-eq]").map((input, i) => {
      $(`#eq-${i}`).textContent = input.value;
      return Number(input.value);
    });
    const target = [20, 78, 35];
    const distance = values.reduce((sum, value, i) => sum + Math.abs(value - target[i]), 0);
    ch.signal = Math.max(0, 100 - distance * 1.15);
    const clear = values.every((value, i) => Math.abs(value - target[i]) <= 12);
    ch.audioClear = clear;
    $("#wiretap-wave").classList.toggle("clean", clear);
    $("#wiretap-subtitle").classList.toggle("clear", clear);
    $("#wiretap-subtitle").textContent = clear
      ? "MINISTER: “Move Rs. 25 lakh through the renovation account. My cut is fifteen percent.”"
      : "[ CONSTRUCTION NOISE · VOICE UNINTELLIGIBLE ]";
    this.updateChallengeUI();
    if (clear) setTimeout(() => this.challenge?.kind === "audio" && this.challenge.audioClear && this.finishChallenge(), 450);
  },

  selectShellCompany(button) {
    const ch = this.challenge;
    if (!ch || ch.kind !== "shell" || ch.matches.has(button.dataset.company)) return;
    $$("[data-company]").forEach(node => node.classList.remove("selected"));
    ch.selectedCompany = button.dataset.company;
    button.classList.add("selected");
  },

  connectShellContact(button) {
    const ch = this.challenge;
    if (!ch || ch.kind !== "shell" || !ch.selectedCompany) {
      $("#challenge-hint").textContent = "Select a contractor first.";
      return;
    }
    const correct = { c0: "t0", c1: "t0", c2: "t2" };
    const company = ch.selectedCompany;
    if (correct[company] === button.dataset.contact) {
      ch.matches.add(company);
      ch.shellConnections.push({ company, contact: button.dataset.contact });
      $(`[data-company="${company}"]`)?.classList.remove("selected");
      $(`[data-company="${company}"]`)?.classList.add("matched");
      button.classList.add("matched");
      ch.selectedCompany = null;
      $("#challenge-hint").textContent = `${ch.matches.size}/3 registry links verified.`;
      this.redrawShellLines();
      this.updateChallengeUI();
      if (ch.matches.size === 3) this.finishChallenge();
    } else {
      ch.time -= 2;
      this.loseCredibility(2);
      audioEngine.puzzleIncorrect();
      button.classList.add("wrong");
      setTimeout(() => button?.classList.remove("wrong"), 280);
      $("#challenge-hint").textContent = "That registration detail does not match. −2 seconds, −2 credibility.";
    }
  },

  redrawShellLines() {
    const svg = $("#shell-lines");
    const board = svg?.closest(".shell-board");
    if (!svg || !board || !this.challenge) return;
    const bounds = board.getBoundingClientRect();
    svg.innerHTML = this.challenge.shellConnections.map(connection => {
      const from = $(`[data-company="${connection.company}"]`)?.getBoundingClientRect();
      const to = $(`[data-contact="${connection.contact}"]`)?.getBoundingClientRect();
      if (!from || !to) return "";
      return `<line x1="${from.right - bounds.left}" y1="${from.top + from.height/2 - bounds.top}" x2="${to.left - bounds.left}" y2="${to.top + to.height/2 - bounds.top}" stroke="#a91f2b" stroke-width="4"/>`;
    }).join("");
  },

  setupRedaction() {
    const ch = this.challenge;
    const canvas = $("#redaction-canvas");
    if (!ch || !canvas) return;
    const context = canvas.getContext("2d");
    const overlay = document.createElement("canvas");
    overlay.width = canvas.width;
    overlay.height = canvas.height;
    const cover = overlay.getContext("2d");
    const redactions = [
      { x: 170, y: 61, w: 250, h: 25 },
      { x: 304, y: 113, w: 205, h: 25 },
      { x: 137, y: 166, w: 170, h: 25 },
    ];
    ch.redactions = redactions;
    ch.revealed = 0;
    ch.scrubbedCells = new Set();

    const drawMemo = () => {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#eee2c9";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = "#332a2d";
      context.font = "700 17px Mukta";
      context.fillText("OFFICE OF THE CABINET SECRETARIAT · INTERNAL MEMORANDUM", 35, 35);
      context.font = "16px Mukta";
      context.fillText("Transfer authorization granted to Minister R. K. Sharma", 42, 79);
      context.fillText("Approved amount: Rs. 4,75,00,000 via Horizon Development", 42, 131);
      context.fillText("Final beneficiary account: 0091-KTM-CABINET", 42, 184);
      context.strokeStyle = "#8f8173";
      context.strokeRect(25, 15, 650, 198);
      context.drawImage(overlay, 0, 0);
    };
    cover.clearRect(0, 0, overlay.width, overlay.height);
    cover.fillStyle = "#141116";
    redactions.forEach(rect => cover.fillRect(rect.x, rect.y, rect.w, rect.h));
    drawMemo();

    let drawing = false;
    const scrub = event => {
      if (!drawing || !this.challenge || this.challenge.kind !== "redaction") return;
      const bounds = canvas.getBoundingClientRect();
      const x = (event.clientX - bounds.left) * canvas.width / bounds.width;
      const y = (event.clientY - bounds.top) * canvas.height / bounds.height;
      const inside = redactions.some(rect => x >= rect.x - 7 && x <= rect.x + rect.w + 7 && y >= rect.y - 7 && y <= rect.y + rect.h + 7);
      if (inside) {
        cover.save();
        cover.globalCompositeOperation = "destination-out";
        cover.beginPath();
        cover.arc(x, y, 16, 0, Math.PI * 2);
        cover.fill();
        cover.restore();
        const cell = `${Math.floor(x / 14)}:${Math.floor(y / 12)}`;
        ch.scrubbedCells.add(cell);
        ch.revealed = Math.min(100, ch.scrubbedCells.size / 82 * 100);
        drawMemo();
        this.updateChallengeUI();
        if (ch.revealed >= 82) this.finishChallenge();
      } else {
        ch.paperDamage += 0.25;
        $("#paper-health").textContent = `PAPER ${Math.round(Math.max(0, 100 - ch.paperDamage * 8))}%`;
        if (ch.paperDamage >= 12) {
          this.loseCredibility(12);
          ch.evidence.label = "Whistleblower memo transcription";
          ch.evidence.type = "witness";
          this.failChallenge("The solvent tore the memo. A whistleblower transcription is now your only alternative.");
        }
      }
    };
    canvas.addEventListener("pointerdown", event => { drawing = true; canvas.setPointerCapture(event.pointerId); scrub(event); });
    canvas.addEventListener("pointermove", scrub);
    canvas.addEventListener("pointerup", () => { drawing = false; });
    canvas.addEventListener("pointercancel", () => { drawing = false; });
  },

  answerCross(index) {
    const ch = this.challenge;
    if (!ch || ch.kind !== "cross") return;
    if (index === ch.correctIndex) {
      audioEngine.puzzleCorrect();
      this.crossExamPassed = true;
      this.credibility = Math.min(100, this.credibility + 5);
      this.closeChallenge();
      this.combo("OBJECTION SUSTAINED!");
      this.toast("DENIAL CONTRADICTED", "The live statement collapses against your own evidence.");
      setTimeout(() => this.publish(), 550);
    } else {
      ch.time -= 3;
      this.loseCredibility(4);
      audioEngine.puzzleIncorrect();
      $(`[data-cross="${index}"]`)?.classList.add("wrong");
      $("#challenge-hint").textContent = "That raises suspicion, but does not directly contradict the statement. −3 seconds.";
    }
  },

  updateChallenge(dt) {
    const ch = this.challenge;
    if (!ch) return;
    ch.time -= dt;
    if (ch.kind === "witness") ch.trust = Math.max(0, ch.trust - dt * 1.5);
    this.updateChallengeUI();
    if (ch.time <= 0) {
      if (ch.kind === "photo") {
        this.loseCredibility(10);
        this.failChallenge("The official's December story became the public anchor. −10 credibility.");
      } else if (ch.kind === "audio") {
        ch.evidence.label = "Call-payment correlation record";
        ch.evidence.type = "document";
        this.failChallenge("Signal dropped. The lead is now a slower financial-correlation check.");
      } else {
        this.failChallenge("The lead went cold before verification.");
      }
    }
  },

  updateChallengeUI() {
    const ch = this.challenge;
    if (!ch) return;
    const value = ch.kind === "witness" ? ch.trust :
      ch.kind === "digital" ? ch.sequenceIndex / Math.max(1, ch.sequence.length) * 100 :
      ch.kind === "photo" ? ch.foundSpots.size / 3 * 100 :
      ch.kind === "shred" ? ch.sequenceIndex / 6 * 100 :
      ch.kind === "audio" ? (ch.signal || 0) :
      ch.kind === "shell" ? ch.matches.size / 3 * 100 :
      ch.kind === "redaction" ? (ch.revealed || 0) :
      ch.time / ch.maxTime * 100;
    $("#challenge-time").textContent = ch.time.toFixed(1);
    $("#challenge-meter-value").textContent = `${Math.round(value)}%`;
    $("#challenge-meter-bar").style.width = `${Math.max(0, value)}%`;
  },

  answerWitness(choice) {
    const ch = this.challenge;
    if (!ch || ch.kind !== "witness") return;
    const test = ch.tests.witness;
    if (choice === test.correct) {
      ch.trust = 100;
      this.credibility = Math.min(100, this.credibility + 4);
      this.finishChallenge(test.success);
    } else {
      ch.trust = Math.max(0, ch.trust - 24);
      ch.time -= 3;
      this.loseCredibility(3);
      audioEngine.puzzleIncorrect();
      $(`[data-dialogue="${choice}"]`)?.classList.add("wrong");
      $("#challenge-hint").textContent = `${test.hint} That choice increased the source’s risk. −3 seconds.`;
    }
  },

  answerLedger(index) {
    const ch = this.challenge;
    if (!ch || ch.kind !== "document") return;
    if (index === ch.mismatch) {
      this.finishChallenge(ch.tests.document.success);
    } else {
      ch.time -= 2.5;
      audioEngine.puzzleIncorrect();
      $("#challenge-hint").textContent = "Those figures reconcile. −2.5 seconds.";
      $(`[data-ledger="${index}"]`)?.classList.add("wrong");
    }
  },

  answerTrace(code) {
    const ch = this.challenge;
    if (!ch || ch.kind !== "digital") return;
    const key = code.replace("Key", "");
    const nodes = $$(".trace-key");
    if (key === ch.sequence[ch.sequenceIndex]) {
      nodes[ch.sequenceIndex].classList.remove("current");
      nodes[ch.sequenceIndex].classList.add("done");
      ch.sequenceIndex++;
      if (ch.sequenceIndex >= ch.sequence.length) {
        this.finishChallenge();
      } else {
        nodes[ch.sequenceIndex].classList.add("current");
      }
    } else {
      ch.time -= 1.5;
      audioEngine.puzzleIncorrect();
      const current = nodes[ch.sequenceIndex];
      current.classList.add("wrong");
      setTimeout(() => current?.classList.remove("wrong"), 260);
    }
  },

  failChallenge(message) {
    audioEngine.puzzleIncorrect();
    this.toast("VERIFICATION INCOMPLETE", message);
    this.closeChallenge();
    this.remaining -= 5;
  },

  finishChallenge(message) {
    const evidence = this.challenge.evidence;
    audioEngine.puzzleCorrect();
    this.closeChallenge();
    this.completeEvidence(evidence);
    if (message) this.toast("VERIFICATION RESULT", message);
  },

  closeChallenge() {
    $("#challenge-panel").classList.remove("open");
    this.challenge = null;
    this.paused = false;
    this.last = performance.now();
  },

  completeEvidence(e, contributor = this.squad?.members[0]) {
    if (e.found) return;
    e.found = true;
    this.boardReady = false;
    if (contributor) {
      contributor.contribution++;
      this.renderSquadHUD();
    }
    this.found.push(e.label);
    const c = characters[appState.character];
    const doubled = c.id === "aasika" && this.specialTimer > 0;
    const base = Math.floor(88 / this.level.needed);
    this.credibility = Math.min(100, this.credibility + base * (doubled ? 2 : 1));
    const collectedAt = performance.now() / 1000;
    this.recentFinds.push(collectedAt);
    this.recentFinds = this.recentFinds.filter(time => collectedAt - time < 4);
    const pickupPitch = this.recentFinds.length;
    audioEngine.clue(pickupPitch);
    if (this.recentFinds.length >= 3) {
      this.credibility = Math.min(100, this.credibility + 10);
      this.combo("RAPID EVIDENCE CHAIN ×2");
      this.recentFinds = [];
    }
    const category = e.type === "witness" ? "WITNESS COOPERATES" : "EVIDENCE VERIFIED";
    this.toast(category, e.label);
    this.burst(e.x + e.w / 2, e.y + e.h / 2, PALETTE.gold, 28);
    this.spawnCredibilityParticles(e);
    const massive = /leak|memorandum|wiretap|server|metadata|ledger|manifest/i.test(e.label);
    if (massive) {
      this.hitStop = .1;
      this.pendingShake = 15;
    } else {
      this.shake = 7;
    }
    this.flash = .55;
    if (this.found.length >= this.level.needed) {
      this.credibility = Math.max(92, this.credibility);
      this.combo("CASE BREAKTHROUGH!");
      $("#objective-text").textContent = "Open TAB and connect the evidence chain";
    } else {
      const minimum = minimumEvidence(this.level);
      $("#objective-text").textContent = this.found.length >= minimum
        ? "A weak exposé is possible · gather more proof or compile with TAB"
        : `${this.level.needed - this.found.length} verified lead${this.level.needed - this.found.length === 1 ? "" : "s"} remain`;
    }
  },

  spawnCredibilityParticles(evidence) {
    const startX = evidence.x - this.cameraX + evidence.w / 2;
    const startY = evidence.y + evidence.h / 2;
    for (let i = 0; i < 22; i++) {
      this.magnetParticles.push({
        sx: startX + (Math.random() - .5) * 34,
        sy: startY + (Math.random() - .5) * 34,
        x: startX,
        y: startY,
        tx: 105 + Math.random() * 55,
        ty: 160 + Math.random() * 44,
        t: -Math.random() * .18,
        duration: .55 + Math.random() * .3,
        arc: 35 + Math.random() * 100,
        size: 3 + Math.random() * 6,
        arrived: false,
      });
    }
  },

  useSpecial() {
    if (!this.running || this.paused || this.cooldown > 0) return;
    const c = characters[appState.character];
    this.cooldown = this.cooldownMax;
    this.specialTimer = c.id === "punya" ? 12 : 8;
    audioEngine.special();
    this.flash = Math.max(this.flash, .7);
    this.combo(c.ability);
    this.burst(this.player.x, this.player.y, c.color, 36);
    if (c.id === "balen") {
      const target = this.evidence.find(e => !e.found && !e.fake && Math.abs(e.x - this.player.x) < 650);
      if (target) { target.revealed = true; this.toast("DEMO MODE", "A nearby evidence cache has been exposed."); }
    } else if (c.id === "sudan" || c.id === "rishi") {
      this.evidence.filter(e => e.type === "witness" && !e.found).forEach(e => e.revealed = true);
      if (c.id === "rishi") {
        const target = this.evidence.find(e => !e.found && !e.fake);
        if (target) target.revealed = true;
      }
    } else if (c.id === "nikolas") {
      const target = this.evidence.find(e => !e.found && !e.fake && ["document","digital","ledger"].includes(e.type));
      if (target) {
        this.completeEvidence(target);
        this.toast("AUTO-DECRYPTED", `${target.label} verified by the Tech Analyst.`);
      }
    } else if (c.id === "mahabir") {
      this.integrity = Math.min(100, this.integrity + 35);
      this.bribeActive = false;
    }
  },

  shieldUp() {
    if (!this.running || this.paused) return;
    this.shield = 2;
    audioEngine.shield();
    this.flash = Math.max(this.flash, .35);
    this.bribeActive = false;
    this.toast("INTEGRITY SHIELD", "Official countermoves blocked for 2 seconds.");
  },

  popBubble() {
    if (!this.player?.trapped) return false;
    this.bubbleEscapes++;
    this.shake = 3;
    if (this.bubbleEscapes >= 5) {
      const bubble = this.bubbles.find(item => item.trapping && !item.popped);
      if (bubble) {
        bubble.popped = true;
        bubble.trapping = false;
        this.burst(bubble.x + bubble.w / 2, bubble.y + bubble.h / 2, "#b23a79", 30);
      }
      this.player.trapped = false;
      this.player.vy = -360;
      audioEngine.bubblePop();
      this.combo("BUBBLE BURST!");
      this.toast("TRAP ESCAPED", "Corruption cannot hold under enough pressure.");
    }
    return true;
  },

  rejectBribe() {
    if (!this.bribeActive) return;
    this.bribeActive = false;
    this.integrity = Math.min(100, this.integrity + 8);
    this.credibility = Math.min(100, this.credibility + 4);
    this.swat = 1;
    this.flash = 1;
    audioEngine.bribeReject();
    this.combo("NOT FOR SALE!");
    this.toast("BRIBE REJECTED", "They underestimated the price of your integrity.");
  },

  triggerInterference() {
    if (this.shield > 0) {
      this.toast("COUNTERMOVE BLOCKED", "The integrity shield held.");
      return;
    }
    if (this.level.number >= 2 && Math.random() < .48) {
      this.bribeActive = true;
      this.bribeTimer = 8;
      audioEngine.warning();
      this.toast("ENVELOPE OFFERED · PRESS B", `Rs. ${2000 + this.level.number * 1000}. They think THAT is what your integrity costs.`);
    } else {
      this.damage(7 + this.level.number, "Misinformation cloud: movement disrupted.");
      this.bribeActive = true;
      setTimeout(() => this.bribeActive = false, 4500);
    }
  },

  loseCredibility(amount) {
    this.credibility = Math.max(0, this.credibility - amount);
    audioEngine.credibilityLoss();
  },

  damage(amount, message) {
    if (this.shield > 0) return;
    this.integrity = Math.max(0, this.integrity - amount);
    audioEngine.obstacle();
    this.shake = 11;
    this.toast("OFFICIAL COUNTERMOVE", message);
  },

  publish() {
    const boardOpen = $("#case-file").classList.contains("open");
    if (!this.running || (this.paused && !boardOpen)) return;
    const minimum = minimumEvidence(this.level);
    if (this.found.length < minimum) {
      this.toast("CASE NOT READY", `${minimum - this.found.length} more verified lead${minimum - this.found.length === 1 ? "" : "s"} needed for even a provisional exposé.`);
      return;
    }
    if (!this.boardReady) {
      this.toast("EXPOSÉ NOT COMPILED", "Press TAB and connect every verified evidence card to the official.");
      if (!boardOpen) openCaseFile();
      return;
    }
    $("#case-file").classList.remove("open");
    this.paused = false;
    if (!this.level.daily && this.level.number >= 4 && !this.crossExamPassed) {
      this.startCrossExamination();
      return;
    }
    this.earlyPublish = this.found.length < this.level.needed;
    this.running = false;
    this.credibility = Math.min(100, Math.round(this.credibility + this.integrity / 20));
    this.applyCampaignConsequences();
    const wonLevel = this.level.number;
    if (!this.level.daily && !this.level.squad && wonLevel >= appState.unlocked) {
      appState.unlocked = Math.min(5, wonLevel + 1);
      localStorage.setItem("pardaUnlocked", appState.unlocked);
    }
    appState.solved += 1;
    appState.best = Math.max(appState.best, this.credibility);
    appState.profileCred += 25 + Math.floor(this.credibility / 10);
    const xpEarned = Math.round(this.credibility * 1.5 + this.integrity / 2);
    appState.xp += xpEarned;
    localStorage.setItem("pardaSolved", appState.solved);
    localStorage.setItem("pardaBest", appState.best);
    localStorage.setItem("pardaCred", appState.profileCred);
    localStorage.setItem("pardaXP", appState.xp);
    this.playPublishCinematic();
  },

  playPublishCinematic() {
    const cinematic = $("#publish-cinematic");
    audioEngine.silence();
    cinematic.classList.remove("drop", "build");
    void cinematic.offsetWidth;
    cinematic.classList.add("drop");
    setTimeout(() => {
      cinematic.classList.add("build");
      audioEngine.typewriter();
    }, 800);
    setTimeout(() => showResult(this), 1450);
  },

  applyCampaignConsequences() {
    const faction = this.level.faction;
    const perfect = !this.earlyPublish && this.integrity >= 95 && this.credibility >= 95 && this.bribesUsed === 0;
    if (this.earlyPublish) {
      campaign.karma -= 2;
      campaign.heat[faction] = Math.min(100, (campaign.heat[faction] || 0) + 18);
      if (!campaign.revenge.some(entry => entry.official === this.level.official)) {
        campaign.revenge.push({ official: this.level.official, level: this.level.number, faction });
      }
    } else if (perfect) {
      campaign.karma += 3;
      campaign.heat[faction] = Math.max(0, (campaign.heat[faction] || 0) - 12);
      if (!campaign.weakened.includes(faction)) campaign.weakened.push(faction);
    } else {
      campaign.karma += 1;
      campaign.heat[faction] = Math.min(100, (campaign.heat[faction] || 0) + 10);
    }
    if (this.bribesUsed > 0) {
      campaign.smear = Math.min(24, this.bribesUsed * 8);
      campaign.karma -= this.bribesUsed;
    }
    if (this.activeRevenge) {
      campaign.revenge = campaign.revenge.filter(entry => entry.official !== this.activeRevenge.official);
    }
    if (this.level.daily && campaign.dailyDate !== localDateKey()) {
      const today = localDateKey();
      const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
      campaign.dailyStreak = campaign.dailyDate === yesterday ? campaign.dailyStreak + 1 : 1;
      campaign.dailyDate = today;
      const badges = ["Monsoon Source Badge", "Midnight Press Pass", "Copper Lens Pin", "Himalayan Tipster Badge"];
      const badge = badges[campaign.dailyStreak % badges.length];
      if (!campaign.badges.includes(badge)) campaign.badges.push(badge);
    }
    saveCampaign();
  },

  outmaneuvered() {
    this.running = false;
    keys.clear();
    audioEngine.outmaneuvered();
    const found = this.found.length;
    alert(`INVESTIGATION DEBRIEF\n\n✓ You secured ${found} verified lead${found === 1 ? "" : "s"}.\n✓ Your financial trail remains intact.\n✕ The official's allies buried the remaining evidence before publication.\n\nYou were outmaneuvered—not defeated. The same allies will be weaker next run.`);
    enterHub();
  },

  updateHUD() {
    const c = characters[appState.character];
    $("#hud-avatar").innerHTML = avatarSVG(c);
    $("#hud-name").textContent = c.name.toUpperCase();
    $("#hud-case-label").textContent = `${this.level.label} · ${this.level.faction.toUpperCase()} HEAT ${campaign.heat[this.level.faction] || 0}`;
    $("#hud-case-title").textContent = this.level.title.toUpperCase();
    $("#timer-value").textContent = formatTime(this.remaining);
    $("#timer-value").style.color = this.remaining < 30 ? "#ff4b3d" : PALETTE.gold;
    $("#timer-value").classList.toggle("urgent", this.remaining < 30);
    $("#game-cred").textContent = Math.max(0, Math.round(this.displayCredibility));
    $("#integrity-value").textContent = Math.round(this.integrity);
    $("#integrity-bar").style.width = `${this.integrity}%`;
    $("#special-hud-name").textContent = c.ability;
    $("#special-bar").style.width = `${100 - this.cooldown / this.cooldownMax * 100}%`;
    $("#evidence-track").innerHTML = Array.from({ length: this.level.needed }, (_, i) =>
      `<span class="evidence-pip ${i < this.found.length ? "found" : ""}">${i < this.found.length ? "✓" : i + 1}</span>`
    ).join("");
    syncPublishControls();
  },

  updatePrompt() {
    const bubble = $("#prompt-bubble");
    if (!this.nearEvidence || this.nearEvidence.found) { bubble.classList.add("hidden"); return; }
    const scaleX = canvas.clientWidth / canvas.width;
    const scaleY = canvas.clientHeight / canvas.height;
    bubble.style.left = `${(this.nearEvidence.x - this.cameraX + 20) * scaleX}px`;
    bubble.style.top = `${(this.nearEvidence.y - 5) * scaleY}px`;
    bubble.querySelector("span").textContent = this.nearEvidence.fake ? "VERIFY LEAD" : (this.nearEvidence.type === "witness" ? "INTERVIEW" : "INVESTIGATE");
    bubble.classList.remove("hidden");
  },

  toast(title, message) {
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<b>${title}</b><span>${message}</span>`;
    $("#toast-stack").prepend(el);
    setTimeout(() => el.remove(), 3300);
  },

  combo(text) {
    const el = $("#combo-pop");
    el.textContent = text;
    el.classList.remove("show");
    void el.offsetWidth;
    el.classList.add("show");
  },

  burst(x, y, color, count) {
    for (let i = 0; i < count; i++) this.particles.push({
      x, y, vx: (Math.random() - .5) * 440, vy: -Math.random() * 350 - 50,
      life: .5 + Math.random() * .8, color, size: 3 + Math.random() * 7,
    });
  },

  draw() {
    const width = canvas.width;
    const height = canvas.height;
    ctx.save();
    const sx = this.shake ? (Math.random() - .5) * this.shake : 0;
    const sy = this.shake ? (Math.random() - .5) * this.shake : 0;
    ctx.translate(sx, sy);
    drawSky(ctx, this.level, this.cameraX, width, height);
    ctx.save();
    ctx.translate(-this.cameraX, 0);
    drawCity(ctx, this.level, this.cameraX, this.worldWidth);
    this.platforms.forEach(p => { if (!p.fallen) drawPlatform(ctx, p, this.level); });
    this.evidence.forEach(e => { if (!e.found) drawEvidence(ctx, e, this.time, this.level); });
    this.bubbles.forEach(b => { if (!b.popped) drawBubble(ctx, b, this.time); });
    this.hazards.forEach(h => drawHazard(ctx, h, this.time));
    if (this.accomplice && !this.accomplice.caught && !this.accomplice.escaped) drawAccomplice(ctx, this.accomplice, this.time);
    if (this.rival) drawRival(ctx, this.rival, this.time);
    drawPlayer(ctx, this.player, characters[appState.character], this.time, this.shield);
    this.particles.forEach(pt => {
      ctx.globalAlpha = Math.min(1, pt.life * 2);
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
    });
    ctx.restore();
    this.magnetParticles.forEach(particle => {
      if (particle.t < 0) return;
      ctx.save();
      ctx.globalAlpha = Math.max(.15, 1 - particle.t * .35);
      ctx.fillStyle = PALETTE.gold;
      ctx.shadowColor = PALETTE.gold;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size * (1 - particle.t * .35), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    if (this.bribeActive) drawMisinformation(ctx, width, height, this.time);
    if (this.flash > 0) { ctx.fillStyle = `rgba(241,196,15,${this.flash * .25})`; ctx.fillRect(0,0,width,height); }
    if (this.swat > 0) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, this.swat * 1.8);
      ctx.translate(width * .58, height * .5);
      ctx.rotate(-.36);
      const slash = ctx.createLinearGradient(-240,0,240,0);
      slash.addColorStop(0,"transparent");slash.addColorStop(.5,"#fff4c4");slash.addColorStop(1,"transparent");
      ctx.fillStyle = slash;
      ctx.fillRect(-280,-5,560,10);
      ctx.fillStyle = PALETTE.gold;
      ctx.font = "700 46px Bangers";
      ctx.fillText("SWAT!", 35, -22);
      ctx.restore();
    }
    ctx.restore();
  },
};

function formatTime(value) {
  value = Math.max(0, Math.floor(value));
  return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`;
}

function evidenceType(label) {
  const value = label.toLowerCase();
  if (/testimony|witness|caretaker|parent|teacher|engineer|clerk|patient/.test(value)) return "witness";
  if (/photo/.test(value)) return "photo";
  if (/metadata|server|wiretap|digital/.test(value)) return "digital";
  if (/ledger|register|table|phone|company trail/.test(value)) return "ledger";
  return "document";
}

function minimumEvidence(level) {
  return level.daily || level.squad ? level.needed : Math.max(3, Math.ceil(level.needed * .6));
}

function rectsOverlap(a,b) { return a.x < b.x+b.w && a.x+a.w > b.x && a.y < b.y+b.h && a.y+a.h > b.y; }

function roundedRect(c, x, y, w, h, r) {
  c.beginPath(); c.roundRect(x,y,w,h,r); c.fill(); c.stroke();
}

function drawSky(c, level, cameraX, w, h) {
  const schemes = {
    sunset:["#ef934f","#805467","#273c51"], cloud:["#637883","#334350","#1d2935"],
    storm:["#4d5363","#292f3d","#161c27"], night:["#252d48","#17182c","#0e101d"], cold:["#193346","#111b29","#0b1019"],
  };
  const s = schemes[level.weather] || schemes.sunset;
  const g = c.createLinearGradient(0,0,0,h); g.addColorStop(0,s[0]);g.addColorStop(.48,s[1]);g.addColorStop(1,s[2]);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle=level.weather==="night"||level.weather==="cold"?"#d9e6db": "#ffd277";
  c.beginPath();c.arc(w*.78-cameraX*.02,135,48,0,Math.PI*2);c.fill();
  for(let i=0;i<18;i++){const x=(i*193-cameraX*.04)%(w+200);c.fillStyle="rgba(255,255,255,.12)";c.fillRect(x,90+(i%5)*31,2,2);}
  c.fillStyle="rgba(25,34,47,.35)";
  c.beginPath();c.moveTo(0,390);for(let x=0;x<=w;x+=100)c.lineTo(x,305+Math.sin((x+cameraX*.07)/155)*65);c.lineTo(w,620);c.lineTo(0,620);c.fill();
}

function drawCity(c, level, cameraX, worldWidth) {
  const offset = cameraX * .18;
  c.save(); c.translate(offset,0);
  for (let x=-200;x<worldWidth;x+=170) {
    const h=125+((x/170)%4)*25;
    c.fillStyle="rgba(22,27,37,.58)";c.fillRect(x,620-h,140,h);
    c.fillStyle="rgba(241,196,15,.16)";
    for(let wx=x+18;wx<x+125;wx+=28)for(let wy=620-h+20;wy<590;wy+=28)c.fillRect(wx,wy,11,9);
  }
  c.restore();
  // Distant architecture uses sloped silhouettes, low contrast, and haze so
  // it never shares the strong horizontal language of playable platforms.
  c.save();
  c.globalAlpha=.42;
  for(let x=0;x<worldWidth;x+=520){
    c.fillStyle="#2b2630";
    c.fillRect(x+95,478,300,142);
    c.beginPath();
    c.moveTo(x+70,478);c.lineTo(x+245,398);c.lineTo(x+420,478);c.closePath();c.fill();
    c.fillStyle="#17151d";c.fillRect(x+128,520,48,100);c.fillRect(x+314,520,48,100);
    c.fillStyle="rgba(212,179,107,.5)";c.fillRect(x+218,522,58,72);
    c.fillStyle="rgba(221,100,46,.45)";c.beginPath();c.moveTo(x+78,478);c.lineTo(x+245,407);c.lineTo(x+411,478);c.lineTo(x+390,478);c.lineTo(x+245,421);c.lineTo(x+100,478);c.closePath();c.fill();
    c.fillStyle="rgba(242,226,193,.55)";c.font="600 13px Mukta";c.fillText(level.number>=4?"सरकारी कार्यालय":"वडा कार्यालय",x+190,506);
  }
  c.fillStyle="rgba(14,11,16,.35)";for(let x=300;x<worldWidth;x+=410){c.fillRect(x,335,5,285);c.fillRect(x-28,358,61,5);}
  c.restore();
  const haze=c.createLinearGradient(0,390,0,625);haze.addColorStop(0,"rgba(70,76,88,.2)");haze.addColorStop(1,"rgba(32,28,36,.48)");c.fillStyle=haze;c.fillRect(0,390,worldWidth,235);
}

function drawPlatform(c,p,level){
  if(p.type==="ground"){
    c.fillStyle="#312b2d";c.fillRect(p.x,p.y,p.w,p.h);
    c.fillStyle="#66513e";c.fillRect(p.x,p.y,p.w,16);
    c.fillStyle="#453b36";for(let x=p.x;x<p.x+p.w;x+=85)c.fillRect(x,p.y+20,52,6);
  }else{
    if (p.collapsing && p.collapseTimer > 0) {
      c.save();
      c.translate((Math.random() - .5) * p.collapseTimer * 10, 0);
    }
    c.shadowColor="rgba(241,196,15,.25)";c.shadowBlur=10;
    c.fillStyle=p.type==="awning"?"#c74f2c":"#5a5057";c.strokeStyle="#171218";c.lineWidth=6;roundedRect(c,p.x,p.y,p.w,p.h,5);
    c.shadowBlur=0;
    c.fillStyle=PALETTE.gold;c.fillRect(p.x+6,p.y+3,p.w-12,5);
    c.fillStyle="#211b20";c.fillRect(p.x+14,p.y+p.h,p.w-28,11);
    c.fillStyle=PALETTE.orange;
    for(let x=p.x+22;x<p.x+p.w-20;x+=42){
      c.beginPath();c.moveTo(x,p.y+p.h+4);c.lineTo(x+9,p.y+p.h+4);c.lineTo(x+4.5,p.y+p.h+9);c.closePath();c.fill();
    }
    if (p.collapsing) {
      c.fillStyle="#c9baa4";
      for(let x=p.x+16;x<p.x+p.w-20;x+=38)c.fillRect(x,p.y-19,31,18);
      if (p.collapseTimer > 0) c.restore();
    }
  }
}

function drawBubble(c,b,time){
  c.save();c.translate(b.x,b.y);
  const pulse=1+Math.sin(time*4+b.phase)*.06;c.scale(pulse,pulse);
  const g=c.createRadialGradient(19,16,3,29,29,31);g.addColorStop(0,"rgba(255,190,220,.65)");g.addColorStop(.5,"rgba(166,42,112,.6)");g.addColorStop(1,"rgba(92,22,87,.82)");
  c.fillStyle=g;c.strokeStyle="#e565a7";c.lineWidth=4;c.beginPath();c.arc(29,29,27,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle="rgba(255,255,255,.65)";c.beginPath();c.arc(20,17,6,0,Math.PI*2);c.fill();
  c.fillStyle="#fff";c.font="700 17px Teko";c.fillText("भ्र",19,37);c.restore();
}

function drawAccomplice(c,a,time){
  c.save();c.translate(a.x,a.y);
  const run=Math.sin(time*16)*7;
  c.strokeStyle="#171218";c.lineWidth=7;c.lineCap="round";c.beginPath();c.moveTo(15,55);c.lineTo(9+run,78);c.moveTo(30,55);c.lineTo(35-run,78);c.stroke();
  c.fillStyle="#75536e";c.fillRect(5,24,35,38);
  c.fillStyle="#bd7952";c.beginPath();c.arc(23,14,16,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle="#171218";c.beginPath();c.arc(23,8,14,Math.PI,Math.PI*2);c.fill();
  c.fillStyle="#e9d7b8";c.strokeStyle="#171218";c.lineWidth=3;c.fillRect(-9,35,25,31);c.strokeRect(-9,35,25,31);
  c.fillStyle="#b33930";c.font="700 14px Teko";c.fillText("FILES",-7,54);
  c.fillStyle="#7bd7ef";c.beginPath();c.arc(39,14+Math.sin(time*8)*3,3,0,Math.PI*2);c.fill();c.restore();
}

function drawRival(c,r,time){
  c.save();c.translate(r.x,r.y);c.globalAlpha=.7;
  const run=Math.sin(time*13)*6;
  c.fillStyle="#09070b";c.strokeStyle="#44374a";c.lineWidth=4;
  c.beginPath();c.arc(22,13,16,0,Math.PI*2);c.fill();c.stroke();
  c.beginPath();c.roundRect(5,28,34,34,7);c.fill();c.stroke();
  c.lineWidth=7;c.beginPath();c.moveTo(14,58);c.lineTo(11+run,77);c.moveTo(31,58);c.lineTo(34-run,77);c.stroke();
  c.fillStyle=PALETTE.red;c.font="700 10px Teko";c.fillText("RIVAL",8,-8);c.restore();
}

function drawEvidence(c,e,time,level){
  const bob=Math.sin(e.phase)*5; c.save();c.translate(e.x,e.y+bob);
  if(e.revealed){c.strokeStyle=PALETTE.gold;c.lineWidth=3;c.beginPath();c.arc(e.w/2,e.h/2,34+Math.sin(time*4)*4,0,Math.PI*2);c.stroke();}
  c.shadowColor=e.fake?"#ff7f50":PALETTE.gold;c.shadowBlur=level.number>=2&&e.fake?22:12;
  if(e.type==="witness"){
    c.fillStyle="#b8754e";c.strokeStyle="#181218";c.lineWidth=5;c.beginPath();c.arc(19,12,12,0,Math.PI*2);c.fill();c.stroke();
    c.fillStyle=e.fake?"#ae4639":PALETTE.teal;c.beginPath();c.roundRect(5,25,29,31,6);c.fill();c.stroke();
    c.fillStyle="#fff";c.font="700 17px Mukta";c.fillText("?",14,48);
  } else {
    c.fillStyle=e.fake?"#e8cba4":"#f1e6cf";c.strokeStyle="#1d171c";c.lineWidth=5;c.beginPath();c.roundRect(2,0,36,47,3);c.fill();c.stroke();
    c.fillStyle=e.fake?"#cf5643":PALETTE.orange;c.fillRect(8,8,23,6);
    c.fillStyle="#7b6b61";for(let y=19;y<39;y+=7)c.fillRect(8,y,22-(y%3)*3,3);
  }
  c.restore();
}

function drawHazard(c,h,time){
  c.save();c.translate(h.x,h.y+Math.sin(time*3+h.phase)*5);
  c.fillStyle="#261c24";c.strokeStyle="#0f0c10";c.lineWidth=5;c.beginPath();c.roundRect(0,8,48,33,7);c.fill();c.stroke();
  c.fillStyle="#9b2f2b";c.beginPath();c.arc(24,6,14,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle="#fff";c.fillRect(15,2,6,4);c.fillRect(29,2,6,4);
  if(h.revenge){c.fillStyle=PALETTE.red;c.font="700 10px Teko";c.textAlign="center";c.fillText("TRANSFERRED OFFICIAL",24,-15);c.textAlign="left";}
  c.restore();
}

function drawPlayer(c,p,ch,time,shield){
  c.save();c.translate(p.x+p.w/2,p.y+p.h/2);c.scale(p.face,1);
  const run=Math.abs(p.vx)>30&&p.grounded?Math.sin(time*14):0;
  c.translate(0,Math.abs(run)*2);
  if(shield>0){c.strokeStyle=`rgba(241,196,15,${.55+Math.sin(time*9)*.25})`;c.lineWidth=6;c.beginPath();c.ellipse(0,0,43,57,0,0,Math.PI*2);c.stroke();}
  c.fillStyle="rgba(0,0,0,.3)";c.beginPath();c.ellipse(0,44,31,8,0,0,Math.PI*2);c.fill();
  c.strokeStyle="#171218";c.lineWidth=8;c.lineCap="round";
  c.beginPath();c.moveTo(-11,22);c.lineTo(-13+run*7,45);c.moveTo(11,22);c.lineTo(13-run*7,45);c.stroke();
  c.fillStyle=ch.accent;c.strokeStyle="#171218";c.lineWidth=6;c.beginPath();c.roundRect(-22,-8,44,43,9);c.fill();c.stroke();
  c.beginPath();c.moveTo(-18,2);c.lineTo(-31-run*5,19);c.moveTo(18,2);c.lineTo(31+run*5,16);c.stroke();
  c.fillStyle=ch.skin;c.beginPath();c.arc(0,-28,25,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle=ch.hair;c.beginPath();c.arc(0,-34,23,Math.PI,Math.PI*2);c.fill();
  c.fillStyle="#111";c.beginPath();c.arc(8,-29,3,0,Math.PI*2);c.fill();
  c.fillStyle=ch.color;c.fillRect(-18,4,36,6);
  c.fillStyle=PALETTE.gold;c.beginPath();c.arc(0,13,7,0,Math.PI*2);c.fill();
  c.restore();
}

function drawMisinformation(c,w,h,time){
  c.save();c.globalAlpha=.12;
  for(let i=0;i<12;i++){const x=(i*149+time*35)%(w+200)-100;const y=150+(i%5)*95;c.fillStyle=i%2?"#b9ccdf":"#d8d7cb";c.beginPath();c.arc(x,y,55+i%3*20,0,Math.PI*2);c.fill();}
  c.restore();
}

function openCaseFile() {
  if (!game.running) return;
  const panel = $("#case-file");
  panel.classList.toggle("open");
  game.paused = panel.classList.contains("open");
  $("#file-title").textContent = game.level.title;
  $("#file-note").textContent = game.level.note;
  if (panel.classList.contains("open")) renderCaseBoard();
}

function renderCaseBoard() {
  game.boardSelection = null;
  const container = $("#file-evidence");
  const cards = game.found.map((label, i) => ({
    id: `e-${i}`, label, kind: i === 0 ? "FINANCIAL RECORD" : i === game.found.length - 1 ? "CORROBORATION" : "VERIFIED EVIDENCE",
    x: 3 + (i % 4) * 23, y: 8 + Math.floor(i / 4) * 38, false: false,
  }));
  if (game.level.number >= 2) cards.push({
    id: "false-anchor", label: "Anonymous accusation", kind: "UNVERIFIED · PLANTED", x: 49, y: 58, false: true,
  });
  cards.push({
    id: "official", label: game.level.official, kind: "SUBJECT OF EXPOSÉ", x: 78, y: 66, official: true,
  });
  container.innerHTML = cards.map((card, i) =>
    `<button class="board-card ${card.false ? "false" : ""} ${card.official ? "official" : ""}" data-card-id="${card.id}"
      style="left:${card.x}%;top:${card.y}%;--tilt:${(i % 3 - 1) * 2.5}deg;--pin:${card.false ? PALETTE.red : card.official ? PALETTE.gold : PALETTE.teal}">
      <b>${card.label}</b><small>${card.kind}</small>
    </button>`).join("");
  container.querySelectorAll(".board-card").forEach(card =>
    card.addEventListener("click", () => selectBoardCard(card.dataset.cardId)));
  redrawBoard();
  syncPublishControls();
}

function selectBoardCard(id) {
  if (!game.boardSelection) {
    game.boardSelection = id;
    $(`[data-card-id="${id}"]`)?.classList.add("selected");
    $("#board-instruction").textContent = "Now select the evidence this card supports.";
    return;
  }
  if (game.boardSelection === id) {
    game.boardSelection = null;
    $(`[data-card-id="${id}"]`)?.classList.remove("selected");
    return;
  }
  const from = game.boardSelection;
  game.boardSelection = null;
  const first = $(`[data-card-id="${from}"]`);
  first?.classList.remove("selected");
  const edgeKey = [from, id].sort().join("|");
  if (game.boardLinks.some(link => link.key === edgeKey)) return;

  const fromFalse = from === "false-anchor";
  const toFalse = id === "false-anchor";
  if (fromFalse || toFalse) {
    game.loseCredibility(12);
    audioEngine.boardLink(false);
    game.boardLinks.push({ key: edgeKey, from, to: id, false: true });
    $("#board-instruction").textContent = "That planted lead weakened the exposé. −12 credibility.";
    game.toast("FALSE CONNECTION", "Emotion is not corroboration. Check the verified records.");
  } else {
    audioEngine.boardLink(true);
    game.boardLinks.push({ key: edgeKey, from, to: id, false: false });
    $("#board-instruction").textContent = "Connection pinned. Build one continuous chain to the official.";
  }
  evaluateBoard();
  redrawBoard();
  game.updateHUD();
}

function evaluateBoard() {
  const wasReady = game.boardReady;
  const realIds = game.found.map((_, i) => `e-${i}`);
  const validLinks = game.boardLinks.filter(link => !link.false);
  const adjacency = new Map([...realIds, "official"].map(id => [id, []]));
  validLinks.forEach(({ from, to }) => {
    if (adjacency.has(from) && adjacency.has(to)) {
      adjacency.get(from).push(to);
      adjacency.get(to).push(from);
    }
  });
  const seen = new Set();
  const queue = realIds.length ? [realIds[0]] : [];
  while (queue.length) {
    const id = queue.shift();
    if (seen.has(id)) continue;
    seen.add(id);
    adjacency.get(id)?.forEach(next => queue.push(next));
  }
  const minimum = minimumEvidence(game.level);
  game.boardReady = realIds.length >= minimum &&
    realIds.every(id => seen.has(id)) && seen.has("official");
  if (game.boardReady) {
    const weak = realIds.length < game.level.needed;
    $("#board-instruction").textContent = weak
      ? "Provisional chain complete. Publishing now causes a transfer—not a conviction."
      : "Evidence chain complete. Close the board and press P to publish.";
    game.combo(weak ? "WEAK CASE · TRANSFER RISK" : "EXPOSÉ COMPILED!");
    if (!wasReady) slamExposeReady();
    $("#objective-text").textContent = "Press P to publish the exposé";
  }
  syncPublishControls();
}

function syncPublishControls() {
  const quick = $("#quick-publish");
  const boardButton = $("#board-publish-btn");
  if (!quick || !boardButton) return;
  quick.classList.toggle("ready", Boolean(game.boardReady));
  boardButton.disabled = !game.boardReady;
  boardButton.classList.toggle("ready", Boolean(game.boardReady));
  boardButton.querySelector("span").textContent = game.boardReady
    ? "PUBLISH EXPOSÉ NOW"
    : "CONNECT EVIDENCE TO PUBLISH";
}

function slamExposeReady() {
  const stamp = $("#ready-stamp");
  stamp.textContent = game.found.length < game.level.needed ? "PROVISIONAL READY" : "EXPOSÉ READY";
  stamp.classList.remove("slam");
  void stamp.offsetWidth;
  stamp.classList.add("slam");
  audioEngine.stamp();
  game.shake = 18;
  setTimeout(() => stamp.classList.remove("slam"), 1300);
}

function redrawBoard() {
  const svg = $("#board-lines");
  if (!svg) return;
  const board = $("#case-board").getBoundingClientRect();
  svg.innerHTML = game.boardLinks.map(link => {
    const from = $(`[data-card-id="${link.from}"]`)?.getBoundingClientRect();
    const to = $(`[data-card-id="${link.to}"]`)?.getBoundingClientRect();
    if (!from || !to) return "";
    const x1 = from.left + from.width / 2 - board.left;
    const y1 = from.top + from.height / 2 - board.top;
    const x2 = to.left + to.width / 2 - board.left;
    const y2 = to.top + to.height / 2 - board.top;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${link.false ? PALETTE.red : "#f4e2bd"}" stroke-width="3" stroke-dasharray="${link.false ? "7 5" : "0"}"/>`;
  }).join("");
  game.boardLinks.forEach(link => {
    $(`[data-card-id="${link.from}"]`)?.classList.add("linked");
    $(`[data-card-id="${link.to}"]`)?.classList.add("linked");
  });
  $("#board-links").textContent = `${game.boardLinks.length} LINK${game.boardLinks.length === 1 ? "" : "S"}`;
  const evidencePercent = game.found.length / game.level.needed;
  const linkagePercent = game.boardReady ? 1 : Math.min(.95, game.boardLinks.filter(l => !l.false).length / Math.max(1, game.level.needed));
  $("#readiness-value").textContent = `${Math.round(evidencePercent * linkagePercent * 100)}%`;
}

function togglePause(force) {
  if (!game.running) return;
  const shouldPause = force ?? !game.paused;
  game.paused = shouldPause;
  $("#pause-panel").classList.toggle("open", shouldPause);
  if (!shouldPause) $("#case-file").classList.remove("open");
}

function showResult(g) {
  keys.clear();
  const c = characters[appState.character];
  const level = g.level;
  const resultLabel = g.earlyPublish ? "OFFICIAL TRANSFERRED" : level.daily ? "DAILY TIP CLOSED" : level.squad ? "SQUAD RAID COMPLETE" : "CASE EXPOSED";
  $(".result-actions").dataset.label = resultLabel;
  $("#result-headline").textContent = g.earlyPublish
    ? `${level.official.toUpperCase()} TRANSFERRED AFTER PROVISIONAL ${level.title.toUpperCase()} REPORT`
    : `${c.name.toUpperCase()} EXPOSES ${level.official.toUpperCase()}: ${level.title.toUpperCase()}`;
  $("#result-byline").textContent = `BY ${c.name.toUpperCase()} · SPECIAL INVESTIGATION`;
  $("#result-story").textContent = g.earlyPublish
    ? `${level.story} The provisional report forced an administrative transfer, but weak evidence left the network intact. The official may return.`
    : `${level.story} A verified chain of ${g.found.length} independent leads now shows how the scheme worked—and who benefited.`;
  $("#result-cred").textContent = `${g.credibility}%`;
  $("#result-evidence").textContent = `${g.found.length}/${level.needed}`;
  $("#result-integrity").textContent = Math.round(g.integrity);
  const rating = Math.max(0, Math.min(5,
    (Math.max(0, g.credibility) / 100 * .4
      + g.found.length / level.needed * .35
      + Math.max(0, g.integrity) / 100 * .25) * 5
  ));
  $("#rating-number").textContent = `${rating.toFixed(1)} / 5`;
  $("#rating-fill").style.setProperty("--rating-width", `${rating / 5 * 100}%`);
  $(".rating-stars").setAttribute("aria-label", `${rating.toFixed(1)} out of 5 stars`);
  if (!level.daily && !level.squad) {
    appState.caseRatings[level.number] = Math.max(Number(appState.caseRatings[level.number] || 0), rating);
    localStorage.setItem("pardaCaseRatings", JSON.stringify(appState.caseRatings));
  }
  $("#paper-photo").innerHTML = avatarSVG(c, true);
  $("#paper-date").textContent = new Date().toLocaleDateString("en-GB", { day:"2-digit",month:"long",year:"numeric" }).toUpperCase();
  const perks = getPerks();
  $("#result-rankline").textContent = level.daily
    ? `Daily streak ${campaign.dailyStreak} · Reward: ${campaign.badges.at(-1)}.`
    : g.earlyPublish
      ? `Karma ${campaign.karma} · The ${level.faction} gained heat and the transferred official may return.`
      : `Case experience: ${appState.xp} XP · Puzzle timer perk +${perks.puzzleTime}s${perks.shieldSpeed > 1 ? " · Shield sprint unlocked" : ""}.`;
  updateProfileUI();
  showScreen("result-screen");
  const flash = $("#result-flash");
  flash.classList.remove("fire");
  void flash.offsetWidth;
  flash.classList.add("fire");
  audioEngine.caseEnd();
  audioEngine.crowd();
  launchConfetti();
}

function launchConfetti() {
  const cc = $("#confetti-canvas");
  const cx = cc.getContext("2d", { alpha: true });
  const width = innerWidth;
  const height = innerHeight;
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const colors = [PALETTE.orange, PALETTE.gold, PALETTE.red, PALETTE.teal, "#fff4d9"];

  cc.width = Math.round(width * dpr);
  cc.height = Math.round(height * dpr);
  cc.style.width = `${width}px`;
  cc.style.height = `${height}px`;
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // Begin on-screen in two celebratory bursts instead of waiting for pieces
  // spawned far above the viewport to drift into view.
  const pieces = Array.from({ length: 110 }, (_, index) => {
    const fromLeft = index % 2 === 0;
    return {
      x: fromLeft ? width * 0.08 : width * 0.92,
      y: height * (0.18 + Math.random() * 0.42),
      vx: (fromLeft ? 1 : -1) * (180 + Math.random() * 410),
      vy: -280 - Math.random() * 520,
      gravity: 760 + Math.random() * 260,
      drag: 0.985 + Math.random() * 0.01,
      w: 5 + Math.random() * 8,
      h: 3 + Math.random() * 5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.28,
    };
  });

  let startedAt;
  let previousTime;

  function tick(now) {
    if (!startedAt) {
      startedAt = now;
      previousTime = now;
    }

    const elapsed = (now - startedAt) / 1000;
    const dt = Math.min((now - previousTime) / 1000, 0.033);
    previousTime = now;
    cx.clearRect(0, 0, width, height);

    for (const piece of pieces) {
      if (elapsed < piece.delay) continue;
      piece.vx *= Math.pow(piece.drag, dt * 60);
      piece.vy += piece.gravity * dt;
      piece.x += piece.vx * dt;
      piece.y += piece.vy * dt;
      piece.angle += piece.spin * dt;

      cx.save();
      cx.translate(piece.x, piece.y);
      cx.rotate(piece.angle);
      cx.fillStyle = piece.color;
      cx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h);
      cx.restore();
    }

    if (elapsed < 5.5) {
      requestAnimationFrame(tick);
    } else {
      cx.clearRect(0, 0, width, height);
    }
  }

  requestAnimationFrame(tick);
}

window.addEventListener("keydown", (event) => {
  if (["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Space","Tab"].includes(event.code)) event.preventDefault();
  if (event.repeat) return;
  keys.add(event.code);
  if ($("#hub-screen").classList.contains("active")) {
    const openPanel = $("#hub-screen .overlay-panel.open");
    if (openPanel) {
      if (event.code === "Escape") openPanel.classList.remove("open");
      return;
    }
    if (event.code === "Escape") return;
    if (event.code === "KeyE" || event.code === "Enter") hub.interact();
    return;
  }
  if (event.code === "Escape" && ["menu-screen", "shop-screen", "level-screen", "result-screen"]
    .some(id => $(`#${id}`).classList.contains("active"))) {
    enterHub();
    return;
  }
  if ($("#menu-screen").classList.contains("active")) {
    if (event.code === "KeyA" || event.code === "ArrowLeft") {
      $("#prev-character").click();
      return;
    }
    if (event.code === "KeyD" || event.code === "ArrowRight") {
      $("#next-character").click();
      return;
    }
  }
  if (game.challenge) {
    if (game.challenge.kind === "digital" && ["KeyW", "KeyA", "KeyS", "KeyD"].includes(event.code)) {
      game.answerTrace(event.code);
    } else if (game.challenge.kind === "witness" && ["Digit1", "Digit2", "Digit3"].includes(event.code)) {
      game.answerWitness({ Digit1: 0, Digit2: 1, Digit3: 2 }[event.code]);
    }
    return;
  }
  if ($("#briefing-panel").classList.contains("open")) {
    if (event.code === "Enter") game.beginCase();
    return;
  }
  if ($("#intro-screen").classList.contains("active") && event.code === "Enter") $("#enter-btn").click();
  if ($("#menu-screen").classList.contains("active") && event.code === "Enter") $("#choose-case-btn").click();
  if (event.code === "KeyE") game.investigate();
  if (event.code === "KeyQ") game.useSpecial();
  if (event.code === "KeyF") game.shieldUp();
  if (event.code === "KeyB") game.rejectBribe();
  if (event.code === "Space" && $("#game-screen").classList.contains("active")) {
    if (!game.popBubble()) game.jump();
  }
  if (event.code === "KeyP") game.publish();
  if (event.code === "Tab" && $("#game-screen").classList.contains("active")) openCaseFile();
  if (event.code === "Escape" && $("#game-screen").classList.contains("active")) togglePause();
});
window.addEventListener("keyup", (event) => keys.delete(event.code));
window.addEventListener("blur", () => keys.clear());
document.addEventListener("visibilitychange", () => {
  if (document.hidden) keys.clear();
});
window.addEventListener("resize", () => {
  if ($("#case-file").classList.contains("open")) redrawBoard();
});
document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || button.disabled) return;
  if (button.closest("#audio-control")) return;
  audioEngine.start();
  if (button.id === "begin-case-btn") return;
  if (/\bOKAY\b/i.test(button.textContent)) audioEngine.okay();
  else audioEngine.uiSelect();
}, true);

$$("[data-close='case-file']").forEach(btn => btn.addEventListener("click", () => { $("#case-file").classList.remove("open"); game.paused=false; }));
$("#sound-toggle").addEventListener("click", () => audioEngine.toggle());
$("#sound-volume").addEventListener("input", event => audioEngine.setVolume(event.target.value));
$("#quick-publish").addEventListener("click", () => game.publish());
$("#quick-case-file").addEventListener("click", () => openCaseFile());
$("#board-publish-btn").addEventListener("click", () => game.publish());
$("#resume-btn").addEventListener("click", () => togglePause(false));
$("#begin-case-btn").addEventListener("click", () => game.beginCase());
$("#abandon-btn").addEventListener("click", () => {
  game.running = false;
  enterHub();
});
$("#result-menu-btn").addEventListener("click", () => enterHub());
$("#replay-btn").addEventListener("click", () => game.start(appState.level));
$("#next-case-btn").addEventListener("click", () => {
  enterHub();
});

renderCharacter();
renderLevels();
updateProfileUI();
audioEngine.updateControl();
