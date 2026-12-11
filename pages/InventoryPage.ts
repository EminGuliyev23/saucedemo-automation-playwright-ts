import {Page, Locator} from '@playwright/test'; 

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly shoppingCart: Locator;
  readonly productNames: Locator;
  readonly addToCartButtons: Locator;
  readonly burgerMenuButton: Locator;
  readonly productSort: Locator;
  readonly productCards: Locator;
  readonly productPrices: Locator;
  readonly logoutButton: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.shoppingCart = page.locator('[data-test="shopping-cart-link"]');
    this.productNames = page.locator('[data-test="inventory-item-name"]');
    this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
    this.burgerMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.productSort = page.locator('[data-test="product-sort-container"]');
    this.productCards = page.locator('[data-test="inventory-item"]');
    this.productPrices = page.locator('[data-test="inventory-item-price"]');
    this.logoutButton = page.locator('[data-test="logout-sidebar-link"]')
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

 private getProductCard(productName: string): Locator {
    return this.productCards.filter({ hasText: productName });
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
  const item = this.getProductCard(productName);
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