import { type Locator, type Page, expect } from '@playwright/test';
import { Logger } from '../../utils/Logger.js';

/**
 * Reusable component object for the global navigation header.
 *
 * Shared across pages (composition over inheritance), it encapsulates nav links and the
 * Sign In / Logout controls whose visibility depends on authentication state.
 */
export class HeaderComponent {
  private readonly logger = Logger.create('HeaderComponent');

  constructor(private readonly page: Page) {}

  private get header(): Locator {
    return this.page.locator('header');
  }

  /** Top-level desktop nav link by its visible label. */
  navLink(label: string): Locator {
    return this.header.getByRole('link', { name: label, exact: true });
  }

  get signInButton(): Locator {
    return this.header.getByRole('link', { name: 'Sign In', exact: true });
  }

  get logoutButton(): Locator {
    return this.header.getByRole('button', { name: 'Logout' });
  }

  get dashboardLink(): Locator {
    return this.header.getByRole('link', { name: 'Dashboard' });
  }

  get brand(): Locator {
    return this.header.getByText('AI Skills 4 You');
  }

  async navigateTo(label: string): Promise<void> {
    this.logger.step(`Header navigation -> ${label}`);
    await this.navLink(label).click();
  }

  async logout(): Promise<void> {
    this.logger.step('Logout via header');
    await this.logoutButton.click();
  }

  async expectLoggedIn(): Promise<void> {
    await expect(this.logoutButton).toBeVisible();
  }

  async expectLoggedOut(): Promise<void> {
    await expect(this.signInButton).toBeVisible();
  }
}
