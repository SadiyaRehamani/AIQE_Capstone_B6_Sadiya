# Requirements and Test-Case Review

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

## Traceability and review

- Public UI and API tests run locally in Chromium.
- The authenticated E2E test is token-gated and cleans up with `try/finally`.
- GitHub Actions separates public tests from destructive authenticated testing.
- Human review is required for selectors, assertions, workflow secrets, cleanup, and AI evidence.
