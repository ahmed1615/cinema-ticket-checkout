# Architecture Guide

Deep-dive into the four-layer architecture and the rules that govern each layer.

## Overview

```text
┌─────────────────────────────────────────────────────────────────────┐
│  Tests (*.spec.ts)          ← describes WHAT to test                │
│  Assertions (*.assertions.ts) ← verifies state with expect()        │
├─────────────────────────────────────────────────────────────────────┤
│  Page Objects (*.page.ts)   ← describes HOW to interact             │
│  Selectors (*.selectors.ts) ← defines WHERE elements are            │
├─────────────────────────────────────────────────────────────────────┤
│  WebActions (webActions.ts) ← the ONLY Playwright API access point  │
└─────────────────────────────────────────────────────────────────────┘
```

**Core principle:** each layer knows only the layer directly below it. A spec file never calls `page.click()`. A Page Object never calls `expect()`. These are hard rules, not conventions.

---

## Layer 1: WebActions

**File:** `core/webactions/webActions.ts`

WebActions is the single Playwright API adapter for the entire framework. No other file should import from `@playwright/test` for browser interactions.

### What it does

- Wraps every Playwright call in an Allure step with a standard prefix
- Centralizes timeout handling
- Provides consistent error messaging
- Makes the framework portable — swap Playwright for another tool by replacing this one file

### Step prefix taxonomy

Every method name in an Allure step starts with one of these prefixes:

| Prefix     | Use                                | Example                                             |
| ---------- | ---------------------------------- | --------------------------------------------------- |
| `[NAV]`    | Page navigation                    | `[NAV] Goto \| URL=/login \| Env=staging`           |
| `[ACT]`    | User interactions                  | `[ACT] Click \| Target=submitButton`                |
| `[WAIT]`   | Visibility/state checks            | `[WAIT] Visible \| Target=spinner \| Timeout=10.0s` |
| `[ASSERT]` | Assertions (assertions layer only) | `[ASSERT] URL is login page`                        |
| `[DATA]`   | Data extraction                    | `[DATA] Get hero heading text`                      |

### Available methods (summary)

| Method                                      | Category | Notes                                                       |
| ------------------------------------------- | -------- | ----------------------------------------------------------- |
| `navigateTo(url)`                           | NAV      | Waits for `domcontentloaded`                                |
| `click(selector, name?)`                    | ACT      | `force: true` by default                                    |
| `clickWithOverlayHandling(selector)`        | ACT      | Dismisses modals before click                               |
| `clickAndWait(selector)`                    | ACT      | Waits for `networkidle`                                     |
| `fill(selector, text, name?)`               | ACT      | Auto-masks sensitive values in steps                        |
| `hover(selector, name?)`                    | ACT      | —                                                           |
| `isVisible(selector)`                       | WAIT     | Returns `boolean`, no wait                                  |
| `waitForVisible(selector, timeout?, name?)` | WAIT     | Throws if not visible within timeout                        |
| `waitForLoad()`                             | WAIT     | Waits for `networkidle`                                     |
| `getText(selector)`                         | DATA     | Returns `string`                                            |
| `getInputValue(selector)`                   | DATA     | Returns `string`                                            |
| `getElementCount(selector)`                 | DATA     | Returns `number` (no wait — see below)                      |
| `getLocator(selector)`                      | DATA     | Returns `Locator` for assertions layer                      |
| `locator(selector)`                         | DATA     | Alias for `getLocator`                                      |
| `getAllElements(selector)`                  | DATA     | Returns `Locator[]` of all matching elements                |
| `expectUrl(url)`                            | ASSERT   | Exact URL match                                             |
| `expectVisible(selector)`                   | ASSERT   | —                                                           |
| `expectText(selector, text)`                | ASSERT   | Uses `toContainText`                                        |
| `evaluate(script, arg?)`                    | —        | Run JS in browser context                                   |
| `addInitScript(script)`                     | —        | Inject script before page load                              |
| `screenshot(path?)`                         | —        | Returns `Buffer`                                            |
| `wait(ms)`                                  | —        | Use sparingly — prefer `waitForVisible`                     |
| `waitForLoad()`                             | WAIT     | Waits for `networkidle`                                     |
| `waitForLoadState(state?)`                  | WAIT     | Waits for `load`, `domcontentloaded`, or `networkidle`      |
| `waitForSelector(selector, options?)`       | WAIT     | Waits for element in DOM (attached/visible/hidden/detached) |
| `waitForUrlMatching(pattern, timeout?)`     | WAIT     | Waits for URL to match a `RegExp`; returns `boolean`        |
| `goBack(options?)`                          | NAV      | Navigate back in browser history                            |
| `getCurrentUrl()`                           | DATA     | Returns current page URL as `string`                        |
| `updatePage(newPage)`                       | —        | Switch context to a new tab/window                          |
| `syncToLatestActivePage()`                  | —        | Re-attaches to last open page if current page was closed    |
| `scrollIntoView(selector, name?, timeout?)` | ACT      | Scrolls element into viewport                               |
| `handlePDFInteraction(clickAction)`         | ACT      | Handles PDF link clicks (download or popup)                 |
| `getPage()`                                 | —        | Returns raw `Page` — only for assertions layer              |

### Important gotcha: `getElementCount()` has no internal wait

`getElementCount()` is synchronous with the DOM at call time. If content loads asynchronously (lazy-load, SPA rendering), it will return `0` before the elements arrive.

```typescript
// ❌ WRONG — may return 0 on async-loaded content
const count = await webActions.getElementCount(".product-card");

// ✅ CORRECT — wait for first element, then count
await webActions.waitForVisible(".product-card");
const count = await webActions.getElementCount(".product-card");
```

---

## Layer 2: Page Objects

**Files:** `pageObjectsManagers/{platform}/{component}/{component}.page.ts`

Page Objects describe how to interact with a page in business-domain language. They hide Playwright details from the test layer.

### Mandatory pattern

```typescript
export class LoginPagePage {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async fillCredentials(email: string, password: string): Promise<void> {
    await allure.step("[ACT] Fill login credentials", async () => {
      await this.webActions.fill(loginPageSelectors.email, email, "email");
      await this.webActions.fill(
        loginPageSelectors.password,
        password,
        "password",
      );
    });
  }
}
```

### Rules

1. **Never access `page` directly** — all Playwright calls go through `this.webActions`
2. **Never hardcode selectors** — import from the `.selectors.ts` file
3. **Always wrap public methods in `allure.step()`** with the correct prefix
4. **Use `import type { Page }`** — type-only import since `Page` is passed to WebActions
5. **Method names are verbs** — `navigateTo`, `click`, `fill`, `get`, `is`

### What NOT to do

```typescript
// ❌ Direct page access — FORBIDDEN
async clickSubmit() {
  await this.page.click('.submit-btn');
}

// ❌ Inline selector — FORBIDDEN
async clickSubmit() {
  await this.webActions.click('.submit-btn');
}

// ❌ No Allure step — missing observability
async clickSubmit() {
  await this.webActions.click(loginSelectors.submit);
}
```

---

## Layer 3: Selectors

**Files:** `pageObjectsManagers/{platform}/{component}/{component}.selectors.ts`

Selectors are the only file that knows the DOM structure. When the UI changes, you update one file — not dozens of Page Objects or specs.

### Pattern

```typescript
export interface LoginPageSelectors {
  emailInput: string;
  passwordInput: string;
  submitButton: string;
  errorBanner: string;
}

export const loginPageSelectors: LoginPageSelectors = {
  emailInput: '[data-testid="email-input"]',
  passwordInput: '[data-testid="password-input"]',
  submitButton: '[data-testid="submit"]',
  errorBanner: ".login-error-message",
};
```

### Selector strategy (priority order)

| Priority | Strategy          | Example                                | Use when                                |
| -------- | ----------------- | -------------------------------------- | --------------------------------------- |
| 1        | `data-testid`     | `[data-testid="submit"]`               | Test IDs are available (best practice)  |
| 2        | ARIA role + label | `[role="button"][aria-label="Submit"]` | No test IDs, accessible elements        |
| 3        | Semantic HTML     | `input[type="email"]`                  | Form inputs with clear types            |
| 4        | Text content      | `button:text-is("Submit")`             | Unique visible text, stable wording     |
| 5        | CSS class         | `.submit-button`                       | Last resort — avoid dynamic class names |

Avoid: positional selectors (`nth-child`), XPath, attributes that are generated or change per build.

---

## Layer 4: Tests & Assertions

**Spec files:** `tests/{platform}/{component}/{component}.spec.ts`

Specs orchestrate the scenario. They import fixtures (not Page Objects directly), call POM methods, and delegate verification to Assertions.

```typescript
test.describe("Login — Validation", () => {
  test(
    "Valid credentials redirect to dashboard",
    { tag: [Tags.smoke] },
    async ({ loginPage, page }) => {
      await allure.story("Successful Login");
      const data = getLoginData();
      const assertions = new LoginPageAssertions(page);

      await loginPage.navigateToLogin();
      await loginPage.fillCredentials(data.email, data.password);
      await loginPage.clickSubmit();

      await assertions.expectUrlIsDashboard();
    },
  );
});
```

**Assertion files:** `tests/{platform}/{component}/{component}.assertions.ts`

Assertions are the only layer that receive `Page` directly (not through WebActions). They use Playwright's `expect()` API and wrap every check in `allure.step()`.

```typescript
export class LoginPageAssertions {
  constructor(private readonly page: Page) {}

  async expectUrlIsDashboard(): Promise<void> {
    await allure.step("[ASSERT] URL is dashboard", async () => {
      await expect(this.page).toHaveURL(/\/dashboard/);
    });
  }
}
```

**Naming convention:** `expect{What}{Condition}` — e.g., `expectNavbarVisible`, `expectErrorMessageContains`, `expectItemCount`.

---

## Fixtures

**Files:** `fixtures/{platform}/playwright.fixtures.ts`

Fixtures are the dependency injection container. They wire up Page Objects to the `test` function so specs receive fully initialized instances.

```typescript
export const test = base.extend<MyAppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPagePage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});
```

**Critical rule:** always import `test` from `fixtures/`, never from `@playwright/test`.

```typescript
// ✅ CORRECT
import { test } from "../../../fixtures/myapp/playwright.fixtures";

// ❌ WRONG
import { test } from "@playwright/test";
```

---

## Config Layer

### `config/environments.ts`

Defines one entry per environment (`production`, `staging`, `development`). Contains:

- `baseUrl` — the root URL
- `timeouts` — element, page load, modal
- `features` — feature flags (e.g., `cookieBanners: true`)

### `config/urls.ts`

Builds fully-resolved URLs from environment config. Every URL in the framework flows through here. No hardcoded URLs in Page Objects or specs.

### `config/entities.config.ts`

Parametrization for multi-instance scenarios (multi-tenant, multi-region, etc.). `getEntitiesForEnvironment()` returns only entities active in the current environment — the for-loop in parametrized tests becomes trivial:

```typescript
for (const entity of getEntitiesForEnvironment()) {
  test(
    `Feature works · ${entity.name}`,
    { tag: entity.tags },
    async ({ homePage }) => {
      // ...
    },
  );
}
```

---

## Component File Map

For every component you test, you will create exactly these files:

```text
pageObjectsManagers/{platform}/{component}/
├── {component}.selectors.ts    ← CSS selectors (typed interface + const object)
├── {component}.page.ts         ← Page Object (WebActions only, Allure steps)
└── {component}.types.ts        ← (optional) domain types, enums

tests/{platform}/{component}/
├── {component}.spec.ts         ← test scenarios (fixtures + Allure labels)
├── {component}.assertions.ts   ← expect() checks (Page directly + allure.step)
├── {component}.data.ts         ← expected values (env-aware, no hardcodes)
├── {component}.helpers.ts      ← (optional) non-POM utilities
└── {component}.flow.ts         ← (optional) multi-step reusable flows across specs
```

Use `npm run scaffold -- --component myPage --platform myapp` to generate all five mandatory files at once.

---

## Data Flow

A full test execution traces through all layers:

```text
spec.ts
  └─ fixture injects LoginPagePage
       └─ loginPage.fillCredentials(email, password)
            └─ allure.step('[ACT] Fill login credentials')
                 ├─ webActions.fill(selectors.email, email)
                 │    └─ page.locator(selector).fill(text)
                 └─ webActions.fill(selectors.password, password)
                      └─ page.locator(selector).fill(text)

  └─ assertions.expectUrlIsDashboard()
       └─ allure.step('[ASSERT] URL is dashboard')
            └─ expect(page).toHaveURL(/\/dashboard/)
```

Every step is visible in the Allure report. No black boxes.

---

## Flow Files (Advanced)

Create `{component}.flow.ts` when:

- A sequence of 3+ POM calls is reused across multiple spec files
- A flow is the unit of reuse, not a single interaction

```typescript
// tests/myapp/checkout/checkout.flow.ts
export async function completeCheckoutFlow(
  cartPage: CartPage,
  checkoutPage: CheckoutPage,
  data: CheckoutData,
): Promise<void> {
  await cartPage.clickProceedToCheckout();
  await checkoutPage.fillShippingAddress(data.address);
  await checkoutPage.selectPaymentMethod(data.payment);
  await checkoutPage.confirmOrder();
}
```

Flow files receive injected POMs — they never instantiate their own or access `page` directly.

---

## ADR Index

| ADR                                                     | Status   | Decision                                      |
| ------------------------------------------------------- | -------- | --------------------------------------------- |
| [ADR-0009](adrs/0009-page-object-architecture-rules.md) | Accepted | Four-layer architecture, WebActions-only rule |
