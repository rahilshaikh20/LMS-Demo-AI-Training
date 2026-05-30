import { type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { HeaderComponent } from './components/HeaderComponent.js';

/**
 * Page object for the landing/Home page ("/").
 *
 * Acts as the entry point and exposes the shared header for cross-module navigation.
 */
export class HomePage extends BasePage {
  protected readonly path = '/';
  readonly header: HeaderComponent;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderComponent(page);
  }

  get brand(): Locator {
    return this.page.getByText('AI Skills 4 You').first();
  }

  /** Primary hero call-to-action link(s) on the home page. */
  get heroCtaLinks(): Locator {
    return this.page.locator('a[href="/courses"], a[href="/registration"]');
  }

  async isLoaded(): Promise<boolean> {
    return this.actions.isVisible(this.header.brand);
  }
}
