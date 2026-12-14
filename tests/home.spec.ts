import { test, expect } from '@playwright/test'

test('should open the home page', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('index.htm')

  await expect(page.getByRole('img', { name: 'ParaBank' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible()
})
