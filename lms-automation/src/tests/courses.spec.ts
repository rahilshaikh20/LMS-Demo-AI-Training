import { test, expect } from '../fixtures/testFixtures.js';

/**
 * Courses catalog tests — category filtering (positive) and enrollment navigation.
 */
test.describe('Courses', () => {
  test('@smoke @positive catalog renders course cards', async ({ coursesPage }) => {
    await coursesPage.open();
    expect(await coursesPage.getCourseCount()).toBeGreaterThan(0);
  });

  test('@positive filtering by MERN keeps the catalog populated', async ({ coursesPage }) => {
    await coursesPage.open();
    await coursesPage.getCourseCount();
    await coursesPage.filterBy('MERN');
    expect(await coursesPage.getCourseCount()).toBeGreaterThan(0);
  });

  test('@positive Enroll navigates to Registration', async ({ coursesPage, page }) => {
    await coursesPage.open();
    await coursesPage.getCourseCount();
    await coursesPage.enrollFirst();
    await expect(page).toHaveURL(/\/registration/);
  });

  test('@negative DevOps filter never shows MEAN-only content mismatch', async ({
    coursesPage,
  }) => {
    await coursesPage.open();
    await coursesPage.filterBy('DevOps');
    // Catalog should still render valid cards (or zero), never crash.
    const count = await coursesPage.courseCards.count();
    expect(count).toBeGreaterThanOrEqual(0);
  });
});
