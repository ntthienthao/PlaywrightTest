import { LoginPage } from '@pages/LoginPage';
import { test as base } from './base.fixture';
import { HomePage } from '@pages/HomePage';
import { ProductPage } from '@pages/ProductPage';
import { CartPage } from '@pages/CartPage';

type MyFixtures = { 
  homePage: HomePage,
  loginPage: LoginPage,
  productPage: ProductPage,
  cartPage: CartPage,

};

export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  }
    
});

export { expect } from './base.fixture';