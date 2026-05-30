import { type Locator, type Page, expect } from '@playwright/test';
import { CommonActions } from '../utils/CommonActions.js';
import { WaitUtils } from '../utils/WaitUtils.js';
import { Logger } from '../utils/Logger.js';
import { configManager } from '../utils/ConfigManager.js';

/**
 * Abstract base for every page object.
 *
 * Provides shared infrastructure (actions, waits, logger, config) and a small set of
 * common behaviors (navigation, title, alerts) so concrete pages stay focused on their
 * own module — the core of the Page Object Model and the DRY/SRP principles.
 */
export abstract class BasePage {
  protected readonly actions: CommonActions;
  protected readonly waits: WaitUtils;
  protected readonly logger: Logger;

  /** Relative route for the page, e.g. "/contact". Overridden by subclasses. */
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {
    this.actions = new CommonActions(page);
    this.waits = new WaitUtils(page);
    this.logger = Logger.create(this.constructor.name);
  }

  /** Navigates to this page's route using the configured base URL. */
  async open(): Promise<void> {
    const url = configManager.buildUrl(this.path);
    await this.actions.goto(url);
  }

  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /** The page-level H1 rendered by the shared PageHeader component. */
  get heading(): Locator {
    return this.page.locator('h1');
  }

  /** Any inline validation/error message rendered with role="alert". */
  get alert(): Locator {
    return this.page.locator('[role="alert"]');
  }

  async expectHeading(text: string): Promise<void> {
    await expect(this.heading).toContainText(text, { ignoreCase: true });
  }

  async getAlertText(): Promise<string> {
    await this.waits.waitForVisible(this.alert);
    return (await this.alert.first().textContent())?.trim() ?? '';
  }

  async isAlertVisible(timeout = 5_000): Promise<boolean> {
    return this.actions.isVisible(this.alert.first(), timeout);
  }
}
