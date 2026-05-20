import { expect, Page, Locator } from "@playwright/test";
import { allure } from "allure-playwright";
import { step, mask, truncate } from "./steps";

/**
 * WebActions provides a unified, abstracted interface for all Playwright browser interactions.
 * This is the ONLY layer that should directly access the Playwright API, ensuring consistency
 * and maintainability across the entire test automation framework.
 *
 * Features:
 * - Overlay and modal management
 * - Robust element interaction with wait strategies
 * - Screenshot and debugging capabilities
 * - Consistent error handling and reporting
 * - Allure 2 step integration for enhanced reporting
 *
 * @example
 * ```typescript
 * const webActions = new WebActions(page);
 * await webActions.click('.submit-button', 'submitButton');
 * const isVisible = await webActions.isVisible('.navbar');
 * ```
 *
 * @since 1.0.0
 */
export class WebActions {
  readonly page: Page;

  /**
   * Creates a new WebActions instance with the provided page context.
   *
   * @param {Page} page - Playwright Page object for browser interactions
   *
   * @example
   * ```typescript
   * const webActions = new WebActions(page);
   * ```
   *
   * @since 1.0.0
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Gets the underlying Page instance for assertions that require direct Page access.
   * This is allowed in ADR-0009 for test assertions only.
   */
  getPage(): Page {
    return this.page;
  }

  /**
   * Get the current page URL.
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Press a key using the keyboard.
   *
   * @param {string} key - Key to press, e.g. 'Escape' or 'Enter'
   */
  async press(key: string): Promise<void> {
    await step(`[ACT] Press key | Key=${key}`, async () => {
      await this.page.keyboard.press(key);
    });
  }

  /**
   * Clear the value of an input field.
   *
   * @param {string} selector - CSS selector for the input field
   * @param {string} [targetName] - Optional logical name for Allure reporting
   */
  async clear(selector: string, targetName?: string): Promise<void> {
    const target = targetName || selector;
    await step(`[ACT] Clear | Target=${target}`, async () => {
      await this.page.locator(selector).fill("");
    });
  }

  /**
   * Get the current page title.
   */
  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get the current page URL.
   */
  async getPageUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Get all elements matching the selector as an array of Locators.
   * Alias for getAllElements.
   */
  async getElements(selector: string): Promise<Locator[]> {
    return await this.getAllElements(selector);
  }

  /**
   * Updates the page context to a new page (used for handling new tabs/windows).
   *
   * @param {Page} newPage - The new page to switch context to
   *
   * @example
   * ```typescript
   * const pagePromise = page.context().waitForEvent('page');
   * await button.click();
   * const newTab = await pagePromise;
   * webActions.updatePage(newTab);
   * ```
   *
   * @since 1.1.0
   */
  updatePage(newPage: Page): void {
    (this as { page: Page }).page = newPage;
  }

  /**
   * If current page is closed, switch context to the latest active page.
   */
  async syncToLatestActivePage(): Promise<void> {
    if (!this.page.isClosed()) {
      return;
    }

    const activePages = this.page
      .context()
      .pages()
      .filter((openPage) => !openPage.isClosed());

    if (activePages.length === 0) {
      throw new Error("No active page available in browser context");
    }

    this.updatePage(activePages[activePages.length - 1]);
  }

  /**
   * Wait for URL matching a regex pattern.
   *
   * @param pattern - Regular expression to match against the current URL
   * @param timeout - Maximum wait time in milliseconds (default: 30000)
   * @returns True if URL matched within timeout, false otherwise
   */
  async waitForUrlMatching(pattern: RegExp, timeout = 30000): Promise<boolean> {
    try {
      await this.page.waitForURL((url) => pattern.test(url.toString()), {
        timeout,
      });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Navigates to the specified URL.
   * Automatically creates Allure step: [NAV] Goto | URL=... | Env=...
   *
   * @param {string} url - The target URL to navigate to
   * @returns {Promise<void>} Resolves when navigation is complete
   *
   * @throws {Error} When navigation fails or times out
   *
   * @example
   * ```typescript
   * await webActions.navigateTo('https://playwright.dev/docs/intro');
   * // Allure step: "[NAV] Goto | URL=/docs/intro | Env=production"
   * ```
   *
   * @since 1.0.0
   */
  async navigateTo(url: string): Promise<void> {
    const env = process.env.TEST_ENV || "production";
    const urlPath = this.extractPath(url);

    await step(`[NAV] Goto | URL=${urlPath} | Env=${env}`, async () => {
      await this.page.goto(url, { waitUntil: "domcontentloaded" });
    });
  }

  /**
   * Performs a standard click action on an element identified by CSS selector.
   * Automatically creates Allure step: [ACT] Click | Target=...
   *
   * @param {string} selector - CSS selector for the target element
   * @param {string} [targetName] - Optional logical name from selectors file (e.g., 'loginButton')
   * @returns {Promise<void>} Resolves when click action is complete
   *
   * @throws {Error} When element is not found or not clickable
   *
   * @example
   * ```typescript
   * await webActions.click(this.selectors.getStartedButton, 'getStartedButton');
   * // Allure step: "[ACT] Click | Target=getStartedButton"
   * ```
   *
   * @since 1.0.0
   */
  async click(selector: string, targetName?: string): Promise<void> {
    const target = targetName || selector;
    await step(`[ACT] Click | Target=${target}`, async () => {
      await this.page.locator(selector).click({ force: true });
    });
  }

  /**
   * Performs a click action with intelligent overlay detection and handling.
   * Automatically creates Allure step: [ACT] Click (with overlay handling) | Target=...
   *
   * @param {string} selector - CSS selector for the target element
   * @param {string} [targetName] - Optional logical name from selectors file
   * @returns {Promise<void>} Resolves when click action is complete and overlays are handled
   *
   * @example
   * ```typescript
   * await webActions.clickWithOverlayHandling(this.selectors.navLink, 'navLink');
   * ```
   *
   * @since 1.0.0
   */
  async clickWithOverlayHandling(
    selector: string,
    targetName?: string,
  ): Promise<void> {
    const target = targetName || selector;
    await step(
      `[ACT] Click (with overlay handling) | Target=${target}`,
      async () => {
        await this.page.locator(selector).waitFor({ state: "visible" });

        const overlaySelectors = [
          ".modal-backdrop",
          ".overlay",
          '[role="dialog"]',
          '[class*="fixed"][class*="z-"]',
        ];

        for (const overlaySelector of overlaySelectors) {
          try {
            const overlay = this.page.locator(overlaySelector).first();
            if (await overlay.isVisible({ timeout: 1000 })) {
              await overlay.click({ timeout: 2000 });
              await this.page.waitForTimeout(500);
            }
          } catch {
            // Continue if overlay selector doesn't exist or can't be clicked
          }
        }

        await this.page.locator(selector).click({ force: true });
      },
    );
  }

  /**
   * Click on an element and wait for network to be idle.
   * Automatically creates Allure step: [ACT] Click and wait | Target=...
   *
   * @param {string} selector - CSS selector for the target element
   * @param {string} [targetName] - Optional logical name from selectors file
   *
   * @example
   * ```typescript
   * await webActions.clickAndWait(this.selectors.submitButton, 'submitButton');
   * ```
   */
  async clickAndWait(selector: string, targetName?: string): Promise<void> {
    const target = targetName || selector;
    await step(`[ACT] Click and wait | Target=${target}`, async () => {
      await this.page.locator(selector).click();
      await this.page.waitForLoadState("networkidle");
    });
  }

  /**
   * Fill text into an input field with automatic masking for sensitive data.
   * Automatically creates Allure step: [ACT] Fill | Field=... | Value=••••
   *
   * @param {string} selector - CSS selector for the input field
   * @param {string} text - Text to fill
   * @param {string} [fieldName] - Optional logical name from selectors file
   *
   * @example
   * ```typescript
   * await webActions.fill(this.selectors.searchInput, 'playwright', 'searchInput');
   * // Allure step: "[ACT] Fill | Field=searchInput | Value=••••ight"
   * ```
   */
  async fill(
    selector: string,
    text: string,
    fieldName?: string,
  ): Promise<void> {
    const field = fieldName || selector;
    const displayValue = mask(truncate(text, 80));

    await step(
      `[ACT] Fill | Field=${field} | Value=${displayValue}`,
      async () => {
        await this.page.locator(selector).fill(text);
      },
    );
  }

  /**
   * Get text content from an element.
   *
   * @param {string} selector - CSS selector for the target element
   * @returns {Promise<string>} Text content of the element, or empty string if null
   *
   * @example
   * ```typescript
   * const heading = await webActions.getText('.hero-title');
   * ```
   */
  async getText(selector: string | Locator): Promise<string> {
    if (typeof selector === "string") {
      return (await this.page.locator(selector).textContent()) || "";
    }
    return (await selector.textContent()) || "";
  }

  /**
   * Get the value of an input field.
   *
   * @param {string} selector - CSS selector for the input element
   * @returns {Promise<string>} Current value of the input field
   *
   * @example
   * ```typescript
   * const value = await webActions.getInputValue('[data-testid="search"]');
   * ```
   */
  async getInputValue(selector: string): Promise<string> {
    return await this.page.locator(selector).inputValue();
  }

  /**
   * Check if an element is currently visible in the DOM.
   * Returns immediately without waiting — use `waitForVisible` for async-loaded content.
   *
   * @param {string} selector - CSS selector for the target element
   * @returns {Promise<boolean>} True if the element is visible, false otherwise
   *
   * @example
   * ```typescript
   * const menuOpen = await webActions.isVisible('.mobile-nav');
   * if (menuOpen) await webActions.click('.mobile-nav-close');
   * ```
   */
  async isVisible(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isVisible();
  }

  /**
   * Wait for an element to be visible.
   * Automatically creates Allure step: [WAIT] Visible | Target=... | Timeout=...
   *
   * @param {string} selector - CSS selector for the element
   * @param {number} [timeout] - Optional timeout in milliseconds (default: 30000)
   * @param {string} [targetName] - Optional logical name from selectors file
   *
   * @example
   * ```typescript
   * await webActions.waitForVisible(this.selectors.heroTitle, 10000, 'heroTitle');
   * // Allure step: "[WAIT] Visible | Target=heroTitle | Timeout=10.0s"
   * ```
   */
  async waitForVisible(
    selector: string,
    timeout?: number,
    targetName?: string,
  ): Promise<void> {
    const target = targetName || selector;
    const timeoutMs = timeout || 30000;
    const timeoutSec = (timeoutMs / 1000).toFixed(1);

    await step(
      `[WAIT] Visible | Target=${target} | Timeout=${timeoutSec}s`,
      async () => {
        try {
          await this.page.locator(selector).waitFor({
            state: "visible",
            timeout: timeoutMs,
          });
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : String(error);
          if (
            errorMessage?.includes(
              "Target page, context or browser has been closed",
            )
          ) {
            throw new Error(
              `Page was closed while waiting for ${target}. This may indicate an unexpected navigation or redirect.`,
            );
          }
          throw error;
        }
      },
    );
  }

  /**
   * Get the count of elements matching a selector.
   * ⚠️ Has no internal wait — returns 0 if content has not loaded yet.
   * For async-loaded content, call `waitForVisible` first.
   *
   * @param {string} selector - CSS selector for the target elements
   * @returns {Promise<number>} Number of matching elements in the DOM
   *
   * @example
   * ```typescript
   * await webActions.waitForVisible('.product-card');
   * const count = await webActions.getElementCount('.product-card');
   * ```
   */
  async getElementCount(selector: string): Promise<number> {
    return await this.page.locator(selector).count();
  }

  /**
   * Hover over an element.
   * Automatically creates Allure step: [ACT] Hover | Target=...
   *
   * @param {string} selector - CSS selector for the element
   * @param {string} [targetName] - Optional logical name from selectors file
   */
  async hover(selector: string, targetName?: string): Promise<void> {
    const target = targetName || selector;
    await step(`[ACT] Hover | Target=${target}`, async () => {
      await this.page.locator(selector).hover();
    });
  }

  /**
   * Wait for page to reach `networkidle` state (no network requests for 500ms).
   *
   * @returns {Promise<void>} Resolves when network is idle
   *
   * @example
   * ```typescript
   * await webActions.click('.load-more');
   * await webActions.waitForLoad();
   * ```
   */
  async waitForLoad(): Promise<void> {
    await this.page.waitForLoadState("networkidle");
  }

  /**
   * Wait for a specific load state.
   *
   * @param state - The load state to wait for
   */
  async waitForLoadState(
    state: "load" | "domcontentloaded" | "networkidle" = "networkidle",
  ): Promise<void> {
    await this.page.waitForLoadState(state);
  }

  /**
   * Assert the page URL equals the expected value.
   *
   * @param {string} expectedUrl - The full URL the page should have
   * @returns {Promise<void>} Resolves if URL matches; throws assertion error otherwise
   *
   * @example
   * ```typescript
   * await webActions.expectUrl('https://playwright.dev/docs/intro');
   * ```
   */
  async expectUrl(expectedUrl: string): Promise<void> {
    await expect(this.page).toHaveURL(expectedUrl);
  }

  /**
   * Assert an element is visible in the DOM.
   *
   * @param {string} selector - CSS selector for the target element
   * @returns {Promise<void>} Resolves if element is visible; throws assertion error otherwise
   *
   * @example
   * ```typescript
   * await webActions.expectVisible('[data-testid="success-banner"]');
   * ```
   */
  async expectVisible(selector: string): Promise<void> {
    await expect(this.page.locator(selector)).toBeVisible();
  }

  /**
   * Assert an element contains the expected text (substring match).
   *
   * @param {string} selector - CSS selector for the target element
   * @param {string} expectedText - Text that the element should contain
   * @returns {Promise<void>} Resolves if text is found; throws assertion error otherwise
   *
   * @example
   * ```typescript
   * await webActions.expectText('.page-title', 'Getting Started');
   * ```
   */
  async expectText(selector: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(selector)).toContainText(expectedText);
  }

  /**
   * Get a Playwright `Locator` for an element.
   * Intended for use in the assertions layer where direct `expect(locator)` calls are needed.
   *
   * @param {string} selector - CSS selector for the target element
   * @returns {Locator} Playwright Locator instance
   *
   * @example
   * ```typescript
   * const locator = webActions.getLocator('[data-testid="title"]');
   * await expect(locator).toHaveText('Welcome');
   * ```
   */
  getLocator(selector: string): Locator {
    return this.page.locator(selector);
  }

  /**
   * Alias for `getLocator`. Returns a Playwright `Locator` for an element.
   *
   * @param {string} selector - CSS selector for the target element
   * @returns {Locator} Playwright Locator instance
   */
  locator(selector: string): Locator {
    return this.page.locator(selector);
  }

  /**
   * Take a screenshot of the current page.
   *
   * @param {string} [path] - Optional file path to save the screenshot to disk
   * @returns {Promise<Buffer>} Screenshot as a `Buffer`
   *
   * @example
   * ```typescript
   * const buffer = await webActions.screenshot();
   * await webActions.screenshot('./debug/snapshot.png');
   * ```
   */
  async screenshot(path?: string): Promise<Buffer> {
    return await this.page.screenshot({ path });
  }

  /**
   * Wait for a specific time in milliseconds.
   */
  async wait(milliseconds: number): Promise<void> {
    await this.page.waitForTimeout(milliseconds);
  }

  /**
   * Add script to be evaluated before page loads.
   *
   * @param script - Function to be executed in browser context before page load
   */
  async addInitScript(script: () => unknown | string): Promise<void> {
    await this.page.addInitScript(script);
  }

  /**
   * Execute JavaScript code in the browser context and return the result.
   *
   * @param script - Function to be executed in browser context
   * @param arg - Optional argument to pass to the script
   * @returns Result returned by the script
   */
  async evaluate<T>(
    script: (arg?: unknown) => T | Promise<T>,
    arg?: unknown,
  ): Promise<T> {
    return await this.page.evaluate(script, arg);
  }

  /**
   * Wait for element to be available in DOM.
   */
  async waitForSelector(
    selector: string,
    options?: {
      timeout?: number;
      state?: "attached" | "detached" | "visible" | "hidden";
    },
  ): Promise<void> {
    await this.page.waitForSelector(selector, {
      timeout: options?.timeout,
      state: options?.state || "visible",
    });
  }

  /**
   * Navigate back in browser history.
   * Automatically creates Allure step: [NAV] Go back | WaitUntil=...
   *
   * @param options - Navigation options
   */
  async goBack(options?: {
    waitUntil?: "load" | "domcontentloaded" | "networkidle" | "commit";
    timeout?: number;
  }): Promise<void> {
    const waitUntil = options?.waitUntil ?? "domcontentloaded";
    const timeout = options?.timeout;
    await step(`[NAV] Go back | WaitUntil=${waitUntil}`, async () => {
      await this.page.goBack({ waitUntil, timeout });
    });
  }

  /**
   * Get all elements matching the selector as an array of Locators.
   *
   * @param {string} selector - CSS selector for the target elements
   * @returns {Promise<Locator[]>} Array of Playwright Locator instances
   *
   * @example
   * ```typescript
   * const items = await webActions.getAllElements('.list-item');
   * for (const item of items) { ... }
   * ```
   */
  async getAllElements(selector: string): Promise<Locator[]> {
    return await this.page.locator(selector).all();
  }

  /**
   * Scroll element into view if needed.
   *
   * @param selector - CSS selector for the element
   * @param targetName - Optional logical name for Allure reporting
   * @param timeout - Optional timeout in milliseconds
   */
  async scrollIntoView(
    selector: string,
    targetName?: string,
    timeout?: number,
  ): Promise<void> {
    const target = targetName || selector;
    await step(`[ACT] Scroll into view | Target=${target}`, async () => {
      await this.page
        .locator(selector)
        .scrollIntoViewIfNeeded({ timeout: timeout ?? 10000 });
    });
  }

  /**
   * Handle PDF link interactions that may result in download or popup.
   *
   * @param clickAction - Function that performs the click
   * @returns Object with download or popup (one will be null)
   */
  async handlePDFInteraction(
    clickAction: () => Promise<void>,
  ): Promise<{ download: unknown | null; popup: Page | null }> {
    const downloadPromise = this.page
      .waitForEvent("download")
      .catch(() => null);
    const popupPromise = this.page
      .context()
      .waitForEvent("page")
      .catch(() => null);

    const clickPromise = clickAction();

    const [download, popup] = await Promise.all([
      downloadPromise,
      popupPromise,
      clickPromise,
    ]);

    return { download, popup };
  }

  /**
   * Apply consent cookies for a given URL before navigation.
   * Automatically creates Allure step: [DATA] Apply consent seeds | Host=...
   *
   * @param {string} url - Target URL to apply consent cookies for
   * @returns {Promise<void>} Resolves when cookies are applied (or skipped if no seeds)
   */
  async applyConsentSeedsFor(url: string): Promise<void> {
    const host = this.extractHostname(url);

    await step(`[DATA] Apply consent seeds | Host=${host}`, async () => {
      const { getConsentSeedsFor } = await import("../consent/consentSeeds");
      const seeds = getConsentSeedsFor(url);

      if (!seeds || seeds.length === 0) {
        await allure.parameter("Status", "No seeds configured for this host");
        return;
      }

      try {
        const playwrightCookies = seeds.map((seed) => ({
          name: seed.name,
          value: seed.value,
          domain: seed.domain,
          path: seed.path,
          expires: seed.expires,
          httpOnly: seed.httpOnly,
          secure: seed.secure,
          sameSite: seed.sameSite as "Strict" | "Lax" | "None",
        }));

        await this.page.context().addCookies(playwrightCookies);
        await allure.parameter("Status", `Seeds applied (${seeds.length})`);
      } catch (error) {
        await allure.parameter("Status", "Failed to apply seeds");
        throw new Error(`Failed to apply consent seeds for ${url}: ${error}`);
      }
    });
  }

  /**
   * Navigate to URL with automatic consent seed application.
   *
   * @param {string} url - The target URL to navigate to
   */
  async navigateToWithConsent(url: string): Promise<void> {
    await this.applyConsentSeedsFor(url);
    await this.navigateTo(url);
  }

  /**
   * Helper: extract hostname from URL or return as-is if already a hostname.
   */
  private extractHostname(urlOrHostname: string): string {
    try {
      return new URL(urlOrHostname).hostname;
    } catch {
      return urlOrHostname;
    }
  }

  /**
   * Helper: extract path from URL for cleaner Allure steps.
   */
  private extractPath(url: string): string {
    try {
      const parsed = new URL(url);
      return parsed.pathname + parsed.search;
    } catch {
      return url;
    }
  }
}
