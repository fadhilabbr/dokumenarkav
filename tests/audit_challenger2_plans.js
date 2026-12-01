/**
 * audit_challenger2_plans.js
 * Empirical stress test harness for the 4 Arkavidia Track Architecture Plans:
 * 1. PasarLokal AI (Community Impact / Daily Living)
 * 2. PanduGula AI (Health & Wellbeing)
 * 3. TerampilVokasi AI (Learning & Growth)
 * 4. SuaraWarga AI (Inclusive Access)
 */

const fs = require('fs');
const path = require('path');

const plans = [
  { name: 'PasarLokal', file: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_community_impact_pasarlokal_iter1.md' },
  { name: 'PanduGula', file: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_health_wellbeing_pandugula_iter1.md' },
  { name: 'TerampilVokasi', file: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_learning_growth_terampilvokasi_iter1.md' },
  { name: 'SuaraWarga', file: 'd:/projects_vsssl/ARKAVIDIA/plans/plan_inclusive_access_suarawarga_iter1.md' }
];

console.log('=== STEP 1: VERIFYING FILE PRESENCE & BASIC METRICS ===');
for (const p of plans) {
  if (!fs.existsSync(p.file)) {
    console.error(`ERROR: File not found: ${p.file}`);
    process.exit(1);
  }
  const content = fs.readFileSync(p.file, 'utf8');
  const lines = content.split('\n');
  console.log(`[${p.name}] Total Lines: ${lines.length}, Total Bytes: ${Buffer.byteLength(content, 'utf8')}`);
}

console.log('\n=== STEP 2: STRESS-TESTING DETERMINISTIC SAFETY CORES ===');

// Test PasarLokal Deterministic Pricing Engine
console.log('--- Testing PasarLokal DeterministicMarketPricingEngine ---');
function calculatePriceAndClearance(wholesalePrice, gradeAPct, gradeBPct, gradeCPct, currentHour) {
  const fairMargin = 0.15;
  const gradeBDiscount = 0.20;
  
  if (gradeAPct < 0 || gradeAPct > 100 || gradeBPct < 0 || gradeBPct > 100 || gradeCPct < 0 || gradeCPct > 100) {
    throw new Error('Invalid percentage range');
  }
  if (Math.abs((gradeAPct + gradeBPct + gradeCPct) - 100.0) >= 1.0) {
    throw new Error('Total percentage must equal 100%');
  }
  if (wholesalePrice <= 0) {
    throw new Error('Wholesale price must be positive');
  }

  // Base retail for Grade A (rounded to nearest 100)
  const baseRetail = Math.round((wholesalePrice * (1.0 + fairMargin)) / 100) * 100;

  // Quality penalty
  const qualityPenalty = (gradeBPct * gradeBDiscount + gradeCPct * 1.00) / 100.0;
  const effectiveRetail = Math.round((baseRetail * (1.0 - qualityPenalty)) / 100) * 100;

  let clearanceUrgency = "NORMAL";
  let recommendedAction = "HOLD_NORMAL_PRICE";
  let discountPct = 0;

  if (currentHour >= 11) {
    if (gradeBPct > 20.0 || gradeCPct > 5.0) {
      clearanceUrgency = "HIGH";
      recommendedAction = "PROMPT_CLEARANCE_DISCOUNT";
      discountPct = 20;
    } else {
      clearanceUrgency = "MODERATE";
      recommendedAction = "BUNDLE_TO_FOOD_STALL";
      discountPct = 10;
    }
  }

  const clearancePrice = Math.round((baseRetail * (1.0 - (discountPct / 100.0))) / 100) * 100;

  return {
    wholesaleBenchmark: wholesalePrice,
    baseRetailGradeA: baseRetail,
    effectiveAveragePrice: effectiveRetail,
    clearanceDiscountPct: discountPct,
    clearancePrice: clearancePrice,
    urgency: clearanceUrgency,
    action: recommendedAction
  };
}

// Stress test test cases for PasarLokal Pricing:
try {
  // Test case 1: Normal case
  const res1 = calculatePriceAndClearance(50000, 80, 15, 5, 8);
  console.log('Test 1 (Normal 8 AM):', res1);

  // Test case 2: 11 AM with high Grade B
  const res2 = calculatePriceAndClearance(50000, 70, 25, 5, 12);
  console.log('Test 2 (12 PM, High Grade B):', res2);

  // Test case 3: 100% Grade C (all rotten!)
  const res3 = calculatePriceAndClearance(50000, 0, 0, 100, 14);
  console.log('Test 3 (100% Rotten): effectiveAveragePrice =', res3.effectiveAveragePrice);
  if (res3.effectiveAveragePrice !== 0) {
    console.warn('WARNING: When 100% rotten, effectiveAveragePrice is', res3.effectiveAveragePrice, 'expected 0');
  }

  // Test case 4: Negative or Zero wholesale price
  try {
    calculatePriceAndClearance(0, 80, 15, 5, 9);
    console.error('FAIL: Allowed 0 wholesale price');
  } catch (e) {
    console.log('PASS: Caught zero wholesale price:', e.message);
  }

} catch (err) {
  console.error('PasarLokal Pricing Engine Error:', err);
}

// Test PanduGula Deterministic Glycemic Engine
console.log('\n--- Testing PanduGula DeterministicGlycemicEngine ---');
const TKPI_DATABASE = {
  "NASI_PUTIH": { carb_per_100g: 39.8, gi: 73 },
  "NASI_MERAH": { carb_per_100g: 32.5, gi: 55 },
  "ES_TEH_MANIS": { carb_per_100g: 10.0, gi: 70 },
  "ES_TEH_TAWAR": { carb_per_100g: 0.0, gi: 0 },
  "AIR_MINERAL": { carb_per_100g: 0.0, gi: 0 },
  "BAKWAN_SAYUR": { carb_per_100g: 27.0, gi: 70 },
  "TEMPE_OREK_BASAH": { carb_per_100g: 13.0, gi: 52 },
  "TELUR_DADAR": { carb_per_100g: 1.5, gi: 0 },
  "SAYUR_LODEH": { carb_per_100g: 4.5, gi: 35 },
  "TUMIS_KANGKUNG": { carb_per_100g: 3.0, gi: 25 },
};

function calculatePlateGlycemicLoad(items) {
  let totalCarb = 0.0;
  let totalGL = 0.0;
  const breakdown = [];

  for (const it of items) {
    const name = it.name;
    const grams = it.grams;
    const ref = TKPI_DATABASE[name] || { carb_per_100g: 15.0, gi: 50 };

    const carb = (grams / 100.0) * ref.carb_per_100g;
    const gl = (ref.gi * carb) / 100.0;

    totalCarb += carb;
    totalGL += gl;
    breakdown.push({
      name,
      carb_g: Number(carb.toFixed(1)),
      gi: ref.gi,
      gl: Number(gl.toFixed(1))
    });
  }

  let category = "HIGH_DANGER";
  if (totalGL <= 10.0) category = "LOW_SAFE";
  else if (totalGL < 20.0) category = "MODERATE_WARNING";

  return {
    totalCarb: Number(totalCarb.toFixed(1)),
    totalGL: Number(totalGL.toFixed(1)),
    category,
    breakdown
  };
}

// Check Warteg standard plate claim in PanduGula:
// Nasi 200g, Es Teh Manis 250g (or 25g sugar), Bakwan 50g, Tempe Orek 50g
const wartegItems = [
  { name: "NASI_PUTIH", grams: 200 },       // 200 * 39.8% = 79.6g carb, GL = 73 * 79.6 / 100 = 58.108
  { name: "ES_TEH_MANIS", grams: 250 },     // 250 * 10% = 25g carb, GL = 70 * 25 / 100 = 17.5 (doc says 18.0)
  { name: "BAKWAN_SAYUR", grams: 50 },      // 50 * 27% = 13.5g carb, GL = 70 * 13.5 / 100 = 9.45 (doc says 9.5)
  { name: "TEMPE_OREK_BASAH", grams: 50 }   // 50 * 13% = 6.5g carb, GL = 52 * 6.5 / 100 = 3.38 (doc says 4.2)
];
const wartegRes = calculatePlateGlycemicLoad(wartegItems);
console.log('Warteg Standard Plate calculation:', wartegRes);
console.log('Doc claimed GL: 89.8 (Nasi 58.1 + Es Teh 18.0 + Bakwan 9.5 + Orek 4.2)');
console.log('Engine calculated GL sum:', (58.1 + 18.0 + 9.5 + 4.2));

// Test Swap Rp 0 in PanduGula:
// Swap Es Teh Manis -> Es Teh Tawar (0 GL)
// Nasi 200g -> 100g (-29.05 GL) + Sayur Kangkung 100g (3g carb, GI 25, GL 0.75)
const swappedItems = [
  { name: "NASI_PUTIH", grams: 100 },
  { name: "ES_TEH_TAWAR", grams: 250 },
  { name: "BAKWAN_SAYUR", grams: 50 },
  { name: "TEMPE_OREK_BASAH", grams: 50 },
  { name: "TUMIS_KANGKUNG", grams: 100 }
];
const swappedRes = calculatePlateGlycemicLoad(swappedItems);
console.log('Swapped Plate calculation:', swappedRes);
console.log('Doc claimed swapped GL: 34.2');

// Test TerampilVokasi Composite Scoring
console.log('\n--- Testing TerampilVokasi Composite Score Formula ---');
function calculateCompositeScore(apdDetectedCount, isVitalMissing, electrodeAngleDeg, isSpeedStable, beadUniformity, hasPorosity, hasUndercut) {
  // S_composite = 0.40 * K_APD + 0.30 * P_kinematic + 0.30 * Q_weld
  let K_APD = (apdDetectedCount / 4.0) * 4.0;
  if (isVitalMissing) {
    K_APD = 1.0; // deterministic safety boundary
  }

  let P_kinematic = 1.0;
  if (electrodeAngleDeg >= 70 && electrodeAngleDeg <= 80 && isSpeedStable) {
    P_kinematic = 4.0;
  } else if (Math.abs(electrodeAngleDeg - 75) <= 10) {
    P_kinematic = 2.5;
  } else {
    P_kinematic = 1.0;
  }

  let Q_weld = beadUniformity;
  if (hasPorosity) Q_weld -= 1.0;
  if (hasUndercut) Q_weld -= 0.5;
  Q_weld = Math.max(1.0, Math.min(4.0, Q_weld));

  const S_composite = 0.40 * K_APD + 0.30 * P_kinematic + 0.30 * Q_weld;
  return {
    K_APD,
    P_kinematic,
    Q_weld,
    S_composite: Number(S_composite.toFixed(2))
  };
}

const score1 = calculateCompositeScore(4, false, 75, true, 4, false, false);
console.log('Perfect score:', score1);
const score2 = calculateCompositeScore(3, true, 75, true, 4, false, false); // vital missing (no helmet)
console.log('Missing helmet score (vital failure):', score2);
if (score2.K_APD !== 1.0) {
  console.error('FAIL: Vital missing did not clamp K_APD to 1.0');
} else {
  console.log('PASS: Vital missing successfully clamped K_APD to 1.0');
}

console.log('\n=== STEP 3: LATENCY BUDGET ACCUMULATION AUDIT ===');
// Let's audit all latency tables in the 4 files
for (const p of plans) {
  const content = fs.readFileSync(p.file, 'utf8');
  // Match latency lines
  const latencyMatches = content.match(/\|\s*\*\*TOTAL[^\n]+/gi);
  console.log(`[${p.name}] Total latency line:`, latencyMatches ? latencyMatches[0] : 'NOT FOUND');
}

console.log('\n=== STEP 4: COGS AND GROSS MARGIN AUDIT ===');
for (const p of plans) {
  const content = fs.readFileSync(p.file, 'utf8');
  const cogsMatch = content.match(/COGS Riil[^\n]+/i) || content.match(/TOTAL BEBAN POKOK PENDAPATAN[^\n]+/i);
  const marginMatch = content.match(/Gross Margin Riil[^\n]+/i) || content.match(/Margin Kotor Riil[^\n]+/i);
  console.log(`[${p.name}] COGS line:`, cogsMatch ? cogsMatch[0].trim() : 'N/A');
  console.log(`[${p.name}] Margin line:`, marginMatch ? marginMatch[0].trim() : 'N/A');
}
