const fs = require('fs');

const files = [
  'plans/plan_daily_living_medisasih_iter1.md',
  'plans/plan_daily_living_sakusobat_iter1.md',
  'plans/plan_inclusive_access_netrafin_iter1.md',
  'plans/plan_inclusive_access_netrafin_master_iter1.md',
  'plans/plan_inclusive_access_tulisapa_iter1.md'
];

files.forEach(f => {
  console.log('====================================');
  console.log('FILE: ' + f);
  console.log('====================================');
  const lines = fs.readFileSync(f, 'utf8').split('\n');
  let inTable = false;
  lines.forEach((l, i) => {
    if (/ANGGARAN LATENSI|PROFIL ANGGARAN LATENSI/i.test(l)) {
      inTable = true;
      console.log(`Line ${i+1}:`);
    }
    if (inTable) {
      console.log(`  [${i+1}] ${l}`);
      if (l.trim() === '' && i > 10) inTable = false;
    }
  });
});
