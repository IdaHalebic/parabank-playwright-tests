import { Page, Locator } from '@playwright/test'

export class TransactionsPage {
  readonly page: Page
  readonly accountSelect: Locator
  readonly amountInput: Locator
  readonly findByAmountButton: Locator
  readonly resultsHeading: Locator
  readonly transactionRows: Locator

  constructor(page: Page) {
    this.page = page
    this.accountSelect = page.locator('#accountId')
    this.amountInput = page.locator('#amount')
    this.findByAmountButton = page.locator('#findByAmount')
    this.resultsHeading = page.getByRole('heading', {
      name: 'Transaction Results',
    })
    this.transactionRows = page.locator('#transactionBody tr')
  }

  async goto() {
    await this.page.goto('findtrans.htm')
  }

  async findByAmount(amount: string) {
    await this.accountSelect
      .locator('option')
      .first()
      .waitFor({ state: 'attached' })
    await this.amountInput.fill(amount)
    await this.findByAmountButton.click()
  }
}
