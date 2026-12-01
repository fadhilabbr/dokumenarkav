const fs = require('fs');

const files = [
  { name: 'PasarLokal', path: 'plans/plan_community_impact_pasarlokal_iter1.md' },
  { name: 'PanduGula', path: 'plans/plan_health_wellbeing_pandugula_iter1.md' },
  { name: 'TerampilVokasi', path: 'plans/plan_learning_growth_terampilvokasi_iter1.md' },
  { name: 'SuaraWarga', path: 'plans/plan_inclusive_access_suarawarga_iter1.md' }
];

console.log('=== DATA PRIVACY & UU PDP NO. 27/2022 VERIFICATION ===');
files.forEach(f => {
  const content = fs.readFileSync(f.path, 'utf8');
  const lines = content.split('\n');
  console.log(`\n--- ${f.name} (Section 5) ---`);
  let inSec5 = false;
  lines.forEach((l, idx) => {
    if (/^##\s+5\.\s+/i.test(l)) {
      inSec5 = true;
    } else if (/^##\s+6\.\s+/i.test(l)) {
      inSec5 = false;
    }
    if (inSec5 && (/UU\s*PDP|27\/2022|privasi|consent|retensi|scrubber|masking|enkripsi|cross-border/i.test(l))) {
      console.log(`  [L${idx+1}] ${l.trim()}`);
    }
  });
});
