# Playwright Agentic Framework

A strongly-typed, AI-ready Playwright test automation framework designed for team forks and agentic AI-assisted development.

## Architecture

```text
Tests/Assertions → Page Objects → WebActions → Playwright API
```

Four strict layers — each with a single responsibility:

| Layer        | Files                              | Purpose                             |
| ------------ | ---------------------------------- | ----------------------------------- |
| Specs        | `tests/**/*.spec.ts`               | Orchestrate scenarios               |
| Assertions   | `tests/**/*.assertions.ts`         | `expect()` + Allure steps           |
| Page Objects | `pageObjectsManagers/**/*.page.ts` | Browser interactions via WebActions |
| WebActions   | `core/webactions/webActions.ts`    | **ONLY** Playwright API access      |

## Quick Start

```bash
npm install
npx playwright install
cp .env.example .env

# Run example tests against playwright.dev
npm run report:clean:results && npm test
```

## Project Structure

```text
config/              # Environment config, entity parametrization, URL builders
core/
  webactions/        # WebActions + Allure step helpers
  allure/            # Allure metadata enrichment
  tags/              # Tag registry (single source of truth)
  semaphore/         # File-lock for parallel workers
  consent/           # Cookie consent seed registry
fixtures/
  shared/            # Browser context factory
  example/           # Example platform fixtures (DI container)
pageObjectsManagers/
  example/           # Example platform Page Objects + selectors
tests/
  example/           # Example specs + assertions + data
scripts/             # CLI tools (scaffold)
docs/
  adrs/              # Architecture Decision Records
.github/
  copilot-instructions.md  # AI coding guidelines
  instructions/            # Layer-specific rules (auto-loaded by Copilot)
  agents/                  # Custom AI agent definitions
  skills/                  # Reusable AI skill instructions
```

## Key Commands

```bash
npm test                          # Run all tests
npm run test:example              # Run example platform tests
npm run test:example:staging      # Run against staging env
npm run report:clean:results      # Clean Allure results (run before tests)
npm run report                    # Generate Allure report
npm run scaffold -- --component myPage --platform example  # Scaffold new component
npm run typecheck                 # TypeScript type check
```

## Environment Variables

| Variable               | Default      | Description                                                |
| ---------------------- | ------------ | ---------------------------------------------------------- |
| `TEST_ENV`             | `production` | Target environment: `production`, `staging`, `development` |
| `ALLURE_TESTPLAN_PATH` | —            | Path to testplan.json for selective re-runs                |

Copy `.env.example` to `.env` and adjust as needed.

## Forking This Framework

To use this framework for your own application:

1. **Fork the repo** and clone locally

2. **Update `config/environments.ts`** — replace `exampleEnvironments` with your app's environments and URLs

3. **Update `config/entities.config.ts`** — replace `AVAILABLE_ENTITIES` with your test subjects (stores, markets, tenants, etc.)

4. **Update `config/urls.ts`** — replace `NavigationUrls` with your app's URL paths

5. **Scaffold your first component**:

   ```bash
   npm run scaffold -- --component homePage --platform myapp
   ```

6. **Register the fixture** in `fixtures/myapp/playwright.fixtures.ts`

7. **Write your tests** — follow the patterns in `tests/example/`

## Documentation

| Guide                                                         | Description                                                                   |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [GETTING_STARTED.md](docs/GETTING_STARTED.md)                 | Fork guide, environment setup, first test walkthrough, authenticated sessions |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md)                       | Deep dive into the 4-layer architecture, data flow, file map                  |
| [ALLURE_REPORTING.md](docs/ALLURE_REPORTING.md)               | Reporting workflow, labels, categories, selective re-runs                     |
| [AI_ASSISTED_DEVELOPMENT.md](docs/AI_ASSISTED_DEVELOPMENT.md) | Agents, skills, instruction files, continuous learning                        |
| [ADR-0009](docs/adrs/0009-page-object-architecture-rules.md)  | Architecture Decision Record for the layered design                           |

## Rules for AI Agents

- Page Objects use **WebActions only** — never `this.page` directly
- All selectors live in `*.selectors.ts` — no inline strings in POMs
- `test` is always imported from `fixtures/` — never from `@playwright/test`
- All `expect()` calls live in `*.assertions.ts` — not in `*.spec.ts`
- All tests require `epic`/`feature`/`story` Allure labels

Full rules: `.github/copilot-instructions.md`

## License

MIT
