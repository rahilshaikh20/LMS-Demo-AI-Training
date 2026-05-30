import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/**
 * Page object for the Courses catalog page ("/courses").
 *
 * Supports category filtering (All / MEAN / MERN / DevOps) and enrollment navigation.
 */
export class CoursesPage extends BasePage {
  protected readonly path = '/courses';

  /** Category filter button by its label. */
  categoryButton(category: 'All' | 'MEAN' | 'MERN' | 'DevOps'): Locator {
    return this.page.getByRole('button', { name: category, exact: true });
  }

  /** All rendered course cards (h3 titles within the catalog grid). */
  get courseCards(): Locator {
    return this.page.locator('h3');
  }

  get enrollLinks(): Locator {
    return this.page.locator('a[href="/registration"]');
  }

  async filterBy(category: 'All' | 'MEAN' | 'MERN' | 'DevOps'): Promise<void> {
    this.logger.step(`Filter courses by "${category}"`);
    await this.actions.click(this.categoryButton(category), `${category} filter`);
  }

  async getCourseCount(): Promise<number> {
    await this.waits.waitForVisible(this.courseCards.first());
    return this.courseCards.count();
  }

  async enrollFirst(): Promise<void> {
    await this.actions.click(this.enrollLinks.first(), 'First Enroll button');
  }
}
