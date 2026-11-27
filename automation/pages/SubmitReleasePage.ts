import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SubmitReleasePage extends BasePage {
  readonly heading: Locator;
  readonly unavailableHeading: Locator;
  readonly contactLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Submit your press release' });
    this.unavailableHeading = page.getByRole('heading', {
      name: 'Checkout is temporarily unavailable',
    });
    this.contactLink = page.getByRole('main').getByRole('link', { name: 'contact us' });
  }
}
