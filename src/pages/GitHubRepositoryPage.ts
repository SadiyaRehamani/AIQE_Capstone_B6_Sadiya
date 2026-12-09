import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class GitHubRepositoryPage extends BasePage {
  readonly repositoryHeading: Locator;
  readonly codeTab: Locator;

  constructor(page: Page) {
    super(page);
    this.repositoryHeading = page
      .getByRole('navigation', { name: 'Breadcrumbs' })
      .getByRole('link')
      .last();
    this.codeTab = page.getByRole('link', { name: /^Code$/ });
  }

  async open(owner: string, name: string): Promise<void> {
    await this.navigate(`/${owner}/${name}`);
  }

  async openCodeTab(): Promise<void> {
    await this.codeTab.click();
  }
}
