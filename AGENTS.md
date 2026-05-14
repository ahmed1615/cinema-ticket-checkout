# AGENTS.md

Generic, fork-ready Playwright test automation framework with strict layered architecture: Tests → Page Objects → WebActions → Playwright API.

## Repository Structure

```text
config/                  # environments.ts, urls.ts, entities.config.ts, index.ts
core/webactions/         # WebActions — ONLY layer accessing Playwright API
core/allure/             # Allure metadata helpers
core/semaphore/          # File-system mutex for parallel worker coordination
core/tags/               # Tag registry (centralized tag constants)
core/consent/            # Cookie consent seed registry
fixtures/shared/         # contextFactory.ts — browser context creation
fixtures/example/        # Example platform fixtures (playwright.fixtures.ts)
pageObjectsManagers/
  example/component/     # component.page.ts, .selectors.ts, .types.ts
tests/
  example/component/     # component.spec.ts, .assertions.ts, .data.ts
docs/adrs/               # Architecture Decision Records
scripts/scaffold.ts      # Component scaffold CLI
playwright.config.ts     # Test configuration
```

## Setup

```bash
npm install
npx playwright install
```

## Running Tests

```bash
npm test                         # All tests
npm run test:example             # Example platform only
TEST_ENV=staging npm test        # Target staging environment
npm run test:headed              # Run in headed mode
npm run report:clean:results     # MUST run before each test execution
npm run report                   # Generate Allure report
```

## Architecture Rules

1. **WebActions-only** — Page Objects never access `page` directly
2. **Selector separation** — All selectors in `*.selectors.ts`, no inline selectors
3. **Fixture injection** — Import `test` from `fixtures/`, never `@playwright/test`
4. **Assertions layer** — Assertions in `*.assertions.ts` with `allure.step()` + `expect()`
5. **Allure 2 API** — `import { allure } from 'allure-playwright'` (NOT `import * as allure`)
6. **Continuous learning** — When discovering patterns, gotchas, or improvements, suggest customization updates at the end of the response

Full rules: `docs/adrs/0009-page-object-architecture-rules.md`

## Scaffolding a New Component

```bash
npm run scaffold -- --component myPage --platform example
# or preview without writing files:
npm run scaffold -- --component myPage --platform example --dry-run
```

This generates all 5 files for the component in the correct layer locations.

## Forking Guide

1. Update `config/environments.ts` with your app's URLs
2. Update `config/entities.config.ts` with your test subjects
3. Update `config/urls.ts` with your navigation paths
4. Replace the example component with your own
5. Register your POMs in `fixtures/{platform}/playwright.fixtures.ts`
6. Update Allure issue links in `playwright.config.ts`

## Code Style

- ALL code in English
- TypeScript strict mode, no `any` without justification
- camelCase variables, PascalCase classes, middot (·) in test names
- Conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`

## Key Files

| File                                               | Purpose                              |
| -------------------------------------------------- | ------------------------------------ |
| `core/webactions/webActions.ts`                    | Playwright API wrapper               |
| `config/environments.ts`                           | baseUrl, timeouts, features per env  |
| `config/urls.ts`                                   | `getExampleUrls()`                   |
| `config/entities.config.ts`                        | Entity parametrization               |
| `fixtures/example/playwright.fixtures.ts`          | Example platform fixture definitions |
| `.github/copilot-instructions.md`                  | Copilot coding guidelines            |
| `docs/adrs/0009-page-object-architecture-rules.md` | Architecture rules                   |
