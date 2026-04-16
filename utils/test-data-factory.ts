import * as fs from 'fs';
import * as path from 'path';
import { FakerHelper } from './faker-config';

/**
 * Interface definitions for type safety
 */
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  availability: boolean;
  searchable: boolean;
}

export interface PromoCode {
  id: string;
  code: string;
  discount: string;
  discountValue: number;
  type: 'percentage' | 'fixed';
  isActive: boolean;
  expiryDate: string;
  description: string;
}

export interface SearchTerm {
  term: string;
  expectedResults?: number;
  category?: string;
  description?: string;
  type?: string;
  shouldCrash?: boolean;
}

export interface TestUser {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  isActive: boolean;
}

export interface Quantity {
  id: string;
  name: string;
  quantity: number;
  category: string;
}

/**
 * TestDataFactory - Read from JSON or generate with Faker
 * Main factory class for all test data management
 */
export class TestDataFactory {
  private static dataPath = path.join(__dirname, 'test-data');
  private static productData: { products: Product[] } | null = null;
  private static promoCodeData: { promoCodes: PromoCode[]; invalidCodes: string[] } | null = null;
  private static searchTermData: any = null;
  private static edgeCaseData: any = null;
  private static userData: { testUsers: TestUser[] } | null = null;
  private static quantityData: any = null;

  /**
   * Load JSON file from test-data folder
   */
  private static loadJsonFile(filename: string): any {
    try {
      const filePath = path.join(this.dataPath, filename);
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(fileContent);
    } catch (error) {
      console.warn(`Failed to load ${filename}:`, error);
      return null;
    }
  }

  /**
   * Get all products from JSON
   */
  static getProducts(): Product[] {
    if (!this.productData) {
      this.productData = this.loadJsonFile('products.json');
      if (!this.productData) {
        console.error('Failed to load products.json');
        return [];
      }
    }
    return this.productData?.products || [];
  }

  /**
   * Get product by index (exact data)
   * Usage: getProductAt(0) for first product
   */
  static getProductAt(index: number): Product {
    const products = this.getProducts();
    if (index < 0 || index >= products.length) {
      throw new Error(`Product index ${index} out of range (0-${products.length - 1})`);
    }
    return products[index];
  }

  /**
   * Get random product from JSON
   * Usage: getRandomProduct() for random selection
   */
  static getRandomProduct(): Product {
    const products = this.getProducts();
    if (products.length === 0) {
      throw new Error('No products available');
    }
    return products[Math.floor(Math.random() * products.length)];
  }

  /**
   * Get product by name (exact match)
   * Usage: getProductByName('tomato') for specific product
   */
  static getProductByName(name: string): Product | undefined {
    const products = this.getProducts();
    return products.find(p => p.name.toLowerCase() === name.toLowerCase());
  }

  /**
   * Get multiple random products
   * Usage: getRandomProducts(3) for 3 random products
   */
  static getRandomProducts(count: number): Product[] {
    const products = this.getProducts();
    const shuffled = [...products].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
  }

  /**
   * Get multiple products by indices (exact data, in order)
   * Usage: getProductsAt([0, 2, 4]) for specific products
   */
  static getProductsAt(indices: number[]): Product[] {
    const products = this.getProducts();
    return indices.map(index => {
      if (index < 0 || index >= products.length) {
        throw new Error(`Product index ${index} out of range (0-${products.length - 1})`);
      }
      return products[index];
    });
  }

  /**
   * Get all active promo codes from JSON
   */
  static getPromoCodes(): PromoCode[] {
    if (!this.promoCodeData) {
      this.promoCodeData = this.loadJsonFile('promo-codes.json');
    }
    return this.promoCodeData?.promoCodes || [];
  }

  /**
   * Get promo code by index (exact data)
   * Usage: getPromoCodeAt(0) for first promo code
   */
  static getPromoCodeAt(index: number): PromoCode {
    const promoCodes = this.getPromoCodes();
    if (index < 0 || index >= promoCodes.length) {
      throw new Error(`PromoCode index ${index} out of range (0-${promoCodes.length - 1})`);
    }
    return promoCodes[index];
  }

  /**
   * Get random active promo code
   * Usage: getRandomPromoCode() for random selection
   */
  static getRandomPromoCode(): PromoCode {
    const promoCodes = this.getPromoCodes().filter(p => p.isActive);
    if (promoCodes.length === 0) {
      throw new Error('No active promo codes available');
    }
    return promoCodes[Math.floor(Math.random() * promoCodes.length)];
  }

  /**
   * Get promo code by code value (exact match)
   * Usage: getPromoCodeByCode('rahulshettyacademy') for specific code
   */
  static getPromoCodeByCode(code: string): PromoCode | undefined {
    const promoCodes = this.getPromoCodes();
    return promoCodes.find(p => p.code.toLowerCase() === code.toLowerCase());
  }

  /**
   * Get random invalid promo code (for negative testing)
   * Usage: getRandomInvalidPromoCode() for testing failed promo scenarios
   */
  static getRandomInvalidPromoCode(): string {
    if (!this.promoCodeData) {
      this.promoCodeData = this.loadJsonFile('promo-codes.json');
    }
    const invalidCodes = this.promoCodeData?.invalidCodes || [];
    if (invalidCodes.length === 0) {
      return FakerHelper.generatePromoCode();
    }
    return invalidCodes[Math.floor(Math.random() * invalidCodes.length)];
  }

  /**
   * Get invalid promo code by index (exact data for negative testing)
   * Usage: getInvalidPromoCodeAt(0) for specific invalid code
   */
  static getInvalidPromoCodeAt(index: number): string {
    if (!this.promoCodeData) {
      this.promoCodeData = this.loadJsonFile('promo-codes.json');
    }
    const invalidCodes = this.promoCodeData?.invalidCodes || [];
    if (index < 0 || index >= invalidCodes.length) {
      throw new Error(`Invalid PromoCode index ${index} out of range (0-${invalidCodes.length - 1})`);
    }
    return invalidCodes[index];
  }

  /**
   * Get all search terms from JSON
   */
  static getSearchTerms(type: 'valid' | 'invalid' | 'edgeCases' = 'valid'): SearchTerm[] {
    if (!this.searchTermData) {
      this.searchTermData = this.loadJsonFile('search-terms.json');
    }

    const searchTerms = this.searchTermData?.searchTerms || {};

    switch (type) {
      case 'valid':
        return searchTerms.valid || [];
      case 'invalid':
        return searchTerms.invalid || [];
      case 'edgeCases':
        return searchTerms.edgeCases || [];
      default:
        return [];
    }
  }

  /**
   * Get random valid search term
   * Usage: getRandomValidSearchTerm() for random search
   */
  static getRandomValidSearchTerm(): SearchTerm {
    const terms = this.getSearchTerms('valid');
    if (terms.length === 0) {
      throw new Error('No valid search terms available');
    }
    return terms[Math.floor(Math.random() * terms.length)];
  }

  /**
   * Get valid search term by index (exact data)
   * Usage: getValidSearchTermAt(0) for first valid search term
   */
  static getValidSearchTermAt(index: number): SearchTerm {
    const terms = this.getSearchTerms('valid');
    if (index < 0 || index >= terms.length) {
      throw new Error(`Valid SearchTerm index ${index} out of range (0-${terms.length - 1})`);
    }
    return terms[index];
  }

  /**
   * Get random invalid search term
   * Usage: getRandomInvalidSearchTerm() for random invalid search
   */
  static getRandomInvalidSearchTerm(): SearchTerm {
    const terms = this.getSearchTerms('invalid');
    if (terms.length === 0) {
      throw new Error('No invalid search terms available');
    }
    return terms[Math.floor(Math.random() * terms.length)];
  }

  /**
   * Get invalid search term by index (exact data for negative testing)
   * Usage: getInvalidSearchTermAt(0) for specific invalid search
   */
  static getInvalidSearchTermAt(index: number): SearchTerm {
    const terms = this.getSearchTerms('invalid');
    if (index < 0 || index >= terms.length) {
      throw new Error(`Invalid SearchTerm index ${index} out of range (0-${terms.length - 1})`);
    }
    return terms[index];
  }

  /**
   * Get random edge case search term
   * Usage: getRandomEdgeCaseSearchTerm() for random edge cases
   */
  static getRandomEdgeCaseSearchTerm(): SearchTerm {
    const terms = this.getSearchTerms('edgeCases');
    if (terms.length === 0) {
      throw new Error('No edge case search terms available');
    }
    return terms[Math.floor(Math.random() * terms.length)];
  }

  /**
   * Get edge case search term by index (exact edge case data)
   * Usage: getEdgeCaseSearchTermAt(0) for specific edge case
   */
  static getEdgeCaseSearchTermAt(index: number): SearchTerm {
    const terms = this.getSearchTerms('edgeCases');
    if (index < 0 || index >= terms.length) {
      throw new Error(`EdgeCase SearchTerm index ${index} out of range (0-${terms.length - 1})`);
    }
    return terms[index];
  }

  /**
   * Get all edge case patterns from JSON
   */
  static getEdgeCases(type: keyof any = 'specialCharacters'): string[] {
    if (!this.edgeCaseData) {
      this.edgeCaseData = this.loadJsonFile('edge-cases.json');
    }

    const edgeCases = this.edgeCaseData?.edgeCases || {};
    return edgeCases[type] || [];
  }

  /**
   * Get random edge case pattern
   * Usage: getRandomEdgeCase('specialCharacters') for random pattern
   */
  static getRandomEdgeCase(type: string = 'specialCharacters'): string {
    const cases = this.getEdgeCases(type);
    if (cases.length === 0) {
      return FakerHelper.generateSpecialCharacters();
    }
    return cases[Math.floor(Math.random() * cases.length)];
  }

  /**
   * Get edge case pattern by index (exact data)
   * Usage: getEdgeCaseAt('specialCharacters', 0) for specific pattern
   */
  static getEdgeCaseAt(type: string = 'specialCharacters', index: number = 0): string {
    const cases = this.getEdgeCases(type);
    if (cases.length === 0) {
      throw new Error(`No edge cases available for type: ${type}`);
    }
    if (index < 0 || index >= cases.length) {
      throw new Error(`EdgeCase index ${index} out of range for type ${type} (0-${cases.length - 1})`);
    }
    return cases[index];
  }

  /**
   * Get all edge cases of a specific type
   * Usage: getEdgeCasesOfType('xssPatterns') for all patterns of type
   */
  static getEdgeCasesOfType(type: keyof any = 'specialCharacters'): string[] {
    return this.getEdgeCases(type);
  }

  /**
   * Get all test users from JSON
   */
  static getTestUsers(): TestUser[] {
    if (!this.userData) {
      this.userData = this.loadJsonFile('users.json');
    }
    return this.userData?.testUsers || [];
  }

  /**
   * Get random test user
   * Usage: getRandomTestUser() for random user selection
   */
  static getRandomTestUser(): TestUser {
    const users = this.getTestUsers();
    if (users.length === 0) {
      throw new Error('No test users available');
    }
    return users[Math.floor(Math.random() * users.length)];
  }

  /**
   * Get test user by index (exact data)
   * Usage: getTestUserAt(0) for first test user
   */
  static getTestUserAt(index: number): TestUser {
    const users = this.getTestUsers();
    if (index < 0 || index >= users.length) {
      throw new Error(`TestUser index ${index} out of range (0-${users.length - 1})`);
    }
    return users[index];
  }

  /**
   * Get specific user by email (exact match)
   * Usage: getUserByEmail('testuser1@automation.com') for specific user
   */
  static getUserByEmail(email: string): TestUser | undefined {
    const users = this.getTestUsers();
    return users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  /**
   * Get test user by role (returns first user with matching role)
   * Usage: getUserByRole('admin') for first admin user
   */
  static getUserByRole(role: string): TestUser | undefined {
    const users = this.getTestUsers();
    return users.find(u => u.role.toLowerCase() === role.toLowerCase());
  }

  /**
   * Get all quantities from JSON
   */
  static getQuantities(): Quantity[] {
    if (!this.quantityData) {
      this.quantityData = this.loadJsonFile('quantities.json');
    }
    return this.quantityData?.quantityTestCases || [];
  }

  /**
   * Get random quantity
   * Usage: getRandomQuantity() for random quantity test case
   */
  static getRandomQuantity(): Quantity {
    const quantities = this.getQuantities();
    if (quantities.length === 0) {
      throw new Error('No quantities available');
    }
    return quantities[Math.floor(Math.random() * quantities.length)];
  }

  /**
   * Get quantity by index (exact data)
   * Usage: getQuantityAt(0) for first quantity test case
   */
  static getQuantityAt(index: number): Quantity {
    const quantities = this.getQuantities();
    if (index < 0 || index >= quantities.length) {
      throw new Error(`Quantity index ${index} out of range (0-${quantities.length - 1})`);
    }
    return quantities[index];
  }

  /**
   * Get specific quantity by its name
   * Usage: getQuantityByName('bulk-order') for specific quantity scenario
   */
  static getQuantityByName(name: string): Quantity | undefined {
    const quantities = this.getQuantities();
    return quantities.find(q => q.name.toLowerCase() === name.toLowerCase());
  }

  /**
   * Get quantity range config
   */
  static getQuantityRange(): { min: number; max: number; default: number } {
    if (!this.quantityData) {
      this.quantityData = this.loadJsonFile('quantities.json');
    }
    return this.quantityData?.quantityRanges || { min: 1, max: 10, default: 1 };
  }

  /**
   * Generate random quantity within range
   */
  static generateRandomQuantity(): number {
    const range = this.getQuantityRange();
    return FakerHelper.generateQuantity(range.min, range.max);
  }

  // ============================================
  // Faker Methods - For dynamic data generation
  // ============================================

  /**
   * Generate new test user (using Faker)
   */
  static generateTestUser(role: string = 'customer'): TestUser {
    return {
      id: `user_${FakerHelper.generateUUID()}`,
      email: FakerHelper.generateEmail('automation.com'),
      password: FakerHelper.generatePassword(),
      firstName: FakerHelper.generateFirstName(),
      lastName: FakerHelper.generateLastName(),
      role,
      isActive: true
    };
  }

  /**
   * Generate new product (using Faker)
   */
  static generateProduct(): Product {
    return {
      id: `prod_${FakerHelper.generateUUID()}`,
      name: FakerHelper.generateProductName(),
      price: FakerHelper.generatePrice(10, 500),
      category: 'generated',
      availability: true,
      searchable: true
    };
  }

  /**
   * Generate new promo code (using Faker)
   */
  static generatePromoCode(): PromoCode {
    return {
      id: `promo_${FakerHelper.generateUUID()}`,
      code: FakerHelper.generatePromoCode(),
      discount: `${FakerHelper.generateDiscount()}%`,
      discountValue: FakerHelper.generateDiscount(),
      type: 'percentage',
      isActive: true,
      expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      description: 'Faker generated promo code'
    };
  }

  /**
   * Get combined list of JSON and generated users
   */
  static getMixedTestUsers(fakerCount: number = 0): TestUser[] {
    const jsonUsers = this.getTestUsers();
    const fakerUsers = Array.from({ length: fakerCount }, () => this.generateTestUser());
    return [...jsonUsers, ...fakerUsers];
  }

  /**
   * Reload all data (useful for test isolation)
   */
  static resetCache(): void {
    this.productData = null;
    this.promoCodeData = null;
    this.searchTermData = null;
    this.edgeCaseData = null;
    this.userData = null;
    this.quantityData = null;
  }
}
