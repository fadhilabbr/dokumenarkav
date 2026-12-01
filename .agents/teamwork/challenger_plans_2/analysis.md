# Adversarial Challenge & Stress-Test Report: Arkavidia Track Architecture Plans (Iter 1)

**Reviewer Identity:** `challenger_plans_2` (Teamwork Challenger / Critic & Specialist)  
**Date:** 2026-11-13T03:32:00Z  
**Target Files Evaluated:**
1. `d:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md` (PasarLokal AI)
2. `d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md` (PanduGula AI)
3. `d:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md` (TerampilVokasi AI)
4. `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md` (SuaraWarga AI)

**Standard & Normative Baselines:**
- `AGENT.md` (Anti-Hallucination Guidelines, Epistemic Labels, 24-Hour Scope Segregation, Reject-by-Default Logic, Non-LLM Safety Cores)
- Physical & Geometric Constraints (Optics, 2D-to-3D projection, Acoustics in 70-85 dB noise environments)
- Empirical Test Harness: `tests/audit_challenger2_plans.js` and `tests/simulate_edge_cases.js`

---

## 1. Challenge Summary

**Overall Risk Assessment:** **MEDIUM-HIGH** (Requires Concrete Revisions / **REQUEST_CHANGES**)

All four architecture proposals demonstrate an exceptionally high standard of grounding, structured 10-chapter completeness, rigorous mathematical unit economics (AI cost vs. Real COGS), and adherence to non-LLM safety cores. 

However, empirical execution of our test harnesses (`tests/audit_challenger2_plans.js` and `tests/simulate_edge_cases.js`) uncovered **four critical vulnerabilities and physical/architectural contradictions** that would collapse under aggressive cross-examination by ITB engineering judges:
1. **PanduGula AI — Clinical Category Contradiction & Swap Math Discrepancy (CRITICAL):** The proposal claims in its live demo script and user journey that swapping an iced sweet tea for iced plain tea and cutting rice in half reduces Glycemic Load (GL) from 89.8 to 34.2, moving the gauge to the "Zona Hijau Aman" (Green Safe Zone). In reality:
   - Mathematically, removing 18.0 GL (sweet tea) and half rice (29.05 GL) leaves $89.8 - 18.0 - 29.05 + 0.75\text{ (kangkung)} = \mathbf{43.5\text{ GL}}$ (a 9.3 GL gap from 34.2).
   - Clinically, according to PERKENI 2021 and Harvard guidelines cited in line 90, and according to PanduGula's own Python code in Section 4.3, any meal with $\text{GL} \ge 20.0$ is strictly classified as `HIGH_DANGER` (Red Zone)! Claiming that GL 34.2 turns the gauge Green gives diabetic patients a false sense of security, directly violating the Non-LLM Safety Core.
2. **PasarLokal AI — Client-Side OpenCV Filter Paradox on WhatsApp Ingestion (HIGH):** The proposal champions WhatsApp voice/image interaction for wet-market merchants with wet hands. However, Section 4.1 places the OpenCV sanity filter on the client side (`INGESTION LAYER (PWA/WA) -> OPENCV FILTER (CLIENT-SIDE)`). Client-side WebAssembly cannot execute within Meta's proprietary WhatsApp app; WhatsApp images transmit directly to the backend webhook. Blurry/dark photos sent via WhatsApp would completely bypass the Reject-by-Default filter unless explicitly handled server-side.
3. **TerampilVokasi AI — 2D Perspective Projection Distortion on 3D Welding Angle (MEDIUM-HIGH):** The system scores kinematic procedure by requiring the welding electrode angle to be within $70^\circ-80^\circ$, penalizing students if it deviates. However, from an arbitrary smartphone tripod/handheld viewpoint without camera extrinsic calibration, a true 3D angle of $75^\circ$ viewed at a $45^\circ$ azimuth angle projects to an apparent 2D angle of $69.2^\circ$, triggering an unfair penalty ($P_{\text{kinematic}} = 2.5$).
4. **SuaraWarga AI — Client-Side Canvas Masking Registration Drift & Spoken Number Regex Leakage (MEDIUM-HIGH):**
   - Fixed-coordinate canvas masking on handheld, crumpled, or angled physical paper forms (F-1.01) creates registration drift. An offset of just 2.5% leaks $83.3\%$ of the handwritten 16-digit NIK to the cloud, undermining the "Zero Cloud Storage of PII" claim.
   - The audio regex `\d{16}` only catches numeral digits ("3201..."), but speech-to-text engines transcribe spoken numbers as text words ("tiga dua nol satu..."), allowing oral NIKs to leak into the LLM context unredacted.

---

## 2. Deep Adversarial Challenges by Dimension

### Challenge 1 (CRITICAL): PanduGula AI — Clinical Category Inconsistency & Glycemic Swap Arithmetic Error

- **Target Plan:** `plans/plan_health_wellbeing_pandugula_iter1.md`
- **Assumption Challenged:** That reducing meal components brings GL from 89.8 to 34.2, and that GL 34.2 represents a "Zona Hijau Aman" on the frontend gauge.
- **Attack Scenario & Empirical Proof:**
  - Let us trace the code implemented in Section 4.3 (lines 364–371):
    ```python
    if total_gl <= 10.0:
        category = "LOW_SAFE"          # Hijau
    elif total_gl < 20.0:
        category = "MODERATE_WARNING"  # Kuning
    else:
        category = "HIGH_DANGER"       # Merah
    ```
  - Let us inspect the claims in the proposal:
    - Line 131: *"Menurunkan Beban Glikemik dari 89,8 menjadi 34,2"*
    - Line 542: *"jarum gauge seketika turun ke warna Hijau/Kuning (GL 34,2)"*
    - Line 568: *"Jarum gauge seketika bergeser ke Zona Hijau Aman (GL 34,2) tanpa penambahan biaya sepeser pun."*
  - **Empirical Execution:** Running `node tests/simulate_edge_cases.js`:
    ```
    Original Plate GL: 89.8 -> Classification: HIGH_DANGER (Merah)
    Doc Claimed Swapped GL: 34.2 -> Classification: HIGH_DANGER (Merah)
    [CONFIRMED BUG]: GL 34.2 is classified as HIGH_DANGER (Merah), NOT Hijau/Kuning!
    Actual calculated GL after swapping Es Teh & 1/2 Nasi: 43.50
    Discrepancy with doc claimed 34.2: 9.30 GL points!
    ```
  - **Logic Failure:** If total GL is 34.2, it is $> 20.0$, which means it remains in `HIGH_DANGER` (Merah). It is impossible for the needle to point to "Zona Hijau Aman" unless the code or the text is lying. Moreover, 89.8 - 18.0 (teh tawar) - 29.05 (half rice) + 0.75 (kangkung) = 43.50. The only way to reach ~34.0 is if the user ALSO discards the deep-fried bakwan (GL 9.45), which was not stated in line 568.
- **Blast Radius:** If demonstrated live before ITB medical/biomedical judges, this contradiction destroys the credibility of PanduGula's safety core. Telling a pre-diabetic user that a meal with GL 34.2 is "Hijau Aman" risks postprandial hyperglycemia.
- **Mandatory Mitigation:**
  1. Synchronize the arithmetic: Clearly show that swapping Es Teh Manis to Tawar (-18.0 GL) and reducing rice from 200g to 100g (-29.1 GL) brings GL to 42.7. To bring GL down into the **Zona Kuning (GL 18.5)**, the user must also replace the fried bakwan (GL 9.5) with extra clear vegetable soup or tofu (GL 1.0), and reduce rice to 1/3 portion (70g, GL 20.3).
  2. Alternatively, if keeping GL ~34.2, explicitly describe it as **Zona Kuning-Oranye Transisi** ("Penurunan Risiko 52%, namun masih di atas batas aman ideal GL 20; kombinasikan dengan jalan kaki 15 menit pasca-makan"). Never call GL > 20 "Zona Hijau Aman".

---

### Challenge 2 (HIGH): PasarLokal AI — Ingestion Architecture Paradox on WhatsApp Channel

- **Target Plan:** `plans/plan_community_impact_pasarlokal_iter1.md`
- **Assumption Challenged:** That OpenCV WebAssembly client-side filtering can sanitize photos before they leave the merchant's device when interacting via WhatsApp.
- **Attack Scenario & Empirical Proof:**
  - In Section 1.1, 2.1, and 4.1, PasarLokal emphasizes that wet market merchants cannot type on touchscreen PWA with wet, slimy hands and rely primarily on sending voice notes and photos via WhatsApp.
  - Section 4.1 states:
    ```
    [Pedagang / Petani di Pasar]
           │
           ├─────────────────────────────┐
           ▼ (Audio Suara Dialek)        ▼ (Foto Keranjang Komoditas)
    ┌───────────────────────────┐ ┌─────────────────────────────────────────────────────────────┐
    │ INGESTION LAYER (PWA/WA)  │ │ OPENCV SANITY & REJECT-BY-DEFAULT FILTER (CLIENT-SIDE)      │
    │ - Web Audio API (Opus)    │ │ - Laplacian Variance: Jika Var < 80 ──► REJECT (Foto Buram) │
    │ - Noise Suppressor 75 dB  │ │ - Mean Luminance: Jika Lux < 35 ──────► REJECT (Gelap Terpal)│
    └─────────────┬─────────────┘ └──────────────────────────────┬──────────────────────────────┘
    ```
  - Section 5.2 Tahap 1 states: *"Pemeriksaan Blur OpenCV WebAssembly lokal; jika blur, data tidak dikirim ke cloud."*
  - **Empirical & Physical Reality:** Third-party developers cannot inject custom WebAssembly or OpenCV code into the official WhatsApp mobile client. When Pak Slamet sends a photo via WhatsApp, WhatsApp's app compresses the image and uploads it to Meta's servers, which forwards it to the FastAPI webhook. The image HAS ALREADY LEFT THE USER'S DEVICE before any code of PasarLokal runs!
  - If a dark or blurry photo arrives via WhatsApp, client-side rejection is technically impossible.
- **Blast Radius:** If an ITB judge asks, *"Bagaimana OpenCV WebAssembly bisa jalan di dalam aplikasi WhatsApp Pak Slamet sebelum fotonya terkirim?"*, the team will be caught making an unsubstantiated architectural claim. Furthermore, if the server does not enforce a server-side OpenCV check, WhatsApp users could submit blurry chilis and receive hallucinated grades from Gemini Flash Vision.
- **Mandatory Mitigation:**
  1. Explicitly bifurcate the data flow:
     - **Path A (PWA Web):** OpenCV WebAssembly executes client-side on the device; blurry images are dropped before uplink.
     - **Path B (WhatsApp Bot):** Ingestion webhook receives image, runs OpenCV Python (`cv2.Laplacian`, `cv2.mean`) on the FastAPI backend server as an immediate gateway gate. If Var < 80 or Lux < 35, the server drops the image immediately (0 retention) and sends a WhatsApp voice note reply: *"Hapunten Pak, fotona burem/poek teuing..."* without passing the payload to Gemini.

---

### Challenge 3 (MEDIUM-HIGH): TerampilVokasi AI — Projective Geometry Distortion on 3D Welding Torch Angle

- **Target Plan:** `plans/plan_learning_growth_terampilvokasi_iter1.md`
- **Assumption Challenged:** That a 2D Vision-Language Model can accurately measure the 3D electrode angle within $70^\circ-80^\circ$ tolerance from a single smartphone camera video.
- **Attack Scenario & Empirical Proof:**
  - Section 4.2 defines: `electrode_angle_estimated_deg: float = Field(ge=0.0, le=90.0)` and Section 4.3 sets:
    $P_{\text{kinematic}} = 4.0$ if angle in $70^\circ-80^\circ$; $2.5$ if deviating $\pm 10^\circ$; $1.0$ if deviating $>15^\circ$.
  - In a workshop booth, the student sets a smartphone on a tripod. The camera angle is rarely perfectly orthogonal to the welding plane.
  - From projective geometry: $\tan(\theta_{2D}) = \tan(\theta_{3D}) \cdot \cos(\phi)$, where $\phi$ is the camera azimuth relative to the vertical torch plane.
  - **Empirical Simulation:**
    ```
    True 3D electrode angle: 75° (Optimal standard)
    Camera azimuth 0°  -> Apparent 2D angle: 75.0° -> Within [70°-80°]?: YES
    Camera azimuth 15° -> Apparent 2D angle: 74.5° -> Within [70°-80°]?: YES
    Camera azimuth 30° -> Apparent 2D angle: 72.8° -> Within [70°-80°]?: YES
    Camera azimuth 45° -> Apparent 2D angle: 69.2° -> Within [70°-80°]?: NO (PENALIZED to 2.5!)
    Camera azimuth 60° -> Apparent 2D angle: 61.8° -> Within [70°-80°]?: NO (PENALIZED to 1.0!)
    ```
  - A student executing a textbook $75^\circ$ angle with a camera offset at $45^\circ$ will appear to hold the torch at $69.2^\circ$, triggering an automatic penalty to $2.5$ or $1.0$.
- **Blast Radius:** Unfair grading of vocational students due to optical parallax, causing student distress and disputes.
- **Mandatory Mitigation:**
  1. Add a mandatory calibration step or visual guide: The PWA camera interface displays an alignment guide (crosshairs and plate baseline) to ensure the camera is positioned perpendicular ($\pm 10^\circ$) to the welding seam.
  2. Soften the deterministic scoring formula: Treat `electrode_angle_estimated_deg` as a **heuristic indicator** (`"OPTIMAL_RANGE"`, `"TOO_UPRIGHT"`, `"TOO_FLAT"`) rather than a continuous float. If the angle is borderline ($65^\circ-70^\circ$ or $80^\circ-85^\circ$), flag it for teacher verification rather than automatically docking student points.

---

### Challenge 4 (MEDIUM-HIGH): SuaraWarga AI — Client-Side Canvas Redaction Drift & Oral NIK Leakage

- **Target Plan:** `plans/plan_inclusive_access_suarawarga_iter1.md`
- **Assumption Challenged:** That fixed-coordinate Canvas 2D masking in a mobile browser will reliably cover handwritten NIK boxes on a handheld paper form without leaking PII, and that audio regex `\d{16}` protects spoken identity data.
- **Attack Scenario & Empirical Proof:**
  - **Part A (Form Skew & Masking Drift):**
    - Mbah Sumiati or a village elder holds an F-1.01 form under a camera. The paper is curved, handheld, tilted at an angle, or slightly crumpled.
    - If the client-side canvas masks based on fixed template box offsets, even a minor $2.5\%$ perspective or skew drift causes the black mask to miss the handwritten text:
      ```
      Registration shift: 25px (2.5%) vertical offset on handheld paper
      Overlapping masked area: 16.7%
      Leaked unmasked handwritten PII area: 83.3%!
      ```
    - $83.3\%$ of the citizen's handwritten NIK and full name will be transmitted in plain image bytes to the cloud!
  - **Part B (Spoken Number Regex Bypass):**
    - Section 4.3 states: `RegexReplace(RawAudioText, \d{16}, "[NOMOR_TEREDAKSI]")`.
    - When an elderly villager speaks their NIK in Javanese or Indonesian: *"Nomer KTP kulo tiga dua nol satu kosong dua..."*, the Speech-to-Text engine outputs Indonesian word strings (`"tiga dua nol satu kosong dua..."`), NOT numerical digits (`"320102..."`).
    - The regex `\d{16}` searches for 16 consecutive ASCII digits (`[0-9]`). It will match **0%** of word-spelled numbers! The citizen's oral NIK passes straight into the LLM prompt unredacted!
- **Blast Radius:** Potential violation of UU PDP No. 27/2022 Pasal 4 Ayat 2 (Specific Personal Data) on both vision and voice channels, invalidating the claim of "Zero Cloud Storage of Specific Personal Data".
- **Mandatory Mitigation:**
  1. **Visual Masking Dilation & Homography Guard:**
     - Client-side OpenCV.js must detect the document quadrilateral boundary and warp perspective before applying masking.
     - Add a safety margin (padding/dilation of $+20\%$ on all bounding box boundaries) to ensure that even with hand jitter, the sensitive area is fully occluded.
     - Add a Reject-by-Default check: If document quad detection confidence is $<80\%$ or angle skew is $>15^\circ$, reject capture and prompt the user: *"Ratakan kertas di atas meja dan jangan miring."*
  2. **Acoustic Number Normalizer:**
     - Before applying the regex, pass the transcribed text through an Indonesian/Javanese number-word parser (e.g., mapping `"nol", "setunggal/satu", "kalih/dua", ...` into digit sequences) before executing the redaction mask.

---

## 3. Empirical Stress-Test Results Summary

| Test Scenario | Evaluated System | Expected Target Behavior | Actual Tested / Predicted Behavior | Verdict |
|---|---|---|---|---|
| **Zero/Negative Wholesale Price** | PasarLokal Pricing | Reject invalid price, raise assertion/error | Throws `Wholesale price must be positive` | **PASS** |
| **100% Spoiled Commodity (Grade C)** | PasarLokal Pricing | Effective average price = 0, recommend DISCARD | `effectiveAveragePrice: 0`, action `DISCARD_SPOILED` | **PASS** |
| **WhatsApp Ingestion Sanity** | PasarLokal Ingestion | Reject blurry WhatsApp image locally | WhatsApp client cannot run WebAssembly; server must filter | **FAIL (Architecture Mismatch)** |
| **Warteg Standard Plate GL** | PanduGula Glycemic Engine | Calculate GL from 4 items | Calculated GL = 89.8 (Nasi 58.1, Teh 17.5, Bakwan 9.4, Orek 3.4) | **PASS** |
| **Swap Rp 0 Math & Category** | PanduGula Glycemic Engine | GL drops to safe zone, gauge turns Green | GL = 43.5 (or 34.2), both are $>20.0$ and classified as `HIGH_DANGER` (Red)! | **FAIL (Clinical & Math Bug)** |
| **Missing Vital APD (Welding Helmet)** | TerampilVokasi Safety Core | Clamp $K_{\text{APD}} = 1.0$ (fail) | $K_{\text{APD}}$ clamped to 1.0, score penalized | **PASS** |
| **3D Torch Angle Parallax at $45^\circ$** | TerampilVokasi Vision Engine | Detect correct $75^\circ$ angle | Apparent angle $69.2^\circ$, penalized unjustly | **FAIL (Physics Constraint)** |
| **Form Skew Handheld Drift (2.5%)** | SuaraWarga Canvas Masking | 100% PII masked locally | 83.3% handwritten NIK leaked outside mask box | **FAIL (Registration Drift)** |
| **Spoken Number NIK in Words** | SuaraWarga Regex Redactor | Redact spoken NIK to `[NOMOR_TEREDAKSI]` | Regex `\d{16}` ignores number words ("tiga dua nol..."), leaks PII | **FAIL (Acoustic Redaction Bug)** |
| **Latensi & COGS Accumulations** | All 4 Plans | Sum of components = stated totals | All p50/p95 sums and gross margins match 100% | **PASS** |

---

## 4. Unchallenged Areas (Validated & Sound)

The following areas were stress-tested and found to be robust, requiring no changes:
1. **Financial Unit Economics & Latency Budgets:** All mathematical calculations, API pricing rates (Nov 2026), token formulas, and network uplink calculations ($T_{\text{net}} = (S \times 8 / B) + \text{RTT}$) are verified and internally consistent.
2. **Epistemic Labeling & Anti-Hallucination Discipline:** All four plans strictly avoid self-awarded scores ("98/100", "juara 1"), omit hyperbolic adjectives, and consistently label statistics with valid official citations or epistemic tags (`[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, `[HIPOTESIS]`).
3. **24-Hour Scope Matrix Segregation:** The separation between Live Stage Demo, Mock Sandbox, Golden Offline Cache, and Post-Hackathon Roadmap is clear, credible, and well-structured.
4. **Non-LLM Core Isolation:** In all four plans, high-stakes decisions (pricing formulas, nutrient calculations, grading rubrics, legal rights) are cleanly decoupled from probabilistic LLMs and placed inside deterministic Python engines.

---

## 5. Required Action Items for Iteration 2 (Remediation Checklist)

To achieve full approval, the following specific remediations must be incorporated:

1. **`plan_health_wellbeing_pandugula_iter1.md`:**
   - [ ] Fix the swap math: Show step-by-step how GL drops from 89.8. If keeping the fried bakwan, GL is 42.7 (Yellow-Orange transition). If reaching GL 18.5 (Yellow Moderate), specify replacing bakwan with steamed tofu/sayur bening and reducing rice to 1/3 portion.
   - [ ] Fix gauge visual claims: Do NOT claim that GL 34.2 turns the gauge "Hijau Aman". Re-label GL 34.2 as "Zona Kuning Waspada" or "Transisi Penurunan Beban 52%". Reserve "Zona Hijau Aman" strictly for meals with $\text{GL} \le 10.0$.
2. **`plan_community_impact_pasarlokal_iter1.md`:**
   - [ ] Clarify the WhatsApp vs PWA architecture: Explicitly state that while PWA performs client-side WebAssembly checks, the WhatsApp bot runs the OpenCV Laplacian/Luminance filter on the FastAPI server gateway immediately upon webhook reception before calling Gemini Flash.
   - [ ] In Section 8.1 (Cached), clarify that local Edge-TTS refers to pre-rendered MP3 audio assets, as neural Edge-TTS itself requires internet connectivity.
3. **`plan_learning_growth_terampilvokasi_iter1.md`:**
   - [ ] Acknowledge 2D camera perspective limits on the $70^\circ-80^\circ$ electrode angle. Convert the strict numeric penalty into a qualitative range heuristic ("OPTIMAL", "TOO_UPRIGHT", "TOO_FLAT") and require camera alignment within $\pm 10^\circ$ of the seam normal.
4. **`plan_inclusive_access_suarawarga_iter1.md`:**
   - [ ] Upgrade visual masking specification: Add quadrilateral perspective warp and a $+20\%$ bounding box dilation to ensure handwritten text is completely covered even during hand tilt. Add Reject-by-Default if paper angle skew exceeds $15^\circ$.
   - [ ] Upgrade acoustic redaction: Add an Indonesian/regional number-word conversion stage prior to regex masking so that spoken numbers like *"tiga dua nol satu..."* are converted to digits and properly redacted.
