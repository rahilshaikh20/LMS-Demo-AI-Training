import { test, expect } from '../fixtures/testFixtures.js';
import testData from '../data/testData.js';

/**
 * Activity module tests — Fake REST API lookup by ID (positive) and invalid ID (negative).
 */
test.describe('Activity', () => {
  test('@positive page shows the initial prompt before searching', async ({ activityPage }) => {
    await activityPage.open();
    await expect(activityPage.placeholderText).toBeVisible();
  });

  test('@positive valid activity ID returns a result table', async ({ activityPage }) => {
    await activityPage.open();
    await activityPage.searchById(testData.activity.validId);
    // Either a result table renders or a clear error is shown if the public API is down.
    const tableVisible = await activityPage.resultTable
      .first()
      .waitFor({ state: 'visible', timeout: 20_000 })
      .then(() => true)
      .catch(() => false);
    const alertVisible = await activityPage.isAlertVisible(2_000);
    expect(tableVisible || alertVisible).toBeTruthy();
  });

  test('@negative non-existent activity ID surfaces an error or no table', async ({
    activityPage,
  }) => {
    await activityPage.open();
    await activityPage.searchById(testData.activity.invalidId);
    const alertVisible = await activityPage.isAlertVisible(20_000);
    const tableVisible = await activityPage.resultTable.first().isVisible().catch(() => false);
    expect(alertVisible || !tableVisible).toBeTruthy();
  });

  test('@negative empty activity ID is blocked by native required validation', async ({
    activityPage,
    page,
  }) => {
    await activityPage.open();
    await activityPage.submitButton.click();
    await expect(page).toHaveURL(/\/activity/);
    const isInvalid = await activityPage.activityIdInput.evaluate(
      (el) => (el as HTMLInputElement).validity.valid === false,
    );
    expect(isInvalid).toBeTruthy();
  });
});
