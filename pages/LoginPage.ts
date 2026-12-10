import { Page, Locator } from '@playwright/test'

export class LoginPage {
  readonly page: Page
  readonly username: Locator
  readonly password: Locator
  readonly loginButton: Locator
  readonly logoutLink: Locator
  readonly errorMessage: Locator

  constructor(page: Page) {
    this.page = page
    this.username = page.locator('input[name="username"]')
    this.password = page.locator('input[name="password"]')
    this.loginButton = page.getByRole('button', { name: 'Log In' })
    this.logoutLink = page.getByRole('link', { name: 'Log Out' })
    this.errorMessage = page.locator('p.error')
  }

  async goto() {
    await this.page.goto('index.htm')
  }

  async login(username: string, password: string) {
    await this.username.fill(username)
    await this.password.fill(password)
    await this.loginButton.click()
  }

  async logout() {
    await this.logoutLink.click()
  }
}
