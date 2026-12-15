import { createFakeUser, userTestData } from '@data/factories/user.factory';
import { test, expect } from '@fixtures/mySite.fixture';

const userSignIn = userTestData.validLogin();
const invalidUser = userTestData.invalidLogin();
const emptyUser = userTestData.emptyCredentials();


test('@smoke Login-01:login page shows the right heading', async ({ loginPage }) => {
    await loginPage.open();
    expect(await loginPage.getLoginHeadingText()).toContain('Login to your account');
    expect(await loginPage.getSignUpHeadingText()).toContain('New User Signup!');   
})


test('@smoke @regression Login-02: login with valid credentials', async ({ loginPage, homePage }) => {

    await loginPage.open();
    await loginPage.login(userSignIn.email, userSignIn.password);
    // Add assertions to verify successful login  
    expect(await homePage.isLoggedInAsUser()).toBe(true);
})

test('Login-03: login with invalid credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(invalidUser.email, invalidUser.password);
    // Add assertions to verify failed login
    expect(await loginPage.getErrorMessage()).toContain('Your email or password is incorrect'); // put the real text here
});

test('Login-04: login with empty credentials', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(emptyUser.email, emptyUser.password);
    // Add assertions to verify failed login
    expect(await loginPage.getSignInFillOutMessage()).toContain('Please fill out this field.'); 
});

test('Login-05: login with incorrect format email', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('user', 'userpassword');
    // Add assertions to verify failed login
    expect(await loginPage.getSignInFillOutMessage()).toContain("Please include an '@' in the email address."); 
});

