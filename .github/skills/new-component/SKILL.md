# Skill: new-component

Scaffold a complete new component following the layered architecture.

## When to use this skill

When you need to add a new page/component to the framework:
- New page under test
- New navigation target
- New feature to test

## What gets generated

Five files in the correct architectural layers:

```
pageObjectsManagers/{platform}/{component}/{component}.selectors.ts
pageObjectsManagers/{platform}/{component}/{component}.page.ts
tests/{platform}/{component}/{component}.data.ts
tests/{platform}/{component}/{component}.assertions.ts
tests/{platform}/{component}/{component}.spec.ts
```

## Execution

Use the scaffold CLI:

```bash
npm run scaffold -- --component myPage --platform example

# Preview without writing files:
npm run scaffold -- --component myPage --platform example --dry-run
```

## After scaffolding

1. Add the Page Object as a fixture in `fixtures/{platform}/playwright.fixtures.ts`:
   ```typescript
   myPage: async ({ page }, use) => {
     await use(new MyPagePage(page));
   },
   ```

2. Update `type CustomFixtures` to include the new fixture type:
   ```typescript
   myPage: MyPagePage;
   ```

3. Fill in the selectors in `{component}.selectors.ts`

4. Add Page Object methods in `{component}.page.ts` using the WebActions pattern

5. Add data in `{component}.data.ts` using `getExampleConfig(env)`

6. Add assertions in `{component}.assertions.ts` wrapping `expect()` in `allure.step()`

7. Write test scenarios in `{component}.spec.ts` using the fixture

## Architecture checks

Before submitting:
- [ ] Page Object uses `this.webActions` — not `this.page`
- [ ] All selectors are in `.selectors.ts` — no inline strings in `.page.ts`
- [ ] All `expect()` calls are in `.assertions.ts` — not in `.spec.ts`
- [ ] `test` is imported from `fixtures/` — not from `@playwright/test`
- [ ] All tests have `epic`/`feature`/`story` Allure labels
- [ ] Test names use middot (·) as separator
