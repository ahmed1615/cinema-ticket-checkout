# Skill: session-review

Post-session retrospective that turns discoveries into persistent improvements.

## When to use

Activation word: `/session-review`

Use at the end of any debugging, implementation, or investigation session.

## Process

1. **Review what happened** — analyze the conversation/work done
2. **Identify lessons** — what failed, why, what worked
3. **Categorize discoveries**:
   - New gotchas to add to `copilot-instructions.md`
   - Patterns to add to `.github/instructions/*.md`
   - Notes to add to `/memories/playwright-patterns.md`
4. **Propose updates** — present concrete text additions
5. **Wait for approval** — never auto-apply

## Output format

For each discovery:

```
## Discovery: [Brief title]
**What happened**: [Description]
**Root cause**: [Why it happened]
**Fix/Pattern**: [What to do instead]
**Where to document**: [File path]
**Proposed addition**:
[Exact text to add]
```

## Categories to check

- Playwright API gotchas (timing, async, skip behavior)
- Architecture violations found during review
- Environment-specific behaviors
- Test data patterns that proved reliable
- Agent/skill instructions that could be improved
