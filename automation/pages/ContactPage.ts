import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ContactPage extends BasePage {
  readonly heading: Locator;
  readonly fullName: Locator;
  readonly email: Locator;
  readonly telegram: Locator;
  readonly project: Locator;
  readonly helpMessage: Locator;
  readonly sendButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Let’s get you featured.' });
    this.fullName = page.getByRole('textbox', { name: 'Full name*' });
    this.email = page.getByRole('textbox', { name: 'Email address*' });
    this.telegram = page.getByRole('textbox', { name: 'Telegram ID' });
    this.project = page.getByRole('textbox', { name: 'Project*' });
    this.helpMessage = page.getByRole('textbox', { name: 'How can we help?*' });
    this.sendButton = page.getByRole('button', { name: 'Send message' });
  }
}
