import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/** Shape of the payment form data. */
export interface PaymentData {
  name: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

/**
 * Page object for the Subscription/billing page ("/subscription").
 *
 * Covers plan selection and the payment form, including the mock gateway's
 * card-number validation and the approved-payment success state.
 */
export class SubscriptionPage extends BasePage {
  protected readonly path = '/subscription';

  planCard(name: 'Basic' | 'Professional' | 'Enterprise'): Locator {
    return this.page.getByText(name, { exact: true });
  }

  get nameInput(): Locator {
    return this.page.locator('#name');
  }

  get cardNumberInput(): Locator {
    return this.page.locator('#cardNumber');
  }

  get expiryInput(): Locator {
    return this.page.locator('#expiry');
  }

  get cvvInput(): Locator {
    return this.page.locator('#cvv');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: /subscribe|processing/i });
  }

  get successHeading(): Locator {
    return this.page.getByText('Payment Approved', { exact: false });
  }

  get errorMessage(): Locator {
    return this.page.getByText('Invalid card number', { exact: false });
  }

  async selectPlan(name: 'Basic' | 'Professional' | 'Enterprise'): Promise<void> {
    this.logger.step(`Select plan "${name}"`);
    await this.actions.click(this.planCard(name), `${name} plan card`);
  }

  async fillPayment(data: PaymentData): Promise<void> {
    this.logger.step('Fill payment details');
    await this.actions.type(this.nameInput, data.name, 'Cardholder Name');
    await this.actions.type(this.cardNumberInput, data.cardNumber, 'Card Number');
    await this.actions.type(this.expiryInput, data.expiry, 'Expiry');
    await this.actions.type(this.cvvInput, data.cvv, 'CVV');
  }

  async submit(): Promise<void> {
    await this.actions.click(this.submitButton, 'Subscribe button');
  }

  async subscribe(data: PaymentData): Promise<void> {
    await this.fillPayment(data);
    await this.submit();
  }
}
