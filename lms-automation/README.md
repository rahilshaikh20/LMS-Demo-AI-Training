# LMS Portal — Playwright UI Automation Framework

A scalable UI automation framework for the **AI Skills 4 You LMS Portal**, built with **Playwright + TypeScript** following the **Page Object Model (POM)** and SOLID principles.

## Features

- Page Object Model with a shared `BasePage` and reusable `HeaderComponent`
- Centralized, environment-driven configuration (QA / UAT / PROD) via dotenv
- Custom fixtures for dependency-injected page objects
- Positive **and** negative test coverage for every LMS module
- HTML, Allure, and JUnit reports
- Screenshots, video, and trace retained on failure
- Parallel execution + CI/CD ready (GitHub Actions workflow included)
- ESLint + Prettier for code quality

## Project Structure

```
lms-automation/
├── playwright.config.ts          # Central Playwright config (env-driven)
├── eslint.config.js / .prettierrc
├── tsconfig.json
└── src/
    ├── config/                   # qa.env, uat.env, prod.env, framework.config.ts
    ├── data/                     # testData.json
    ├── fixtures/                 # testFixtures.ts (POM dependency injection)
    ├── pages/                    # BasePage + one page object per module
    │   └── components/           # Reusable component objects (HeaderComponent)
    ├── utils/                    # ConfigManager, Logger, WaitUtils, CommonActions
    └── tests/                    # *.spec.ts (positive + negative scenarios)
```

## Prerequisites

1. **Node.js 18+**
2. The **LMS app must be running** at the configured `BASE_URL` (default `http://localhost:5176/`).

Start the app first (from the repo root):

```bash
cd ../lms-portal
npm install
npm run dev          # serves the SPA + MySQL contact API
```

## Setup

```bash
cd lms-automation
npm install
npm run install:browsers     # downloads Playwright browsers
```

Optionally copy `.env.example` to `.env` and set `TEST_ENV` (qa | uat | prod).

## Environment Configuration

Values are loaded from `src/config/<env>.env` based on `TEST_ENV` (defaults to `qa`):

```
BASE_URL=http://localhost:5176/
BROWSER=chromium
HEADLESS=false
TIMEOUT=60000
RETRY_COUNT=2
```

Real environment variables (CI/CLI) always take precedence over the `.env` file.

## NPM Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run the full suite (all projects) |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:chromium` | Run only on Chromium |
| `npm run test:smoke` | Run `@smoke` tests |
| `npm run test:positive` | Run `@positive` tests |
| `npm run test:negative` | Run `@negative` tests |
| `npm run test:qa` / `:uat` / `:prod` | Run against a specific environment |
| `npm run test:ui` | Open the Playwright UI runner |
| `npm run test:debug` | Step-debug with the inspector |
| `npm run report:html` | Open the HTML report |
| `npm run allure:generate` | Generate the Allure report |
| `npm run allure:open` | Open the generated Allure report |
| `npm run allure:serve` | Generate + serve Allure in one step |
| `npm run lint` / `lint:fix` | Lint TypeScript |
| `npm run format` | Format with Prettier |

## Test Coverage

| Module | Spec | Positive | Negative |
|--------|------|----------|----------|
| Home & Navigation | `home.spec.ts` | Load, nav to Courses/Contact, logged-out CTA | Unknown route |
| Sign In | `signin.spec.ts` | Student/Faculty/Admin login + redirect | Wrong password, unknown user, empty fields |
| Registration | `registration.spec.ts` | New student registers | Password mismatch, weak password, duplicate, empty |
| Contact Us | `contact.spec.ts` | Valid inquiry saved, map embedded | Invalid email, invalid phone, empty |
| Activity | `activity.spec.ts` | Prompt shown, valid ID lookup | Non-existent ID, empty ID |
| External Data | `externalData.spec.ts` | Table loads, search filters | No-match search |
| Courses | `courses.spec.ts` | Catalog renders, filter, enroll nav | DevOps filter resilience |
| Subscription | `subscription.spec.ts` | Plan + valid payment approved | Invalid card, empty form |
| FAQ | `faq.spec.ts` | Questions render, expand answer | — |
| Dashboards / RBAC | `dashboard.spec.ts` | Admin console, logout | Unauth redirect, role redirect |

Tests are tagged `@smoke`, `@positive`, and `@negative` for selective runs.

## Reports

- **HTML:** `reports/html-report` → `npm run report:html`
- **Allure:** `reports/allure-results` → `npm run allure:serve`
- **JUnit:** `reports/junit/results.xml` (for CI integration)
- On failure: screenshots, video, and trace are saved under `reports/test-artifacts`.

## CI/CD

A ready-to-use GitHub Actions workflow lives at `.github/workflows/playwright.yml`. It installs
dependencies, starts the LMS app, runs the suite, and uploads the HTML and Allure reports as artifacts.
