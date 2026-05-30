import { test, expect } from '../fixtures/testFixtures.js';
import testData from '../data/testData.js';

/**
 * Role-based dashboard & access-control tests.
 *
 * Validates protected-route redirects (negative) and post-login dashboard content (positive),
 * including logout returning the user to the home page.
 */
test.describe('Dashboards & RBAC', () => {
  test('@negative unauthenticated access to admin dashboard redirects to Sign In', async ({
    dashboardFactory,
    page,
  }) => {
    const adminDashboard = dashboardFactory('admin');
    await adminDashboard.open();
    await expect(page).toHaveURL(/\/sign-in/);
  });

  test('@negative unauthenticated access to student dashboard redirects to Sign In', async ({
    dashboardFactory,
    page,
  }) => {
    const studentDashboard = dashboardFactory('student');
    await studentDashboard.open();
    await expect(page).toHaveURL(/\/sign-in/);
  });

  test('@positive admin sees the admin console after login', async ({
    signInPage,
    dashboardFactory,
  }) => {
    const { userId, password } = testData.validUsers.admin;
    await signInPage.open();
    await signInPage.login(userId, password);
    await signInPage.waitForDashboard('admin');

    const adminDashboard = dashboardFactory('admin');
    await expect(adminDashboard.welcomeHeading).toBeVisible();
    await expect(adminDashboard.managedUsersCard).toBeVisible();
  });

  test('@positive logout returns the user to home and shows Sign In', async ({
    signInPage,
    dashboardFactory,
    page,
  }) => {
    const { userId, password } = testData.validUsers.student;
    await signInPage.open();
    await signInPage.login(userId, password);
    await signInPage.waitForDashboard('student');

    const studentDashboard = dashboardFactory('student');
    await studentDashboard.header.logout();

    // After logout the session is cleared: user is logged out and off the dashboard.
    await studentDashboard.header.expectLoggedOut();
    await expect(page).not.toHaveURL(/\/dashboard\//);
  });

  test('@negative student cannot stay on admin dashboard (role redirect)', async ({
    signInPage,
    dashboardFactory,
    page,
  }) => {
    const { userId, password } = testData.validUsers.student;
    await signInPage.open();
    await signInPage.login(userId, password);
    await signInPage.waitForDashboard('student');

    // Attempt to access the admin dashboard directly.
    const adminDashboard = dashboardFactory('admin');
    await adminDashboard.open();
    // RBAC redirects a student away from the admin route.
    await expect(page).not.toHaveURL(/\/dashboard\/admin/);
  });
});
