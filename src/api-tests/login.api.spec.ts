import { test, expect } from '@fixtures/api.fixture';
import { userTestData } from '@data/factories/user.factory';

const validUser = userTestData.validLogin();
const invalidUser = userTestData.invalidLogin();

test('@smoke API-LOGIN-01: POST verifyLogin with valid credentials', async ({ apiClient }) => {
    const res = await apiClient.postForm('verifyLogin', { email: validUser.email, password: validUser.password });
    const body = await apiClient.json(res);

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.message).toContain('User exists!');
});

test('@regression API-LOGIN-02: POST verifyLogin without email returns 400', async ({ apiClient }) => {
    const res = await apiClient.postForm('verifyLogin', { password: validUser.password });
    const body = await apiClient.json(res);

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, email or password parameter is missing in POST request');
});

test('@regression API-LOGIN-03: POST verifyLogin with invalid credentials returns 404', async ({ apiClient }) => {
    const res = await apiClient.postForm('verifyLogin', { email: invalidUser.email, password: invalidUser.password });
    const body = await apiClient.json(res);

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(404);
    expect(body.message).toContain('User not found!');
});
