import { test, expect } from '@playwright/test';
import { HeaderPage } from '../../page-objects/pages/HeaderPage';
test.describe('Navigation and Page Structure', () => {
  test('Verify header contains GreenKart logo and search', async ({ page }) => {
    const headerPage = new HeaderPage(page);
    await headerPage.gotoHome();
    await headerPage.expectLogoVisible();
    await headerPage.expectSearchBoxVisible();
    const placeholder = await headerPage.getSearchPlaceholder();
    expect(placeholder).toContain('Search for Vegetables');
  });

  test('Verify limited offer banner is displayed', async ({ page }) => {
    const headerPage = new HeaderPage(page);
    await headerPage.gotoHome();
    await expect(page.locator('text=Limited offer').first()).toBeVisible();
  });

  test('Verify product grid layout', async ({ page }) => {
    const headerPage = new HeaderPage(page);
    await headerPage.gotoHome();
    const productsContainer = page.locator('.products');
    await expect(productsContainer).toBeVisible();
    const products = page.locator('.product');
    const productCount = await products.count();
    expect(productCount).toBeGreaterThanOrEqual(30);
  });

  test('Verify cart icon is visible in header', async ({ page }) => {
    const headerPage = new HeaderPage(page);
    await headerPage.gotoHome();
    const cartIcon = page.locator('.cart-icon');
    await expect(cartIcon).toBeVisible();
  });
});
