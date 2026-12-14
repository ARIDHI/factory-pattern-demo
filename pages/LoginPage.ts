import { $, browser } from '@wdio/globals';

export default class LoginPage {

    async open(): Promise<void> {
        await browser.url('/');
    }

    async login(username: string, password: string): Promise<void> {
        await $('#user-name').setValue(username);
        await $('#password').setValue(password);
        await $('#login-button').click();
    }
}