const fs = require('fs');

const files = [
  'plans/plan_daily_living_sakusobat_iter1.md',
  'plans/plan_health_wellbeing_sobattenang_iter1.md',
  'plans/plan_inclusive_access_tulisapa_iter1.md',
  'plans/plan_learning_growth_naluri_iter1.md',
  'plans/plan_community_impact_kaderasih_iter1.md',
  'plans/plan_daily_living_medisasih_iter1.md',
  'plans/plan_inclusive_access_netrafin_iter1.md',
  'plans/plan_inclusive_access_netrafin_master_iter1.md',
  'plans/plan_community_impact_wargasiaga_iter1.md'
];

files.forEach(f => {
  console.log('================================================================');
  console.log('FILE: ' + f);
  console.log('================================================================');
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  let print = false;
  let printedLines = 0;
  lines.forEach((l, i) => {
    if (/struktur biaya|unit economics|analisis biaya operasional|biaya pokok penjualan|tabel laba rugi|proyeksi keuangan/i.test(l) && (l.startsWith('#') || l.startsWith('|') || l.startsWith('+'))) {
      print = true;
      printedLines = 0;
      console.log(`\n--- Match at Line ${i+1}: ${l.trim()} ---`);
    }
    if (print) {
      console.log(`[${i+1}] ${l}`);
      printedLines++;
      if (printedLines > 50) print = false;
    }
  });
});
