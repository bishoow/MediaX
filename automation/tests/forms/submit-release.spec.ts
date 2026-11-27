import { test, expect } from '@playwright/test';
import { SubmitReleasePage } from '../../pages/SubmitReleasePage';

test.describe('Submit press release', () => {
  test('shows temporary checkout unavailable state', async ({ page }) => {
    const submit = new SubmitReleasePage(page);
    await submit.navigate('/submit-press-release');

    await expect(submit.heading).toBeVisible();
    await expect(submit.unavailableHeading).toBeVisible();
    await expect(submit.contactLink).toHaveAttribute('href', '/contact');
  });
});
