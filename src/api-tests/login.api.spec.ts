
import { test, expect } from './../fixtures/api.fixture';

const validUser = {
        email: 'usertest@demo.com',
        password: 'UserPassword123'
    };

const invalidUser = {
        email: 'wrongemail@demo.com',
        password: 'wrongpassword'
    };

test('POST /api/verifyLogin to verify login with valid credentials', async ({apiClient}) => {

    

    const res = await apiClient.postForm('verifyLogin', validUser);

    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.message).toContain('User exists!');
})

test ('POST To Verify Login without email parameter', async ({ apiClient }) => {

    const res = await apiClient.postForm('verifyLogin', {password: 'UserPassword123'});

    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, email or password parameter is missing in POST request'); 
})

test ('POST To Verify Login with invalid credentials', async ({ apiClient }) => {

    const res = await apiClient.postForm('verifyLogin', invalidUser);

    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(404);
    expect(body.message).toContain('User not found!'); 
})