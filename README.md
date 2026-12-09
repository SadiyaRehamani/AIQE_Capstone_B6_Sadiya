# AIQE Capstone — Playwright on GitHub

A capstone project created to apply **AI Quality Engineering (AIQE)** concepts using **Playwright** for web application testing. The repository demonstrates AI-assisted test creation and engineering while preserving transparent evidence of AI usage and human review.

## Project goals

- Learn and apply Playwright with TypeScript.
- Create maintainable end-to-end browser tests.
- Demonstrate AI-assisted test analysis, implementation, debugging, and documentation.
- Preserve traceable evidence of AI contributions and human validation.
- Run tests locally and in GitHub Actions.

## Technology stack

- Playwright Test
- TypeScript
- Node.js and npm
- GitHub Actions
- Git and GitHub

## Repository structure

```text
.github/workflows/   GitHub Actions CI workflow
ai-usage/            AI usage evidence, report, and usage policy
scripts/             Evidence logging and report generation utilities
src/config/          Environment configuration
src/pages/           UI page objects
src/api/             GitHub API service classes
src/utils/           Shared framework utilities
test-data/           JSON test data
tests/ui/            UI automation tests
tests/api/           API automation tests
tests/e2e/           Combined UI and API tests
playwright.config.ts Playwright configuration
.env.example         Environment variable template
package.json         Project commands and dependencies
```

## Prerequisites

- Node.js LTS
- npm
- Git
- Supported browser installation

## Setup

```sh
npm ci
npx playwright install chromium
cp .env.example .env
```

For public GitHub tests, the default environment values are sufficient. Add `GITHUB_TOKEN` to `.env` only when implementing authenticated API operations.

## Run tests

Run the complete Chromium test suite:

```sh
npm test
```

Run the focused suites:

```sh
npm run test:ui
npm run test:api
npm run test:e2e
npm run test:chromium
```

Open the generated HTML report:

```sh
npm run test:report
```

## Configuration

`playwright.config.ts` contains the test directory, browser projects, retries, workers, trace settings, and HTML reporting configuration.

Playwright currently tests Desktop Chromium, Firefox, and WebKit. Mobile and branded-browser projects can be enabled in the configuration as needed.

## Continuous integration

`.github/workflows/playwright.yml` runs the suite on pushes and pull requests targeting `main` or `master`. It installs dependencies and browsers, executes all tests, and uploads the HTML report as a workflow artifact.

## AI-assisted development

AI usage is documented in [`ai-usage/README.md`](ai-usage/README.md).

- `ai-usage/usage.jsonl` is the append-only machine-readable evidence log.
- `ai-usage/report.md` is the human-readable evidence report.
- `scripts/log-ai-usage.js` records a new AI-assisted interaction.
- `scripts/report-ai-usage.js` generates the report.

Record each meaningful interaction:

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
  --evidence "Test run or pull request reference"
```

Refresh the report after entries are added:

```sh
npm run ai:report
```

Commit both `usage.jsonl` and `report.md` so the evidence remains visible in GitHub history.

## Evidence and governance

- All AI-assisted output must be reviewed by a human.
- Test changes should be verified with Playwright before acceptance.
- AI logs must not contain credentials, API keys, personal data, or confidential application information.
- Use meaningful summaries instead of copying sensitive source or prompt content.
- Test results and CI artifacts support the human-review record.
- The project owner remains responsible for correctness, security, licensing, and final decisions.

## Contributing workflow

1. Create or update a Playwright test or utility.
2. Record the relevant AI-assisted activity.
3. Run tests locally.
4. Review the diff and AI evidence.
5. Generate the AI usage report.
6. Commit and push the changes.

## Implementation plan

Follow [`CAPSTONE_PLAN.md`](CAPSTONE_PLAN.md) for the complete step-by-step implementation, daily checklist, validation commands, and viva preparation plan.

Current phase: **Step 1 project foundation is complete**. Continue with public UI Page Object Model tests in Step 2.

## Repository

GitHub: https://github.com/SadiyaRehamani/AIQE_Capstone_B6_Sadiya

