# Allure Reporting Guide

Everything you need to know about the Allure 2 reporting setup, workflow, and customization.

## The Allure 2 API

This framework uses **Allure 2** (`allure-playwright ^2.13.2`). The import is always:

```typescript
import { allure } from "allure-playwright";
```

> ⚠️ **Never** use `import * as allure from 'allure-playwright'` — that's Allure 3 syntax and is not compatible.

---

## The Correct Workflow

Run these commands in this exact order every time:

```bash
# 1. Clean previous results (mandatory — avoids mixing old and new results)
npm run report:clean:results

# 2. Run tests
npm test

# 3. Generate and open the report
npm run report
```

Or as a one-liner:

```bash
npm run report:clean:results && npm test && npm run report
```

### Why clean results first?

Allure accumulates results in `.allure/results/`. If you run tests twice without cleaning, the report merges both runs and shows inflated pass counts. Always clean before running.

### Why not clean the full report?

The `npm run report` script preserves `.allure/report/history/` — this is the trend data that powers the history chart in the report. Never delete the history folder. Use `report:clean:results` (not `report:clean`) before test runs.

---

## Mandatory Test Labels

Every test must have three Allure labels:

```typescript
test.beforeEach(async ({}, testInfo) => {
  await allure.epic("My Application"); // top-level group (app / product)
  await allure.feature("Login"); // functional area (page / module)
  await enrichTestMetadata(testInfo); // auto-fills severity, tags, owner
});

test.describe("Login — Validation", () => {
  test(
    "Valid credentials redirect to dashboard",
    { tag: [Tags.smoke] },
    async ({ loginPage, page }) => {
      await allure.story("Successful Login"); // specific test scenario
      // ...
    },
  );
});
```

| Label     | Scope                  | Example                                          |
| --------- | ---------------------- | ------------------------------------------------ |
| `epic`    | Application or product | `'My App'`, `'Admin Portal'`                     |
| `feature` | Page or module         | `'Login'`, `'Checkout'`, `'Dashboard'`           |
| `story`   | Specific scenario      | `'Successful Login'`, `'Invalid Password Error'` |

Tests without these labels will appear under `<Empty>` groups in the report, making them hard to navigate.

---

## Step Annotations

Wrap every meaningful action in an Allure step for a readable trace in the report:

```typescript
await allure.step("[ACT] Fill registration form", async () => {
  await this.webActions.fill(selectors.email, email, "email");
  await this.webActions.fill(selectors.name, name, "name");
});
```

Steps can be nested. Use the prefix taxonomy defined in [ARCHITECTURE.md](ARCHITECTURE.md#step-prefix-taxonomy).

---

## `enrichTestMetadata()` — Auto-filled Metadata

Call `enrichTestMetadata(testInfo)` in `test.beforeEach()` to automatically populate:

- **Severity** — inferred from Playwright tags (`@smoke` → `critical`, `@regression` → `normal`)
- **Allure tags** — mirrors Playwright tags into Allure's tag system for report filtering
- **Owner** — defaults to `'QA Team'` (override: `enrichTestMetadata(testInfo, 'Team Alpha')`)
- **TMS links** — any tag matching `@PROJ-123` becomes a clickable link in the report

To configure TMS link format, pass `issueBaseUrl`:

```typescript
await enrichTestMetadata(
  testInfo,
  "QA Team",
  "https://jira.your-org.com/browse/",
);
```

---

## Severity Mapping

| Playwright tag      | Allure severity |
| ------------------- | --------------- |
| `@critical`         | blocker         |
| `@smoke`            | critical        |
| `@e2e`              | critical        |
| `@regression`       | normal          |
| `@fast` / `@medium` | normal          |
| `@low-priority`     | minor           |
| (none)              | normal          |

---

## Tag System

All tags live in `core/tags/tagRegistry.ts`. Use the `Tags` namespace for autocomplete:

```typescript
import { Tags } from "../../../core/tags/tagRegistry";

test("My test", { tag: [Tags.smoke, Tags.navigation] }, async () => {
  // ...
});
```

Running a subset of tests by tag:

```bash
npx playwright test --grep "@smoke"
npx playwright test --grep "@regression"
npx playwright test --grep "@smoke|@critical"   # smoke OR critical
npx playwright test --grep-invert "@slow"        # exclude slow tests
```

---

## Categories Configuration

The `.allure/categories.json` file groups failures by cause instead of by test name. This makes it immediately obvious if 50 failures are all caused by the same timeout pattern.

Default categories provided:

| Category                    | Catches                                    |
| --------------------------- | ------------------------------------------ |
| Test Infrastructure Failure | Internal errors, fixture errors            |
| Navigation Timeout          | Navigation/page load timeouts              |
| Assertion Error             | `expect()` failures (actual test failures) |
| Test Skipped                | All skipped tests                          |

To add a custom category for your app:

```json
{
  "name": "Login Authentication Error",
  "matchedStatuses": ["failed", "broken"],
  "messageRegex": ".*login.*|.*auth.*|.*credentials.*",
  "traceRegex": ".*loginPage.*"
}
```

> ⚠️ After editing `.allure/categories.json`, commit immediately — it is not auto-saved and changes can be lost.

---

## Selective Re-runs with TestPlan

Re-run only the tests that failed in the last execution (without re-running everything):

```bash
# 1. Generate testplan.json from last Allure results (failed tests)
npm run testplan:failed

# 2. Run only those tests
npm run testplan:run
```

Other testplan filters:

```bash
npm run testplan:smoke     # all @smoke tests
npm run testplan:passed    # tests that passed last run (for verification)
npm run testplan:list      # list tests in current testplan.json without running
```

This is useful in CI: run the full suite first, then re-run only failures with `npm run testplan:run`.

---

## Artifacts

Screenshots, videos, and traces are stored in `.allure/playwright-artifacts/` and linked automatically in the report when tests fail.

Configure in `playwright.config.ts`:

```typescript
use: {
  screenshot: 'only-on-failure',  // or 'on' | 'off'
  video: 'retain-on-failure',     // or 'on' | 'off'
  trace: 'retain-on-failure',     // or 'on' | 'off'
},
```

To open a Playwright trace file:

```bash
npx playwright show-trace .allure/playwright-artifacts/trace.zip
```

---

## CI Integration

In CI pipelines, use `report:ci` instead of `report` (skips the `allure open` step):

```yaml
# Example GitHub Actions step
- name: Run tests and generate report
  run: |
    npm run report:clean:results
    npm test
    npm run report:ci

- name: Upload Allure report
  uses: actions/upload-artifact@v4
  with:
    name: allure-report
    path: .allure/report/
```

To preserve test history trends across CI runs, cache `.allure/report/history/` between runs.

---

## npm Report Scripts Reference

| Script                   | Purpose                                                                        |
| ------------------------ | ------------------------------------------------------------------------------ |
| `report:clean:results`   | Delete `.allure/results/*` (run before tests)                                  |
| `report:generate`        | Generate report from current results                                           |
| `report:open`            | Open generated report in browser                                               |
| `report:copy-categories` | Copy `categories.json` into results dir                                        |
| `report:copy-history`    | Copy history from previous report into results                                 |
| `report`                 | Full pipeline: clean-blanks → copy-categories → copy-history → generate → open |
| `report:ci`              | Same as `report` but without opening browser                                   |
| `report:clean`           | Delete all results, artifacts, and report (nuclear option)                     |
