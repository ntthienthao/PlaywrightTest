import { Page } from '@playwright/test';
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

    private get productCards() {
        return this.page.locator('.product-image-wrapper');
    }


    //category list elements locator
    private get categorySection() {
        return this.page.locator('#accordian');
    }

    private get WomenCategory() {
        return this.page.getByText('Women', { exact: true });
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
        return this.page.getByText('Men', { exact: true });
    }

    private get TShirtsCategory() {
        return this.page.locator('a[href="/category_products/3"]');
    }

    private get JeansCategory() {
        return this.page.locator('a[href="/category_products/6"]');
    }

    private get KidsCategory() {
        return this.page.getByText('Kids', { exact: true });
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

    private get firstProductImage() {
        return this.firstProductCard.locator('img');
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

    private get firstProductViewProductButton() {
        return this.firstProductCard.getByRole('link', { name: 'View Product' });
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
    console.log('Current URL:', this.page.url());

    console.log(
        'Search input count:',
        await this.searchInput.count()
    );

    console.log(
        'Page title:',
        await this.page.title()
    );

    await this.searchInput.fill(query);
    await this.searchButton.click();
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
        return this.WomenCategory.click();
    }

    async expandMenCategory() {
        return this.MenCategory.click();
    }

    async expandKidsCategory() {
        return this.KidsCategory.click();
    }

    async getDressesCategory() {
        return this.DressesCategory;
    }

    async getTopCategory() {
        return this.TopCategory;
    }

    async getSareeCategory() {
        return this.SareeCategory;
    }

    async getTShirtsCategory() {
        return this.TShirtsCategory;
    }

    async getJeansCategory() {
        return this.JeansCategory;
    }

    async getKidsDressCategory() {
        return this.KidsDressCategory;
    }

    async getKidsTShirtsCategory() {
        return this.KidsTShirtsCategory;
    }



    async getBrandList() {
        return await this.isVisible(this.brandSection);
    }

    async addProductToCart(productName: string) {
        const product = this.page.locator(`.product-item:has-text("${productName}")`);
        await product.locator('button[data-qa="add-to-cart"]').click();
    }

    async getCartCount() {
        const cartCount = await this.page.locator('.cart-count').innerText();
        return parseInt(cartCount, 10);
    }

    async selectCategory(categoryName: string) {
        const category = this.page.locator(`.category-item:has-text("${categoryName}")`);
        await category.click();
    }

    async getSubcategories() {
        return await this.page.locator('.subcategory-list .subcategory-item').all();
    }

    async getProductInfo(productName: string) {
        const product = this.page.locator(`.product-item:has-text("${productName}")`);
        const name = await product.locator('.product-name').innerText();
        const price = await product.locator('.product-price').innerText();
        return { name, price };
    }

    async getSearchInput(){
        return await this.searchInput;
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

    // async addFirstProductToCart() {
    //     await this.firstProductCard.hover();
    //     await this.firstProductAddToCartButton.click();

    // }

    async addFirstProductToCart() {
    await this.firstProductCard.hover();
    await this.firstProductAddToCartButton.click();

    await this.successViewCart.waitFor({
        state: 'visible'
    });
}

//     async addFirstProductToCart() {
//     await this.firstProductCard.hover();

//     const buttons = this.firstProductCard.locator('.add-to-cart');

//     const count = await buttons.count();
//     console.log('Total buttons:', count);

//     const elements = await buttons.evaluateAll(elements =>
//         elements.map((element, index) => ({
//             index,
//             html: element.outerHTML,
//             parentHTML: element.parentElement?.outerHTML
//         }))
//     );

//     console.log(JSON.stringify(elements, null, 2));
// }

    async getAddToCartSuccessMessage() {
        return await this.getText(this.addToCartSuccessMessage);
    }

    // async clickViewCartOnSuccessMessage() {
    //     await this.successViewCart.click();
    // }

    private get successModal() {
    return this.page.locator('.modal-content');
}
    


async clickViewCartOnSuccessMessage() {
    await this.successViewCart.click();
}

    async clickContinueShoppingOnSuccessMessage() {
        await this.successContinueShopping.click();
    }





}