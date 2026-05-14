# Skill: review-test-coverage

Analyze test coverage across components and identify gaps.

## When to use

- Evaluating coverage health before a release
- Finding untested components
- Planning what tests to write next
- Reviewing test quality per component

## Analysis steps

1. **Inventory** — list all components in `pageObjectsManagers/` and cross-reference with `tests/`
2. **Coverage map** — for each component, count: spec files, assertions files, data files
3. **Gap analysis** — identify components with missing layers
4. **Quality check** — verify each spec has Allure labels and parametrization

## Output format

```
## Coverage Report

### ✅ Complete components
- `homePage` — spec + assertions + data + selectors + POM

### ⚠️ Partial components
- `searchPage` — spec exists but no assertions.ts

### ❌ Missing tests
- `footerLinks` — POM exists, no tests at all

## Recommendations
1. [Priority action]
2. ...
```

## Filtering

You can scope the analysis:
- By platform: `pageObjectsManagers/example/`
- By tag: `@smoke` tests only
- By component: single component deep-dive
