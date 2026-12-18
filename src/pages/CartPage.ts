import { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.goto('/view_cart');
  }

  private get cartMenu() {
    return this.page.locator('.cart_menu');
  }
  async getCartMenu(): Promise<boolean> {
    return await this.cartMenu.isVisible();
}


  private get cartItems() {
    return this.page.locator('#cart_info_table tbody tr[id^="product-"]');
}

  async getCartItems(): Promise<number> {
    return await this.cartItems.count();
  }

  private get totalPrice() {
    return this.page.locator('.cart_total_price');
  }

  async getTotalPrice(): Promise<number> {
  const priceText = await this.totalPrice.textContent();

  if (!priceText) {
    throw new Error('Total price is empty');
  }

  return Number(priceText.replace(/[^\d.]/g, ''));
}

  private get proceedToCheckoutButton() {
    return this.page.locator('a.check_out');

}

  async proceedToCheckout(): Promise<void> {
    await this.click(this.proceedToCheckoutButton);

  }

  private get removeProductButton() {
    return this.page.locator('.cart_quantity_delete');
  }

  async removeProductFromCart(): Promise<void> {
    await this.click(this.removeProductButton);
  }

  private get emptyCartMessage() {
    return this.page.getByText('Cart is empty!');
  }

  async isEmptyCartMessageDisplayed(): Promise<boolean> {
    
    return await this.emptyCartMessage.isVisible();

    
  }


}