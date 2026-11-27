import { test, expect } from '@playwright/test';
import { OrderTrackingPage } from '../../pages/OrderTrackingPage';

test.describe('Order tracking', () => {
  test('loads order lookup fields', async ({ page }) => {
    const tracking = new OrderTrackingPage(page);
    await tracking.navigate('/orders/track-status');

    await expect(tracking.heading).toBeVisible();
    await expect(tracking.orderId).toBeVisible();
    await expect(tracking.email).toBeVisible();
    await expect(tracking.trackButton).toBeVisible();
  });

  test('empty submission keeps focus on order ID', async ({ page }) => {
    const tracking = new OrderTrackingPage(page);
    await tracking.navigate('/orders/track-status');
    await tracking.trackButton.click();

    await expect(tracking.orderId).toBeFocused();
  });
});
