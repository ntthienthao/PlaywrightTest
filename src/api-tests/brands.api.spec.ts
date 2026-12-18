import { test, expect } from './../fixtures/api.fixture';

test('GET /api/brandsList returns a list', async ({ apiClient }) => {
  const res = await apiClient.get('brandsList'); //Đổi /api/brands thành đường dẫn API thật của site bạn.
  const body = await res.json();
  expect(res.status()).toBe(200);
  expect(body.brands).toBeInstanceOf(Array);
  expect(body.brands.length).toBeGreaterThan(0);
});

test('PUT To All Brands List', async ({ apiClient }) => {
    const res = await apiClient.put('brandsList');
    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('not supported');
});