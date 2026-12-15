import { test as base } from './base.fixture';
import { ApiClient } from '../api/ApiClient';

export const test = base.extend<{ apiClient: ApiClient }>({
  apiClient: async ({ request }, use) => {
    console.log('API BASE URL:', process.env.API_BASE_URL);
    await use(new ApiClient(request));
  },
});
export { expect } from './base.fixture';