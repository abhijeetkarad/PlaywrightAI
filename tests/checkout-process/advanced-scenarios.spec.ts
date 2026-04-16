import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../page-objects/pages/CheckoutPage';
// spec: specs/greenkart-test-plan.md
// seed: tests/seed.spec.ts

test.describe('Checkout Process - Advanced', () => {
  test('Apply promo code on multiple items @PromoCode', async ({ page }) => {
    const checkout = new CheckoutPage(page);
    await checkout.gotoHome();
    await checkout.addFirstProduct();
    await checkout.addSecondProduct();
    await checkout.goToCheckout();
    await checkout.applyPromoCode('rahulshettyacademy');
    await checkout.expectDiscount('10%');
  });

  test('Clear cart item from checkout page', async ({ page }) => {
    const checkout = new CheckoutPage(page);
    await checkout.gotoHome();
    await checkout.addFirstProduct();
    await checkout.goToCheckout();
    const countBefore = await checkout.countRows();
    const deleted = await checkout.deleteFirstItemIfVisible();
    if (deleted) {
      const countAfter = await checkout.countRows();
      expect(countAfter).toBeLessThan(countBefore);
    }
  });

  test('Country dropdown contains India', async ({ page }) => {
    const checkout = new CheckoutPage(page);
    await checkout.gotoHome();
    await checkout.addFirstProduct();
    await checkout.goToCheckout();
    await checkout.placeOrder();
    expect(checkout.getUrl()).toContain('#/country');
    await checkout.expectCountryDropdownVisible();
    const optionCount = await checkout.options.count();
    expect(optionCount).toBeGreaterThan(0);
    const indiaOption = await checkout.getCountryOptions();
    expect(indiaOption).toContain('India');
  });
});
