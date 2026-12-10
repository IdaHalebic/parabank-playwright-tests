import { test, expect } from '../fixtures/fixtures'

test('should transfer funds between accounts', async ({
  user,
  accountsPage,
  transferPage,
}) => {
  await accountsPage.gotoOverview()
  await expect(accountsPage.accountLinks).toHaveCount(1)
  const originalId = (await accountsPage.accountLinks.first().textContent())!

  await accountsPage.gotoOpenAccount()
  await accountsPage.openNewAccount('SAVINGS')
  await expect(accountsPage.successHeading).toBeVisible()
  const newId = (await accountsPage.newAccountId.textContent())!

  await transferPage.goto()
  await transferPage.transfer('25', newId, originalId)

  await expect(transferPage.successHeading).toBeVisible()
  await expect(transferPage.amountResult).toHaveText('$25.00')
  await expect(transferPage.fromAccountResult).toHaveText(newId)
  await expect(transferPage.toAccountResult).toHaveText(originalId)

  await accountsPage.gotoOverview()
  await expect(accountsPage.balanceOf(newId)).toHaveText('$75.00')
  await expect(accountsPage.balanceOf(originalId)).toHaveText('$25.00')
})

test.fail(
  'should not allow transfer larger than balance',
  {
    annotation: {
      type: 'bug',
      description:
        'https://github.com/IdaHalebic/parabank-playwright-tests/issues/1',
    },
  },
  async ({ twoAccounts, transferPage }) => {
    const { originalId, newId } = twoAccounts

    await transferPage.goto()
    await transferPage.transfer('500', originalId, newId)
    await expect(transferPage.successHeading).toBeVisible()

    await test.info().attach('bug-evidence', {
      body: await transferPage.page.screenshot(),
      contentType: 'image/png',
    })

    await expect(transferPage.errorHeading).toBeVisible()
  },
)
