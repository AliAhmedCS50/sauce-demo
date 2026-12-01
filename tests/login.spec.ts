import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users } from '../utils/env';


test.beforeEach(async ({page})=>{

  const loginPage = new LoginPage(page);
  await loginPage.goto();


});

test('valid user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(users.standard.username, users.standard.password);

  const inventoryPage = new InventoryPage(page);

  
  //await loginPage.login('standard_user', 'secret_sauce');

  await expect(inventoryPage.title).toHaveText('Products');
});

test('locked out user sees an error', async ({ page }) => {
  
  const loginPage = new LoginPage(page);
  
  await loginPage.login(users.locked.username, users.locked.password);
  await expect(loginPage.errorMessage).toContainText('locked out');
});