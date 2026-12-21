import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import {InventoryPage} from '../pages/InventoryPage'
import {cartPage} from '../pages/cartPage'

test.describe('Cart Tests', () => {
    let inventoryPage: InventoryPage;
    let cartpage: cartPage;

    test.beforeEach(async ({page}) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        cartpage = new cartPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        await inventoryPage.openCart();
        await expect(page).toHaveURL(/cart\.html/);  
    })
    test('Display item in the cart page', async ({ page }) =>{
        await expect(cartpage.pageTitle).toBeVisible();
        await expect(cartpage.cartItems).toHaveCount(1);
        await expect(cartpage.cartItems.filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
    })
    test('Remove item from the cart page', async ({ page }) =>{
        await cartpage.removeProductFromCart('Sauce Labs Backpack');
        await expect(cartpage.cartItems).toHaveCount(0);
    })
    test('Return to inventory page after clicking continue shopping button', async ({ page }) =>{
        await cartpage.continueShoppingButton.click();
        await expect(page).toHaveURL(/inventory\.html/);
    })
    test('Proceed to checkout after clicking checkout button', async ({ page }) =>{
        await cartpage.checkoutButton.click();
        await expect(page).toHaveURL(/checkout-step-one\.html/);
    })
})