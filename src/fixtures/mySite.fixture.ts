import { test as base } from './base.fixture';
import { HomePage } from '@pages/HomePage';

type MyFixtures = { homePage: HomePage };

export const test = base.extend<MyFixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});
export { expect } from './base.fixture';