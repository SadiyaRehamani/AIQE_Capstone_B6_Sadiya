#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const [, , ...args] = process.argv;

function getOption(name) {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? undefined : args[index + 1];
}

const required = ['task', 'tool', 'model', 'prompt', 'result'];
const missing = required.filter((name) => !getOption(name));

if (missing.length) {
  console.error(`Missing required options: ${missing.map((name) => `--${name}`).join(', ')}`);
  console.error("Example: node scripts/log-ai-usage.js --task \"Create test\" --category \"test-generation\" --tool \"GitHub Copilot\" --model \"MAI Code 2 Flash\" --prompt \"Create a login test\" --result \"Generated test and config\" --files tests/login.spec.ts");
  process.exit(1);
}

const repositoryRoot = path.resolve(__dirname, '..');
const aiUsageDir = path.join(repositoryRoot, 'ai-usage');
const logPath = path.join(aiUsageDir, 'usage.jsonl');
const files = (getOption('files') || '').split(',').map((file) => file.trim()).filter(Boolean);

const timestamp = new Date().toISOString();
const id = `ai-${timestamp.replace(/[:.]/g, '-')}`;

const entry = {
  id,
  timestamp,
  task: getOption('task'),
  category: getOption('category') || 'general-assistance',
  tool: getOption('tool'),
  model: getOption('model'),
  prompt: getOption('prompt'),
  result: getOption('result'),
  files,
  humanReview: getOption('review') || 'Pending',
  verification: getOption('verification') || 'Pending',
  evidence: getOption('evidence') || null,
};

fs.mkdirSync(aiUsageDir, { recursive: true });
fs.appendFileSync(logPath, `${JSON.stringify(entry)}\n`, 'utf8');

console.log(`Recorded AI usage evidence: ${logPath}`);
console.log(`Entry ID: ${id}`);
