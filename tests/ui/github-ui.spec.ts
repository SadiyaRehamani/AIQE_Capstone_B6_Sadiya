import { test, expect } from '@playwright/test';
import githubData from '../../test-data/github.json';
import { GitHubSearchPage } from '../../src/pages/GitHubSearchPage';
import { GitHubRepositoryPage } from '../../src/pages/GitHubRepositoryPage';
import { GitHubProfilePage } from '../../src/pages/GitHubProfilePage';

const publicRepository = githubData.publicRepository;
const publicProfile = githubData.publicProfile;
const notFoundRepository = githubData.notFoundRepository;

test.describe('GitHub public UI coverage', () => {
  test('searches for a public repository', async ({ page }) => {
    const searchPage = new GitHubSearchPage(page);

    await searchPage.open();
    await searchPage.search(publicRepository.searchTerm);

    await expect(page).toHaveURL(/github\.com\/search/);
    await expect(
      page.getByRole('link', { name: `${publicRepository.owner}/${publicRepository.name}`, exact: true }),
    ).toBeVisible();
  });

  test('opens repository details', async ({ page }) => {
    const repositoryPage = new GitHubRepositoryPage(page);

    await repositoryPage.open(publicRepository.owner, publicRepository.name);

    await expect(repositoryPage.repositoryHeading).toContainText(publicRepository.name);
    await expect(repositoryPage.codeTab).toBeVisible();
  });

  test('opens a public profile and its repositories', async ({ page }) => {
    const profilePage = new GitHubProfilePage(page);

    await profilePage.open(publicProfile.username);

    await expect(profilePage.profileHeading).toContainText(publicProfile.username);
    await profilePage.openRepositories();
    await expect(page).toHaveURL(/\/SadiyaRehamani\?tab=repositories$/);
  });

  test('returns no repository result for an unsuccessful search', async ({ page }) => {
    const searchPage = new GitHubSearchPage(page);

    await searchPage.open();
    await searchPage.search(notFoundRepository.name);

    await expect(page).toHaveURL(/github\.com\/search/);
    await expect(page.getByTestId('search-sub-header').getByRole('heading', { name: /0 results/i })).toBeVisible();
  });
});
