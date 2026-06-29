# 🎮 PARDA FAAS — पर्दाफास

## Complete AI Game Development Prompt

### Web App · 3D-Alike 2D · Keyboard Controlled · Full Gamification Stack

---

## 🧭 PROJECT OVERVIEW

Build **Parda Faas (पर्दाफास)** — Nepal's first competitive civic investigation platformer game as a **web application**. The visual style should feel like a hybrid of **Clash Royale × Hill Climbing Racing × Fall Guys** — bold cartoon 3D-alike 2D characters with thick outlines, exaggerated physics, depth illusion through layered parallax backgrounds, and chunky UI panels. The game runs entirely in the browser using **HTML5 Canvas + WebGL (via Phaser 3 or Three.js + 2D sprites)** and is controlled entirely via **keyboard**.

---

## 🎨 ART DIRECTION & VISUAL STYLE

### Style Reference

- **Characters:** Exaggerated cartoon caricatures — thick black outlines (4–6px), bold flat colors with cel-shading highlights, oversized expressive faces. Style = Clash Royale meets Nepali political satire comic.
- **Depth illusion:** 3-layer parallax backgrounds (far hills/city, mid buildings, near foreground debris). Characters cast soft drop shadows on ground plane.
- **UI:** Chunky rounded panels, Nepali dhaka textile pattern borders, bold typography mixing Devanagari + English. Orange (#FF6B00), Deep Red (#C0392B), Gold (#F1C40F), Dark Teal (#0D7377) palette.
- **Camera:** Slight perspective tilt on the game world (isometric-lite), not top-down, not pure side-scroll — think Fall Guys lobby area feel translated to 2D.
- **Lighting:** Warm golden-hour Kathmandu sun. Corruption zones shift to cold blue/grey.

### Font Stack

- Display: **Teko Bold** (Google Fonts) for titles and HUD numbers
- Body/UI: **Mukta** (Google Fonts) — supports Devanagari + Latin
- Comedy labels: **Bangers** for pop-up exclamations

---

## 🗂️ ASSET FOLDER STRUCTURE

```
/assets
  /characters
    balen/
      idle.png (spritesheet)
      run.png
      attack.png
      hit.png
      win.png
      portrait.png
    sudan_gurung/
      idle.png | run.png | attack.png | hit.png | win.png | portrait.png
    aasika_tamang/
      idle.png | run.png | attack.png | hit.png | win.png | portrait.png
    nikolas_bhushal/
      idle.png | run.png | attack.png | hit.png | win.png | portrait.png
    punya_gautam/
      idle.png | run.png | attack.png | hit.png | win.png | portrait.png
    rishi_dhamala/
      idle.png | run.png | attack.png | hit.png | win.png | portrait.png
    mahabir_pun/
      idle.png | run.png | attack.png | hit.png | win.png | portrait.png
  /sfx
    jump.mp3
    land.mp3
    expose_hit.mp3
    evidence_collect.mp3
    corruption_burst.mp3
    bribe_reject.mp3
    case_break_cinematic.mp3
    streak_warning.mp3
    level_complete.mp3
    game_over.mp3
    background_lobby.mp3
    background_level1.mp3 … background_level5.mp3
    npc_witness_talk.mp3
    document_scan.mp3
  /backgrounds
    level1_ward_councillor/
      far.png | mid.png | near.png
    level2_municipality/
      far.png | mid.png | near.png
    level3_district/
      far.png | mid.png | near.png
    level4_province/
      far.png | mid.png | near.png
    level5_cabinet_minister/
      far.png | mid.png | near.png
  /ui
    dhaka_border.png
    panel_bg.png
    press_badge_frame.png
    evidence_card.png
    corruption_bubble.png
    health_bar.png
    integrity_bar.png
  /icons
    evidence.png | bribe.png | witness.png | document.png | streak.png
```

> **Developer note:** Drop all character spritesheets into `/assets/characters/{name}/`. The game loads them dynamically. If a sprite is missing, it falls back to a generated placeholder avatar.

---

## 👥 CHARACTERS

Each character is a **playable investigator** with unique stats and a **special ability** reflecting their real-world public persona. All are satirical caricatures — exaggerated comedy faces, NOT realistic portraits.

| Character           | Class              | Special Ability                                                               | Personality               | Stats Bias                         |
| ------------------- | ------------------ | ----------------------------------------------------------------------------- | ------------------------- | ---------------------------------- |
| **Balen**           | Urban Warrior      | _Demo Mode_ — smashes one corruption bubble layer instantly                   | Aggressive, direct, fiery | High Speed, Low Stealth            |
| **Sudan Gurung**    | Field Investigator | _Network Tap_ — reveals all hidden witnesses for 10s                          | Tactical, networked       | High Intel, Mid Speed              |
| **Aasika Tamang**   | Youth Activist     | _Viral Post_ — multiplies evidence value × 2 for 8s                           | Energetic, bold           | High Credibility Gain, Low Defense |
| **Nikolas Bhushal** | Tech Analyst       | _Data Decrypt_ — auto-solves one document puzzle                              | Methodical, sharp         | High Accuracy, Low Speed           |
| **Punya Gautam**    | Journalist         | _Breaking Story_ — freezes official countermoves for 12s                      | Fast, sharp-tongued       | High Speed, High Risk              |
| **Rishi Dhamala**   | TV Anchor          | _Live Broadcast_ — reveals the correct evidence trail for 6s                  | Dramatic, charismatic     | High Spotlight Effect, Mid Stats   |
| **Mahabir Pun**     | Calm Innovator     | _Mountain Patience_ — slowly regenerates integrity bar; immune to bribe traps | Wise, unshakeable         | High Defense, Low Speed            |

---

## ⌨️ KEYBOARD CONTROLS

```
MOVEMENT & NAVIGATION
  Arrow Left / A      →  Move left
  Arrow Right / D     →  Move right
  Arrow Up / W        →  Jump / Double-jump (second press mid-air)
  Arrow Down / S      →  Crouch / Drop through platform

INVESTIGATION ACTIONS
  E                   →  Interact (collect evidence, talk to witness, scan document)
  Q                   →  Use Special Ability (cooldown shown in HUD)
  F                   →  Throw Integrity Shield (blocks incoming countermove for 2s)

BRIBE SYSTEM
  B                   →  Reject bribe (integrity preserved; triggers status insult animation)
  [No accept key]     →  Bribe cannot be accidentally accepted — must hold B+Enter for 3s

CASE MANAGEMENT
  Tab                 →  Open/close Case File overlay
  Space               →  Publish Exposé (only active when case is complete)
  Escape              →  Pause menu

COMBO MECHANIC
  E → E → Q          →  Rapid Evidence Chain — if three evidence pieces collected in <4s,
                          triggers bonus credibility score multiplier
```

---

## 🏟️ LEVEL STRUCTURE (5 Levels + Tutorial)

### Tutorial — "Ward Office, Kathmandu"

- Controlled intro. Player learns: move, jump, collect evidence, reject bribe, publish exposé.
- Character: Balen (forced). Teaches keyboard controls one at a time.
- Cannot lose. Ends with first cinematic exposé reveal.

### Level 1 — "Ward Councillor" 🟢 Easy

- **Setting:** Local ward office. Piles of ghost project papers, broken footpaths, missing budget sheets.
- **Official:** Overweight councillor in ill-fitting suit. Comedy animations: sweating, hiding files under his belly.
- **Mechanic introduced:** Evidence collection + witness interviews.
- **Countermove:** Official sends thugs to distract (slow player movement for 5s).
- **Win condition:** 5 valid evidence pieces + publish exposé before timer.

### Level 2 — "Municipality Mayor" 🟡 Medium

- **Setting:** Municipality building. Shiny new cars parked outside. Construction funds missing.
- **Official:** Slick mayor with oversized glasses and a phone glued to his ear.
- **Mechanic introduced:** Anchoring trap (misleading first clue planted in environment).
- **Countermove:** Mayor calls media — misinformation cloud appears, obscuring 30% of the screen.
- **New system:** Confirmation Bias trap — red herring evidence trail that feels convincing.

### Level 3 — "District Chief" 🟠 Medium-Hard

- **Setting:** Multi-floor district office building. Platforming across file cabinet towers.
- **Official:** Formal bureaucrat. Quiet. Guilty. (Representativeness Heuristic — the innocent-looking one is guilty.)
- **Mechanic introduced:** Document puzzle mini-game (financial table with slightly off numbers).
- **Countermove:** Evidence destruction timer — a fire hazard starts in one corner. Player must decide: collect more evidence or save existing files.
- **New system:** Team play option unlocked — invite a second player (keyboard: Player 2 uses IJKL).

### Level 4 — "Province Minister" 🔴 Hard

- **Setting:** Province assembly building. Grand marble floors. Hidden back rooms.
- **Official:** Charming minister with campaign posters on every wall.
- **Mechanic introduced:** Ultimatum Game — bribe offer framed as a status insult ("They think your integrity is worth only Rs. 5,000").
- **Countermove:** Minister launches full misinformation campaign — fake evidence appears with glowing borders that look real. Players must verify before collecting.
- **New system:** Public Goods contribution tracking if in team mode.

### Level 5 — "Cabinet Minister" ⚫ Very Hard

- **Setting:** Singha Durbar. Epic multi-tier platformer with moving platforms, corruption bubbles floating upward, falling filing cabinets.
- **Official:** Cabinet-level boss. Multiple countermove phases. Ally protection rings.
- **Mechanic introduced:** All previous mechanics combined. Texas Sharpshooter financial red herrings in documents.
- **Win condition:** Full multi-phase case — financial trail + witness + leaked document + social media evidence — all verified before the minister flees upward off-screen (anti-gravity finale mechanic).
- **Cinematic ending:** Full newspaper headline reveal with player's name. Crowd animation. Shareable card generated.

---

## 🧠 FULL GAMIFICATION IMPLEMENTATION

_(All 20 techniques from the Parda Faas Gamification Strategy Document)_

### 🔴 TIER 1 — Launch-Critical

#### 1. Extinction Burst (Chapter 34)

```
IMPLEMENTATION:
- Active investigation streak counter visible in HUD at all times
- If player has an open case and hasn't logged in for 12 hours → push notification:
  "⚠️ तपाईंको केस चिसो हुँदैछ — साक्ष्य नष्ट हुँदैछ! (Your case goes cold — evidence is being destroyed!)"
- Visual: case file starts turning grey, evidence icons fading
- Sound: streak_warning.mp3 plays on login if streak is at risk
- Day-2 and Day-7 retention hooks: game sends "you're 2 days into the Balen investigation" recap
```

#### 2. Priming (Chapter 1)

```
IMPLEMENTATION:
- Loading screen: animated scrolling news ticker of fictional Nepali scandal headlines
- Before each case loads: 3-second flash of press badge, redacted document, courtroom gavel
- Main menu background: slow-moving investigative imagery (newspapers, photos pinned to board)
- UI language throughout: "Investigator", "Case File", "Exposé" — never "Player", "Game", "Score"
- Sound: typewriter ambience on main menu
```

#### 3. Affect Heuristic (Chapter 25)

```
IMPLEMENTATION:
- Case intro: 8–10 second animated cutscene before every level
  - Level 1: animation of a broken road with children walking around a pothole. Text: "₹2 crore allocated. Road: still broken."
  - Level 5: animation of an empty school — built on paper only
- Dark moody UI (#1A1A2E palette) during case investigation
- Bright golden breakthrough color (#F1C40F) when evidence connects
- Haptic-equivalent: screen flash + camera shake on key clue discovery
- Emotional framing: witness NPCs have backstories shown in speech bubbles ("My son walks 3km because the school bus budget disappeared")
```

#### 4. Bystander Effect — Reversed (Chapter 10)

```
IMPLEMENTATION:
- Lobby screen shows: "Case #34 — neglected for 6 days. 0 active investigators."
- Red urgency border pulses around neglected cases
- Tooltip on hover: "If not you, who?"
- Cases with 0 investigators give +25% bonus credibility score when completed
- Civic thesis embedded directly in UI mechanic — no extra writing needed
```

#### 5. Self-Fulfilling Prophecy (Chapter 42)

```
IMPLEMENTATION:
- After every session: stat dashboard popup
  "You solved 3 of your last 4 cases — top 12% of investigators this week 🔎"
- NPC witness response rates visibly improve as reputation score rises:
  Reputation 0–20: witnesses hesitant, speech bubble: "I don't know if I should trust you..."
  Reputation 50+: witnesses lean forward immediately: "You're the one who exposed the Ward case? I'll talk."
- Player profile shows "Investigator Rank": Rookie → Field Reporter → Correspondent → Senior Journalist → Editor-in-Chief
```

#### 6. Learned Helplessness Countermeasure (Chapter 37)

```
IMPLEMENTATION:
- Level 1 ALWAYS has a followable evidence trail — no randomized red herrings
- After any loss: detailed breakdown screen (NOT "FAILED"):
  "🔍 Investigation Debrief:
   ✅ You correctly identified the financial trail
   ✅ You found the witness
   ❌ The witness was intimidated before you could reach them — the official had 3 allies you hadn't exposed yet
   Try again? The same allies will be weaker this run."
- Three consecutive losses: game offers "Rookie Shield" — temporary protection that removes one countermove layer
- Failure language: ALWAYS attribute failure to external factors ("outmaneuvered"), never player incompetence
```

#### 7. The Moment — Peak Experience Design (Chapter 43)

```
IMPLEMENTATION:
- Case completion trigger:
  1. Screen fades to black (0.8s)
  2. Typewriter sound builds
  3. Animated newspaper front page generates with:
     - Headline: "[Player Name] EXPOSES [Official Name]: [Scandal Type] UNCOVERED"
     - Dateline: "Kathmandu, Nepal"
     - Player's character portrait as the byline photo
  4. Corruption network diagram animates — connecting dots of all evidence
  5. Crowd cheer audio + confetti explosion
  6. Shareable card generated (PNG download button)
- This moment must feel CINEMATIC. Budget 60% of animation effort here.
```

#### 8. Spotlight Effect (Chapter 29)

```
IMPLEMENTATION:
- Exposé card pushed to squad activity feed with player name
- "Breaking Investigation" banner scrolls across all online players' lobbies for 10 seconds
- Shareable card formatted as a news alert:
  "🔴 BREAKING — पर्दाफास Investigation: [Player] exposes [Official]. Case credibility: 94%"
- TikTok share button: generates a 15-second animated summary video (canvas recording)
- Players feel watched → they ARE watched → organic ambassadors created
```

---

### 🟡 TIER 2 — Version 1.1–1.2

#### 9. Confirmation Bias Trap (Chapter 3)

```
IMPLEMENTATION:
- In Level 2+, officials plant emotionally satisfying but false evidence trails
- False trail glows slightly warmer (biased toward "yes this feels right")
- If player publishes with only confirming evidence: credibility penalty (−20 points)
- Post-case debrief reveals the trap: "You followed the planted trail. The real pattern was in the budget figures."
- Teaches the bias by making players feel it
```

#### 10. Anchoring Effect (Chapter 39)

```
IMPLEMENTATION:
- First clue in Level 3+ is always planted by the official (misleading anchor)
- Veteran players learn to question the first thing they see
- Economy: cosmetic shop always shows "Original price: Rs. 599 → Sale: Rs. 299"
  (anchor price makes Rs. 299 feel like a bargain)
```

#### 11. Representativeness Heuristic (Chapter 45)

```
IMPLEMENTATION:
- Level 3 "District Chief": the obvious suspect (nervous, sweaty official) is INNOCENT
- The quiet, calm, well-dressed bureaucrat in the background is guilty
- Players who stereotype lose time pursuing the wrong target
- Post-case reveal: "Corruption doesn't look like what you expect. It wears a clean suit."
```

#### 12. Public Goods Game — Team Contribution (Chapter 19)

```
IMPLEMENTATION:
- Team mode (unlocked at Level 3): 2–5 players, shared case file
- Contribution tracker sidebar: shows each player's evidence collected in real-time
- Non-contributors visible to all teammates — social shame mechanic
- Teammates can flag a non-contributor (right-click their avatar): applies −10% witness cooperation penalty to flagged player next round
```

#### 13. Ultimatum Game — Status-Framed Bribes (Chapter 20)

```
IMPLEMENTATION:
- Bribe offers framed as insults:
  "The minister's ally slides you an envelope. Rs. 2,000. They think THAT is what your integrity costs."
- Rejecting always triggers special animation: character straightens up, tosses envelope away, integrity bar pulses gold
- NPCs also reject lowball player bribes: "You think my 20 years of community work costs Rs. 500? Get out."
```

#### 14. Dunbar's Number — Squad System (Chapter 26)

```
IMPLEMENTATION:
- Squad cap: maximum 8 investigators
- "Your Circle" leaderboard alongside global — defaults to showing your squad first
- Squad has shared investigation history: "Your squad has exposed 23 officials together"
- Research shows: beating friends is more motivating than beating strangers — this leaderboard is more important than global rank
```

#### 15. Brand Loyalty — Investigator Archetypes (Chapter 13)

```
IMPLEMENTATION:
- Character selection maps to three archetypes:
  ⚡ FAST & AGGRESSIVE: Balen, Punya Gautam, Aasika Tamang
     → High speed, high risk, explosive evidence gathering, lower credibility floor
  🔬 METHODICAL & THOROUGH: Nikolas Bhushal, Mahabir Pun
     → Slower, immune to anchoring traps, high credibility ceiling
  🤝 NETWORKER: Sudan Gurung, Rishi Dhamala
     → Witness cooperation bonuses, squad buffs, community intelligence
- Each archetype has badge color, community tag, and in-game archetype leaderboard
- Players identify: "I'm a Methodical investigator" → deeper engagement
```

#### 16. Consistency Bias — Journey Records (Chapter 44)

```
IMPLEMENTATION:
- Player profile shows timeline:
  "3 months ago — your first case: Ward Councillor, Kathmandu
   Last month — you exposed your 5th official
   This week — you reached Correspondent rank
   Today: 12 officials exposed across 3 provinces."
- Shown at login after 7+ days of play
- Players unconsciously rewrite their past as "always having been this engaged"
- Add "Share your journey" button → generates timeline card
```

---

### 🟢 TIER 3 — Version 2.0 Polish

#### 17. Texas Sharpshooter — Financial Red Herrings (Chapter 5)

```
IMPLEMENTATION:
- Document mini-game in Level 4–5: financial tables with plausible but meaningless number clusters
- Visual design: cluster of similar figures highlighted by coincidence, looks like a pattern
- Skilled players learn to look for actual variance, not visual clusters
- Analytical players who catch this become loudest word-of-mouth advocates
```

#### 18. Embodied Cognition — UI Weight & Feel (Chapter 38)

```
IMPLEMENTATION:
- Evidence collection: satisfying "thunk" with slight screen shake
- Document scanner: smooth swipe animation + subtle scan-line effect
- High-stakes accusation screen: heavy dark UI, slower animations, weighty font
- Case breakthrough: lighter palette, faster animations, energetic music shift
- Nobody will say "I love the haptics" — they'll say "the game feels serious and real"
```

#### 19. Attention Mechanics — Hidden Clues (Chapter 40)

```
IMPLEMENTATION:
- Key evidence NOT highlighted by default in Level 3+
- A name appearing in two separate budget documents (not flagged)
- A procurement figure that's Rs. 10 off from the official record
- Players who develop real investigative attention feel genuinely skilled
- Optional: "Investigator Vision" toggle (costs credibility points to use — pay-to-skip skill)
```

#### 20. Self-Serving Bias — Failure Language (Chapter 28)

```
IMPLEMENTATION:
- NEVER say: "Investigation Failed" or "You Lost"
- ALWAYS say:
  "You were outmaneuvered — three allies protected this evidence chain"
  "The witness was silenced before your timing was right"
  "A misinformation campaign buried your exposé — 73% of it was correct"
- This framing is invisible to most players
- Their willingness to immediately retry is your signal it's working
- A/B test: "Failed" vs "Outmaneuvered" — measure retry rate difference
```

---

## 📅 DAILY LOGIN SYSTEM

```
DAY 1:  Unlock case file for "Neta of the Day" — randomized official archetype with comedy idle animation
DAY 2:  +10 Credibility bonus. New scandal mini-puzzle.
DAY 3:  Investigator badge upgrade (cosmetic)
DAY 5:  Streak Reward: rare press badge skin
DAY 7:  Full cinematic unlock — animated "Week 1 Investigator" news headline featuring player
DAY 14: Unlock special "Election Season Round" limited case
DAY 30: "Senior Correspondent" rank badge + exclusive Mahabir Pun skin variant

Streak Warning System:
- 12hr before streak breaks → in-game notification + optional browser notification
- Streak UI: flame icon in HUD. Flame dims as time passes.
- Extinction Burst trigger: "Your case on Sudan Gurung goes cold in 2 hours."
```

---

## 💰 MONETIZATION (FROM BUSINESS CANVAS)

```
FREE TIER:
- Daily Neta (1 per day)
- 3 base characters (Balen, Mahabir Pun, Aasika Tamang)
- Levels 1–2 fully accessible
- Standard exposé card (no custom branding)

SUBSCRIPTION — Rs. 149/mo (Basic) · Rs. 399/mo (Pro):
- Full 7-character roster
- All 5 levels + election season specials
- Branded exposé cards with player name
- Squad leader tools
- Priority matchmaking

COSMETIC SHOP (One-time purchases):
- Press badges: Rs. 49–149
- Investigator rank skins: Rs. 99–299
- Character costume variants: Rs. 199
- Squad banner designs: Rs. 79
- Economy anchoring: always show "Original price" before discount

INSTITUTIONAL LICENSING:
- NGO/School annual license: flat fee
- Unlocks class leaderboards, teacher dashboard, bulk accounts
- Anti-corruption org sponsorship: branded case scenarios
```

---

## 🛠️ TECHNICAL STACK RECOMMENDATION

```
ENGINE:         Phaser 3 (phaser.io) — best browser 2D game engine, perfect for this style
RENDERER:       WebGL with canvas fallback
PHYSICS:        Phaser Arcade Physics (fast, good for platformers)
AUDIO:          Phaser Sound Manager (Web Audio API)
BACKEND:        Supabase (free tier) — auth, leaderboards, squad data, daily streaks
HOSTING:        Vercel or Netlify (static deploy)
SHARING:        html2canvas for exposé card generation
NOTIFICATIONS:  Web Push API for streak warnings

FILE ENTRY:     index.html → loads Phaser → GameScene.js
SCENES:
  BootScene        → preload all assets
  MainMenuScene    → daily login, squad, character select
  LevelSelectScene → 5 levels + tutorial
  GameScene        → core platformer loop
  InvestigationHUD → evidence, integrity, case file overlay
  CinematicScene   → peak experience exposé reveal
  ResultScene      → debrief + retry + share

CHARACTER LOADER (dynamic):
  const characters = ['balen', 'sudan_gurung', 'aasika_tamang',
                       'nikolas_bhushal', 'punya_gautam', 'rishi_dhamala', 'mahabir_pun'];
  characters.forEach(name => {
    this.load.spritesheet(`${name}_idle`, `assets/characters/${name}/idle.png`, frameConfig);
    this.load.spritesheet(`${name}_run`,  `assets/characters/${name}/run.png`,  frameConfig);
    // etc.
  });
```

---

## 🎯 DEVELOPMENT PRIORITY ORDER

```
PHASE 1 — PLAYABLE PROTOTYPE (4–6 weeks)
  ✅ Phaser 3 setup + keyboard controls
  ✅ One character (Balen) with placeholder sprites
  ✅ Level 1 fully playable
  ✅ Evidence collection + publish exposé mechanic
  ✅ Basic cinematic exposé reveal (The Moment)
  ✅ Daily login streak counter

PHASE 2 — CORE LOOP (6–8 weeks)
  ✅ All 7 characters loaded from asset folder
  ✅ Levels 1–3
  ✅ Bribe reject mechanic
  ✅ Witness interview mini-game
  ✅ Document puzzle mini-game
  ✅ Squad system (2-player keyboard co-op)
  ✅ Leaderboard (Supabase)

PHASE 3 — FULL GAME (8–10 weeks)
  ✅ Levels 4–5 + Cabinet Minister boss
  ✅ All 20 gamification techniques
  ✅ Shareable exposé card (html2canvas)
  ✅ Subscription/cosmetic system
  ✅ Election Season special events
  ✅ Mobile-responsive (touch controls added alongside keyboard)
```

---

## 🇳🇵 CULTURAL AUTHENTICITY NOTES

```
- All fictional scandal names should reference real-sounding Nepali governance issues:
  "Melamchi Water Project Ghost Budget", "Kalanki Overpass Fund Diversion", etc.
- NPC dialogue in Nepali (Devanagari) with English subtitles
- Official countermoves reference real bureaucratic tactics (committee delays, transfer threats)
- Corruption levels align with Nepal's actual governance tiers:
  Ward → Municipality → District → Province → Federal Cabinet
- Comedy tone: affectionate satire, not hate. Characters are caricatures of archetypes, not defamation.
- Show "Fictional — For Educational & Entertainment Purposes" disclaimer on startup
```

---

## 📐 VISION STATEMENT

> Parda Faas transforms the frustration of watching corruption go unpunished into a skill. Every keyboard press is a civic act. Every published exposé is a moment of power for a generation that was told they were powerless.
>
> Build this game like you're building Nepal's most important piece of civic infrastructure — because for the 16–30 year olds who play it, it might be exactly that.

---

_Prompt prepared for AI-assisted game development. Drop character spritesheets into `/assets/characters/{name}/` and sound effects into `/assets/sfx/` before running. The game auto-detects and loads all assets dynamically._
