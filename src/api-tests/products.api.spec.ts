import { test, expect } from '@fixtures/api.fixture';

test('GET /api/products returns a list', async ({ apiClient }) => {
  const res = await apiClient.get('/productsList'); //Đổi /api/products thành đường dẫn API thật của site bạn.
  expect(res.status()).toBe(200);
});