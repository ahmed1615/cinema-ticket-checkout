---
applyTo: 'pageObjectsManagers/**/*.page.ts'
---

# Page Object Rules

## Architecture Contract

Page Objects are the **orchestration layer**. They describe WHAT to do, not how to do it at the browser level.

## Mandatory Pattern

```typescript
export class MyComponentPage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async clickButton(): Promise<void> {
    await allure.step('[ACT] Click submit button', async () => {
      await this.webActions.click(myComponentSelectors.submitButton);
    });
  }
}
```

## Rules

1. **Never** access `this.page` directly — all Playwright calls go through `this.webActions`
2. **Never** import selectors inline — import from the `.selectors.ts` file
3. **Always** wrap public methods in `allure.step()` with the correct step prefix
4. **Always** use `import type { Page }` (type-only import for `Page`)
5. Method names should be verbs: `navigateTo`, `clickSubmit`, `fillEmail`, `getHeadingText`

## Step Prefix Taxonomy

| Prefix    | Use for                                    |
|-----------|--------------------------------------------|
| `[NAV]`   | Page navigation (`navigateTo*`)            |
| `[ACT]`   | User interactions (`click*`, `fill*`)      |
| `[WAIT]`  | Visibility/state checks (`isVisible`, `waitFor*`) |
| `[ASSERT]`| Assertions (assertions layer only)        |
| `[DATA]`  | Data extraction (`getText`, `getCount`)    |

## What NOT to do

```typescript
// ❌ Direct page access
async clickButton() {
  await this.page.click('.my-button'); // FORBIDDEN
}

// ❌ Inline selectors
async clickButton() {
  await this.webActions.click('.my-button'); // FORBIDDEN — extract to .selectors.ts
}

// ❌ Missing allure.step
async clickButton() {
  await this.webActions.click(mySelectors.button); // MISSING step wrapper
}
```
