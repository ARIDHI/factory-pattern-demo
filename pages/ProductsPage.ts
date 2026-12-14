import { $, expect } from '@wdio/globals';

export default class ProductsPage {

    async verifyPage(): Promise<void> {
        await expect($('.title')).toHaveText('Products');
    }

    async addProduct(productId: string): Promise<void> {
        await $(`#add-to-cart-${productId}`).click();
    }

    async openCart(): Promise<void> {
        await $('.shopping_cart_link').click();
    }
}