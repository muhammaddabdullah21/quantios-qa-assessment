import { Page, Locator, expect } from '@playwright/test';

/** Page Object for the login page*/
export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly createUserLink: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('#username');          
    this.password = page.locator('#password');
    this.loginButton = page.locator('#loginBtn');       
    this.errorMessage = page.locator('#errorMsg');      
    this.createUserLink = page.locator('#createUserLink');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.loginButton).toBeVisible();
  }

  async login(email: string, pass: string) {
    await this.username.fill(email);
    await this.password.fill(pass);
    await expect(this.loginButton).toBeEnabled();       
    await this.loginButton.click();
  }
}
