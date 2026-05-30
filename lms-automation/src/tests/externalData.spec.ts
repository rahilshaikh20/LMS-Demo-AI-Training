import { test, expect } from '../fixtures/testFixtures.js';
import testData from '../data/testData.js';

/**
 * External Data tests — live REST consumer with client-side search by name/email/phone.
 */
test.describe('External Data', () => {
  test('@smoke @positive user table loads with rows', async ({ externalDataPage }) => {
    await externalDataPage.open();
    await externalDataPage.waitForData();
    expect(await externalDataPage.getRowCount()).toBeGreaterThan(0);
  });

  test('@positive search narrows the result set and shows a summary', async ({
    externalDataPage,
  }) => {
    await externalDataPage.open();
    await externalDataPage.waitForData();
    const totalRows = await externalDataPage.getRowCount();

    await externalDataPage.search(testData.externalData.searchByName);
    await expect(externalDataPage.resultSummary).toBeVisible();

    const filteredRows = await externalDataPage.getRowCount();
    expect(filteredRows).toBeLessThanOrEqual(totalRows);
  });

  test('@negative no-match search yields zero data rows', async ({ externalDataPage }) => {
    await externalDataPage.open();
    await externalDataPage.waitForData();
    await externalDataPage.search(testData.externalData.searchNoMatch);
    await expect(externalDataPage.resultSummary).toContainText('0 of', { ignoreCase: true });
  });
});
