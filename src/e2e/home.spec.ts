import { test, expect } from '@fixtures/mySite.fixture';
import { HomePage } from '@pages/HomePage';

test('home page shows the right heading', async ({ homePage }) => {
  await homePage.open();
  expect(await homePage.getHeadingText()).toContain('AutomationExercise'); // put the real text here
  
});