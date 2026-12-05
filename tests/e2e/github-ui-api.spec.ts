import { test, expect } from '@playwright/test';
import { env } from '../../src/config/env';
import { GithubApiService } from '../../src/api/GithubApiService';
import { GitHubRepositoryPage } from '../../src/pages/GitHubRepositoryPage';

test.describe('GitHub combined UI and API scenario', () => {
  test('creates, verifies, and deletes a repository', async ({ request, page }) => {
    test.skip(!env.githubToken, 'GITHUB_TOKEN is required for this destructive E2E scenario');

    const githubApi = new GithubApiService(request);
    const uniqueName = `aiqe-e2e-${Date.now()}`;
    let created = false;

    try {
      const createResponse = await githubApi.createRepository(uniqueName);
      expect(createResponse.status(), 'repository creation should succeed').toBe(201);
      created = true;

      const createdRepository = await createResponse.json();
      expect(createdRepository.name).toBe(uniqueName);

      const repositoryPage = new GitHubRepositoryPage(page);
      await repositoryPage.open(env.githubUsername, uniqueName);

      await expect(repositoryPage.repositoryHeading).toContainText(uniqueName);
      await expect(repositoryPage.codeTab).toBeVisible();

      const deleteResponse = await githubApi.deleteRepository(env.githubUsername, uniqueName);
      expect(deleteResponse.status(), 'repository deletion should succeed').toBe(204);
      created = false;

      const verifyResponse = await githubApi.getRepository(env.githubUsername, uniqueName);
      expect(verifyResponse.status()).toBe(404);
    } finally {
      if (created) {
        await githubApi.deleteRepository(env.githubUsername, uniqueName);
      }
    }
  });
});
