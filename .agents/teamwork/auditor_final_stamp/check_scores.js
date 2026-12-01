const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

const patterns = [
  /skor\s*[:=]?\s*\d+/i,
  /nilai\s*[:=]?\s*\d+/i,
  /juara/i,
  /peringkat/i,
  /rating/i,
  /\d+\s*\/\s*100/i
];

files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    patterns.forEach(regex => {
      if (regex.test(line)) {
        console.log(`[${file}:${idx + 1}] Matched ${regex}: ${line.trim()}`);
      }
    });
  });
});
