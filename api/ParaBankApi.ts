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

  async getAccount(accountId: number) {
    return this.request.get(`services/bank/accounts/${accountId}`, {
      headers: this.headers,
    })
  }
}
