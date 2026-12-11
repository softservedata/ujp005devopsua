import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.opencart.ua/');
  await page.getByRole('textbox', { name: 'Пошук' }).click();
  await page.getByRole('textbox', { name: 'Пошук' }).fill('mac');
  await page.locator('#search').getByRole('button').click();
});
