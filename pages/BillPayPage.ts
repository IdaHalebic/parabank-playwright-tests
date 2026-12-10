import { Page, Locator } from '@playwright/test'

export class BillPayPage {
  readonly page: Page
  readonly payeeName: Locator
  readonly address: Locator
  readonly city: Locator
  readonly state: Locator
  readonly zipCode: Locator
  readonly phone: Locator
  readonly accountNumber: Locator
  readonly verifyAccount: Locator
  readonly amount: Locator
  readonly fromAccount: Locator
  readonly sendPaymentButton: Locator
  readonly successHeading: Locator
  readonly resultPayeeName: Locator
  readonly resultAmount: Locator
  readonly accountMismatchError: Locator

  constructor(page: Page) {
    this.page = page
    this.payeeName = page.locator('input[name="payee.name"]')
    this.address = page.locator('input[name="payee.address.street"]')
    this.city = page.locator('input[name="payee.address.city"]')
    this.state = page.locator('input[name="payee.address.state"]')
    this.zipCode = page.locator('input[name="payee.address.zipCode"]')
    this.phone = page.locator('input[name="payee.phoneNumber"]')
    this.accountNumber = page.locator('input[name="payee.accountNumber"]')
    this.verifyAccount = page.locator('input[name="verifyAccount"]')
    this.amount = page.locator('input[name="amount"]')
    this.fromAccount = page.locator('select[name="fromAccountId"]')
    this.sendPaymentButton = page.getByRole('button', { name: 'Send Payment' })
    this.successHeading = page.getByRole('heading', {
      name: 'Bill Payment Complete',
    })
    this.resultPayeeName = page.locator('#billpayResult #payeeName')
    this.resultAmount = page.locator('#billpayResult #amount')
    this.accountMismatchError = page.getByText(
      'The account numbers do not match.',
    )
  }

  async goto() {
    await this.page.goto('billpay.htm')
  }

  async payBill(
    payee: string,
    amount: string,
    account: string = '12345',
    verify: string = account,
  ) {
    await this.fromAccount
      .locator('option')
      .first()
      .waitFor({ state: 'attached' })
    await this.payeeName.fill(payee)
    await this.address.fill('Main Street 1')
    await this.city.fill('Sarajevo')
    await this.state.fill('BiH')
    await this.zipCode.fill('71000')
    await this.phone.fill('033123456')
    await this.accountNumber.fill(account)
    await this.verifyAccount.fill(verify)
    await this.amount.fill(amount)
    await this.sendPaymentButton.click()
  }
}
