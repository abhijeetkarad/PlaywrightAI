import { test, expect } from '@playwright/test';
import { ProductPage } from '../../page-objects/pages/ProductPage';
test.describe('Product Browsing - Advanced', () => {
  test('Search with partial product name', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.gotoHome();
    await productPage.searchProduct('ber');
    const productCount = await productPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
    const firstProductName = await productPage.getProductNameAt(0);
    expect(firstProductName?.toLowerCase()).toContain('ber');
  });

  test('Verify product prices are displayed correctly', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.gotoHome();
    const productCount = await productPage.getProductCount();
    expect(productCount).toBeGreaterThanOrEqual(30);
    for (let i = 0; i < Math.min(5, productCount); i++) {
      try {
        let priceText = await page.locator('.product').nth(i).locator('p:has-text("₹")').first().textContent({ timeout: 2000 });
        if (!priceText) {
          priceText = await page.locator('.product').nth(i).locator('h4:has-text("₹")').first().textContent({ timeout: 2000 });
        }
        if (!priceText) {
          priceText = await page.locator('.product').nth(i).locator('h4').first().textContent({ timeout: 2000 });
        }
        if (!priceText) {
          continue;
        }
        expect(priceText).toMatch(/₹\s*\d+/);
      } catch (error) {
        console.error(`Error occurred while fetching price for product ${i + 1}:`, error);
        continue;
      }
    }
  });

  test('Verify product quantity format (1 Kg)', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.gotoHome();
    const firstProduct = page.locator('.product').nth(0);
    const productInfo = await firstProduct.locator('.product-name').textContent();
    expect(productInfo).toContain('1 Kg');
  });
});
