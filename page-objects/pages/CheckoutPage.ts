import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  checkTermsAndProceed() {
    throw new Error('Method not implemented.');
  }
  readonly page: Page;
  readonly firstProduct: Locator;
  readonly secondProduct: Locator;
  readonly firstAddBtn: Locator;
  readonly secondAddBtn: Locator;
  readonly cartIcon: Locator;
  readonly checkoutBtn: Locator;
  readonly promoInput: Locator;
  readonly applyBtn: Locator;
  readonly discountPerc: Locator;
  readonly rows: Locator;
  readonly deleteBtn: Locator;
  readonly placeOrderBtn: Locator;
  readonly countrySelect: Locator;
  readonly options: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstProduct = page.locator('.product').nth(0);
    this.secondProduct = page.locator('.product').nth(1);
    this.firstAddBtn = this.firstProduct.locator('button:has-text("ADD TO CART")');
    this.secondAddBtn = this.secondProduct.locator('button:has-text("ADD TO CART")');
    this.cartIcon = page.locator('.cart-icon');
    this.checkoutBtn = page.locator('button:has-text("PROCEED TO CHECKOUT")');
    this.promoInput = page.locator('input[placeholder="Enter promo code"]');
    this.applyBtn = page.locator('button:has-text("Apply")');
    this.discountPerc = page.locator('.discountPerc');
    this.rows = page.locator('tbody tr');
    this.deleteBtn = page.locator('button:has-text("×")').first();
    this.placeOrderBtn = page.locator('button:has-text("Place Order")');
    this.countrySelect = page.locator('select');
    this.options = this.countrySelect.locator('option');
  }

  async gotoHome() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async addFirstProduct() {
    await this.firstAddBtn.click();
    await this.page.waitForTimeout(300);
  }

  async addSecondProduct() {
    await this.secondAddBtn.click();
    await this.page.waitForTimeout(300);
  }

  async goToCheckout() {
    await this.cartIcon.click();
    await this.page.waitForTimeout(300);
    await this.checkoutBtn.click();
    await this.page.waitForTimeout(1000);
  }

  async getTotalBeforePromo() {
    return await this.page.locator('text=Total Amount').first().locator('..').textContent();
  }

  async applyPromoCode(code: string) {
    await this.promoInput.fill(code);
    await this.applyBtn.click();
    await this.page.waitForTimeout(5000);
  }

  async expectDiscount(percent: string) {
    await expect(this.discountPerc).toContainText(percent);
  }

  async countRows() {
    return await this.rows.count();
  }

  async deleteFirstItemIfVisible() {
    const isVisible = await this.deleteBtn.isVisible().catch(() => false);
    if (isVisible) {
      await this.deleteBtn.click();
      await this.page.waitForTimeout(300);
      return true;
    }
    return false;
  }

  async placeOrder() {
    await this.placeOrderBtn.click();
    await this.page.waitForTimeout(1000);
  }

  async getCountryOptions() {
    return await this.options.allTextContents();
  }

  async expectCountryDropdownVisible() {
    await expect(this.countrySelect).toBeVisible();
  }

  getUrl() {
    return this.page.url();
  }
}
