import { Page, Locator, expect } from '@playwright/test';

export class QuantityPage {
  readonly page: Page;
  readonly products: Locator;
  readonly firstProduct: Locator;
  readonly plusBtn: Locator;
  readonly minusBtn: Locator;
  readonly quantityInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('.product');
    this.firstProduct = this.products.nth(0);
    this.plusBtn = this.firstProduct.locator('button:has-text("+"), a:has-text("+")');
    this.minusBtn = this.firstProduct.locator('button:has-text("-"), a:has-text("–")');
    this.quantityInput = this.firstProduct.locator('input[type="number"], [role="spinbutton"], .quantity input, .product-quantity input, [aria-valuenow]');
  }

  async gotoHome() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async increaseQuantity() {
    await this.plusBtn.click();
    await this.page.waitForTimeout(200);
  }

  async decreaseQuantity() {
    await this.minusBtn.click();
    await this.page.waitForTimeout(200);
  }

  async getQuantityValue() {
    return await this.quantityInput.inputValue();
  }

  async expectQuantityVisible() {
    await expect(this.quantityInput).toBeVisible();
  }
}
