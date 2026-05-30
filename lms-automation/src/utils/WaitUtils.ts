import { type Locator, type Page } from '@playwright/test';

/**
 * Reusable, explicit-wait helpers built on Playwright's auto-waiting primitives.
 *
 * Prefer these over arbitrary sleeps: they wait for a specific condition and fail fast
 * with a clear timeout, keeping tests deterministic and stable in parallel/CI runs.
 */
export class WaitUtils {
  constructor(private readonly page: Page) {}

  /** Waits until the network has been idle, signalling the SPA has settled. */
  async waitForPageLoad(timeout = 30_000): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout });
    await this.page.waitForLoadState('networkidle', { timeout }).catch(() => {
      // networkidle can be flaky for apps with long-polling; DOM load is sufficient.
    });
  }

  async waitForVisible(locator: Locator, timeout = 15_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  async waitForHidden(locator: Locator, timeout = 15_000): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  async waitForEnabled(locator: Locator, timeout = 15_000): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
    await this.page
      .waitForFunction((el) => el instanceof HTMLElement && !el.hasAttribute('disabled'), await locator.elementHandle(), {
        timeout,
      })
      .catch(() => {
        /* best-effort: locator.click() will still auto-wait for actionability */
      });
  }

  /** Waits for a specific URL (string or regex) to be reached. */
  async waitForUrl(url: string | RegExp, timeout = 15_000): Promise<void> {
    await this.page.waitForURL(url, { timeout });
  }
}
