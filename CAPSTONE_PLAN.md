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
- [ ] Complete CI workflow
- [ ] Final documentation and viva preparation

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
- [ ] Replace sample tests during Step 2.

## Step 2 — Replace sample tests and add public UI coverage

- [ ] Remove Playwright documentation sample tests.
- [ ] Create `BasePage` with reusable navigation and screenshot helpers.
- [ ] Create `GitHubSearchPage`.
- [ ] Create `GitHubRepositoryPage`.
- [ ] Create `GitHubProfilePage`.
- [ ] Add public repository search test.
- [ ] Add repository-details test.
- [ ] Add public profile test.
- [ ] Add unsuccessful repository-search test.
- [ ] Keep assertions meaningful and stable.
- [ ] Run only the UI suite in Chromium.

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

- [ ] Create `EnvConfig` helpers for API configuration.
- [ ] Create `GithubApiService`.
- [ ] Add reusable GET, POST, and DELETE request methods.
- [ ] Add status-code and response-body assertions.
- [ ] Add public repository details test.
- [ ] Add public repository list test.
- [ ] Add failed repository request test.
- [ ] Add authenticated-user test only after secure token setup.
- [ ] Never log or commit an access token.

Suggested command:

```sh
npm run test:api
```

## Step 4 — Implement combined UI + API scenario

- [ ] Define a unique repository name from test data or timestamp.
- [ ] Create a repository using the API.
- [ ] Open and verify the repository in Chromium.
- [ ] Delete the repository using the API.
- [ ] Verify cleanup.
- [ ] Add failure cleanup using Playwright hooks or try/finally.
- [ ] Keep this test separate because it modifies remote resources.

Suggested command:

```sh
npm run test:e2e
```

## Step 5 — Add framework utilities and data management

- [ ] Add `DataUtil` for JSON test data.
- [ ] Add `ScreenshotUtil` for named evidence capture.
- [ ] Add reusable API assertion methods.
- [ ] Add a framework README for components and conventions.
- [ ] Add test annotations for behavior and requirements.

## Step 6 — Strengthen GitHub Actions CI

- [ ] Install npm dependencies with `npm ci`.
- [ ] Install Chromium and required operating-system dependencies.
- [ ] Run public UI tests in CI.
- [ ] Run public API tests in CI.
- [ ] Add repository secrets only for authenticated tests.
- [ ] Upload HTML report on success or failure.
- [ ] Upload screenshots and traces.
- [ ] Add the correct workflow permissions.
- [ ] Consider separating destructive E2E tests from pull-request CI.

## Step 7 — Documentation and evidence

- [ ] Complete the README setup and execution instructions.
- [ ] Document framework architecture and page/service responsibilities.
- [ ] Maintain requirement-review and test-case documents.
- [ ] Maintain AI usage JSONL evidence.
- [ ] Generate the human-readable AI usage report.
- [ ] Add a responsible-AI checklist.
- [ ] Add security guidance for `.env` and GitHub tokens.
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

- [ ] No access tokens or secrets were shared with AI.
- [ ] AI-generated code was reviewed by a human.
- [ ] Selectors and assertions were validated.
- [ ] Tests were executed locally.
- [ ] Failure cleanup was considered.
- [ ] Sensitive data was excluded from prompts and logs.
- [ ] The change and verification evidence were recorded.
- [ ] The author remains responsible for correctness and security.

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
