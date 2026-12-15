import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  
  constructor(page: Page) {
    super(page);
  }
  private get heading() { 
    return this.page.getByRole('heading', { name: 'AutomationExercise' }); }
  private get loginLink() { 
    return this.page.locator('a[href="/login"]'); }

  private get deleteAccountLink() {
    return this.page.locator('a[href="/delete_account"]');
  }
  
  private get deleteAccountSuccessMessage() {
    return this.page.getByRole('heading', {
        name: 'Account Deleted!',
        exact: true
    });
  }

  private get loginAsUserLink() {
    return this.page.getByText(/Logged in as/i);
  }

  async open(): Promise<void> { 
    await this.goto('/'); }

  async getHeadingText(): Promise<string> { 
    return this.getText(this.heading); }

  async goToLogin(): Promise<void> {
    await this.click(this.loginLink);
  }

  async deleteAccount(): Promise<void> {
    await this.click(this.deleteAccountLink);
  }

  async getDeleteAccountSuccessMessage(): Promise<string> {
    return (await this.deleteAccountSuccessMessage.textContent()) ?? '';
  }

  async isLoggedInAsUser(): Promise<boolean> {
    return await this.isVisible(this.loginAsUserLink);
  }
}