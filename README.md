# ParaBank Playwright Tests

End-to-end and API test automation for [ParaBank](https://parabank.parasoft.com/parabank/index.htm), a demo online banking application by Parasoft.

Built with **Playwright** and **TypeScript**, using the Page Object Model and custom fixtures.

## Tech stack

- Playwright Test
- TypeScript
- Page Object Model
- Custom fixtures (test users and accounts created on the fly)
- GitHub Actions (manual run) with HTML report on GitHub Pages

## Project structure

```
api/          API client (ParaBankApi)
fixtures/     Custom fixtures: page objects, test user, two accounts, API client
pages/        Page objects: Register, Login, Accounts, Transfer, Bill Pay, Transactions
tests/        Test specs
```

## Test coverage

| Area           | What is tested                                                                 |
| -------------- | ------------------------------------------------------------------------------ |
| Home           | Home page loads                                                                |
| Registration   | Successful registration, password mismatch, empty confirm password             |
| Login / Logout | Valid login, logout, invalid credentials, empty fields                         |
| Accounts       | Accounts overview, open savings and checking accounts, total balance unchanged |
| Transfer       | Transfer between accounts, balances updated on both accounts                   |
| Bill Pay       | Successful payment, account number mismatch, balance decreased                 |
| Transactions   | Bill payment appears in transaction search                                     |
| API            | Login, customer accounts, error status codes                                   |
| UI + API       | Transfer in UI verified via API, account created via API shown in UI           |

**Smoke tests** are tagged with `@smoke`. **Known bugs** are covered by tests marked with `test.fail`, linked to GitHub issues.

## Bugs found

| #                                                                      | Bug                                                 | Severity |
| ---------------------------------------------------------------------- | --------------------------------------------------- | -------- |
| [#1](https://github.com/IdaHalebic/parabank-playwright-tests/issues/1) | Transfer allows amount larger than account balance  | High     |
| [#2](https://github.com/IdaHalebic/parabank-playwright-tests/issues/2) | Empty transfer amount causes internal server error  | Medium   |
| [#3](https://github.com/IdaHalebic/parabank-playwright-tests/issues/3) | API returns 400 instead of 401 and 404 status codes | Low      |

Each bug test attaches evidence (screenshot or API response) to the HTML report.

## How to run

```bash
npm install
npx playwright install chromium

npm test              # all tests
npm run test:smoke    # smoke tests only
npm run report        # open HTML report
```

## Design decisions

- **Independent tests:** every test registers its own user, so tests do not depend on existing data.
- **Data-independent assertions:** balance checks compare values before and after an action instead of fixed amounts, because ParaBank's initial balances can change.
- **Sequential runs:** tests run with one worker because the public ParaBank demo server is unstable under parallel requests.

## Known issues

ParaBank is a shared public demo. It is occasionally slow, resets its data, or returns "An internal error has occurred". Failures caused by the environment are not test failures. For this reason, the CI workflow is triggered manually.

## Author

**Ida Halebić**, QA Engineer
