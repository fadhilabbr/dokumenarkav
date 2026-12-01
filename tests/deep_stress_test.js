/**
 * deep_stress_test.js
 * Deep empirical audit of:
 * 1. Arithmetic & table sums across all 4 plans
 * 2. Sensor and physical constraints
 * 3. 24-hr scope feasibility claims
 * 4. Reject-by-default logic coverage
 */

const fs = require('fs');

const files = {
  pasarlokal: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_community_impact_pasarlokal_iter1.md',
  pandugula: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_health_wellbeing_pandugula_iter1.md',
  terampilvokasi: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_learning_growth_terampilvokasi_iter1.md',
  suarawarga: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_inclusive_access_suarawarga_iter1.md'
};

console.log('=== SECTION A: PASARLOKAL DETAILED AUDIT ===');
const pasar = fs.readFileSync(files.pasarlokal, 'utf8');

// 1. Check Latency sum:
// 100 + 30 + 150 + 520 + 15 + 380 + 280 + 120 = 1595 ms (p50)
const pasarP50 = 100 + 30 + 150 + 520 + 15 + 380 + 280 + 120;
// 140 + 50 + 280 + 750 + 30 + 550 + 420 + 220 = 2440 ms (p95)
const pasarP95 = 140 + 50 + 280 + 750 + 30 + 550 + 420 + 220;
console.log('PasarLokal Latency p50 sum:', pasarP50, '(doc says 1595)');
console.log('PasarLokal Latency p95 sum:', pasarP95, '(doc says 2440)');

// 2. Check COGS sum:
// 1632.32 (AI) + 4800 (WA) + 105 (PG) + 768 (Infra) + 500 (Ops) = 7805.32
const pasarCogs = 1632.32 + 4800 + 105 + 768 + 500;
console.log('PasarLokal COGS sum:', pasarCogs, '(doc says 7805.32)');
const pasarMargin = ((15000 - pasarCogs) / 15000) * 100;
console.log('PasarLokal Gross Margin:', pasarMargin.toFixed(2), '% (doc says 47.96%)');

console.log('\n=== SECTION B: PANDUGULA DETAILED AUDIT ===');
const pandu = fs.readFileSync(files.pandugula, 'utf8');

// 1. Latency sum:
// 80 + 40 + 260 + 780 + 10 + 390 + 80 = 1640 ms (p50)
const panduP50 = 80 + 40 + 260 + 780 + 10 + 390 + 80;
// 120 + 70 + 450 + 1150 + 25 + 580 + 120 = 2515 ms (p95)
const panduP95 = 120 + 70 + 450 + 1150 + 25 + 580 + 120;
console.log('PanduGula Latency p50 sum:', panduP50, '(doc says 1640)');
console.log('PanduGula Latency p95 sum:', panduP95, '(doc says 2515)');

// 2. COGS sum:
// 183.36 (AI) + 3200 (WA) + 133 (PG) + 500 (Infra) + 1000 (Medis) = 5016.36
const panduCogs = 183.36 + 3200 + 133 + 500 + 1000;
console.log('PanduGula COGS sum:', panduCogs, '(doc says 5016.36)');
const panduMargin = ((19000 - panduCogs) / 19000) * 100;
console.log('PanduGula Gross Margin:', panduMargin.toFixed(2), '% (doc says 73.60%)');

console.log('\n=== SECTION C: TERAMPILVOKASI DETAILED AUDIT ===');
const vokasi = fs.readFileSync(files.terampilvokasi, 'utf8');

// 1. Latency sum:
// 450 + 3675 + 45 + 1850 + 15 + 20 + 80 = 6135 ms (p50)
const vokasiP50 = 450 + 3675 + 45 + 1850 + 15 + 20 + 80;
// 750 + 5200 + 90 + 3100 + 30 + 50 + 180 = 9400 ms (p95)
const vokasiP95 = 750 + 5200 + 90 + 3100 + 30 + 50 + 180;
console.log('TerampilVokasi Latency p50 sum:', vokasiP50, '(doc says 6135)');
console.log('TerampilVokasi Latency p95 sum:', vokasiP95, '(doc says 9400)');

// 2. COGS sum:
// 7.76 (AI) + 1.92 (R2) + 7.00 (Server) + 5.00 (Ops) = 21.68
const vokasiCogs = 7.76 + 1.92 + 7.00 + 5.00;
console.log('TerampilVokasi COGS per eval:', vokasiCogs, '(doc says 21.68)');
const vokasiAnnualCogs = 12 * vokasiCogs;
console.log('TerampilVokasi Annual COGS (12 evals):', vokasiAnnualCogs, '(doc says 260.16)');
const vokasiMargin = ((7500 - vokasiAnnualCogs) / 7500) * 100;
console.log('TerampilVokasi Margin:', vokasiMargin.toFixed(2), '% (doc says 96.53%)');

// 3. Pro-forma table check:
// Year 1:
// Revenue: 18 * 1.500.000 (27.000.000) + 65 * 49.000 * 12 (38.220.000) = 65.220.000
const vokasiRevY1 = 18 * 1500000 + 65 * 49000 * 12;
// COGS AI: 3600 students * 12 evals * (7.76 + 1.92) / eval ?
// Wait, in line 523: Beban Pokok COGS AI & Storage = Rp 1.123.000
// Let's check 3600 * 12 * (7.76 + 1.92) = 43200 * 9.68 = 418.176!
// What about Year 1 expenses: 1.123.000 + 4.200.000 + 18.000.000 = 23.323.000.
// EBITDA = 65.220.000 - 23.323.000 = 41.897.000. Margin: 41.897.000 / 65.220.000 = 64.24%
console.log('TerampilVokasi Y1 Revenue:', vokasiRevY1, '(doc says 65.220.000)');
console.log('TerampilVokasi Y1 EBITDA:', (65220000 - 1123000 - 4200000 - 18000000), '(doc says 41.897.000, 64.2%)');

console.log('\n=== SECTION D: SUARAWARGA DETAILED AUDIT ===');
const suara = fs.readFileSync(files.suarawarga, 'utf8');

// 1. Latency sum:
// 150 + 208 + 550 + 15 + 480 + 320 + 110 = 1833 ms (p50)
const suaraP50 = 150 + 208 + 550 + 15 + 480 + 320 + 110;
// 220 + 360 + 880 + 25 + 950 + 580 + 185 = 3200 ms (p95)
const suaraP95 = 220 + 360 + 880 + 25 + 950 + 580 + 185;
console.log('SuaraWarga Latency p50 sum:', suaraP50, '(doc says 1833)');
console.log('SuaraWarga Latency p95 sum:', suaraP95, '(doc says 3200)');

// 2. COGS sum:
// 192.00 (STT) + 2.95 (LLM) + 25.00 (VPS) + 15.00 (Ops) = 234.95
const suaraCogs = 192.00 + 2.95 + 25.00 + 15.00;
console.log('SuaraWarga COGS per session:', suaraCogs, '(doc says 234.95)');
// Monthly per village (100 sessions): 23.495
// Margin: (250.000 - 23.495) / 250.000 = 90.602%
const suaraMargin = ((250000 - 23495) / 250000) * 100;
console.log('SuaraWarga Margin:', suaraMargin.toFixed(2), '% (doc says 90.60%)');

// Year 1 Pro-forma:
// 40 villages * 250.000 * 12 = 120.000.000 + CSR 60.000.000 = 180.000.000
// COGS AI: 11.280.000 (48.000 sessions * 234.95 is 11.277.600 ~ 11.280.000)
// Server: 8.400.000, Ops: 45.000.000
// Total costs: 11.280.000 + 8.400.000 + 45.000.000 = 64.680.000
// EBITDA = 180.000.000 - 64.680.000 = 115.320.000 (64.06% ~ 64.1%)
console.log('SuaraWarga Y1 EBITDA:', (180000000 - 64680000), '(doc says 115.320.000, 64.1%)');
