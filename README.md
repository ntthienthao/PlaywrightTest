# Playwright Test Framework

[![Checks](https://github.com/ntthienthao/playwright-e2e-api-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/ntthienthao/playwright-e2e-api-framework/actions/workflows/playwright.yml)

UI (E2E) and API tests for the demo shop [automationexercise.com](https://automationexercise.com), written with [Playwright](https://playwright.dev) and TypeScript.

## Prerequisites

- Node.js (current LTS)
- npm

## Setup

```bash
npm ci
npx playwright install chromium
```

## Running tests

| Command | What it runs |
| --- | --- |
| `npm test` | All tests (UI and API) |
| `npm run test:e2e` | UI tests in Chromium |
| `npm run test:api` | API tests |
| `npm run test:smoke` | UI and API tests tagged `@smoke` |
| `npm run test:regression` | UI and API tests tagged `@regression` |
| `npm run typecheck` | TypeScript type check (`tsc --noEmit`) |
| `npm run report` | Open the last HTML report |

To run a single test or a group, filter by title:

```bash
npx playwright test -g "PROD-0[456]"
```

### Environments

The base URLs and the test account come from `config/environments/<env>.env`. Choose the file with `TEST_ENV` (`dev` by default):

```bash
TEST_ENV=staging npm test            # bash
$env:TEST_ENV="staging"; npm test    # PowerShell
```

| Variable | Used by |
| --- | --- |
| `BASE_URL` | UI tests (`e2e-chromium` project) |
| `API_BASE_URL` | API tests (`api` project). Keep the trailing `/`, since API paths are resolved relative to it |
| `TEST_USER_EMAIL`, `TEST_USER_PASSWORD` | Existing account used by login and checkout tests |

A variable already set in the shell or on CI takes precedence over the `.env` file.

## Project structure

```
config/environments/   .env files per environment (dev, staging, prod)
src/
  api/                 ApiClient: thin wrapper over Playwright's request context
  api-tests/           API specs (*.api.spec.ts)
  data/                testUser.ts (account read from env) and factories/ with Faker test data
  e2e/                 UI specs (*.spec.ts)
  fixtures/            Playwright fixtures that inject page objects and the API client
  pages/               Page objects; all extend BasePage
playwright.config.ts   Projects, reporters, retries
```

Imports use path aliases from `tsconfig.json`: `@pages/*`, `@fixtures/*`, `@api/*`, `@data/*`.

## Writing tests

### UI tests

Import `test` and `expect` from the site fixture. Page objects are available as fixtures, so you don't create them yourself:

```ts
import { test, expect } from '@fixtures/mySite.fixture';

test('@smoke PROD-01: Product page opens', async ({ productPage }) => {
  await productPage.open();
  await expect(productPage.getProductList()).toBeVisible();
});
```

Available fixtures: `homePage`, `loginPage`, `productPage`, `cartPage`.

The fixture also blocks Google ad domains. Full-screen ads on the site cover the page and swallow clicks at random.

### API tests

Use the API fixture, which provides `apiClient`. Paths are relative to `API_BASE_URL`:

```ts
import { test, expect } from '@fixtures/api.fixture';

test('GET productsList returns products', async ({ apiClient }) => {
  const res = await apiClient.get('productsList');
  expect(res.status()).toBe(200);
});
```

`ApiClient` has `get`, `post` (JSON body), `postForm` (form body) and `put`. Read response bodies with `apiClient.json(res)` rather than `res.json()`: when the site answers with its HTML "heavy load" page, the error then names the URL, status and body instead of `Unexpected token '<'`.

### Conventions

- **Test IDs and tags.** Start titles with an ID such as `CART-01`, `LOGIN-02` or `API-PROD-01`. Add `@smoke` or `@regression` to include a test in those runs.
- **Locators stay in page objects.** Keep them as `private get` properties and expose actions, values, or the locator itself through methods so tests can use web-first assertions.
- **Use assertions that wait.** Prefer `await expect(locator).toBeVisible()` or `expect.poll(...)` over `isVisible()` and fixed `waitForTimeout` calls.
- **Generate test data.** Use `createFakeUser()` / `userTestData` from `@data/factories/user.factory` instead of hard-coding it.

### Test account

Login and checkout tests use an existing account on the site, read from `TEST_USER_EMAIL` / `TEST_USER_PASSWORD` (see `src/data/testUser.ts`). The `.env` files hold a shared demo account because the site is a public sandbox. For a real application, keep credentials out of the repository and pass them in through CI secrets. If the site resets its data, register the account again.

## Flaky runs and retries

automationexercise.com is a shared public demo. When it is busy it answers with *"This website is under heavy load (queue full)"*, and tests fail for reasons unrelated to the code. For this reason the config retries failed tests (2 times on CI, once locally). A test that passes on retry is marked **flaky** in the report. That is expected now and then, but a test that is flaky in every run should be investigated.

On failure, a trace is kept in `test-results/`. Open it with:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

## CI

`.github/workflows/playwright.yml` runs on pushes and pull requests to `main`, and can also be started manually:

1. **quality**: installs dependencies, runs the TypeScript type check, and lists the tests (`playwright test --list`).
2. **api-tests** and **ui-tests**: run in parallel after `quality` passes. Each uploads its HTML report as an artifact (`api-report`, `ui-report`), kept for 14 days.
