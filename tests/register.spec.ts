import { test, expect } from '@playwright/test'
import { RegisterPage } from '../pages/RegisterPage'

test('should register a new user', async ({ page }) => {
  const registerPage = new RegisterPage(page)
  const username = `ida${Date.now()}`

  await registerPage.goto()
  await registerPage.register(username, 'Test1234!')

  await expect(page.locator('h1.title')).toHaveText(`Welcome ${username}`)
  await expect(
    page.getByText('Your account was created successfully'),
  ).toBeVisible()
})
