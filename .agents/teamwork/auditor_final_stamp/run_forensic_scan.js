const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

console.log(`Found ${files.length} plan files to audit:`);
files.forEach(f => console.log(` - ${f}`));

const forbiddenPhrases = [
  'zero leakage',
  'zero bias',
  'zero-cost',
  'nol halusinasi',
  'tanpa risiko',
  'sempurna',
  'juara #1',
  'rekomendasi juara',
  'solusi pertama di indonesia',
  'belum pernah ada',
  'tidak ada kompetitor',
  '96/100',
  '95/100',
  '90/100',
  '98/100',
  '/100)'
];

let totalIssues = 0;

for (const file of files) {
  const filePath = path.join(plansDir, file);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  console.log(`\n=== Auditing: ${file} (${lines.length} lines) ===`);

  // Check forbidden phrases
  forbiddenPhrases.forEach(phrase => {
    lines.forEach((line, idx) => {
      // If line is citing a rule or negative pattern (e.g., "Menolak seluruh bentuk hiperbola ("sempurna", ...)")
      // or "Klaim Awal ... (DIHAPUS!)", let's check context.
      if (line.toLowerCase().includes(phrase)) {
        console.log(`  [FLAG: forbidden phrase "${phrase}"] Line ${idx + 1}: ${line.trim()}`);
        totalIssues++;
      }
    });
  });

  // Check "100%" instances
  lines.forEach((line, idx) => {
    if (line.includes('100%')) {
      // Check if it's math formula like "x 100%" or "\times 100\%" or legitimate percentage
      const isMath = /\\times\s*100%|x\s*100%|\*\s*100%|\/\s*100%|100%\s*=\$|Bobot\s*100%|Total:\s*100%|100%\s*\(Bobot|Total\s*Bobot\s*100%/i.test(line);
      const isNegative = /menolak|larangan|bukan|tidak|dilarang|seolah/i.test(line);
      if (!isMath && !isNegative) {
        console.log(`  [FLAG: 100% claim] Line ${idx + 1}: ${line.trim()}`);
        totalIssues++;
      }
    }
  });

  // Check self-awarded score patterns like "skor: XX" or "skor 9" or "nilai: 9"
  lines.forEach((line, idx) => {
    const scoreMatch = line.match(/\b(skor|nilai)\s*(\d{2,3})\s*\/\s*100/i);
    if (scoreMatch) {
      console.log(`  [FLAG: self-score] Line ${idx + 1}: ${line.trim()}`);
      totalIssues++;
    }
  });
}

console.log(`\nTotal flag count: ${totalIssues}`);
