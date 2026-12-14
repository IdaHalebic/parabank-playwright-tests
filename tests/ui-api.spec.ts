import { test, expect } from '../fixtures/fixtures'

test('UI + API: transfer in UI should update balances in API', async ({
  twoAccounts,
  transferPage,
  api,
}) => {
  const { originalId, newId } = twoAccounts

  const fromBefore = await api.getBalance(newId)
  const toBefore = await api.getBalance(originalId)

  await transferPage.goto()
  await transferPage.transfer('25', newId, originalId)
  await expect(transferPage.successHeading).toBeVisible()

  expect(await api.getBalance(newId)).toBe(fromBefore - 25)
  expect(await api.getBalance(originalId)).toBe(toBefore + 25)
})

test('UI + API: account created via API should appear in UI', async ({
  user,
  api,
  accountsPage,
}) => {
  const customer = await (await api.login(user.username, user.password)).json()
  const accounts = await (await api.getAccounts(customer.id)).json()
  const firstAccountId = accounts[0].id

  const newAccount = await (
    await api.createAccount(customer.id, 'SAVINGS', firstAccountId)
  ).json()

  await accountsPage.gotoOverview()
  await expect(accountsPage.accountLinks).toHaveCount(2)
  await expect(
    accountsPage.accountLinks.filter({ hasText: String(newAccount.id) }),
  ).toBeVisible()
})
