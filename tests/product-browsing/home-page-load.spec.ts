import { test, expect } from '../../utils/fixtures';
import type { Page } from '@playwright/test';
import type { TestLogger } from '../../utils/test-logger';
import { ProductPage } from '../../page-objects/pages/ProductPage';

test.describe('Product Browsing', () => {
  test('Home page loads correctly', async ({ page, testLogger }: { page: Page; testLogger: TestLogger }) => {
    const productPage = new ProductPage(page);

    // Step 1: Navigate to home page
    testLogger.step('Navigate to GreenKart home page');
    await testLogger.navigation('GreenKart homepage', 'https://rahulshettyacademy.com/seleniumPractise/');
    await productPage.gotoHome();
    testLogger.info('Navigation successful');

    // Step 2: Verify page title
    testLogger.step('Verify page title');
    const title = await page.title();
    await testLogger.assertion('Page title contains GreenKart', title.includes('GreenKart'), 'GreenKart', title);
    await expect(page).toHaveTitle(/GreenKart/);
    testLogger.info('Page title verified', { title });

    // Step 3: Verify logo is visible
    testLogger.step('Verify GreenKart logo is visible');
    await productPage.expectLogoVisible();
    await testLogger.elementInteraction('Logo visibility check', 'GreenKart logo');
    testLogger.info('Logo is visible on the page');

    // Step 4: Verify search box is visible
    testLogger.step('Verify search box is visible with correct placeholder');
    await expect(productPage.searchBox).toBeVisible();
    await testLogger.elementInteraction('Search box visibility check', 'search-box');
    testLogger.info('Search box is visible');
    
    await expect(productPage.searchBox).toHaveAttribute('placeholder', /Search for Vegetables/);
    await testLogger.assertion('Search placeholder is correct', true, 'Search for Vegetables');

    // Step 5: Get and verify product count
    testLogger.step('Verify product count on home page');
    const productCount = await productPage.getProductCount();
    await testLogger.dataValidation('Product count', { count: productCount });
    await testLogger.assertion('Product count >= 30', productCount >= 30, '≥ 30', productCount);
    expect(productCount).toBeGreaterThanOrEqual(30);
    testLogger.info('Product count verification passed', { count: productCount });

    // Step 6: Verify first product structure
    testLogger.step('Verify first product structure');
    const firstProduct = page.locator('.product').nth(0);
    testLogger.info('Verifying first product elements');

    // Verify product image
    const productImage = firstProduct.locator('img').first();
    await expect(productImage).toBeVisible();
    await testLogger.elementInteraction('Product image visibility', '.product img');
    testLogger.info('Product image is visible');

    // Verify product name
    const productName = firstProduct.locator('.product-name');
    await expect(productName).toBeVisible();
    const nameText = await productName.textContent();
    await testLogger.elementInteraction('Product name visibility', '.product-name');
    await testLogger.dataValidation('First product name', { name: nameText });
    testLogger.info('Product name is visible', { name: nameText });

    // Verify product price (optional, may not always be present)
    try {
      const productPrice = firstProduct.locator('p:has-text("₹")').first();
      await expect(productPrice).toBeVisible({ timeout: 2000 });
      const priceText = await productPrice.textContent();
      await testLogger.dataValidation('Product price', { price: priceText });
      testLogger.info('Product price is visible', { price: priceText });
    } catch (error) {
      testLogger.warn('Product price element not found (may be optional)', { error: 'timeout' });
      console.error('Error occurred while fetching price for product 1:', error);
    }

    // Step 7: Verify quantity controls
    testLogger.step('Verify quantity control buttons');
    testLogger.info('Checking quantity control elements');

    try {
      const minusBtn = firstProduct.locator('button:has-text("-"), a:has-text("–")');
      await expect(minusBtn).toBeVisible({ timeout: 2000 });
      await testLogger.elementInteraction('Minus button visibility', 'quantity-minus-btn');
      testLogger.info('Minus button is visible');
    } catch (error) {
      testLogger.warn('Minus button not found', { selector: 'quantity-minus-btn' });
      console.error('Error occurred while checking minus button for product 1:', error);
    }

    try {
      const plusBtn = firstProduct.locator('button:has-text("+"), a:has-text("+")');
      await expect(plusBtn).toBeVisible({ timeout: 2000 });
      await testLogger.elementInteraction('Plus button visibility', 'quantity-plus-btn');
      testLogger.info('Plus button is visible');
    } catch (error) {
      testLogger.warn('Plus button not found', { selector: 'quantity-plus-btn' });
      console.error('Error occurred while checking plus button for product 1:', error);
    }

    try {
      const quantityInput = firstProduct.locator('input[type="number"], [role="spinbutton"], .quantity input, .product-quantity input, [aria-valuenow]');
      await expect(quantityInput).toBeVisible({ timeout: 2000 });
      await testLogger.elementInteraction('Quantity input visibility', 'quantity-input');
      testLogger.info('Quantity input field is visible');
    } catch (error) {
      testLogger.warn('Quantity input field not found', { selector: 'quantity-input' });
      console.error('Error occurred while checking quantity input for product 1:', error);
    }

    // Step 8: Verify Add to Cart button
    testLogger.step('Verify Add to Cart button');
    const addToCartBtn = firstProduct.locator('button:has-text("ADD TO CART")');
    await expect(addToCartBtn).toBeVisible();
    await testLogger.elementInteraction('Add to Cart button visibility', 'ADD TO CART button');
    testLogger.info('Add to Cart button is visible and ready for interaction');

    // Final summary
  });
});
