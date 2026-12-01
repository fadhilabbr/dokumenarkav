const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

console.log('=== PARSING EVERY TABLE ROW SUM ACROSS ALL FILES ===\n');

files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');

  let inTable = false;
  let tableRows = [];

  function processTable(rows) {
    if (rows.length < 3) return;
    // Check if any row contains Total or Jumlah
    rows.forEach((r, idx) => {
      const lower = r.toLowerCase();
      if ((lower.includes('total') || lower.includes('jumlah') || lower.includes('subtotal') || lower.includes('akumulasi')) && !lower.includes('tam') && !lower.includes('sam')) {
        // console.log(`[${file}] Table line ${idx}: ${r}`);
      }
    });
  }

  lines.forEach((l, idx) => {
    const trimmed = l.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      inTable = true;
      tableRows.push(trimmed);
    } else {
      if (inTable) {
        processTable(tableRows);
        tableRows = [];
        inTable = false;
      }
    }
  });
  if (inTable) processTable(tableRows);
});
