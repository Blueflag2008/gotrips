# TripSplit — Collaborative Group Trip Planner & Smart Expense Settlement

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Tests](https://img.shields.io/badge/Tests-12%2F12_Passing-10B981?logo=node.js&logoColor=white)](#7-automated-test-suite-npm-test)

> **Live Deployment:** [Open TripSplit Live App](https://prompting101.vercel.app)  
> **GitHub Repository:** [github.com/Blueflag2008/gotrips](https://github.com/Blueflag2008/gotrips)

---

## Table of Contents
1. [Project Overview](#1-project-overview)
2. [Application Screenshots](#2-application-screenshots)
3. [Core Features](#3-core-features)
4. [Extra & Bonus Features](#4-extra--bonus-features)
5. [How the Late-Joiner, Early-Exit & Settlement Logic Works](#5-how-the-late-joiner-early-exit--settlement-logic-works)
6. [Edge Cases Handled](#6-edge-cases-handled)
7. [Automated Test Suite (`npm test`)](#7-automated-test-suite-npm-test)
8. [Tech Stack](#8-tech-stack)
9. [Local Setup & Environment Variables](#9-local-setup--environment-variables)

---

## 1. Project Overview

**TripSplit** is a collaborative trip planning and dynamic expense settlement web application built for real-world group and solo travel. Unlike static bill-splitting tools that assume every traveller stays for the entire trip, **TripSplit** models **member participation windows** ($[\text{joinDay}, \text{exitDay}]$), **integer-paise precision** ($1\text{ INR} = 100\text{ paise}$), **real-time cross-device invite links**, and **minimum-cash-flow debt simplification** so groups settle up in the fewest possible transfers with zero rounding drift.

---

## 2. Application Screenshots

| Overview & Chronological Ledger | Route & Live GPS Maps Explorer |
| :---: | :---: |
| ![Overview & Ledger](./screenshots/ledger.png) | ![Route & Maps](./screenshots/maps.png) |
| **Mid-Trip Exit & Manual Rebalancing** | **Analytics & Minimum-Cash-Flow Settlement** |
| ![Members & Rebalance](./screenshots/rebalance.png) | ![Analytics & Settlement](./screenshots/analytics.png) |

---

## 3. Core Features

* **Trip Creation & Live Invite Sharing:** Create a multi-day trip with start/end dates, origin/destination stops, and a configurable budget cap with visual progress alerts. Share a 6-character join code or self-contained live-sync URL (`?join=CODE&p=...`).
* **Role-Based Access Control (Admin & Member):** Trip creators receive **Admin** privileges to promote/demote members, mark early exits, edit budget caps, and close/lock the trip for final settlement.
* **Multi-Stop Itinerary & Travel Modes:** Plan ordered city stops with arrival/departure days, durations, notes, intermediate stop insertion, and per-leg transport modes (**Train, Car/Cab, Bus, Flight, Bike/2W, Walking**).
* **Chronological Expense Ledger with Custom Splits:** Log expenses tagged by category (**Stay, Food, Transport, Activities, Shopping, Other**) and trip day, supporting **Equal Split**, **Split Among Rest** (payer excluded), **Partial Subset**, and **Exact Amounts**.
* **Dynamic Late-Joiner & Mid-Trip Early-Exit Engine:** Automatically excludes late joiners from earlier expenses and previews/recalculates post-exit expenses when a member leaves early—with 1-click **Undo / Rejoin** restoration.
* **Analytics & Minimum-Cash-Flow Settlement:** Visualizes category breakdowns, day-wise spending trends, paid-vs-consumed tables, and simplified who-pays-whom transfers.

---

## 4. Extra & Bonus Features

1. **Real-Time Cross-Device Live Sync (`ntfy.sh` SSE + `BroadcastChannel` + URL Snapshot):** Shareable invite links carry a URL-safe trip snapshot (`?join=CODE&p=...`) and connect to a live pub/sub room so friends joining from mobile devices appear on the Admin's roster in real time.
2. **Google Maps & Live GPS "Near Me" Explorer:** Embedded interactive Google Maps preview supporting single-city view, full multi-stop route directions, and HTML5 Geolocation (`navigator.geolocation`) to discover nearby attractions, activities, food, and stays—and add activities directly into the expense ledger.
3. **Gmail ID & Phone Number Onboarding with `@tag_name` & Avatars:** Members can start or join trips using either a verified `@gmail.com` address or a 10–15 digit phone number, custom `@tag_name`, and travel avatar.
4. **Seamless Solo-to-Group Trip Mode:** Solo travellers can track 100% personal trip expenses and upgrade seamlessly to a shared group trip anytime a friend joins.
5. **One-Click WhatsApp Invite & Settlement Export + JSON Backup:** Copy formatted WhatsApp invite messages or final settlement summaries, and export/import full trip JSON backups.

---

## 5. How the Late-Joiner, Early-Exit & Settlement Logic Works

### A. Integer-Paise Deterministic Splitting (Zero Rounding Drift)
All currency amounts are converted into integer paise ($A = \text{round}(\text{amount} \times 100)$) to avoid IEEE-754 floating-point drift. When splitting $A$ paise equally across $k$ participants:

$$q = \left\lfloor \frac{A}{k} \right\rfloor, \qquad r = A - q \cdot k$$

The first $r$ participants (prioritizing the payer first for deterministic tie-breaking) receive $q + 1$ paise and the remaining $k - r$ participants receive $q$ paise, guaranteeing:

$$\sum_{i=1}^{k} \text{share}_i = A$$

### B. Participation Window Filtering ($[\text{joinDay}, \text{exitDay}]$)
Each member $m$ has an active window $[\text{joinDay}_m, \text{exitDay}_m]$ (where $\text{exitDay}_m = \infty$ if active through the end of the trip). For any expense on day $d$:

$$\text{Eligible}(m, d) \iff \text{joinDay}_m \le d \le \text{exitDay}_m$$

* **Late Joiners:** If Neha joins on Day 4, she is automatically excluded from Day 1–3 bills and included from Day 4 onward.
* **Mid-Trip Early Exit:** When an Admin marks a member as leaving after day $d_{\text{exit}}$, all expenses with $d > d_{\text{exit}}$ are surfaced in an interactive preview modal. Confirmed post-exit expenses remove the leaving member's consumed share and redistribute the bill across remaining participants. If the leaving member paid upfront, their payer credit is preserved and the split converts to **Split Among Rest** (`splitType = 'rest'`).

### C. Minimum-Cash-Flow Debt Simplification
For every member $i$, net balance is computed as:

$$\text{Net}_i = \text{Paid}_i - \text{Consumed}_i, \qquad \sum_{i=1}^{N} \text{Net}_i = 0$$

Members with $\text{Net}_i < 0$ (debtors) and $\text{Net}_j > 0$ (creditors) are sorted in descending order of magnitude and matched greedily with $\Delta = \min(|\text{Net}_i|, \text{Net}_j)$. This cancels circular debts ($A \to B \to C \to A$) and compresses any multi-party debt graph into at most $N - 1$ transfers.

---

## 6. Edge Cases Handled

| # | Scenario | System Behavior |
| :---: | :--- | :--- |
| 1 | **Uneven Split Rounding** (`₹1,000 / 3`) | Distributes exact integer paise (`₹333.34 + ₹333.33 + ₹333.33 = ₹1,000.00`). |
| 2 | **Late Joiner (Day 4)** | Excluded from Day 1–3 bills; auto-included from Day 4+. |
| 3 | **Early Exit (Left Day 3)** | Post-exit bills ($d > 3$) rebalance across remaining active members; 1-click Undo restores original shares. |
| 4 | **Early Exit Where Leaver Paid Upfront** | Payer reimbursement credit is preserved while zeroing consumed share (`splitType: 'rest'`). |
| 5 | **Split Among Rest** | Upfront host booking excludes payer from consumption while crediting payment. |
| 6 | **Partial Subset Split** | Only checked participants are billed (e.g., 2 of 4 members share a cab). |
| 7 | **Payer Included in Split** | Payer's own share is deducted from their net credit (`Net = Paid - Consumed`). |
| 8 | **Equal Circular Debt** ($A \to B \to C \to A$) | Collapses to **0 transfers**. |
| 9 | **Unequal Circular Debt** | Simplifies to at most $N - 1$ optimal transfers. |
| 10 | **Manual Inline Chip Removal** | Clicking `×` on any participant chip recalculates remaining shares immediately. |
| 11 | **Closed Trip Lock** | Prevents accidental edits after trip closure until Admin clicks **Reopen**. |
| 12 | **Solo Trip Mode** | Attributes 100% of spend to the solo traveller with zero transfers. |

---

## 7. Automated Test Suite (`npm test`)

**TripSplit** includes a 12-scenario deterministic unit and integration test suite in **`tests/tripsplit.test.mjs`** executed via Node's built-in test runner (`node --test`):

```bash
npm test
```

### Covered Test Scenarios (`tests/tripsplit.test.mjs`)
1. **Integer-Paise Equal Split Precision:** Verifies uneven amounts (`₹1,000` across 3 members $\rightarrow$ `₹333.34 + ₹333.33 + ₹333.33`) never lose or gain paise.
2. **Late-Joiner Exclusion Window:** Verifies members joining on Day 4 are excluded from Day 1–3 bills and automatically included on Day 4+.
3. **Mid-Trip Early-Exit Recalculation:** Verifies post-exit bills rebalance accurately across remaining active participants.
4. **Early Exit When Leaver Paid Upfront:** Verifies payer reimbursement credit is preserved while zeroing consumed share.
5. **Split Among Rest (`splitType = 'rest'`):** Verifies upfront host bookings exclude the payer from consumption.
6. **Partial Subset Splits:** Verifies only selected participants are charged.
7. **Payer Included in Split:** Verifies $\text{Net} = \text{Paid} - \text{Consumed}$ offsets the payer's own share.
8. **Equal Circular Debt Cancellation ($A \to B \to C \to A$):** Verifies closed debt loops collapse to `0` transfers.
9. **Unequal Circular Debt Minimization:** Verifies multi-party debt graphs simplify to at most $N - 1$ transfers.
10. **Zero-Sum Ledger Invariant:** Verifies $\sum \text{Net}_i = 0$ across multi-day mixed-split trips.
11. **Gmail & Phone Validation Rules:** Verifies strict `@gmail.com` and 10–15 digit phone onboarding checks.
12. **Solo Trip Accounting:** Verifies 100% personal spend attribution with zero inter-member transfers.

---

## 8. Tech Stack

* **Frontend Framework:** React 18 + Vite
* **Styling & Accessibility:** Tailwind CSS v4 + WCAG ARIA landmarks, live regions & keyboard-accessible dialogs
* **Testing:** Node.js Native Test Runner (`node --test tests/tripsplit.test.mjs`)
* **Persistence & Sync:** Local-first storage (`localStorage`) + cross-tab `BroadcastChannel` + live room sync (`ntfy.sh` SSE)
* **Maps & Location:** Google Maps Embed + HTML5 Geolocation API (`navigator.geolocation`)

---

## 9. Local Setup & Environment Variables

### Prerequisites
* Node.js 18+ and npm

### Installation, Testing & Run
```bash
# 1. Clone the repository
git clone https://github.com/Blueflag2008/gotrips.git
cd gotrips

# 2. Install dependencies
npm install

# 3. Run the 12-scenario automated test suite
npm test

# 4. Start the development server
npm run dev

# 5. Build production bundle
npm run build
```

### Environment Variables
No mandatory API keys or `.env` secrets are required to run, test, or evaluate **TripSplit**—Google Maps previews, Live GPS discovery, automated tests, and deterministic settlement work out of the box with zero external API key failures.