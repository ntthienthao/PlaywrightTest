import { test, expect } from '@fixtures/api.fixture';

test('@smoke API-BRAND-01: GET brandsList returns a list of brands', async ({ apiClient }) => {
  const res = await apiClient.get('brandsList');
  const body = await apiClient.json(res);

  expect(res.status()).toBe(200);
  expect(body.brands).toBeInstanceOf(Array);
  expect(body.brands.length).toBeGreaterThan(0);
});

test('@regression API-BRAND-02: PUT brandsList is not supported (405)', async ({ apiClient }) => {
  const res = await apiClient.put('brandsList');
  const body = await apiClient.json(res);

  expect(res.status()).toBe(200);
  expect(body.responseCode).toBe(405);
  expect(body.message).toContain('not supported');
});
