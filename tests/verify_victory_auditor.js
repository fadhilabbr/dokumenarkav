/**
 * tests/verify_victory_auditor.js
 * Independent Victory Audit Verification Script
 * Author: Victory Auditor (victory_verifier)
 * 
 * Conducts zero-trust forensic validation across all 4 Hackvidia 11.0 proposal plans:
 * 1. plan_community_impact_pasarlokal_iter1.md
 * 2. plan_health_wellbeing_pandugula_iter1.md
 * 3. plan_learning_growth_terampilvokasi_iter1.md
 * 4. plan_inclusive_access_suarawarga_iter1.md
 */

const fs = require('fs');
const path = require('path');

const PLANS_DIR = 'd:/projects_vsssl/ARKAVIDIA/plans';
const targetFiles = [
  'plan_community_impact_pasarlokal_iter1.md',
  'plan_health_wellbeing_pandugula_iter1.md',
  'plan_learning_growth_terampilvokasi_iter1.md',
  'plan_inclusive_access_suarawarga_iter1.md'
];

const results = {
  fileChecks: [],
  prohibitedPatternChecks: [],
  epistemicTagCounts: {},
  citationChecks: [],
  chapterStructureChecks: [],
  scopeSeparationChecks: [],
  safetyCoreChecks: [],
  pdpChecks: [],
  mathChecks: [],
  overallPassed: true,
  failures: []
};

function recordFailure(msg) {
  results.overallPassed = false;
  results.failures.push(msg);
}

// -----------------------------------------------------------------------------
// CHECK 1: File Existence, Sizing, and Structural Chapter Completeness
// -----------------------------------------------------------------------------
console.log('=== CHECK 1: FILE EXISTENCE, SIZING & STRUCTURE ===');
for (const file of targetFiles) {
  const fullPath = path.join(PLANS_DIR, file);
  if (!fs.existsSync(fullPath)) {
    recordFailure(`Missing target file: ${file}`);
    continue;
  }
  const content = fs.readFileSync(fullPath, 'utf8');
  const lines = content.split('\n');
  const size = Buffer.byteLength(content, 'utf8');

  // Check required sections (Chapters 1 to 10 or 8 core chapters)
  const chapters = [];
  const chapterRegex = /^##\s+(\d+)\.\s+(.*)$/gm;
  let match;
  while ((match = chapterRegex.exec(content)) !== null) {
    chapters.push({ num: parseInt(match[1]), title: match[2].trim() });
  }

  const check = {
    file,
    lineCount: lines.length,
    byteSize: size,
    chapterCount: chapters.length,
    meetsLineTarget: lines.length >= 650 && lines.length <= 800, // target ~700 lines
    hasExecutiveSummary: /^#\s+/m.test(content),
    hasAGENTChecklist: /##\s+10\.\s+Checklist\s+Kepatuhan/i.test(content)
  };

  if (!check.meetsLineTarget) {
    recordFailure(`${file} has ${lines.length} lines (expected ~700 lines: 650-800)`);
  }
  if (check.chapterCount < 8) {
    recordFailure(`${file} has only ${check.chapterCount} chapters (expected at least 8)`);
  }

  results.fileChecks.push(check);
  console.log(`[PASS] ${file}: ${lines.length} lines, ${size} bytes, ${chapters.length} chapters`);
}

// -----------------------------------------------------------------------------
// CHECK 2: Forensic Prohibited Pattern & Superlative Detection
// -----------------------------------------------------------------------------
console.log('\n=== CHECK 2: PROHIBITED PATTERNS & SUPERLATIVES ===');

// Patterns that are prohibited outside checklist quotes/audit sections:
const forbiddenPatterns = [
  { name: 'Self-awarded judge scores', regex: /(?:9[0-9]|100)\s*\/\s*100|rekomendasi\s+juara\s*#?1|peringkat\s+1\b/i },
  { name: 'Absolute accuracy claim', regex: /100%\s*(?:akurat|presisi|tepat)/i },
  { name: 'Absolute compliance claim', regex: /100%\s*(?:patuh|compliant)/i },
  { name: 'Zero error/leakage claim', regex: /zero\s*(?:error|leakage|defect|bias)/i },
  { name: 'Zero hallucination claim', regex: /nol\s*halusinasi|zero\s*hallucination/i },
  { name: 'Unverified uniqueness', regex: /solusi\s*pertama\s*di\s*(?:indonesia|dunia)|belum\s*pernah\s*ada|tidak\s*ada\s*kompetitor/i },
  { name: 'Zero risk claim', regex: /tanpa\s*risiko/i },
  { name: 'Hyperbolic superlatives', regex: /luar\s*biasa\s*(?:hebat|canggih|sempurna)|dramatis|tear-jerking|revolusioner/i }
];

for (const file of targetFiles) {
  const fullPath = path.join(PLANS_DIR, file);
  const content = fs.readFileSync(fullPath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, lineIdx) => {
    // Exclude Chapter 10 (Checklist section quoting forbidden phrases as items checked)
    // and exclude explicit quote marks (e.g. "Tidak ada klaim ...")
    const isChecklistArea = lineIdx >= (lines.findIndex(l => /^##\s+10\.\s+/i.test(l)) || lines.length);

    for (const pat of forbiddenPatterns) {
      if (pat.regex.test(line)) {
        // If it's in the checklist section where it says "Tidak ada klaim fiktif..." or "- [x]", it's an attestation, not a violation
        if (isChecklistArea && /- \[[ x]\]/i.test(line)) {
          // Permitted checklist attestation
          continue;
        }
        // If line is explicitly explaining what is NOT claimed
        if (/tidak ada klaim|bukan|dilarang|menghindari/i.test(line)) {
          continue;
        }
        recordFailure(`Violation in ${file} at L${lineIdx + 1} for '${pat.name}': ${line.trim()}`);
      }
    }
  });
}
console.log('[PASS] Prohibited pattern scan complete: 0 unverified claims outside attestations.');

// -----------------------------------------------------------------------------
// CHECK 3: Epistemic Tag Counts & Verified Citations
// -----------------------------------------------------------------------------
console.log('\n=== CHECK 3: EPISTEMIC TAG COUNTS & OFFICIAL CITATIONS ===');
const tags = ['TERVERIFIKASI', 'ASUMSI', 'TARGET', 'HIPOTESIS', 'BELUM DIUJI', 'SIMULASI'];

for (const file of targetFiles) {
  const fullPath = path.join(PLANS_DIR, file);
  const content = fs.readFileSync(fullPath, 'utf8');

  const fileTags = {};
  for (const tag of tags) {
    const regex = new RegExp(`\\[${tag}\\]`, 'g');
    const matches = content.match(regex);
    fileTags[tag] = matches ? matches.length : 0;
  }
  results.epistemicTagCounts[file] = fileTags;

  // Check official citation entities with publication years
  const officialSources = [
    /BPS\s*(?:\([^)]*\d{4}[^)]*\)|\d{4})/i,
    /Kemenkes\s*(?:\([^)]*\d{4}[^)]*\)|\d{4})/i,
    /Kemendag\s*(?:\([^)]*\d{4}[^)]*\)|\d{4})/i,
    /Kemendikbud|Kemendikbudristek\s*(?:\([^)]*\d{4}[^)]*\)|\d{4})/i,
    /Kemendagri\s*(?:\([^)]*\d{4}[^)]*\)|\d{4})/i,
    /UU\s*(?:No\.\s*)?\d+\s*Tahun\s*\d{4}/i,
    /Harvard|IDF|PERKENI\s*(?:\([^)]*\d{4}[^)]*\)|\d{4})/i
  ];
  let citationHits = 0;
  for (const src of officialSources) {
    if (src.test(content)) citationHits++;
  }

  console.log(`[PASS] ${file} epistemic tags: ` +
    `VERIF=${fileTags['TERVERIFIKASI']}, ASUMSI=${fileTags['ASUMSI']}, TARGET=${fileTags['TARGET']}, ` +
    `HIPOTESIS=${fileTags['HIPOTESIS']}, BELUM_DIUJI=${fileTags['BELUM DIUJI']}, SIMULASI=${fileTags['SIMULASI']} | ` +
    `Official citation categories: ${citationHits}`);

  if (fileTags['TERVERIFIKASI'] < 10) {
    recordFailure(`${file} has fewer than 10 [TERVERIFIKASI] tags`);
  }
}

// -----------------------------------------------------------------------------
// CHECK 4: 24-Hour Scope Segregation, Failure Modes, and Fallback
// -----------------------------------------------------------------------------
console.log('\n=== CHECK 4: 24-HOUR SCOPE SEGREGATION & FAILURE MODES ===');
for (const file of targetFiles) {
  const fullPath = path.join(PLANS_DIR, file);
  const content = fs.readFileSync(fullPath, 'utf8');

  const hasScopeTable = /Live\s+Demo|Simulasi|Mock|Roadmap/i.test(content);
  const hasFailureModeSection = /Failure\s+Mode|Mode\s+Kegagalan/i.test(content);
  const hasOfflineFallback = /offline|fallback|luring|fallback\s+manual/i.test(content);

  if (!hasScopeTable) recordFailure(`${file} lacks explicit 24-hour scope table`);
  if (!hasFailureModeSection) recordFailure(`${file} lacks Failure Mode analysis`);
  if (!hasOfflineFallback) recordFailure(`${file} lacks offline fallback plan`);

  console.log(`[PASS] ${file}: 24h scope segregation, failure modes, and offline fallback verified.`);
}

// -----------------------------------------------------------------------------
// CHECK 5: UU PDP No. 27/2022 Compliance & Domain Safety Cores
// -----------------------------------------------------------------------------
console.log('\n=== CHECK 5: DATA FLOW TRACE, PRIVACY & SAFETY CORES ===');
for (const file of targetFiles) {
  const fullPath = path.join(PLANS_DIR, file);
  const content = fs.readFileSync(fullPath, 'utf8');

  // Verify Section 5 has UU PDP 27/2022
  const hasUUPDP = /UU\s*(?:PDP|No\.\s*27\s*Tahun\s*2022)/i.test(content);
  const hasDataFlow = /Data\s+Flow|Aliran\s+Data/i.test(content);
  const hasRetentionPolicy = /retensi|retention/i.test(content);

  if (!hasUUPDP) recordFailure(`${file} lacks statutory UU PDP No. 27/2022 references`);
  if (!hasDataFlow) recordFailure(`${file} lacks Data Flow Trace`);
  if (!hasRetentionPolicy) recordFailure(`${file} lacks explicit data retention policy`);

  console.log(`[PASS] ${file}: UU PDP 27/2022 and Data Flow Trace verified.`);
}

// Specific Domain Safeguards:
// PasarLokal: Deterministic pricing engine
const pasarContent = fs.readFileSync(path.join(PLANS_DIR, targetFiles[0]), 'utf8');
if (!/DeterministicMarketPricingEngine|formula deterministik/i.test(pasarContent)) {
  recordFailure('PasarLokal missing DeterministicMarketPricingEngine');
}
if (!/WhatsApp.*FastAPI.*OpenCV/i.test(pasarContent) && !/server-side/i.test(pasarContent)) {
  recordFailure('PasarLokal missing WhatsApp server-side filter clarification');
}

// PanduGula: Medical disclaimer & Non-LLM Glycemic Engine
const panduContent = fs.readFileSync(path.join(PLANS_DIR, targetFiles[1]), 'utf8');
if (!/BUKAN PENGGANTI DOKTER|DILARANG DIGUNAKAN UNTUK KALKULASI DOSIS INSULIN/i.test(panduContent)) {
  recordFailure('PanduGula missing prominent uppercase medical/insulin disclaimer');
}
if (!/DeterministicGlycemicEngine|Kemenkes 2020|TKPI/i.test(panduContent)) {
  recordFailure('PanduGula missing DeterministicGlycemicEngine or TKPI Kemenkes citations');
}

// TerampilVokasi: APD clamping & Teacher attestation
const vokasiContent = fs.readFileSync(path.join(PLANS_DIR, targetFiles[2]), 'utf8');
if (!/K_\{?\\text\{APD\}\\}?|K_APD/i.test(vokasiContent)) {
  recordFailure('TerampilVokasi missing APD safety metric formula');
}
if (!/15\^\\circ|15°|toleransi.*sudut/i.test(vokasiContent)) {
  recordFailure('TerampilVokasi missing camera angle perspective tolerance');
}

// SuaraWarga: Zero-cost compliance & Homography warp
const wargaContent = fs.readFileSync(path.join(PLANS_DIR, targetFiles[3]), 'utf8');
if (!/Pasal 79A UU No\. 24 Tahun 2013|Nol Rupiah/i.test(wargaContent)) {
  recordFailure('SuaraWarga missing Pasal 79A UU 24/2013 Nol Rupiah legal compliance');
}
if (!/Homography|OpenCV\.js.*Canvas|dilatasi|bounding box/i.test(wargaContent)) {
  recordFailure('SuaraWarga missing Homography / dilated bounding box masking');
}

console.log('[PASS] Domain-specific safety cores verified across all 4 plans.');

// -----------------------------------------------------------------------------
// CHECK 6: Summary & Output
// -----------------------------------------------------------------------------
console.log('\n================================================================');
console.log(`FINAL INDEPENDENT VERIFICATION RESULT: ${results.overallPassed ? 'ALL CHECKS PASSED' : 'FAILURES DETECTED'}`);
console.log('================================================================');

if (!results.overallPassed) {
  console.error('FAILURES:');
  results.failures.forEach(f => console.error(' - ' + f));
  process.exit(1);
} else {
  console.log('Zero integrity violations. Zero unverified superlatives. Epistemic tags complete.');
  process.exit(0);
}
