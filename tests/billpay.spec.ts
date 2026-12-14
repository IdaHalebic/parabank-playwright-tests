import { test, expect } from '../fixtures/fixtures'

test(
  'should pay a bill successfully',
  { tag: '@smoke' },
  async ({ user, billPayPage }) => {
    await billPayPage.goto()
    await billPayPage.payBill('Electric Company', '50')

    await expect(billPayPage.successHeading).toBeVisible()
    await expect(billPayPage.resultPayeeName).toHaveText('Electric Company')
    await expect(billPayPage.resultAmount).toHaveText('$50.00')
  },
)

test('should show error when account numbers do not match', async ({
  user,
  billPayPage,
}) => {
  await billPayPage.goto()
  await billPayPage.payBill('Water Company', '75', '12345', '54321')

  await expect(billPayPage.accountMismatchError).toBeVisible()
})

test('should decrease balance after paying a bill', async ({
  user,
  billPayPage,
  accountsPage,
}) => {
  await accountsPage.gotoOverview()
  await expect(accountsPage.accountLinks).toHaveCount(1)
  const accountId = (await accountsPage.accountLinks.first().textContent())!
  const balanceBefore = await accountsPage.getBalance(accountId)

  await billPayPage.goto()
  await billPayPage.payBill('Electric Company', '50')
  await expect(billPayPage.successHeading).toBeVisible()

  await accountsPage.gotoOverview()
  await expect
    .poll(() => accountsPage.getBalance(accountId))
    .toBe(balanceBefore - 50)
})
