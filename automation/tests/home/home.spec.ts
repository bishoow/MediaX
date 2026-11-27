import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test.describe('Home page', () => {
  test('loads with primary navigation and content', async ({ page }) => {
    const home = new HomePage(page);
    await home.navigate('/');

    await expect(home.heading).toBeVisible();
    await expect(home.submitLink).toBeVisible();
    await expect(home.pricingUnavailableMessage).toBeVisible();
  });

  test('submit navigation leads to unavailable checkout', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Submit PR' }).click();
    await expect(page).toHaveURL(/\/submit-press-release$/);
    await expect(
      page.getByRole('heading', { name: 'Checkout is temporarily unavailable' }),
    ).toBeVisible();
  });
});
