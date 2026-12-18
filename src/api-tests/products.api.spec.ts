import { test, expect } from '@fixtures/api.fixture';

test('GET /api/products returns a list', async ({ apiClient }) => {
  const res = await apiClient.get('productsList'); //Đổi /api/products thành đường dẫn API thật của site bạn.
  const body = await res.json();
  expect(res.status()).toBe(200);
  expect(body.products).toBeInstanceOf(Array);
  expect(body.products.length).toBeGreaterThan(0);
});

test('POST /api/productList to all product list', async ({ apiClient }) => {

  const res = await apiClient.post('productList');
  expect(res.status()).toBe(404);
});

test('POST Search Products', async ({ apiClient }) => {
    const res = await apiClient.postForm('searchProduct', {
        search_product: 'shirt'
    });

    const body = await res.json();

    expect(res.status()).toBe(200);
    expect(body.responseCode).toBe(200);
    expect(body.products).toBeInstanceOf(Array);
    expect(body.products.length).toBeGreaterThan(0);
});