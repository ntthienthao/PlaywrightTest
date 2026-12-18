import { test, expect } from '@fixtures/mySite.fixture';

test('PROD-01 user open product page', async ({ productPage }) => {
    await productPage.open();
    expect(await productPage.getAllProducts()).toBeTruthy();
});

test('@regression PROD-02: Searching for a product returns results', async ({ productPage }) => {
    await productPage.open();
    await productPage.searchProduct('Winter');

    const searchResults = await productPage.getSearchResults();

    expect(searchResults.length).toBeGreaterThan(0);
    expect(searchResults[0]).toContain('Winter');

    const firstProductInfo = await productPage.getFirstProductInfo();

    expect(firstProductInfo.name).toContain('Winter');
    expect(firstProductInfo.price).toContain('Rs. 600');
});


test('PROD-03:Product page show category list', async ({ productPage }) => {
    await productPage.open();
    expect(await productPage.getCategoryList()).toBeTruthy();
    expect(await productPage.getWomenCategory()).toBeTruthy();
    expect(await productPage.getMenCategory()).toBeTruthy();
    expect(await productPage.getKidsCategory()).toBeTruthy();
});

test('PROD-04:Women category show enough subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandWomenCategory();
    await expect(productPage.getDressesCategory()).toBeVisible();
    await expect(productPage.getTopCategory()).toBeVisible();
    await expect(productPage.getSareeCategory()).toBeVisible();
});

test('PROD-05:Men category show enough subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandMenCategory();
    await expect(productPage.getTShirtsCategory()).toBeVisible();
    await expect(productPage.getJeansCategory()).toBeVisible();
});

test('PROD-06:Kids category show enough subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandKidsCategory();
    await expect(productPage.getKidsDressCategory()).toBeVisible();
    await expect(productPage.getKidsTShirtsCategory()).toBeVisible();
});


test('PROD-07:Product page show brand list', async ({ productPage }) => {
    await productPage.open();
    expect(await productPage.getBrandList()).toBeTruthy();

});


test('PROD-08:Product page allow adding product to cart', async ({ productPage }) => {
    await productPage.open();
    await productPage.addFirstProductToCart();
    const successMessage = await productPage.getAddToCartSuccessMessage();
    expect(successMessage).toContain('Your product has been added to cart.');
}); 

test('PROD-09: Back to shop after adding product to cart', async ({ productPage }) => {
    await productPage.open();
    await productPage.addFirstProductToCart();
    await productPage.clickContinueShoppingOnSuccessMessage();
    expect(await productPage.getAllProducts()).toBeTruthy();
});


