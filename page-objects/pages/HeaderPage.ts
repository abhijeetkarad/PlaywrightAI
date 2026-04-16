import { Page, Locator, expect } from '@playwright/test';

export class HeaderPage {
  readonly page: Page;
  readonly logo: Locator;
  readonly searchBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logo = page.locator('.brand.greenLogo');
    this.searchBox = page.locator('input.search-keyword');
  }

  async gotoHome() {
    await this.page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
  }

  async expectLogoVisible() {
    await expect(this.logo).toBeVisible();
  }

  async expectSearchBoxVisible() {
    await expect(this.searchBox).toBeVisible();
  }

  async getSearchPlaceholder() {
    return await this.searchBox.getAttribute('placeholder');
  }
}
