const scores = {
  'NetraFin AI': [19.5, 19.5, 19.0, 14.5, 14.5, 9.0],
  'MedisAsih AI': [19.5, 19.0, 18.5, 14.0, 14.5, 9.5],
  'TuliSapa AI (Ref)': [19.5, 19.0, 18.5, 14.0, 14.5, 9.5],
  'TuliSapa AI (Corrected)': [19.5, 18.0, 17.5, 14.0, 14.5, 9.5],
  'Naluri AI': [19.0, 18.5, 18.5, 14.0, 14.5, 9.0],
  'KaderAsih AI': [19.0, 18.0, 18.0, 13.5, 14.5, 9.0],
  'SobatTenang AI': [19.0, 18.0, 18.0, 13.0, 14.0, 9.0],
  'SakuSobat AI': [18.5, 17.5, 17.5, 13.5, 13.5, 9.0]
};

const max_s = [20.0, 20.0, 20.0, 15.0, 15.0, 10.0];

const personas = {
  'Persona 1: Tech/AI (AI 30%)': [0.15, 0.20, 0.30, 0.10, 0.15, 0.10],
  'Persona 2: Business (Biz 30%)': [0.15, 0.15, 0.10, 0.30, 0.20, 0.10],
  'Persona 3: Impact/UX (Empati 25%)': [0.25, 0.20, 0.10, 0.10, 0.20, 0.15]
};

console.log('--- 6 OFFICIAL CRITERIA WEIGHTS ---');
const officialWeights = [0.20, 0.20, 0.20, 0.15, 0.15, 0.10];
for (const [name, sc] of Object.entries(scores)) {
  const sumRaw = sc.reduce((a, b) => a + b, 0);
  console.log(`${name.padEnd(25)}: Sum Raw = ${sumRaw.toFixed(2)}`);
}

console.log('\n--- SENSITIVITY CALCULATIONS ---');
for (const [pName, weights] of Object.entries(personas)) {
  console.log(`\n=== ${pName} ===`);
  const results = [];
  for (const [name, sc] of Object.entries(scores)) {
    let weightedPercent = 0;
    for (let i = 0; i < 6; i++) {
      weightedPercent += weights[i] * (sc[i] / max_s[i]) * 100;
    }
    results.push({ name, score: weightedPercent.toFixed(2) });
  }
  results.sort((a, b) => b.score - a.score);
  for (const r of results) {
    console.log(`${r.name.padEnd(25)}: ${r.score}%`);
  }
}
