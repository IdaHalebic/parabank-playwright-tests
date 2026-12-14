import { test, expect } from '../fixtures/fixtures'

test('should find a bill payment in transactions', async ({
  user,
  billPayPage,
  transactionsPage,
}) => {
  await billPayPage.goto()
  await billPayPage.payBill('Electric Company', '50')
  await expect(billPayPage.successHeading).toBeVisible()

  await transactionsPage.goto()
  await transactionsPage.findByAmount('50')

  await expect(transactionsPage.resultsHeading).toBeVisible()
  await expect(
    transactionsPage.transactionRows.filter({
      hasText: 'Bill Payment to Electric Company',
    }),
  ).toHaveCount(1)
})
