import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';
import type { DashboardRole } from './DashboardPage.js';

/** Builds the post-login dashboard URL matcher for a given role. */
const dashboardUrlPattern = (role: DashboardRole): RegExp =>
  new RegExp(`/dashboard/${role}`);

/**
 * Page object for the Sign In page ("/sign-in").
 *
 * Encapsulates credential entry and submission plus role-based redirect verification.
 */
export class SignInPage extends BasePage {
  protected readonly path = '/sign-in';

  get userIdInput(): Locator {
    return this.page.locator('#userId');
  }

  get passwordInput(): Locator {
    return this.page.locator('#password');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: /sign in/i });
  }

  get registerLink(): Locator {
    return this.page.getByRole('link', { name: 'Sign Here' });
  }

  /** Fills User ID and Password without submitting. */
  async fillCredentials(userId: string, password: string): Promise<void> {
    await this.actions.type(this.userIdInput, userId, 'User ID');
    await this.actions.type(this.passwordInput, password, 'Password');
  }

  /** Clicks the Sign In submit control. */
  async submitSignIn(): Promise<void> {
    await this.actions.click(this.submitButton, 'Sign In button');
  }

  /** Fills credentials and submits. Does not assert the outcome. */
  async login(userId: string, password: string): Promise<void> {
    this.logger.step(`Sign in as "${userId}"`);
    await this.fillCredentials(userId, password);
    await this.submitSignIn();
  }

  /** Waits for the role-based dashboard redirect after a successful login. */
  async waitForDashboard(role: DashboardRole): Promise<void> {
    await this.waits.waitForUrl(dashboardUrlPattern(role));
  }
}
