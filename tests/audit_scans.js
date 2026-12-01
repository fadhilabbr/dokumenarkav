const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

console.log(`Found ${files.length} plan files to audit.`);

// 1. Scan for banned terms or illegal MDR claims
const bannedPatterns = [
  { name: 'Self-awarded score (e.g., 96/100, 95/100)', regex: /\b(9\d|100)\s*\/\s*100\b/gi },
  { name: 'Rekomendasi juara #1 / Peringkat 1', regex: /rekomendasi\s+juara|peringkat\s+1\b|juara\s+umum\b/gi },
  { name: 'Illegal MDR claim (e.g., MDR 0.3% revenue)', regex: /mdr\s*0[,\.]3%|bagi\s*hasil\s*mdr/gi },
  { name: 'Klaim absolut 100%', regex: /\b100%\s*(patuh|aman|akurat|bebas|lolos|berhasil)/gi },
  { name: 'Zero leakage / Zero halusinasi / Tanpa risiko', regex: /zero\s+leakage|zero\s+halusinasi|nol\s+halusinasi|tanpa\s+risiko|bebas\s+risiko/gi },
  { name: 'Solusi pertama di Indonesia / Belum pernah ada', regex: /solusi\s+pertama\s+di\s+indonesia|belum\s+pernah\s+ada|satu-satunya\s+di\s+indonesia/gi }
];

console.log('\n--- SCANNING FOR BANNED CLAIMS & ILLEGAL REVENUE ---');
files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');
  bannedPatterns.forEach(bp => {
    lines.forEach((line, idx) => {
      // Ignore if line is discussing anti-hallucination rules or checklist or audit context
      if (bp.regex.test(line)) {
        console.log(`[POTENTIAL MATCH] [${bp.name}] in ${file}:${idx + 1}`);
        console.log(`   Line: ${line.trim()}`);
      }
    });
  });
});
