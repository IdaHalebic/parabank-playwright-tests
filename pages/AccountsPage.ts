import { Page, Locator } from '@playwright/test'

export class AccountsPage {
  readonly page: Page
  readonly accountLinks: Locator
  readonly totalBalance: Locator
  readonly accountType: Locator
  readonly fromAccount: Locator
  readonly openAccountButton: Locator
  readonly successHeading: Locator
  readonly newAccountId: Locator

  constructor(page: Page) {
    this.page = page
    this.accountLinks = page.locator('#accountTable tbody a')
    this.totalBalance = page
      .locator('#accountTable tbody tr')
      .last()
      .locator('td')
      .nth(1)
    this.accountType = page.locator('#type')
    this.fromAccount = page.locator('#fromAccountId')
    this.openAccountButton = page.getByRole('button', {
      name: 'Open New Account',
    })
    this.successHeading = page.getByRole('heading', { name: 'Account Opened!' })
    this.newAccountId = page.locator('#newAccountId')
  }

  async gotoOverview() {
    await this.page.goto('overview.htm')
  }

  async gotoOpenAccount() {
    await this.page.goto('openaccount.htm')
  }

  async openNewAccount(type: string) {
    await this.accountType.selectOption(type)
    await this.fromAccount
      .locator('option')
      .first()
      .waitFor({ state: 'attached' })
    await this.openAccountButton.click()
  }

  balanceOf(accountId: string) {
    return this.page
      .locator('#accountTable tbody tr')
      .filter({ hasText: accountId })
      .locator('td')
      .nth(1)
  }

  async getBalance(accountId: string) {
    const text = await this.balanceOf(accountId).textContent()
    return parseFloat(text!.replace(/[$,]/g, ''))
  }
}
