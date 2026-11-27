import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class PricingPage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', {
      name: 'Simple pricing , guaranteed placements',
    });
  }

  packageLink(packageName: 'Lite' | 'Growth' | 'Pro' | 'Premium Tier-1' | 'Ultimate') {
    return this.page.getByRole('link', { name: new RegExp(`^${packageName}`) });
  }
}
