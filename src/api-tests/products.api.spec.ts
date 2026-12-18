import { test, expect } from '@fixtures/api.fixture';

test('@smoke API-PROD-01: GET productsList returns a list of products', async ({ apiClient }) => {
  const res = await apiClient.get('productsList');
  const body = await apiClient.json(res);

  expect(res.status()).toBe(200);
  expect(body.products).toBeInstanceOf(Array);
  expect(body.products.length).toBeGreaterThan(0);
});

test('@regression API-PROD-02: POST to an unknown endpoint returns 404', async ({ apiClient }) => {
  const res = await apiClient.post('productList');
  expect(res.status()).toBe(404);
});

test('@regression API-PROD-03: POST searchProduct returns matching products', async ({ apiClient }) => {
  const res = await apiClient.postForm('searchProduct', { search_product: 'shirt' });
  const body = await apiClient.json(res);

  expect(res.status()).toBe(200);
  expect(body.responseCode).toBe(200);
  expect(body.products).toBeInstanceOf(Array);
  expect(body.products.length).toBeGreaterThan(0);
});
