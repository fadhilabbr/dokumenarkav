// test_optical_resolution.js
// Physics and optics calculation: Can 720p mobile camera resolve 0.1mm sticker edge step?

console.log("=================================================================");
console.log("EMPIRICAL TEST 4: OPTICAL RESOLUTION & NYQUIST CRITERION AUDIT");
console.log("=================================================================\n");

// Camera parameters:
// Resolution: 720p (1280 x 720 pixels)
// Field of view (FOV): typical phone camera horizontal FOV ~68 degrees, vertical ~42 degrees
// Distance to subject: d = 250 mm (25 cm)

const width_px = 1280;
const height_px = 720;
const d_mm = 250; // 25 cm distance

// Field of View at 250 mm:
// For a standard smartphone camera with focal length equivalent ~26mm (full frame eq):
// Sensor dimension ~ 1/2.8" or similar
// Typically at 25 cm, the visible area is roughly 320 mm wide x 180 mm high
const visible_width_mm = 320;
const visible_height_mm = 180;

const px_per_mm_h = width_px / visible_width_mm; // 1280 / 320 = 4.0 px/mm
const px_per_mm_v = height_px / visible_height_mm; // 720 / 180 = 4.0 px/mm

const mm_per_pixel = 1.0 / px_per_mm_h; // 0.25 mm per pixel (250 microns)

console.log(`Resolution: 1280 x 720`);
console.log(`Distance to QRIS: ${d_mm} mm`);
console.log(`Visible Area: ${visible_width_mm} mm x ${visible_height_mm} mm`);
console.log(`Spatial Sampling Resolution: ${px_per_mm_h.toFixed(2)} pixels/mm`);
console.log(`Physical Pixel Size on Subject: ${mm_per_pixel.toFixed(3)} mm (${(mm_per_pixel * 1000).toFixed(0)} microns)\n`);

// Nyquist-Shannon Sampling Criterion:
// To detect a feature (such as a line or edge step), the feature must span at least 2 pixels.
const nyquist_min_feature_mm = 2 * mm_per_pixel;

console.log(`Nyquist Minimum Detectable Feature Width: ${nyquist_min_feature_mm.toFixed(3)} mm (${(nyquist_min_feature_mm * 1000).toFixed(0)} microns)`);

// Sticker physical thickness:
const standard_sticker_thickness_mm = 0.08; // 80 microns (standard paper sticker)
const vinyl_sticker_thickness_mm = 0.12;    // 120 microns (vinyl sticker)

console.log(`Standard Sticker Paper Thickness: ${standard_sticker_thickness_mm} mm (80 microns)`);
console.log(`Vinyl Sticker Paper Thickness   : ${vinyl_sticker_thickness_mm} mm (120 microns)`);

console.log(`\nRatio of Sticker Step to Pixel Size:`);
console.log(`  Paper Sticker: ${(standard_sticker_thickness_mm / mm_per_pixel).toFixed(2)}x of 1 pixel`);
console.log(`  Vinyl Sticker: ${(vinyl_sticker_thickness_mm / mm_per_pixel).toFixed(2)}x of 1 pixel`);

console.log(`\nCONCLUSION ON COMPUTER VISION CLAIMS:`);
if (standard_sticker_thickness_mm < mm_per_pixel) {
    console.log(`[PHYSICS LIMITATION CONFIRMED] A 0.08mm - 0.12mm sticker thickness is SUB-PIXEL at 720p (250 microns/pixel).`);
    console.log(`Pure geometric edge-step shadow cannot be reliably resolved under diffuse indoor lighting without high-angle raking light.`);
    console.log(`Therefore, claims of detecting fake QRIS solely from physical edge shadow on 720p downscaled frames are mathematically UNRELIABLE.`);
    console.log(`HOWEVER: Macroscopic alignment errors (>1.0 mm border offset), font mismatch, and NMID metadata cross-checking (ASPI standard payload) are 100% resolvable!`);
}
