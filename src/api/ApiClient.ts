import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get(url: string): Promise<APIResponse> { return this.request.get(url); }
  async post(url: string, data?: unknown): Promise<APIResponse> {
    return this.request.post(url, { data });
  }

  async postForm(
    url: string,
    data: Record<string, string>
): Promise<APIResponse> {
    return this.request.post(url, { form: data });
}

  async put(url: string, data?: unknown): Promise<APIResponse> {
    return this.request.put(url, { data });
  }

  /**
   * Parses a JSON response body. When the server sends something else, such as the
   * site's HTML "heavy load" page, it fails with the URL, status and start of the body
   * instead of a bare "Unexpected token '<'".
   */
  async json<T = any>(res: APIResponse): Promise<T> {
    const text = await res.text();
    try {
      return JSON.parse(text) as T;
    } catch {
      const contentType = res.headers()['content-type'] ?? 'unknown';
      throw new Error(
        `Expected JSON from ${res.url()} but got ${contentType} (status ${res.status()}): ${text.slice(0, 200)}`
      );
    }
  }
}