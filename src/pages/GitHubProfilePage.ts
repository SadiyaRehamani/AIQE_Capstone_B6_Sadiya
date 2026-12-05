import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class GitHubProfilePage extends BasePage {
  readonly profileHeading: Locator;
  readonly repositoryTab: Locator;

  constructor(page: Page) {
    super(page);
    this.profileHeading = page.locator('h1.vcard-names');
    this.repositoryTab = page.getByRole('link', { name: /Repositories/ });
  }

  async open(username: string): Promise<void> {
    await this.navigate(`/${username}`);
  }

  async openRepositories(): Promise<void> {
    await this.repositoryTab.click();
  }
}
