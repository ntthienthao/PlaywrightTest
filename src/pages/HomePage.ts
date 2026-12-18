import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  
  constructor(page: Page) {
    super(page);
  }
  private get heading() { 
    return this.page.getByRole('heading', { name: 'AutomationExercise' }); }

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

  async deleteAccount(): Promise<void> {
    await this.click(this.deleteAccountLink);
  }

  async getDeleteAccountSuccessMessage(): Promise<string> {
    return (await this.deleteAccountSuccessMessage.textContent()) ?? '';
  }

  // isVisible() doesn't wait, so right after login/signup it can read the page
  // before the redirect finishes. Wait for the banner instead.
  async isLoggedInAsUser(timeout = 10_000): Promise<boolean> {
    return this.loginAsUserLink
      .waitFor({ state: 'visible', timeout })
      .then(() => true, () => false);
  }
}