import { test, expect } from '../fixtures/fixtures'

test(
  'API: should log in and return customer data',
  { tag: '@smoke' },
  async ({ user, api }) => {
    const response = await api.login(user.username, user.password)

    expect(response.status()).toBe(200)
    const customer = await response.json()
    expect(customer.firstName).toBe('Ida')
    expect(customer.lastName).toBe('Test')
    expect(customer.id).toBeTruthy()
  },
)

test(
  'API: should return accounts for a new customer',
  { tag: '@smoke' },
  async ({ user, api }) => {
    const customer = await (
      await api.login(user.username, user.password)
    ).json()

    const response = await api.getAccounts(customer.id)

    expect(response.status()).toBe(200)
    const accounts = await response.json()
    expect(accounts).toHaveLength(1)
    expect(accounts[0].type).toBe('CHECKING')
    expect(accounts[0].balance).toBeGreaterThan(0)
  },
)

test.fail(
  'API: should return 401 for wrong password',
  {
    annotation: {
      type: 'bug',
      description:
        'https://github.com/IdaHalebic/parabank-playwright-tests/issues/3',
    },
  },
  async ({ user, api }) => {
    const response = await api.login(user.username, 'WrongPass1!')

    await test.info().attach('api-response', {
      body: `Status: ${response.status()}\nBody: ${await response.text()}`,
      contentType: 'text/plain',
    })

    expect(response.status()).toBe(401)
  },
)

test.fail(
  'API: should return 404 for non-existing account',
  {
    annotation: {
      type: 'bug',
      description:
        'https://github.com/IdaHalebic/parabank-playwright-tests/issues/3',
    },
  },
  async ({ api }) => {
    const response = await api.getAccount(999999999)

    await test.info().attach('api-response', {
      body: `Status: ${response.status()}\nBody: ${await response.text()}`,
      contentType: 'text/plain',
    })

    expect(response.status()).toBe(404)
  },
)
