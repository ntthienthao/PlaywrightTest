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

  async getJson<T = unknown>(url: string): Promise<T> {
    const res = await this.get(url);
    if (!res.ok()) throw new Error(`API error ${res.status()} - ${await res.text()}`);
    return res.json();
  }

  async deleteForm(
    url: string,
    data: Record<string, string>
): Promise<APIResponse> {
    return this.request.delete(url, { form: data });
}
}