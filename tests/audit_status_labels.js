const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

console.log('=== AUDIT OF STATISTICAL FIGURES & STATUS LABELS ===\n');

const validTags = ['[TERVERIFIKASI]', '[ASUMSI]', '[TARGET]', '[HIPOTESIS]', '[BELUM DIUJI]', '[SIMULASI]', '[RENCANA VALIDASI]', '[TERVERIFIKASI KASUS]'];
const yearRegex = /\b(19\d\d|20\d\d)\b/;

files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');

  let statsCount = 0;
  let untaggedCount = 0;
  const untaggedExamples = [];

  lines.forEach((line, idx) => {
    const text = line.trim();
    // Skip headings, table borders, code blocks, empty lines
    if (text.startsWith('#') || text.startsWith('+') || text.startsWith('```') || text.length === 0) return;
    
    // Look for statistics patterns: e.g. "XX%", "XX juta", "XX miliar", "XX triliun"
    const hasStat = /(\d+(?:[.,]\d+)?\s*(%|persen|juta|miliar|triliun|ribu))/i.test(text);
    
    if (hasStat) {
      statsCount++;
      const hasTag = validTags.some(t => text.toUpperCase().includes(t));
      const hasYear = yearRegex.test(text);

      if (!hasTag && !hasYear) {
        untaggedCount++;
        if (untaggedExamples.length < 5) {
          untaggedExamples.push({ lineNum: idx + 1, text: text.slice(0, 120) });
        }
      }
    }
  });

  console.log(`File: ${file}`);
  console.log(`  Total Stat Lines: ${statsCount}, Untagged/Uncited: ${untaggedCount}`);
  if (untaggedExamples.length > 0) {
    console.log(`  Sample Untagged Lines:`);
    untaggedExamples.forEach(ex => console.log(`    Line ${ex.lineNum}: ${ex.text}`));
  }
});
