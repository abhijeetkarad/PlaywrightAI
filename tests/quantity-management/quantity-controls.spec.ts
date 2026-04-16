import { test, expect } from '@playwright/test';
import { QuantityPage } from '../../page-objects/pages/QuantityPage';
test.describe('Quantity Management', () => {
  test('Increase quantity', async ({ page }) => {
    const quantityPage = new QuantityPage(page);
    await quantityPage.gotoHome();
    await quantityPage.expectQuantityVisible();
    const initialValue = await quantityPage.getQuantityValue();
    expect(['1', 1]).toContain(initialValue);
    for (let i = 0; i < 3; i++) {
      await quantityPage.increaseQuantity();
    }
    const finalValue = await quantityPage.getQuantityValue();
    expect(['4', 4]).toContain(finalValue);
  });

  test('Decrease quantity', async ({ page }) => {
    const quantityPage = new QuantityPage(page);
    await quantityPage.gotoHome();
    await quantityPage.expectQuantityVisible();
    for (let i = 0; i < 2; i++) {
      await quantityPage.increaseQuantity();
    }
    const midValue = await quantityPage.getQuantityValue();
    expect(['3', 3]).toContain(midValue);
    for (let i = 0; i < 2; i++) {
      await quantityPage.decreaseQuantity();
    }
    const finalValue = await quantityPage.getQuantityValue();
    expect(['1', 1]).toContain(finalValue);
  });

  test('Add with custom quantity', async ({ page }) => {
    const quantityPage = new QuantityPage(page);
    await quantityPage.gotoHome();
    await quantityPage.expectQuantityVisible();
    for (let i = 0; i < 4; i++) {
      await quantityPage.increaseQuantity();
      await page.waitForTimeout(100);
    }
    // Verify quantity is 5
    const finalValue = await quantityPage.getQuantityValue();
    expect(['5', 5]).toContain(finalValue);
    // Click ADD TO CART
    const addBtn = page.locator('button:has-text("ADD TO CART")').first();
    await addBtn.click();
    await page.waitForTimeout(300);
    // Open cart to verify
    const cartIcon = page.locator('.cart-icon');
    await cartIcon.click();
    await page.waitForTimeout(300);
    // Verify quantity in cart is 5 (look for '5 Nos.')
    const quantityInCart = page.locator('text=5 Nos.').first();
    await expect(quantityInCart).toBeVisible();
    // Verify price is 5x the unit price (first product is Brocolli at ₹120, so 5*120=600)
    // The cart should show the price for 5 items
    const priceInCart = page.locator('text=600').first();
    await expect(priceInCart).toBeVisible();
  });
});
