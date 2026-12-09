import { test as base, APIRequestContext } from '@playwright/test';
import githubData from '../../test-data/github.json';
import { GithubApiService } from '../api/GithubApiService';

export type GitHubFixtures = {
  githubApi: GithubApiService;
  githubData: typeof githubData;
};

export const test = base.extend<GitHubFixtures>({
  githubApi: async ({ request }: { request: APIRequestContext }, use) => {
    await use(new GithubApiService(request));
  },
  githubData: async ({}, use) => {
    await use(githubData);
  },
});

export { expect } from '@playwright/test';
