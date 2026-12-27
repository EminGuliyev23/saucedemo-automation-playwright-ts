import { Page, Locator } from '@playwright/test';
export class CheckoutInformationPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly pageTitle: Locator;
    readonly errorMessage: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.pageTitle = page.locator('[data-test="title"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
    }
    async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }
    async clickContinueButton() {
        await this.continueButton.click();
    }
}