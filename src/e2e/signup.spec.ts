import { userTestData } from '@data/factories/user.factory';
import { test, expect } from '@fixtures/mySite.fixture';

const userSignUp = userTestData.validSignup();
const userSignIn = userTestData.validLogin();
const emptyUser = userTestData.emptyCredentials();

test('@regression SIGNUP-01: Sign up with valid details, then delete the account', async ({ loginPage, homePage }) => {
    await loginPage.open();
    await loginPage.signUp(userSignUp.fullName, userSignUp.email);
    expect(await loginPage.getSignUpFormTitle()).toContain('Enter Account Information');

    await loginPage.fillAccountDetails(userSignUp);
    expect(await loginPage.getSignUpSuccessMessage()).toContain('Account Created!');

    await loginPage.clickContinueButton();
    expect(await homePage.isLoggedInAsUser()).toBe(true);

    // Clean up so the test leaves no data behind on the shared site.
    await homePage.deleteAccount();
    await expect.poll(() => homePage.getDeleteAccountSuccessMessage()).toContain('Account Deleted!');
});

test('@regression SIGNUP-02: Sign up with an already registered email shows an error', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.signUp(userSignUp.fullName, userSignIn.email);
    expect(await loginPage.getAlreadyRegisteredMessage()).toContain('Email Address already exist!');
});

test('@regression SIGNUP-03: Sign up with empty details is blocked by validation', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.signUp(emptyUser.fullName, emptyUser.email);
    expect(await loginPage.getSignUpFillOutMessage()).toContain('Please fill out this field.');
});
