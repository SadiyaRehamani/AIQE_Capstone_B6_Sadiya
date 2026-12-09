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
      // Step1: Create Repository
      //Arrange and Act
      const createResponse = await githubApi.createRepository(uniqueName);
      if (createResponse.status() !== 201) {
        console.log('Repository creation failed:', await createResponse.text());
      }
      expect(createResponse.status(), 'repository creation should succeed').toBe(201);
      created = true;
      // Assert- verify new Repo name
      const createdRepository = await createResponse.json();
      expect(createdRepository.name).toBe(uniqueName);

      //Step2: Open the repo in Chromium
      //Arrange
      const repositoryPage = new GitHubRepositoryPage(page);
      //Act
      await repositoryPage.open(env.githubUsername, uniqueName);
      await page.screenshot({ path: 'test-results/e2e-repository.png', fullPage: true });
      //Assert
      await expect(repositoryPage.repositoryHeading).toContainText(uniqueName);
      await expect(repositoryPage.codeTab).toBeVisible();

      //Step3: Delete Repo
      //Arrange and Act
      const deleteResponse = await githubApi.deleteRepository(env.githubUsername, uniqueName);
      //Assert- Verify Repo is deleted
      expect(deleteResponse.status(), 'repository deletion should succeed').toBe(204);
      created = false;

      //Step4: Verify Deletion through API
      const verifyResponse = await githubApi.getRepository(env.githubUsername, uniqueName);
      expect(verifyResponse.status()).toBe(404);
    } finally {
      if (created) {
        await githubApi.deleteRepository(env.githubUsername, uniqueName);
      }
    }
  });
});
