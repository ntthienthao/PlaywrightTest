import { userTestData } from '@data/factories/user.factory';
import { test, expect } from '@fixtures/mySite.fixture';

const userSignIn = userTestData.validLogin();
const invalidUser = userTestData.invalidLogin();
const emptyUser = userTestData.emptyCredentials();

test('@smoke LOGIN-01: Login page shows the login and signup headings', async ({ loginPage }) => {
    await loginPage.open();
    expect(await loginPage.getLoginHeadingText()).toContain('Login to your account');
    expect(await loginPage.getSignUpHeadingText()).toContain('New User Signup!');
});

test('@smoke @regression LOGIN-02: Login with valid credentials', async ({ loginPage, homePage }) => {
    await loginPage.open();
    await loginPage.login(userSignIn.email, userSignIn.password);
    expect(await homePage.isLoggedInAsUser()).toBe(true);
});

test('@regression LOGIN-03: Login with invalid credentials shows an error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(invalidUser.email, invalidUser.password);
    expect(await loginPage.getErrorMessage()).toContain('Your email or password is incorrect');
});

test('@regression LOGIN-04: Login with empty credentials is blocked by validation', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(emptyUser.email, emptyUser.password);
    expect(await loginPage.getSignInFillOutMessage()).toContain('Please fill out this field.');
});

test('@regression LOGIN-05: Login with a malformed email is blocked by validation', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('user', 'userpassword');
    expect(await loginPage.getSignInFillOutMessage()).toContain("Please include an '@' in the email address.");
});
