import { test, expect } from '../fixtures/testFixtures.js';

/**
 * FAQ tests — accordion rendering and expand/collapse behavior.
 */
test.describe('FAQ', () => {
  test('@smoke @positive FAQ renders a list of questions', async ({ faqPage }) => {
    await faqPage.open();
    expect(await faqPage.getQuestionCount()).toBeGreaterThan(0);
  });

  test('@positive expanding a question reveals its answer', async ({ faqPage }) => {
    await faqPage.open();
    await faqPage.getQuestionCount();
    // The first item is open by default; toggle the second for a visible change.
    await faqPage.toggleQuestion(1);
    await expect(faqPage.openAnswer.first()).toBeVisible();
  });
});
