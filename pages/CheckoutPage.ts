import { $, expect } from '@wdio/globals';

export default class CheckoutPage {

    async verifyPage(): Promise<void> {
        await expect($('.title')).toHaveText('Checkout: Your Information');
    }

    async fillInformation(
        firstName: string,
        lastName: string,
        postalCode: string
    ): Promise<void> {
        await $('#first-name').setValue(firstName);
        await $('#last-name').setValue(lastName);
        await $('#postal-code').setValue(postalCode);
    }

    async continueCheckout(): Promise<void> {
        await $('#continue').click();
    }
}