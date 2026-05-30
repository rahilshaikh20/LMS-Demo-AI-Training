import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { HeaderComponent } from './components/HeaderComponent.js';

export type DashboardRole = 'student' | 'faculty' | 'admin';

/**
 * Page object for the role-based dashboards ("/dashboard/{role}").
 *
 * These routes are protected by RBAC: unauthenticated users are redirected to Sign In,
 * and users are kept within the dashboard matching their role.
 */
export class DashboardPage extends BasePage {
  protected readonly path: string;
  readonly header: HeaderComponent;
  private readonly role: DashboardRole;

  constructor(page: Page, role: DashboardRole = 'student') {
    super(page);
    this.role = role;
    this.path = `/dashboard/${role}`;
    this.header = new HeaderComponent(page);
  }

  /** The personalized "Welcome, ..." dashboard heading. */
  get welcomeHeading(): Locator {
    return this.page.getByRole('heading', { name: /welcome/i });
  }

  /** Admin-only stat card label. */
  get managedUsersCard(): Locator {
    return this.page.getByText('Managed Users', { exact: false });
  }

  async isOnDashboard(): Promise<boolean> {
    return this.page.url().includes(`/dashboard/${this.role}`);
  }
}
