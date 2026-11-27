import { test, expect } from '@playwright/test';
import { PricingPage } from '../../pages/PricingPage';

test.describe('Pricing page', () => {
  test('shows five packages and prices', async ({ page }) => {
    const pricing = new PricingPage(page);
    await pricing.navigate('/pricing');

    await expect(pricing.heading).toBeVisible();
    await expect(pricing.packageLink('Lite')).toContainText('$600');
    await expect(pricing.packageLink('Growth')).toContainText('$1,500');
    await expect(pricing.packageLink('Pro')).toContainText('$3,500');
    await expect(pricing.packageLink('Premium Tier-1')).toContainText('$7,500');
    await expect(pricing.packageLink('Ultimate')).toContainText('$14,500');
  });

  test('package choice opens the submit route', async ({ page }) => {
    const pricing = new PricingPage(page);
    await pricing.navigate('/pricing');
    await pricing.packageLink('Lite').click();

    await expect(page).toHaveURL(/\/submit-press-release\?package=lite$/);
  });
});
