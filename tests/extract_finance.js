const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

console.log('=== FINANCIAL & UNIT ECONOMICS EXTRACTION ===\n');

files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    const l = line.toLowerCase();
    if ((l.includes('cogs') || l.includes('gross margin') || l.includes('unit economics') || l.includes('struktur biaya') || l.includes('biaya operasional') || l.includes('proyeksi') || l.includes('laba rugi') || l.includes('break-even')) && (line.startsWith('#') || line.startsWith('|'))) {
      console.log(`\n---------------------------------------------------------`);
      console.log(`[${file}:${idx + 1}] ${line.trim()}`);
      // Print up to 35 subsequent lines of tables or text
      for (let j = idx + 1; j < Math.min(lines.length, idx + 40); j++) {
        if (lines[j].trim().startsWith('|') || lines[j].trim().startsWith('+') || lines[j].trim().startsWith('-') || lines[j].trim().startsWith('$') || lines[j].includes('Rp') || lines[j].includes('%')) {
          console.log(`  [${j + 1}] ${lines[j]}`);
        } else if (lines[j].startsWith('##')) {
          break;
        }
      }
    }
  });
});
