import { test as base, expect } from '@playwright/test'
import { RegisterPage } from '../pages/RegisterPage'
import { LoginPage } from '../pages/LoginPage'
import { AccountsPage } from '../pages/AccountsPage'
import { TransferPage } from '../pages/TransferPage'
import { BillPayPage } from '../pages/BillPayPage'
import { TransactionsPage } from '../pages/TransactionsPage'
import { ParaBankApi } from '../api/ParaBankApi'

type User = {
  username: string
  password: string
}

type Accounts = {
  originalId: string
  newId: string
}

type MyFixtures = {
  registerPage: RegisterPage
  loginPage: LoginPage
  accountsPage: AccountsPage
  transferPage: TransferPage
  billPayPage: BillPayPage
  transactionsPage: TransactionsPage
  api: ParaBankApi
  user: User
  twoAccounts: Accounts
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

  billPayPage: async ({ page }, use) => {
    await use(new BillPayPage(page))
  },

  transactionsPage: async ({ page }, use) => {
    await use(new TransactionsPage(page))
  },

  api: async ({ request }, use) => {
    await use(new ParaBankApi(request))
  },

  user: async ({ registerPage }, use) => {
    const user = { username: `ida${Date.now()}`, password: 'Test1234!' }
    await registerPage.goto()
    await registerPage.register(user.username, user.password)
    await use(user)
  },

  twoAccounts: async ({ user, accountsPage }, use) => {
    await accountsPage.gotoOverview()
    await expect(accountsPage.accountLinks).toHaveCount(1)
    const originalId = (await accountsPage.accountLinks.first().textContent())!

    await accountsPage.gotoOpenAccount()
    await accountsPage.openNewAccount('SAVINGS')
    await expect(accountsPage.successHeading).toBeVisible()
    const newId = (await accountsPage.newAccountId.textContent())!

    await use({ originalId, newId })
  },
})

export { expect } from '@playwright/test'
