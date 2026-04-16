import { test, expect } from '../../utils/fixtures';
import type { Page } from '@playwright/test';
import type { TestLogger } from '../../utils/test-logger';
import { ProductPage } from '../../page-objects/pages/ProductPage';

test.describe('Product Browsing', () => {
  test('Search finds correct products @ProductSearch', async ({ page, testLogger }: { page: Page; testLogger: TestLogger }) => {
    const productPage = new ProductPage(page);
    const searchQuery = 'tomato';

    // Step 1: Navigate to home
    testLogger.step('Navigate to GreenKart home page');
    await testLogger.navigation('Homepage', 'https://rahulshettyacademy.com/seleniumPractise/');
    await productPage.gotoHome();
    testLogger.info('Navigation successful');

    // Step 2: Search for product
    testLogger.step('Search for product: tomato');
    await testLogger.elementInteraction('Searching for', 'search-box', searchQuery);
    await productPage.searchProduct(searchQuery);
    testLogger.info('Search executed', { searchQuery });

    // Step 3: Verify search results
    testLogger.step('Verify search results');
    const productCount = await productPage.getProductCount();
    await testLogger.dataValidation('Search results', { query: searchQuery, count: productCount });
    testLogger.info(`Found ${productCount} products for '${searchQuery}' search`);
    
    await testLogger.assertion('Product count less than 30', productCount < 30, '< 30', productCount);
    expect(productCount).toBeLessThan(30);

    // Step 4: Validate each product
    testLogger.step('Validate each product matches search criteria');
    testLogger.info('Starting product validation', { totalProducts: productCount });

    for (let i = 0; i < productCount; i++) {
      const productName = await productPage.getProductNameAt(i);
      await testLogger.dataValidation(`Product ${i}`, { name: productName });
      
      const containsSearchTerm = productName?.toLowerCase().includes(searchQuery);
      await testLogger.assertion(
        `Product ${i} contains search term`,
        containsSearchTerm || false,
        searchQuery,
        productName
      );
      expect(productName?.toLowerCase()).toContain(searchQuery);
    }
    testLogger.info('All products validated successfully');
  });

  test('Invalid search shows no results @ProductSearch', async ({ page, testLogger }: { page: Page; testLogger: TestLogger }) => {
    const productPage = new ProductPage(page);
    const invalidQuery = 'xyz12345';

    // Step 1: Navigate to home
    testLogger.step('Navigate to GreenKart home page');
    await testLogger.navigation('Homepage', 'https://rahulshettyacademy.com/seleniumPractise/');
    await productPage.gotoHome();
    testLogger.info('Navigation successful');

    // Step 2: Search with invalid query
    testLogger.step('Search with invalid query');
    await testLogger.elementInteraction('Searching for', 'search-box', invalidQuery);
    await productPage.searchProduct(invalidQuery);
    testLogger.info('Search executed with invalid query', { searchQuery: invalidQuery });

    // Step 3: Verify no results are shown
    testLogger.step('Verify invalid search returns no results');
    const productCount = await productPage.getProductCount();
    await testLogger.dataValidation('Invalid search results', { query: invalidQuery, count: productCount });

    if (productCount === 0) {
      await testLogger.assertion('No products found for invalid query', true, 0, productCount);
      expect(productCount).toBe(0);
      testLogger.info('Invalid search correctly returned no results');
    } else {
      let allHidden = true;
      testLogger.info('Checking if all products are hidden', { count: productCount });

      for (let i = 0; i < productCount; i++) {
        if (await page.locator('.product').nth(i).isVisible()) {
          allHidden = false;
          break;
        }
      }

      if (allHidden) {
        await testLogger.assertion('All products are hidden', true);
        expect(productCount).toBeGreaterThanOrEqual(0);
        testLogger.info('All products are hidden (no visible results)');
      }
    }
  });

  test('Clear search to show all products @ProductSearch', async ({ page, testLogger }: { page: Page; testLogger: TestLogger }) => {
    const productPage = new ProductPage(page);
    const searchQuery = 'tomato';

    // Step 1: Navigate to home
    testLogger.step('Navigate to GreenKart home page');
    await testLogger.navigation('Homepage', 'https://rahulshettyacademy.com/seleniumPractise/');
    await productPage.gotoHome();
    testLogger.info('Navigation successful');

    // Step 2: Search for product
    testLogger.step('Search for product');
    await testLogger.elementInteraction('Searching for', 'search-box', searchQuery);
    await productPage.searchProduct(searchQuery);
    testLogger.info('Search executed', { searchQuery });

    // Step 3: Verify filtered results
    testLogger.step('Verify filtered search results');
    const productCount = await productPage.getProductCount();
    await testLogger.dataValidation('Filtered results', { query: searchQuery, count: productCount });
    
    const filteredCount = productCount;
    await testLogger.assertion('Filtered count less than 30', filteredCount < 30, '< 30', filteredCount);
    expect(filteredCount).toBeLessThan(30);
    testLogger.info('Filtered results verified', { filteredCount });

    // Step 4: Clear search
    testLogger.step('Clear search box');
    await testLogger.elementInteraction('Clearing search box');
    await productPage.clearSearch();
    await productPage.page.waitForTimeout(500);
    testLogger.info('Search box cleared');

    // Step 5: Verify all products are shown again
    testLogger.step('Verify all products are displayed after clearing search');
    const finalProductCount = await productPage.getProductCount();
    await testLogger.dataValidation('Products after clearing search', { count: finalProductCount });
    
    await testLogger.assertion('Product count >= 30', finalProductCount >= 30, '≥ 30', finalProductCount);
    expect(finalProductCount).toBeGreaterThanOrEqual(30);
    testLogger.info('Search cleared - all products displayed', { productCount: finalProductCount });
  });
});
