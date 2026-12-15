import { test, expect } from '@fixtures/mySite.fixture';

test('PROD-01 user open product page', async ({ productPage }) => {
    await productPage.open();
    expect(await productPage.getAllProducts()).toBeTruthy();
});

test('@regression PROD-02: Searching for a product returns results', async ({ productPage }) => {
    await productPage.open();
    await productPage.searchProduct('Winter');

    const searchResults = await productPage.getSearchResults();

    console.log('Search results:', searchResults);

    expect(searchResults.length).toBeGreaterThan(0);
    expect(searchResults[0]).toContain('Winter');

    const firstProductInfo = await productPage.getFirstProductInfo();

    expect(firstProductInfo.name).toContain('Winter');
    expect(firstProductInfo.price).toContain('Rs. 600');
});


test('PROD-03:Product page show category list', async ({ productPage }) => {
    await productPage.open();
    await productPage.getCategoryList();
    expect(await productPage.getCategoryList()).toBeTruthy();
    expect(await productPage.getWomenCategory()).toBeTruthy();
    expect(await productPage.getMenCategory()).toBeTruthy();
    expect(await productPage.getKidsCategory()).toBeTruthy();
});

test('PROD-04:Women category show enough subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandWomenCategory();
    expect(await productPage.getDressesCategory()).toBeTruthy();
    expect(await productPage.getTopCategory()).toBeTruthy();
    expect(await productPage.getSareeCategory()).toBeTruthy();
});

test('PROD-05:Men category show enough subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandMenCategory();
    expect(await productPage.getTShirtsCategory()).toBeTruthy();
    expect(await productPage.getJeansCategory()).toBeTruthy();
});

test('PROD-06:Kids category show enough subcategories', async ({ productPage }) => {
    await productPage.open();
    await productPage.expandKidsCategory();
    expect(await productPage.getKidsDressCategory()).toBeTruthy();
    expect(await productPage.getKidsTShirtsCategory()).toBeTruthy();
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

// test('PROD-10: View cart after adding product to cart', async ({ productPage }) => {
//     await productPage.open();
//     await productPage.addFirstProductToCart();
//     await productPage.clickViewCartOnSuccessMessage();
//     expect(await productPage.getCartCount()).toBeGreaterThan(0);
// });


