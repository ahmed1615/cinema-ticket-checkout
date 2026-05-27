/**
 * Promotions Page Tests
 *
 * Tests for the promotions/offers landing page functionality.
 */

import { allure } from "allure-playwright";
import { enrichTestMetadata } from "../../../core/allure/allureMetadata";
import { Tags } from "../../../core/tags/tagRegistry";
import { test } from "../../../fixtures/example/playwright.fixtures";
import { PromotionsPageAssertions } from "./promotions.assertions";
import { getPromotionsPageData } from "./promotions.data";

test.beforeEach(async ({ }, testInfo) => {
    await allure.epic("Playwright Agentic Framework");
    await allure.feature("Promotions");
    await enrichTestMetadata(testInfo);
});

test.describe("Promotions - Spain", () => {
    test(
        "Promotions · Spain · Validate promotions page is loaded",
        { tag: [Tags.smoke, Tags.e2e, Tags.validation, Tags.example] },
        async ({ page }) => {
            await allure.story("Spain promotions page loads successfully");

            const promotionsData = getPromotionsPageData();
            const promotionsAssertions = new PromotionsPageAssertions(page);

            await page.goto(promotionsData.url);

            await promotionsAssertions.expectPromotionsPageVisible();
            await promotionsAssertions.expectHeroImageVisible();
            await promotionsAssertions.expectFiltersSectionVisible();
        },
    );

    test(
        "Promotions · Spain · Validate all filters are present",
        { tag: [Tags.smoke, Tags.e2e, Tags.validation, Tags.example] },
        async ({ page }) => {
            await allure.story("Spain promotions page filters validation");

            const promotionsData = getPromotionsPageData();
            const promotionsAssertions = new PromotionsPageAssertions(page);

            await page.goto(promotionsData.url);

            await promotionsAssertions.expectFilterAllVisible();
            await promotionsAssertions.expectFilterOffersVisible();
            await promotionsAssertions.expectFilterCompetitionsVisible();
        },
    );

    test(
        "Promotions · Spain · Validate offers are displayed",
        { tag: [Tags.smoke, Tags.e2e, Tags.validation, Tags.example] },
        async ({ page }) => {
            await allure.story("Spain promotions page offers validation");

            const promotionsData = getPromotionsPageData();
            const promotionsAssertions = new PromotionsPageAssertions(page);

            await page.goto(promotionsData.url);

            await promotionsAssertions.expectOffersExist();
        },
    );

    test(
        "Promotions · Spain · Validate first offer has all elements",
        { tag: [Tags.smoke, Tags.e2e, Tags.validation, Tags.example] },
        async ({ page }) => {
            await allure.story("Spain first promotions offer structure validation");

            await page.goto(getPromotionsPageData().url);
            const promotionsAssertions = new PromotionsPageAssertions(page);

            await promotionsAssertions.expectOfferImageVisible(1);
            await promotionsAssertions.expectOfferTitleContains(1, "");
            await promotionsAssertions.expectOfferDescriptionVisible(1);
            await promotionsAssertions.expectOfferExpiryDateVisible(1);
            await promotionsAssertions.expectOfferCTAButtonVisible(1);
        },
    );

    test(
        "Promotions · Spain · Validate 'Todas' filter is selected by default",
        { tag: [Tags.smoke, Tags.e2e, Tags.validation, Tags.example] },
        async ({ page }) => {
            await allure.story("Spain default filter selection validation");

            await page.goto(getPromotionsPageData().url);
            const promotionsAssertions = new PromotionsPageAssertions(page);

            await promotionsAssertions.expectFilterAllSelected();
        },
    );
});
