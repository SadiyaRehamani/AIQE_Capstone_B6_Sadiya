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
tests/               Playwright end-to-end tests
playwright.config.ts Playwright configuration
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
npx playwright install
```

## Run tests

Run the complete test suite:

```sh
npm test
```

Run Chromium tests:

```sh
npm run test:chromium
```

Run the interactive Playwright UI:

```sh
npx playwright test --ui
```

Run a specific test file:

```sh
npx playwright test example
```

Debug tests:

```sh
npx playwright test --debug
```

Open the generated HTML report:

```sh
npx playwright show-report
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

## Repository

GitHub: https://github.com/SadiyaRehamani/AIQE_Capstone_B6_Sadiya
