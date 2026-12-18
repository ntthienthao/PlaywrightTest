import { test as base } from './base.fixture';
import { ApiClient } from '../api/ApiClient';

export const test = base.extend<{ apiClient: ApiClient }>({
  apiClient: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
});
export { expect } from './base.fixture';