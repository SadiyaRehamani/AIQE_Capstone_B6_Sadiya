#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const logPath = path.join(root, 'ai-usage', 'usage.jsonl');
const reportPath = path.join(root, 'ai-usage', 'report.md');

if (!fs.existsSync(logPath)) {
  fs.writeFileSync(reportPath, '# AI Usage Report\n\nNo AI usage entries recorded yet.\n', 'utf8');
  console.log(`Created ${reportPath}`);
  process.exit(0);
}

const entries = fs.readFileSync(logPath, 'utf8')
  .split('\n')
  .filter(Boolean)
  .map((line) => JSON.parse(line));

const lines = ['# AI Usage Report', '', `Generated: ${new Date().toISOString()}`, '', `Total recorded interactions: ${entries.length}`, ''];

entries.forEach((entry, index) => {
  lines.push(`## ${index + 1}. ${entry.task}`, '');
  lines.push(`- **ID:** ${entry.id}`);
  lines.push(`- **Timestamp:** ${entry.timestamp}`);
  lines.push(`- **Category:** ${entry.category || 'general-assistance'}`);
  lines.push(`- **Tool:** ${entry.tool}`);
  lines.push(`- **Model:** ${entry.model}`);
  lines.push(`- **Prompt:** ${entry.prompt}`);
  lines.push(`- **Result:** ${entry.result}`);
  lines.push(`- **Files:** ${entry.files.length ? entry.files.join(', ') : 'None recorded'}`);
  lines.push(`- **Human review:** ${entry.humanReview}`);
  lines.push(`- **Verification:** ${entry.verification || 'Pending'}`);
  lines.push(`- **Evidence:** ${entry.evidence || 'None recorded'}`);
  lines.push('');
});

fs.writeFileSync(reportPath, `${lines.join('\n')}\n`, 'utf8');
console.log(`Created ${reportPath}`);
