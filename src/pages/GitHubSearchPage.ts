import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class GitHubSearchPage extends BasePage {
  readonly searchInput: Locator;
  readonly repositoryResults: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.getByRole('textbox', { name: 'Search GitHub', exact: true });
    this.repositoryResults = page.locator('[data-testid="results-list"] a[href*="/"]');
  }

  async open(): Promise<void> {
    await this.navigate('/search');
  }

  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  async openRepository(owner: string, name: string): Promise<void> {
    await this.page.getByRole('link', { name: `${owner}/${name}`, exact: true }).click();
  }
}
