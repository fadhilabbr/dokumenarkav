const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

console.log('=== LATENCY BUDGET AUDIT ===\n');

files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');

  // Find tables with Latensi or p50 or p95
  lines.forEach((line, idx) => {
    if (line.includes('p50') && line.includes('p95') && line.startsWith('|')) {
      console.log(`\nFound Latency Table header in ${file}:${idx + 1}`);
      // Print the whole table
      let i = idx;
      // find start
      while (i > 0 && lines[i - 1].trim().startsWith('|')) {
        i--;
      }
      let tableLines = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push({ lineNum: i + 1, text: lines[i].trim() });
        i++;
      }
      
      console.log(`Table span: lines ${tableLines[0].lineNum} - ${tableLines[tableLines.length - 1].lineNum}`);
      tableLines.forEach(tl => console.log(`  [${tl.lineNum}] ${tl.text}`));

      // Let's analyze numbers
      let p50Sum = 0;
      let p95Sum = 0;
      let reportedP50 = null;
      let reportedP95 = null;

      tableLines.forEach(tl => {
        const cols = tl.text.split('|').map(c => c.trim()).filter(c => c.length > 0);
        const lower = tl.text.toLowerCase();
        const isTotal = lower.includes('total') || lower.includes('akumulasi');
        
        // Find ms numbers in cols
        const msMatches = [...tl.text.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:ms|detik|s\b)/gi)];
        
        if (isTotal) {
          // reported total
          console.log(`  -> TOTAL ROW DETECTED: ${tl.text}`);
        }
      });
    }
  });
});
