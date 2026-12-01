const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';

// Let's check each file's latency tables
const filesToCheck = [
  'plan_community_impact_kaderasih_iter1.md',
  'plan_community_impact_wargasiaga_iter1.md',
  'plan_health_wellbeing_sobattenang_iter1.md',
  'plan_learning_growth_naluri_iter1.md',
  'plan_daily_living_medisasih_iter1.md',
  'plan_daily_living_sakusobat_iter1.md',
  'plan_inclusive_access_netrafin_iter1.md',
  'plan_inclusive_access_netrafin_master_iter1.md',
  'plan_inclusive_access_tulisapa_iter1.md'
];

filesToCheck.forEach(file => {
  console.log(`\n=======================================================`);
  console.log(`FILE: ${file}`);
  console.log(`=======================================================`);
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');

  lines.forEach((l, idx) => {
    if (/anggaran latensi|profil anggaran latensi|latensi target|latensi batas/i.test(l) && (l.startsWith('#') || l.startsWith('|'))) {
      console.log(`\nSection/Table at Line ${idx + 1}: ${l}`);
      // print next 25 lines
      for (let j = idx; j < Math.min(lines.length, idx + 25); j++) {
        if (lines[j].trim().startsWith('|') || lines[j].trim().startsWith('-') || lines[j].trim().startsWith('#') || lines[j].trim().startsWith('$')) {
          console.log(`  [${j + 1}] ${lines[j]}`);
        } else if (lines[j].trim() === '') {
          // empty line might end table
          if (j > idx + 2 && !lines[j+1]?.trim().startsWith('|')) break;
        }
      }
    }
  });
});
