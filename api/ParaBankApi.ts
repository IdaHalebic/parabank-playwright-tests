import { APIRequestContext } from '@playwright/test'

export class ParaBankApi {
  readonly request: APIRequestContext
  readonly headers = { Accept: 'application/json' }

  constructor(request: APIRequestContext) {
    this.request = request
  }

  async login(username: string, password: string) {
    return this.request.get(`services/bank/login/${username}/${password}`, {
      headers: this.headers,
    })
  }

  async getAccounts(customerId: number) {
    return this.request.get(`services/bank/customers/${customerId}/accounts`, {
      headers: this.headers,
    })
  }

  async getAccount(accountId: number | string) {
    return this.request.get(`services/bank/accounts/${accountId}`, {
      headers: this.headers,
    })
  }

  async getBalance(accountId: number | string) {
    const response = await this.getAccount(accountId)
    const account = await response.json()
    return account.balance as number
  }

  async createAccount(
    customerId: number,
    type: 'CHECKING' | 'SAVINGS',
    fromAccountId: number,
  ) {
    const typeCode = type === 'CHECKING' ? 0 : 1
    return this.request.post(
      `services/bank/createAccount?customerId=${customerId}&newAccountType=${typeCode}&fromAccountId=${fromAccountId}`,
      { headers: this.headers },
    )
  }
}
