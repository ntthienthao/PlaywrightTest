import { test, expect } from '@fixtures/mySite.fixture';


test('@smoke @regression CART-01: User can view the cart', async ({ page, cartPage, productPage }) => {
  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();
  expect(await cartPage.getCartMenu()).toBeTruthy();
  expect(await cartPage.getCartItems()).toBeGreaterThan(0);
});

test('@smoke @regression CART-02: User can remove a product from the cart', async ({ page, cartPage, productPage }) => {
  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();
  await cartPage.removeProductFromCart();
  await page.waitForTimeout(1000);
  await expect.poll(() => cartPage.getCartItems()).toBe(0);
  await expect.poll(() => cartPage.isEmptyCartMessageDisplayed()).toBe(true);
});


// test('CART-04: User can proceed to checkout from the cart', async ({ page, cartPage, productPage, loginPage }) => {
//   await loginPage.open();
// await loginPage.login('usertest@demo.com', 'UserPassword123');

// await expect(page.getByText('Logged in as')).toBeVisible();

// await productPage.open();
//   await productPage.open();
//   await productPage.addFirstProductToCart();
//   await productPage.clickViewCartOnSuccessMessage();
//   await cartPage.proceedToCheckout();
//   expect(await page.url()).toContain('/checkout');
// });

test('@smoke @regresion CART-04: User can proceed to checkout from the cart', async ({
  page,
  cartPage,
  productPage,
  loginPage,
  homePage
}) => {
  await loginPage.open();

  await loginPage.login('usertest@demo.com', 'UserPassword123');


  await expect(homePage.isLoggedInAsUser()).resolves.toBe(true);

  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();

  await cartPage.proceedToCheckout();

  await expect(page).toHaveURL(/checkout/);
});

test('CART-05: User can view the total price in the cart', async ({ cartPage, productPage }) => {
  await productPage.open();
  await productPage.addFirstProductToCart();
  await productPage.clickViewCartOnSuccessMessage();
  expect(await cartPage.getTotalPrice()).toBeGreaterThan(0);
});


// test('CART-06: User can view the product details in the cart', async ({ cartPage, productPage }) => {
//   await productPage.open();
//   await productPage.addFirstProductToCart();
//   await productPage.clickViewCartOnSuccessMessage();
//   const productDetails = await cartPage.getProductDetails('Product Name');
//     expect(productDetails).toBeTruthy();
// });

test('CART-07: empty cart message is displayed when there are no items in the cart', async ({ cartPage }) => {
  await cartPage.open();
  expect(await cartPage.isEmptyCartMessageDisplayed()).toBeTruthy();
});
