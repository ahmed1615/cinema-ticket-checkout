/**
 * Browser Context Factory
 *
 * Creates Playwright browser contexts with standard configuration.
 * Extend this when you need custom context options (storage state, viewport, locale, etc.).
 *
 * If your app has authentication, add storage state support here:
 * @see docs/adrs/0015-authenticated-state-persistence.md
 */

import type { Browser, BrowserContext } from "@playwright/test";

export interface CreateContextOptions {
  /**
   * Path to a storage state file (cookies + localStorage).
   * Used to resume authenticated sessions without re-logging in.
   * @see https://playwright.dev/docs/auth
   */
  storageStatePath?: string;
  /** Browser viewport size (default: 1280x720) */
  viewport?: { width: number; height: number };
  /** Browser locale (default: from EnvironmentConfig or 'en-US') */
  locale?: string;
  /** Base URL for the context */
  baseURL?: string;
}

/**
 * Creates a configured browser context for test isolation.
 *
 * @param browser - Playwright Browser instance (injected from fixture)
 * @param options - Optional context configuration
 * @returns A ready-to-use BrowserContext
 *
 * @example
 * ```typescript
 * // Basic context
 * const context = await createContext(browser);
 *
 * // Authenticated context
 * const context = await createContext(browser, {
 *   storageStatePath: 'state/auth.json',
 * });
 * ```
 */
export async function createContext(
  browser: Browser,
  options: CreateContextOptions = {},
): Promise<BrowserContext> {
  const { storageStatePath, viewport, locale, baseURL } = options;

  const context = await browser.newContext({
    viewport: viewport ?? { width: 1280, height: 720 },
    locale: locale ?? "en-US",
    baseURL: baseURL,
    ...(storageStatePath ? { storageState: storageStatePath } : {}),
  });

  return context;
}
