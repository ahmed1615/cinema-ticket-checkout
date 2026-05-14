---
applyTo: 'tests/**/*.assertions.ts'
---

# Assertions Layer Rules

## Architecture Contract

The Assertions class is the **only place** that uses Playwright's `expect()` API directly.
It receives `Page` directly (the single exception to the WebActions-only rule).

## Pattern

```typescript
export class MyComponentAssertions {
  constructor(private readonly page: Page) {}

  async expectTitleVisible(data: MyComponentData): Promise<void> {
    await allure.step('[ASSERT] Title is visible', async () => {
      await expect(this.page.locator('h1')).toBeVisible();
    });
  }
}
```

## Rules

1. **Always** inject `Page` via constructor — never pass it as method argument
2. **Always** wrap every assertion in `allure.step('[ASSERT] ...')`
3. **Always** use data-driven assertions — pass `data` object from `*.data.ts`
4. Method naming: `expect{What}{Condition}` (e.g., `expectNavbarVisible`, `expectTitleContains`)
5. One assertion method = one logical assertion (keep them granular)
6. **Never** call navigation or actions from assertions — that's the Page Object's job

## What NOT to do

```typescript
// ❌ Missing allure.step
async expectTitleVisible() {
  await expect(this.page.locator('h1')).toBeVisible();
}

// ❌ Hardcoded expected value (use data object)
async expectTitle() {
  await expect(this.page.locator('h1')).toHaveText('My App');
}

// ❌ Navigation inside assertions
async expectNavigatedToHome() {
  await this.page.goto('/'); // FORBIDDEN in assertions
  await expect(this.page).toHaveURL('/');
}
```
