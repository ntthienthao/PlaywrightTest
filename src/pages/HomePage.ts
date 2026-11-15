import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private get heading() { 
    return this.page.getByRole('heading', { name: 'AutomationExercise' }); }
  private get loginLink() { 
    return this.page.locator('a[href="/login"]'); }

  async open(): Promise<void> { 
    await this.goto('/'); }

  async getHeadingText(): Promise<string> { 
    return this.getText(this.heading); }

  async goToLogin(): Promise<void> {
    await this.click(this.loginLink);
  }
}