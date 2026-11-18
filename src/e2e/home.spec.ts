import { test, expect } from '@fixtures/mySite.fixture';

test('home page shows the right heading', async ({ homePage }) => {
  await homePage.open();
  // expect(await homePage.getHeadingText()).toContain('AutomationExercise'); // put the real text here
  expect(await homePage.getHeadingText()).toContain('wrong title');
});