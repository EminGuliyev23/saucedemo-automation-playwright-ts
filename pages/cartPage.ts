import { Page, Locator } from '@playwright/test';

export class cartPage{
    readonly page: Page;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly pageTitle: Locator;
    readonly cartItems: Locator;

    constructor(page: Page){
        this.page = page;
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
        this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
        this.pageTitle = page.locator('[data-test="title"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
    }
    async removeProductFromCart(productName: string) {
        await this.cartItems.filter({ hasText: productName }).getByRole('button', { name: 'Remove' }).click();
    }
}