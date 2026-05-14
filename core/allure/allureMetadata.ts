/**
 * Shared Allure metadata utilities for test enrichment.
 *
 * Provides DRY functions to infer severity from Playwright tags,
 * auto-link issue tickets from story strings, and mirror tags
 * into Allure's tag system for report filtering.
 *
 * Usage in spec files:
 * ```ts
 * import { enrichTestMetadata } from '../../core/allure/allureMetadata';
 *
 * test.beforeEach(async ({}, testInfo) => {
 *   await enrichTestMetadata(testInfo);
 * });
 * ```
 */

import { allure } from "allure-playwright";
import type { TestInfo } from "@playwright/test";

/** Allure severity levels (Allure 2) */
type AllureSeverity = "blocker" | "critical" | "normal" | "minor" | "trivial";

/**
 * Maps Playwright tags to Allure severity levels.
 * First match wins — order matters (most severe first).
 */
const TAG_SEVERITY_MAP: ReadonlyArray<{
  tag: string;
  severity: AllureSeverity;
}> = [
  { tag: "@critical", severity: "blocker" },
  { tag: "@smoke", severity: "critical" },
  { tag: "@e2e", severity: "critical" },
  { tag: "@regression", severity: "normal" },
  { tag: "@fast", severity: "normal" },
  { tag: "@medium", severity: "normal" },
  { tag: "@low-priority", severity: "minor" },
];

const DEFAULT_SEVERITY: AllureSeverity = "normal";

/**
 * Regex to match Playwright tags that look like issue keys (e.g. "@PROJ-123", "@TKT-456").
 * Customize to match your project's issue key format.
 */
const TAG_ISSUE_KEY_REGEX = /^@([A-Z]+-\d+)$/;

/**
 * Infers Allure severity from an array of Playwright tags.
 * Returns the severity of the first matching tag (most severe wins).
 */
export function inferSeverityFromTags(tags: readonly string[]): AllureSeverity {
  for (const mapping of TAG_SEVERITY_MAP) {
    if (tags.includes(mapping.tag)) {
      return mapping.severity;
    }
  }
  return DEFAULT_SEVERITY;
}

/**
 * Enriches the current test with Allure metadata inferred from TestInfo:
 * - Severity (from tags)
 * - Allure tags (mirrors Playwright tags for report filtering)
 * - Owner (default: 'QA Team')
 * - TMS links (auto-extracted from issue-key tags → clickable links in report)
 *
 * Call this in test.beforeEach() to apply to all tests in a describe block.
 *
 * @param testInfo - Playwright TestInfo object (from test.beforeEach)
 * @param owner - Optional owner name shown in Allure report (default: 'QA Team')
 * @param issueBaseUrl - Optional base URL for issue links (e.g. 'https://jira.example.com/browse/')
 */
export async function enrichTestMetadata(
  testInfo: TestInfo,
  owner: string = "QA Team",
  issueBaseUrl?: string,
): Promise<void> {
  const tags = testInfo.tags;

  await allure.severity(inferSeverityFromTags(tags));

  if (tags.length > 0) {
    await allure.tags(...tags);
  }

  await allure.owner(owner);

  if (issueBaseUrl) {
    for (const tag of tags) {
      const match = TAG_ISSUE_KEY_REGEX.exec(tag);
      if (match) {
        await allure.tms(
          match[1],
          `${issueBaseUrl.replace(/\/$/, "")}/${match[1]}`,
        );
      }
    }
  }
}
