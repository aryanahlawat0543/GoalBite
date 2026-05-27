<div align="center">

<img src="artifacts/goalbite/src/assets/branding/goalbite-logo.png" alt="GoalBite Logo" width="80" height="80" style="border-radius: 16px;" />

# GoalBite

**Precision Nutrition Intelligence for High Performers**

A full-stack SaaS nutrition platform that computes personalized calorie targets, macro breakdowns, and structured meal plans based on metabolic science — not generic templates.

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite)](https://vitejs.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com)
[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=flat-square&logo=python)](https://python.org)
[![Firebase](https://img.shields.io/badge/Firebase-11-FFCA28?style=flat-square&logo=firebase)](https://firebase.google.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Live Demo](https://goalbite.replit.app) · [Features](/features) · [How It Works](/how-it-works) · [Pricing](/pricing)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Deployment](#deployment)
- [Screenshots](#screenshots)
- [Roadmap](#roadmap)

---

## Overview

GoalBite solves a precise problem: **most people don't know how many calories they need, what macros to target, or what to actually eat** — and the apps that try to help are either too complex, too generic, or designed around obsessive logging.

GoalBite takes a different approach. You enter your body stats once, choose a goal (fat loss, muscle gain, or maintenance), and the platform computes your calorie and macro targets using the **Mifflin–St Jeor equation** — the same clinical standard used by registered dietitians. It then generates a structured daily meal plan, calibrated to the gram, using a curated food database.

**Who it's for:**
- Professionals who want data-driven nutrition without spending time researching
- Fitness enthusiasts optimizing for fat loss or muscle gain
- Users following Indian/South Asian dietary patterns (vegetarian, vegan, Jain)
- Developers and product teams looking for a reference full-stack SaaS architecture

---

## Features

### 🧮 Metabolic Calculations Engine

Implemented in [`src/lib/calculations.ts`](artifacts/goalbite/src/lib/calculations.ts).

| Calculation | Method |
|---|---|
| Basal Metabolic Rate (BMR) | Mifflin–St Jeor equation (gender-adjusted) |
| Total Daily Energy Expenditure (TDEE) | BMR × activity multiplier (4 levels: 1.2–1.725) |
| Daily Calorie Target | TDEE ±offset by goal (fat loss: −500 kcal, muscle gain: +300 kcal) |
| Macro Targets | Protein per kg (1.8–2.5g based on goal), fat % of calories, carbs as remainder |
| BMI | Weight (kg) / height² (m) with category labels |
| Meal Timing | Goal-specific advice (pre/post workout windows, circadian alignment) |
| Workout Recommendations | Goal-specific training templates (HIIT, compound lifts, etc.) |

All calculations are pure TypeScript functions — easily testable, framework-agnostic, and computed client-side with no API latency.

---

### 🥗 Diet Planner & Food Database

Implemented in [`src/lib/foodDatabase.ts`](artifacts/goalbite/src/lib/foodDatabase.ts).

- **105 food items** across 4 categories: `protein`, `carbs`, `fats`, `vegetables`
- Each food carries: calories, protein, carbs, fats, fiber, serving size, and serving unit
- **4 dietary filters** with strict exclusion logic:
  - `all` — no restrictions
  - `vegetarian` — excludes meat and fish; dairy and eggs allowed
  - `vegan` — excludes all animal products including dairy, eggs, and ghee
  - `jain` — excludes meat, fish, eggs, and root vegetables (potato, carrot, sweet potato)
- **Meal plan generator** produces a structured daily plan (Breakfast, Lunch, Dinner, Snacks) with gram-level portions calibrated to hit exact macro targets
- **Fallback logic** — if preferred ingredients can't fill a slot, the system pulls the closest match from the full database and flags it as a `isFallback` item in the UI
- **Ingredient preferences** — users select preferred foods; preferences are persisted to Firestore and applied on every plan generation

---

### 📊 Progress Tracking

Implemented in [`src/pages/Progress.tsx`](artifacts/goalbite/src/pages/Progress.tsx).

- Daily logging of: weight (kg), calories, protein, carbs, fats, water (L)
- Two logging modes:
  - **Food builder** — search the food database, add items with serving multipliers, auto-compute totals
  - **Manual entry** — direct numeric input for any metric
- **Interactive charts** (via Recharts):
  - Weight trend — `AreaChart` with date-indexed axis
  - Macro adherence — `LineChart` tracking protein, carbs, fats vs. targets
  - Calorie history — `BarChart` per logged day
- Progress history stored per-user in Firestore (`users/{uid}/progress`)
- Free tier: limited daily log entries (configurable via Admin panel)
- Premium: full 30-entry history with advanced chart access

---

### 🔐 Authentication

Two auth layers implemented:

**Firebase Authentication** ([`src/contexts/AuthContext.tsx`](artifacts/goalbite/src/contexts/AuthContext.tsx))
- Email/password sign-up and sign-in via Firebase Auth SDK
- `onAuthStateChanged` listener with Firestore profile sync on every session restore
- Graceful degradation — `FirebaseSetupBanner` guides developers through credential setup in local/demo environments

**OTP Email Verification** ([`backend/main.py`](artifacts/api-server/backend/main.py) + [`backend/otp_store.py`](artifacts/api-server/backend/otp_store.py))
- 6-digit OTP generated with `secrets.randbelow` (cryptographically random)
- Stored as SHA-256 hash (never plaintext) in a thread-safe in-memory store
- 5-minute TTL, 30-second resend cooldown, maximum 5 failed attempts before lockout
- Demo mode: when SMTP is unconfigured, OTP is logged to server console for local development
- Delivered via SMTP (Gmail-compatible) when `SMTP_*` env vars are set

---

### 💳 Subscription & Payments

Implemented in [`backend/razorpay_service.py`](artifacts/api-server/backend/razorpay_service.py) and [`src/contexts/SubscriptionContext.tsx`](artifacts/goalbite/src/contexts/SubscriptionContext.tsx).

- **Razorpay** subscription integration (₹299/month = 29,900 paise)
- Auto-creates the `GoalBite Premium` plan on first use if `RAZORPAY_PLAN_ID` is not set — idempotent check prevents duplicates
- **HMAC-SHA256 payment signature verification** on every checkout
- Webhook endpoint with signature validation — processes `subscription.activated`, `subscription.cancelled`, and related events
- Subscription status persisted to Firestore (`users/{uid}.subscription`)
- `PremiumGate` component wraps any feature requiring a paid subscription — renders an upgrade prompt to free users

**API endpoints:**

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/razorpay/config` | Returns Razorpay key ID for frontend SDK |
| `POST` | `/api/razorpay/create-subscription` | Creates a new Razorpay subscription |
| `POST` | `/api/razorpay/verify-payment` | Verifies HMAC payment signature |
| `GET` | `/api/razorpay/subscription-status` | Fetches live subscription status |
| `POST` | `/api/razorpay/cancel-subscription` | Cancels active subscription |
| `POST` | `/api/razorpay/webhook` | Receives Razorpay lifecycle events |

---

### ⚙️ Admin Dashboard

Implemented in [`src/pages/Admin.tsx`](artifacts/goalbite/src/pages/Admin.tsx) (1,276 lines) and [`src/lib/adminService.ts`](artifacts/goalbite/src/lib/adminService.ts).

A full operator control panel with 12 tabs:

| Tab | Capabilities |
|---|---|
| **Overview** | Total users, premium count, recent signups |
| **Users** | Paginated user list, search by email, grant/revoke premium, ban/unban, delete user data, set admin role |
| **Subscriptions** | Subscription management, pricing config (INR), trial days, coupon codes with discount % |
| **Feature Flags** | Toggle: meal generation, progress tracking, ingredient preferences, food logging, saved plans |
| **Usage Limits** | Configure free-tier limits: daily logs, saved plans, AI requests per day, max upload size |
| **AI Controls** | Toggle AI features, configure provider and model settings |
| **App Settings** | App name, maintenance mode with custom message, announcement banner (info/warning/success), contact email, terms/privacy URLs |
| **Nutrition/Meals** | Nutrition content configuration |
| **Support** | Feedback inbox — view, filter, and update status of user-submitted feedback |
| **Analytics** | Platform usage charts |
| **Security** | Audit log — timestamped record of all admin actions |
| **Notifications** | Notification configuration |

Admin config is stored in Firestore and **streamed in real-time** via `onSnapshot` — config changes propagate to all connected clients instantly without a page reload.

---

### 🎨 UI & Design System

- **Tailwind CSS v4** with a custom design system defined in `src/index.css`
- **Emerald/teal primary palette** (`hsl(152, 76%, 36%)`) with slate backgrounds
- **shadcn/ui** — full component library (40+ components from Radix UI primitives)
- **Framer Motion** — page entry animations, staggered card reveals, floating hero elements
- **Dark mode** — full `dark:` Tailwind variant support via `ThemeContext`
- **Recharts** — AreaChart, LineChart, BarChart for analytics
- Glassmorphism navigation (`backdrop-blur-xl bg-white/80`)
- Fully responsive — mobile-first layouts with `sm:`, `md:`, `lg:` breakpoints

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|---|---|---|
| React | 18 | UI component library |
| TypeScript | 5 | Type safety across the entire frontend |
| Vite | 7 | Build tool and dev server |
| Tailwind CSS | v4 | Utility-first styling with custom design tokens |
| shadcn/ui + Radix UI | latest | Accessible component primitives |
| Framer Motion | catalog | Animations and page transitions |
| Recharts | 2.x | Interactive data charts |
| Wouter | 3.x | Lightweight client-side routing |
| Firebase SDK | 11 | Authentication + Firestore database |
| React Hook Form + Zod | latest | Form handling with schema validation |
| Lucide React | catalog | Icon library |

### Backend

| Technology | Version | Purpose |
|---|---|---|
| Python | 3.11 | Runtime |
| FastAPI | 0.115+ | API framework with automatic OpenAPI docs |
| Uvicorn | 0.32+ | ASGI server |
| Pydantic | v2 | Request/response validation |
| python-dotenv | 1.0+ | Environment variable loading |
| Razorpay Python SDK | 1.3+ | Payment subscription management |

### Infrastructure & Services

| Service | Usage |
|---|---|
| Firebase Auth | User authentication and session management |
| Cloud Firestore | User profiles, progress logs, saved plans, subscription state, admin config |
| Razorpay | Monthly subscription billing (INR) |
| SMTP (Gmail-compatible) | OTP email delivery |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        User Browser                             │
│   React SPA (Vite)  ─── Wouter Router ─── Firebase Auth SDK    │
│   Tailwind + shadcn/ui + Framer Motion + Recharts              │
└──────────────────────┬──────────────────────────────────────────┘
                       │ HTTPS  (Replit proxy / Vercel CDN)
          ┌────────────┴────────────┐
          │                         │
          ▼                         ▼
┌─────────────────┐       ┌──────────────────────┐
│  Firebase Cloud  │       │   FastAPI Backend     │
│                 │       │   (Uvicorn + Python)  │
│  ▸ Auth         │       │                      │
│  ▸ Firestore    │       │  /api/auth/*          │
│    ├ users      │       │  /api/razorpay/*      │
│    │ ├ progress │       │  /api/healthz         │
│    │ ├ savedPlans│      └──────────┬────────────┘
│    │ └ subscription│              │
│    └ admin/config │              ▼
└─────────────────┘        ┌──────────────┐
                            │   Razorpay   │
                            │   API + SDK  │
                            └──────────────┘
```

**Key architectural decisions:**

- **Firebase as primary datastore** — Auth and Firestore handle user data, progress, saved plans, and subscription state. This eliminates the need for a custom database and auth server for the majority of features.
- **FastAPI backend for sensitive operations** — OTP generation/verification and Razorpay HMAC signature validation run server-side where secrets are never exposed to the client.
- **In-memory OTP store** — The OTP store is stateless and ephemeral by design. It uses a thread-safe `dict` with TTL semantics, appropriate for single-instance deployments. For multi-instance deployments, this can be swapped for Redis.
- **Path-based reverse proxy routing** — The Replit proxy routes `/api/*` to the FastAPI service and all other paths to the Vite frontend. No NGINX config required.
- **Real-time admin config** — `onSnapshot` streams the admin config document to every connected session. Feature flags and usage limits propagate instantly.
- **Pure calculation logic** — All nutrition math is implemented as pure TypeScript functions in `calculations.ts`, making them independently testable and reusable.

---

## Project Structure

```
goalbite/
├── artifacts/
│   ├── goalbite/                        # React + Vite frontend
│   │   ├── src/
│   │   │   ├── pages/                   # All route-level page components (19 pages)
│   │   │   │   ├── Landing.tsx          # Public marketing homepage
│   │   │   │   ├── Dashboard.tsx        # Post-login nutrition overview
│   │   │   │   ├── DietPlanner.tsx      # Meal plan generator (541 lines)
│   │   │   │   ├── Progress.tsx         # Logging + analytics charts (636 lines)
│   │   │   │   ├── Profile.tsx          # User stats + preferences
│   │   │   │   ├── Pricing.tsx          # Subscription plans
│   │   │   │   ├── Admin.tsx            # Admin control panel (1,276 lines)
│   │   │   │   ├── Features.tsx         # Feature showcase page
│   │   │   │   ├── HowItWorks.tsx       # Onboarding flow explanation
│   │   │   │   ├── About.tsx            # Company story + values
│   │   │   │   ├── Blog.tsx             # Nutrition article listing
│   │   │   │   ├── Careers.tsx          # Hiring page
│   │   │   │   ├── Docs.tsx             # User guide + FAQ
│   │   │   │   ├── Privacy.tsx          # Privacy policy
│   │   │   │   ├── Terms.tsx            # Terms of service
│   │   │   │   └── ...                  # Login, Signup, ForgotPassword, 404
│   │   │   ├── components/
│   │   │   │   ├── Layout.tsx           # Authenticated app shell
│   │   │   │   ├── PublicLayout.tsx     # Public pages nav + footer
│   │   │   │   ├── OtpModal.tsx         # OTP verification modal
│   │   │   │   ├── PremiumGate.tsx      # Paywall wrapper component
│   │   │   │   ├── IngredientsSelector.tsx  # Food preference multi-select
│   │   │   │   ├── FirebaseSetupBanner.tsx  # Dev-mode setup guide
│   │   │   │   └── ui/                  # shadcn/ui component library (40+ components)
│   │   │   ├── contexts/
│   │   │   │   ├── AuthContext.tsx       # Firebase Auth state + Firestore profile
│   │   │   │   ├── ThemeContext.tsx      # Light/dark mode toggle
│   │   │   │   ├── SubscriptionContext.tsx  # Razorpay checkout + premium state
│   │   │   │   └── AdminContext.tsx      # Real-time admin config + isAdmin flag
│   │   │   ├── lib/
│   │   │   │   ├── calculations.ts      # BMR/TDEE/macro/BMI engine (pure TS)
│   │   │   │   ├── foodDatabase.ts      # 105-item food DB + meal plan generator
│   │   │   │   ├── firestoreService.ts  # Firestore CRUD (profiles, progress, plans)
│   │   │   │   ├── adminService.ts      # Admin Firestore ops + audit logging
│   │   │   │   ├── firebase.ts          # Firebase SDK initialization
│   │   │   │   └── utils.ts             # Tailwind cn() helper
│   │   │   ├── hooks/
│   │   │   │   ├── use-mobile.tsx       # Responsive breakpoint hook
│   │   │   │   └── use-toast.ts         # Toast notification hook
│   │   │   ├── App.tsx                  # Router + provider tree
│   │   │   ├── main.tsx                 # React entry point
│   │   │   └── index.css                # Tailwind v4 + custom design tokens
│   │   ├── package.json
│   │   └── vite.config.ts
│   │
│   └── api-server/                      # Python + FastAPI backend
│       ├── backend/
│       │   ├── main.py                  # All API routes (11 endpoints)
│       │   ├── otp_store.py             # Thread-safe in-memory OTP store
│       │   ├── email_service.py         # SMTP email delivery
│       │   ├── razorpay_service.py      # Razorpay SDK + HMAC verification
│       │   ├── .env.example             # Environment variable reference
│       │   └── __init__.py
│       └── requirements.txt
│
├── lib/                                 # Shared TypeScript packages (workspace libs)
├── scripts/                             # Utility scripts
├── pnpm-workspace.yaml                  # pnpm workspace + catalog pins
├── package.json                         # Root workspace tooling
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ and **pnpm** 9+
- **Python** 3.11+
- A **Firebase project** with Email/Password Auth and Firestore enabled
- (Optional) **Razorpay** account for payments
- (Optional) **Gmail App Password** or SMTP credentials for OTP emails

### 1. Clone the repository

```bash
git clone https://github.com/aryanahlawat0543/Goalbite-webapp.git
cd Goalbite-webapp
```

### 2. Install frontend dependencies

```bash
pnpm install
```

### 3. Install backend dependencies

```bash
python3 -m pip install -r artifacts/api-server/requirements.txt
```

### 4. Configure environment variables

See the [Environment Variables](#environment-variables) section below. The frontend requires Firebase credentials as Replit Secrets (or `.env` for local development). The backend reads from environment variables or a `.env` file.

### 5. Start the development servers

**Frontend** (runs on port from `$PORT` env var, default workflow port):
```bash
pnpm --filter @workspace/goalbite run dev
```

**Backend** (runs on port 8080):
```bash
python3 -m uvicorn backend.main:app \
  --host 0.0.0.0 \
  --port 8080 \
  --reload \
  --app-dir artifacts/api-server
```

The reverse proxy routes `/api/*` traffic to the FastAPI backend and all other paths to the Vite frontend automatically.

### 6. Verify the backend is running

```bash
curl http://localhost:80/api/healthz
# {"status":"ok"}
```

---

## Environment Variables

### Frontend (`VITE_*` — required for Firebase features)

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase project API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain (`*.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |

> The app runs in **demo mode** when Firebase variables are absent — auth and data persistence are disabled, but the UI and calculations work fully. The `FirebaseSetupBanner` guides you through credential setup.

### Backend (required for email/payment features)

| Variable | Required | Description |
|---|---|---|
| `SMTP_HOST` | No | SMTP server hostname (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | No | SMTP port (default: `587`) |
| `SMTP_EMAIL` | No | Sender email address |
| `SMTP_PASS` | No | SMTP password or app-specific password |
| `RAZORPAY_KEY_ID` | No | Razorpay API key ID |
| `RAZORPAY_KEY_SECRET` | No | Razorpay API key secret |
| `RAZORPAY_WEBHOOK_SECRET` | No | Razorpay webhook signature secret |
| `RAZORPAY_PLAN_ID` | No | Razorpay plan ID (auto-created if blank) |

> **Demo mode behaviour:** If `SMTP_*` is not set, OTPs are printed to the server console. If `RAZORPAY_*` is not set, the premium checkout is disabled but all free-tier features remain accessible.

A reference file is provided at `artifacts/api-server/backend/.env.example`.

---

## API Reference

All endpoints are served under the `/api` path prefix.

### Health

```
GET /api/healthz
→ 200 {"status": "ok"}
```

### OTP Authentication

```
POST /api/auth/send-otp
Body: { "email": "user@example.com", "name": "Alex" }
→ 200 {"success": true}
→ 429 {"error": "too_soon"}       # resend cooldown (30s)
→ 400 {"error": "invalid_email"}

POST /api/auth/verify-otp
Body: { "email": "user@example.com", "otp": "482910" }
→ 200 {"success": true}
→ 400 {"error": "expired"}        # TTL exceeded (5 min)
→ 400 {"error": "invalid"}        # wrong code
→ 429 {"error": "too_many_attempts"}  # 5 failed attempts
```

### Razorpay Subscriptions

```
GET  /api/razorpay/config
POST /api/razorpay/create-subscription   Body: {uid, email}
POST /api/razorpay/verify-payment        Body: {uid, payment_id, subscription_id, signature}
GET  /api/razorpay/subscription-status   Query: ?subscription_id=sub_xxx
POST /api/razorpay/cancel-subscription   Body: {uid, subscription_id}
POST /api/razorpay/webhook               Razorpay lifecycle events (HMAC verified)
```

Interactive API documentation is available at `/docs` (FastAPI Swagger UI) when running locally.

---

## Deployment

### Frontend — Vercel

```bash
# Build command
pnpm --filter @workspace/goalbite run build

# Output directory
artifacts/goalbite/dist/public
```

Set all `VITE_FIREBASE_*` variables in the Vercel project environment settings.

### Backend — Railway / Render

```bash
# Start command
python3 -m uvicorn backend.main:app --host 0.0.0.0 --port $PORT

# Working directory (or set PYTHONPATH)
artifacts/api-server
```

Set `SMTP_*` and `RAZORPAY_*` environment variables in your hosting provider's dashboard.

### Full Stack — Replit

Both services are pre-configured as Replit workflows:

| Workflow | Command |
|---|---|
| `artifacts/goalbite: web` | `pnpm --filter @workspace/goalbite run dev` |
| `artifacts/api-server: API Server` | `python3 -m uvicorn backend.main:app --host 0.0.0.0 --port 8080 --reload --app-dir artifacts/api-server` |

The Replit reverse proxy automatically routes `/api/*` to port 8080 and `/` to the Vite dev server. Add all secrets via the Replit Secrets panel (lock icon in the sidebar).

---

## Screenshots

> Screenshots taken from the live Replit deployment.

### Landing Page
![Landing Page](https://i.imgur.com/placeholder-landing.png)
*Hero section with nutrition dashboard preview and social proof*

### Dashboard
![Dashboard](https://i.imgur.com/placeholder-dashboard.png)
*Real-time calorie ring, macro progress bars, 14-day weight trend chart, and saved plans*

### Diet Planner
![Diet Planner](https://i.imgur.com/placeholder-planner.png)
*Meal plan generator with ingredient preferences, dietary filters, and expandable meal cards*

### Progress Analytics
![Progress](https://i.imgur.com/placeholder-progress.png)
*Food builder log, weight/macro/calorie charts, and hydration tracking*

### Admin Dashboard
![Admin](https://i.imgur.com/placeholder-admin.png)
*12-tab operator panel with user management, feature flags, and real-time config*

---

## Recruiter Highlights

| Aspect | What's Implemented |
|---|---|
| **Clean separation of concerns** | Pure calculation logic (`calculations.ts`) is completely decoupled from UI and Firebase — independently testable |
| **Type-safe full-stack** | TypeScript on the frontend with Pydantic v2 on the backend — every API request/response is schema-validated |
| **Security-conscious backend** | OTPs hashed with SHA-256, never stored plaintext; Razorpay payments verified with HMAC-SHA256; webhook signature validation |
| **Real-time data** | Admin config streamed via Firestore `onSnapshot` — changes propagate without polling |
| **Modular context architecture** | Auth, Theme, Subscription, and Admin state are isolated React contexts — easy to extend or replace independently |
| **Production-grade payment flow** | Full Razorpay subscription lifecycle: create → verify → status → cancel + webhook |
| **Scalable admin system** | Feature flags + usage limits are runtime-configurable from the admin panel — no redeployment needed |
| **Monorepo structure** | pnpm workspace with shared catalog pins — consistent dependency versions across packages |
| **Accessible component system** | Built on Radix UI primitives (shadcn/ui) — keyboard navigation, ARIA attributes, and focus management included |
| **19 production pages** | Complete product including marketing pages, legal docs, auth flows, core app, and admin — not just a proof of concept |

---

## Roadmap

Features planned based on the current architecture and product direction:

- [ ] **AI meal plan generation** — LLM integration (OpenAI/Gemini) to generate natural-language meal plans; `ai.enabled` feature flag and model config already wired in the Admin panel
- [ ] **PDF/CSV export** — Export progress reports and meal plans; mentioned in Pricing as a Premium feature
- [ ] **Custom macro targets** — Allow Premium users to override calculated macro splits manually
- [ ] **Multi-day meal planning** — Generate a week of plans at once with variety logic
- [ ] **Barcode scanning** — Camera-based food lookup for the food builder log
- [ ] **Push notifications** — Meal timing reminders and hydration prompts
- [ ] **Social sharing** — Share meal plans or progress milestones
- [ ] **Redis OTP store** — Replace in-memory OTP store for horizontal scalability
- [ ] **Webhook event persistence** — Store Razorpay webhook events in Firestore for subscription reconciliation
- [ ] **Mobile app** — React Native (Expo) app sharing the same Firebase backend and calculation library

---

## License

MIT © 2025 GoalBite

---

<div align="center">

Built with React, FastAPI, and a genuine frustration with nutrition apps that don't respect your intelligence.

**[goalbite.replit.app](https://goalbite.replit.app)**

</div>
