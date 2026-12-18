import { test, expect } from '@fixtures/mySite.fixture';

test('@smoke PROD-01: Product page opens', async ({ productPage }) => {
    await productPage.open();
    await expect(productPage.getProductList()).toBeVisible();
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

test('@regression PROD-03: Product page shows the category list', async ({ productPage }) => {
    await productPage.open();
    await expect(productPage.getCategoryList()).toBeVisible();
    await expect(productPage.getWomenCategory()).toBeVisible();
    await expect(productPage.getMenCategory()).toBeVisible();
    await expect(productPage.getKidsCategory()).toBeVisible();
});

test('@regression PROD-04: Women category shows its subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandWomenCategory();
    await expect(productPage.getDressesCategory()).toBeVisible();
    await expect(productPage.getTopCategory()).toBeVisible();
    await expect(productPage.getSareeCategory()).toBeVisible();
});

test('@regression PROD-05: Men category shows its subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandMenCategory();
    await expect(productPage.getTShirtsCategory()).toBeVisible();
    await expect(productPage.getJeansCategory()).toBeVisible();
});

test('@regression PROD-06: Kids category shows its subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandKidsCategory();
    await expect(productPage.getKidsDressCategory()).toBeVisible();
    await expect(productPage.getKidsTShirtsCategory()).toBeVisible();
});

test('@regression PROD-07: Product page shows the brand list', async ({ productPage }) => {
    await productPage.open();
    await expect(productPage.getBrandList()).toBeVisible();
});

test('@smoke @regression PROD-08: Product can be added to the cart', async ({ productPage }) => {
    await productPage.open();
    await productPage.addFirstProductToCart();
    expect(await productPage.getAddToCartSuccessMessage()).toContain('Your product has been added to cart.');
});

test('@regression PROD-09: User can continue shopping after adding a product', async ({ productPage }) => {
    await productPage.open();
    await productPage.addFirstProductToCart();
    await productPage.clickContinueShoppingOnSuccessMessage();
    await expect(productPage.getProductList()).toBeVisible();
});
