# QA Automation Framework — Handover Document

> **Audience**: Incoming QA automation team taking ownership of a multi-tenant, multi-environment
> Playwright test framework.
>
> **Scope**: Architecture, operational decisions, known risks, and an actionable backlog.
> No proprietary code, credentials, or tenant-specific URLs are included. Environment names
> used throughout: `production`, `preprod`, `lab`, `staging`.

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [System Map](#2-system-map)
3. [Architectural Challenges](#3-architectural-challenges)
4. [External Integrations & Anti-Bot Protection](#4-external-integrations--anti-bot-protection)
5. [CI/CD & Debugging](#5-cicd--debugging)
6. [Risks & Technical Debt](#6-risks--technical-debt)
7. [From Template to Production: Framework Evolution](#7-from-template-to-production-framework-evolution)
8. [Proposed Backlog](#8-proposed-backlog)

---

## 1. Executive Summary

- **Multi-tenant, multi-environment**: The framework serves multiple tenants across `production`, `preprod`, `lab`, and `staging`. Each tenant has its own platform configuration, fixtures, and test suite sharing a common core.
- **Strict 4-layer architecture**: Tests → Assertions → Page Objects → WebActions → Playwright API. Every layer has a single responsibility enforced by ADRs; violations break the contract and are caught at review time.
- **WebActions is the only Playwright surface**: All browser interactions flow through a single wrapper class. This centralizes retry logic, Allure step emission, sensitive-data masking, and overlay handling.
- **Allure 2 reporting is mandatory**: Every test must carry `epic / feature / story` labels. The report preserves history across runs. Deviation silently discards execution trends.
- **Anti-bot protection is the primary operational risk**: Access to non-production environments requires a multi-layer bypass strategy (headers + credentials + browser flags + user-agent). A single missing layer causes silent 403s or challenge loops.
- **Consent management is solved at context level**: Cookie consent is pre-seeded before any navigation using stored state files and in-memory seeds as fallback. This eliminated ~81 minutes of per-run overhead across the full suite.
- **Parallel test isolation is explicit**: Shared resources (e.g., a premium-format showtime used by only one booking at a time) are serialised with a file-system mutex. Without it, parallel workers produce race conditions in seat-selection flows.
- **Authenticated checkout is a known blocker**: Behavioral reCAPTCHA v3 on the checkout login page prevents fully automated authenticated flows. The current mitigation is short-lived session storage; the root cause is out of scope for automation tooling.
- **CI runs on cloud browsers**: The pipeline targets an Azure Playwright Service workspace. Local runs use standard Playwright installations. Credentials for both the cloud service and environment access controls must be provisioned before any CI job can pass.
- **The team received a fork-ready template**: The Playwright Agentic Framework (delivered as a starting package) defines the base architecture, scaffold tooling, and AI-assisted development layer. The production repo is the evolution of that template applied to real tenants.

---

## 2. System Map

### 2.1 Framework Layer Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│  TEST LAYER  (*.spec.ts)                                            │
│  Imports `test` from fixtures/. Declares Allure labels.             │
│  Parametrised with getEntitiesForEnvironment() for multi-tenant.    │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ injects via fixtures
┌──────────────────────────▼──────────────────────────────────────────┐
│  ASSERTIONS LAYER  (*.assertions.ts)                                │
│  Receives Page directly (only exception). Wraps expect() calls      │
│  in allure.step(). Methods named expectWhat{Condition}().           │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ calls
┌──────────────────────────▼──────────────────────────────────────────┐
│  PAGE OBJECT LAYER  (*.page.ts + *.selectors.ts)                    │
│  Receives WebActions. NEVER accesses page directly.                 │
│  All selectors live in *.selectors.ts (never inline).               │
│  Each method wrapped in allure.step() with [NAV/ACT/WAIT/DATA].     │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ delegates to
┌──────────────────────────▼──────────────────────────────────────────┐
│  WEBACTIONS LAYER  (core/webactions/webActions.ts)                  │
│  SOLE consumer of the Playwright API. ~30–50 methods.               │
│  Handles: retry, overlay detection, sensitive-value masking,        │
│  Allure step emission, tab sync, PDF interaction.                   │
└──────────────────────────┬──────────────────────────────────────────┘
                           │ calls
┌──────────────────────────▼──────────────────────────────────────────┐
│  PLAYWRIGHT API  (@playwright/test)                                 │
└─────────────────────────────────────────────────────────────────────┘
```

### 2.2 CI/CD Pipeline Flow

```
Git push / PR
      │
      ▼
Azure Pipelines trigger
      │
      ├──► Job: Tenant-A · production   ──► Cloud browsers (Playwright Service)
      ├──► Job: Tenant-B · production   ──► Cloud browsers
      ├──► Job: Tenant-A · preprod      ──► (conditional: runPreprod=true)
      ├──► Job: Tenant-B · preprod      ──► (conditional: runPreprod=true)
      ├──► Job: Tenant-A · lab          ──► (conditional: runLab=true)
      ├──► Job: Tenant-B · lab          ──► (conditional: runLab=true)
      └──► Job: Diagnostic              ──► (cloud browsers only)
             │
             ├── npm ci
             ├── report:clean:results
             ├── npx playwright test --config=service.config.ts
             └── report:ci  ──► Allure report (preserves history)
                    │
                    └── Publish 3 artefacts per job:
                        · allure-results-{tenant}-{env}
                        · allure-report-{tenant}-{env}
                        · playwright-artifacts-{tenant}-{env}
```

### 2.3 Browser Context Creation Chain

```
browser.newContext()
      │
      ├─ 1. Anti-detection launch flags
      │      (hides automation flag in navigator object)
      │
      ├─ 2. Realistic user-agent + HTTP headers
      │      (matches a real desktop browser fingerprint)
      │
      ├─ 3. Environment access credentials (preprod / lab only)
      │      (CF-Access-Client-Id / CF-Access-Client-Secret headers)
      │
      ├─ 4. Clearance cookie injection (if available from setup)
      │      (bypasses JS challenge for environments that require it)
      │
      ├─ 5. Consent seed injection (OneTrust cookies, pre-navigation)
      │      (eliminates cookie banner interaction on every test)
      │
      └─ 6. Storage state restore (if authenticated session file exists)
             (skips login flow; token validity is ~30 min)
                    │
                    ▼
             Page Object receives page
             Test receives fixture-injected POM
```

---

## 3. Architectural Challenges

| #   | Challenge                                               | Symptom                                                                                                            | Root Causes                                                                                                                         | Options Considered                                                                                                                                                | Recommended Approach                                                                                                                                                                                                      | Key Risk                                                                                                                                                    | How to Validate                                                                                           |
| --- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| 1   | **Anti-bot protection on non-prod environments**        | Tests hang on "checking your browser" page, 403 errors, challenge loops                                            | Cloud security layer requires real-browser fingerprint; automated agents are detected                                               | (A) Manual bypass per run, (B) Headed mode only, (C) Multi-layer programmatic bypass, (D) Proxy rotation, (E) Local tunnel                                        | **C** — 4-layer bypass (access credentials + clearance cookie + automation flag hidden + realistic UA). Rotate secrets via pipeline variables, not hardcoded.                                                             | Missing a single bypass layer causes silent failures; JS challenge still requires headed/manual intervention                                                | Run dedicated diagnostic job after each credential rotation; `validate:state` script checks cookie expiry |
| 2   | **Behavioral reCAPTCHA v3 on checkout login**           | Automated login blocked at the checkout entry page; no visible challenge to solve                                  | reCAPTCHA v3 uses behavioral signals (timing, mouse movement, session history); headless browsers score near zero                   | (A) Real user session via storage state, (B) Third-party solver, (C) Mock the auth endpoint, (D) Accept as out of scope                                           | **D** for automation; **A** as mitigation. Run the auth setup project immediately before checkout tests to maximise token freshness                                                                                       | Session token expires in ~30 min; pipeline ordering must guarantee freshness; authenticated checkout coverage remains incomplete                            | Measure authenticated test pass rate; document as explicit gap in coverage report                         |
| 3   | **Session token staleness**                             | Authenticated tests fail intermittently; login page appears mid-flow                                               | Short-lived JWTs issued by the backend session service; storage state captured hours before test execution                          | (A) Re-login before each test, (B) Extend token TTL (backend change), (C) Schedule setup project immediately before test run                                      | **C** — make the auth setup step a direct pipeline dependency of the checkout test job; minimize the gap between state capture and test execution                                                                         | Pipeline scheduling drift; parallel jobs may start before setup completes                                                                                   | Assert token age at test start; fail fast if storage state is older than threshold                        |
| 4   | **Parallel worker race conditions on shared resources** | Two workers book the same premium-format seat simultaneously; assertions fail or tests interfere                   | Multiple workers share a single live showtime for specialised formats (D-BOX, large-format) that has limited capacity               | (A) Single worker for all booking tests, (B) Dedicated showtime per worker (backend fixture), (C) File-system mutex per shared resource                           | **C** — atomic `mkdir` as a cross-process lock; the first worker to acquire it proceeds, others queue. Stale lock detection after 120 s.                                                                                  | Lock file not released on test crash; stale locks block subsequent runs                                                                                     | Monitor lock acquisition logs; add lock cleanup to `pretest` hook                                         |
| 5   | **Cookie consent overhead and flakiness**               | Tests time out waiting for consent banner; banner appears in some locales/A-B variants but not others              | Consent management platform (OneTrust) A/B tests its own UI; timing varies; banner blocks first interaction                         | (A) Click banner in every `beforeEach`, (B) Block CMP script via route intercept, (C) Pre-inject consent cookies before navigation                                | **C** (hybrid) — primary: restore from storage state (captured once per environment); fallback: in-memory cookie seeds injected before `goto()`. Idempotent click available but unused by default                         | CMP version updates invalidate seeds; storage state may need manual regeneration when consent categories change                                             | Measure suite runtime before/after; check banner-related flakiness in Allure categories                   |
| 6   | **Dynamic showtime availability**                       | Tests fail because the target showtime no longer exists in the live schedule                                       | Production schedules change daily; hardcoded showtime IDs become stale within hours                                                 | (A) Hardcode IDs per environment (fragile), (B) Mock the schedule endpoint, (C) Discover live showtimes before the test run                                       | **C** — a dedicated setup project crawls the site and writes a showtime pool file; tests read from this file. Pool entries are allocated per worker to avoid duplication.                                                 | Setup project may find zero valid showtimes (e.g., site maintenance); tests fail with a clear "no showtime available" message rather than a cryptic timeout | Run pool validation after every discovery; alert if pool size drops below minimum threshold               |
| 7   | **Multi-tenant configuration drift**                    | Tests written for tenant A silently pass/fail incorrectly on tenant B; URL paths differ; feature flags diverge     | Tenant-specific configuration scattered across multiple files; no single source of truth per tenant                                 | (A) Duplicate test suites per tenant, (B) Environment variables for each difference, (C) Centralised config module per tenant that tests query at runtime         | **C** — each tenant exports a typed config object (`baseUrl`, `locale`, `timeouts`, `features`). Tests parametrise against `getTenantConfig(env)`. Selectors that differ across tenants are flagged in the selector file. | Feature flags that are `true` in production and `false` in lab; tests must guard against this explicitly                                                    | Run `typecheck` as a mandatory pre-commit hook; mismatched types surface tenant drift early               |
| 8   | **Storage state expiry in CI**                          | Pipeline fails with CF-related errors after credentials or cookies expire; root cause not obvious from test output | Cloudflare clearance cookies and session tokens have TTLs; generated storage-state files are committed or cached                    | (A) Regenerate on every run (slow), (B) Validate before run and fail fast with clear error, (C) Automate rotation via a scheduled pipeline                        | **B + C** — a validation script checks cookie expiry before any test job starts; pipeline exits with a descriptive error if any state is expired. Rotation is a scheduled job, not a manual step.                         | Rotation job itself requires credentials; if those expire, the rotation fails silently                                                                      | `validate:state:all` script returns non-zero on expiry; pipe its exit code to a pipeline gate             |
| 9   | **CI secret management at scale**                       | 403 errors appear after tenant or environment expansion; operators cannot tell which credential is missing         | Flat naming convention for secrets does not scale to multiple tenants × multiple environments; wrong secret injected into wrong job | (A) One secret per environment (shared across tenants), (B) Per-environment + per-tenant naming with fallback hierarchy, (C) Vault-based dynamic secret retrieval | **B** — naming convention: `CF_ACCESS_CLIENT_ID_<ENV>_<TENANT>` with fallback to `CF_ACCESS_CLIENT_ID_<ENV>` and then `CF_ACCESS_CLIENT_ID`. Resolver validates early and emits a specific error message.                 | Fallback chain hides misconfiguration; wrong tenant credentials silently succeed against the wrong environment                                              | Add a pre-run credential audit step that logs which variable was resolved for each job                    |

---

## 4. External Integrations & Anti-Bot Protection

### 4.1 Cloudflare Access (Non-Production Environments)

Non-production environments are protected by a cloud access layer that blocks automated browser traffic.
The framework implements a four-layer bypass applied at context creation time:

| Layer                           | Mechanism                                                                                                                           | Trade-off                                                                        |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Access credentials**          | Service token headers (`CF-Access-Client-Id` / `CF-Access-Client-Secret`) injected into every HTTP request from the browser context | Tokens have TTLs; must be stored as CI pipeline secrets and rotated when expired |
| **Clearance cookie**            | A session cookie (obtained during a headed setup run) injected before navigation                                                    | Cookie TTL is short (~30 min effective window); must be regenerated regularly    |
| **Automation flag suppression** | An init script runs before any page load and patches the `navigator.webdriver` property to `false`                                  | Does not defeat behavioural fingerprinting (mouse entropy, timing patterns)      |
| **User-agent suffix**           | A recognisable suffix is appended to the user-agent string; this suffix is allow-listed on the server side                          | Requires coordination with the environment owner to maintain the allow-list      |

**What this does NOT solve**:

- Cloudflare JS challenge pages still require a headed browser and human intervention in some environments.
- Behavioral reCAPTCHA v3 (used on the checkout login page) scores automated sessions near zero regardless of the above layers.

**Failure mode detection**: `WebActions.navigateTo()` checks the page title and URL for challenge indicators immediately after navigation. If a challenge is detected, the test throws immediately with a screenshot rather than timing out silently.

**When to use `--headed --workers=1`**: When challenge pages appear in lab or preprod that the programmatic bypass cannot resolve. This is a diagnostic mode, not a standard execution mode.

---

### 4.2 Cookie Consent Management

Every tenant site requires GDPR consent before functional UI elements are accessible. The framework handles this with a three-tier strategy applied before any test interaction:

1. **Primary — Storage state**: A consent-accepted browser state is captured once per `environment × locale` combination and stored as a JSON file. This file is loaded into the browser context at creation time, making the consent banner invisible to every subsequent test.
2. **Fallback — In-memory seeds**: If no storage state file is available (new environment, first run), a set of consent cookies is injected directly into the browser context before the first `goto()` call. Seeds are keyed by hostname.
3. **Last resort — Idempotent accept**: A dedicated Page Object method accepts the banner if it is visible. This method is not called by default; it is available for edge cases and diagnostics.

**Operational note**: When the consent management platform updates its cookie structure or category IDs, seeds and storage state must be regenerated. This is a manual step that should be part of the tenants's onboarding checklist and periodic maintenance schedule.

---

### 4.3 Authentication & Session Management

The framework distinguishes three authentication strategies per test:

| Strategy | Mechanism                                         | Use case                                              |
| -------- | ------------------------------------------------- | ----------------------------------------------------- |
| `guest`  | No login; checkout proceeds as a new guest        | Most checkout tests; avoids session complexity        |
| `login`  | Restores from an authenticated storage state file | Membership, loyalty, and subscription-sensitive flows |
| `skip`   | Assumes the context is already authenticated      | Tests chained after an explicit login step            |

Storage state files are named by tenant, environment, and membership tier (e.g., `authenticated.<env>.<tenant>.<tier>.json`). They are generated by a dedicated setup project and must be committed or cached in CI.

**Known limitation**: The reCAPTCHA v3 challenge on the checkout login page prevents generating authenticated storage state through the checkout entry point. The workaround is to authenticate via the home page modal (which does not trigger the challenge) and capture state there. Token validity is approximately 30 minutes.

---

### 4.4 Parallel Isolation: Semaphore & Showtime Pool

Two mechanisms prevent parallel workers from interfering with each other:

**File-system semaphore** (for uniquely-shared resources):

- Uses atomic directory creation (`mkdir`) as a cross-process lock — POSIX guarantees only one process succeeds.
- Applied to premium-format showtimes where only one automated session can run at a time without exhausting available seats.
- Stale lock detection: any lock older than 120 seconds is forcibly released.
- The lock is acquired via a special fixture; it is only active for tests that declare that fixture.

**Showtime pool allocation** (for booking-flow parallelism):

- A setup project discovers live showtimes before the test run and writes a pool file.
- Workers are assigned non-overlapping entries from the pool; no two workers target the same showtime.
- Pool entries include room type, time, available formats, and a film title for assertion purposes.
- If the pool is exhausted or empty, tests fail with a descriptive error rather than a race condition.

---

### 4.5 Rate Limiting & Proxy Considerations

- No proxy layer is currently in use; the framework runs directly from CI runners or developer machines.
- Rate limiting has not been observed on production or preprod environments in normal test volumes.
- If rate limiting is encountered in the future, the recommended approach is to reduce `workers` for the affected environment and add a random jitter between navigation calls inside WebActions.

---

## 5. CI/CD & Debugging

### 5.1 Pipeline Overview

| Concern                | Detail                                                                           |
| ---------------------- | -------------------------------------------------------------------------------- |
| **Platform**           | Azure Pipelines                                                                  |
| **Runner**             | Ubuntu (Node 22.x)                                                               |
| **Browser execution**  | Azure Playwright Service (cloud browser pool, West Europe region)                |
| **Config file**        | `playwright.service.config.ts` (extends base config; enables cloud connection)   |
| **Trigger**            | Commits and PRs on `main`, `develop`                                             |
| **Parallel jobs**      | Up to 8 simultaneously (2 tenants × 3 environments + Diagnostic)                 |
| **Conditional jobs**   | `runPreprod` and `runLab` default to `false`; must be explicitly enabled per run |
| **Default tag filter** | `@smoke` — runs a fast, focused subset; pass `grep=@regression` for full suite   |
| **Worker count**       | 10 per job by default (cloud service); configurable per pipeline trigger         |

### 5.2 Required Variables & Secrets

> Variable names are illustrative. Actual values must be provisioned in the CI secret store and never committed to source.

| Variable                                 | Scope         | Purpose                                                   |
| ---------------------------------------- | ------------- | --------------------------------------------------------- |
| `PLAYWRIGHT_SERVICE_URL`                 | All jobs      | WebSocket endpoint for cloud browser pool                 |
| `PLAYWRIGHT_SERVICE_ACCESS_TOKEN`        | All jobs      | Optional JWT; if absent, Microsoft Entra identity is used |
| `CF_ACCESS_CLIENT_ID_<ENV>_<TENANT>`     | preprod / lab | Environment access credential (Client ID)                 |
| `CF_ACCESS_CLIENT_SECRET_<ENV>_<TENANT>` | preprod / lab | Environment access credential (Client Secret)             |
| `TEST_ENV`                               | All jobs      | Resolved per job: `production`, `preprod`, `lab`          |
| `USER_AGENT_SUFFIX`                      | All jobs      | Allow-listed suffix appended to the browser UA string     |
| `TEST_<TIER>_EMAIL`                      | Auth jobs     | Email for a specific membership tier test account         |
| `TEST_<TIER>_PASSWORD`                   | Auth jobs     | Password for a specific membership tier test account      |

**Critical rule**: `TEST_ENV=x cmd1 && cmd2` only applies the variable to `cmd1`. Use `export TEST_ENV=x` before any multi-command chain.

### 5.3 Per-Job Execution Flow

```
1.  Checkout source code
2.  Install Node 22 + cache npm dependencies
3.  npm ci
4.  npm run report:clean:results          ← MANDATORY before any test run
5.  npm run validate:state                ← Fail fast if storage states are expired
6.  Set USE_PLAYWRIGHT_SERVICE=true
7.  Set PLAYWRIGHT_RUN_ID (build ID + job name)
8.  npx playwright test --config=playwright.service.config.ts
9.  npm run report:ci                     ← Preserves Allure history
10. Publish artefacts: allure-results, allure-report, playwright-artifacts
11. Exit with original test exit code     ← Pipeline fails if tests fail
```

### 5.4 Allure Reporting Workflow

```
report:clean:results    → wipes .allure/results/*   (prevents accumulation)
[test run]              → populates .allure/results/*.json
report:ci chain:
  clean:blanks          → removes screenshots under 15 KB (visual noise)
  executor              → writes executor.json (build metadata)
  copy-categories       → copies .allure/categories.json into results
  copy-history          → copies previous report/history into results
  generate              → allure CLI produces .allure/report/
```

**Never** pass `--reporter` on the CLI — it completely replaces the reporters declared in `playwright.config.ts`, silently discarding all Allure output.

**Never** delete `.allure/report/history/` — it contains the trend data that powers the Allure timeline.

### 5.5 TestPlan Filtering (Selective Re-runs)

```
npm run testplan:failed     → build testplan.json from previous failed/broken tests
npm run testplan:run        → re-run only those tests (ALLURE_TESTPLAN_PATH)
npm run testplan:smoke      → run only @smoke-tagged tests
```

This mechanism is used to re-run a targeted subset after a flaky batch rather than re-running the full suite.

### 5.6 Debugging Pipeline Failures

**Checklist** — work through this in order before escalating:

- [ ] Check the Allure report screenshot for the failing test **before** reading the error message. The screenshot reveals which page the browser was actually on (challenge page? wrong redirect? blank page?).
- [ ] Is the error `403` or a challenge page? → Storage state is likely expired. Run `validate:state:all` locally.
- [ ] Is the error `Target closed` or `Context crashed`? → Infrastructure issue on the cloud browser pool. Re-run the job.
- [ ] Does the error say `Element not found` with a timeout? → Check the screenshot first. The selector is rarely wrong; the browser is usually on the wrong page.
- [ ] Did the `report:clean:results` step run before the test? → If not, results from the previous run are mixed in.
- [ ] Are `CF_ACCESS_CLIENT_ID` variables set for the correct environment and tenant? → Check the variable resolution log at the start of the job.
- [ ] Is `TEST_ENV` set at the job level, not at the command level? → A bare `TEST_ENV=x npm test` does not propagate to sub-processes in some shell configurations.
- [ ] Are cloud browser workers set too high? → Reduce `workers` for environments with limited seat inventory or aggressive rate limiting.
- [ ] Is the Allure `categories.json` file committed? → If not, test failures will not be categorised and patterns will be invisible.
- [ ] Does the failure reproduce locally with `--headed --workers=1`? → If yes, it is a test logic issue. If no, it is an environment or parallelism issue.

---

## 6. Risks & Technical Debt

### Priority P0 — Active Blockers

| Risk                               | Impact                                                                      | Current Mitigation                                                                                  | Residual Exposure                                                                                                                                       |
| ---------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **reCAPTCHA v3 on checkout login** | Authenticated checkout flow cannot be automated end-to-end                  | Use storage state captured via home page modal; schedule auth setup immediately before checkout job | Token expires in ~30 min; any pipeline delay reintroduces the failure. Authenticated coverage gap is permanent until a non-reCAPTCHA path is available. |
| **Session token staleness**        | Authenticated tests fail when the token captured in setup has aged past TTL | Sequence auth setup as a direct predecessor of checkout test job                                    | CI queue congestion can violate the time constraint; no programmatic fallback                                                                           |

### Priority P1 — High-Friction Issues

| Risk                                                         | Impact                                                                                                                                    | Notes                                                                                                             |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Cloudflare JS challenge (headed only)**                    | Some lab/preprod scenarios require manual headed run to resolve the challenge; cannot be scripted                                         | Affects new environment onboarding and post-rotation recovery. Documented in `CLOUDFLARE_HANDLING.md`.            |
| **Showtime pool manual refresh**                             | In lab and preprod, available showtimes are sparse; the discovery setup project may return an empty pool                                  | Pool validation fails fast, but the fix is manual: run the setup project headed and confirm live showtimes exist. |
| **`noUncheckedIndexedAccess` disabled in TypeScript config** | ~99 latent type errors are masked; runtime index-out-of-bounds issues will surface as cryptic test failures rather than compile errors    | Enabling the flag is a medium effort cleanup task; deferred to avoid blocking other work.                         |
| **Storage state rotation is manual**                         | When the consent platform or access credentials rotate, state files must be regenerated manually by a team member with environment access | No automated rotation pipeline exists; relies on a human noticing expiry via `validate:state` alerts.             |

### Priority P2 — Technical Debt

| Debt item                                                          | Area                                                                                                                               | Notes                                                                                                                                        |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Inline auth pattern in utility scripts**                         | Non-test scripts outside the core framework build the HTTP Authorization header manually instead of using the shared client module | Low risk (utility-only), but creates inconsistency and makes secret rotation harder to audit.                                                |
| **Allure history not archived in CI artefacts**                    | If the pipeline agent is recycled between runs, historical trend data is lost unless explicitly preserved                          | The `copy-history` step mitigates this within a single pipeline run; cross-run persistence requires a committed or cached history directory. |
| **`getElementCount()` used on async-loaded content in some tests** | `getElementCount()` has no internal wait; it returns 0 if called before the DOM is populated                                       | Must be preceded by `waitForVisible()`. Existing usages should be audited.                                                                   |
| **Hardcoded expected values in some data files**                   | Some test data files contain expected strings that should be derived from the environment config                                   | Low impact on stable UI; brittle during content localisation or copy changes.                                                                |

---

## 7. From Template to Production: Framework Evolution

### 7.1 What the Team Received: Playwright Agentic Framework

The Playwright Agentic Framework is a fork-ready template that establishes the architectural contract and tooling baseline for any new project. Out of the box it provides:

| Capability               | What it gives you                                                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **4-layer architecture** | Strict separation: Tests → Assertions → POMs → WebActions → Playwright. ADR-0009 documents the rationale and consequences.                                                                                         |
| **WebActions wrapper**   | ~30 methods covering navigation, interaction, waiting, and data extraction. Each method emits an Allure step automatically.                                                                                        |
| **Fixture DI container** | A typed `test.extend()` that injects Page Objects. Import `test` from `fixtures/`; never from `@playwright/test`.                                                                                                  |
| **Scaffold CLI**         | `npm run scaffold -- --component X --platform Y` generates all 5 files for a new component (selectors, POM, spec, assertions, data) with correct templates.                                                        |
| **Allure 2 reporting**   | History-preserving report workflow; categories template; step taxonomy (`[NAV] / [ACT] / [WAIT] / [ASSERT] / [DATA]`).                                                                                             |
| **Tag registry**         | Centralised TypeScript enum for all test tags. Tags are type-checked; no string drift.                                                                                                                             |
| **AI development layer** | GitHub Copilot instructions (auto-loaded per file type), specialised agents (test-architect, test-debugger, page-object-refactorer, etc.), and reusable skills (scaffold, debug Cloudflare, trace analysis, etc.). |
| **Context factory**      | A `createContext()` function that is the single entry point for browser context creation. Override this — do not call `browser.newContext()` directly.                                                             |

### 7.2 What the Production Repo Adds

The production implementation extends the template with production-grade capabilities required for real tenants. Think of this as a **reference of what to build** when graduating from the template to a live project:

| Capability             | Template                                 | Production                                                                                              |
| ---------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **Platforms**          | 1 (example)                              | 3 (multi-tenant: 2 web tenants + 1 mobile checkout backend)                                             |
| **Components**         | 1 (homepage)                             | 30+ (navbar, cinemas, seat picker, ticket picker, bar, checkout, payment, auth, loyalty, promotions, …) |
| **Environments**       | 3 (production, staging, development)     | 4 per tenant (production, preprod, lab, staging)                                                        |
| **Context factory**    | Simple (viewport, locale, storage state) | CF bypass (4 layers) + consent seed injection + CORS handling + UA suffix                               |
| **Anti-bot layer**     | None                                     | `core/cloudflare/` — credential resolver with per-env/per-tenant naming hierarchy                       |
| **Consent layer**      | None                                     | `core/consent/` — OneTrust seeds keyed by hostname; hybrid with storage state                           |
| **Parallel mutex**     | None                                     | `core/semaphore/` — file-system lock for shared premium-format showtimes                                |
| **Showtime discovery** | None                                     | `core/services/showtimeDiscovery.ts` — live schedule crawl before test run                              |
| **Test accounts**      | None                                     | `config/testAccounts.ts` — typed account registry per membership tier and validity state                |
| **Allure categories**  | Basic (empty template)                   | 12+ categories covering CF failures, payment provider errors, showtime expiry, auth token expiry        |
| **CI pipeline**        | None                                     | `azure-pipelines.yml` — 8-job parallel matrix, cloud browser service, conditional environments          |
| **AI layer**           | 10 agents · 15 skills · 10 rules         | 11 agents · 15 skills · 10 rules + 18 documented ADRs as institutional memory                           |

### 7.3 How to Onboard a New Tenant

Starting from the Playwright Agentic Framework template, the following steps produce a production-ready tenant configuration. Each step maps to an existing pattern already implemented for the reference tenants.

**Step 1 — Register the environment config**
Add a typed environment config object for the new tenant to `config/environments.ts`. Include `baseUrl`, `locale`, `timeouts`, and `features` flags. Export a `getTenantConfig(env)` function.

**Step 2 — Register URL builders**
Add a `getTenantUrls(env)` function to `config/urls.ts`. Build all navigation paths from `baseUrl` — never hardcode.

**Step 3 — Register entities**
If the tenant has multiple stores, regions, or locations, add them to `config/entities.config.ts` with environment availability flags. Tests will parametrise against `getEntitiesForEnvironment()`.

**Step 4 — Extend the context factory**
If the tenant's non-production environments are protected by an access control layer, add the relevant bypass logic to `fixtures/shared/contextFactory.ts`. Follow the 4-layer pattern already in place.

**Step 5 — Scaffold the first component**

```
npm run scaffold -- --component homePage --platform <tenant>
```

This creates 5 correctly structured files. Populate selectors, POM methods, assertions, and test data for the component.

**Step 6 — Register fixtures**
Add the new Page Object to `fixtures/<tenant>/playwright.fixtures.ts`. Extend `CustomFixtures` with the new type. Inject `getTenantConfig(env)` to supply the base URL.

**Step 7 — Configure Allure labels**
Assign `allure.epic('<Tenant Name>')`, `feature`, and `story` consistently across all specs for the new tenant. This keeps reporting hierarchies clean when multiple tenants share the same pipeline.

**Step 8 — Add CI job**
Duplicate an existing job block in `azure-pipelines.yml`, update `TEST_ENV`, `PLAYWRIGHT_PROJECT`, and the artefact naming. Add the required secrets to the pipeline variable group.

**Step 9 — Generate initial storage states**
Run the setup project locally (`npx playwright test --project=setup`) to generate consent storage states for the new tenant's environments. Commit or cache the resulting files.

**Step 10 — Validate**

```
npm run validate:state:all
npm run typecheck
npm run lint
TEST_ENV=staging npm run test:<tenant>
```

---

## 8. Proposed Backlog

> Priorities: **P0** = must-have for basic reliability | **P1** = significant risk if deferred | **P2** = quality/maintenance
> Estimates: **S** = ≤ 3 days | **M** = 1–2 weeks | **L** = 2–4 weeks

---

### Epic E1 — Foundation Hardening

_Goal: Eliminate the most common causes of unexplained pipeline failures._

| Story | Description                                | Acceptance Criteria                                                                                                                                                                         | Priority | Estimate | Dependencies               |
| ----- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------- | -------------------------- |
| E1.S1 | **Automated storage state rotation**       | A scheduled CI job regenerates consent storage states on a configurable cadence (e.g., weekly). The job fails loudly if generation fails. No manual step required for routine rotation.     | P0       | M        | CF credentials provisioned |
| E1.S2 | **Pre-run state validation gate**          | Every CI job runs `validate:state` as a mandatory first step. A non-zero exit code blocks the job and emits a clear error naming which state file expired and for which tenant/environment. | P0       | S        | E1.S1                      |
| E1.S3 | **Credential resolution audit logging**    | At job start, log which `CF_ACCESS_CLIENT_ID_*` variable was resolved for each tenant/environment combination. Clearly flag if the fallback chain was used.                                 | P1       | S        | —                          |
| E1.S4 | **TypeScript strict index access cleanup** | Enable `noUncheckedIndexedAccess` in `tsconfig.json`. Fix the ~99 resulting type errors. Add it as a required passing check in the pre-commit hook.                                         | P2       | M        | —                          |
| E1.S5 | **Lock file cleanup in `pretest` hook**    | The `pretest` npm script removes any stale semaphore lock files older than 5 minutes before tests start. Prevents a crashed previous run from blocking the next one.                        | P1       | S        | —                          |

---

### Epic E2 — Authenticated Checkout Coverage

_Goal: Maximise coverage of authenticated user flows within the constraints of the reCAPTCHA limitation._

| Story | Description                                 | Acceptance Criteria                                                                                                                                                                                                                                | Priority | Estimate | Dependencies |
| ----- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------- | ------------ |
| E2.S1 | **Auth setup as direct job dependency**     | In the CI pipeline, the authenticated checkout job lists the auth-setup project as an explicit dependency. The gap between token capture and test execution is guaranteed to be under 10 minutes.                                                  | P0       | S        | —            |
| E2.S2 | **Token freshness assertion at test start** | Each authenticated test reads the storage state file metadata and asserts its age is within the accepted TTL. If the token is stale, the test fails with a clear message rather than a confusing auth redirect.                                    | P0       | S        | E2.S1        |
| E2.S3 | **Coverage gap documentation**              | A dedicated section in the project README explicitly documents which flows are covered (guest, home-page-login), which are not (checkout-page-login), and why. This prevents future team members from spending time on a known unsolvable problem. | P1       | S        | —            |
| E2.S4 | **Multi-tier auth fixture**                 | Implement fixtures for all relevant membership tiers (none, standard loyalty, subscription). Each fixture resolves the correct storage state file by tier. Tests that depend on a specific tier declare the appropriate fixture.                   | P1       | M        | E2.S1        |

---

### Epic E3 — New Tenant Onboarding

_Goal: Make it possible to add a new tenant in under one sprint without tribal knowledge._

| Story | Description                          | Acceptance Criteria                                                                                                                                                                                                                                           | Priority | Estimate | Dependencies |
| ----- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------- | ------------ |
| E3.S1 | **Tenant onboarding checklist**      | A markdown checklist (in `docs/`) covers every step to onboard a new tenant: environment config, URL builders, entity config, context factory extension, fixtures, CI job, storage state generation. A new team member can follow it without asking for help. | P1       | S        | —            |
| E3.S2 | **Tenant scaffold template**         | `npm run scaffold` accepts a `--tenant` flag that generates the fixture file, base config stub, and a first smoke test for a new tenant. No manual file copying required.                                                                                     | P1       | M        | E3.S1        |
| E3.S3 | **Tenant smoke test gate**           | A `@onboarding` tag marks a minimal set of tests (homepage visible, navigation reachable, consent working) that must pass before a new tenant CI job is considered ready. These run in under 2 minutes.                                                       | P1       | S        | E3.S2        |
| E3.S4 | **Per-tenant Allure epic isolation** | Enforce via CI lint that every spec file for a tenant sets `allure.epic(<tenant-identifier>)` in `beforeEach`. Tests without an epic label fail the lint check.                                                                                               | P2       | S        | —            |

---

### Epic E4 — Observability & Quality Gates

_Goal: Make flakiness and coverage gaps visible before they become blockers._

| Story | Description                          | Acceptance Criteria                                                                                                                                                                                        | Priority | Estimate | Dependencies |
| ----- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------- | ------------ |
| E4.S1 | **Flakiness tracking**               | Tests that pass on retry are flagged in the Allure report with a `flaky` label. A weekly job counts flaky occurrences per test; any test with ≥ 3 flaky runs in a week is automatically filed as a ticket. | P1       | M        | —            |
| E4.S2 | **Coverage threshold gate**          | The pipeline fails if fewer than a configurable percentage of tagged `@regression` tests pass across all tenants. The threshold is set per epic/feature, not globally.                                     | P1       | M        | —            |
| E4.S3 | **Allure category coverage**         | All failure categories in `categories.json` are mapped to at least one runbook entry (even if the runbook is "contact the tenant team"). Categories without a runbook are flagged in the report.           | P2       | S        | —            |
| E4.S4 | **Allure history persistence in CI** | A dedicated CI step archives `report/history/` to a persistent storage location (e.g., artefact cache or blob store) and restores it at the start of each run. Trend graphs survive agent recycling.       | P2       | M        | —            |

---

### Epic E5 — Framework Maintenance & Knowledge Consolidation

_Goal: Keep the framework from accumulating hidden debt as the team grows._

| Story | Description                                 | Acceptance Criteria                                                                                                                                                                                      | Priority | Estimate | Dependencies |
| ----- | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | -------- | ------------ |
| E5.S1 | **ADR backfill for undocumented decisions** | Audit the codebase for patterns that exist but have no ADR. Write ADRs for: showtime pool strategy, tag registry pattern, test account typing, and CI job matrix design.                                 | P1       | M        | —            |
| E5.S2 | **`getElementCount()` audit**               | Find all usages of `getElementCount()` on async-loaded content. Replace with `waitForVisible()` + count pattern. Add a lint rule that warns when `getElementCount()` is called without a preceding wait. | P1       | S        | —            |
| E5.S3 | **Inline auth pattern migration**           | Migrate utility scripts that build the Authorization header manually to use the shared client module. Reduces the blast radius when credentials rotate.                                                  | P2       | S        | —            |
| E5.S4 | **Skill expansion: new-tenant skill**       | Create a guided AI skill (`.github/skills/new-tenant/`) that walks through the tenant onboarding checklist interactively, scaffolds config files, and validates the result.                              | P2       | M        | E3.S1, E3.S2 |

---

_Last updated: May 2026 | Maintained by the QA Automation team_
