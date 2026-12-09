import { APIResponse, expect } from '@playwright/test';
import { HttpStatus } from '../enums/HttpStatus';

export class ApiAssertionUtil {
  static async assertRepositoryDetailResponse(
    response: APIResponse,
    repository: { owner: string; name: string },
  ): Promise<Record<string, any>> {
    const body = await this.expectJsonProperty(
      response,
      HttpStatus.OK,
      'full_name',
      `${repository.owner}/${repository.name}`,
    );
    expect(body.owner.login).toBe(repository.owner);
    return body;
  }

  static async expectJsonProperty(
    response: APIResponse,
    status: HttpStatus,
    property: string,
    expected: unknown,
  ): Promise<Record<string, any>> {
    expect(response.status()).toBe(status);
    const body = await response.json() as Record<string, any>;
    expect(body[property]).toBe(expected);
    return body;
  }

  static async expectJsonMessage(
    response: APIResponse,
    status: HttpStatus,
    message: string,
  ): Promise<Record<string, any>> {
    expect(response.status()).toBe(status);
    const body = await response.json() as Record<string, any>;
    expect(body.message).toBe(message);
    return body;
  }
}
