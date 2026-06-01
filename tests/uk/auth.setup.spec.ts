import { test } from "@playwright/test";
import { createContext } from "../../fixtures/shared/contextFactory";

const STATE_FILE = "tests/uk/state/uk-auth.json";
const BASE_URL = "https://stage-web.ocgtest.uk/";

// This setup test is intended to be run manually in headed mode.
// Complete the Cloudflare access flow and wait for the ODEON home page
// to become visible before the storage state is saved.

test("save manual UK authenticated storage state", async ({ browser }) => {
  const context = await createContext(browser, {
    baseURL: BASE_URL,
  });
  const page = await context.newPage();

  console.log(
    "Navigate through Cloudflare if required. Waiting up to 5 minutes for the authenticated home page.",
  );

  await page.goto("/", { waitUntil: "domcontentloaded" });

  await page.waitForSelector("h2:has-text(\"Top Films\")", {
    timeout: 300000,
  });

  await context.storageState({ path: STATE_FILE });
  await context.close();

  console.log(`Saved authenticated storage state to ${STATE_FILE}`);
});
