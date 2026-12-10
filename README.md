# AIQE Capstone — Playwright on GitHub

A Playwright and TypeScript quality engineering capstone that automates public and authenticated GitHub workflows through UI, API, and combined UI/API testing. The project also demonstrates maintainable framework design, CI automation, test evidence, Allure reporting, and responsible-AI governance.

## Implemented features

### UI automation

- Playwright Page Object Model for GitHub search, repository, and profile pages.
- `BasePage` for shared navigation, title assertions, and screenshot capture.
- Public repository search with a stable result-link assertion.
- Public repository details verification, including repository heading and Code tab.
- Public profile navigation and repositories-tab verification.
- Zero-result handling for a nonexistent repository.
- Custom Playwright fixtures for API services and centralized test data.

### API automation

- GitHub REST API service using Playwright `APIRequestContext`.
- Reusable GET, POST, and DELETE operations.
- GitHub API media-type and API-version headers.
- Optional bearer authentication for protected requests.
- Repository detail retrieval and public repository-list retrieval.
- Missing-repository and authenticated-user scenarios.
- Reusable status, JSON property, and JSON message assertions.
- Typed HTTP status codes through `HttpStatus`.
- URL-encoding for owner and repository path parameters.

### Combined UI + API E2E automation

- Creates a uniquely named public repository through the GitHub API.
- Verifies the repository name and Code tab through Chromium.
- Captures a full-page E2E screenshot.
- Deletes the repository through the API.
- Confirms deletion with a follow-up API request that expects HTTP 404.
- Uses `try/finally` cleanup for repositories left behind after an unsuccessful run.
- Runs only when `GITHUB_TOKEN` and `GITHUB_USERNAME` are configured.

### Framework and test-data management

- TypeScript environment and URL configuration with `.env` support.
- Default public GitHub UI and API URLs.
- Centralized JSON test data in `test-data/github.json`.
- `DataUtil` for JSON loading and `ScreenshotUtil` for evidence capture.
- Shared API assertion utility for consistent validation.
- Custom Playwright fixtures for the API service and test data.
- Behavior and requirement annotations for API test scenarios.

### Playwright configuration

- Desktop Chromium test project.
- Fully parallel local execution.
- CI-only retries and a single CI worker.
- `forbidOnly` enabled in CI.
- HTML, list, and Allure Playwright reporters.
- Trace, screenshot, and video retention for failed tests.
- Configurable GitHub UI and API base URLs.
- Optional local environment overrides from `.env`.

### Reporting and evidence

- Playwright HTML reports and list output.
- Allure Playwright result collection in `allure-results/`.
- Generated Allure report in `allure-report/`.
- Failure traces, screenshots, and videos under Playwright test results.
- Dedicated E2E screenshot capture.
- Requirements and test-case traceability in `REQUIREMENTS_AND_TEST_CASES.md`.
- Append-only AI interaction evidence and a generated AI usage report.

### GitHub Actions CI/CD

- Push and pull-request triggers for `main` and `master`.
- Manual `workflow_dispatch` execution.
- Public UI and API job using Chromium and Ubuntu.
- Separate token-gated authenticated E2E job.
- Destructive E2E tests excluded from pull-request runs.
- Repository secrets for `GH_PAT` and `GH_USERNAME`.
- HTML reports and test results uploaded as artifacts for 30 days.
- Read-only workflow permissions.
- CI retries and a CI worker limit.
- npm dependency installation with `npm ci`.

### Security and responsible-AI controls

- GitHub personal access tokens are never committed.
- `.env` and generated reports/results are excluded from source control where applicable.
- Token-bearing API headers are applied only by authenticated service calls.
- AI-generated code and selectors are reviewed and validated by a human.
- AI evidence excludes secrets, credentials, personal data, and confidential prompts.
- Cleanup is tested and implemented for destructive repository operations.
- AI usage is traceable to task, category, files, review, verification, and evidence.

## Technology stack

- Playwright Test
- TypeScript
- Node.js and npm
- GitHub REST API
- GitHub Actions
- Allure Playwright and Allure CLI
- dotenv
- JSON test data
- Git and GitHub

## Repository structure

```text
.github/workflows/       GitHub Actions CI workflow
ai-usage/                AI usage evidence, report, and governance
scripts/                 AI usage log/report utilities
src/api/                 GitHub API service layer
src/config/              Environment configuration
src/enums/               HTTP status constants
src/fixtures/            Custom Playwright fixtures
src/pages/               Page Object Model classes
src/utils/               Data, API assertion, and screenshot utilities
test-data/               Centralized JSON test data
tests/ui/                Public GitHub UI tests
tests/api/               Public and authenticated API tests
tests/e2e/               Combined GitHub UI/API lifecycle test
playwright.config.ts     Test configuration and reporters
.env.example             Environment variable template
REQUIREMENTS_AND_TEST_CASES.md
                         Requirements, test cases, and evidence mapping
CAPSTONE_PLAN.md         Implementation and presentation checklist
```

## Framework architecture

- **Page Object Model:** UI locators and actions are encapsulated in `src/pages/`.
- **BasePage:** Provides shared navigation and evidence helpers.
- **API service:** `GithubApiService` owns GitHub endpoints and request authentication.
- **Fixtures:** `githubFixtures.ts` provides the API service and JSON test data to tests.
- **Assertions:** `ApiAssertionUtil` centralizes status and response-body validation.
- **Configuration:** `env.ts` loads local environment variables and public defaults.
- **Test data:** `github.json` contains repository, profile, negative-search, and E2E data.
- **Utilities:** JSON loading, screenshot capture, and API assertion behavior are reusable.

## Test coverage

| ID | Suite | Implemented scenario | Expected result |
|---|---|---|---|
| UI-1 | UI | Search for a public repository | Search URL opens and repository link is visible |
| UI-2 | UI | Open repository details | Repository heading and Code tab are visible |
| UI-3 | UI | Open public profile and repositories | Profile and repositories view are displayed |
| UI-4 | UI | Unsuccessful repository search | GitHub reports zero results |
| API-1 | API | Retrieve public repository details | HTTP 200 with matching repository and owner |
| API-2 | API | List public repositories | HTTP 200 with a non-empty repository array |
| API-3 | API | Retrieve a missing repository | HTTP 404 with `Not Found` message |
| API-4 | API | Retrieve authenticated user | HTTP 200 with a login when a valid token is configured |
| E2E-1 | Combined | Create, verify, delete, and verify cleanup | Repository lifecycle completes or cleanup removes it |
| GOV-1 | Governance | Protect credentials and AI evidence | Tokens remain outside source, logs, and reports |

See `REQUIREMENTS_AND_TEST_CASES.md` for detailed steps and requirement traceability.

## Prerequisites

- Node.js LTS
- npm
- Git
- Chromium
- Optional GitHub fine-grained personal access token for authenticated tests

## Setup

```sh
npm ci
npx playwright install chromium
cp .env.example .env
```

Example environment configuration:

```dotenv
GITHUB_UI_BASE_URL=https://github.com
GITHUB_API_BASE_URL=https://api.github.com
GITHUB_USERNAME=your-github-username
TEST_REPOSITORY=your-test-repository
GITHUB_TOKEN=your-fine-grained-token
```

Public UI and public API tests do not require credentials. Authenticated API and destructive E2E tests are skipped when `GITHUB_TOKEN` is absent.

Never commit `.env`, PAT values, or tokens to GitHub or AI evidence files.

## Run tests

Run the complete suite:

```sh
npm test
```

Run the Chromium suite:

```sh
npm run test:chromium
```

Run focused suites:

```sh
npm run test:ui
npm run test:api
npm run test:e2e
```

Open the Playwright HTML report:

```sh
npm run test:report
```

Generate and open Allure reports:

```sh
npm run allure:generate
npm run allure:open
```

Start a local Allure server:

```sh
npm run allure:serve
```

## CI configuration

Configure these GitHub Actions repository secrets before authenticated CI runs:

- `GH_PAT`: fine-grained GitHub token with only the required repository permissions.
- `GH_USERNAME`: GitHub account used to create and verify the E2E repository.

CI behavior:

- Public UI and API tests run on pushes and pull requests.
- Authenticated E2E runs on pushes and manual workflow dispatches, not pull requests.
- Playwright and Allure evidence is retained in workflow artifacts.
- The public API authenticated-user test is token-gated.

## AI usage evidence

AI-assisted development is documented in `ai-usage/`.

- `usage.jsonl` stores append-only machine-readable records.
- `report.md` provides the human-readable evidence report.
- `log-ai-usage.js` adds timestamped interactions.
- `report-ai-usage.js` regenerates the Markdown report.

Record a meaningful interaction:

```sh
npm run ai:log -- \
  --task "Implement login test" \
  --category "test-generation" \
  --tool "GitHub Copilot" \
  --model "Model name" \
  --prompt "Summarize the request or prompt" \
  --result "Describe the generated or changed outcome" \
  --files "tests/login.spec.ts" \
  --review "Reviewed and validated by human author" \
  --verification "Playwright test run passed" \
  --evidence "Test run or pull request reference"
```

Refresh the report:

```sh
npm run ai:report
```

Commit AI evidence only after verifying that it contains no secrets or sensitive context.

## Known limitations

- GitHub UI selectors and page structure can change and require maintenance.
- Live public-GitHub tests depend on network availability and GitHub rate limits.
- The Playwright project is currently configured for Desktop Chromium only.
- Authenticated tests require an appropriately scoped fine-grained PAT.
- Repository creation tests are destructive and should not be run against a production account.
- The local Allure report setup requires the Allure CLI or npm package command-line support.
- GitHub API behavior and repository visibility can vary with account permissions and API limits.

## Responsible-AI checklist

- [x] No access tokens or secrets were shared with AI.
- [x] AI-generated code was reviewed by a human.
- [x] Selectors and assertions were validated through Playwright runs.
- [x] Failure cleanup was considered for the E2E lifecycle.
- [x] Sensitive data was excluded from prompts and evidence logs.
- [x] CI workflow and repository-secret behavior were reviewed.
- [x] AI evidence, test results, and final decisions remain under human review.

## Repository

GitHub: https://github.com/SadiyaRehamani/AIQE_Capstone_B6_Sadiya

