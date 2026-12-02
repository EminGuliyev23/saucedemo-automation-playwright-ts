import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

test.describe('Login Tests', () => {
   let loginPage: LoginPage;
    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    })
test('Successful Login', async ({page}) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
})
test('Failed Login', async ({page}) => {
    await loginPage.login('invalid_user', 'invalid_password');
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Username and password do not match any user in this service')
})
test('Empty Username', async ({page}) => {
    await loginPage.login('', '');
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Username is required')
})
test('Empty Password', async ({page}) => {
    await loginPage.login('standard_user', '');
    await expect(loginPage.errorMessage).toContainText('Epic sadface: Password is required')
})
});