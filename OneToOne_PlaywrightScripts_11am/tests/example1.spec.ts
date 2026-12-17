import { test, expect } from '@playwright/test';  //Global

test('Verify FaceBook title', async ({ page }) => {
  await page.goto('https://www.facebook.com/');
  await expect(page).toHaveTitle('Facebook – log in or sign up');

});
