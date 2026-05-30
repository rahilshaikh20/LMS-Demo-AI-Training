import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Page object for the Activity page ("/activity").
 *
 * Searches the Fake REST API by activity ID and renders the result table.
 */
export class ActivityPage extends BasePage {
  protected readonly path = '/activity';

  get activityIdInput(): Locator {
    return this.page.locator('#activityId');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: /submit|searching/i });
  }

  /** Result table that appears after a successful lookup. */
  get resultTable(): Locator {
    return this.page.locator('table');
  }

  get placeholderText(): Locator {
    return this.page.getByText('Enter an activity ID and submit', { exact: false });
  }

  async searchById(activityId: string): Promise<void> {
    this.logger.step(`Search activity ID "${activityId}"`);
    await this.actions.type(this.activityIdInput, activityId, 'Activity ID');
    await this.actions.click(this.submitButton, 'Submit button');
  }
}
