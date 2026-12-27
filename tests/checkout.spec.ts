import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { cartPage } from '../pages/cartPage';
import { CheckoutInformationPage } from '../pages/CheckoutPage';

test.describe('Checkout Information Tests', () => {
 let checkoutPage: CheckoutInformationPage;

 test.beforeEach(async ({ page }) => {
     const loginPage = new LoginPage(page);
     const inventoryPage = new InventoryPage(page);
     const cartpage = new cartPage(page);
     checkoutPage = new CheckoutInformationPage(page);

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        await inventoryPage.openCart();
        await cartpage.checkoutButton.click();
        await expect(page).toHaveURL(/checkout-step-one\.html/);
    })
    test('Display checkout information page elements', async ({ page }) => {
        await expect(checkoutPage.pageTitle).toBeVisible();
        await expect(checkoutPage.firstNameInput).toBeVisible();
        await expect(checkoutPage.lastNameInput).toBeVisible();
        await expect(checkoutPage.postalCodeInput).toBeVisible();
        await expect(checkoutPage.continueButton).toBeVisible();
        await expect(checkoutPage.cancelButton).toBeVisible();
    })
    test('Fill checkout information', async ({ page }) => {
        await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
        await checkoutPage.clickContinueButton();
        await expect(page).toHaveURL(/checkout-step-two\.html/);
    })
    test('Display error message when first name is empty', async ({ page }) => {
        await checkoutPage.fillCheckoutInformation('', 'Doe', '12345');
        await checkoutPage.clickContinueButton();
        await expect(checkoutPage.errorMessage).toContainText('Error: First Name is required');
    })
        test('Display error message when last name is empty', async ({ page }) => {
        await checkoutPage.fillCheckoutInformation('John', '', '12345');
        await checkoutPage.clickContinueButton();
        await expect(checkoutPage.errorMessage).toContainText('Error: Last Name is required');
    })
    test('Display error message when postal code is empty', async ({ page }) => {
        await checkoutPage.fillCheckoutInformation('John', 'Doe', '');
        await checkoutPage.clickContinueButton();
        await expect(checkoutPage.errorMessage).toContainText('Error: Postal Code is required');
    })
    test('Return to cart page after clicking cancel button', async ({ page }) => {
        await checkoutPage.cancelButton.click();
        await expect(page).toHaveURL(/cart\.html/);
    })
})