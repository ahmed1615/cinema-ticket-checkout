---
applyTo: 'tests/**/*.data.ts'
---

# Test Data Rules

## Pattern

```typescript
export interface MyComponentData {
  url: string;
  expectedTitle: string;
}

export function getMyComponentData(env?: string): MyComponentData {
  const { baseUrl } = getExampleConfig(env);
  return {
    url: `${baseUrl}/my-path`,
    expectedTitle: 'My Component',
  };
}
```

## Rules

1. **Never** hardcode URLs — always use `getExampleConfig(env)` from `config/environments.ts`
2. **Always** export a `get{ComponentName}Data(env?: string)` function
3. **Always** define a `{ComponentName}Data` interface for the return type
4. Test data is **read-only** — never mutate it inside tests
5. Environment-specific expected values belong here, not in spec files

## When to use test data files

- Expected URLs that vary by environment
- Expected text/titles that are stable across runs
- Test input data (form values, search terms)
- Threshold values for numeric assertions

## What NOT to put in data files

- Dynamic runtime values (timestamps, random IDs) — generate inline in tests
- Selectors — those belong in `*.selectors.ts`
- Navigation logic — that belongs in Page Objects
