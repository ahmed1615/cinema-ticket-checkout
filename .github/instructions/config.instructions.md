---
applyTo: 'config/**'
---

# Config Layer Rules

## Interfaces

The `EnvironmentConfig` interface is the contract for all environments. Do not modify it without updating all implementing objects.

## Patterns

### Adding a new environment

```typescript
// In config/environments.ts
export const myAppEnvironments = {
  production: { baseUrl: 'https://my-app.com', ... },
  staging: { baseUrl: 'https://staging.my-app.com', ... },
} as const satisfies Record<string, EnvironmentConfig>;

export type MyAppEnvironment = keyof typeof myAppEnvironments;

export function getMyAppConfig(env?: string): EnvironmentConfig {
  const currentEnv = (env || process.env.TEST_ENV || 'production') as MyAppEnvironment;
  return myAppEnvironments[currentEnv];
}
```

### Adding a URL builder

```typescript
// In config/urls.ts
export function getMyAppUrls(env?: string): NavigationUrls {
  const { baseUrl } = getMyAppConfig(env);
  return {
    home: baseUrl,
    docs: `${baseUrl}/docs`,
    // ...
  };
}
```

### Adding entities

```typescript
// In config/entities.config.ts
export const AVAILABLE_ENTITIES: EntityConfig[] = [
  {
    name: 'Paris Branch',
    identifier: 'paris',
    tags: ['@paris', '@france'],
    availableInEnvironments: ['production', 'staging'],
    isDefault: false,
  },
];
```

## Rules

1. **Never** hardcode environment-specific values outside `config/`
2. All URL builders must accept an optional `env?: string` parameter
3. Export all public types and functions from `config/index.ts`
4. Use `as const satisfies Record<string, EnvironmentConfig>` for environment maps — enables both autocomplete and type validation
