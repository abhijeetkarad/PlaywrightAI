import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartIcon: Locator;
  readonly cartItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartIcon = page.locator('.cart-icon');
    this.cartItems = page.locator('.cart-items .product-info');
  }


  async openCart() {
    await this.cartIcon.click();
    await this.page.waitForTimeout(300);
  }

  async proceedToCheckout() {
    // Clicks the checkout button from the cart popup
    const checkoutBtn = this.page.locator('button:has-text("PROCEED TO CHECKOUT")');
    await checkoutBtn.click();
    await this.page.waitForTimeout(1000);
  }

  async isProductInCheckout(productName: string): Promise<boolean> {
    // Checks if a product is present in the checkout table
    const checkoutRows = this.page.locator('tbody tr');
    const count = await checkoutRows.count();
    for (let i = 0; i < count; i++) {
      const rowText = await checkoutRows.nth(i).textContent();
      if (rowText && rowText.toLowerCase().includes(productName.toLowerCase())) {
        return true;
      }
    }
    return false;
  }

  async isProductInCart(productName: string) {
    const product = this.cartItems.filter({ hasText: productName }).first();
    return await product.isVisible();
  }

  async removeProduct(productName: string) {
    const product = this.cartItems.filter({ hasText: productName }).first();
    const removeBtn = product.locator('xpath=..').locator('a:has-text("×")').first();
    await removeBtn.click();
    await this.page.waitForTimeout(300);
  }
}
