import { test, expect } from '@playwright/test'

test('početna stranica se otvara', async ({ page }) => {
  await page.goto('index.htm')

  await expect(page.getByRole('img', { name: 'ParaBank' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible()
})
