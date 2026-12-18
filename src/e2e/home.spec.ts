import { test, expect } from '@fixtures/mySite.fixture';

test('@smoke HOME-01: Home page shows the site heading', async ({ homePage }) => {
  await homePage.open();
  expect(await homePage.getHeadingText()).toContain('AutomationExercise');
});
