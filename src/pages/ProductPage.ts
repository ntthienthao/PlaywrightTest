import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    //search elements locator
    private get searchInput() {
        return this.page.locator('#search_product');
    }
    private get searchButton() {
        return this.page.locator('#submit_search');
    }

    //product list elements locator

    private get allProducts() {
        return this.page.locator('.features_items')
    }


    //category list elements locator
    private get categorySection() {
        return this.page.locator('#accordian');
    }

    private get womenCategory() {
        return this.categorySection.locator('a[href="#Women"]');
    }

    private get dressesCategory() {
        return this.page.locator('a[href="/category_products/1"]');
    }

    private get topCategory() {
        return this.page.locator('a[href="/category_products/2"]');
    }

    private get sareeCategory() {
        return this.page.locator('a[href="/category_products/7"]');
    }

    private get menCategory() {
        return this.categorySection.locator('a[href="#Men"]');
    }

    private get tShirtsCategory() {
        return this.page.locator('a[href="/category_products/3"]');
    }

    private get jeansCategory() {
        return this.page.locator('a[href="/category_products/6"]');
    }

    private get kidsCategory() {
        return this.categorySection.locator('a[href="#Kids"]');
    }

    private get kidsDressCategory() {
        return this.page.locator('a[href="/category_products/4"]');
    }

    private get kidsTShirtsCategory() {
        return this.page.locator('a[href="/category_products/5"]');
    }

    //brand list elements locator

    private get brandSection() {
        return this.page.locator('.brands_products');
    }


    // first product card elements locator

    private get firstProductCard() {
        return this.page.locator('.product-image-wrapper').first();
    }

    private get firstProductName() {
        return this.page
            .locator('.product-image-wrapper .productinfo p')
            .first();
    }

    private get firstProductPrice() {
        return this.firstProductCard.locator('.productinfo h2');
    }

    private get firstProductAddToCartButton() {
        return this.firstProductCard
            .locator('.productinfo')
            .locator('.add-to-cart');
    }


    // add to cart success message locator
    private get addToCartSuccessMessage() {
        return this.page.locator('#cartModal .modal-body');
    }

    private get successViewCart() {
        return this.page.locator('.modal-body a[href="/view_cart"]');
    }

    private get successContinueShopping() {
        return this.page.locator('.modal-footer button[data-dismiss="modal"]');
    }

    async open(): Promise<void> {
        await this.goto('/products');
    }

    getProductList(): Locator {
        return this.allProducts;
    }


    async searchProduct(query: string) {

        await this.searchInput.fill(query);
        await this.searchButton.click();
        // Search reloads the page as /products?search=...; wait for it before reading results.
        await this.page.waitForURL(/[?&]search=/);
    }


    getCategoryList(): Locator {
        return this.categorySection;
    }

    getWomenCategory(): Locator {
        return this.womenCategory;
    }

    getMenCategory(): Locator {
        return this.menCategory;
    }

    getKidsCategory(): Locator {
        return this.kidsCategory;
    }

    async expandWomenCategory() {
        await this.womenCategory.click();
    }

    async expandMenCategory() {
        await this.menCategory.click();
    }

    async expandKidsCategory() {
        await this.kidsCategory.click();
    }

    getDressesCategory(): Locator {
        return this.dressesCategory;
    }

    getTopCategory(): Locator {
        return this.topCategory;
    }

    getSareeCategory(): Locator {
        return this.sareeCategory;
    }

    getTShirtsCategory(): Locator {
        return this.tShirtsCategory;
    }

    getJeansCategory(): Locator {
        return this.jeansCategory;
    }

    getKidsDressCategory(): Locator {
        return this.kidsDressCategory;
    }

    getKidsTShirtsCategory(): Locator {
        return this.kidsTShirtsCategory;
    }


    getBrandList(): Locator {
        return this.brandSection;
    }

    async getSearchResults(): Promise<string[]> {
        return await this.page
            .locator('.product-image-wrapper .productinfo p')
            .allInnerTexts();
    }

    async getFirstProductInfo() {
        const name = await this.firstProductName.innerText();
        const price = await this.getText(this.firstProductPrice);

        return { name, price };
    }

    async addFirstProductToCart() {
        await this.firstProductCard.hover();
        await this.firstProductAddToCartButton.click();

        await this.successViewCart.waitFor({
            state: 'visible'
        });
    }

    async getAddToCartSuccessMessage() {
        return await this.getText(this.addToCartSuccessMessage);
    }


    async clickViewCartOnSuccessMessage() {
        await this.successViewCart.click();
    }

    async clickContinueShoppingOnSuccessMessage() {
        await this.successContinueShopping.click();
    }


}