import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class OrderTrackingPage extends BasePage {
  readonly heading: Locator;
  readonly orderId: Locator;
  readonly email: Locator;
  readonly trackButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Track your order' });
    this.orderId = page.getByRole('textbox', { name: /Order ID/ });
    this.email = page.getByRole('textbox', { name: /Email address/ });
    this.trackButton = page.getByRole('button', { name: 'Track order' });
  }
}
