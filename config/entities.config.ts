/**
 * Entities Configuration — parametrized test subjects.
 *
 * "Entity" is the generic term for whatever your app tests in a parametrized way.
 * Examples: cinemas, stores, regions, tenants, brands, markets, etc.
 *
 * HOW TO CUSTOMIZE:
 * 1. Rename `EntityConfig` if your domain has a better term (e.g., `StoreConfig`)
 * 2. Replace `AVAILABLE_ENTITIES` data with your real test subjects
 * 3. Rename exported functions to match (e.g., `getStoresForEnvironment`)
 * 4. Update the `identifier` field — it maps to your Page Object method name
 *    (e.g., 'selectOasizCinema' → 'selectParisBranch')
 *
 * This config is the ONLY place that lists which entities are tested in which env.
 * All spec files read from here via `getEntitiesForEnvironment()`.
 */

/**
 * Configuration for a single testable entity (e.g., a store, cinema, market, tenant).
 */
export interface EntityConfig {
  /** Display name used in test names and Allure reports */
  name: string;
  /** Unique string identifier — maps to a Page Object method or data key */
  identifier: string;
  /** Playwright tags applied to all tests for this entity */
  tags: string[];
  /** Environments where this entity is available and should be tested */
  availableInEnvironments: string[];
  /** Mark as default for single-run smoke tests */
  isDefault?: boolean;
}

/**
 * All testable entities across environments.
 *
 * @example Add a new entity:
 * ```typescript
 * {
 *   name: 'Paris Branch',
 *   identifier: 'paris-branch',
 *   tags: ['@paris'],
 *   availableInEnvironments: ['production', 'staging'],
 * }
 * ```
 */
export const AVAILABLE_ENTITIES: EntityConfig[] = [
  {
    name: "Example",
    identifier: "example",
    tags: ["@example"],
    availableInEnvironments: ["production", "staging", "development"],
    isDefault: true,
  },
];

/**
 * Get entities available for the current (or specified) environment.
 *
 * @param env - Optional environment override. Defaults to TEST_ENV or 'production'
 * @returns Array of entity configurations available in the specified environment
 *
 * @example
 * ```typescript
 * // In a spec file:
 * for (const entity of getEntitiesForEnvironment()) {
 *   test(`Home Page · Display · All elements — ${entity.name}`, async () => { ... });
 * }
 * ```
 */
export function getEntitiesForEnvironment(env?: string): EntityConfig[] {
  const currentEnv = env || process.env.TEST_ENV || "production";
  return AVAILABLE_ENTITIES.filter((entity) =>
    entity.availableInEnvironments.includes(currentEnv),
  );
}

/**
 * Get the default entity to use for tests that don't need parametrized runs
 * (e.g., smoke tests or single-run checks).
 *
 * @param env - Optional environment override
 * @returns The default entity config for the environment
 * @throws Error if no entities are configured for the environment
 */
export function getDefaultEntity(env?: string): EntityConfig {
  const available = getEntitiesForEnvironment(env);

  if (available.length === 0) {
    const currentEnv = env || process.env.TEST_ENV || "production";
    throw new Error(
      `No entities configured for environment: '${currentEnv}'. ` +
        "Add entries to AVAILABLE_ENTITIES in config/entities.config.ts",
    );
  }

  return available.find((e) => e.isDefault) ?? available[0];
}
