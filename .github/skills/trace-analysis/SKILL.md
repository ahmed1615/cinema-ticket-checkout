# Skill: trace-analysis

Analyze Playwright trace.zip files to diagnose test failures.

## When to use

- Test is failing with a confusing error message
- Screenshot shows an unexpected page
- Timeout errors without clear cause

## Accessing traces

Playwright traces are saved to `.allure/playwright-artifacts/` when tests fail.

```bash
npx playwright show-trace .allure/playwright-artifacts/<trace-file>.zip
```

## What to look for

### Network tab
- 4xx/5xx responses indicating server errors
- Blocked requests (CORS, auth errors)
- Slow responses causing timeouts

### Actions tab
- Last successful action before failure
- Which selector was being waited for
- Timing between actions (long gaps = async issues)

### Console tab
- JavaScript errors in the page
- Warning messages from the app

### Screenshots
- What the page looked like at time of failure
- Is the browser on the expected page?
- Are expected elements visible?

## Common patterns

| Error | What to check in trace |
|-------|----------------------|
| `Timeout waiting for locator` | Screenshot — is the element visible? Network — did the page load? |
| `Navigation failed` | Network tab — was there a redirect? |
| `Element not found` | Screenshots — is browser on the right page? |
| `Unexpected page title` | Actions tab — which navigation ran last |

## Automated analysis

Ask the test-debugger agent to analyze a trace:

```
@test-debugger Analyze the trace at .allure/playwright-artifacts/trace-xyz.zip
The test was trying to click the checkout button but timed out.
```
