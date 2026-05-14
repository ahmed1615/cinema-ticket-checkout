# Skill: add-jsdoc

Audit and add JSDoc documentation to WebActions and Page Object files.

## When to use this skill

- Documenting a new WebActions method
- Fixing incomplete `@param`/`@returns` tags
- Ensuring all public methods are documented

## Files in scope

- `core/webactions/webActions.ts`
- `pageObjectsManagers/**/*.page.ts`

## Pattern

```typescript
/**
 * Clicks an element identified by the given selector.
 *
 * @param selector - CSS selector targeting the element to click
 * @param options - Optional click options (force, timeout)
 */
async click(selector: string, options?: ClickOptions): Promise<void> {
```

## Required tags

| Method type | Required tags |
|-------------|--------------|
| void method | `@param` for each param |
| returns value | `@param` + `@returns` |
| can throw | `@param` + `@returns` + `@throws` |

## Workflow (always Plan-First)

1. Audit the target file
2. List all methods missing or with incomplete JSDoc
3. **Show the proposed changes and wait for approval**
4. Apply approved changes only

## Rules

- English only — no Spanish
- `@param name - description` format (dash separator)
- Keep descriptions concise — one sentence per tag
- Do not add JSDoc to private methods or internal helpers
