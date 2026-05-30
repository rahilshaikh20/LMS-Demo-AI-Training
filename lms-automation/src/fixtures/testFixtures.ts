import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { SignInPage } from '../pages/SignInPage.js';
import { RegistrationPage } from '../pages/RegistrationPage.js';
import { ContactPage } from '../pages/ContactPage.js';
import { ActivityPage } from '../pages/ActivityPage.js';
import { ExternalDataPage } from '../pages/ExternalDataPage.js';
import { CoursesPage } from '../pages/CoursesPage.js';
import { SubscriptionPage } from '../pages/SubscriptionPage.js';
import { FaqPage } from '../pages/FaqPage.js';
import { DashboardPage, type DashboardRole } from '../pages/DashboardPage.js';
import { Logger } from '../utils/Logger.js';

/**
 * Custom Playwright fixtures.
 *
 * Each page object is provided as a lazily-instantiated, per-test fixture so specs
 * receive ready-to-use page objects via dependency injection — no manual `new` calls,
 * less boilerplate, and consistent construction (Dependency Inversion).
 */
interface LmsFixtures {
  homePage: HomePage;
  signInPage: SignInPage;
  registrationPage: RegistrationPage;
  contactPage: ContactPage;
  activityPage: ActivityPage;
  externalDataPage: ExternalDataPage;
  coursesPage: CoursesPage;
  subscriptionPage: SubscriptionPage;
  faqPage: FaqPage;
  dashboardFactory: (role: DashboardRole) => DashboardPage;
}

export const test = base.extend<LmsFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
  contactPage: async ({ page }, use) => {
    await use(new ContactPage(page));
  },
  activityPage: async ({ page }, use) => {
    await use(new ActivityPage(page));
  },
  externalDataPage: async ({ page }, use) => {
    await use(new ExternalDataPage(page));
  },
  coursesPage: async ({ page }, use) => {
    await use(new CoursesPage(page));
  },
  subscriptionPage: async ({ page }, use) => {
    await use(new SubscriptionPage(page));
  },
  faqPage: async ({ page }, use) => {
    await use(new FaqPage(page));
  },
  dashboardFactory: async ({ page }, use) => {
    await use((role: DashboardRole) => new DashboardPage(page, role));
  },
});

// Attach a screenshot to the report on failure (belt-and-suspenders alongside config).
test.afterEach(async ({ page }, testInfo) => {
  const logger = Logger.create('Fixture');
  if (testInfo.status !== testInfo.expectedStatus) {
    logger.error(`Test failed: ${testInfo.title} (${testInfo.status})`);
    const screenshot = await page.screenshot({ fullPage: true }).catch(() => null);
    if (screenshot) {
      await testInfo.attach('failure-screenshot', { body: screenshot, contentType: 'image/png' });
    }
  }
});

export { expect } from '@playwright/test';
