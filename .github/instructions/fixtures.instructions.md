---
applyTo: 'fixtures/**/*.ts'
---

# Fixture Rules

## Pattern

```typescript
import { test as base } from '@playwright/test';
import { WebActions } from '../../core/webactions/webActions';
import { createContext } from '../shared/contextFactory';
import { getExampleConfig } from '../../config/environments';
import { MyComponentPage } from '../../pageObjectsManagers/example/myComponent/myComponent.page';

type MyFixtures = {
  webActions: WebActions;
  myComponent: MyComponentPage;
};

export const test = base.extend<MyFixtures>({
  context: async ({ browser }, use) => {
    const config = getExampleConfig(process.env.TEST_ENV);
    const context = await createContext(browser, {
      baseURL: config.baseUrl,
      locale: config.locale ?? 'en-US',
    });
    await use(context);
    await context.close();
  },

  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },

  webActions: async ({ page }, use) => {
    await use(new WebActions(page));
  },

  myComponent: async ({ page }, use) => {
    await use(new MyComponentPage(page));
  },
});

export { expect } from '@playwright/test';
```

## Rules

1. **Always** override the `context` fixture to use `createContext()` from `fixtures/shared/contextFactory.ts`
2. **Always** derive `page` from the overridden `context` (so storageState is honored)
3. **Never** instantiate POMs directly in spec files — use fixtures
4. **Never** import `test` from `@playwright/test` in spec files — import from this fixtures file
5. Add a fixture entry for every Page Object that needs to be injected
6. Export `expect` from `@playwright/test` re-exported here for convenience

## Adding Authentication

```typescript
// For authenticated tests, override context with storageState:
context: async ({ browser }, use) => {
  const context = await createContext(browser, {
    storageStatePath: 'state/auth.json',
    baseURL: config.baseUrl,
  });
  await use(context);
  await context.close();
},
```
