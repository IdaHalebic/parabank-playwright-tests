import { test, expect } from '../fixtures/fixtures'

test('should show one account for a new user', async ({
  user,
  accountsPage,
}) => {
  await accountsPage.gotoOverview()

  await expect(accountsPage.accountLinks).toHaveCount(1)
})

test('should open a new savings account', async ({ user, accountsPage }) => {
  await accountsPage.gotoOpenAccount()
  await accountsPage.openNewAccount('SAVINGS')

  await expect(accountsPage.successHeading).toBeVisible()
  await expect(accountsPage.newAccountId).toBeVisible()

  await accountsPage.gotoOverview()
  await expect(accountsPage.accountLinks).toHaveCount(2)
})

test('should open a new checking account', async ({ user, accountsPage }) => {
  await accountsPage.gotoOpenAccount()
  await accountsPage.openNewAccount('CHECKING')

  await expect(accountsPage.successHeading).toBeVisible()
  await expect(accountsPage.newAccountId).toBeVisible()

  await accountsPage.gotoOverview()
  await expect(accountsPage.accountLinks).toHaveCount(2)
})

test('should keep the same total balance after opening a new account', async ({
  user,
  accountsPage,
}) => {
  await accountsPage.gotoOverview()
  await expect(accountsPage.accountLinks).toHaveCount(1)
  const totalBefore = await accountsPage.totalBalance.textContent()

  await accountsPage.gotoOpenAccount()
  await accountsPage.openNewAccount('SAVINGS')
  await expect(accountsPage.successHeading).toBeVisible()

  await accountsPage.gotoOverview()
  await expect(accountsPage.accountLinks).toHaveCount(2)
  await expect(accountsPage.totalBalance).toHaveText(totalBefore!)
})
