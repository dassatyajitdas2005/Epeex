# Epeex — Entrepreneurship Learning Platform

**Tagline:** *Learn to Build. Build to Grow.*

Epeex is a mobile-first, reading-based entrepreneurship learning web application built with **React**, **TypeScript**, **Tailwind CSS**, **Firebase (Authentication & Firestore)**, and **Razorpay** (server-verified via Vercel API routes).

It takes aspiring founders through a structured hierarchy—**Learning Roadmap → Modules → Chapters → Lessons**—across 15 modules covering Mindset, Opportunity Discovery, Validation, Market Research, Business Models, MVP Development, Business Planning, Finance & Accounting, Marketing, Sales, Indian Legal & Compliance, Operations, Team Building, Scaling & AI, and Funding & Exit Strategy.

---

## Architecture Overview

- **Frontend (`src/`)**:
  - `src/types/`: Typed models for users, modules, chapters, structured content blocks, progress, bookmarks, subscriptions, payments, and app settings.
  - `src/data/`: Complete 15-module initial curriculum (`modulesPart1.ts`, `modulesPart2.ts`, `modulesPart3.ts`).
  - `src/contexts/`: `AuthContext` (Firebase Auth + role resolution) and `CurriculumContext` (live Firestore / local preview state, progress tracking, and bookmarks).
  - `src/services/`: Modular Firestore and Razorpay API client wrappers (`curriculumService.ts`, `progressService.ts`, `subscriptionService.ts`).
  - `src/components/`: Responsive app shell (`BottomNavigation`, `DesktopSidebar`, `TopHeader`), dashboard cards, lesson reader, and interactive `PracticeQuiz`.
  - `src/pages/`: `HomePage`, `LearnPage`, `ModuleDetailPage`, `ChapterDetailPage`, `LessonReaderPage`, `QueryPage`, `ProPage`, `ProfilePage`, and `AuthPage`.
- **Serverless Backend (`api/`)**:
  - `api/_lib/firebaseAdmin.ts`: Firebase Admin SDK initialization and Firebase ID token verification.
  - `api/razorpay/create-order.ts`: Creates a server-priced Razorpay order (`₹89` default or `appSettings/global.pricing.monthlyPriceInr`).
  - `api/razorpay/verify-payment.ts`: Verifies Razorpay HMAC-SHA256 signature and confirms captured status with Razorpay Payments API before updating `subscriptions`, `payments`, and `users/{uid}.role` in Firestore.
  - `api/razorpay/webhook.ts`: Verifies `X-Razorpay-Signature` for asynchronous `payment.captured`, `subscription.cancelled`, and `subscription.halted` events.
- **Security (`firestore.rules`, `firestore.indexes.json`)**:
  - Prevents users from modifying their own `role`, `subscriptions`, or `payments` records.
  - Enforces free-vs-Pro access on published lessons and admin-only writes on curriculum collections.

---

## Local Development Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in the public frontend Firebase variables (safe for browser):
- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_RAZORPAY_KEY_ID` (optional until payment checkout is tested)

For serverless API routes (`/api/razorpay/*`), configure **server-only** variables in Vercel (or `vercel dev`):
- `FIREBASE_SERVICE_ACCOUNT_JSON` (stringified Firebase service account JSON)
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET`
- `RAZORPAY_PRO_PLAN_ID` (optional, once recurring subscriptions are enabled on your Razorpay account)

> **Note:** Without `.env.local` Firebase keys, the app runs in **Local Preview Mode** using browser `localStorage` for progress/bookmarks and disables server-verified payments and cloud authentication rather than simulating fake credentials.

### 3. Run Locally

```bash
npm run dev
```

For full-stack local testing including `/api/razorpay/*` serverless functions:

```bash
npx vercel dev
```

---

## Firebase Setup & Deployment

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create a **Cloud Firestore** database.
4. Deploy security rules and indexes using Firebase CLI:
   ```bash
   firebase deploy --only firestore:rules,firestore:indexes
   ```
5. (Optional) Populate Firestore collections (`modules`, `chapters`, `lessons`, `appSettings/global`) if serving dynamic curriculum edits from Firestore; otherwise Epeex automatically serves the built-in 15-chapter curriculum while syncing user auth, progress, bookmarks, and subscriptions in Firebase.

---

## Razorpay Webhook Setup

1. In the Razorpay Dashboard → **Settings → Webhooks**, add endpoint:
   `https://<your-vercel-domain>/api/razorpay/webhook`
2. Subscribe to events: `payment.captured`, `subscription.cancelled`, `subscription.halted`.
3. Copy the Webhook Secret into `RAZORPAY_WEBHOOK_SECRET` in Vercel.
4. **Recurring billing note:** Recurring auto-debit mandates require a live Razorpay Subscriptions-enabled merchant account and `RAZORPAY_PRO_PLAN_ID`. Until enabled, Epeex uses verified 30-day order payments and clearly marks recurring billing status in `appSettings/global`.

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project into [Vercel](https://vercel.com).
3. Add all environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy (`npm run build` is configured as the Vite production build, and `vercel.json` handles SPA routing while preserving `/api/*` serverless routes).

---

## Verification Commands

```bash
npm run lint    # TypeScript type-check (tsc --noEmit)
npm run build   # TypeScript + Vite production bundle
```
