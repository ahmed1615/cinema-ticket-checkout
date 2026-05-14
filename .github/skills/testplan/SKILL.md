# Skill: testplan

Generate an Allure testplan.json for selective test re-runs based on test results.

## When to use

- After a CI run with failures — re-run only the failed tests
- Before a release — run only the smoke suite
- After a fix — re-run the specific tests that were failing

## Generating testplan.json

### From Allure results (local)

```bash
node scripts/generate-testplan.cjs
```

This reads `.allure/results/*.json` and writes `testplan.json` for all non-passed tests.

### Manually (specific tests)

```json
{
  "version": "1.0",
  "tests": [
    { "id": "OCG-1234", "selector": "OCG-1234" },
    { "id": "OCG-1235", "selector": "OCG-1235" }
  ]
}
```

The `selector` matches against test names — any test whose name contains `OCG-1234` will be included.

## Running with testplan

```bash
ALLURE_TESTPLAN_PATH=./testplan.json npm test
```

## Playwright testplan filter activation

In `playwright.config.ts`, `testPlanFilter()` from `allure-playwright/dist/testplan.js` is applied automatically when `ALLURE_TESTPLAN_PATH` is set.

```typescript
grep: testPlanFilter()
```

## When testplan is empty

If `testplan.json` has `{ "tests": [] }`, Playwright runs NO tests. This is expected when all tests passed.
