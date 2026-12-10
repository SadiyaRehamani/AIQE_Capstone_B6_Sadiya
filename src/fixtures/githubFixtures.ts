import { test as base, APIRequestContext } from '@playwright/test';
import githubData from '../../test-data/github.json';
import { GithubApiService } from '../services/GithubApiService';

export type GitHubFixtures = {
  githubService: GithubApiService;
  githubData: typeof githubData;
};

export const test = base.extend<GitHubFixtures>({
  githubService: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new GithubApiService(request));
  },
  githubData: async ({}, use) => {
    await use(githubData);
  },
});

export { expect } from '@playwright/test';
