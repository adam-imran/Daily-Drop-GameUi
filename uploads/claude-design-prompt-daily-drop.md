# Claude Design Prompt — Daily Drop Interactive Prototype

**How to use:** Open Claude.ai → click the palette icon in the left sidebar (Claude Design) → paste everything between the `---` lines below as your first message. Claude Design will generate an initial prototype; refine using its inline comments, sliders, and conversational edits. When done, export to Canva/PDF/PPTX or hand off to Claude Code for implementation.

**Note:** Claude Design is in research preview and only available on Pro, Max, Team, and Enterprise plans. It has its own separate usage quota that does not eat into your chat or Claude Code limits.

---

## PROMPT — paste this into Claude Design

Build an interactive high-fidelity mobile prototype for **Daily Drop**, a once-per-day, 60-second skill-challenge game with streaks, leaderboards, shareable result cards, and optional crypto-stake tournaments. This is not a concept sketch — I want a click-through prototype I can demo to users and investors.

### Product in one sentence
A daily challenge game (Wordle's daily-habit loop × Duolingo's streak loop × Hamster Kombat's crypto layer) where users play one 60-second puzzle per day, share emoji-grid results, and optionally stake USDC to enter daily tournaments.

### Target user
Mobile-first users aged 18–45, casual gamers, crypto-curious but not crypto-native. Assume they've never touched a wallet and have 90 seconds of attention.

### Platform & dimensions
iPhone 15 Pro frame (393 × 852). Mobile-first. Prototype should feel native-app, not web. Dark mode is the default and only mode for v1.

### Design system (use these exact tokens)

**Colors**
- Background: `#0A0A0B` (near-black)
- Surface: `#141418` (cards, modals)
- Surface elevated: `#1E1E24`
- Primary: `#6366F1` (indigo — brand, primary CTAs)
- Primary hover: `#818CF8`
- Success / streak / win: `#10B981` (electric green)
- Warning / timer low: `#F59E0B` (amber)
- Danger / streak broken: `#EF4444` (red, use sparingly)
- Text primary: `#FAFAFA`
- Text secondary: `#A1A1AA`
- Text tertiary: `#52525B`
- Border: `#27272A`

**Typography**
- Family: Inter (all weights fallback to system sans)
- Display / streak number: 72px, weight 800, letter-spacing -2%
- H1: 32px, weight 700
- H2: 24px, weight 600
- Body: 16px, weight 400
- Caption: 13px, weight 500
- Numbers / scores: tabular figures

**Spacing & shape**
- 8px base grid
- Card radius: 20px
- Button radius: 14px
- Minimum tap target: 56px height
- Page padding: 20px horizontal

**Motion**
- All transitions: 250–400ms, ease-out
- Streak increment: scale bounce 1.0 → 1.3 → 1.0 over 600ms with green glow
- Score reveal: count-up animation over 800ms
- Page transitions: slide horizontal 300ms
- Haptic markers: note where the prototype should trigger haptic feedback (score reveal, streak +1, tournament win, button press on primary CTAs)

### Screens to prototype (build all 8, linked in a flow)

**1. Home / Today's Challenge**
- Top: streak counter (big number + flame icon) on left, profile avatar on right
- Center hero: today's challenge title ("Monday Prediction: Which will trend?"), subtitle ("Challenge #147 · 2h 14m until reset"), countdown ticking
- Primary CTA: "Play Today's Drop" (full-width, indigo, 56px tall)
- Secondary strip below: "Tonight's $5 tournament · 2,341 entered · pool $11,705"
- Bottom nav: Home (active), Leaderboard, Tournaments, Profile

**2. Challenge screen**
- Top bar: timer (60s countdown, turns amber < 15s, red < 5s, shakes < 3s), challenge # on right
- Content area: 4 tappable option cards in a 2x2 grid (for the prediction variant)
- Option cards have subtle gradient, scale-up slightly on press
- No exit button mid-challenge — commitment device

**3. Answer locked / waiting screen (30s delay before reveal for suspense)**
- "Answer locked in" with a spinner
- "Reveal in 0:28..."
- Small animated particle background (subtle, not distracting)

**4. Result screen**
- Big central score number counting up (e.g., "847")
- Below: "Top 4% today" with percentile bar animating to fill
- Streak row: "Streak: 42 → 43 🔥" with the green glow bounce animation
- Comparison row: "You beat 14 of 20 friends"
- Two CTAs stacked: "Share result" (primary indigo) and "Enter tonight's tournament — $5 USDC" (secondary with crypto icon)

**5. Share card (generated PNG preview)**
- Fills the screen as a generated result card
- Content laid out exactly as:
  ```
  Daily Drop #147 🟣
  🟢🟢🟡🟢🔴
  Streak: 43 🔥
  Top 4% · dailydrop.app
  ```
- Below the card: row of share targets (X, iMessage, WhatsApp, Instagram Stories, Copy link, Download PNG)

**6. Leaderboard**
- Tab switcher at top: "Friends" / "Global" / "This week"
- Ranked list: rank · avatar · name · streak flame · score
- Current user row is highlighted (indigo outline, sticky if scrolled off)
- Top 3 rows have subtle gold/silver/bronze tint on the rank number

**7. Tournament entry (crypto flow)**
- Tournament card showing: "Tonight's Drop · Entry $5 USDC · Prize pool $11,705 · 2,341 players"
- Prize breakdown: "Top 10% split the pool · Winner takes $847"
- Wallet section: "Balance: 23.50 USDC" with a small Base network badge
- Primary CTA: "Enter tournament — $5" (confirms with a haptic-style bottom sheet)
- Under CTA: small-print "House fee 10% · Ages 18+ · Not available in [user region]" link
- If wallet not connected, show an embedded-wallet signup sheet (email input → "Continue") — no seed phrases, no MetaMask language

**8. Profile**
- Header: avatar, username, "Member since Mar 2026"
- Stats grid (2x2): Current streak, Longest streak, Total plays, Lifetime rank
- Tournament stats row: "Entered: 24 · Won: 3 · Net: +$47 USDC"
- Achievements row: unlockable emoji-style badges, some colored some greyed-out
- Settings gear top right

### Interactions to prototype (not just static screens)
- Tapping "Play Today's Drop" transitions to the Challenge screen with a 300ms slide
- Tapping an option card on Challenge → locks it in, transitions to Answer Locked
- Answer Locked → Result screen auto-transitions after 2 seconds
- Tapping "Share result" opens Share Card screen
- Tapping "Enter tournament" on Result opens the Tournament entry sheet
- Bottom nav works across all screens
- Streak counter should animate the +1 bounce on the Result screen

### Constraints
- No menus deeper than 2 levels
- Every screen has one dominant CTA, maximum one secondary action visible
- No stock photography — use geometric shapes, gradients, and icon sets only
- Icons: Lucide or Phosphor style (thin-line, modern)
- Do NOT add any feature that isn't listed above — v1 stays tight

### Deliverables
1. Interactive clickable prototype covering the flow: Home → Challenge → Answer Locked → Result → Share Card, plus side navigation to Leaderboard, Tournament, Profile
2. All 8 screens as standalone exportable frames
3. A single "design handoff" export I can pass to Claude Code to begin building the real app in Next.js + Tailwind + Framer Motion

### Tone & feel
Premium, playful, trustworthy. Think: Linear × Robinhood × Duolingo. Not childish, not corporate, not crypto-bro. Confident restraint.

Build it.

---

## After Claude Design generates v1

Typical refinement moves that work well in Claude Design's interface:

1. **Use sliders for iteration** — Claude Design auto-generates custom sliders for numeric properties (spacing, radius, font weight). Ask: "give me a slider to tune the streak number size between 48px and 96px."
2. **Inline comments** — click a specific element and leave a comment like "this CTA feels too loud, reduce saturation 20%" rather than re-prompting the whole screen.
3. **Branch explorations** — "show me three variants of the Result screen: one minimal, one maximalist, one gamified."
4. **Design system extraction** — once you're happy, ask "extract this as a reusable design system I can apply to future screens in this project."
5. **Handoff** — when the prototype is locked, use the "Hand off to Claude Code" button. It packages the design intent, component structure, and tokens into a single bundle that Claude Code can build from directly.

## If Claude Design's output is off

Common issues and how to fix with follow-up prompts:

- **Too generic / AI-looking** → "Make this feel less like a generic AI-designed app. Add more character: stronger type hierarchy, more deliberate negative space, one unexpected detail per screen."
- **Colors look washed out** → "The greens and indigos are too muted. Push saturation up 15% on the success and primary colors."
- **Feels static** → "Add micro-interactions: specify exact animation curves, durations, and haptic trigger points for every primary CTA."
- **Too much on one screen** → "Reduce each screen to one dominant element and one secondary. Remove anything that isn't in the primary flow."
