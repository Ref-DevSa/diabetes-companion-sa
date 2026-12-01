# Diabetes Companion SA

A free, mobile-first web app that helps South African adults with Type 2 diabetes learn about diabetes, save glucose Readings (mmol/L) in a Diary and tick a daily care Checklist. Visitors and family members can read the Learning Centre, the Safety Guide and trusted South African Resources without an account. The app informs and records only: it gives no diagnosis, treatment or medication advice.

## Try it now

**Live app:** https://diabetes-companion-sa.vercel.app (built for phones; works on any screen)

**Video walkthrough (Loom), watch in this order:**

1. Part 1: https://www.loom.com/share/13b61334361b420eba6f4eb2ba1489de
2. Part 2 (continues from Part 1): https://www.loom.com/share/2243a9c205a745bbb577d6baa56a4ef6

| Who | How |
|-|-|
| Visitor (no account) | Open the link: Learn, Safety Guide ("Warning signs") and Help work without logging in |
| Demo User | **Email** `mawazaahao+demo@gmail.com` · **Password** `Demo-2026!` (demo-only account: a week of sample Readings with one "Low" and one "Very high", and today's Checklist) |
| Your own account | Tap "Create free account"; you get a real confirmation email |

Please don't delete the demo account (Profile → Delete account works and is permanent), so the next person can use it. If it is gone, create your own account instead.

**Health content on the live app is demo content.** No healthcare professional has reviewed it yet (launch gate L1), so the Learn, Safety and Help screens say "Demo version: this health information has not yet been checked by a healthcare professional." and show no review date. See [plan Section 18, question 42](IMPLEMENTATION_PLAN.md) and [supabase/demo/live_demo_content.sql](supabase/demo/live_demo_content.sql).

## What it does

| Feature | Who | What |
|-|-|-|
| Account and sign-in (F1) | Everyone | Sign up with email confirmation, log in, reset password, choose a language, delete the account and all data |
| Glucose Diary (F2) | Users | Save, edit and delete Readings in mmol/L; "Low" and "Very high" Flags with what to do |
| Daily Checklist (F3) | Users | Four standard care Items plus up to six of your own; resets at midnight SAST |
| Learning Centre (F4) | Everyone | Short Topics in plain words |
| Dashboard (F5) | Users | Last 7 Readings and today's Checklist progress |
| Safety Guide (F6) | Everyone | Emergency numbers first (works offline), then the signs of low, high and urgent blood sugar |
| Resources and Family Support (F7) | Everyone | Trusted South African organisations and tips for family members |

**Permissions:** every rule is enforced in the database with Row-Level Security, not only in the app. A User sees and changes only their own Readings, Checklist and account; a Visitor sees only published content; nobody can read who reviewed the content. 233 database tests check each rule with an allowed and a refused case.

## What is not finished (honest status)

* **Launch gates** ([docs/LAUNCH_GATES.md](docs/LAUNCH_GATES.md)): medical review of the content (L1), isiZulu and Setswana translation review (L2, so only English is switched on), legal review under POPIA (L4), facilitator sign-off on the Frankfurt data region (L9) and a few owner items. The release test T-REL-1 fails on purpose until each one is really done.
* **Inclusive access** (audio for people who read little, pictures, South African Sign Language video, a WhatsApp channel): planned in [PRD 13.5](docs/PRD.md); two first fixes are done (screen readers hear every message; text grows with the phone's text size).
* **Hosting:** Supabase Free plan, which pauses after 7 days without use and keeps no backups. If the live app cannot log in, the project needs "Resume" in the Supabase dashboard.

## Business and impact

Who it helps, how it is paid for without selling data or showing adverts, and the inclusion plan: [docs/BUSINESS.md](docs/BUSINESS.md).

## Plan, requirements and designs

* Requirements: [docs/PRD.md](docs/PRD.md) (v0.6)
* Build plan and progress: [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) (Section 13: the nine phases; Section 17: progress log; Section 18: every decision)
* Screen designs: [docs/designs/](docs/designs/), one folder per screen or pop-up with `code.html` and `screen.png` (design reference; the PRD wins where they differ, see plan Section 7.3)

**Stack:** React 19, TypeScript 5, Vite 7, React Router 7, Tailwind CSS 4, react-i18next, Supabase (PostgreSQL, Auth, Row-Level Security), hosted on Vercel and Supabase (Frankfurt) with email through Brevo. Tests: Vitest, React Testing Library, pgTAP, Playwright with axe-core.

**On Windows:** open the folder in VS Code with a capital drive letter (`C:\...`, not `c:\...`). With a lowercase letter Vitest loads twice and every test fails with `Cannot read properties of undefined (reading 'config')`.

## Set up (first time)

You need: Node.js 22 or 24 LTS with npm, Git, and Docker Desktop (running) for the local Supabase.

```bash
npm install
npx playwright install chromium
cp .env.example .env          # then fill in the values below
npm run db:start              # starts the local Supabase in Docker (first run downloads images)
npx supabase status           # shows the local API URL and keys
```

Put these in `.env` (never commit it; it is in `.gitignore`):

| Variable | Value |
|-|-|
| `VITE_SUPABASE_URL` | the local **API URL** from `npx supabase status` (normally `http://127.0.0.1:54321`) |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | the local **publishable** (anon) key |
| `SUPABASE_SERVICE_ROLE_KEY` | the local **secret** (service role) key, used only by the seed script and test helpers |
| `TEST_USER_PASSWORD` | the test-only password written in the PRD PDF, section 10.4 |
| `E2E_BASE_URL` | `http://localhost:5173` |

Then reset the database (migrations, seed data and test accounts) and start the app:

```bash
npm run db:reset
npm run dev                   # http://localhost:5173
```

To try it on a real phone on the same Wi-Fi: run `npm run dev -- --host`, use the computer's Wi-Fi IP address in `VITE_SUPABASE_URL`, and add that address to `additional_redirect_urls` in `supabase/config.toml`.

## Commands

| Purpose | Command |
|-|-|
| Install dependencies | `npm install` |
| Start / stop the local backend | `npm run db:start` / `npm run db:stop` |
| Reset the database (migrations + seed + test accounts) | `npm run db:reset` |
| Start the app | `npm run dev` |
| Unit tests | `npm run test:unit` |
| Component tests | `npm run test:component` |
| Database and permission tests (pgTAP) | `npm run test:db` |
| Integration tests (local Supabase) | `npm run test:int` |
| End-to-end tests (Playwright; starts the app itself) | `npm run test:e2e` |
| Lint / type check | `npm run lint` / `npm run typecheck` |
| Secret scan | `npm run scan:secrets` |
| Coverage for business rules (`src/lib/`) | `npm run test:coverage` |
| **Full check** (run before every "done") | `npm run check` |
| Regenerate database types | `npm run types` |
| Production build | `npm run build` |

`npm run check` runs lint, type check, secret scan, unit, component, database, integration and end-to-end tests in that order and stops at the first failure. Docker must be running and the database reset first.

Run one test by its ID, for example `npx vitest run -t "T-C-4"` or `npx playwright test -g "T-SETUP-8"`.

## Test accounts (local only)

Created by `npm run db:reset` (script `scripts/seed-users.mjs`, which refuses to run against anything but localhost). All use the test-only password in your `.env`.

| Email | Language | Notes |
|-|-|-|
| thabo.test@example.co.za | Setswana | Has the five sample Readings and the Checklist state from PRD 8.4 |
| nomsa.test@example.co.za | isiZulu | No Readings (empty states, permission tests) |
| sipho.test@example.co.za | English | No Readings (sign-up and reset tests) |

The accounts and their data are added in Phase 2. Emails sent by the local Supabase (confirmation, password reset) are caught by the local email catcher; its address is shown by `npx supabase status`.

## Security rules in short

* Never put a secret key or password in code, tests, logs or Git. `npm run scan:secrets` checks this.
* The app uses only the public (publishable) key; every permission is enforced in the database with Row-Level Security.
* `BREVO_SMTP_KEY` is typed only into the Supabase dashboard, never into this repository.

## Project documents

* [docs/PRIVACY_AND_ADMIN.md](docs/PRIVACY_AND_ADMIN.md): admin access, deletion, retention and backups
* [docs/ADMIN_ACCESS_LOG.md](docs/ADMIN_ACCESS_LOG.md): one row each time the admin opens personal data
* [docs/CONTENT_REVIEW_LOG.md](docs/CONTENT_REVIEW_LOG.md): health content and translation reviews
* [docs/LAUNCH_GATES.md](docs/LAUNCH_GATES.md): what must be done before release
