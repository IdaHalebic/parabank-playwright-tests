import { test, expect } from '@playwright/test'
import { RegisterPage } from '../pages/RegisterPage'
import { LoginPage } from '../pages/LoginPage'

test(
  'should log in with valid credentials',
  { tag: '@smoke' },
  async ({ page }) => {
    const registerPage = new RegisterPage(page)
    const loginPage = new LoginPage(page)
    const username = `ida${Date.now()}`
    const password = 'Test1234!'

    await registerPage.goto()
    await registerPage.register(username, password)
    await loginPage.logout()

    await loginPage.login(username, password)

    await expect(page).toHaveURL(/overview/)
    await expect(
      page.getByRole('heading', { name: 'Accounts Overview' }),
    ).toBeVisible()
    await expect(loginPage.logoutLink).toBeVisible()
  },
)

test('should log out successfully', { tag: '@smoke' }, async ({ page }) => {
  const registerPage = new RegisterPage(page)
  const loginPage = new LoginPage(page)
  const username = `ida${Date.now()}`
  const password = 'Test1234!'

  await registerPage.goto()
  await registerPage.register(username, password)
  await loginPage.logout()

  await expect(page).toHaveURL(/index.htm/)
  await expect(loginPage.loginButton).toBeVisible()
})

test('should show error with invalid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.goto()
  await loginPage.login('wronguser', 'wrongpass')
  await expect(loginPage.errorMessage).toHaveText(
    'The username and password could not be verified.',
  )
})

test('should show error when fields are empty', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.goto()
  await loginPage.login('', '')
  await expect(loginPage.errorMessage).toHaveText(
    'Please enter a username and password.',
  )
})
