import { faker } from '@faker-js/faker';

/**
 * Faker Configuration for Test Data Generation
 * Provides methods to generate realistic random test data
 */

export class FakerHelper {
  /**
   * Generate a random email address
   * @param domain - Optional domain for email
   * @returns Generated email
   */
  static generateEmail(domain: string = 'automation.com'): string {
    return faker.internet.email({ provider: domain });
  }

  /**
   * Generate a random password meeting security standards
   * @returns Password with uppercase, lowercase, number, and special char
   */
  static generatePassword(): string {
    const uppercase = faker.string.alpha({ length: 1, casing: 'upper' });
    const lowercase = faker.string.alpha({ length: 1, casing: 'lower' });
    const number = faker.string.numeric({ length: 1 });
    const special = '@#$%';
    const randomSpecial = special[Math.floor(Math.random() * special.length)];
    const random = faker.string.alphanumeric({ length: 6 });

    return `${uppercase}${lowercase}${number}${randomSpecial}${random}`;
  }

  /**
   * Generate a random first name
   */
  static generateFirstName(): string {
    return faker.person.firstName();
  }

  /**
   * Generate a random last name
   */
  static generateLastName(): string {
    return faker.person.lastName();
  }

  /**
   * Generate a random full name
   */
  static generateFullName(): string {
    return faker.person.fullName();
  }

  /**
   * Generate a random product name
   */
  static generateProductName(): string {
    return faker.commerce.productName();
  }

  /**
   * Generate a random price within range
   * @param min - Minimum price
   * @param max - Maximum price
   * @returns Random price between min and max
   */
  static generatePrice(min: number = 10, max: number = 1000): number {
    return parseFloat(faker.commerce.price({ min, max, dec: 0 }));
  }

  /**
   * Generate a random quantity
   * @param min - Minimum quantity
   * @param max - Maximum quantity
   * @returns Random quantity
   */
  static generateQuantity(min: number = 1, max: number = 10): number {
    return faker.number.int({ min, max });
  }

  /**
   * Generate a random promo code
   */
  static generatePromoCode(): string {
    const prefix = faker.string.alpha({ length: 4, casing: 'upper' });
    const suffix = faker.string.numeric({ length: 4 });
    return `${prefix}${suffix}`;
  }

  /**
   * Generate a random discount percentage
   * @param min - Minimum discount
   * @param max - Maximum discount
   */
  static generateDiscount(min: number = 5, max: number = 50): number {
    return faker.number.int({ min, max });
  }

  /**
   * Generate a random search term
   */
  static generateSearchTerm(): string {
    const terms = ['product', 'item', 'thing', 'device', 'tool'];
    return faker.word.adjective() + ' ' + terms[Math.floor(Math.random() * terms.length)];
  }

  /**
   * Generate random special characters for edge case testing
   */
  static generateSpecialCharacters(length: number = 10): string {
    const specialChars = '!@#$%^&*()-_=+[]{}|;:,.<>?/~`';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += specialChars[Math.floor(Math.random() * specialChars.length)];
    }
    return result;
  }

  /**
   * Generate a random URL
   */
  static generateUrl(): string {
    return faker.internet.url();
  }

  /**
   * Generate a random timestamp
   */
  static generateTimestamp(): Date {
    return faker.date.recent();
  }

  /**
   * Generate a random UUID
   */
  static generateUUID(): string {
    return faker.string.uuid();
  }

  /**
   * Generate a random order ID
   */
  static generateOrderId(): string {
    return `ORD-${faker.string.numeric({ length: 8 })}`;
  }

  /**
   * Generate a random transaction ID
   */
  static generateTransactionId(): string {
    return `TXN-${faker.string.alphanumeric({ length: 12 }).toUpperCase()}`;
  }
}
