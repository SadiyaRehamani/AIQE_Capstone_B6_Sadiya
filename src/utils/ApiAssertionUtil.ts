import { APIResponse, expect } from '@playwright/test';

export class ApiAssertionUtil {
  static async assertRepositoryDetailResponse(
    response: APIResponse,
    repository: { owner: string; name: string },
  ): Promise<Record<string, any>> {
    const body = await this.expectJsonProperty(
      response,
      200,
      'full_name',
      `${repository.owner}/${repository.name}`,
    );
    expect(body.owner.login).toBe(repository.owner);
    return body;
  }

  static async expectJsonProperty(
    response: APIResponse,
    status: number,
    property: string,
    expected: unknown,
  ): Promise<Record<string, any>> {
    expect(response.status()).toBe(status);
    const body = await response.json() as Record<string, any>;
    expect(body[property]).toBe(expected);
    return body;
  }

  static async expectJsonMessage(response: APIResponse, status: number, message: string): Promise<Record<string, any>> {
    expect(response.status()).toBe(status);
    const body = await response.json() as Record<string, any>;
    expect(body.message).toBe(message);
    return body;
  }
}
