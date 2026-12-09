import { test, expect } from '../../src/fixtures/githubFixtures';
import { GitHubSearchPage } from '../../src/pages/GitHubSearchPage';
import { GitHubRepositoryPage } from '../../src/pages/GitHubRepositoryPage';
import { GitHubProfilePage } from '../../src/pages/GitHubProfilePage';

test.describe('GitHub public UI coverage', () => {
  test('searches for a public repository', async ({ page, githubData }) => {
    const searchPage = new GitHubSearchPage(page);

    await searchPage.open();
    await searchPage.search(githubData.publicRepository.searchTerm);

    await expect(page).toHaveURL(/github\.com\/search/);
    await expect(
      page.getByRole('link', { name: `${githubData.publicRepository.owner}/${githubData.publicRepository.name}`, exact: true }),
    ).toBeVisible();
  });

  test('opens repository details', async ({ page, githubData }) => {
    const repositoryPage = new GitHubRepositoryPage(page);

    await repositoryPage.open(githubData.publicRepository.owner, githubData.publicRepository.name);

    await expect(repositoryPage.repositoryHeading).toContainText(githubData.publicRepository.name);
    await expect(repositoryPage.codeTab).toBeVisible();
  });

  test('opens a public profile and its repositories', async ({ page, githubData }) => {
    const profilePage = new GitHubProfilePage(page);

    await profilePage.open(githubData.publicProfile.username);

    await expect(profilePage.profileHeading).toContainText(githubData.publicProfile.username);
    await profilePage.openRepositories();
    await expect(page).toHaveURL(new RegExp(`/${githubData.publicProfile.username}\\?tab=repositories$`));
  });

  test('returns no repository result for an unsuccessful search', async ({ page, githubData }) => {
    const searchPage = new GitHubSearchPage(page);

    await searchPage.open();
    await searchPage.search(githubData.notFoundRepository.name);

    await expect(page).toHaveURL(/github\.com\/search/);
    await expect(page.getByTestId('search-sub-header').getByRole('heading', { name: /0 results/i })).toBeVisible();
  });
});
