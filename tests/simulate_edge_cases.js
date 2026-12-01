/**
 * simulate_edge_cases.js
 * Empirical proof of failure modes and edge case vulnerabilities:
 * 1. PanduGula: GL Category threshold violation (GL 34.2 vs PERKENI <= 10)
 * 2. TerampilVokasi: Perspective projection error on 3D electrode angle
 * 3. SuaraWarga: Form registration & masking offset risk
 * 4. PasarLokal: WhatsApp client-side OpenCV impossibility
 */

console.log('=== EXPERIMENT 1: PANDUGULA GLYCEMIC LOAD & CATEGORY VIOLATION ===');
function classifyGL(gl) {
  if (gl <= 10.0) return "LOW_SAFE (Hijau)";
  if (gl < 20.0) return "MODERATE_WARNING (Kuning)";
  return "HIGH_DANGER (Merah)";
}

const originalGL = 89.8;
const docClaimedSwappedGL = 34.2;
console.log(`Original Plate GL: ${originalGL} -> Classification: ${classifyGL(originalGL)}`);
console.log(`Doc Claimed Swapped GL: ${docClaimedSwappedGL} -> Classification: ${classifyGL(docClaimedSwappedGL)}`);
console.log(`Doc claims: "jarum gauge seketika turun ke warna Hijau/Kuning (GL 34,2)" and "Zona Hijau Aman (GL 34,2)"`);
if (classifyGL(docClaimedSwappedGL).includes("HIGH_DANGER")) {
  console.log(`[CONFIRMED BUG]: GL 34.2 is classified as HIGH_DANGER (Merah), NOT Hijau/Kuning!`);
}

// Let's also check actual math for swapping:
// Nasi 200g (GL 58.1) -> 100g (GL 29.05) -> reduction = 29.05
// Es Teh Manis (GL 18.0) -> Es Teh Tawar (GL 0) -> reduction = 18.0
// Tambah Sayur Kangkung 100g (GL 0.75) -> addition = 0.75
const actualSwappedGL = 89.8 - 29.05 - 18.0 + 0.75;
console.log(`Actual calculated GL after swapping Es Teh & 1/2 Nasi: ${actualSwappedGL.toFixed(2)}`);
console.log(`Discrepancy with doc claimed 34.2: ${(actualSwappedGL - 34.2).toFixed(2)} GL points!`);


console.log('\n=== EXPERIMENT 2: TERAMPILVOKASI 3D TO 2D PERSPECTIVE DISTORTION ===');
// A welding rod held at true 3D angle theta = 75 deg relative to horizontal workpiece.
// If the camera is at an angle phi relative to the vertical plane of the torch:
// Apparent 2D angle theta_2d = arctan(tan(theta) * cos(phi)) or similar depending on camera viewing angle.
const trueAngleDeg = 75.0; // optimal (70 - 80 deg)
const trueAngleRad = (trueAngleDeg * Math.PI) / 180.0;

console.log(`True 3D electrode angle: ${trueAngleDeg}° (Optimal standard)`);
for (const viewingAzimuthDeg of [0, 15, 30, 45, 60]) {
  const phiRad = (viewingAzimuthDeg * Math.PI) / 180.0;
  // If camera is viewing from an angle phi, horizontal displacement appears foreshortened by cos(phi)
  // or vertical height vs horizontal:
  // tan(apparent) = height / (horizontal * cos(phi)) = tan(true) / cos(phi) -> appears steeper!
  // Or if camera views from the side:
  const apparentAngleRad = Math.atan(Math.tan(trueAngleRad) * Math.cos(phiRad));
  const apparentAngleDeg = (apparentAngleRad * 180.0) / Math.PI;
  const isWithinTolerance = apparentAngleDeg >= 70.0 && apparentAngleDeg <= 80.0;
  console.log(`Camera azimuth ${viewingAzimuthDeg}° -> Apparent 2D angle: ${apparentAngleDeg.toFixed(1)}° -> Within [70°-80°]?: ${isWithinTolerance ? 'YES' : 'NO (PENALIZED!)'}`);
}


console.log('\n=== EXPERIMENT 3: SUARAWARGA CANVAS REGISTRATION & MASKING OFFSET ===');
// A standard F-1.01 form has NIK boxes at [ymin, xmin, ymax, xmax]
// Suppose canonical NIK box is at height 150-180px, width 200-500px in a 1000x1000 normalized grid.
// If the paper is held at a 5-degree tilt or 15px perspective displacement:
const canonicalBox = { ymin: 150, xmin: 200, ymax: 180, xmax: 500 };
const boxHeight = canonicalBox.ymax - canonicalBox.ymin;
const boxWidth = canonicalBox.xmax - canonicalBox.xmin;

// A registration error of just 5% of document height (50px) or tilt of 5 degrees:
const dy = 25; // 2.5% vertical offset due to paper curvature
const maskBox = { ymin: canonicalBox.ymin, xmin: canonicalBox.xmin, ymax: canonicalBox.ymax, xmax: canonicalBox.xmax };
const actualHandwrittenBox = { ymin: canonicalBox.ymin + dy, xmin: canonicalBox.xmin, ymax: canonicalBox.ymax + dy, xmax: canonicalBox.xmax };

// Calculate intersection over union and leaked area:
const overlapYmin = Math.max(maskBox.ymin, actualHandwrittenBox.ymin);
const overlapYmax = Math.min(maskBox.ymax, actualHandwrittenBox.ymax);
const overlapHeight = Math.max(0, overlapYmax - overlapYmin);
const maskedPortion = overlapHeight / boxHeight;
const leakedPortion = 1.0 - maskedPortion;

console.log(`With a modest 25px (2.5%) vertical registration shift on handheld paper:`);
console.log(`- Overlapping masked area: ${(maskedPortion * 100).toFixed(1)}%`);
console.log(`- Leaked unmasked handwritten PII area: ${(leakedPortion * 100).toFixed(1)}%`);
console.log(`[RISK]: If client-side masking uses fixed template coordinates without robust Homography warp, ${(leakedPortion * 100).toFixed(1)}% of handwritten NIK/Name will be exposed in the transmitted image!`);


console.log('\n=== EXPERIMENT 4: PASARLOKAL WHATSAPP CLIENT-SIDE FILTER PARADOX ===');
console.log(`Architecture claims: "PWA/WA Ingestion -> OpenCV Sanity Filter (Client-Side)"`);
console.log(`Physical reality:`);
console.log(`- In PWA: JavaScript/WebAssembly runs in user's browser -> Client-side OpenCV possible.`);
console.log(`- In WhatsApp: User takes photo inside WhatsApp -> Meta CDN -> Webhook payload to server.`);
console.log(`- Client-side code CANNOT execute on WhatsApp app.`);
console.log(`[CONCLUSION]: For WhatsApp users, OpenCV blur/lighting filters MUST run on the backend server before calling Gemini.`);
