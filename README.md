# TripSplit — Collaborative Multi-Stop Trip Planner & Smart Expense Settlement

[![Built with React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-4F46E5?style=for-the-badge&logo=react)](https://react.dev/)
[![Styled with Tailwind](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-0EA5E9?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Hackathon](https://img.shields.io/badge/GDG%20IIT%20Patna-Hack2Skill%20Submission-10B981?style=for-the-badge)](https://github.com/Blueflag2008)
[![Math Engine](https://img.shields.io/badge/Settlement-Deterministic%20Integer--Paise-F59E0B?style=for-the-badge)](#5-how-the-late-joiner-early-exit--settlement-logic-works)

> **Live Deployment:** [Open TripSplit Live App](https://tripsplit.vercel.app)  
> **GitHub Repository:** [github.com/Blueflag2008/tripsplit](https://github.com/Blueflag2008/tripsplit)  
> **Quick-Join Demo Codes:** `RAJ202` (Multi-Stop Group Trip) · `CRG101` (Solo Trip)

---

## Table of Contents

1. [Overview](#1-overview)
2. [Screenshots & UI Preview](#2-screenshots--ui-preview)
3. [Core Features Implemented](#3-core-features-implemented)
4. [Extra Features Implemented](#4-extra-features-implemented)
5. [How the Late-Joiner, Early-Exit & Settlement Logic Works](#5-how-the-late-joiner-early-exit--settlement-logic-works)
6. [Edge Cases Handled (Section 5 Matrix)](#6-edge-cases-handled-section-5-matrix)
7. [Tech Stack](#7-tech-stack)
8. [Local Setup & Environment Variables](#8-local-setup--environment-variables)

---

## 1. Overview

Group trips often break down across scattered chat messages, personal notes apps, and error-prone end-of-trip spreadsheet math—especially when routes include multiple stops, varied travel modes, late joiners, or friends leaving midway through the trip.

**TripSplit** solves this in a single responsive, local-first web application where travellers can:
- **Plan** multi-stop itineraries with per-leg travel modes and interactive Google Maps previews.
- **Collaborate** across roles (**Trip Admin** and **Member**) via shareable join codes or clickable invite URLs (`?join=CODE`) using their **Gmail ID or Phone Number**.
- **Track** chronological expenses with **Equal**, **Split Among Rest**, and **Exact** splits, plus automatic exclusions for late joiners and deterministic recalculation when someone leaves early.
- **Settle** at the end of the trip with interactive spending charts and a **Minimum-Cash-Flow** settlement plan that collapses circular debts into the fewest possible transfers.

---

## 2. Screenshots & UI Preview

| Shared Expense Ledger & Live Balances | Multi-Stop Route & Google Maps Near Me |
| :---: | :---: |
| ![Shared Expense Ledger and Live Balances](./screenshots/ledger.png) | ![Multi-Stop Route and Google Maps Live Nearby](./screenshots/maps.png) |
| *Chronological Day 1 to Day $N$ ledger with 1-tap removal and live net balances* | *Interactive route corridor, Google Maps Live GPS "Near Me", and priced activities* |

| Mid-Trip Early-Exit Recalculation | End-of-Trip Analytics & Settlement |
| :---: | :---: |
| ![Mid-Trip Early-Exit Recalculation Preview](./screenshots/rebalance.png) | ![End-of-Trip Analytics and Settlement](./screenshots/analytics.png) |
| *Per-expense opt-out preview, Before/After net deltas, and 1-click Undo/Rejoin* | *Category & day-wise spending charts, Paid vs. Consumed, and minimized transfers* |

---

## 3. Core Features Implemented

- **Trip & Group Management:**
  - Create **Group** or **Solo** trips with custom name, origin, destination, dates, currency, and budget cap.
  - Invite friends via a **6-character Join Code** or **clickable invite link (`?join=CODE`)**.
  - **Role-Based Permissions:** **Trip Admin** (manages member lifecycle, early-exit recalculations, budget cap, and trip closure) and **Member**.
  - **Multi-Tab Real-Time Sync:** Uses `localStorage` combined with the browser `BroadcastChannel` API so changes in one tab appear instantaneously across other open tabs.
- **Multi-Stop Route Planner:**
  - Supports Origin, Destination, and unlimited intermediate stops with **mid-route insertion** (`+ Insert Stop Between`), reordering, and inline editing.
  - Per-leg travel mode selector (**Train, Car/Cab, Bus, Flight, Bike/2W, Walking**) with arrival/departure days, stay duration, and group notes.
- **Smart Expense Tracking & Live Balances:**
  - Log expenses with title, amount, category (`Stay`, `Food`, `Transport`, `Activities`, `Shopping`, `Other`), day, payer, and fixed/upfront booking flags.
  - **Split Modes:** **Equal Split**, **Split Among Rest (Exclude Payer)** for upfront/host bookings, and **Exact Amounts**.
  - **Chronological Ledger:** Automatically sorted in increasing order of days (Day 1 $\rightarrow$ Day $N$) with 1-tap chip removal (`x`) and a full **Manual Rebalance** modal.
  - Live horizontal **Net Balance Bar** showing exact amounts owed or to be received at every step.
- **End-of-Trip Analytics & Settlement:**
  - Displays **Total Trip Cost**, **Category Breakdown**, **Day-Wise Spending Trend**, **Paid vs. Actual Consumed**, and **Minimized Transfers** (with a toggle to compare against raw pairwise debts).

---

## 4. Extra Features Implemented

1. **Google Maps Live Location ("Near Me") & Priced Activities Explorer:**
   - Embedded interactive **Google Maps** offering **City View**, **Full Multi-Stop Route Directions**, and **Live GPS "Near Me"** discovery (`navigator.geolocation`) with category filters (`Top Places`, `Activities`, `Local Food`, `Stays`).
   - Lists local landmarks and popular activities with per-person pricing and **1-click `+ Add to Expenses`** (automatically multiplying the per-person fee by active travellers on that day).
2. **Retroactive & Proactive Mid-Trip Exit Recalculation Engine:**
   - Marking a member as **Left Early** previews all post-exit expenses with per-expense opt-out toggles (for non-refundable bookings), displays live **Before $\rightarrow$ After** net balance deltas, preserves payer reimbursement credit if the exiting member paid upfront, and supports **1-click Undo / Rejoin**.
3. **Gmail ID or Phone Number Onboarding with Avatars & `@tag_name`:**
   - Travellers create or join trips using either a **Gmail ID (`@gmail.com`)** or **Phone Number**, selecting a travel avatar and custom `@tag_name` handle.
4. **Solo-to-Group Trip Conversion:**
   - Start personal solo trips (`CRG101`) for 100% individual tracking and seamlessly convert them into collaborative group trips whenever a friend joins via code or link.
5. **Budget Cap Tracker, WhatsApp Summary & JSON Backup:**
   - Inline-editable trip budget cap with visual burn alerts, 1-click **Copy WhatsApp Settlement Summary**, and full **JSON Export / Import**.
6. **Interactive 9-Point Edge-Case Verification Dashboard:**
   - Built-in **Edge-Case Tests** tab with 1-click simulations (*Simulate Riya Leaves After Day 3* and *Inject Circular Debt $A \rightarrow B \rightarrow C \rightarrow A$*).

---

## 5. How the Late-Joiner, Early-Exit & Settlement Logic Works

> **Deterministic Code Only:** 100% of currency calculations, rounding, early-exit rebalancing, and debt simplification are executed using deterministic integer-paise arithmetic—never LLM output.

### A. Exact Integer-Paise Rounding
- All monetary amounts are stored and calculated in **integer paise** ($1\text{ INR} = 100\text{ paise}$) to prevent floating-point inaccuracies.
- When splitting $T$ paise equally across $N$ participants:
  $$\text{base} = \left\lfloor \frac{T}{N} \right\rfloor, \quad r = T - (\text{base} \times N)$$
  The remainder $r$ paise is distributed as $+1\text{ paisa}$ each across the first $r$ participants (prioritizing the payer when included in the split). Consequently:
  $$\sum_{i=1}^{N} \text{share}_i = T$$
  For example, splitting $\text{₹}1,000$ among $3$ people yields $\text{₹}333.34 + \text{₹}333.33 + \text{₹}333.33 = \text{₹}1,000.00$ exact.

### B. Late-Joiner & Mid-Trip Early-Exit Rules
- Every member has an active participation window $[d_{\text{join}}, d_{\text{exit}}]$, where $d_{\text{exit}} = d_{\text{total}}$ by default.
- When creating an expense on day $d$, only members satisfying $d_{\text{join}} \le d \le d_{\text{exit}}$ are auto-selected (Admins can manually override).
- When an Admin marks member $m$ as leaving after day $d_{\text{exit}}$:
  1. `analyzeMidTripExit()` identifies all expenses with $\text{day} > d_{\text{exit}}$ that include $m$.
  2. For each selected post-exit expense, $m$ is removed from `sharesPaise` and the total is deterministically rebalanced across the remaining participants.
  3. If $m$ was the payer (`paidBy === m`), $m$ retains full credit for `paidPaise` while their consumed share becomes $0$, converting the bill into a **Split Among Rest** reimbursement.
  4. An audit snapshot is stored on each recalculated bill so clicking **Undo / Rejoin** restores the exact original shares.

### C. Minimum-Cash-Flow Debt Simplification
1. Calculate each member's net balance:
   $$\text{Net}_i = \text{Paid}_i - \text{Consumed}_i$$
2. Partition members into **Debtors** ($\text{Net}_i < 0$) and **Creditors** ($\text{Net}_i > 0$), sorted descending by magnitude.
3. Greedily match the largest debtor with the largest creditor for $\min(|\text{Net}_{\text{debtor}}|, \text{Net}_{\text{creditor}})$ until all net balances equal $0$. Circular debts ($A \rightarrow B \rightarrow C \rightarrow A$) cancel out automatically in at most $N - 1$ transfers.

---

## 6. Edge Cases Handled (Section 5 Matrix)

| Scenario | Expected Behaviour | TripSplit Implementation |
| :--- | :--- | :--- |
| **Person joins mid-trip** | Not charged for earlier expenses unless explicitly included | Neha joins Day 4; Day 1–3 bills auto-exclude her while Day 4+ bills include her. |
| **Person leaves early** | Not charged for expenses after their exit | Admin marks exit day; future bills exclude them and post-exit bills rebalance with Undo. |
| **Expense split among subset** | Only selected people are affected | Custom checkboxes + **Split Among Rest** isolate selected participants only. |
| **Payer is part of the split** | Payer's own share is not owed to themselves | $\text{Net}_i = \text{Paid}_i - \text{Consumed}_i$ offsets the payer's own share automatically. |
| **Unevenly divisible amounts** | Rounding handled so totals always match exact | Integer-paise distribution guarantees shares always sum to the exact total. |
| **Circular debts ($A \rightarrow B \rightarrow C \rightarrow A$)** | Simplified in final settlement | Greedy min-cash-flow cancels closed loops into $\le N - 1$ transfers. |
| **Concurrent edits across tabs** | No data loss or corruption | `localStorage` + `BroadcastChannel` syncs state cleanly across open tabs. |
| **Stop added mid-route** | Route order updates correctly for everyone | `+ Insert Stop Between` splices stops cleanly (e.g., Ajmer between Jaipur & Pushkar). |
| **Travel mode changed** | New mode saved and displayed for that leg | Per-leg dropdown persists Train, Cab, Bus, Flight, Bike, or Walking immediately. |

---

## 7. Tech Stack

- **Frontend Framework:** React 18 + Vite
- **Styling:** Tailwind CSS v4 + custom React-18-safe inline SVG icon system
- **Persistence & Sync:** Local-first storage (`localStorage`) + real-time cross-tab sync (`BroadcastChannel`)
- **Maps & Location:** Google Maps Embed + HTML5 Geolocation API (`navigator.geolocation`)

---

## 8. Local Setup & Environment Variables

### Prerequisites
- Node.js 18+ and npm

### Installation & Run
```bash
# 1. Clone the repository
git clone https://github.com/Blueflag2008/tripsplit.git
cd tripsplit

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build production bundle
npm run build
```

### Environment Variables
No mandatory API keys or `.env` secrets are required to run or evaluate **TripSplit**—Google Maps previews, Live GPS discovery, and deterministic settlement work out of the box with zero external API key failures.
