# AI Usage Evidence

This repository maintains auditable evidence of AI-assisted work for the **AIQE Playwright Capstone**. The purpose is to show how AI supported development while preserving human responsibility and verification.

## Evidence files

- `usage.jsonl`: append-only, machine-readable interaction records
- `report.md`: human-readable summary generated from the JSONL log
- `../scripts/log-ai-usage.js`: creates a timestamped evidence entry
- `../scripts/report-ai-usage.js`: regenerates the Markdown report

The JSONL log is the source of truth. The Markdown report is a presentation artifact and should be regenerated after evidence changes.

## Record an interaction

```sh
npm run ai:log -- \
  --task "Implement or debug a Playwright capability" \
  --category "test-generation" \
  --tool "GitHub Copilot" \
  --model "Model name or version" \
  --prompt "Concise summary of the request" \
  --result "What the AI produced or changed" \
  --files "tests/example.spec.ts,playwright.config.ts" \
  --review "Reviewed for correctness and repository conventions" \
  --verification "Passed Playwright test run" \
  --evidence "Link or reference to commit, test report, or CI run"
```

## Suggested categories

- `project-initialization`
- `test-generation`
- `test-debugging`
- `test-maintenance`
- `configuration`
- `documentation`
- `ci-cd`
- `code-review`
- `debugging`
- `architecture-analysis`

## Entry fields

| Field | Purpose |
|---|---|
| `id` | Unique timestamp-based identifier |
| `timestamp` | UTC creation time |
| `task` | Specific work performed |
| `category` | AIQE activity category |
| `tool` | AI product or interface used |
| `model` | Model name or version, when known |
| `prompt` | Concise original request or safe summary |
| `result` | Outcome and modifications |
| `files` | Repository files affected |
| `humanReview` | Human review and acceptance status |
| `verification` | Tests, inspection, or other validation performed |
| `evidence` | Commit, CI run, report, artifact, or terminal evidence |

## Generate the report

```sh
npm run ai:report
```

## Evidence handling rules

- Record all significant AI-assisted decisions and modifications.
- A human must inspect every AI-generated output before it is accepted.
- Playwright tests and CI results should validate test changes where applicable.
- Do not include passwords, tokens, cookies, personal data, confidential prompts, or production secrets.
- Use safe summaries of prompts when full prompts contain sensitive context.
- Preserve evidence in Git so timestamps and changes are reviewable in GitHub history.
- Every entry may reference a commit SHA or CI artifact for stronger traceability.
- The project author remains responsible for correctness, security, licensing, and maintainability.

## Playwright evidence

For test-related work, useful supporting evidence includes:

- Git commit or pull request diff
- Passed or failed Playwright test output
- HTML report or JUnit result
- Screenshots or traces
- GitHub Actions workflow artifact
- Manual browser verification notes

Generated Playwright reports are ignored by Git according to `.gitignore` and can be uploaded as CI artifacts. Commit only evidence that is appropriate and non-sensitive.
