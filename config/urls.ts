/**
 * URL Builder — centralizes all navigation paths for the app.
 *
 * HOW TO CUSTOMIZE:
 * 1. Rename `NavigationUrls` to match your domain (e.g., `ShopUrls`)
 * 2. Replace the URL paths in `getExampleUrls()` with your app's routes
 * 3. Add new URL sections as needed (e.g., `api`, `admin`, `checkout`)
 *
 * Rule: No hardcoded URLs in spec files or Page Objects.
 * Every URL must flow through these builders.
 */

import { getExampleConfig } from "./environments";

/**
 * Navigation URL collection for the application under test.
 * All values are fully resolved absolute URLs.
 */
export interface NavigationUrls {
  /** Application root */
  home: string;
  /** Documentation / getting started section */
  docs: string;
  /** API reference section */
  api: string;
  /** Community / blog section */
  community: string;
}

/**
 * Build navigation URLs for the example platform.
 *
 * @param env - Optional environment override. Defaults to TEST_ENV or 'production'
 * @returns NavigationUrls with fully resolved URLs for the environment
 *
 * @example
 * ```typescript
 * const urls = getExampleUrls();
 * await webActions.navigateTo(urls.docs);
 *
 * const stagingUrls = getExampleUrls('staging');
 * ```
 */
export function getExampleUrls(env?: string): NavigationUrls {
  const { baseUrl } = getExampleConfig(env);

  return {
    home: baseUrl,
    docs: `${baseUrl}/docs/intro`,
    api: `${baseUrl}/docs/api/class-playwright`,
    community: `${baseUrl}/community/welcome`,
  };
}
