const fs = require('fs');

const overviewContent = fs.readFileSync('d:\\projects_vsssl\\ARKAVIDIA\\plan_overview.md', 'utf-8');
const planContent = fs.readFileSync('d:\\projects_vsssl\\ARKAVIDIA\\plan.md', 'utf-8');

console.log('=== CHECK 3: SCORING & MATH INTEGRITY ===\n');

// Hackvidia official criteria weights:
// 1. K1: Pemahaman Masalah & Relevansi Tema (20%) = 0.20
// 2. K2: Inovasi & Kualitas Solusi (20%) = 0.20
// 3. K3: Rancangan Implementasi AI (20%) = 0.20
// 4. K4: Kelayakan Bisnis (15%) = 0.15
// 5. K5: Potensi Dampak (15%) = 0.15
// 6. K6: Kualitas Penyampaian & Kelengkapan (10%) = 0.10
// Total weight = 100% = 1.00

const weights = [0.20, 0.20, 0.20, 0.15, 0.15, 0.10];

function parseScoresFromText(text, sourceName) {
  console.log(`\n================== Extracting scores from ${sourceName} ==================`);
  const lines = text.split('\n');

  lines.forEach((line, idx) => {
    if (line.includes('|') && (line.includes('TuliSapa') || line.includes('SakuSobat') || line.includes('SobatTenang') || line.includes('Naluri') || line.includes('KaderAsih'))) {
      const parts = line.split('|').map(s => s.trim()).filter(Boolean);
      console.log(`Line ${idx+1}:`, parts);
    }
  });
}

parseScoresFromText(overviewContent, 'plan_overview.md');
parseScoresFromText(planContent, 'plan.md');
