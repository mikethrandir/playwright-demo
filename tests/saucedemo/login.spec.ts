import { test, expect } from '@playwright/test';
import { SauceLoginPage } from '../../pages/SauceLoginPage';

test.describe('SauceDemo login', () => {
  let loginPage: SauceLoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new SauceLoginPage(page);
    await loginPage.goto();
  });

  test('login válido lleva al inventario', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/\/inventory/);
    await expect(
      page.locator('[data-test="title"]')
    ).toHaveText('Products');
  });

  test('login inválido muestra mensaje de error', async ({ page }) => {
    await loginPage.login('usuario_invalido', 'password_invalido');

    await loginPage.expectErrorVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Epic sadface: Username and password do not match any user in this service'
    );
  });
});
