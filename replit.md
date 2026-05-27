# GoalBite — Smart Diet Planner

A precision nutrition web app that generates personalized calorie targets, macro breakdowns, and AI-powered meal plans based on user goals and body metrics.

## Run & Operate

- `pnpm --filter @workspace/goalbite run dev` — run the frontend (port assigned by workflow)
- `python3 -m uvicorn backend.main:app --host 0.0.0.0 --port 8080 --reload --app-dir artifacts/api-server` — run the FastAPI backend manually
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

### Frontend
- React + Vite + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Framer Motion (animations)
- Firebase (Auth + Firestore)
- Wouter (routing)
- Recharts (progress charts)

### Backend
- Python + FastAPI + Uvicorn
- Pydantic v2
- Razorpay (payments/subscriptions)
- SMTP email (OTP delivery)

## Where things live

- `artifacts/goalbite/src/` — React frontend source
  - `pages/` — Landing, Login, Signup, Dashboard, DietPlanner, Progress, Profile, Admin, Pricing
  - `components/` — Layout, OtpModal, PremiumGate, IngredientsSelector, FirebaseSetupBanner
  - `contexts/` — AuthContext, SubscriptionContext, AdminContext, ThemeContext
  - `lib/` — firebase.ts, firestoreService.ts, calculations.ts, foodDatabase.ts, adminService.ts
- `artifacts/api-server/backend/` — FastAPI backend
  - `main.py` — All API routes (auth/OTP, Razorpay, health)
  - `otp_store.py` — In-memory OTP store with TTL
  - `email_service.py` — SMTP email sender
  - `razorpay_service.py` — Razorpay subscription management
- `artifacts/api-server/requirements.txt` — Python dependencies
- `artifacts/api-server/backend/.env.example` — Required env vars

## Architecture decisions

- Firebase handles auth and Firestore data storage (user profiles, progress, saved plans, subscriptions)
- FastAPI backend handles OTP email verification, Razorpay payment webhooks, and subscription management
- Frontend makes direct `/api/*` calls routed through the Replit proxy to the FastAPI server
- OTP store is in-memory (stateless, 5-minute TTL, 30-second resend cooldown, max 5 attempts)
- Razorpay plan is auto-created on first subscription attempt if RAZORPAY_PLAN_ID is not set

## Product

- Landing page with features, testimonials, and pricing
- Email + OTP authentication (no passwords)
- Dashboard with calorie/macro overview and saved meal plans
- AI Diet Planner with ingredient preferences and goal-based macro generation
- Progress tracking with weight, nutrition, and hydration charts
- User profile with body stats and dietary preferences
- Admin dashboard for configuration
- Razorpay subscription payments (₹299/month Premium plan)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Firebase credentials are required for auth to work — add them as Replit Secrets (VITE_FIREBASE_*)
- SMTP credentials are required for OTP emails — in demo mode the OTP is logged to console
- Razorpay credentials are required for payments — the app works without them (premium features are gated)
- The `razorpay_service.py` has a bug: `hmac.new` should be `hmac.new` — actually `hmac.new()` isn't valid; it should be `hmac.new(...)` — correct import is `import hmac` and use `hmac.new(key, msg, digestmod)`. Check if this is correct in Python standard library.
- Backend runs from `artifacts/api-server/` directory so `backend.main` is the correct module path

## Deployment

### Frontend (Vercel)
- Build command: `pnpm --filter @workspace/goalbite run build`
- Output directory: `artifacts/goalbite/dist/public`
- Set all `VITE_FIREBASE_*` environment variables

### Backend (Railway / Render / Replit)
- Start command: `python3 -m uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
- Set SMTP_* and RAZORPAY_* environment variables
- Set `PYTHONPATH` to point to the `artifacts/api-server` directory if running standalone

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
