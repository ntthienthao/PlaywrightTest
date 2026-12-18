import { test, expect } from '@fixtures/mySite.fixture';
import { userTestData } from '@data/factories/user.factory';

const userSignIn = userTestData.validLogin();

test('@smoke @regression CART-01: User can view the cart', async ({ cartPage, productPage }) => {
  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();
  await expect(cartPage.getCartMenu()).toBeVisible();
  await expect(cartPage.getCartItems()).not.toHaveCount(0);
});

test('@smoke @regression CART-02: User can remove a product from the cart', async ({ cartPage, productPage }) => {
  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();
  await cartPage.removeProductFromCart();
  await expect(cartPage.getCartItems()).toHaveCount(0);
  await expect(cartPage.getEmptyCartMessage()).toBeVisible();
});

test('@smoke @regression CART-03: User can proceed to checkout from the cart', async ({
  page,
  cartPage,
  productPage,
  loginPage,
  homePage,
}) => {
  await loginPage.open();
  await loginPage.login(userSignIn.email, userSignIn.password);
  expect(await homePage.isLoggedInAsUser()).toBe(true);

  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();
  await cartPage.proceedToCheckout();

  await expect(page).toHaveURL(/checkout/);
});

test('@regression CART-04: User can view the total price in the cart', async ({ cartPage, productPage }) => {
  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();
  await expect(cartPage.getCartItems()).not.toHaveCount(0);
  expect(await cartPage.getTotalPrice()).toBeGreaterThan(0);
});

test('@regression CART-05: Empty cart message is displayed when there are no items in the cart', async ({ cartPage }) => {
  await cartPage.open();
  await expect(cartPage.getEmptyCartMessage()).toBeVisible();
});
