import { Page, expect } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async navigate(path = '/') {
    await this.page.goto(path);
  }

  async expectTitle(titlePattern: RegPattern) {
    await expect(this.page).toHaveTitle(titlePattern);
  }
}

type RegPattern = string | RegExp;
