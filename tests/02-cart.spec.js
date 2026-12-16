import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage.js';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Задание 1', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.addProduct('Red Lipstick');
  await page.getByRole('link', { name: 'Cart', exact: true }).click()
  await expect(page).toHaveURL(/\/cart$/)

  const row = page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: 'Red Lipstick', exact: true }) })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })

  await expect(row).toBeVisible()
  // END
});

test('Задание 2', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await model.open();

  await expect(page).toHaveURL(/\/cart$/)
  await expect(page.getByRole('link', { name: 'Continue shopping' })).toBeVisible()
  // END
});

test('Задание 3', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await page
    .getByRole('link', { name: 'Red Lipstick' })
    .getByRole('button', { name: 'Add to cart' })
    .click()

  await page
    .getByRole('link', { name: 'Apple' })
    .getByRole('button', { name: 'Add to cart' })
    .click()

  await model.open()
  await expect(page).toHaveURL(/\/cart$/)

  const redLipstickRow = page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: 'Red Lipstick', exact: true }) })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })

  const appleRow = page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: 'Apple', exact: true }) })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })

  await expect(redLipstickRow).toBeVisible()
  await expect(appleRow).toBeVisible()

  await model.removeProduct('Red Lipstick');

  await expect(redLipstickRow).toHaveCount(0)
  await expect(appleRow).toBeVisible()
  // END
});

test('Задание 4', async ({ page }) => {
  const model = new CartPage(page);
  // BEGIN
  await page
    .getByRole('link', { name: 'Red Lipstick' })
    .getByRole('button', { name: 'Add to cart' })
    .click()

  await page
    .getByRole('link', { name: 'Apple' })
    .getByRole('button', { name: 'Add to cart' })
    .click()

  await model.open()
  await expect(page).toHaveURL(/\/cart$/)

  const redLipstickRow = page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: 'Red Lipstick', exact: true }) })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })

  const appleRow = page
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { name: 'Apple', exact: true }) })
    .filter({ has: page.getByRole('button', { name: 'Delete' }) })

  await expect(redLipstickRow).toBeVisible()
  await expect(appleRow).toBeVisible()

  await model.clear();

  await expect(redLipstickRow).toHaveCount(0)
  await expect(appleRow).toHaveCount(0)
  // END
});
