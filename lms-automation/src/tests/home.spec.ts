import { test, expect } from '../fixtures/testFixtures.js';

/**
 * Home page & global navigation tests.
 *
 * Verifies the landing page loads and that the shared header routes to each module.
 */
test.describe('Home & Navigation', () => {
  test('@smoke @positive home page loads with brand and heading', async ({ homePage }) => {
    await homePage.open();
    expect(await homePage.isLoaded()).toBeTruthy();
    await expect(homePage.header.brand).toBeVisible();
  });

  test('@positive header navigates to Courses', async ({ homePage, page }) => {
    await homePage.open();
    await homePage.header.navigateTo('Courses');
    await expect(page).toHaveURL(/\/courses/);
    await expect(page.locator('h1')).toContainText('Course', { ignoreCase: true });
  });

  test('@positive header navigates to Contact', async ({ homePage, page }) => {
    await homePage.open();
    await homePage.header.navigateTo('Contact');
    await expect(page).toHaveURL(/\/contact/);
    await expect(page.locator('h1')).toContainText('Contact', { ignoreCase: true });
  });

  test('@positive logged-out header shows Sign In CTA', async ({ homePage }) => {
    await homePage.open();
    await homePage.header.expectLoggedOut();
  });

  test('@negative unknown route does not render a module heading', async ({ page }) => {
    await page.goto('/this-route-does-not-exist');
    // SPA has no catch-all route, so no module <h1> should be present.
    await expect(page.locator('h1')).toHaveCount(0);
  });
});
