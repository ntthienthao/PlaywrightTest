import { createFakeUser, userTestData } from '../data/factories/user.factory';
import { test, expect } from '../fixtures/mySite.fixture';


const userSignUp = userTestData.validSignup();
const userSignIn = userTestData.validLogin();
const emptyUser = userTestData.emptyCredentials();

test('@regression Sign Up-01: sign up with valid credentials', async ({ page, loginPage, homePage }) => {
    await loginPage.open();
    await loginPage.signUp(userSignUp.fullName, userSignUp.email);
    console.log('userSignUp.email:', userSignUp.email);
    expect(await loginPage.getSignUpFormTitle()).toContain('Enter Account Information');
    await loginPage.fillAccountDetails(userSignUp.password, userSignUp.firstName, userSignUp.lastName, userSignUp.address, userSignUp.country, userSignUp.state, userSignUp.city, userSignUp.zipCode, userSignUp.mobileNumber);
    expect(await loginPage.getSignUpSuccessMessage()).toContain('Account Created!');
    await loginPage.clickContinueButton();
    expect(await homePage.isLoggedInAsUser()).toBe(true); 
    await homePage.deleteAccount();
    // expect(await homePage.getDeleteAccountSuccessMessage()).toContain('Account Deleted!');
    await expect.poll(() => homePage.getDeleteAccountSuccessMessage()).toContain('Account Deleted!');

});


test('Sign Up-02: sign up with already registered email', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.signUp(userSignUp.fullName, userSignIn.email);
expect(await loginPage.getAlreadyRegisteredMessage()).toContain('Email Address already exist!'); 
})

test('Sign Up-03: sign up with empty credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.signUp(emptyUser.fullName, emptyUser.email);
    expect(await loginPage.getSignUpFillOutMessage()).toContain('Please fill out this field.'); 
})

