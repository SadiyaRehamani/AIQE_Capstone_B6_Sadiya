# AIQE GitHub UI + API Capstone Plan

Use this document as the daily implementation and interview-preparation checklist.

## Current status

- [x] Initialize Playwright project
- [x] Add GitHub repository and initial commit
- [x] Configure Chromium-only execution
- [x] Create framework directories
- [x] Add environment template and test data
- [x] Add Playwright artifact configuration
- [x] Replace sample Playwright tests
- [x] Implement UI automation
- [x] Implement API automation
- [x] Implement combined UI/API scenario
- [x] Complete CI workflow
- [ ] Final documentation and viva preparation

## Verified CI results

- Public UI tests: 4 passed
- Public API tests: 4 passed
- Authenticated combined E2E test: 1 passed
- GitHub Actions workflow: success
- Playwright reports and test artifacts: uploaded

## Daily workflow

At the beginning of each session:

1. Review this plan and select one unchecked task.
2. Pull the latest repository changes.
3. Read the relevant requirements and identify acceptance criteria.
4. Generate or modify a small implementation increment.
5. Review the generated code for correctness and secrets.
6. Run focused tests, then Chromium tests.
7. Record AI usage evidence.
8. Commit and push meaningful completed increments.

Before finishing each session:

1. Run `npm run ai:report`.
2. Review `git status` and `git diff`.
3. Run `git diff --check`.
4. Run relevant Playwright tests.
5. Commit and push the work.

## Step 1 — Project foundation

Status: Complete

- [x] Create UI, API, and E2E test directories.
- [x] Create framework directories for configuration, pages, API services, and utilities.
- [x] Create JSON test-data directory.
- [x] Configure Chromium-only execution.
- [x] Add environment-variable support.
- [x] Add screenshots and traces for failures.
- [x] Add `.env.example` and ignore `.env`.
- [x] Add npm scripts for focused suites.
- [x] Replace sample tests during Step 2.

## Step 2 — Replace sample tests and add public UI coverage

- [x] Remove Playwright documentation sample tests.
- [x] Create `BasePage` with reusable navigation and screenshot helpers.
- [x] Create `GitHubSearchPage`.
- [x] Create `GitHubRepositoryPage`.
- [x] Create `GitHubProfilePage`.
- [x] Add public repository search test.
- [x] Add repository-details test.
- [x] Add public profile test.
- [x] Add unsuccessful repository-search test.
- [x] Keep assertions meaningful and stable.
- [x] Run only the UI suite in Chromium.

Suggested command:

```sh
npm run test:ui
```

Evidence to retain:

- Passed test result
- Screenshots or trace for failures
- Code diff
- AI interaction log

## Step 3 — Implement API automation

- [x] Create `EnvConfig` helpers for API configuration.
- [x] Create `GithubApiService`.
- [x] Add reusable GET, POST, and DELETE request methods.
- [x] Add status-code and response-body assertions.
- [x] Add public repository details test.
- [x] Add public repository list test.
- [x] Add failed repository request test.
- [x] Add authenticated-user test only after secure token setup.
- [x] Never log or commit an access token.

Suggested command:

```sh
npm run test:api
```

## Step 4 — Implement combined UI + API scenario

- [x] Define a unique repository name from test data or timestamp.
- [x] Create a repository using the API.
- [x] Open and verify the repository in Chromium.
- [x] Delete the repository using the API.
- [x] Verify cleanup.
- [x] Add failure cleanup using Playwright hooks or try/finally.
- [x] Keep this test separate because it modifies remote resources.

Suggested command:

```sh
npm run test:e2e
```

## Step 5 — Add framework utilities and data management

- [x] Add `DataUtil` for JSON test data.
- [x] Add `ScreenshotUtil` for named evidence capture.
- [x] Add reusable API assertion methods.
- [x] Add a framework README for components and conventions.
- [x] Add test annotations for behavior and requirements.

## Step 6 — Strengthen GitHub Actions CI

- [x] Install npm dependencies with `npm ci`.
- [x] Install Chromium and required operating-system dependencies.
- [x] Run public UI tests in CI.
- [x] Run public API tests in CI.
- [x] Add repository secrets only for authenticated tests.
- [x] Upload HTML report on success or failure.
- [x] Upload screenshots and traces.
- [x] Add the correct workflow permissions.
- [x] Consider separating destructive E2E tests from pull-request CI.

## Step 7 — Documentation and evidence

- [x] Complete the README setup and execution instructions.
- [ ] Document framework architecture and page/service responsibilities.
- [x] Maintain requirement-review and test-case documents.
- [x] Maintain AI usage JSONL evidence.
- [x] Generate the human-readable AI usage report.
- [x] Add a responsible-AI checklist.
- [x] Add security guidance for `.env` and GitHub tokens.
- [ ] Document known limitations and future improvements.

## Step 8 — Presentation and viva readiness

- [ ] Prepare a short architecture diagram.
- [ ] Demonstrate local UI test execution.
- [ ] Demonstrate API test execution.
- [ ] Demonstrate one combined scenario.
- [ ] Explain POM and BasePage decisions.
- [ ] Explain API service-layer decisions.
- [ ] Explain configuration and test-data choices.
- [ ] Explain CI and artifact publishing.
- [ ] Explain each AI-assisted role: reviewer, designer, generator, advisor, debugger.
- [ ] Explain human review and responsible-AI controls.
- [ ] Prepare a concise viva story:
  1. Requirement analysis
  2. Framework design
  3. UI implementation
  4. API implementation
  5. Combined scenario
  6. AI governance
  7. CI automation
  8. Validation and outcomes

## Responsible-AI checklist for every change

- [x] No access tokens or secrets were shared with AI.
- [x] AI-generated code was reviewed by a human.
- [x] Selectors and assertions were validated.
- [x] Tests were executed locally.
- [x] Failure cleanup was considered.
- [x] Sensitive data was excluded from prompts and logs.
- [x] The change and verification evidence were recorded.
- [x] The author remains responsible for correctness and security.

## Common commands

```sh
npm ci
npx playwright install chromium
npm run test:chromium
npm run test:ui
npm run test:api
npm run test:e2e
npm run test:report
npm run ai:log -- --task "Task name" --category "category" --tool "GitHub Copilot" --model "Model name" --prompt "Prompt summary" --result "Outcome" --files "affected/files" --review "Human review" --verification "Test or review verification" --evidence "Commit or report reference"
npm run ai:report
git status
git diff
git diff --check
git add -A
git commit -m "descriptive commit message"
git push origin main
```
