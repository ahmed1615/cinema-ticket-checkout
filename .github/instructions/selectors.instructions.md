---
applyTo: 'pageObjectsManagers/**/*.selectors.ts'
---

# Selector File Rules

## Pattern

Every selector file must export:
1. A **TypeScript interface** describing the selector shape
2. A **const object** implementing that interface

```typescript
export interface MyComponentSelectors {
  submitButton: string;
  emailInput: string;
  errorMessage: string;
}

export const myComponentSelectors: MyComponentSelectors = {
  submitButton: '[data-testid="submit-btn"]',
  emailInput: '[data-testid="email-input"]',
  errorMessage: '.error-message',
};
```

## Selector Priority (most to least preferred)

1. `[data-testid="..."]` — Test-specific attributes (best, request from dev if missing)
2. `role` + accessible name: `role=button[name="Submit"]`
3. ARIA labels: `[aria-label="Close dialog"]`
4. Semantic HTML: `h1`, `nav`, `footer`
5. CSS classes (stable utility classes only — not generated ones like `abc_xyz`)
6. XPath / position-based: **avoid**

## Rules

- **Never** use generated class names (e.g., `getStarted_Sjon` is fragile — prefer data-testid)
- **Never** put selectors directly in Page Object methods
- **Never** use XPath unless there is no viable CSS alternative
- **One file per component** — do not share selector files between components
- Selector names should describe the element purpose, not its visual appearance:
  - ✅ `submitButton`, `searchInput`, `errorMessage`
  - ❌ `bigRedButton`, `topRightIcon`, `thirdItem`
