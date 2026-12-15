import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async open(): Promise<void> {
        await this.goto('/login');
    }

    async getLoginHeadingText(): Promise<string> {
        return this.getText(this.loginHeading);
    }

    async getSignUpHeadingText(): Promise<string> {
        return this.getText(this.signUpHeading);
    }


    async login(email: string, password: string): Promise<void> {
        // await this.fill(this.emailInput, email);
        // await this.fill(this.passwordInput, password);
        // await this.click(this.loginButton);
            await this.fill(this.emailInput, email);
    await this.fill(this.passwordInput, password);
    await this.click(this.loginButton);

    await this.page.waitForLoadState('domcontentloaded');
    }

    async signUp(name: string, email: string): Promise<void> {
        await this.fill(this.signUpNameInput, name);
        await this.fill(this.signUpEmailInput, email);
        await this.click(this.signUpButton);
    }

    async fillAccountDetails(password: string, firstName: string, lastName: string, address: string, country: string, state: string, city: string, zipCode: string, mobileNumber: string): Promise<void> {
        await this.titleMrs.check();
        await this.fill(this.accountPasswordInput, password);
        await this.fill(this.accountFirstNameInput, firstName);
        await this.fill(this.accountLastNameInput, lastName);
        await this.fill(this.accountAddressInput, address);
        await this.selectOption(this.accountCountrySelect, country);
        await this.fill(this.accountStateInput, state);
        await this.fill(this.accountCityInput, city);

        await this.fill(this.accountZipCodeInput, zipCode);

        await this.accountZipCodeInput.fill(zipCode);

        await this.fill(this.accountMobileNumberInput, mobileNumber);

        await this.click(this.createAccountButton);
    }

    async signUpAlreadyRegisteredUser(name: string, email: string): Promise<void> {
        await this.fill(this.signUpNameInput, name);
        await this.fill(this.signUpEmailInput, email);
        await this.click(this.signUpButton);
    }

    async clickContinueButton(): Promise<void> {
        await this.click(this.continueButton);
    }

    async getSignInFillOutMessage(): Promise<string> {
        return (await this.signInFillOutMessage) ?? '';
    }

    async getSignUpFillOutMessage(): Promise<string> {

        return (await this.signUpFillOutMessage) ?? '';}

    async getAccountName(): Promise<string> {
        return await this.page.getByRole('textbox', { name: 'Name' }).textContent() ?? '';
    }

    async getAccountEmail(): Promise<string> {
        return await this.page.getByRole('textbox', { name: 'Email' }).textContent() ?? '';
    }


    async getErrorMessage(): Promise<string> {
        return (await this.page.getByText(
            'Your email or password is incorrect!').textContent()) ?? '';
    }

    async getAlreadyRegisteredMessage(): Promise<string> {
        return (await this.page.getByText(
            'Email Address already exist!').textContent()) ?? '';
    }

    async getSignUpFormTitle(): Promise<string> {

        return (await this.page.locator('h2.title').filter({
            hasText: 'Enter Account Information'
        }).textContent()) ?? '';
    }

    async getSignUpSuccessMessage(): Promise<string> {

        return (await this.page.locator('h2.title').filter({
            hasText: 'Account Created!'
        }).textContent()) ?? '';
    }

    private get loginHeading() {
        return this.page.getByRole('heading', { name: 'Login to your account' });
    }

    private get emailInput() {
        return this.page.locator('input[data-qa="login-email"]');
    }

    private get passwordInput() {
        return this.page.getByRole('textbox', { name: 'Password' });
    }

    private get loginButton() {
        return this.page.getByRole('button', { name: 'Login' });
    }

    private get signUpHeading() {
        return this.page.getByRole('heading', { name: 'New User Signup!' });
    }

    private get signUpNameInput() {
        return this.page.getByRole('textbox', { name: 'Name' });
    }

    private get signUpEmailInput() {
        return this.page.locator('input[data-qa="signup-email"]');
    }

    private get signUpButton() {
        return this.page.getByRole('button', { name: 'Signup' });
    }

    private get titleMrs() {
        return this.page.getByRole('radio', { name: 'Mrs' });
    }

    private get accountPasswordInput() {
        return this.page.getByRole('textbox', { name: 'Password' });
    }

    private get accountFirstNameInput() {
        return this.page.getByRole('textbox', { name: 'First name' });
    }

    private get accountLastNameInput() {
        return this.page.getByRole('textbox', { name: 'Last name' });
    }

    private get accountAddressInput() {
        return this.page.locator('[data-qa="address"]');
    }

    private get accountCountrySelect() {
        return this.page.getByRole('combobox', { name: 'Country' });
    }

    private get accountStateInput() {
        return this.page.getByRole('textbox', { name: 'State' });
    }

    private get accountCityInput() {
        return this.page.getByRole('textbox', { name: 'City' });
    }

    private get accountZipCodeInput() {
        return this.page.locator('[data-qa="zipcode"]');
    }

    private get accountMobileNumberInput() {
        return this.page.getByRole('textbox', { name: 'Mobile Number' });
    }

    private get createAccountButton() {
        return this.page.getByRole('button', { name: 'Create Account' });
    }


    private get continueButton() {
        return this.page.locator('[data-qa="continue-button"]');
    }

    private get signInFillOutMessage() {
        return this.emailInput.evaluate(
    (element: HTMLInputElement) => element.validationMessage
);
}

    private get signUpFillOutMessage() {
        return this.signUpNameInput.evaluate(
            (element: HTMLInputElement) => element.validationMessage
        );
    }


    


}