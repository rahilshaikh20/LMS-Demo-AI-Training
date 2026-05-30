import { type Locator, type Page, expect } from '@playwright/test';
import { Logger } from './Logger.js';
import { WaitUtils } from './WaitUtils.js';

/**
 * Thin wrapper around the most common Playwright interactions.
 *
 * Every action logs intent and waits for actionability before acting, which keeps page
 * objects declarative and gives uniform, traceable behavior across the whole suite (DRY).
 */
export class CommonActions {
  private readonly logger: Logger;
  private readonly waits: WaitUtils;

  constructor(private readonly page: Page) {
    this.logger = Logger.create('CommonActions');
    this.waits = new WaitUtils(page);
  }

  async goto(url: string): Promise<void> {
    this.logger.step(`Navigating to ${url}`);
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await this.waits.waitForPageLoad();
  }

  async click(locator: Locator, description: string): Promise<void> {
    this.logger.step(`Click: ${description}`);
    await this.waits.waitForVisible(locator);
    await locator.click();
  }

  async type(locator: Locator, value: string, description: string): Promise<void> {
    this.logger.step(`Fill: ${description} = "${value}"`);
    await this.waits.waitForVisible(locator);
    await locator.fill(value);
  }

  async selectOption(locator: Locator, value: string, description: string): Promise<void> {
    this.logger.step(`Select: ${description} = "${value}"`);
    await this.waits.waitForVisible(locator);
    await locator.selectOption(value);
  }

  async getText(locator: Locator): Promise<string> {
    await this.waits.waitForVisible(locator);
    return (await locator.textContent())?.trim() ?? '';
  }

  async isVisible(locator: Locator, timeout = 5_000): Promise<boolean> {
    return locator
      .waitFor({ state: 'visible', timeout })
      .then(() => true)
      .catch(() => false);
  }

  /** Asserts a locator contains the expected (case-insensitive) text. */
  async expectTextContains(locator: Locator, expected: string): Promise<void> {
    await expect(locator).toContainText(expected, { ignoreCase: true });
  }

  async expectVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }
}
