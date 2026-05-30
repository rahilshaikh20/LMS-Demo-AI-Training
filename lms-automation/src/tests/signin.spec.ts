import { test, expect } from '../fixtures/testFixtures.js';
import testData from '../data/testData.js';

/**
 * Authentication (Sign In) tests — positive role-based login and negative credential checks.
 */
test.describe('Sign In', () => {
  test('@smoke @positive student logs in and lands on student dashboard', async ({
    signInPage,
    page,
  }) => {
    const { userId, password } = testData.validUsers.student;
    await signInPage.open();
    await signInPage.login(userId, password);
    await signInPage.waitForDashboard('student');
    await expect(page).toHaveURL(/\/dashboard\/student/);
  });

  test('@positive admin logs in and lands on admin dashboard', async ({ signInPage, page }) => {
    const { userId, password } = testData.validUsers.admin;
    await signInPage.open();
    await signInPage.login(userId, password);
    await signInPage.waitForDashboard('admin');
    await expect(page).toHaveURL(/\/dashboard\/admin/);
  });

  test('@positive faculty logs in and lands on faculty dashboard', async ({
    signInPage,
    page,
  }) => {
    const { userId, password } = testData.validUsers.faculty;
    await signInPage.open();
    await signInPage.login(userId, password);
    await signInPage.waitForDashboard('faculty');
    await expect(page).toHaveURL(/\/dashboard\/faculty/);
  });

  test('@negative wrong password shows invalid credentials error', async ({ signInPage }) => {
    const { userId, password } = testData.invalidUsers.wrongPassword;
    await signInPage.open();
    await signInPage.login(userId, password);
    expect(await signInPage.isAlertVisible()).toBeTruthy();
    await expect(signInPage.alert).toContainText('Invalid credentials', { ignoreCase: true });
  });

  test('@negative unknown user shows invalid credentials error', async ({ signInPage }) => {
    const { userId, password } = testData.invalidUsers.unknownUser;
    await signInPage.open();
    await signInPage.login(userId, password);
    await expect(signInPage.alert).toContainText('Invalid credentials', { ignoreCase: true });
  });

  test('@negative empty fields stay on sign-in (HTML5 required blocks submit)', async ({
    signInPage,
    page,
  }) => {
    await signInPage.open();
    await signInPage.submitButton.click();
    await expect(page).toHaveURL(/\/sign-in/);
    // The userId field should be flagged invalid by native validation.
    const isInvalid = await signInPage.userIdInput.evaluate(
      (el) => (el as HTMLInputElement).validity.valid === false,
    );
    expect(isInvalid).toBeTruthy();
  });
});
