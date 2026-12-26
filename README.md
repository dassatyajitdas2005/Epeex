<div align="center">

# EPEEX

---

### Entrepreneurship Education & Practical Business Execution Platform

[![React 19](https://img.shields.io/badge/REACT_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite 6](https://img.shields.io/badge/VITE_6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/TAILWIND_CSS_V4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/FIREBASE-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Vercel](https://img.shields.io/badge/VERCEL-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

<br />

**Learn. Plan. Execute. Grow.**

*A structured 24-module entrepreneurship curriculum, Business Blueprint, weekly learning analytics, UPI Pro membership workflow, and founder-focused experience built primarily for Indian learners, students, working professionals, and aspiring entrepreneurs.*

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [24-Module Curriculum](#24-module-curriculum)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Authentication & Access Control](#authentication--access-control)
- [EPEEX Pro & Payment Flow](#epeex-pro--payment-flow)
- [Local Development Setup](#local-development-setup)
- [Environment Variables](#environment-variables)
- [Deployment (Vercel)](#deployment-vercel)
- [Security Practices](#security-practices)
- [Support & Legal](#support--legal)

---

## Overview

**EPEEX** is an online entrepreneurship education platform designed to take learners from foundational entrepreneurial thinking to practical business execution. Instead of passive definitions, each module focuses on real-world frameworks, Indian business structures and compliance, case studies, and execution playbooks.

| Highlight | Details |
| :--- | :--- |
| **Curriculum** | 24 structured modules organized across a 12-week (3-month) learning journey |
| **Free Tier** | Course Overview + Modules `01–02` unlocked after sign-in |
| **EPEEX Pro** | All 24 modules, Business Blueprint, case studies, & Pro Dark Theme (`₹89 / 4 months`) |
| **Backend** | Firebase Authentication (Email/Password + Google) & Cloud Firestore |
| **Deployment** | Static SPA + Serverless API routes hosted on Vercel |

---

## Key Features

### 1. Structured Learning Dashboard (`/home`)
- **Personalized Founder Greeting:** Live digital clock, date display, and daily curated founder quote.
- **Phase Progress Cards:** Visual completion percentages across Month 1 (`Weeks 1–4`), Month 2 (`Weeks 5–8`), and Month 3 (`Weeks 9–12`).
- **Circular Overall Progress Ring:** Real-time module completion tracker (`X / 24 Modules`).
- **Weekly Learning Time Graph (`Mon–Sun`):** Smooth interactive SVG spline chart tracking active weekly study time (`"Your time is your future"`) with `Mon–Sun` breakdown and compact hour/minute totals.

### 2. Interactive 24-Module Curriculum, Dictionary & Blueprint (`/learn`)
- **Course Overview (`/learn/overview`):** Founder message, roadmap breakdown, learning approach, and resource guide.
- **EPEEX Business Dictionary (`/learn/dictionary`):** Pro-gated 100-term reference library (`001–100`) across 5 business sections with search and completion tracking.
- **Epeex Blue Print (`/learn/blueprint`):** Pro-gated *Complete Consumer Brand Blueprint* in an executive printable edition (`EPEEX` watermark, Download & Save PDF).
- **Lesson Reader (`/learn/:moduleId`):** Rich structured lessons featuring founder callouts, key takeaways, comparison tables, real-world case studies, and bookmarking.
- **Cross-Device Sync:** Lesson progress and bookmarks persist in Cloud Firestore across sessions and devices.

### 3. Business Ideas (`/bi`)
- Dedicated **BI (Business Ideas)** section previewing upcoming curated execution blueprints.

### 4. EPEEX Pro, Auto-₹89 UPI QR & Invoices (`/pro`)
- **Smart Pro Membership Card:** Celebratory curved gradient header with confetti burst, founder illustration, and plan validity date when Pro is active.
- **Auto-₹89 Merchant UPI QR & Deep Links:** Client-generated `₹89.00` Merchant UPI QR with **Download QR** and one-tap deep links for **GPay**, **PhonePe**, **Paytm**, or any UPI app.
- **Live Payment Process Tracker:** 4-step vertical timeline (`Payment Initiated` → `UTR Submitted` → `Pending Verification / Confirmed` → `Pro Access Activated`) with timestamps.
- **Official Paper Invoices:** Clean white-paper receipt modal with itemized table, `PAID · VERIFIED` stamp, and downloadable HTML receipt.
- **Admin Payment Panel & Instant Alerts:** Pending/Approved tabular dashboard with 1-click approval, instant admin email/WhatsApp alert (`/api/notify-admin-payment`), and automated user confirmation email (`/api/send-pro-confirmation`).
- **98% Discount Promo Ticket:** Zomato/JioMart-style voucher modal (`₹89` vs `₹4,999+`) shown after sign-in strictly to free-tier users.

### 5. Ultra-Premium Pro Dark Mode
- Unlocked exclusively for **EPEEX Pro** members from the Profile section.
- Deep obsidian canvas (`#070B14`) with subtle ambient radial glow, frosted glass headers (`backdrop-filter: blur`), elevated card borders, and refined high-contrast lesson callouts.

### 6. Profile, Support & Legal (`/profile`, `/terms`, `/privacy`)
- **Profile Management:** Edit display name, view learning stats & bookmarked lessons, toggle Pro Dark Mode, and confirm logout.
- **WhatsApp Referral:** One-tap **Invite a friend** card sharing EPEEX directly via WhatsApp.
- **Support Form:** Integrated Web3Forms support modal + direct email (`epeexofficial@gmail.com`).
- **Dedicated Legal Pages:** Publicly accessible **Terms & Conditions** and **Privacy Policy** with explicit consent recording at registration and checkout.

---

## 24-Module Curriculum

| Phase | Modules | Core Focus |
| :--- | :---: | :--- |
| **Month 1 · Weeks 1–4** | `01 – 08` | Entrepreneurial Mindset, Business Fundamentals, Opportunity Discovery, Creative Innovation, Market Intelligence, Customer Discovery, Business Models, Lean Business Design |
| **Month 2 · Weeks 5–8** | `09 – 16` | Product Development, Competitive Strategy, Strategic Management, Marketing & Branding, Sales & Acquisition, Financial Literacy & Accounting, Financial Management, Operations Management |
| **Month 3 · Weeks 9–12** | `17 – 24` | Business Law & Compliance, Leadership & People, Business Communication, Digital Transformation, Business Analytics, Risk & Resilience, Business Expansion, Governance & Sustainability |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React `19.0` + TypeScript `5.7` |
| **Build Tool** | Vite `6.2` |
| **Styling** | Tailwind CSS `v4` (`@tailwindcss/vite`) |
| **Routing** | React Router `v7` |
| **Icons** | Lucide React |
| **Auth & Database** | Firebase Authentication & Cloud Firestore (`firebase` `11.4`) |
| **Serverless API** | Vercel Node Functions (`@vercel/node`, `firebase-admin`, `nodemailer`) |
| **Support Forms** | Web3Forms |

---

## Project Structure

```text
Epeex/
├── api/
│   ├── _lib/
│   │   ├── firebaseAdmin.ts       # Firebase Admin helper
│   │   └── security.ts            # Origin guard, rate limiter, token & input validation
│   ├── notify-admin-payment.ts    # Instant admin email & optional WhatsApp payment alert
│   └── send-pro-confirmation.ts   # Serverless email confirmation endpoint (Admin-verified)
├── public/                        # Static assets, logos, QR image, icons
├── src/
│   ├── components/
│   │   ├── home/                  # WeeklyStudyGraph (Mon-Sun spline chart)
│   │   ├── layout/                # AppShell, TopHeader, DesktopSidebar, BottomNavigation
│   │   ├── lesson/                # LessonReader, Module cards
│   │   ├── pro/                   # SubscriptionCard, PromoOfferModal
│   │   ├── profile/               # ProfileCard
│   │   ├── support/               # SupportFormModal
│   │   └── ui/                    # Reusable UI primitives, splash loader, skeletons
│   ├── contexts/
│   │   ├── AuthContext.tsx        # Firebase Auth + Firestore profile & subscription state
│   │   ├── CurriculumContext.tsx  # Modules, lessons, progress & bookmarks state
│   │   └── ThemeContext.tsx       # Pro-gated Light / Dark theme state
│   ├── data/                      # Curriculum content & daily founder quotes
│   ├── lib/
│   │   ├── firebase.ts            # Firebase SDK initialization (reads VITE_FIREBASE_*)
│   │   ├── studyTime.ts           # Weekly active learning time tracking
│   │   └── utils.ts               # Formatting & helper utilities
│   ├── pages/                     # Route views (Landing, Auth, Home, Learn, BI, Pro, Profile, Terms, Privacy)
│   ├── services/                  # Firestore read/write helpers
│   ├── types/                     # TypeScript interfaces
│   ├── index.css                  # Tailwind v4 theme tokens & Pro Dark Mode styles
│   └── main.tsx                   # Application entry point
├── .env.example                   # Environment variable template (no secrets)
├── firestore.rules                # Cloud Firestore security rules
├── package.json
└── vercel.json                    # SPA rewrites & Vercel configuration
```

---

## Authentication & Access Control

1. **Public Routes:** Landing (`/`), Auth (`/auth`), Terms (`/terms`), and Privacy Policy (`/privacy`).
2. **Free Authenticated Tier:** Access to Course Overview, Modules `01–02`, weekly learning graph, and bookmarks.
3. **Pro Tier:** Unlocks Modules `03–24`, Business Blueprint, and **Pro Dark Mode**.
4. **Admin Role:** Authorized admin account can review pending UPI UTR requests and approve/reject 4-month Pro subscriptions directly inside `/pro`.

---

## EPEEX Pro & Payment Flow

```text
User selects Pro Plan (₹89 / 4 months)
   └──► Accepts Terms & Privacy Policy
         └──► Scans UPI QR or opens GPay / PhonePe / Paytm
               └──► Submits UTR / Transaction Reference ID
                     └──► Admin verifies payment & clicks Approve
                           ├──► Firestore `subscriptions/{uid}` activated (4 months)
                           └──► `/api/send-pro-confirmation` sends email receipt
```

---

## Local Development Setup

### Prerequisites
- **Node.js** `18+` (LTS recommended)
- **npm** `9+`
- A **Firebase** project with **Authentication** (Email/Password & Google enabled) and **Cloud Firestore**

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/dassatyajitdas2005/Epeex.git
cd Epeex

# 2. Install dependencies
npm install

# 3. Create your local environment file from the template
cp .env.example .env.local
```

Fill in `.env.local` with your own Firebase and Web3Forms values, then start the development server:

```bash
# Start Vite dev server
npm run dev

# Type-check & build for production
npm run lint
npm run build
```

---

## Environment Variables

> **Note:** Never commit `.env`, `.env.local`, or any API keys/passwords to Git. Use `.env.example` as your template.

### Public Frontend Variables (`VITE_*`)

| Variable | Description |
| :--- | :--- |
| `VITE_FIREBASE_API_KEY` | Firebase Web App API Key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain (`<project>.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase Messaging Sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase Web App ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | Firebase Analytics Measurement ID (optional) |
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms Access Key for support contact form |

### Server-Only Secrets (Vercel Environment Variables — Never prefix with `VITE_`)

| Variable | Description |
| :--- | :--- |
| `GMAIL_USER` | Official sender email address for Pro confirmation receipts |
| `GMAIL_APP_PASSWORD` | 16-character Gmail App Password for SMTP delivery |
| `CALLMEBOT_API_KEY` | Optional CallMeBot API key for background WhatsApp payment alerts |
| `FIREBASE_SERVICE_ACCOUNT_KEY` | Optional Firebase Admin JSON (if verifying tokens with Admin SDK) |

---

## Deployment (Vercel)

1. Push your code to GitHub.
2. Import the repository in **Vercel**.
3. Add all `VITE_*` variables and server-only secrets (`GMAIL_USER`, `GMAIL_APP_PASSWORD`) in **Project Settings → Environment Variables**.
4. Deploy — `vercel.json` handles SPA client-side routing and `/api/*` serverless endpoints automatically.

---

## Security Practices

- **No Hardcoded Secrets:** All Firebase client configs, SMTP credentials, and API keys are loaded strictly via environment variables.
- **Backend API Security Middleware:** `api/_lib/security.ts` enforces strict origin checks, sliding-window rate limiting (`429`), Firebase ID token verification, `emailVerified` admin checks, and strict UTR/email input sanitization.
- **Firestore Security Rules:** `firestore.rules` enforces per-user ownership, prevents role/payment tampering, restricts admin mutations to verified admin tokens, and applies a default-deny catch-all rule.
- **HTTP Security Headers:** `vercel.json` enforces HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Cross-Origin-Opener-Policy`.

---

## Support & Legal

- **Official Support & Grievance Email:** `epeexofficial@gmail.com`
- **Country of Operation:** India
- **Legal Documentation:** Available in-app at `/terms` and `/privacy`

<div align="center">

---

Built with focus for aspiring entrepreneurs · **EPEEX**

</div>
