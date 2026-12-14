import { $, expect } from '@wdio/globals';

export default class CartPage {

    async verifyPage(): Promise<void> {
        await expect($('.title')).toHaveText('Your Cart');
    }

    async verifyProduct(productName: string): Promise<void> {
        await expect($('.cart_item .inventory_item_name'))
            .toHaveText(productName);
    }

    async proceedToCheckout(): Promise<void> {
        await $('#checkout').click();
    }
}