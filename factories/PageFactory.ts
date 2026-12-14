import LoginPage from '../pages/LoginPage.js';
import ProductsPage from '../pages/ProductsPage.js';
import CartPage from '../pages/CartPage.js';
import CheckoutPage from '../pages/CheckoutPage.js';

export type PageType =
    | 'login'
    | 'products'
    | 'cart'
    | 'checkout';

export default class PageFactory {

    static create(pageType: 'login'): LoginPage;
    static create(pageType: 'products'): ProductsPage;
    static create(pageType: 'cart'): CartPage;
    static create(pageType: 'checkout'): CheckoutPage;

    static create(pageType: PageType) {
        switch (pageType) {
            case 'login':
                return new LoginPage();

            case 'products':
                return new ProductsPage();

            case 'cart':
                return new CartPage();

            case 'checkout':
                return new CheckoutPage();

            default:
                throw new Error(`Unknown page type: ${pageType}`);
        }
    }
}