# Getting Started

Complete guide from cloning the framework to running your first test against your own application.

## Prerequisites

- **Node.js** ≥ 18 (LTS recommended)
- **npm** ≥ 9
- **Git**
- A text editor with TypeScript support (VS Code recommended)

---

## 1. Fork & Clone

1. Fork this repository on GitHub
1. Clone your fork:

```bash
git clone https://github.com/your-org/your-framework-name.git
cd your-framework-name
```

1. Install dependencies:

```bash
npm install
npx playwright install
```

1. Copy the example env file:

```bash
cp .env.example .env
```

---

## 2. Run the Example Tests

Before touching any code, verify everything works out of the box:

```bash
npm run report:clean:results && npm test
```

You should see 3 tests pass against `playwright.dev`. These are your reference implementation — keep them working as you add your own code.

To generate the full Allure report:

```bash
npm run report
```

---

## 3. Adapt the Framework to Your Application

Follow these steps in order. Each step is small and independently verifiable.

### Step 1 — Update Environment Config

Edit `config/environments.ts`. Replace the `exampleEnvironments` object with your app's environments:

```typescript
export const myAppEnvironments = {
  production: {
    baseUrl: "https://www.my-app.com",
    locale: "en-US",
    timeouts: { pageLoad: 30000, element: 10000, modal: 15000 },
    features: {
      analytics: true,
      promotionalModals: false,
      cookieBanners: true,
    },
  },
  staging: {
    baseUrl: "https://staging.my-app.com",
    // ...
  },
};
```

Update `getExampleConfig()` → rename to `getMyAppConfig()` and update the environment mapping.

### Step 2 — Update URL Builders

Edit `config/urls.ts`. Replace `NavigationUrls` with your app's URL structure:

```typescript
export interface MyAppUrls {
  home: string;
  login: string;
  dashboard: string;
  // add all top-level sections
}

export function getMyAppUrls(env?: string): MyAppUrls {
  const { baseUrl } = getMyAppConfig(env);
  return {
    home: baseUrl,
    login: `${baseUrl}/login`,
    dashboard: `${baseUrl}/dashboard`,
  };
}
```

### Step 3 — Update Entity Config (Optional)

If your app has parametrized test subjects (multi-tenant, multi-region, multi-store), edit `config/entities.config.ts`:

```typescript
export const AVAILABLE_ENTITIES: EntityConfig[] = [
  {
    name: "Europe Region",
    identifier: "eu",
    tags: ["@eu"],
    availableInEnvironments: ["production", "staging"],
    isDefault: true,
  },
  {
    name: "US Region",
    identifier: "us",
    tags: ["@us"],
    availableInEnvironments: ["staging"],
  },
];
```

If your app doesn't need entity parametrization, leave the default `Example` entity as-is.

### Step 4 — Scaffold Your First Component

Use the built-in CLI to generate all 5 layer files at once:

```bash
npm run scaffold -- --component loginPage --platform myapp
```

This creates:

```text
pageObjectsManagers/myapp/loginPage/
├── loginPage.selectors.ts     ← fill in your CSS selectors
└── loginPage.page.ts          ← fill in your browser interactions

tests/myapp/loginPage/
├── loginPage.data.ts          ← fill in expected values
├── loginPage.assertions.ts    ← fill in expect() checks
└── loginPage.spec.ts          ← write your test scenarios
```

Preview without writing to disk:

```bash
npm run scaffold -- --component loginPage --platform myapp --dry-run
```

### Step 5 — Fill in the Selectors

Open `pageObjectsManagers/myapp/loginPage/loginPage.selectors.ts` and add your real CSS selectors:

```typescript
export const loginPageSelectors: LoginPageSelectors = {
  emailInput: '[data-testid="email-input"]',
  passwordInput: '[data-testid="password-input"]',
  submitButton: '[data-testid="login-submit"]',
  errorMessage: ".login-error",
};
```

**Selector priority:**

1. `data-testid` attributes (most stable)
1. ARIA roles: `[role="button"]`, `aria-label`
1. Semantic HTML: `input[type="email"]`
1. CSS classes as a last resort (avoid if they can change)

### Step 6 — Implement the Page Object

Open `pageObjectsManagers/myapp/loginPage/loginPage.page.ts` and implement the methods:

```typescript
async fillEmail(email: string): Promise<void> {
  await allure.step('[ACT] Fill email', async () => {
    await this.webActions.fill(loginPageSelectors.emailInput, email, 'emailInput');
  });
}

async clickSubmit(): Promise<void> {
  await allure.step('[ACT] Click submit', async () => {
    await this.webActions.click(loginPageSelectors.submitButton, 'submitButton');
  });
}
```

See [ARCHITECTURE.md](ARCHITECTURE.md) for the full step prefix taxonomy.

### Step 7 — Register the Fixture

Create `fixtures/myapp/playwright.fixtures.ts` (copy from `fixtures/example/playwright.fixtures.ts` and adapt):

```typescript
import { LoginPagePage } from "../../pageObjectsManagers/myapp/loginPage/loginPage.page";

type MyAppFixtures = {
  loginPage: LoginPagePage;
};

export const test = base.extend<MyAppFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPagePage(page);
    await use(loginPage);
  },
});
```

### Step 8 — Register the Project in playwright.config.ts

Add a project entry in `playwright.config.ts`:

```typescript
{
  name: 'My App',
  testDir: './tests/myapp',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: process.env.BASE_URL || 'https://www.my-app.com',
  },
},
```

Add an npm script:

```json
"test:myapp": "npx playwright test --project='My App'"
```

### Step 9 — Write Your First Test

Open `tests/myapp/loginPage/loginPage.spec.ts` and write a test:

```typescript
import { test } from "../../../fixtures/myapp/playwright.fixtures";

test.beforeEach(async ({}, testInfo) => {
  await allure.epic("My App");
  await allure.feature("Login");
  await enrichTestMetadata(testInfo);
});

test.describe("Login — Validation", () => {
  test(
    "Valid credentials navigate to dashboard",
    { tag: [Tags.smoke] },
    async ({ loginPage, page }) => {
      await allure.story("Successful Login");
      const assertions = new LoginPageAssertions(page);

      await loginPage.navigateToLogin();
      await loginPage.fillEmail("user@example.com");
      await loginPage.fillPassword("password123");
      await loginPage.clickSubmit();

      await assertions.expectUrlIsDashboard();
    },
  );
});
```

Run your new test:

```bash
npm run report:clean:results && npx playwright test --project="My App"
```

---

## 4. Authenticated Tests (Optional)

If your app requires login, use storage state to avoid logging in on every test:

1. Create a setup spec `tests/myapp/auth.setup.ts`:

```typescript
import { test as setup } from "@playwright/test";
import { createContext } from "../../fixtures/shared/contextFactory";

const AUTH_FILE = "state/myapp-auth.json";

setup("authenticate", async ({ browser }) => {
  const context = await createContext(browser);
  const page = await context.newPage();

  await page.goto("https://www.my-app.com/login");
  await page.fill('[data-testid="email-input"]', process.env.TEST_EMAIL!);
  await page.fill('[data-testid="password-input"]', process.env.TEST_PASSWORD!);
  await page.click('[data-testid="login-submit"]');
  await page.waitForURL("**/dashboard");

  await context.storageState({ path: AUTH_FILE });
  await context.close();
});
```

1. Add credentials to `.env`:

```dotenv
TEST_EMAIL=your-test@email.com
TEST_PASSWORD=your-test-password
```

1. Use the storage state in your fixture:

```typescript
context: async ({ browser }, use) => {
  const context = await createContext(browser, {
    storageStatePath: 'state/myapp-auth.json',
  });
  await use(context);
  await context.close();
},
```

1. Add a setup project in `playwright.config.ts`:

```typescript
{ name: 'setup', testMatch: '**/auth.setup.ts' },
{
  name: 'My App — Authenticated',
  testDir: './tests/myapp',
  dependencies: ['setup'],
  use: { storageState: 'state/myapp-auth.json' },
},
```

---

## 5. Cookie Consent Banners (Optional)

If your app has a GDPR cookie banner, pre-seed the consent cookies to skip it:

1. Accept cookies in a real browser session
1. Open DevTools → Application → Cookies, copy the consent cookie
1. Add an entry to `core/consent/consentSeeds.ts`:

```typescript
const CONSENT_SEEDS: Record<string, ConsentCookie[]> = {
  "www.my-app.com": [
    {
      name: "cookie_consent",
      value: "accepted",
      domain: "www.my-app.com",
      path: "/",
      expires: Math.floor(Date.now() / 1000) + 365 * 24 * 3600,
      httpOnly: false,
      secure: true,
      sameSite: "Lax",
    },
  ],
};
```

1. Call `webActions.applyConsentSeedsFor(url)` in your Page Object's navigate method.

---

## Next Steps

- Read [ARCHITECTURE.md](ARCHITECTURE.md) for the full architecture guide
- Read [ALLURE_REPORTING.md](ALLURE_REPORTING.md) for the reporting workflow
- Read [AI_ASSISTED_DEVELOPMENT.md](AI_ASSISTED_DEVELOPMENT.md) to leverage AI agents and skills
- Check `docs/adrs/` for Architecture Decision Records
