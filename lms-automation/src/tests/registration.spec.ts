import { test, expect } from '../fixtures/testFixtures.js';
import type { RegistrationData } from '../pages/RegistrationPage.js';
import rawData from '../data/testData.js';

// Narrow the JSON (string-typed) registration fixtures to the typed page-object contract.
const registration = rawData.registration as unknown as {
  valid: Omit<RegistrationData, 'userId'>;
  passwordMismatch: Omit<RegistrationData, 'userId'>;
  weakPassword: Omit<RegistrationData, 'userId'>;
  duplicate: RegistrationData;
};
const testData = { registration };

/**
 * Registration/onboarding tests — successful account creation and validation failures.
 */
test.describe('Registration', () => {
  test('@positive new student registers successfully', async ({ registrationPage }) => {
    await registrationPage.open();
    // Unique userId per run to avoid "already exists" collisions.
    const userId = `auto_${Date.now()}`;
    await registrationPage.register({ ...testData.registration.valid, userId });
    await expect(registrationPage.successHeading).toBeVisible();
  });

  test('@negative password mismatch shows error', async ({ registrationPage }) => {
    await registrationPage.open();
    const userId = `mismatch_${Date.now()}`;
    await registrationPage.register({ ...testData.registration.passwordMismatch, userId });
    await expect(registrationPage.alert).toContainText('do not match', { ignoreCase: true });
  });

  test('@negative weak password is rejected by policy', async ({ registrationPage }) => {
    await registrationPage.open();
    const userId = `weak_${Date.now()}`;
    await registrationPage.register({ ...testData.registration.weakPassword, userId });
    expect(await registrationPage.isAlertVisible()).toBeTruthy();
  });

  test('@negative duplicate userId is rejected', async ({ registrationPage }) => {
    await registrationPage.open();
    // "student" already exists in seed data.
    await registrationPage.register(testData.registration.duplicate);
    expect(await registrationPage.isAlertVisible()).toBeTruthy();
  });

  test('@negative empty form is blocked by native required validation', async ({
    registrationPage,
    page,
  }) => {
    await registrationPage.open();
    await registrationPage.submit();
    await expect(page).toHaveURL(/\/registration/);
    const isInvalid = await registrationPage.userIdInput.evaluate(
      (el) => (el as HTMLInputElement).validity.valid === false,
    );
    expect(isInvalid).toBeTruthy();
  });
});
