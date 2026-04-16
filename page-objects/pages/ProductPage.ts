import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {

  readonly page: Page;
  readonly products: Locator;
  readonly searchBox: Locator;
  readonly logo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('div.product h4');
    this.searchBox = page.locator('input.search-keyword');
    this.logo = page.locator('.brand.greenLogo');
  }

  async gotoHome() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }



  async searchProduct(name: string) {
    await this.searchBox.click();
    await this.searchBox.fill(name);
    await this.page.waitForTimeout(500);
  }

  async clearSearch() {
    await this.searchBox.fill('');
    await this.page.waitForTimeout(300);
  }

  async getProductCount() {
    return await this.products.count();
  }

  async getProductNameAt(index: number) {
    const productName = await this.products.nth(index).textContent();
    console.log(`Product - ${index}: ${productName}`);
    return productName;
  }

  async expectLogoVisible() {
    await expect(this.logo).toBeVisible();
  }

  async addProductToCart(index: number) {
    // Clicks the 'ADD TO CART' button for the product at the given index
    const addBtn = this.products.nth(index).locator('button:has-text("ADD TO CART")');
    await addBtn.click();
    await this.page.waitForTimeout(300);
  }
}
