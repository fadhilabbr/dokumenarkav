const fs = require('fs');
const path = require('path');

const dir = 'd:\\projects_vsssl\\ARKAVIDIA';
const files = [
  'plan_daily_living.md',
  'plan_health_wellbeing.md',
  'plan_inclusive_access.md',
  'plan_learning_growth.md',
  'plan_community_impact.md',
  'plan_overview.md',
  'plan.md'
];

console.log('=== DELIVERABLE COMPLETENESS & STRUCTURE AUDIT ===\n');

files.forEach(file => {
  const filePath = path.join(dir, file);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');
  const words = content.trim().split(/\s+/).length;
  const headings = lines.filter(l => l.startsWith('#'));

  console.log(`\n================== ${file} ==================`);
  console.log(`Lines: ${lines.length} | Words: ${words} | Size: ${content.length} bytes`);
  console.log(`Headings count: ${headings.length}`);
  console.log('Top-level sections:');
  headings.filter(h => h.startsWith('# ') || h.startsWith('## ')).forEach(h => {
    console.log(`  ${h}`);
  });
});
