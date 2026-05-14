---
applyTo: 'tests/**/*.spec.ts'
---

# Test Spec Rules

## Mandatory Allure Labels

Every spec file MUST call these in `test.beforeEach`:

```typescript
test.beforeEach(async ({}, testInfo) => {
  await allure.epic('My Platform');      // Top-level grouping
  await allure.feature('Component Name'); // Second level
  await enrichTestMetadata(testInfo);    // Severity + tags + owner
});
```

Individual tests MUST set `story`:

```typescript
test('...', async () => {
  await allure.story('Specific scenario');
  // ...
});
```

## Fixture Import

```typescript
// ✅ CORRECT
import { test } from '../../../fixtures/example/playwright.fixtures';

// ❌ WRONG — never import from @playwright/test in spec files
import { test } from '@playwright/test';
```

## Test Naming Convention

Use middot (·) as separator:

```typescript
'Home Page · Display · All structural elements are visible'
'Checkout · Payment · Credit card flow completes successfully'
```

## Tags

Use the `Tags` registry — never hardcode tag strings:

```typescript
import { Tags } from '../../../core/tags/tagRegistry';

test('...', { tag: [Tags.smoke, Tags.display] }, async () => { ... });
```

## Parametrized Tests

When testing the same behavior across multiple entities:

```typescript
import { getEntitiesForEnvironment } from '../../../config/entities.config';

for (const entity of getEntitiesForEnvironment()) {
  test(`Feature is working · ${entity.name}`, { tag: entity.tags }, async () => { ... });
}
```

## Assertions

- All assertions go in `*.assertions.ts` — not in spec files directly
- Spec files call assertion methods, not `expect()` directly

```typescript
// ✅ CORRECT
const assertions = new MyAssertions(page);
await assertions.expectTitleVisible(data);

// ❌ WRONG — raw expect in spec
expect(await page.title()).toBe('Something');
```

## test.skip() Guard

Always add a return guard after `test.skip()`:

```typescript
test.skip(condition, 'reason');
if (condition) return; // ← MANDATORY in Playwright 1.55+
```
