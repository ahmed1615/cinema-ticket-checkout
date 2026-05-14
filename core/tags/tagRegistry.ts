/**
 * Tag Registry — Single source of truth for all test tags.
 *
 * Usage:
 *   import { Tags } from '../../core/tags/tagRegistry';
 *   test('...', { tag: [Tags.smoke, Tags.navigation] }, async () => { ... });
 *
 * Benefits:
 * - Autocomplete in IDE
 * - Compile-time validation (typos caught immediately)
 * - Single place to discover all available tags
 * - `npx playwright test --grep "@smoke"` still works (values are plain strings)
 *
 * CUSTOMIZATION: Add your platform and component tags below.
 * The generic tags (Priority, Type, Environment) are ready to use as-is.
 */

// ─── Priority & Speed ────────────────────────────────────────────────
export const PriorityTags = {
  smoke: "@smoke",
  critical: "@critical",
  fast: "@fast",
  medium: "@medium",
  slow: "@slow",
  high: "@high",
} as const;

// ─── Test Type ───────────────────────────────────────────────────────
export const TypeTags = {
  regression: "@regression",
  e2e: "@e2e",
  display: "@display",
  navigation: "@navigation",
  validation: "@validation",
  schema: "@schema",
  seo: "@seo",
  accessibility: "@accessibility",
} as const;

// ─── Platform (customize for your app) ──────────────────────────────
// Add your platform tags here, e.g.:
// export const PlatformTags = {
//   web: '@web',
//   mobile: '@mobile',
//   api: '@api',
// } as const;
export const PlatformTags = {
  example: "@example",
} as const;

// ─── Component (customize for your app) ─────────────────────────────
// Add your component tags here, e.g.:
// export const ComponentTags = {
//   navbar: '@navbar',
//   checkout: '@checkout',
//   login: '@login',
// } as const;
export const ComponentTags = {
  homepage: "@homepage",
  navbar: "@navbar",
  footer: "@footer",
  login: "@login",
  signup: "@signup",
} as const;

// ─── Environment Status ──────────────────────────────────────────────
export const EnvTags = {
  stagingPass: "@staging-pass",
  stagingFail: "@staging-fail",
  fixTest: "@fix-test",
} as const;

// ─── Merged flat namespace for convenience ───────────────────────────
export const Tags = {
  ...PriorityTags,
  ...TypeTags,
  ...PlatformTags,
  ...ComponentTags,
  ...EnvTags,
} as const;

/** Union of all valid tag values */
export type Tag = (typeof Tags)[keyof typeof Tags];

/**
 * Helper to build an issue tag from a ticket ID.
 * @example issueTag('PROJ-1234') // '@PROJ-1234'
 */
export function issueTag(ticketId: string): string {
  return `@${ticketId}`;
}
