import { test, expect } from '../fixtures/testFixtures.js';
import testData from '../data/testData.js';

/**
 * Contact Us tests — successful MySQL-backed submission, validation, and the embedded map.
 */
test.describe('Contact Us', () => {
  test('@smoke @positive valid inquiry is submitted and saved', async ({ contactPage }) => {
    await contactPage.open();
    await contactPage.sendInquiry(testData.contact.valid);
    // Success state confirms the row was persisted (shows a reference ID).
    await expect(contactPage.successHeading).toBeVisible({ timeout: 20_000 });
  });

  test('@positive Google Map is embedded with the office location', async ({ contactPage }) => {
    await contactPage.open();
    await expect(contactPage.mapFrame).toBeVisible();
  });

  test('@negative invalid email shows a validation error', async ({ contactPage }) => {
    await contactPage.open();
    await contactPage.fillForm(testData.contact.invalidEmail);
    await contactPage.submit();
    // Native email validation keeps the form from submitting; assert field invalidity.
    const emailInvalid = await contactPage.emailInput.evaluate(
      (el) => (el as HTMLInputElement).validity.valid === false,
    );
    const alertShown = await contactPage.isAlertVisible(3_000);
    expect(emailInvalid || alertShown).toBeTruthy();
  });

  test('@negative invalid phone shows a validation error', async ({ contactPage }) => {
    await contactPage.open();
    await contactPage.fillForm(testData.contact.invalidPhone);
    await contactPage.submit();
    await expect(contactPage.alert).toContainText('phone', { ignoreCase: true });
  });

  test('@negative empty form is blocked by native required validation', async ({
    contactPage,
    page,
  }) => {
    await contactPage.open();
    await contactPage.submit();
    await expect(page).toHaveURL(/\/contact/);
    const nameInvalid = await contactPage.nameInput.evaluate(
      (el) => (el as HTMLInputElement).validity.valid === false,
    );
    expect(nameInvalid).toBeTruthy();
  });
});
