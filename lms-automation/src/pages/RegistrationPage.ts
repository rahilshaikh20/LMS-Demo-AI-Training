import { type Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

/** Shape of the data used to fill the registration form. */
export interface RegistrationData {
  role?: 'student' | 'faculty';
  userId: string;
  name: string;
  phone: string;
  email: string;
  track?: string;
  password: string;
  confirmPassword: string;
}

/**
 * Page object for the Registration page ("/registration").
 *
 * Covers the full onboarding form, including role/track selects and the success state.
 */
export class RegistrationPage extends BasePage {
  protected readonly path = '/registration';

  get roleSelect(): Locator {
    return this.page.locator('#role');
  }

  get userIdInput(): Locator {
    return this.page.locator('#userId');
  }

  get nameInput(): Locator {
    return this.page.locator('#name');
  }

  get phoneInput(): Locator {
    return this.page.locator('#phone');
  }

  get emailInput(): Locator {
    return this.page.locator('#email');
  }

  get trackSelect(): Locator {
    return this.page.locator('#track');
  }

  get passwordInput(): Locator {
    return this.page.locator('#password');
  }

  get confirmPasswordInput(): Locator {
    return this.page.locator('#confirmPassword');
  }

  get submitButton(): Locator {
    return this.page.getByRole('button', { name: /create account/i });
  }

  get successHeading(): Locator {
    return this.page.getByText('Welcome Aboard', { exact: false });
  }

  /** Fills every field in the registration form from the provided data. */
  async fillForm(data: RegistrationData): Promise<void> {
    this.logger.step(`Fill registration form for "${data.userId}"`);
    if (data.role) {
      await this.actions.selectOption(this.roleSelect, data.role, 'Role');
    }
    await this.actions.type(this.userIdInput, data.userId, 'User ID');
    await this.actions.type(this.nameInput, data.name, 'Full Name');
    await this.actions.type(this.phoneInput, data.phone, 'Phone');
    await this.actions.type(this.emailInput, data.email, 'Email');
    if (data.track) {
      await this.actions.selectOption(this.trackSelect, data.track, 'Track');
    }
    await this.actions.type(this.passwordInput, data.password, 'Password');
    await this.actions.type(this.confirmPasswordInput, data.confirmPassword, 'Confirm Password');
  }

  async submit(): Promise<void> {
    await this.actions.click(this.submitButton, 'Create Account button');
  }

  /** Fills and submits in one call. */
  async register(data: RegistrationData): Promise<void> {
    await this.fillForm(data);
    await this.submit();
  }
}
