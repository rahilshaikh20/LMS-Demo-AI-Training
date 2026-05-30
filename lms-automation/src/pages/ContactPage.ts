import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/** Shape of the data used to fill the Contact Us form. */
export interface ContactData {
  name: string;
  designation: string;
  location: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/**
 * Page object for the Contact Us page ("/contact").
 *
 * Covers the seven-field inquiry form (persisted to MySQL), client-side validation,
 * the success state with reference ID, and the embedded Google Map.
 */
export class ContactPage extends BasePage {
  protected readonly path = '/contact';

  get nameInput(): Locator {
    return this.page.locator('#name');
  }

  get designationInput(): Locator {
    return this.page.locator('#designation');
  }

  get locationInput(): Locator {
    return this.page.locator('#location');
  }

  get emailInput(): Locator {
    return this.page.locator('#email');
  }

  get phoneInput(): Locator {
    return this.page.locator('#phone');
  }

  get subjectInput(): Locator {
    return this.page.locator('#subject');
  }

  get messageInput(): Locator {
    return this.page.locator('#message');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: /send message/i });
  }

  get successHeading(): Locator {
    return this.page.getByText('Message Sent Successfully', { exact: false });
  }

  get mapFrame(): Locator {
    return this.page.locator('iframe[title="AI Skills 4 You office location"]');
  }

  async fillForm(data: ContactData): Promise<void> {
    this.logger.step(`Fill contact form for "${data.name}"`);
    await this.actions.type(this.nameInput, data.name, 'Name');
    await this.actions.type(this.designationInput, data.designation, 'Designation');
    await this.actions.type(this.locationInput, data.location, 'Location');
    await this.actions.type(this.emailInput, data.email, 'Email');
    await this.actions.type(this.phoneInput, data.phone, 'Phone');
    await this.actions.type(this.subjectInput, data.subject, 'Subject');
    await this.actions.type(this.messageInput, data.message, 'Message');
  }

  async submit(): Promise<void> {
    await this.actions.click(this.submitButton, 'Send Message button');
  }

  async sendInquiry(data: ContactData): Promise<void> {
    await this.fillForm(data);
    await this.submit();
  }
}
