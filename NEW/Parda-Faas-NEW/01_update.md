# 🎮 Parda Faas (पर्दाफास) — Interactivity & Gamification Update (01_update)

This document contains the strategy and feature specifications to evolve **Parda Faas** from a basic "collect clues and publish" platformer into an interactive, gamified civic investigation game.

---

## 🧩 1. Evidence-Specific Mini-Challenges

Instead of auto-verifying clues on collision by pressing `E`, players must complete specific micro-challenges depending on the evidence category:

### A. Witness Interviews (Speech & Rhetoric Puzzle)
* **Mechanic:** Talking to a witness opens an interactive dialogue panel with a **Trust Bar** and a countdown.
* **Gameplay:**
  * The witness has a dilemma (e.g., *"I want to tell you about the ghost budget, but the Ward Chief's thugs are watching my shop."*).
  * The player must choose one of three dialogue options:
    1. **De-escalate (Trust+):** *"We will shield your identity in our print run."*
    2. **Press (Credibility/Risk):** *"If you stay silent, the budget stays stolen."*
    3. **Bribe (Integrity Damage):** *"Take this Rs. 5,000 for your signature."* (Reduces integrity but succeeds instantly).
  * **Personality Integration:** Networker characters (e.g., **Sudan Gurung**, **Rishi Dhamala**) get starting trust bonuses.

### B. Document Analysis (Ledger Match Puzzle)
* **Mechanic:** Interacting with files or registries launches a split-ledger overlay with a 10-second timer.
* **Gameplay:**
  * Players scan a spreadsheet snippet to find mismatched figures (e.g., matching a treasury release sum of `Rs. 2,00,000` against a contractor bill of `Rs. 20,00,000`).
  * Mismatches directly test player attention (mitigating *Inattentional Blindness*).
  * **Personality Integration:** **Nikolas Bhushal** (Tech Analyst) can auto-decrypt or double the puzzle timer.

### C. Digital/Metadata Decryption (Trace Puzzle)
* **Mechanic:** Leaked electronic records or server logs require key sequence rhythm matches.
* **Gameplay:**
  * A quick succession of key inputs flashes on screen (e.g., `W` ➔ `S` ➔ `A` ➔ `D`) to bypass encryption.

---

## 🗂️ 2. The Case Board (Visual "Connect the Dots")

Instead of automatic case completion, players must visually compile the exposé on the **Case Board Overlay** (accessed via `Tab`).

* **Board Layout:** Collected evidence cards (witness recordings, budget leaks, photos) are pinned to a digital corkboard.
* **Linkage Mechanics:**
  * Players must draw lines to connect `[Invoice]` ➔ `[Shell Company]` ➔ `[Guilty Politician]`.
  * **Traps:** Misleading anchor clues (planted by officials) are present. Connecting false leads penalizes the final **Exposé Credibility Score**.
  * Linking the correct elements unlocks the **Publish Exposé** (`Space`) action.

---

## 🏃 3. Dynamic Platforming Obstacles & Hazards

Levels are updated with active environmental traps matching the corruption hierarchy:

| Hazard Type | Visual Indicator | In-Game Effect | Escape Mechanic |
| :--- | :--- | :--- | :--- |
| **Misinformation Cloud** | Sweeping grey fog bank. | Obscures UI & reduces speed by 40%. | Pop Shield (`F`) or wait 4s. |
| **Corruption Bubble** | Floating red/purple bubbles. | Traps player, slowly draining integrity. | Spam `Space` key to pop. |
| **Fleeing Accomplice** | Sweaty accountant carrying documents. | Runs away; escaping off-screen cancels the clue. | Dash/Double-jump to tag them. |
| **Collapsing Files** | Stacked document cabinets. | Buckles and falls when stood on. | Jump off within 0.8s. |

---

## 📈 Meta-Progression & Feedback Loops

1. **Audience Reaction Feed:**
   * A rolling HUD ticker showing citizens' live commentary (e.g., *"This reporter is onto something!"*, *"Look out, the chief is watching!"*). Comment sentiment reacts dynamically to player credibility and integrity.
2. **Investigator Perks:**
   * Experience gained from high credibility investigations unlocks passive upgrades (e.g., +3s puzzle timers, faster movement while holding the integrity shield).
3. **The Rival Reporter:**
   * A silhouette silhouette racing alongside the player to collect evidence first, increasing tension through *Loss Aversion*.
