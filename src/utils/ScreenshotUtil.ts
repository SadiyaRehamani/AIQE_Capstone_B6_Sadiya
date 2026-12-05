import { Page } from '@playwright/test';

export class ScreenshotUtil {
  static async capture(page: Page, name: string): Promise<void> {
    await page.screenshot({
      path: `test-results/${name}.png`,
      fullPage: true,
    });
  }
}
