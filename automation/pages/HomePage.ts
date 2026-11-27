import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly heading: Locator;
  readonly submitLink: Locator;
  readonly pricingUnavailableMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', {
      name: 'Get featured in top-tier crypto media.',
    });
    this.submitLink = page.getByRole('link', { name: 'Submit PR' });
    this.pricingUnavailableMessage = page.getByText(
      'Pricing is temporarily unavailable',
    );
  }
}
