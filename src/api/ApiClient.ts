import type { APIRequestContext, APIResponse } from '@playwright/test';

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async get(url: string): Promise<APIResponse> { return this.request.get(url); }
  async post(url: string, data?: unknown): Promise<APIResponse> {
    return this.request.post(url, { data });
  }

  async getJson<T = unknown>(url: string): Promise<T> {
    const res = await this.get(url);
    if (!res.ok()) throw new Error(`API error ${res.status()} - ${await res.text()}`);
    return res.json();
  }
}