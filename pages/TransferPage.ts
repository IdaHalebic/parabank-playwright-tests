import { Page, Locator } from '@playwright/test'

export class TransferPage {
  readonly page: Page
  readonly amount: Locator
  readonly fromAccount: Locator
  readonly toAccount: Locator
  readonly transferButton: Locator
  readonly successHeading: Locator
  readonly amountResult: Locator
  readonly fromAccountResult: Locator
  readonly toAccountResult: Locator
  readonly errorHeading: Locator

  constructor(page: Page) {
    this.page = page
    this.amount = page.locator('#amount')
    this.fromAccount = page.locator('#fromAccountId')
    this.toAccount = page.locator('#toAccountId')
    this.transferButton = page.getByRole('button', { name: 'Transfer' })
    this.successHeading = page.getByRole('heading', {
      name: 'Transfer Complete!',
    })
    this.amountResult = page.locator('#amountResult')
    this.fromAccountResult = page.locator('#fromAccountIdResult')
    this.toAccountResult = page.locator('#toAccountIdResult')
    this.errorHeading = page.getByRole('heading', { name: 'Transfer Error' })
  }

  async goto() {
    await this.page.goto('transfer.htm')
  }

  async transfer(amount: string, fromAccountId: string, toAccountId: string) {
    await this.fromAccount
      .locator('option')
      .first()
      .waitFor({ state: 'attached' })
    await this.amount.fill(amount)
    await this.fromAccount.selectOption(fromAccountId)
    await this.toAccount.selectOption(toAccountId)
    await this.transferButton.click()
  }
}
