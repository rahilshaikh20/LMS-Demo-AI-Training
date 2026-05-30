import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Page object for the FAQ page ("/faq").
 *
 * Wraps the Bootstrap accordion of questions and answers.
 */
export class FaqPage extends BasePage {
  protected readonly path = '/faq';

  /** All accordion question headers. */
  get questions(): Locator {
    return this.page.locator('.accordion-button');
  }

  /** Currently expanded answer body. */
  get openAnswer(): Locator {
    return this.page.locator('.accordion-collapse.show .accordion-body');
  }

  questionByText(text: string): Locator {
    return this.page.getByRole('button', { name: text, exact: false });
  }

  async getQuestionCount(): Promise<number> {
    await this.waits.waitForVisible(this.questions.first());
    return this.questions.count();
  }

  async toggleQuestion(index: number): Promise<void> {
    this.logger.step(`Toggle FAQ question #${index}`);
    await this.actions.click(this.questions.nth(index), `FAQ question ${index}`);
  }
}
