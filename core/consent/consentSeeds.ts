/**
 * Consent Seeds Registry
 *
 * Resolves cookie consent entries for pre-seeding browsers to avoid GDPR/cookie
 * banners during tests. Register your app's consent cookies here to skip the
 * banner interaction entirely.
 *
 * How to get the cookie values:
 * 1. Open your app in a real browser
 * 2. Accept cookies
 * 3. Open DevTools → Application → Cookies
 * 4. Copy the consent cookie name/value/domain
 * 5. Add an entry to CONSENT_SEEDS below
 *
 * @see docs/adrs/0014-cookie-consent-persistence-with-storage-state.md
 */

/**
 * Consent Cookie structure compatible with Playwright's BrowserContext.addCookies()
 */
export interface ConsentCookie {
  name: string;
  value: string;
  domain: string;
  path: string;
  expires: number;
  httpOnly: boolean;
  secure: boolean;
  sameSite: "Strict" | "Lax" | "None";
}

/**
 * Registry of consent cookies keyed by hostname.
 *
 * Add entries for each domain your app uses.
 * Key: hostname (e.g., 'www.your-app.com')
 * Value: array of ConsentCookie objects
 *
 * @example
 * ```typescript
 * const CONSENT_SEEDS: Record<string, ConsentCookie[]> = {
 *   'www.your-app.com': [
 *     {
 *       name: 'cookie_consent',
 *       value: 'accepted',
 *       domain: '.your-app.com',
 *       path: '/',
 *       expires: Math.floor(Date.now() / 1000) + 365 * 24 * 60 * 60,
 *       httpOnly: false,
 *       secure: true,
 *       sameSite: 'Lax',
 *     },
 *   ],
 * };
 * ```
 */
const CONSENT_SEEDS: Record<string, ConsentCookie[]> = {
  // Add your app's consent cookies here:
  // 'www.your-app.com': [
  //   {
  //     name: 'cookie_consent',
  //     value: 'accepted',
  //     domain: '.your-app.com',
  //     path: '/',
  //     expires: Math.floor(Date.now() / 1000) + 365 * 24 * 60 * 60,
  //     httpOnly: false,
  //     secure: true,
  //     sameSite: 'Lax',
  //   },
  // ],
};

/**
 * Get consent cookies for a given URL.
 *
 * @param url - Full URL or hostname
 * @returns Consent cookies array, or empty array if no seeds configured for this host
 */
export function getConsentSeedsFor(url: string): ConsentCookie[] {
  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    hostname = url;
  }

  return CONSENT_SEEDS[hostname] ?? [];
}
