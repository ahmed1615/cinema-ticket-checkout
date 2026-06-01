/**
 * Environment configuration for your application.
 *
 * HOW TO CUSTOMIZE:
 * 1. Rename `exampleEnvironments` to match your app (e.g., `myAppEnvironments`)
 * 2. Replace the URLs with your actual environment URLs
 * 3. Update `ExampleEnvironment` type alias accordingly
 * 4. Export a `getMyAppConfig()` function following the same pattern
 *
 * The `EnvironmentConfig` interface is the contract — keep it as-is.
 */

export interface EnvironmentConfig {
  /** Base URL for the application under test */
  baseUrl: string;
  /** API base URL (optional) */
  apiBaseUrl?: string;
  /** Region/locale identifier (e.g., 'en', 'es', 'fr') */
  region?: string;
  /** Locale string (e.g., 'en-US', 'es-ES') */
  locale?: string;
  /** Timeout configurations in milliseconds */
  timeouts: {
    pageLoad: number;
    element: number;
    modal: number;
  };
  /** Feature flags for the environment */
  features: {
    /** Whether analytics tracking is active */
    analytics: boolean;
    /** Whether promotional modals are expected */
    promotionalModals: boolean;
    /** Whether GDPR cookie banners are present */
    cookieBanners: boolean;
  };
}

/**
 * Example environment configurations.
 *
 * Points to playwright.dev as a always-available, auth-free reference.
 * Replace these with your actual application URLs.
 */
export const exampleEnvironments = {
  production: {
    baseUrl: "https://odeon.co.uk/",
    region: "en",
    locale: "en-US",
    timeouts: {
      pageLoad: 30000,
      element: 10000,
      modal: 15000,
    },
    features: {
      analytics: false,
      promotionalModals: false,
      cookieBanners: false,
    },
  },
  preprod: {
    baseUrl: "https://preprod-web.ocgtest.es/",
    region: "es",
    locale: "es-ES",
    timeouts: {
      pageLoad: 30000,
      element: 10000,
      modal: 15000,
    },
    features: {
      analytics: false,
      promotionalModals: false,
      cookieBanners: true,
    },
  },
  preprodSpain: {
    baseUrl: "https://preprod-web.ocgtest.es/",
    region: "es",
    locale: "es-ES",
    timeouts: {
      pageLoad: 30000,
      element: 10000,
      modal: 15000,
    },
    features: {
      analytics: false,
      promotionalModals: false,
      cookieBanners: true,
    },
  },
  preprodUK: {
    baseUrl: "https://preprod-web.ocgtest.uk/", // we don't have access yet
    region: "en",
    locale: "en-GB",
    timeouts: {
      pageLoad: 30000,
      element: 10000,
      modal: 15000,
    },
    features: {
      analytics: false,
      promotionalModals: false,
      cookieBanners: true,
    },
  },
  stageUK: {
    baseUrl: "https://stage-web.ocgtest.uk/",
    region: "en",
    locale: "en-GB",
    timeouts: {
      pageLoad: 30000,
      element: 10000,
      modal: 15000,
    },
    features: {
      analytics: false,
      promotionalModals: false,
      cookieBanners: true,
    },
  },
  staging: {
    baseUrl: "https://staging.your-app.com", 
    region: "en",
    locale: "en-US",
    timeouts: {
      pageLoad: 30000,
      element: 10000,
      modal: 15000,
    },
    features: {
      analytics: false,
      promotionalModals: false,
      cookieBanners: true,
    },
  },
  development: {
    baseUrl: "http://localhost:3000", // replace with your local dev URL
    region: "en",
    locale: "en-US",
    timeouts: {
      pageLoad: 30000,
      element: 10000,
      modal: 15000,
    },
    features: {
      analytics: false,
      promotionalModals: false,
      cookieBanners: false,
    },
  },
} as const satisfies Record<string, EnvironmentConfig>;

/** Valid environment names for this configuration */
export type ExampleEnvironment = keyof typeof exampleEnvironments;

/**
 * Get environment configuration for the example/default platform.
 *
 * @param env - Environment name. Defaults to TEST_ENV env var or 'production'
 * @returns EnvironmentConfig for the requested environment
 *
 * @example
 * ```typescript
 * const config = getExampleConfig(); // uses TEST_ENV or 'production'
 * const stagingConfig = getExampleConfig('staging');
 * ```
 */
export function getExampleConfig(env?: string): EnvironmentConfig {
  const currentEnv = (env ||
    process.env.TEST_ENV ||
    "preprod") as ExampleEnvironment;

  if (!(currentEnv in exampleEnvironments)) {
    const validEnvs = Object.keys(exampleEnvironments).join(", ");
    throw new Error(
      `Unknown environment: '${currentEnv}'. Valid values: ${validEnvs}`,
    );
  }

  return exampleEnvironments[currentEnv];
}
