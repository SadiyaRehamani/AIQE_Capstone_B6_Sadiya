import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function required(name: string, fallback?: string): string {
  const value = process.env[name] || fallback;

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

export const env = {
  githubUiBaseUrl: required('GITHUB_UI_BASE_URL'),
  githubApiBaseUrl: required('GITHUB_API_BASE_URL'),
  githubUsername: process.env.GITHUB_USERNAME,
  testRepository: process.env.TEST_REPOSITORY,
  githubToken: process.env.GITHUB_TOKEN,
};
