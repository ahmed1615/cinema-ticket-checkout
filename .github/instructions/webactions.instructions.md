---
applyTo: 'core/webactions/**'
---

# WebActions Layer Rules

## What is WebActions?

`WebActions` is the **only class that may call Playwright's `page.*` API directly**.
All Page Objects must go through `WebActions` — never access `page` directly.

## Step Taxonomy

All public methods that wrap Playwright interactions must be prefixed with one of:

| Prefix    | Action type                          |
|-----------|--------------------------------------|
| `[NAV]`   | Navigation (`goto`, URL changes)     |
| `[ACT]`   | User interactions (click, fill, hover) |
| `[WAIT]`  | Waiting / visibility checks          |
| `[ASSERT]`| Assertions (`expect*` methods)       |
| `[DATA]`  | Data extraction (getText, getValue)  |

## Sensitive Data Masking

When logging input values, always mask sensitive data:

```typescript
import { mask } from './steps';

// In fill() method:
await allure.step(`[ACT] Fill "${selector}" with "${mask(value)}"`, async () => {
  await this.page.fill(selector, value);
});
```

## Adding New Methods

1. Implement at the `page.*` level only — no higher-level logic
2. Wrap in `allure.step()` with the correct prefix
3. Add JSDoc with `@param` and `@returns`
4. Export the method's types if they add new interfaces

## Rules

- **Never** add business logic to WebActions — it stays generic
- **Never** call `allure.step()` outside of WebActions or Page Objects (specs and assertions use it too, but only for their own steps — not wrapping WebActions calls)
- **Always** use `{ force: true }` on `click()` calls to handle overlapping elements
- **Never** use `page.evaluate()` for CSS manipulations or Vue reactivity — use real Playwright interactions
