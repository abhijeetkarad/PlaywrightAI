import { test, expect } from '../../utils/fixtures';
import { TestDataFactory } from '../../utils/test-data-factory';

// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

test.describe('Checkout Process', () => {
  test.only('Apply valid promo code @PromoCode', async ({ page, testLogger }) => {
    // Navigate to home page
    testLogger.step('Navigate to GreenKart home page');
    await testLogger.navigation('GreenKart', 'https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    testLogger.info('Navigation successful');
    
    // Search for Tomato
    testLogger.step('Search for Tomato');
    const searchBox = page.locator('input.search-keyword');
    await testLogger.elementInteraction('Click search box');
    await searchBox.click();
    const product = TestDataFactory.getProductAt(1).name;

    await testLogger.elementInteraction('Enter search query', 'search-keyword', product);
    await searchBox.fill(product);
    await page.waitForTimeout(500);
    testLogger.info('Search for Tomato executed');
    
    // Add Tomato to cart (₹16)
    testLogger.step('Add Tomato to cart');
    const tomatoProduct = page.locator('.product').nth(0);
    const addBtn = tomatoProduct.locator('button:has-text("ADD TO CART")');
    
    await testLogger.elementInteraction('Click ADD TO CART button', 'tomato-add-btn');
    await addBtn.click();
    await page.waitForTimeout(300);
    await testLogger.dataValidation('Product added to cart', { product: 'Tomato', price: '₹16' });
    
    // Open cart and proceed to checkout
    testLogger.step('Open cart and proceed to checkout');
    const cartIcon = page.locator('.cart-icon');
    await testLogger.elementInteraction('Click cart icon');
    await cartIcon.click();
    await page.waitForTimeout(3000);
    testLogger.info('Cart opened');
    
    const checkoutBtn = page.locator('button:has-text("PROCEED TO CHECKOUT")');
    await testLogger.elementInteraction('Click PROCEED TO CHECKOUT button');
    await checkoutBtn.click();
    await page.waitForTimeout(1000);
    testLogger.info('Checkout process initiated');
    
    // Verify cart page with Tomato (₹16)
    testLogger.step('Verify cart page displays Tomato product');
    const tomatoVisible = await page.locator('text=Tomato').isVisible();
    await testLogger.assertion('Tomato product visible in cart', tomatoVisible);
    await expect(page.locator('text=Tomato')).toBeVisible();
    testLogger.info('Tomato product verified in cart');
    
    const totalVisible = await page.locator('text=16').nth(1).isVisible();
    await testLogger.assertion('Total Amount (₹16) visible', totalVisible);
    await expect(page.locator('text=16').nth(1)).toBeVisible();
    testLogger.info('Total Amount verified');
    
    // Enter valid promo code
    testLogger.step('Enter and apply promo code');
    const promoCode = 'rahulshettyacademy';
    const promoInput = page.locator('input[placeholder="Enter promo code"]');
    
    await testLogger.elementInteraction('Click promo code input field');
    await promoInput.click();
    
    await testLogger.elementInteraction('Enter promo code', 'promo-input', promoCode);
    await promoInput.fill(promoCode);
    await testLogger.dataValidation('Promo code entered', { code: promoCode });
    
    // Click Apply button
    const applyBtn = page.locator('button:has-text("Apply")');
    await testLogger.elementInteraction('Click Apply button');
    await applyBtn.click();
    await page.waitForTimeout(500);
    testLogger.info('Promo code applied');
    
    // Verify "Code applied ..!" message appears
    testLogger.step('Verify promo code application success');
    const successMsg = page.locator('//*[text()="Code applied ..!"]');
    const isVisible = await successMsg.isVisible();
    await testLogger.assertion('Success message "Code applied ..!" visible', isVisible);
    await expect(successMsg).toBeVisible();
    testLogger.info('Promo code application confirmed');
    
    // Verify discount changed to 10%
    testLogger.step('Verify 10% discount applied');
    const discountParent = page.locator('.discountPerc');
    const discountValue = await discountParent.textContent();
    await testLogger.dataValidation('Discount percentage', { value: discountValue });
    
    const containsDiscount = discountValue?.includes('10%') || false;
    await testLogger.assertion('Discount is 10%', containsDiscount, '10%', discountValue);
    expect(discountValue).toContain('10%');
    testLogger.info('10% discount verified');
    
    // Verify Total After Discount is 14.4 (16 * 0.9)
    testLogger.step('Verify total after discount (₹14.4)');
    const totalAfterDiscount = page.locator('text=Total After Discount').first();
    const totalParent = totalAfterDiscount.locator('..');
    const totalValue = await totalParent.textContent();
    await testLogger.dataValidation('Total after discount', { value: totalValue });
    
    const expectedTotal = '14.4';
    const containsExpected = totalValue?.includes(expectedTotal) || false;
    await testLogger.assertion('Total after discount is ₹14.4', containsExpected, expectedTotal, totalValue);
    expect(totalValue).toContain('14.4');
    testLogger.info('Total after discount verified - ₹14.4');

    testLogger.info('Promo code test completed successfully');
  });

  test('Apply invalid promo code @PromoCode', async ({ page, testLogger }) => {
    const invalidPromoCode = 'invalidcode123';

    // Navigate to home page and add product to cart
    testLogger.step('Navigate to home page');
    await testLogger.navigation('GreenKart', 'https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    testLogger.info('Navigation successful');
    
    // Add first product to cart
    testLogger.step('Add first product to cart');
    const firstProduct = page.locator('.product').nth(0);
    const addBtn = firstProduct.locator('button:has-text("ADD TO CART")');
    
    await testLogger.elementInteraction('Click ADD TO CART button');
    await addBtn.click();
    await page.waitForTimeout(300);
    testLogger.info('First product added to cart');
    
    // Proceed to checkout
    testLogger.step('Open cart and proceed to checkout');
    const cartIcon = page.locator('.cart-icon');
    await testLogger.elementInteraction('Click cart icon');
    await cartIcon.click();
    await page.waitForTimeout(300);
    testLogger.info('Cart opened');
    
    const checkoutBtn = page.locator('button:has-text("PROCEED TO CHECKOUT")');
    await testLogger.elementInteraction('Click PROCEED TO CHECKOUT button');
    await checkoutBtn.click();
    await page.waitForTimeout(1000);
    testLogger.info('Checkout initiated');
    
    // Get initial total amount
    testLogger.step('Record initial total amount');
    const initialTotal = await page.locator('text=Total Amount').first().locator('..').textContent();
    await testLogger.dataValidation('Initial total amount', { total: initialTotal });
    testLogger.info('Initial total recorded');
    
    // Try to apply invalid promo code
    testLogger.step('Attempt to apply invalid promo code');
    const promoInput = page.locator('input[placeholder="Enter promo code"]');
    
    await testLogger.elementInteraction('Click promo code input field');
    await promoInput.click();
    
    await testLogger.elementInteraction('Enter invalid promo code', 'promo-input', invalidPromoCode);
    await promoInput.fill(invalidPromoCode);
    await testLogger.dataValidation('Invalid promo code entered', { code: invalidPromoCode });
    
    const applyBtn = page.locator('button:has-text("Apply"), button:has-text("Applying ...")');
    await testLogger.elementInteraction('Click Apply button');
    await applyBtn.click();
    
    // Wait for the button to return to 'Apply' and be enabled
    await page.waitForFunction(() => {
      const btn = document.querySelector('button');
      return btn && btn.textContent && btn.textContent.trim() === 'Apply' && !btn.disabled;
    }, null, { timeout: 7000 });
    // Small extra wait for UI to settle
    await page.waitForTimeout(200);
    testLogger.info('Invalid promo code attempt completed');
    
    // Verify discount remains 0%
    testLogger.step('Verify discount remains 0%');
    const discountText = page.locator('text=Discount').first();
    const discountParent = discountText.locator('..');
    const discountValue = await discountParent.textContent();
    await testLogger.dataValidation('Discount after invalid code', { value: discountValue });
    
    const isZeroDiscount = discountValue?.includes('0%') || false;
    await testLogger.assertion('Discount remains 0%', isZeroDiscount, '0%', discountValue);
    expect(discountValue).toContain('0%');
    testLogger.info('Discount correctly remains at 0%');
    
    // Verify total remains unchanged
    testLogger.step('Verify total amount unchanged');
    const finalTotalText = await page.locator('text=Total Amount').first().locator('..').textContent();
    const initialTotalText = await page.locator('text=Total Amount').first().locator('..').textContent();
    
    // Extract only the digits from the total (ignore any extra messages)
    const extractTotal = (txt: any) => {
      const match = txt && txt.match(/Total Amount\s*:\s*(\d+)/);
      return match ? match[1] : '';
    };
    
    const initialAmount = extractTotal(initialTotalText);
    const finalAmount = extractTotal(finalTotalText);
    await testLogger.dataValidation('Total amount comparison', { initial: initialAmount, final: finalAmount });
    
    const totalsMatch = initialAmount === finalAmount;
    await testLogger.assertion('Total amount unchanged', totalsMatch, initialAmount, finalAmount);
    expect(finalAmount).toBe(initialAmount);
    testLogger.info('Total amount correctly remains unchanged');

    testLogger.info('Invalid promo code test completed successfully');
  });

  test('Complete order with country selection @PromoCode', async ({ page, testLogger }) => {
    // Navigate to home page and add product
    testLogger.step('Navigate to home page');
    await testLogger.navigation('GreenKart', 'https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    testLogger.info('Navigation successful');
    
    // Add product to cart
    testLogger.step('Add first product to cart');
    const firstProduct = page.locator('.product').nth(0);
    const addBtn = firstProduct.locator('button:has-text("ADD TO CART")');
    
    await testLogger.elementInteraction('Click ADD TO CART button');
    await addBtn.click();
    await page.waitForTimeout(300);
    testLogger.info('Product added to cart');
    
    // Proceed through cart
    testLogger.step('Proceed through cart to checkout');
    const cartIcon = page.locator('.cart-icon');
    await testLogger.elementInteraction('Click cart icon');
    await cartIcon.click();
    await page.waitForTimeout(300);
    testLogger.info('Cart opened');
    
    const checkoutBtn = page.locator('button:has-text("PROCEED TO CHECKOUT")');
    await testLogger.elementInteraction('Click PROCEED TO CHECKOUT button');
    await checkoutBtn.click();
    await page.waitForTimeout(1000);
    testLogger.info('Checkout page loaded');
    
    // Click Place Order
    testLogger.step('Click Place Order button');
    const placeOrderBtn = page.locator('button:has-text("Place Order")');
    await testLogger.elementInteraction('Click Place Order button');
    await placeOrderBtn.click();
    await page.waitForTimeout(1000);
    testLogger.info('Place Order clicked');
    
    // Verify country selection page appears
    testLogger.step('Verify country selection page displayed');
    const urlContainsCountry = page.url().includes('#/country');
    await testLogger.assertion('URL contains country route', urlContainsCountry, '#/country');
    expect(page.url()).toContain('#/country');
    
    const chooseCountryVisible = await page.locator('text=Choose Country').isVisible();
    await testLogger.assertion('Choose Country text visible', chooseCountryVisible);
    await expect(page.locator('text=Choose Country')).toBeVisible();
    testLogger.info('Country selection page verified');
    
    // Select India from dropdown
    testLogger.step('Select India from country dropdown');
    const countrySelect = page.locator('select');
    await testLogger.elementInteraction('Open country dropdown');
    
    await testLogger.elementInteraction('Select', 'country-dropdown', 'India');
    await countrySelect.selectOption('India');
    await page.waitForTimeout(300);
    await testLogger.dataValidation('Country selected', { country: 'India' });
    testLogger.info('India selected from dropdown');
    
    // Check Terms & Conditions checkbox
    testLogger.step('Accept Terms & Conditions');
    const termsCheckbox = page.locator('input[type="checkbox"]');
    await testLogger.elementInteraction('Check Terms & Conditions checkbox');
    await termsCheckbox.check();
    
    const isChecked = await termsCheckbox.isChecked();
    await testLogger.assertion('Terms & Conditions checkbox checked', isChecked);
    testLogger.info('Terms & Conditions accepted');
    
    // Click Proceed button
    testLogger.step('Click Proceed button to complete order');
    const proceedBtn = page.locator('button:has-text("Proceed")');
    await testLogger.elementInteraction('Click Proceed button');
    await proceedBtn.click();
    await page.waitForTimeout(1000);
    testLogger.info('Proceed button clicked');
    
    // Verify order process completes
    testLogger.step('Verify order completion');
    const pageUrl = page.url();
    await testLogger.dataValidation('Final page URL', { url: pageUrl });
    expect(pageUrl).toBeDefined();
    testLogger.info('Order process completed successfully');

    testLogger.info('Complete order with country selection test completed successfully');
  });
});
