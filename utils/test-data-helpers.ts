import { TestDataFactory, Product, PromoCode } from './test-data-factory';

/**
 * Test Data Helpers - Convenience functions for common test scenarios
 * Use these in your tests without modifying test files
 */

export class TestDataHelper {
  /**
   * Get test data for cart operations
   */
  static getCartTestData() {
    return {
      product: TestDataFactory.getRandomProduct(),
      quantity: TestDataFactory.generateRandomQuantity(),
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Get test data for checkout with promo code
   */
  static getCheckoutTestData() {
    return {
      products: TestDataFactory.getRandomProducts(2),
      promoCode: TestDataFactory.getRandomPromoCode(),
      user: TestDataFactory.getRandomTestUser()
    };
  }

  /**
   * Get test data for search operations
   */
  static getSearchTestData() {
    return {
      validSearch: TestDataFactory.getRandomValidSearchTerm(),
      invalidSearch: TestDataFactory.getRandomInvalidSearchTerm(),
      edgeCaseSearch: TestDataFactory.getRandomEdgeCaseSearchTerm()
    };
  }

  /**
   * Get test data with edge cases
   */
  static getEdgeCaseTestData() {
    return {
      specialChars: TestDataFactory.getRandomEdgeCase('specialCharacters'),
      sqlInjection: TestDataFactory.getRandomEdgeCase('sqlInjection'),
      xssPattern: TestDataFactory.getRandomEdgeCase('xssPatterns'),
      unicode: TestDataFactory.getRandomEdgeCase('unicodeCharacters'),
      whitespace: TestDataFactory.getRandomEdgeCase('whitespaceVariations')
    };
  }

  /**
   * Get test data for user operations
   */
  static getUserTestData() {
    return {
      user: TestDataFactory.getRandomTestUser(),
      newUser: TestDataFactory.generateTestUser('customer'),
      password: TestDataFactory.generateTestUser().password
    };
  }

  /**
   * Get test data for quantity operations
   */
  static getQuantityTestData() {
    return {
      quantity: TestDataFactory.getRandomQuantity(),
      randomQuantity: TestDataFactory.generateRandomQuantity(),
      quantityRange: TestDataFactory.getQuantityRange(),
      multipleQuantities: [
        TestDataFactory.generateRandomQuantity(),
        TestDataFactory.generateRandomQuantity(),
        TestDataFactory.generateRandomQuantity()
      ]
    };
  }

  /**
   * Calculate total price after discount
   */
  static calculateDiscountedPrice(originalPrice: number, promoCode: PromoCode): number {
    if (promoCode.type === 'percentage') {
      return originalPrice * (1 - promoCode.discountValue / 100);
    } else {
      return Math.max(0, originalPrice - promoCode.discountValue);
    }
  }

  /**
   * Verify product matches search term
   */
  static verifyProductMatchesSearch(product: Product, searchTerm: string): boolean {
    return product.name.toLowerCase().includes(searchTerm.toLowerCase());
  }

  /**
   * Get product price display with currency
   */
  static getPriceDisplay(price: number): string {
    return `₹${price}`;
  }

  /**
   * Format discount for display
   */
  static formatDiscount(promoCode: PromoCode): string {
    return promoCode.discount;
  }

  /**
   * Get price breakdown for display
   */
  static getPriceBreakdown(product: Product, quantity: number, promoCode?: PromoCode) {
    const subtotal = product.price * quantity;
    const discountAmount = promoCode ? this.calculateDiscountedPrice(product.price, promoCode) * quantity : subtotal;
    const savings = promoCode ? subtotal - discountAmount : 0;

    return {
      productPrice: this.getPriceDisplay(product.price),
      quantity,
      subtotal: this.getPriceDisplay(subtotal),
      discount: promoCode ? this.formatDiscount(promoCode) : 'None',
      savings: this.getPriceDisplay(savings),
      total: this.getPriceDisplay(discountAmount)
    };
  }

  /**
   * Create a cart item object
   */
  static createCartItem(product: Product, quantity: number) {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity,
      total: product.price * quantity,
      category: product.category
    };
  }

  /**
   * Create multiple cart items
   */
  static createCartItems(count: number) {
    return Array.from({ length: count }, () => {
      const product = TestDataFactory.getRandomProduct();
      const quantity = TestDataFactory.generateRandomQuantity();
      return this.createCartItem(product, quantity);
    });
  }

  /**
   * Calculate cart total
   */
  static calculateCartTotal(items: any[]): number {
    return items.reduce((sum, item) => sum + item.total, 0);
  }

  /**
   * Apply promo code to cart and calculate final total
   */
  static applyPromoToCart(cartTotal: number, promoCode: PromoCode): number {
    if (promoCode.type === 'percentage') {
      return cartTotal * (1 - promoCode.discountValue / 100);
    } else {
      return Math.max(0, cartTotal - promoCode.discountValue);
    }
  }

  /**
   * Get data for multiple products order
   */
  static getMultiProductOrderData(productCount: number = 3) {
    const items = this.createCartItems(productCount);
    const cartTotal = this.calculateCartTotal(items);
    const promoCode = TestDataFactory.getRandomPromoCode();
    const finalTotal = this.applyPromoToCart(cartTotal, promoCode);

    return {
      items,
      cartTotal: this.getPriceDisplay(cartTotal),
      promoCode,
      savings: this.getPriceDisplay(cartTotal - finalTotal),
      finalTotal: this.getPriceDisplay(finalTotal),
      user: TestDataFactory.getRandomTestUser()
    };
  }

  /**
   * Get data for quantity manipulation test
   */
  static getQuantityManipulationData() {
    const product = TestDataFactory.getRandomProduct();
    const initialQuantity = 1;
    const incrementBy = TestDataFactory.generateRandomQuantity();
    const decrementBy = TestDataFactory.generateRandomQuantity();
    const finalQuantity = 1 + incrementBy - decrementBy;

    return {
      product,
      initialQuantity,
      incrementBy,
      decrementBy,
      finalQuantity: Math.max(1, finalQuantity),
      operations: [
        { action: 'increment', count: incrementBy },
        { action: 'decrement', count: decrementBy }
      ]
    };
  }

  /**
   * Get data for navigation test
   */
  static getNavigationTestData() {
    return {
      startPage: 'https://rahulshettyacademy.com/seleniumPractise/#/',
      product: TestDataFactory.getRandomProduct(),
      searchTerm: TestDataFactory.getRandomValidSearchTerm(),
      timestamp: new Date().toISOString()
    };
  }

  /**
   * Get comprehensive test report data
   */
  static generateTestReportData(testName: string) {
    return {
      testName,
      executedAt: new Date().toISOString(),
      user: TestDataFactory.getRandomTestUser(),
      product: TestDataFactory.getRandomProduct(),
      promoCode: TestDataFactory.getRandomPromoCode(),
      quantity: TestDataFactory.generateRandomQuantity(),
      duration: Math.random() * 5000 // Mock duration in ms
    };
  }

  /**
   * Reset factory cache between tests
   */
  static resetTestData(): void {
    TestDataFactory.resetCache();
  }

  /**
   * Export test data as JSON for logging
   */
  static exportAsJSON(data: any): string {
    return JSON.stringify(data, null, 2);
  }
}
