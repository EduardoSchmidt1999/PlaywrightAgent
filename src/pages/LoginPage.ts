import type { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage.js';

export class LoginPage extends BasePage {
  readonly path = '/users/login';

  readonly loginInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.loginInput = page.getByRole('textbox', { name: 'Login' });
    this.passwordInput = page.getByRole('textbox', { name: 'Senha' });
    this.submitButton = page.getByRole('button', { name: 'Entrar' });
    this.forgotPasswordLink = page.getByRole('link', { name: /esqueci minha senha/i });
  }

  async login(email: string, password: string): Promise<void> {
    await this.loginInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
    await this.page.waitForURL((url) => !url.pathname.startsWith('/users/login'), {
      timeout: 15_000,
    });
  }
}
