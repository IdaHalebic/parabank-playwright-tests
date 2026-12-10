import { test, expect } from '../fixtures/fixtures'

test('should pay a bill successfully', async ({ user, billPayPage }) => {
  await billPayPage.goto()
  await billPayPage.payBill('Electric Company', '50')

  await expect(billPayPage.successHeading).toBeVisible()
  await expect(billPayPage.resultPayeeName).toHaveText('Electric Company')
  await expect(billPayPage.resultAmount).toHaveText('$50.00')
})

test('should show error when account numbers do not match', async ({
  user,
  billPayPage,
}) => {
  await billPayPage.goto()
  await billPayPage.payBill('Water Company', '75', '12345', '54321')

  await expect(billPayPage.accountMismatchError).toBeVisible()
})
