import { Page, Locator, expect } from '@playwright/test';

export class PromoPage {
  readonly page: Page;
  readonly promoInput: Locator;
  readonly applyBtn: Locator;
  readonly discountPerc: Locator;

  constructor(page: Page) {
    this.page = page;
    this.promoInput = page.locator('input[placeholder="Enter promo code"]');
    this.applyBtn = page.locator('button:has-text("Apply")');
    this.discountPerc = page.locator('.discountPerc');
  }

  async applyPromoCode(code: string) {
    await this.promoInput.fill(code);
    await this.applyBtn.click();
    await this.page.waitForTimeout(500);
  }

  async expectDiscount(percent: string) {
    await expect(this.discountPerc).toContainText(percent);
  }

  async isCodeApplied(): Promise<boolean> {
    // Wait for discountPerc to be visible and not 0%
    await this.discountPerc.waitFor({ state: 'visible', timeout: 2000 });
    const text = await this.discountPerc.textContent();
    return text !== null && text.trim() !== '0%';
  }

  async getDiscount(): Promise<string> {
    await this.discountPerc.waitFor({ state: 'visible', timeout: 2000 });
    const text = await this.discountPerc.textContent();
    return text ? text.trim() : '';
  }

  async getTotalAfterDiscount(): Promise<string> {
    // Assumes the total after discount is in an element with class 'discountAmt'
    const discountAmt = this.page.locator('.discountAmt');
    await discountAmt.waitFor({ state: 'visible', timeout: 2000 });
    const text = await discountAmt.textContent();
    // Remove any currency symbols and whitespace
    return text ? text.replace(/[^\d.]/g, '').trim() : '';
  }

  async getTotalAmount(): Promise<string> {
    // Assumes the total amount is in an element with class 'totAmt'
    const totAmt = this.page.locator('.totAmt');
    await totAmt.waitFor({ state: 'visible', timeout: 2000 });
    const text = await totAmt.textContent();
    return text ? text.replace(/[^\d.]/g, '').trim() : '';
  }

  async waitForApplyButton(): Promise<void> {
    // Wait for the Apply button to be enabled again (after applying promo)
    await this.applyBtn.waitFor({ state: 'attached', timeout: 2000 });
    await this.page.waitForTimeout(500); // Small buffer for UI update
  }
}
