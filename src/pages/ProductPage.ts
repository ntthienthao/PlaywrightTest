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

    private get WomenCategory() {
        return this.categorySection.locator('a[href="#Women"]');
    }

    private get DressesCategory() {
        return this.page.locator('a[href="/category_products/1"]');
    }

    private get TopCategory() {
        return this.page.locator('a[href="/category_products/2"]');
    }

    private get SareeCategory() {
        return this.page.locator('a[href="/category_products/7"]');
    }

    private get MenCategory() {
        return this.categorySection.locator('a[href="#Men"]');
    }

    private get TShirtsCategory() {
        return this.page.locator('a[href="/category_products/3"]');
    }

    private get JeansCategory() {
        return this.page.locator('a[href="/category_products/6"]');
    }

    private get KidsCategory() {
        return this.categorySection.locator('a[href="#Kids"]');
    }

    private get KidsDressCategory() {
        return this.page.locator('a[href="/category_products/4"]');
    }

    private get KidsTShirtsCategory() {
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

    async getAllProducts() {
        return await this.isVisible(this.allProducts);
    }


    async searchProduct(query: string) {

        await this.searchInput.fill(query);
        await this.searchButton.click();
        // Search reloads the page as /products?search=...; wait for it before reading results.
        await this.page.waitForURL(/[?&]search=/);
    }


    async getCategoryList() {
        return await this.isVisible(this.categorySection);
    }

    async getWomenCategory() {
        return await this.isVisible(this.WomenCategory);
    }

    async getMenCategory() {
        return await this.isVisible(this.MenCategory);
    }

    async getKidsCategory() {
        return await this.isVisible(this.KidsCategory);
    }

    async expandWomenCategory() {
        await this.WomenCategory.click();
    }

    async expandMenCategory() {
        await this.MenCategory.click();
    }

    async expandKidsCategory() {
        await this.KidsCategory.click();
    }

    getDressesCategory(): Locator {
        return this.DressesCategory;
    }

    getTopCategory(): Locator {
        return this.TopCategory;
    }

    getSareeCategory(): Locator {
        return this.SareeCategory;
    }

    getTShirtsCategory(): Locator {
        return this.TShirtsCategory;
    }

    getJeansCategory(): Locator {
        return this.JeansCategory;
    }

    getKidsDressCategory(): Locator {
        return this.KidsDressCategory;
    }

    getKidsTShirtsCategory(): Locator {
        return this.KidsTShirtsCategory;
    }


    async getBrandList() {
        return await this.isVisible(this.brandSection);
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