# AI Usage Evidence

This repository maintains an auditable record of AI-assisted work for capstone evidence and documentation.

## Evidence location

- `usage.jsonl`: append-only interaction records
- `../scripts/log-ai-usage.js`: helper for creating records
- Playwright reports and test artifacts: supporting evidence

## Recording an interaction

Run:

```sh
node scripts/log-ai-usage.js \
  --task "Create or modify a test" \
  --tool "GitHub Copilot" \
  --model "MAI Code 2 Flash" \
  --prompt "The concise task or request provided to the AI" \
  --result "What the AI produced or changed" \
  --files "tests/example.spec.ts,playwright.config.ts" \
  --review "Reviewed and accepted with test run" \
  --evidence "test-results or pull request reference"
```

Each record contains:

- A unique ID and UTC timestamp
- Task and purpose
- AI tool and model
- Original or summarized prompt
- Outcome and affected files
- Human review status
- Supporting evidence reference

## Governance requirements

- A human must review every AI-generated change.
- Record significant AI-assisted decisions, code, tests, configuration, documentation, and debugging.
- Do not store secrets, credentials, personal data, or sensitive source snippets.
- Preserving records in version control is recommended so evidence is traceable.
- Project authors remain responsible for correctness, security, and licensing.
