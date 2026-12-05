import { test, expect } from '@playwright/test';
import githubData from '../../test-data/github.json';
import { GithubApiService } from '../../src/api/GithubApiService';
import { ApiAssertionUtil } from '../../src/utils/ApiAssertionUtil';
import { env } from '../../src/config/env';

const publicRepository = githubData.publicRepository;
const publicProfile = githubData.publicProfile;
const notFoundRepository = githubData.notFoundRepository;

test.describe('GitHub public API coverage', () => {
  test('gets public repository details', async ({ request }, testInfo) => {
    testInfo.annotations.push(
      { type: 'behavior', description: 'Verify public repository details through GitHub REST API' },
      { type: 'requirement', description: 'API-1: retrieve public repository details' },
    );
    const githubApi = new GithubApiService(request);

    const response = await githubApi.getRepository(publicRepository.owner, publicRepository.name);

    await ApiAssertionUtil.assertRepositoryDetailResponse(response, publicRepository);
  });

  test('lists public repositories', async ({ request }) => {
    const githubApi = new GithubApiService(request);

    const response = await githubApi.getPublicRepositories(publicProfile.username);

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('handles a repository that does not exist', async ({ request }) => {
    const githubApi = new GithubApiService(request);

    const response = await githubApi.getRepository(
      notFoundRepository.owner,
      notFoundRepository.name,
    );

    await ApiAssertionUtil.expectJsonMessage(response, 404, 'Not Found');
  });

  test('gets the authenticated user when a token is configured', async ({ request }) => {
    test.skip(!env.githubToken, 'GITHUB_TOKEN is not configured');
    const githubApi = new GithubApiService(request);

    const response = await githubApi.getAuthenticatedUser();

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(typeof body.login).toBe('string');
  });
});
