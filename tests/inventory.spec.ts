import {test, expect} from '@playwright/test'
import {LoginPage} from '../pages/LoginPage'
import {InventoryPage} from '../pages/InventoryPage'

test.describe('Inventory Tests', () => {
    let inventoryPage: InventoryPage;
    
    test.beforeEach(async ({page}) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);
        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL(/inventory\.html/);  
    })
    test('Display product page', async ({ page }) =>{
        await expect(inventoryPage.pageTitle).toBeVisible();
        await expect(inventoryPage.productCards).toHaveCount(6);
    })

    test('Open Burger Menu', async ({page}) => {
        await inventoryPage.burgerMenuButton.click();
        await expect(page.locator('[data-test="logout-sidebar-link"]')).toBeVisible();
    })
    test('Product details after clicking on a product name', async ({page}) => {
        await inventoryPage.openProductByName('Sauce Labs Backpack');
        await expect(page.getByRole('button', { name: 'Back to products' })).toBeVisible();
    })
    test('Add product to the cart', async({ page }) => {
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    })
    test('Remove product from the cart', async ({ page }) => {
        await inventoryPage.addProductToCart('Sauce Labs Backpack');
        await inventoryPage.removeProductFromCart('Sauce Labs Backpack');
        await expect(inventoryPage.cartBadge).not.toBeVisible();
    })
    test('Sort products by name Z-A', async ({ page }) => {
        await inventoryPage.sortBy('za');
        const productNames = await inventoryPage.productNames.allTextContents();
        const sortedProductNames = [...productNames].sort().reverse();
        expect(productNames).toEqual(sortedProductNames);
    })
    test('Sort products by name A-Z', async ({ page }) => {
        await inventoryPage.sortBy('za');
        await inventoryPage.sortBy('az');
        const productNames = await inventoryPage.productNames.allTextContents();
        const sortedProductNames = [...productNames].sort();
        expect(productNames).toEqual(sortedProductNames);
    })
    test('Sort products by price low to high', async ({ page }) => {
        await inventoryPage.sortBy('lohi');
        const productPrices = await inventoryPage.productPrices.allTextContents();
        const sortedProductPrices = [...productPrices].sort((a, b) => parseFloat(a.replace('$', '')) - parseFloat(b.replace('$', '')));
        expect(productPrices).toEqual(sortedProductPrices);
    })
    test('Sort products by price high to low', async ({ page }) => {
        await inventoryPage.sortBy('hilo');
        const productPrices = await inventoryPage.productPrices.allTextContents();
        const sortedProductPrices = [...productPrices].sort((a, b) => parseFloat(b.replace('$', '')) - parseFloat(a.replace('$', '')));
        expect(productPrices).toEqual(sortedProductPrices);
    })
    test('Open cart page', async ({page}) => {
        await inventoryPage.openCart();
        await expect(page).toHaveURL(/cart\.html/);
    })
    test('logout from the page', async({page}) => {
        await inventoryPage.burgerMenuButton.click();
        await inventoryPage.logoutButton.click();
        await expect(page).toHaveURL('/');
    })
})