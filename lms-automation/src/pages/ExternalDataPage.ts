import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Page object for the External Data page ("/external-data").
 *
 * Consumes the JSONPlaceholder users API and supports client-side search by
 * name, email, or phone with a live result count.
 */
export class ExternalDataPage extends BasePage {
  protected readonly path = '/external-data';

  get searchInput(): Locator {
    return this.page.locator('#search');
  }

  get table(): Locator {
    return this.page.locator('table');
  }

  /** All data rows in the results table body. */
  get tableRows(): Locator {
    return this.page.locator('table tbody tr');
  }

  /** "Showing X of Y users" summary text shown while a query is active. */
  get resultSummary(): Locator {
    return this.page.getByText(/showing \d+ of \d+ users/i);
  }

  async search(query: string): Promise<void> {
    this.logger.step(`External data search: "${query}"`);
    await this.actions.type(this.searchInput, query, 'Search');
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async waitForData(): Promise<void> {
    await this.waits.waitForVisible(this.table, 30_000);
  }
}
