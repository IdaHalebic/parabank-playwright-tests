import { test, expect } from '../fixtures/fixtures'

test(
  'should transfer funds between accounts',
  { tag: '@smoke' },
  async ({ twoAccounts, accountsPage, transferPage }) => {
    const { originalId, newId } = twoAccounts

    await accountsPage.gotoOverview()
    const fromBefore = await accountsPage.getBalance(newId)
    const toBefore = await accountsPage.getBalance(originalId)

    await transferPage.goto()
    await transferPage.transfer('25', newId, originalId)

    await expect(transferPage.successHeading).toBeVisible()
    await expect(transferPage.amountResult).toHaveText('$25.00')
    await expect(transferPage.fromAccountResult).toHaveText(newId)
    await expect(transferPage.toAccountResult).toHaveText(originalId)

    await accountsPage.gotoOverview()
    await expect
      .poll(() => accountsPage.getBalance(newId))
      .toBe(fromBefore - 25)
    await expect
      .poll(() => accountsPage.getBalance(originalId))
      .toBe(toBefore + 25)
  },
)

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

test.fail(
  'should show validation error when amount is empty',
  {
    annotation: {
      type: 'bug',
      description:
        'https://github.com/IdaHalebic/parabank-playwright-tests/issues/2',
    },
  },
  async ({ twoAccounts, transferPage }) => {
    const { originalId, newId } = twoAccounts

    await transferPage.goto()
    await transferPage.transfer('', newId, originalId)
    await expect(transferPage.errorHeading).toBeVisible()

    await test.info().attach('bug-evidence', {
      body: await transferPage.page.screenshot(),
      contentType: 'image/png',
    })

    await expect(
      transferPage.page.getByText(/amount is required/i),
    ).toBeVisible()
  },
)
