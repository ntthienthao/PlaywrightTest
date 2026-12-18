import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get cartMenu() {
    return this.page.locator('.cart_menu');
  }

  private get cartItems() {
    return this.page.locator('#cart_info_table tbody tr[id^="product-"]');
  }

  private get totalPrice() {
    return this.page.locator('.cart_total_price');
  }

  private get proceedToCheckoutButton() {
    return this.page.locator('a.check_out');
  }

  private get removeProductButton() {
    return this.page.locator('.cart_quantity_delete');
  }

  private get emptyCartMessage() {
    return this.page.getByText('Cart is empty!');
  }

  async open(): Promise<void> {
    await this.goto('/view_cart');
  }

  getCartMenu(): Locator {
    return this.cartMenu;
  }

  getCartItems(): Locator {
    return this.cartItems;
  }

  getEmptyCartMessage(): Locator {
    return this.emptyCartMessage;
  }

  async getTotalPrice(): Promise<number> {
    const priceText = await this.totalPrice.first().textContent();
    if (!priceText) {
      throw new Error('Total price is empty');
    }
    return Number(priceText.replace(/[^\d.]/g, ''));
  }

  async proceedToCheckout(): Promise<void> {
    await this.click(this.proceedToCheckoutButton);
  }

  async removeProductFromCart(): Promise<void> {
    await this.click(this.removeProductButton.first());
  }
}
