# 🛡️ Quiz App (Bản Đồ Ưu Thế) — Audit & Architecture Guide for Muse

**Project Name:** Bản Đồ Ưu Thế (Talent & Side-Hustle Archetype Quiz)  
**Live Production URL:** `https://ban-do-uu-the.lamhousespa.workers.dev`  
**Cloudflare Account ID:** `1ee56b8545dcf875d6c3d0da8ea29785`  
**D1 Database ID:** `63086f19-2f6a-46be-acaf-19fcd4e1761f` (`quiz-events-production`)  
**Commit / Branch:** `main` (clean working tree)  
**Date:** 26/11/2026

---

## 1. System Architecture Overview

```
                      [ Client (Mobile / Desktop Browser) ]
                                      │
                   ┌──────────────────┴──────────────────┐
                   ▼                                     ▼
        Default: Pro Funnel                     Query: `/?beta=1`
        (24 questions, 2-stage)                 (12 questions, free)
                   │                                     │
                   ├──────────────────┬──────────────────┤
                   ▼                  ▼                  ▼
              Local State       Cloudflare Worker      payOS (VietQR)
             (localStorage)     (/api/events, orders)  (Webhook / QR)
                                      │
                                      ▼
                             Cloudflare D1 Database
                            (beta_events, orders)
```

### Tech Stack
- **Frontend Framework:** React 19 (`react` & `react-dom` 19.0.1), Vite 8.3.8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` 4.3.3) with custom OKLCH & hex fallbacks for html2canvas
- **Animations & Icons:** `motion/react` (12.23.24), `lucide-react` (0.546.0)
- **Charts & Export:** `chart.js` (4.6.1) Radar chart, `html2canvas` (1.4.1), `qrcode` (1.5.4)
- **Audio Feedback:** Web Audio API (`sound.ts`) synthesizing pleasant sine/triangle haptic tones (no external audio assets needed)
- **Backend Runtime:** Cloudflare Workers (TypeScript, ESM)
- **Database:** Cloudflare D1 (SQLite at the edge) with migrations

---

## 2. Core User Flows

### A. Pro Paid Funnel (Default Route: `/`)
1. **LandingView (`src/components/LandingView.tsx`):**
   - Value proposition tailored for young Vietnamese professionals.
   - Shows live 6-dimension sample radar chart preview.
   - Highlights the 2-stage transparent funnel: Stage 1 (Free 5 questions) vs Stage 2 (Pro 24 questions, 19.000đ).
2. **Stage 1 — Free Assessment (`src/components/QuizView.tsx`):**
   - 5 situational questions (`stage: 'free'`) covering 6 intelligence dimensions.
   - Automatic smooth progression with sound/haptic feedback.
3. **Teaser Screen (`src/components/TeaserView.tsx`):**
   - Displays early archetype detection and primary dimension signal.
   - Displays blurred radar chart and blurred locked section for curiosity hook.
   - CTA to unlock full 24 questions & report for 19.000đ.
4. **Payment Modal (`src/components/VietQRModal.tsx`):**
   - Generates VietQR EMVCo QR code + bank account information (MB Bank).
   - Auto-registers order on mount via `POST /api/orders`.
   - Runs background auto-polling every 2.5s (`GET /api/orders/:orderCode`) to detect payOS webhook arrival and auto-unlock.
   - Supports manual confirmation / preview mock confirm via `POST /api/orders/mock-confirm`.
5. **Stage 2 — Pro Assessment (`src/components/QuizView.tsx`):**
   - Completes remaining 19 situational questions (`stage: 'pro'`).
6. **In-depth Report (`src/components/ReportView.tsx`):**
   - Normalized 0–100 radar chart across 6 dimensions.
   - Top 3 natural strengths + actionable advice.
   - 2 blind spots + specific fixes.
   - Top 3 side-hustles matched with user's top dimensions, including startup cost, income potential, and Week 1 action plan.
   - 9:16 exportable story card (`src/components/ShareableResultCard.tsx`) with customizable themes (Emerald, Editorial, Midnight) and QR code linking back.

### B. Beta Exploration Route (`/?beta=1`)
- 12 situational work questions (`src/data/betaQuiz.ts`).
- Instant lightweight profile card + action recommendation.
- Express interest survey CTA for 19.000đ report (records event into D1 without charging).

---

## 3. Backend & Security Specifications

### A. Cloudflare Worker Endpoints (`worker/index.ts`)

| Route | Method | Purpose | Security / Validation |
|---|---|---|---|
| `/api/events` | `POST` | Funnel analytics | Schema validation, origin check, payload size limit (2KB), D1 prepared statements |
| `/api/orders` | `POST` | Order registration & payOS link generation | Input validation, prepared statements with `ON CONFLICT DO NOTHING` |
| `/api/orders/:orderCode` | `GET` | Polling order status | Parameterized query |
| `/api/orders/mock-confirm` | `POST` | QA/Preview instant order unlock | Local testing support |
| `/api/payment/webhook` | `POST` | payOS transfer callback | **HMAC-SHA256 signature verification** against `PAYOS_CHECKSUM_KEY` |

### B. Security Highlights for Auditor
1. **SQL Injection Prevention:** 100% of database interactions use D1 prepared statements (`env.EVENTS.prepare(...).bind(...)`).
2. **payOS Webhook Verification:** Uses native Web Crypto `crypto.subtle` to compute HMAC-SHA256 of sorted alphabetically joined payload parameters and compares with payOS signature header before updating order state to `PAID`.
3. **CORS & Origin Handling:** Strict origin checks on analytics to prevent unauthorized external cross-origin spam.
4. **PII & Data Storage:** Quiz answers are kept strictly in client-side storage (`localStorage`); only anonymous session IDs, attempt IDs, attribution tags (`utm_*`), and order codes are written to the database.

---

## 4. Test Suite & Verification Results

The test suite runs with native Node.js ESM test runner (`node --test tests/*.test.ts`):
- `tests/contract.test.ts`: Beta quiz schema, scoring algorithm, tie-breakers.
- `tests/content.test.ts`: Editorial content checks, score distribution.
- `tests/events.test.ts`: Event ingestion, attribution sanitization, QA flag separation.
- `tests/orders.test.ts`: Order creation, status checking, mock confirmation lifecycle.
- `tests/proScoring.test.ts`: 5-question early scoring, 24-question complete report calculation, side-hustle ranking formulas, VietQR payload validity.

**Result:** 10 tests passing, 0 failing, 0 regressions.
`tsc --noEmit`: 0 errors.
