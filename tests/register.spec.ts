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

test('should show error when passwords do not match', async ({ page }) => {
  const registerPage = new RegisterPage(page)
  const username = `ida${Date.now()}`

  await registerPage.goto()
  await registerPage.register(username, 'Test1234!', 'Test1235!')

  await expect(page.getByText('Passwords did not match.')).toBeVisible()
})

test(
  'should show error when confirm password is empty',
  { tag: '@smoke' },
  async ({ page }) => {
    const registerPage = new RegisterPage(page)
    const username = `ida${Date.now()}`
    await registerPage.goto()
    await registerPage.register(username, 'Test1234!', '')

    await expect(
      page.getByText('Password confirmation is required.'),
    ).toBeVisible()
  },
)
