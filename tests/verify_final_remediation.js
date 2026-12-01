const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';

function testSakuSobat() {
  const content = fs.readFileSync(path.join(plansDir, 'plan_daily_living_sakusobat_iter1.md'), 'utf-8');

  // 1. Arithmetic & Safe-to-Spend
  if (!content.includes('7.500.000')) throw new Error('Missing 7.500.000 in SakuSobat');
  if (!content.includes('3.450.000')) throw new Error('Missing 3.450.000 in SakuSobat');
  if (!content.includes('2.000.000')) throw new Error('Missing 2.000.000 in SakuSobat');
  if (!content.includes('5.450.000')) throw new Error('Missing 5.450.000 in SakuSobat');
  if (!content.includes('2.050.000')) throw new Error('Missing 2.050.000 in SakuSobat');
  if (!content.includes('68.333')) throw new Error('Missing 68.333 in SakuSobat');

  // 2. Persona Rian income
  if (!content.includes('Gaji pokok Rp 6.000.000/bln + proyek lepas Rp 1.500.000/bln [ASUMSI] (Rp 7.500.000)')) {
    throw new Error('Persona Rian income not updated');
  }
  if (content.includes('8.300.000')) throw new Error('Old persona income 8.300.000 still present');
  if (content.includes('4.650.000')) throw new Error('Old persona fixed expenses 4.650.000 still present');

  // 3. Diagram ASCII 3.1
  if (!content.includes('Uang Jajan Aman Hari Ini: Rp 68.333')) throw new Error('Diagram 3.1 does not contain Rp 68.333');
  if (content.includes('82.500')) throw new Error('Old 82.500 still present in SakuSobat');

  // 4. Pydantic schema batch
  if (!content.includes('FinancialTransactionBatch')) throw new Error('Missing FinancialTransactionBatch in SakuSobat');
  if (!content.includes('SingleExpenseItem')) throw new Error('Missing SingleExpenseItem in SakuSobat');
  if (!content.includes('items: List[SingleExpenseItem]')) throw new Error('Missing items list in SakuSobat Pydantic schema');

  // 5. BPS statistic 57,95%
  if (!content.includes('57,95%')) throw new Error('Missing 57,95% in SakuSobat');
  if (!content.includes('83,8 juta jiwa')) throw new Error('Missing 83,8 juta jiwa in SakuSobat');
  if (content.includes('59,17%')) throw new Error('Old 59,17% still present in SakuSobat');

  console.log('[PASS] SakuSobat AI remediation verified.');
}

function testNetraFinMaster() {
  const content = fs.readFileSync(path.join(plansDir, 'plan_inclusive_access_netrafin_master_iter1.md'), 'utf-8');

  // 1. AI Inference COGS Rp 64,70 / transaksi
  if (!content.includes('Rp 64,70')) throw new Error('Missing Rp 64,70 in NetraFin Master');
  if (!content.includes('77,64')) throw new Error('Missing Y1 77,64 Juta in NetraFin Master');
  if (!content.includes('1,2 Juta tx')) throw new Error('Missing 1,2 Juta tx in NetraFin Master');

  // Verify lines 111, 271, 1108
  if (!content.includes('Rp 64,70 (~Rp 89,70 termasuk server/host)')) throw new Error('Line 111 Table 1.1 not updated');
  if (!content.includes('Rp 64,70/transaksi')) throw new Error('Line 271 not updated');
  if (!content.includes('unit economics inferensi AI Rp 64,70/tx')) throw new Error('Line 1108/Table 9.1 not updated');

  // 2. Table 4.8 Latency
  if (!content.includes('Paralel di klien, 0 ms pada jalur kritis sekuensial')) {
    throw new Error('Row 2 haptic tick parallel note missing in Table 4.8');
  }
  if (!content.includes('1.413 ms')) throw new Error('1.413 ms total missing in Table 4.8');
  if (!content.includes('< 1.450')) throw new Error('SLA < 1.450 ms missing');

  // 3. Lean Canvas [TARGET] tags
  if (!content.includes('Presisi Deteksi >95% [TARGET]')) throw new Error('Lean canvas metric 1 untagged');
  if (!content.includes('Transaksi Mandiri >85% [TARGET]')) throw new Error('Lean canvas metric 2 untagged');

  console.log('[PASS] NetraFin AI Master remediation verified.');
}

function testMasterStrategy() {
  const content = fs.readFileSync(path.join(plansDir, 'plan_overview_master_strategy_iter1.md'), 'utf-8');

  // Table 6.1 Unit Economics
  if (!content.includes('10.129,60')) throw new Error('Missing SakuSobat COGS 10.129,60 in Master Table 6.1');
  if (!content.includes('46,69%')) throw new Error('Missing SakuSobat Margin 46,69% in Master Table 6.1');
  if (!content.includes('7.000')) throw new Error('Missing SakuSobat WA 7.000 in Master Table 6.1');

  if (!content.includes('4.916,00')) throw new Error('Missing SobatTenang COGS 4.916,00 in Master Table 6.1');
  if (!content.includes('75,40%')) throw new Error('Missing SobatTenang Margin 75,40% in Master Table 6.1');

  if (!content.includes('77,92')) throw new Error('Missing TuliSapa 77,92 in Master Table 6.1');

  if (!content.includes('6.093,00')) throw new Error('Missing Naluri COGS 6.093,00 in Master Table 6.1');
  if (!content.includes('75,60%')) throw new Error('Missing Naluri Margin 75,60% in Master Table 6.1');

  if (!content.includes('27.658,00') && !content.includes('27.658')) throw new Error('Missing KaderAsih COGS 27.658 in Master Table 6.1');
  if (!content.includes('21.000')) throw new Error('Missing KaderAsih WA 21.000 in Master Table 6.1');

  if (!content.includes('14.631,80')) throw new Error('Missing MedisAsih COGS 14.631,80 in Master Table 6.1');
  if (!content.includes('49,55%')) throw new Error('Missing MedisAsih Margin 49,55% in Master Table 6.1');

  if (!content.includes('64,70')) throw new Error('Missing NetraFin 64,70 in Master Table 6.1');

  if (!content.includes('73.340,27')) throw new Error('Missing WargaSiaga 73.340,27 in Master Table 6.1');
  if (!content.includes('21.760')) throw new Error('Missing WargaSiaga 21.760 in Master Table 6.1');

  // Section 6.1 MedisAsih
  if (!content.includes('Rp 1.000,00')) throw new Error('Missing Server Rp 1.000 in Master Section 6.1');

  // BPS statistic
  if (!content.includes('57,95% (83,8 Juta Jiwa)') && !content.includes('57,95%')) throw new Error('Missing 57,95% in Master Strategy');

  console.log('[PASS] Master Strategy remediation verified.');
}

function testWargaSiaga() {
  const content = fs.readFileSync(path.join(plansDir, 'plan_community_impact_wargasiaga_iter1.md'), 'utf-8');

  // Network latency formula
  if (!content.includes('8.000\\text{ kbps}')) throw new Error('Formula does not use 8.000 kbps');
  if (!content.includes('150\\text{ ms} + 70\\text{ ms} = 220\\text{ ms}')) throw new Error('Formula does not match 220 ms');

  // Offline voice broadcast
  if (!content.includes('concatenative audio playback')) throw new Error('Missing concatenative audio playback explanation');
  if (!content.includes('.wav/.mp3')) throw new Error('Missing .wav/.mp3 asset explanation');

  // Zero-cost sanitized
  if (!content.includes('Layanan Bebas Biaya untuk Warga Rentan')) throw new Error('Zero-cost not sanitized');

  console.log('[PASS] WargaSiaga AI remediation verified.');
}

function testMinorTagging() {
  // TuliSapa
  const tuliContent = fs.readFileSync(path.join(plansDir, 'plan_inclusive_access_tulisapa_iter1.md'), 'utf-8');
  if (!tuliContent.includes('2,5 juta warga Tuli Indonesia `[ASUMSI]`')) {
    throw new Error('TuliSapa 2,5 juta untagged');
  }

  // MedisAsih
  const medisContent = fs.readFileSync(path.join(plansDir, 'plan_daily_living_medisasih_iter1.md'), 'utf-8');
  if (!medisContent.includes('~21,1 juta jiwa [ASUMSI]')) {
    throw new Error('MedisAsih 21,1 juta untagged');
  }

  console.log('[PASS] Minor tagging verified.');
}

console.log('=== EXECUTING FINAL REMEDIATION VERIFICATION SUITE (NODE.JS) ===\n');
testSakuSobat();
testNetraFinMaster();
testMasterStrategy();
testWargaSiaga();
testMinorTagging();
console.log('\nALL 6 REMEDIATION TASKS PASSED WITH 100% SUCCESS!');
