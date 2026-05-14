# Copilot Instructions — Playwright Agentic Framework

Generic, fork-ready Playwright test automation framework. Strict layered architecture enforcing maintainability, type safety, and separation of concerns.

> Layer-specific rules load automatically from `.github/instructions/` when editing matching files.

## Architecture (ADR-0009)

```
Tests/Assertions ──→ Page Objects ──→ WebActions ──→ Playwright API
```

- **WebActions-only**: Page Objects NEVER access `page` directly — all Playwright calls go through `WebActions`
- **Selector separation**: All selectors in `*.selectors.ts` — no inline selectors
- **Fixture injection**: Import `test` from `fixtures/`, never `@playwright/test`. Never instantiate POMs directly
- **Assertions layer**: Receive `Page` directly (only exception), use `allure.step()` + `expect()`

## Component Structure

```
pageObjectsManagers/{platform}/component/   tests/{platform}/component/
├── component.page.ts (WebActions ONLY)     ├── component.spec.ts
├── component.selectors.ts                  ├── component.assertions.ts
└── component.types.ts (optional)           ├── component.data.ts
                                            └── component.helpers.ts (optional)
```

## Platforms & Environments

| Platform  | Tests              | POMs                               | Fixtures                                    |
|-----------|--------------------|------------------------------------|---------------------------------------------|
| Example   | `tests/example/`   | `pageObjectsManagers/example/`     | `fixtures/example/playwright.fixtures.ts`   |

Environments via `TEST_ENV`: `production` (default), `staging`, `development`. Config in `config/environments.ts`. URLs in `config/urls.ts`.

## Allure 2 Reporting (CRITICAL)

```typescript
// ✅ CORRECT — Allure 2 API
import { allure } from 'allure-playwright';
await allure.step('Step description', async () => { /* ... */ });

// ❌ WRONG — Allure 3 not supported
import * as allure from 'allure-playwright'; // ❌
await allure.test.step('...', async () => {}); // ❌
```

All tests MUST have `epic`/`feature`/`story` labels. Always run `npm run report:clean:results` before test execution.

## Planning Protocol (ALWAYS ACTIVE)

Before acting, assess task complexity:

- **Simple** (single-file edit, quick lookup, clear intent): execute directly
- **Complex** (multi-file, architectural decisions, ambiguous scope): **plan first**

For complex tasks, produce a plan in this format before any implementation:

```markdown
## Analysis
Brief context assessment — what exists, what's needed, what's unclear.

## Plan
Numbered steps with specific files/components affected.

## Questions (if any)
Clarifying questions about unknowns — ASK, don't guess.

## Next Step
First concrete action once approved.
```

## Code Quality

- **Language**: ALL code in English
- **TypeScript**: Strict mode, no `any` without justification, prefer interfaces
- **Naming**: camelCase variables, PascalCase classes, middot (·) in test names
- **Commits**: Conventional format (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`)

## Prohibitions (NEVER do unless explicitly asked)

### Architecture
- Access `page` in Page Objects — use `WebActions`
- Inline selectors — extract to `*.selectors.ts`
- Hardcode URLs — use `config/environments.ts` + `*.data.ts`
- Import `test` from `@playwright/test` — use fixtures
- Duplicate tests for variants — use parametrization with `getEntitiesForEnvironment()`
- Add docstrings, comments, or type annotations to code you didn't modify
- Refactor or "improve" code beyond what was explicitly requested
- Create abstractions or helpers for one-time operations
- Use `any` without a documented justification comment

### Playwright / Test Patterns
- **`test.skip()` without a return guard** — In Playwright 1.55 with custom fixtures, `test.skip(condition, reason)` inside an async test body does NOT stop execution. ALWAYS add `if (condition) return;` on the next line.
- **`getElementCount()` for async-loaded content** — It has no internal wait; returns 0 before the DOM is populated. Use `waitForVisible(selector, timeoutMs)` + try/catch for async content.
- **`.includes()` for name matching** — Causes substring false-positives. Use exact match: `name.trim() === target`.
- **`dispatchEvent(MouseEvent)` to trigger Vue.js clicks** — DOM events do NOT activate Vue reactivity. Use real Playwright `.click()` calls.
- **`--reporter=<anything>` on the CLI** — Passing `--reporter` via CLI completely replaces all reporters in `playwright.config.ts`, including `allure-playwright`. NEVER pass `--reporter` on the CLI.

## Forking This Framework

When forking this repo for your own team:

1. Update `config/environments.ts` with your app's URLs
2. Update `config/entities.config.ts` with your test subjects
3. Update `config/urls.ts` with your navigation paths
4. Replace the `example` platform component with your own
5. Register your Page Objects in `fixtures/{platform}/playwright.fixtures.ts`
6. Update Allure URLs in `playwright.config.ts` (reporter links section)
7. Rename references from `Example Platform` → your platform name

## Continuous Learning (ALWAYS ACTIVE)

When you catch yourself mid-task using an anti-pattern, wrong approach, or discover a new gotcha:

1. Apply the fix
2. In the same response, update the relevant `.github/instructions/*.instructions.md`

For changes to `copilot-instructions.md` with structural/architectural impact: append a `💡 Suggested improvement` block and wait for approval.

## Key Files

| File | Purpose |
|------|---------|
| `core/webactions/webActions.ts` | Playwright API wrapper (ONLY layer accessing Playwright) |
| `config/environments.ts` | baseUrl, timeouts, features per env |
| `config/urls.ts` | `getExampleUrls()` |
| `config/entities.config.ts` | Entity parametrization (`getEntitiesForEnvironment()`) |
| `fixtures/example/playwright.fixtures.ts` | Example platform fixtures |
| `playwright.config.ts` | Test configuration |
| `scripts/scaffold.ts` | Component scaffold CLI |
| `docs/adrs/0009-page-object-architecture-rules.md` | Architecture rules |
