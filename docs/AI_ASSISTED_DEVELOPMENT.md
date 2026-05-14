# AI-Assisted Development Guide

This framework is built for agentic AI development — it provides the AI with enough structure, context, and tools to generate correct code on the first attempt.

## How It Works

The `.github/` directory contains three layers of AI customization:

```text
.github/
├── copilot-instructions.md   ← global rules loaded in every AI conversation
├── instructions/             ← layer-specific rules (auto-loaded by file pattern)
├── agents/                   ← custom AI agent definitions (modes)
└── skills/                   ← reusable AI task playbooks (skills)
```

All three layers are compatible with **GitHub Copilot**, **VS Code Chat**, and other editors that support instruction files.

---

## Global Instructions (`copilot-instructions.md`)

The `copilot-instructions.md` file is loaded automatically by GitHub Copilot in every conversation within this workspace. It contains:

- Architecture rules (WebActions-only, selector separation, fixture injection)
- Allure 2 API reminders
- Planning protocol (when to plan vs. execute directly)
- Prohibitions (common mistakes the AI should never make)

Think of it as the AI's constitution for this project. When you fork the framework, update this file to describe your application's specific rules.

---

## Layer-Specific Instructions

The `instructions/` folder contains rule files that activate automatically when the AI edits a matching file type:

| Instruction file                      | Activates for                           |
| ------------------------------------- | --------------------------------------- |
| `page-objects.instructions.md`        | `pageObjectsManagers/**/*.page.ts`      |
| `selectors.instructions.md`           | `pageObjectsManagers/**/*.selectors.ts` |
| `test-specs.instructions.md`          | `tests/**/*.spec.ts`                    |
| `assertions.instructions.md`          | `tests/**/*.assertions.ts`              |
| `test-data.instructions.md`           | `tests/**/*.data.ts`                    |
| `config.instructions.md`              | `config/**`                             |
| `fixtures.instructions.md`            | `fixtures/**/*.ts`                      |
| `webactions.instructions.md`          | `core/webactions/**`                    |
| `context-engineering.instructions.md` | `**` (all files)                        |

These files ensure the AI always has the right rules in scope based on what it is editing, without requiring the user to remind it of the context.

To add rules for a new platform or component type, create a new `.instructions.md` file with an `applyTo` frontmatter field.

---

## Available Agents

Agents are specialized AI modes. Use them by selecting the agent in the VS Code Chat panel or by mentioning the agent name in a conversation.

| Agent                    | Purpose                                                 | Read-only? |
| ------------------------ | ------------------------------------------------------- | ---------- |
| `plan`                   | Analyze codebase, produce implementation plans          | ✅ Yes     |
| `implementation`         | Execute approved plans with full editing capability     | ❌ No      |
| `test-architect`         | Design test strategy, validate architecture compliance  | ✅ Yes     |
| `test-debugger`          | Diagnose failing tests from logs, traces, screenshots   | ✅ Yes     |
| `page-object-refactorer` | Migrate legacy POMs to WebActions-only pattern          | ❌ No      |
| `allure-specialist`      | Fix Allure labels, step taxonomy, report issues         | ❌ No      |
| `jsdoc-specialist`       | Audit and fill JSDoc coverage in WebActions and POMs    | ❌ No      |
| `docs-auditor`           | Audit documentation for staleness and gaps (Plan-First) | ✅ Yes     |
| `pr-reviewer`            | Senior code review with SOLID/DRY/security criteria     | ✅ Yes     |

### Agent conventions

- **Read-only agents** (`plan`, `test-debugger`, etc.) never edit files — they produce analysis and wait for approval
- **Plan-First agents** (`docs-auditor`, `jsdoc-specialist`) audit first, propose changes, then wait for approval before applying
- **Implementation agents** execute changes when given a clear task or approved plan

---

## Available Skills

Skills are reusable task playbooks. Invoke a skill by asking the AI to use it by name.

### `new-component`

Scaffold a complete component (5 files) in one command:

```text
Run the new-component skill for a "checkoutPage" component on the "myapp" platform
```

Or via CLI:

```bash
npm run scaffold -- --component checkoutPage --platform myapp
```

### `add-entity-config`

Add a new entity (region, tenant, store) to `config/entities.config.ts` with proper environment availability.

### `add-jsdoc`

Audit JSDoc coverage across WebActions and Page Objects. Detects missing docs, incomplete `@param`/`@returns` tags, and non-English text.

### `review-test-coverage`

Analyze test coverage across components. Identifies components without tests, tags with low coverage, and assertions missing `allure.step()` wrapping.

### `session-review`

End-of-session retrospective that captures discoveries (new gotchas, patterns that worked, framework behavior) and proposes updates to instruction files and memory files.

Activate at the end of any development or debugging session.

### `testplan`

Generate selective re-run plans from Allure results:

```bash
npm run testplan:failed   # re-run only failed tests
npm run testplan:smoke    # run only @smoke tagged tests
```

See [ALLURE_REPORTING.md](ALLURE_REPORTING.md#selective-re-runs-with-testplan) for the full workflow.

### `trace-analysis`

Analyze Playwright `trace.zip` files to diagnose failures at the DOM level. Requires the Playwright MCP server running.

---

## Planning Protocol

The AI follows a two-speed approach:

**Execute directly** when the task is:

- A single-file edit
- A quick lookup or explanation
- Intent is unambiguous

**Plan first, then wait for approval** when the task is:

- Multi-file changes
- Architectural decisions
- Ambiguous scope
- Unfamiliar domain

The plan format is:

```markdown
## Analysis

[What exists, what is needed, what is unclear]

## Plan

1. File/component affected — what changes
2. ...

## Questions (if any)

[Clarifying questions before proceeding]

## First Step

[First concrete action once approved]
```

You can explicitly trigger planning by tagging the `plan` agent.

---

## Adding AI Rules for Your Application

When you fork this framework, extend the AI customization to match your domain:

### Add a prohibition to `copilot-instructions.md`

If you discover the AI repeatedly makes the same mistake, add it to the `## Prohibitions` section:

```markdown
## Prohibitions (NEVER do unless explicitly asked)

- **Your new prohibition** — What it is and why it's forbidden
```

### Add an instruction for a new file pattern

Create `.github/instructions/my-platform.instructions.md`:

```markdown
---
applyTo: "pageObjectsManagers/myplatform/**,tests/myplatform/**"
---

# My Platform Rules

Specific rules for the My Platform component layer...
```

### Add a skill for a recurring task

Create `.github/skills/my-task/SKILL.md`:

```markdown
# Skill: my-task

## When to use

When the user asks to...

## Steps

1. ...
2. ...

## Output

What the skill produces
```

### Update the tag registry for your domain

Add platform and component tags to `core/tags/tagRegistry.ts`:

```typescript
export const PlatformTags = {
  web: "@web",
  mobile: "@mobile",
  api: "@api",
} as const;

export const ComponentTags = {
  checkout: "@checkout",
  dashboard: "@dashboard",
  onboarding: "@onboarding",
} as const;
```

---

## Continuous Learning

The framework includes a `session-review` skill that institutionalizes discoveries. After any debugging or implementation session:

1. Run the session-review skill
2. It surfaces: what failed, why, and what changed
3. Proposes concrete updates to instruction files, agent definitions, or README
4. User approves before any customization file is modified

This keeps the AI's knowledge current without manual maintenance.

---

## File Ownership Reference

| Concern                 | File                                     | Who maintains it                       |
| ----------------------- | ---------------------------------------- | -------------------------------------- |
| Global AI rules         | `.github/copilot-instructions.md`        | Team (evolves over time)               |
| Layer-specific AI rules | `.github/instructions/*.instructions.md` | Team                                   |
| Agent behavior          | `.github/agents/*.agent.md`              | Team                                   |
| Skill playbooks         | `.github/skills/*/SKILL.md`              | Team                                   |
| Architecture decisions  | `docs/adrs/*.md`                         | Team (add ADR for each major decision) |
| Tag vocabulary          | `core/tags/tagRegistry.ts`               | Team (add tags as needed)              |
| Selector maintenance    | `pageObjectsManagers/**/*.selectors.ts`  | Dev per component                      |
