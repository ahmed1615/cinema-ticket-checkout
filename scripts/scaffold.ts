#!/usr/bin/env node
/**
 * Component Scaffold CLI
 *
 * Generates a complete component scaffold following the layered architecture:
 *   ✅ pageObjectsManagers/{platform}/{component}/{component}.selectors.ts
 *   ✅ pageObjectsManagers/{platform}/{component}/{component}.page.ts
 *   ✅ tests/{platform}/{component}/{component}.data.ts
 *   ✅ tests/{platform}/{component}/{component}.assertions.ts
 *   ✅ tests/{platform}/{component}/{component}.spec.ts
 *
 * Usage:
 *   npm run scaffold -- --component myPage --platform example
 *   node --import tsx/esm scripts/scaffold.ts --component myPage --platform example
 *
 * Options:
 *   --component  Component name in camelCase (e.g., loginPage, checkoutForm)
 *   --platform   Platform name in camelCase (e.g., example, myApp)
 *   --dry-run    Preview generated files without writing to disk
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// ─── Argument Parsing ────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const getArg = (flag: string): string | undefined => {
  const idx = args.indexOf(flag);
  return idx >= 0 ? args[idx + 1] : undefined;
};
const hasFlag = (flag: string): boolean => args.includes(flag);

const rawComponent = getArg("--component");
const rawPlatform = getArg("--platform") ?? "example";
const isDryRun = hasFlag("--dry-run");

if (!rawComponent) {
  console.error("❌ Missing required --component argument");
  console.error(
    "   Usage: npm run scaffold -- --component myPage --platform example",
  );
  process.exit(1);
}

// ─── Name Normalization ──────────────────────────────────────────────────────

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const componentCamel = rawComponent; // e.g., "loginPage"
const componentPascal = capitalize(rawComponent); // e.g., "LoginPage"
const platformCamel = rawPlatform; // e.g., "example"

// ─── File Templates ──────────────────────────────────────────────────────────

const selectorsContent = `
export interface ${componentPascal}Selectors {
  // Add your selectors here
  root: string;
}

export const ${componentCamel}Selectors: ${componentPascal}Selectors = {
  root: '[data-testid="${componentCamel}"]',
};
`.trimStart();

const pageContent = `import type { Page } from '@playwright/test';
import { allure } from 'allure-playwright';
import { WebActions } from '../../../core/webactions/webActions';
import { ${componentCamel}Selectors } from './${componentCamel}.selectors';

export class ${componentPascal}Page {
  private readonly webActions: WebActions;

  constructor(page: Page) {
    this.webActions = new WebActions(page);
  }

  async navigateTo(url: string): Promise<void> {
    await allure.step('[NAV] Navigate to ${componentPascal}', async () => {
      await this.webActions.navigateTo(url);
    });
  }

  async isRootVisible(): Promise<boolean> {
    return await allure.step('[WAIT] Check root visibility', async () => {
      return await this.webActions.isVisible(${componentCamel}Selectors.root);
    });
  }
}
`;

const dataContent = `import { getExampleConfig } from '../../../config/environments';

export interface ${componentPascal}Data {
  url: string;
}

export function get${componentPascal}Data(env?: string): ${componentPascal}Data {
  const { baseUrl } = getExampleConfig(env);
  return {
    url: \`\${baseUrl}/${componentCamel}\`,
  };
}
`;

const assertionsContent = `import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { allure } from 'allure-playwright';
import type { ${componentPascal}Data } from './${componentCamel}.data';

export class ${componentPascal}Assertions {
  constructor(private readonly page: Page) {}

  async expectUrlMatches(data: ${componentPascal}Data): Promise<void> {
    await allure.step('[ASSERT] URL matches expected', async () => {
      await expect(this.page).toHaveURL(data.url);
    });
  }
}
`;

const specContent = `import { allure } from 'allure-playwright';
import { test } from '../../../fixtures/${platformCamel}/playwright.fixtures';
import { ${componentPascal}Assertions } from './${componentCamel}.assertions';
import { get${componentPascal}Data } from './${componentCamel}.data';
import { Tags } from '../../../core/tags/tagRegistry';
import { enrichTestMetadata } from '../../../core/allure/allureMetadata';

test.beforeEach(async ({}, testInfo) => {
  await allure.epic('${capitalize(platformCamel)} Platform');
  await allure.feature('${componentPascal}');
  await enrichTestMetadata(testInfo);
});

test.describe('${componentPascal} — Display', () => {
  test(
    'All elements are visible',
    { tag: [Tags.smoke, Tags.display] },
    async ({ ${componentCamel}, page }) => {
      await allure.story('Structural Display');
      const data = get${componentPascal}Data();
      const assertions = new ${componentPascal}Assertions(page);

      await ${componentCamel}.navigateTo(data.url);

      await assertions.expectUrlMatches(data);
    }
  );
});
`;

// ─── File Map ────────────────────────────────────────────────────────────────

const files: { relativePath: string; content: string }[] = [
  {
    relativePath: `pageObjectsManagers/${platformCamel}/${componentCamel}/${componentCamel}.selectors.ts`,
    content: selectorsContent,
  },
  {
    relativePath: `pageObjectsManagers/${platformCamel}/${componentCamel}/${componentCamel}.page.ts`,
    content: pageContent,
  },
  {
    relativePath: `tests/${platformCamel}/${componentCamel}/${componentCamel}.data.ts`,
    content: dataContent,
  },
  {
    relativePath: `tests/${platformCamel}/${componentCamel}/${componentCamel}.assertions.ts`,
    content: assertionsContent,
  },
  {
    relativePath: `tests/${platformCamel}/${componentCamel}/${componentCamel}.spec.ts`,
    content: specContent,
  },
];

// ─── Write Files ─────────────────────────────────────────────────────────────

console.log(
  `\n🏗  Scaffolding component: ${componentPascal} (platform: ${platformCamel})`,
);
if (isDryRun) {
  console.log("   (dry-run mode — no files will be written)\n");
}

for (const { relativePath, content } of files) {
  const fullPath = path.join(ROOT, relativePath);
  console.log(`  📄 ${relativePath}`);

  if (!isDryRun) {
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    if (fs.existsSync(fullPath)) {
      console.log(`     ⚠️  Already exists — skipped`);
    } else {
      fs.writeFileSync(fullPath, content, "utf-8");
    }
  }
}

console.log(
  isDryRun
    ? "\n✅ Dry run complete — no files written."
    : `\n✅ Scaffold complete! Add a fixture for '${componentCamel}' in fixtures/${platformCamel}/playwright.fixtures.ts`,
);
