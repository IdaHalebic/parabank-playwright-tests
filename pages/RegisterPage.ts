import { Page, Locator } from '@playwright/test'

export class RegisterPage {
  readonly page: Page
  readonly firstName: Locator
  readonly lastName: Locator
  readonly street: Locator
  readonly city: Locator
  readonly state: Locator
  readonly zipCode: Locator
  readonly phone: Locator
  readonly ssn: Locator
  readonly username: Locator
  readonly password: Locator
  readonly confirmPassword: Locator
  readonly registerButton: Locator

  constructor(page: Page) {
    this.page = page
    this.firstName = page.locator('[id="customer.firstName"]')
    this.lastName = page.locator('[id="customer.lastName"]')
    this.street = page.locator('[id="customer.address.street"]')
    this.city = page.locator('[id="customer.address.city"]')
    this.state = page.locator('[id="customer.address.state"]')
    this.zipCode = page.locator('[id="customer.address.zipCode"]')
    this.phone = page.locator('[id="customer.phoneNumber"]')
    this.ssn = page.locator('[id="customer.ssn"]')
    this.username = page.locator('[id="customer.username"]')
    this.password = page.locator('[id="customer.password"]')
    this.confirmPassword = page.locator('#repeatedPassword')
    this.registerButton = page.getByRole('button', { name: 'Register' })
  }

  async goto() {
    await this.page.goto('register.htm')
  }

  async register(
    username: string,
    password: string,
    confirmPassword: string = password,
  ) {
    await this.firstName.fill('Ida')
    await this.lastName.fill('Test')
    await this.street.fill('Ulica 1')
    await this.city.fill('Sarajevo')
    await this.state.fill('BiH')
    await this.zipCode.fill('71000')
    await this.phone.fill('061123456')
    await this.ssn.fill('123-45-6789')
    await this.username.fill(username)
    await this.password.fill(password)
    await this.confirmPassword.fill(confirmPassword)
    await this.registerButton.click()
  }
}
