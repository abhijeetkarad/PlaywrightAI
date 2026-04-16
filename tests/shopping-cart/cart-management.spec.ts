import { test, expect } from '@playwright/test';
import { CartPage } from '../../page-objects/pages/CartPage';
import { ProductPage } from '../../page-objects/pages/ProductPage';
test.describe('Shopping Cart', () => {
  test('Add item to cart', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    await productPage.gotoHome();
    // Add Brocolli (first product)
    await page.locator('.product').nth(0).locator('button:has-text("ADD TO CART")').click();
    await cartPage.openCart();
    await expect(page.locator('.cart-items .product-info:has-text("Brocolli")').first()).toBeVisible();
  });

  test('Remove item from cart', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    await productPage.gotoHome();
    await page.locator('.product').nth(0).locator('button:has-text("ADD TO CART")').click();
    await page.waitForTimeout(300);
    await cartPage.openCart();
    await cartPage.removeProduct('Brocolli');
    await expect(page.locator('.cart-items .product-info:has-text("Brocolli")').first()).toHaveCount(0, { timeout: 5000 });
  });

  test('Proceed to checkout', async ({ page }) => {
    const productPage = new ProductPage(page);
    const cartPage = new CartPage(page);
    await productPage.gotoHome();
    // Add Tomato to cart
    await page.locator('.product').filter({ has: page.locator('text=Tomato') }).first().locator('button:has-text("ADD TO CART")').click();
    await page.waitForTimeout(300);
    await cartPage.openCart();
    // Click PROCEED TO CHECKOUT button
    await page.locator('button:has-text("PROCEED TO CHECKOUT")').click();
    await page.waitForTimeout(1000);
    expect(page.url()).toContain('#/cart');
    const productTable = page.locator('table');
    await expect(productTable).toBeVisible();
    await expect(page.getByText('Product Name', { exact: true })).toBeVisible();
    await expect(page.getByText('Quantiry', { exact: true })).toBeVisible();
    await expect(page.getByText('Price', { exact: true })).toBeVisible();
    await expect(page.locator('input[placeholder="Enter promo code"]').first()).toBeVisible();
  });
});
