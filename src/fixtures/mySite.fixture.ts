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

// The site serves Google ads (incl. full-screen vignettes) that cover the page
// and swallow clicks at random. Block them so UI tests are deterministic.
const AD_HOSTS = /googlesyndication\.com|doubleclick\.net|googleadservices\.com|adservice\.google\.|fundingchoicesmessages\.google\.com|googletagservices\.com/;

export const test = base.extend<MyFixtures>({
  context: async ({ context }, use) => {
    await context.route(AD_HOSTS, route => route.abort());
    await use(context);
  },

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