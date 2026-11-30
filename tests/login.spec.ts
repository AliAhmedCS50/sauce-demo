import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.beforeEach(async ({page})=>{

  const loginPage = new LoginPage(page);
  await loginPage.goto();


});

test('valid user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(inventoryPage.title).toHaveText('Products');
});

test('locked out user sees an error', async ({ page }) => {
  
  const loginPage = new LoginPage(page);

  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(loginPage.errorMessage).toContainText('locked out');
});