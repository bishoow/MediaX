import { test, expect } from '@playwright/test';
import { ContactPage } from '../../pages/ContactPage';

test.describe('Contact form', () => {
  test('loads all brief fields', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.navigate('/contact');

    await expect(contact.heading).toBeVisible();
    await expect(contact.fullName).toBeVisible();
    await expect(contact.email).toBeVisible();
    await expect(contact.telegram).toBeVisible();
    await expect(contact.project).toBeVisible();
    await expect(contact.helpMessage).toBeVisible();
    await expect(contact.sendButton).toBeVisible();
  });

  test('empty submission keeps focus on first required field', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.navigate('/contact');
    await contact.sendButton.click();

    await expect(contact.fullName).toBeFocused();
  });
});
