import { test, expect } from '../../src/fixtures/githubFixtures';
import { ApiAssertionUtil } from '../../src/utils/ApiAssertionUtil';
import { env } from '../../src/config/env';
import { HttpStatus } from '../../src/enums/HttpStatus';

test.describe('GitHub public API coverage', () => {
  test('repository scenarios', async ({ githubService, githubData }, testInfo) => {
    for (const repositoryCase of githubData.apiRepositoryCases) {
      await test.step(repositoryCase.scenario, async () => {
        testInfo.annotations.push(
          { type: 'behavior', description: `Verify repository API behavior: ${repositoryCase.scenario}` },
          {
            type: 'requirement',
            description: repositoryCase.expectedStatus === HttpStatus.OK
              ? 'API-1: retrieve public repository details'
              : 'API-3: handle a missing repository',
          },
        );

        const response = await githubService.getRepository(repositoryCase.owner, repositoryCase.name);

        if (repositoryCase.expectedStatus === HttpStatus.OK) {
          await ApiAssertionUtil.assertRepositoryDetailResponse(response, repositoryCase);
        } else {
          await ApiAssertionUtil.expectJsonMessage(response, HttpStatus.NOT_FOUND, 'Not Found');
        }
      });
    }
  });

  test('lists public repositories', async ({ githubService, githubData }) => {
    // Act
    const response = await githubService.getPublicRepositories(githubData.publicProfile.username);
    // Assert
    expect(response.status()).toBe(HttpStatus.OK);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('gets the authenticated user when a token is configured', async ({ githubService }) => {
    test.skip(!env.githubToken, 'GITHUB_TOKEN is not configured');

    // Act
    const response = await githubService.getAuthenticatedUser();
    // Assert
    expect(response.status()).toBe(HttpStatus.OK);
    const body = await response.json();
    expect(typeof body.login).toBe('string');
  });
});
