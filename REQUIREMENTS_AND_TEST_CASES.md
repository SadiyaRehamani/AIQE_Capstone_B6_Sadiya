# Requirements and Test-Case Review

## Implemented framework features

| Feature | Implementation | Evidence |
|---|---|---|
| Chromium UI automation | Playwright TypeScript tests | `tests/ui/`, `playwright.config.ts` |
| Public API automation | Playwright APIRequestContext and GitHub service layer | `tests/api/`, `src/services/GithubApiService.ts` |
| Page Object Model | Search, repository, and profile page classes | `src/pages/` |
| Base page | Shared navigation and page behavior | `src/pages/BasePage.ts` |
| API service layer | Reusable GET, POST, and DELETE methods | `src/services/GithubApiService.ts` |
| API assertion utilities | Reusable status, property, and message assertions | `src/utils/ApiAssertionUtil.ts` |
| Configuration management | Environment variables and `.env.example` | `src/config/env.ts`, `.env.example` |
| Test-data management | JSON repository and profile data | `test-data/github.json` |
| Utility classes | JSON and screenshot utilities | `src/utils/` |
| Combined UI/API testing | Create, verify, delete, and cleanup repository lifecycle | `tests/e2e/github-ui-api.spec.ts` |
| GitHub Actions CI | Separate public and authenticated E2E jobs | `.github/workflows/playwright.yml` |
| Artifact management | Playwright HTML reports and test-results uploads | GitHub Actions workflow artifacts |
| AI usage evidence | Append-only JSONL log and generated Markdown report | `ai-usage/` |
| Responsible-AI controls | Secret protection, human review, and AI evidence | `.env`, `ai-usage/README.md` |

## Detailed test cases

| ID | Type | Test case | Preconditions | Steps | Expected result | Status |
|---|---|---|---|---|---|---|
| UI-1 | UI | Search for a public repository | Internet access | Open GitHub; search for repository | Search URL opens and repository link is visible | Pass |
| UI-2 | UI | Open repository details | Public repository exists | Open repository URL | Repository breadcrumb and Code tab are visible | Pass |
| UI-3 | UI | Open public profile and repositories | Public profile exists | Open profile; open repositories tab | Profile and repositories view are displayed | Pass |
| UI-4 | UI | Unsuccessful repository search | Internet access | Search for nonexistent repository name | GitHub reports zero results | Pass |
| API-1 | API | Retrieve public repository details | Repository exists | GET repository endpoint | Status 200; full name and owner match | Pass |
| API-2 | API | List public repositories | Public user has repositories | GET user repositories endpoint | Status 200; response is non-empty array | Pass |
| API-3 | API | Handle missing repository | Repository name does not exist | GET repository endpoint | Status 404; message is Not Found | Pass |
| API-4 | API | Retrieve authenticated user | Valid fine-grained PAT is configured | GET `/user` with bearer token | Status 200; login is returned | Pass |
| E2E-1 | Combined | Create, verify, and delete repository | Valid PAT with repository administration write access | Create through API; open in Chromium; verify UI; delete through API; verify 404 | Repository lifecycle completes with cleanup | Pass |
| GOV-1 | Security | Protect credentials | Local and CI environments configured | Store PAT in `.env` or GitHub Actions secrets | Token is absent from source, logs, and AI evidence | Pass |

## Requirements traceability

| ID | Requirement | Test coverage | Expected result |
|---|---|---|---|
| UI-1 | Search for a public repository | `tests/ui/github-ui.spec.ts` | Search URL opens and repository link is visible |
| UI-2 | Open public repository details | `tests/ui/github-ui.spec.ts` | Repository heading and Code tab are visible |
| UI-3 | Open a public profile and repositories | `tests/ui/github-ui.spec.ts` | Profile heading and repositories tab URL are displayed |
| UI-4 | Handle unsuccessful repository search | `tests/ui/github-ui.spec.ts` | Search reports zero results |
| API-1 | Retrieve public repository details | `tests/api/github-api.spec.ts` | HTTP 200 and matching full name/owner |
| API-2 | List public repositories | `tests/api/github-api.spec.ts` | HTTP 200 and a non-empty repository array |
| API-3 | Handle missing repository | `tests/api/github-api.spec.ts` | HTTP 404 with `Not Found` message |
| API-4 | Retrieve authenticated user | `tests/api/github-api.spec.ts` | HTTP 200 only when a valid token is configured |
| E2E-1 | Create, verify, and delete repository | `tests/e2e/github-ui-api.spec.ts` | Repository is created, visible in Chromium, deleted, and returns 404 |
| GOV-1 | Protect credentials | `.env`, workflow secrets | Tokens remain outside source and AI logs |

## Execution evidence

- Local Chromium suite: 9 tests passed.
- GitHub Actions public UI suite: 4 tests passed.
- GitHub Actions public API suite: 4 tests passed.
- GitHub Actions authenticated combined E2E suite: 1 test passed.
- Playwright HTML reports and test artifacts: uploaded by GitHub Actions.

## AI-assisted evidence

- AI interactions are recorded in `ai-usage/usage.jsonl`.
- Human-readable evidence is generated in `ai-usage/report.md`.
- AI-generated code and test scenarios are reviewed and validated before use.
- Sensitive prompts and credentials are excluded from AI evidence.

## Traceability and review

- Public UI and API tests run locally in Chromium.
- The authenticated E2E test is token-gated and cleans up with `try/finally`.
- GitHub Actions separates public tests from destructive authenticated testing.
- Repository secrets are used for authenticated CI operations.
- Human review is required for selectors, assertions, workflow secrets, cleanup, and AI evidence.
*********************************************

UI Tests
	1	Search for a Public Repository
	◦	Open Git hub.
	◦	Enter repository name in search.
	◦	Verify search results contain the expected repository owner and name in URL
	2	Open Public Repository Details
	◦	Open the specified repository
	◦	Verify repository name.
	◦	Verify code tab exists
	3	Open a Public Profile and View Repositories
	◦	Navigate to a public repository of owner
	◦	Verify the URL
	1	Handle Unsuccessful Repository Search
	◦	Search for a non-existent repository.
	◦	Verify the URL lands in search page.
	◦	verify the result result 0

API Tests
	1	Retrieve Public Repository Details
	◦	GET /repos/{owner}/{repo}
	◦	Verify response status is 200 OK.
	◦	Validate repository details in the response body.
	2	List Public Repositories
	◦	GET /repositories or relevant endpoint.
	◦	Verify status code is 200 OK.
	◦	Verify the array is retrieved
	◦	verify the length of the body is greater than 0
	3	Handle Missing Repository
	◦	Request a repository that does not exist.
	◦	Verify status code is 404 Not Found.
	◦	Validate error message.
	4	Retrieve Authenticated User
	◦	GET /user
	◦	Verify status code is 200 OK.
	◦	Validate authenticated user details.
	◦	Verify unauthorized request returns 401 Unauthorized.

End-to-End (E2E) Test
Create, Verify, and Delete Repository
	1	Create a new repository using API Post function
           Verify the response and the name of the repository
           Mark the  created status as True

    2.    Verify repository is successfully created via UI chromium browser
            Verify the Repository name
             Validate the Repository
            Capture the screenshot

    3.  Delete the repository
         Verify the repository is deleted and verify the status
         Mark the created status - false