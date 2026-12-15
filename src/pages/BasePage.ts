import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }

  async goto(path = '/'): Promise<void> { await this.page.goto(path); }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async getText(locator: Locator): Promise<string> {
    return (await locator.innerText()).trim();
  }

  async isVisible(locator: Locator): Promise<boolean> {
    return locator.isVisible();
  }

  async selectOption(locator: Locator, value: string): Promise<void> {
  await locator.selectOption({ label: value });
}

  async hover(locator: Locator): Promise<void> {
    await locator.hover();
  }
}