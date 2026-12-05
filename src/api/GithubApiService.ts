import { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '../config/env';

export class GithubApiService {
  constructor(private readonly request: APIRequestContext) {}

  private headers(includeAuth: boolean = false): Record<string, string> {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };

    if (includeAuth && env.githubToken) {
      headers.Authorization = `Bearer ${env.githubToken}`;
    }

    return headers;
  }

  async get(path: string, authenticated = false): Promise<APIResponse> {
    return this.request.get(`${env.githubApiBaseUrl}${path}`, {
      headers: this.headers(authenticated),
    });
  }

  async post(path: string, data: object, authenticated = true): Promise<APIResponse> {
    return this.request.post(`${env.githubApiBaseUrl}${path}`, {
      headers: this.headers(authenticated),
      data,
    });
  }

  async delete(path: string, authenticated = true): Promise<APIResponse> {
    return this.request.delete(`${env.githubApiBaseUrl}${path}`, {
      headers: this.headers(authenticated),
    });
  }

  async getRepository(owner: string, repository: string): Promise<APIResponse> {
    return this.get(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`);
  }

  async getPublicRepositories(owner: string): Promise<APIResponse> {
    return this.get(`/users/${encodeURIComponent(owner)}/repos?sort=updated&per_page=10`);
  }

  async getAuthenticatedUser(): Promise<APIResponse> {
    return this.get('/user', true);
  }

  async createRepository(name: string): Promise<APIResponse> {
    return this.post('/user/repos', { name, private: false });
  }

  async deleteRepository(owner: string, repository: string): Promise<APIResponse> {
    return this.delete(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`);
  }
}
