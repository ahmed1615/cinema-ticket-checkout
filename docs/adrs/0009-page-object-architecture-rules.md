# ADR-0009: Page Object Architecture Rules

**Date**: 2025-01-01  
**Status**: Accepted  
**Context**: Playwright test automation framework

## Decision

All code is organized into exactly four layers:

```text
Tests/Assertions → Page Objects → WebActions → Playwright API
```

### Layer Responsibilities

| Layer                          | Responsibility                            | What it can import            |
| ------------------------------ | ----------------------------------------- | ----------------------------- |
| Tests (`*.spec.ts`)            | Orchestrate test flow, describe scenarios | Fixtures, Assertions, Data    |
| Assertions (`*.assertions.ts`) | Verify state with `expect()`              | Page (directly), Allure       |
| Page Objects (`*.page.ts`)     | Browser interactions                      | WebActions, Selectors, Allure |
| WebActions (`webActions.ts`)   | Playwright API wrapper                    | Playwright directly           |

### Key Rules

1. **Page Objects NEVER access `page` directly** — all Playwright calls go through `WebActions`
2. **All selectors live in `*.selectors.ts`** — no inline strings in Page Objects
3. **Fixtures provide dependency injection** — `test` is always imported from `fixtures/`
4. **Assertions receive `Page` directly** — the single exception to the WebActions-only rule

## Consequences

- Consistent architecture across all components
- Selectors are centralized and easy to update
- WebActions can be swapped or mocked in isolation
- Allure step wrapping is enforced at every layer boundary
- AI agents can reliably generate conformant code using the patterns

## Rationale

Without these rules, test code tends to accumulate:

- Inline selectors scattered across files
- Direct `page.*` calls in spec files
- Business logic in assertions
- Duplicated navigation logic

The layered architecture prevents these anti-patterns by making the correct location for each concern explicit.
