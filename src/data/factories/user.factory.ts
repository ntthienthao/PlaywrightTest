import { faker } from '@faker-js/faker';
import { testUser } from '../testUser';

export type FakeUser = { email: string; password: string; fullName: string; firstName: string; lastName: string; address: string; country: string; state: string; city: string; zipCode: string; mobileNumber: string };

export const userTestData = {
    validLogin: () => createFakeUser({
        email: testUser.email,
        password: testUser.password,
    }),

    invalidLogin: () => createFakeUser({
        email: 'invalid@example.com',
        password: 'wrongpassword',
    }),

    emptyCredentials: () => createFakeUser({
        fullName: '',
        email: '',
        password: '',
    }),

    validSignup: () => createFakeUser({
        fullName: 'Test User',
        email: `qa.playwright.${Date.now()}@example.com`,
        password: 'UserPassword123',
    }),
};

const supportedCountries = [
    'India',
    'United States',
    'Canada',
    'Australia',
    'Israel',
    'New Zealand',
    'Singapore',
];

export function createFakeUser(overrides: Partial<FakeUser> = {}): FakeUser {
    return {
        fullName: faker.person.fullName(),
        email: faker.internet.email().toLowerCase(),
        password: faker.internet.password({ length: 12 }),
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        address: faker.location.streetAddress(),
        country: faker.helpers.arrayElement(supportedCountries),
        state: faker.location.state(),
        city: faker.location.city(),
        zipCode: faker.location.zipCode(),
        mobileNumber: faker.helpers.replaceSymbols('+1-###-###-####'),
        ...overrides,
    };
}
