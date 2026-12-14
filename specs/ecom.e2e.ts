import PageFactory from '../factories/PageFactory.js';

describe('Factory Pattern - E-commerce', () => {

    it('should login and navigate to the cart', async () => {

        const loginPage = PageFactory.create('login');
        await loginPage.open();

        await loginPage.login('standard_user', 'secret_sauce');

        const productsPage = PageFactory.create('products');
        await productsPage.verifyPage();

        await productsPage.addProduct('sauce-labs-backpack');
        await productsPage.openCart();

        const cartPage = PageFactory.create('cart');
        await cartPage.verifyPage();

        await cartPage.verifyProduct('Sauce Labs Backpack');
    });

});