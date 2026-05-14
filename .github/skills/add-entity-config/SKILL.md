# Skill: add-entity-config

Add a new entity to the parametrized test configuration.

## When to use

When onboarding a new test subject (market, tenant, store, region, etc.) to the test matrix.

## Steps

1. Open `config/entities.config.ts`

2. Add a new entry to `AVAILABLE_ENTITIES`:
```typescript
{
  name: 'Berlin Store',
  identifier: 'berlin-store',
  tags: ['@berlin', '@germany'],
  availableInEnvironments: ['production', 'staging'],
  isDefault: false,
},
```

3. If the new entity needs a Page Object method for selection/navigation, add it to the relevant POM

4. Verify tests pick it up:
```bash
# Dry run to see what will run
npx playwright test --list
```

## Fields reference

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Display name in test reports |
| `identifier` | string | Kebab-case unique key |
| `tags` | string[] | Playwright tags for filtering |
| `availableInEnvironments` | string[] | Which environments to include it in |
| `isDefault` | boolean? | Use as default for single-run smoke tests |

## Environment filtering

Entities are automatically filtered by the current `TEST_ENV`:

```bash
TEST_ENV=staging npm test  # Only entities with 'staging' in availableInEnvironments
TEST_ENV=production npm test  # Only production entities
```
