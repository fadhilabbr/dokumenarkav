const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

function extractTables(content) {
  const lines = content.split('\n');
  const tables = [];
  let currentTable = null;

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      if (!currentTable) {
        currentTable = { startLine: idx + 1, rows: [] };
      }
      currentTable.rows.push({ lineNum: idx + 1, text: trimmed });
    } else {
      if (currentTable) {
        if (currentTable.rows.length >= 2) {
          tables.push(currentTable);
        }
        currentTable = null;
      }
    }
  });
  if (currentTable && currentTable.rows.length >= 2) {
    tables.push(currentTable);
  }
  return tables;
}

console.log('=== TABLE INVENTORY ACROSS 10 PLAN FILES ===');
files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const tables = extractTables(content);
  console.log(`\nFile: ${file} (Total Tables: ${tables.length})`);
  tables.forEach((t, i) => {
    const header = t.rows[0].text;
    console.log(`  Table ${i + 1} (Line ${t.startLine}, Rows: ${t.rows.length}): ${header.slice(0, 100)}...`);
  });
});
