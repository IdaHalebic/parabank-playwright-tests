import { test as base } from '@playwright/test'
import { RegisterPage } from '../pages/RegisterPage'
import { LoginPage } from '../pages/LoginPage'
import { AccountsPage } from '../pages/AccountsPage'
import { TransferPage } from '../pages/TransferPage'

type User = {
  username: string
  password: string
}

type MyFixtures = {
  registerPage: RegisterPage
  loginPage: LoginPage
  accountsPage: AccountsPage
  transferPage: TransferPage
  user: User
}

export const test = base.extend<MyFixtures>({
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page))
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },

  accountsPage: async ({ page }, use) => {
    await use(new AccountsPage(page))
  },

  transferPage: async ({ page }, use) => {
    await use(new TransferPage(page))
  },

  user: async ({ registerPage }, use) => {
    const user = { username: `ida${Date.now()}`, password: 'Test1234!' }
    await registerPage.goto()
    await registerPage.register(user.username, user.password)
    await use(user)
  },
})

export { expect } from '@playwright/test'
