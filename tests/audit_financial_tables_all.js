const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';
const files = fs.readdirSync(plansDir).filter(f => f.endsWith('.md'));

console.log('=== THOROUGH ARITHMETIC & TABLE AUDIT ACROSS ALL PLANS ===\n');

files.forEach(file => {
  const content = fs.readFileSync(path.join(plansDir, file), 'utf-8');
  const lines = content.split('\n');

  lines.forEach((line, idx) => {
    // Check if line contains a formula or multiplication
    if (line.includes('=') && (line.includes('Rp') || line.includes('x') || line.includes('*') || line.includes('+'))) {
      // Check simple arithmetic patterns
      // e.g. "X * Y = Z" or "A + B = C"
      const text = line.trim();
      // Skip markdown headings or links
      if (!text.startsWith('#') && !text.startsWith('<!')) {
        // Look for expressions like: A + B + ... = C or A x B = C
        // Let's print for review
        if (/Rp|\bms\b|%/i.test(text)) {
          // console.log(`[${file}:${idx+1}] ${text}`);
        }
      }
    }
  });
});

// Let's specifically inspect each file's financial tables
function auditSakuSobat() {
  console.log('\n--- AUDITING SAKUSOBAT AI ---');
  const content = fs.readFileSync(path.join(plansDir, 'plan_daily_living_sakusobat_iter1.md'), 'utf-8');
  // Check COGS:
  // Rp 7.000 (WhatsApp) + Rp 129,60 (AI) + Rp 2.500 (Payment) + Rp 500 (Server) = Rp 10.129,60
  const cogs = 7000 + 129.60 + 2500 + 500;
  console.log('Calculated COGS:', cogs, 'Reported: 10.129,60. Match?', cogs === 10129.60);
  // Margin: (19000 - 10129.60) / 19000
  const profit = 19000 - cogs;
  const margin = (profit / 19000) * 100;
  console.log('Gross profit:', profit, 'Reported: 8.870,40. Match?', profit === 8870.40);
  console.log('Margin %:', margin.toFixed(2), 'Reported: 46,69%. Match?', margin.toFixed(2) === '46.69');
}

function auditSobatTenang() {
  console.log('\n--- AUDITING SOBATTENANG AI ---');
  const content = fs.readFileSync(path.join(plansDir, 'plan_health_wellbeing_sobattenang_iter1.md'), 'utf-8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    if (/cogs|biaya operasional|margin|proyeksi/i.test(l) && (l.startsWith('#') || l.startsWith('|') || l.startsWith('-'))) {
      console.log(`[${i+1}] ${l.trim()}`);
    }
  });
}

function auditTuliSapa() {
  console.log('\n--- AUDITING TULISAPA AI ---');
  const content = fs.readFileSync(path.join(plansDir, 'plan_inclusive_access_tulisapa_iter1.md'), 'utf-8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    if (/cogs|biaya operasional|margin|proyeksi|pengadaan|lisensi/i.test(l) && (l.startsWith('#') || l.startsWith('|') || l.startsWith('-'))) {
      console.log(`[${i+1}] ${l.trim()}`);
    }
  });
}

function auditNaluri() {
  console.log('\n--- AUDITING NALURI AI ---');
  const content = fs.readFileSync(path.join(plansDir, 'plan_learning_growth_naluri_iter1.md'), 'utf-8');
  const lines = content.split('\n');
  lines.forEach((l, i) => {
    if (/cogs|biaya operasional|margin|proyeksi/i.test(l) && (l.startsWith('#') || l.startsWith('|') || l.startsWith('-'))) {
      console.log(`[${i+1}] ${l.trim()}`);
    }
  });
}

function auditKaderAsih() {
  console.log('\n--- AUDITING KADERASIH AI ---');
  const cogs = 158 + 21000 + 4000 + 2500;
  console.log('Calculated KaderAsih COGS:', cogs, 'Reported: 27.658. Match?', cogs === 27658);
  console.log('Cost per balita (60 balita):', (cogs / 60).toFixed(2), 'Reported: ~Rp 461. Match?', Math.round(cogs / 60) === 461);
}

function auditWargaSiaga() {
  console.log('\n--- AUDITING WARGASIAGA AI ---');
  // Total Biaya Operasional Riil per RT per Bulan:
  // 60 foto x Rp 0.9936 = 59.616 -> reported Rp 59,62
  // 12 siaran x Rp 0.0538 = 0.6456 -> reported Rp 0,65
  // WhatsApp: 3 kejadian x 68 KK x Rp 320 = 3 x 21760 = Rp 65.280,00
  // Server VPS: Rp 8.000,00
  const total = 59.616 + 0.6456 + 65280 + 8000;
  console.log('Calculated WargaSiaga Total:', total.toFixed(2), 'Reported: Rp 73.340,27. Match?', total.toFixed(2) === '73340.26' || total.toFixed(2) === '73340.27');
}

auditSakuSobat();
auditSobatTenang();
auditTuliSapa();
auditNaluri();
auditKaderAsih();
auditWargaSiaga();
