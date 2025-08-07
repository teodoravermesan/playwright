import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('successful login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('teo-test@gmail.com', 'test123456789&');

   // Waits automatically until visible or times out
  await expect(loginPage.getWelcomeMessage()).toBeVisible();
});
