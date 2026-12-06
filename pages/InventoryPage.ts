import {Page, Locator} from '@playwright/test'; 

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly shoppingCart: Locator;
  readonly productNames: Locator;
  readonly addToCartButtons: Locator;
  readonly burgerMenuButton: Locator;
  readonly productSort: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.shoppingCart = page.locator('[data-test="shopping-cart-link"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.burgerMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.productSort = page.locator('[data-test="product-sort-container"]');
  }
    async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.productSort.selectOption(option);
  }
  async openProductByImage(productName: string) {
  await this.page.getByRole('button', { name: `View details for ${productName}` }).click();
}
async openProductByName(productName: string) {
  await this.productNames.filter({ hasText: productName }).click();
}
async addProductToCart(productName: string) {
  const item = this.page.locator('[data-test="inventory-item"]', { hasText: productName });
  await item.getByRole('button', { name: 'Add to cart' }).click();
}

async removeProductFromCart(productName: string) {
  const item = this.page.locator('[data-test="inventory-item"]', { hasText: productName });
  await item.getByRole('button', { name: 'Remove' }).click();
}
async openCart() {
  await this.shoppingCart.click();
}
}