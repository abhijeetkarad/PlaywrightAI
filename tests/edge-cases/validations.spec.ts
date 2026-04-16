import { test, expect } from '@playwright/test';
import { ProductPage } from '../../page-objects/pages/ProductPage';
import { CartPage } from '../../page-objects/pages/CartPage';
import { CheckoutPage } from '../../page-objects/pages/CheckoutPage';
test.describe('Edge Cases', () => {
  test('High quantity selection', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    await productPage.gotoHome();
    const firstProduct = page.locator('.product').nth(0);
    const quantityInput = firstProduct.locator('input[type="number"]');
    await quantityInput.click();
    await quantityInput.clear();
    await quantityInput.fill('999');
    await expect(quantityInput).toHaveValue('999');
    await firstProduct.locator('button:has-text("ADD TO CART")').click();
    await page.waitForTimeout(300);
    await cartPage.openCart();
    const cartItem = page.locator('li, .cart-items, .cart-item, .cart-info, .cartTable, .cart-preview').first();
    await expect(cartItem).toBeVisible();
  });

  test('Proceed without country selection', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    await productPage.gotoHome();
    const firstProduct = page.locator('.product').nth(0);
    await firstProduct.locator('button:has-text("ADD TO CART")').click();
    await page.waitForTimeout(300);
    await cartPage.openCart();
    await page.locator('button:has-text("PROCEED TO CHECKOUT")').click();
    await page.waitForTimeout(1000);
    await checkoutPage.placeOrder();
    expect(page.url()).toContain('#/country');
    const proceedBtn = page.locator('button:has-text("Proceed")');
    const isDisabled = await proceedBtn.isDisabled();
    if (!isDisabled) {
      await proceedBtn.click();
      await page.waitForTimeout(500);
      expect(page.url()).toContain('#/country');
    } else {
      await expect(proceedBtn).toBeDisabled();
    }
  });
});
