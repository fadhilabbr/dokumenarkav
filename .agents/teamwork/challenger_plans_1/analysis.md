# ADVERSARIAL STRESS-TEST & EMPIRICAL CHALLENGE REPORT
**Target Files:**
1. `d:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md`
2. `d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md`
3. `d:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md`
4. `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md`

**Auditor:** `challenger_plans_1` (teamwork_challenger: critic, specialist)  
**Date:** 2026-11-12T20:30:00Z  
**Verification Harness:** `d:\projects_vsssl\ARKAVIDIA\tests\stress_test_challenger_plans.js`  
**Automated Result:** 47 PASSED | 6 FAILED | 2 WARNINGS  

---

## 1. Challenge Summary

**Overall Risk Assessment: HIGH**

While the core foundational unit economics (token pricing benchmarks for Google Gemini 1.5 Flash at $0.075 input / $0.30 output per 1M tokens, OpenAI Whisper-1 at $0.006/min, and Bank Indonesia exchange rate at Rp 16,000/USD) were rigorously cited, several mathematical discrepancies, omissions, and rule violations were identified under adversarial stress-testing:

1. **CRITICAL / HIGH (Double-Counting & Mislabeled COGS in SuaraWarga Table 7.3):** The row `Beban Pokok COGS AI (STT + LLM)` was calculated using Rp 235.00/session (which already represents Total COGS including Server and Ops), rather than pure AI COGS (Rp 194.95/session). This inflated Year 1 AI costs by Rp 1,922,400 (and Year 3 by Rp 45,657,000) while double-counting separate server and operational rows.
2. **HIGH (Omission of Downlink Network Transmission in PanduGula Latency Budget):** In direct violation of `AGENT.md Section 5 Rule 5`, PanduGula's critical path formula and table jump straight from backend reasoning to client rendering without accounting for downlink network transmission.
3. **HIGH (Arithmetic Inconsistencies in SuaraWarga Table 6.1 Field Variations):** In the field connectivity table, Row 1 (WiFi) and Row 3 (3G) contain arbitrary end-to-end totals (+490 ms unexplained jump on 3G and -80 ms unexplained shift on WiFi) that contradict the baseline p50 calculation and formula.
4. **MEDIUM (Year 1 Revenue Calculation Violating AGENT.md Section 5 Rule 4 in TerampilVokasi & SuaraWarga):** Both proposals calculated Year 1 revenue by multiplying end-of-year user totals directly by 12 months, rather than modeling gradual cohort ramp-up.
5. **MEDIUM (LaTeX Notation and Unit Contradiction in TerampilVokasi Latency Equation):** Section 6.1 defines $S$ as kilobits yet multiplies $S \times 8$, while omitting the $\times 1.000$ millisecond conversion factor in the formal equation.
6. **LOW (Minor Truncation Differences in PasarLokal & PanduGula Gemini Token Conversions):** Truncating intermediate USD amounts to 5 decimal places causes ~Rp 0.02 - Rp 0.03 rounding discrepancies compared to full floating-point precision.

---

## 2. Granular Challenges & Attack Scenarios

### Challenge 1: Double-Counting of Server & Ops in Multi-Year AI COGS (SuaraWarga AI)
- **Severity:** HIGH / CRITICAL
- **File & Location:** `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md`, Section 7.3, Table lines 520–531.
- **Assumption Challenged:** The table claims the row `Beban Pokok COGS AI (STT + LLM)` represents the cost of STT and LLM tokens across projected sessions (48,000 in Year 1, 336,000 in Year 2, 1,140,000 in Year 3).
- **Attack Scenario:**
  - In Section 7.1 line 479, pure AI cost is: $C_{\text{AI}} = \text{Rp } 192,00\text{ (Whisper)} + \text{Rp } 2,95\text{ (Gemini Flash)} = \mathbf{Rp\ 194,95\text{ / session}}$.
  - In Section 7.2 lines 489–494, total real COGS is: $194,95\text{ (AI)} + 25,00\text{ (Server)} + 15,00\text{ (Ops)} = \mathbf{Rp\ 234,95\text{ (~Rp 235,00) / session}}$.
  - In Table 7.3 line 527:
    - Year 1: $48.000 \times \text{Rp } 235,00 = \mathbf{Rp\ 11.280.000}$.
    - Year 2: $336.000 \times \text{Rp } 235,00 = \mathbf{Rp\ 78.960.000}$.
    - Year 3: $1.140.000 \times \text{Rp } 235,00 = \mathbf{Rp\ 267.900.000}$.
  - The table used the **Total COGS rate (Rp 235)** instead of the **pure AI rate (Rp 194.95)**.
  - Furthermore, lines 528 and 529 subtract:
    - `Beban Server Cloud & WebRTC`: Rp 8.400.000 (Y1), Rp 36.000.000 (Y2), Rp 95.000.000 (Y3).
    - `Beban Operasional Lapangan & Training`: Rp 45.000.000 (Y1), Rp 240.000.000 (Y2), Rp 650.000.000 (Y3).
  - This results in double-counting of server and operational costs: they are charged once on a per-session basis within the mislabeled AI row, and charged a second time as dedicated operational lines.
- **Blast Radius:** If a judge divides Rp 11,280,000 by 48,000 sessions, they get Rp 235, which immediately contradicts the AI cost of Rp 194.95 stated in Section 7.1. Overcounting pure AI COGS by Rp 1.92M (Y1), Rp 13.46M (Y2), and Rp 45.66M (Y3) damages financial credibility.
- **Remediation / Mitigation:**
  - Option A: Re-label row 527 to `Beban Pokok COGS Variabel per Sesi (AI + Server + Ops Lokal)` at Rp 235/session, and adjust fixed lines 528-529 to represent only enterprise fixed overhead.
  - Option B (Recommended): Calculate pure AI COGS using Rp 194.95:
    - Year 1 (48,000 sessions): $48.000 \times 194,95 = \mathbf{Rp\ 9.357.600}$.
    - Year 2 (336,000 sessions): $336.000 \times 194,95 = \mathbf{Rp\ 65.503.200}$.
    - Year 3 (1,140,000 sessions): $1.140.000 \times 194,95 = \mathbf{Rp\ 222.243.000}$.
    - Re-sum EBITDA: Year 1 EBITDA increases from Rp 115.32M to Rp 117.24M (65.1%); Year 2 increases to Rp 748.50M (68.7%); Year 3 increases to Rp 2.483B (72.0%).

---

### Challenge 2: Omission of Network Downlink in Latency Budget (PanduGula AI)
- **Severity:** HIGH
- **File & Location:** `d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md`, Section 6.1, lines 444–460.
- **Assumption Challenged:** The critical path end-to-end latency formula assumes no network transmission is required to deliver the inference payload from cloud backend to mobile client:
  $$T_{\text{E2E}} = T_{\text{blur}} + T_{\text{comp}} + T_{\text{uplink}} + T_{\text{VLM}} + T_{\text{TKPI}} + T_{\text{reason}} + T_{\text{render}}$$
- **Attack Scenario:**
  - `AGENT.md` Section 5 Rule 5 mandates:
    > "Angka latensi harus memuat semua komponen jalur kritis (unggah, STT, LLM, TTS, jaringan) dan menyebut p50/p95 bila ada. Anggaran yang menghilangkan satu tahap adalah anggaran yang salah."
  - In PanduGula AI, the backend produces a structured JSON output (bounding boxes, TKPI nutrients, Glycemic Load score, dietary substitution text).
  - This JSON payload (~2 KB) must travel over cellular network from backend server to client before React DOM can render the visual gauge.
  - On a 4G connection with $B = 6.000\text{ kbps}$ and $\text{RTT} = 70\text{ ms}$:
    $$T_{\text{downlink}} = \left( \frac{2 \times 8}{6.000} \times 1.000 \right) + 70\text{ ms} = 2,67\text{ ms} + 70\text{ ms} \approx 73\text{ ms (p50)}, \quad 130\text{ ms (p95)}$$
  - Omitting this stage makes the critical path incomplete.
- **Blast Radius:** Violates the explicit anti-hallucination rule in `AGENT.md`. Technical reviewers at ITB will notice that the mobile client magically renders data without receiving it from the server.
- **Remediation / Mitigation:**
  - Add Stage 7: `Downlink JSON Respons (~2 KB)` with Target p50 = 75 ms, Ambang p95 = 130 ms.
  - Rename current Stage 7 to Stage 8: `Rendering Frontend Gauge` (p50 = 80 ms, p95 = 120 ms).
  - Update Total Akumulasi Latensi:
    - New p50 = $1.640 + 75 = \mathbf{1.715\text{ ms}}$ (remains well under the 2,000 ms threshold).
    - New p95 = $2.515 + 130 = \mathbf{2.645\text{ ms}}$.
  - Update formula:
    $$T_{\text{E2E}} = T_{\text{blur}} + T_{\text{comp}} + T_{\text{uplink}} + T_{\text{VLM}} + T_{\text{TKPI}} + T_{\text{reason}} + T_{\text{downlink}} + T_{\text{render}}$$

---

### Challenge 3: Inconsistent Latency Variations across Field Networks (SuaraWarga AI)
- **Severity:** HIGH
- **File & Location:** `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md`, Section 6.1, lines 443–451, Table *Variasi Latensi Berdasarkan Konektivitas Sinyal Pedesaan*.
- **Assumption Challenged:** The table claims to vary only the uplink network profile while holding non-network pipeline stages constant at baseline p50 ($1.833 - 208 = 1.625\text{ ms}$).
- **Attack Scenario:**
  - **Baseline p50:** $T_{\text{uplink}} = 208\text{ ms}$, Total E2E = $1.833\text{ ms}$. Non-uplink latency sum = $1.625\text{ ms}$.
  - **Row 2 (4G 2.5 Mbps, RTT 70 ms):**
    $T_{\text{uplink}} = 147\text{ ms}$.
    Total E2E = $1.625 + 147 = \mathbf{1.772\text{ ms}}$. Matches table perfectly!
  - **Row 1 (WiFi Desa 5 Mbps, RTT 40 ms):**
    $T_{\text{uplink}} = (192 / 5000) \times 1000 + 40 = 38.4 + 40 = 78.4 \approx 78\text{ ms}$.
    If non-uplink sum is $1.625\text{ ms}$, Total E2E should be $1.625 + 78 = \mathbf{1.703\text{ ms}}$.
    The table claims **1.623 ms** ($80\text{ ms}$ lower). No explanation is given for where the 80 ms reduction occurred.
  - **Row 3 (Seluler 3G 800 kbps, RTT 150 ms):**
    $T_{\text{uplink}} = (192 / 800) \times 1000 + 150 = 240 + 150 = 390\text{ ms}$.
    If non-uplink sum is $1.625\text{ ms}$, Total E2E should be $1.625 + 390 = \mathbf{2.015\text{ ms}}$.
    The table claims **2.505 ms** ($490\text{ ms}$ higher!).
- **Blast Radius:** Inconsistent mathematical methodology between rows. If downlink also degrades on 3G and improves on WiFi, the table MUST provide columns for both $T_{\text{uplink}}$ and $T_{\text{downlink}}$ and define the math explicitly. As written, Rows 1 and 3 fail mathematical verification against Row 2.
- **Remediation / Mitigation:**
  - Either adjust Total Latensi Respons E2E to follow strict uplink delta:
    - Row 1 (WiFi): $1.703\text{ ms (~1,7 d)}$.
    - Row 2 (4G): $1.772\text{ ms (~1,8 d)}$.
    - Row 3 (3G): $2.015\text{ ms (~2,0 d)}$.
  - OR, if Downlink audio buffer is also varied:
    - Add column `Latensi Downlink (T_downlink)`:
      - WiFi (5 Mbps, RTT 40 ms): $T_{\text{downlink}} = 30\text{ ms}$ $\to$ Total = $1.623\text{ ms}$.
      - 4G (2.5 Mbps, RTT 70 ms): $T_{\text{downlink}} = 110\text{ ms}$ $\to$ Total = $1.772\text{ ms}$.
      - 3G (800 kbps, RTT 150 ms): $T_{\text{downlink}} = 600\text{ ms}$ $\to$ Total = $2.505\text{ ms}$.
    - State the mathematical relation explicitly in the text.

---

### Challenge 4: Year 1 Revenue Multiplication Flaw violating AGENT.md (TerampilVokasi AI & SuaraWarga AI)
- **Severity:** MEDIUM
- **Files & Locations:**
  - `plan_learning_growth_terampilvokasi_iter1.md`, line 521.
  - `plan_inclusive_access_suarawarga_iter1.md`, line 524.
- **Assumption Challenged:** Year 1 revenue assumes 100% of the Year 1 target user cohort pays for all 12 months from January 1.
- **Attack Scenario:**
  - `AGENT.md` Section 5 Rule 4 states:
    > "4. Pendapatan tahun pertama harus mencerminkan pertumbuhan bertahap, bukan jumlah pengguna akhir tahun × 12 bulan."
  - In TerampilVokasi line 521:
    `Pendapatan UMKM Loker (Rp 49 rb/bln): 65 Bengkel Lokal -> Rp 38.220.000`
    Formula used: $65 \times 49.000 \times 12 = 38.220.000$.
  - In SuaraWarga line 524:
    `Pendapatan Desa (Rp 250 rb/bln/desa): 40 Desa -> Rp 120.000.000`
    Formula used: $40 \times 250.000 \times 12 = 120.000.000$.
- **Blast Radius:** Directly violates guideline checklist. A savvy judge will point out that a pilot startup cannot launch on Day 1 with 40 paying villages or 65 paying workshops already onboarded.
- **Remediation / Mitigation:**
  - Add explicit note or model quarterly adoption ramp-up:
    - e.g., For SuaraWarga Year 1: Q1 (10 desa), Q2 (20 desa), Q3 (30 desa), Q4 (40 desa) $\to$ average 25 active desa $\times 12$ months $\times \text{Rp } 250.000 = \text{Rp } 75.000.000$, OR explicitly label the row `[ASUMSI: Target Run-Rate Akhir Tahun / Kontrak Institusi Tahunan di Muka (Upfront Annual Contract)]`.
    - If institutional B2G contracts are billed annually in advance (Dana Desa / BOSP), explicitly state: *"Menggunakan model kontrak langganan tahunan di muka (upfront annual subscription) sesuai siklus pencairan APBDes / BOSP, bukan cicilan bulanan."* This transforms the mathematical assumption into a valid contractual justification.

---

### Challenge 5: Formula Notation & Unit Ambiguity in Latency Equation (TerampilVokasi AI)
- **Severity:** LOW / MEDIUM
- **File & Location:** `d:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md`, Section 6.1, lines 422–428.
- **Assumption Challenged:** Mathematical consistency between variable definition and formula.
- **Attack Scenario:**
  - Line 423 writes:
    $$T_{\text{net}} = \left( \frac{S \times 8}{B} \right) + \text{RTT}$$
  - Line 424 states:
    `Di mana S adalah ukuran payload (dalam kilobit)...`
  - If $S$ is already in kilobits ($14.400\text{ kbit}$), multiplying by 8 yields $115.200$, which is erroneous.
  - Furthermore, $(S \times 8 / B)$ evaluates to seconds ($14.400 / 4.000 = 3,6\text{ seconds}$), while $\text{RTT}$ is in milliseconds ($75\text{ ms}$). Adding seconds directly to milliseconds without $\times 1.000$ is dimensionally invalid.
  - Line 427 performs the calculation correctly:
    $$T_{\text{uplink}} = \left( \frac{14.400}{4.000} \times 1.000 \right) + 75\text{ ms} = 3.675\text{ ms}$$
- **Blast Radius:** An alert engineering judge checking the LaTeX formula will spot the dimensional mismatch between seconds and milliseconds and the double bit multiplication.
- **Remediation / Mitigation:**
  - Update line 423 to match PasarLokal's correct formula:
    $$T_{\text{net}} = \left( \frac{S \times 8}{B} \times 1.000 \right) + \text{RTT}$$
  - Update line 424 to: `Di mana S adalah ukuran payload dalam Kilobyte (KB)...`

---

## 3. Stress-Test Results Matrix

| Proposal | Test Case ID | Description | Formula / Benchmark | Expected | Actual | Verdict |
|---|---|---|---|---|---|---|
| **PasarLokal AI** | `P1_WHISPER_IDR` | Whisper STT Monthly Cost | $16\text{ min} \times \$0,006 \times 16.000$ | Rp 1.536,00 | Rp 1.536,00 | **PASS** |
| **PasarLokal AI** | `P1_GEMINI_ROUNDING` | Gemini Flash Input+Output Cost | $(0,05148 \times 0,075 + 0,0072 \times 0,30) \times 16.000$ | Rp 96,336 | Rp 96,32 | **PASS (WARN)** |
| **PasarLokal AI** | `P1_AI_SUBTOTAL` | Pure AI Subtotal per User | $1.536 + 96,32$ | Rp 1.632,32 | Rp 1.632,32 | **PASS** |
| **PasarLokal AI** | `P1_REAL_COGS` | Real COGS Summation | $1.632,32 + 4.800 + 105 + 768 + 500$ | Rp 7.805,32 | Rp 7.805,32 | **PASS** |
| **PasarLokal AI** | `P1_GROSS_MARGIN` | True Gross Margin | $(15.000 - 7.805,32) / 15.000$ | 47,96% | 47,96% | **PASS** |
| **PasarLokal AI** | `P1_LATENCY_P50` | Critical Path p50 Sum | $\sum_{i=1}^{8} T_i$ | 1.595 ms | 1.595 ms | **PASS** |
| **PasarLokal AI** | `P1_LATENCY_P95` | Critical Path p95 Sum | $\sum_{i=1}^{8} T_i$ | 2.440 ms | 2.440 ms | **PASS** |
| **PanduGula AI** | `P2_GEMINI_ROUNDING` | Gemini Flash Vision Monthly Cost | $0,02322 \times \$0,075 \times 16.000$ | Rp 27,864 | Rp 27,84 | **PASS (WARN)** |
| **PanduGula AI** | `P2_MINI_IDR` | gpt-4o-mini Monthly Cost | $(0,036 \times 0,15 + 0,0072 \times 0,60) \times 16.000$ | Rp 155,52 | Rp 155,52 | **PASS** |
| **PanduGula AI** | `P2_AI_SUBTOTAL` | Pure AI Subtotal per User | $27,84 + 155,52$ | Rp 183,36 | Rp 183,36 | **PASS** |
| **PanduGula AI** | `P2_REAL_COGS` | Real COGS Summation | $183,36 + 3.200 + 133 + 500 + 1.000$ | Rp 5.016,36 | Rp 5.016,36 | **PASS** |
| **PanduGula AI** | `P2_GROSS_MARGIN` | True Gross Margin | $(19.000 - 5.016,36) / 19.000$ | 73,60% | 73,60% | **PASS** |
| **PanduGula AI** | `P2_LATENCY_P50` | Critical Path p50 Sum | $\sum_{i=1}^{7} T_i$ | 1.640 ms | 1.640 ms | **PASS** |
| **PanduGula AI** | `P2_LATENCY_P95` | Critical Path p95 Sum | $\sum_{i=1}^{7} T_i$ | 2.515 ms | 2.515 ms | **PASS** |
| **PanduGula AI** | `P2_DOWNLINK_REQ` | Critical Path Completeness | Explicit Downlink Stage in Budget | Present | **OMITTED** | **FAIL** |
| **TerampilVokasi AI** | `P3_VLM_IDR` | Gemini Flash VLM Cost / Video | $\$0,00048525 \times 16.000$ | Rp 7,764 | Rp 7,76 | **PASS** |
| **TerampilVokasi AI** | `P3_R2_IDR` | Cloudflare R2 Storage / Video | $0,008 \times \$0,015 \times 16.000$ | Rp 1,92 | Rp 1,92 | **PASS** |
| **TerampilVokasi AI** | `P3_REAL_COGS` | Real COGS / Evaluation | $7,76 + 1,92 + 7,00 + 5,00$ | Rp 21,68 | Rp 21,68 | **PASS** |
| **TerampilVokasi AI** | `P3_ANNUAL_COGS` | Annual COGS / Student | $12 \times \text{Rp } 21,68$ | Rp 260,16 | Rp 260,16 | **PASS** |
| **TerampilVokasi AI** | `P3_GROSS_MARGIN` | True Gross Margin | $(7.500 - 260,16) / 7.500$ | 96,53% | 96,53% | **PASS** |
| **TerampilVokasi AI** | `P3_LATENCY_P50` | Critical Path p50 Sum | $\sum_{i=1}^{7} T_i$ | 6.135 ms | 6.135 ms | **PASS** |
| **TerampilVokasi AI** | `P3_LATENCY_P95` | Critical Path p95 Sum | $\sum_{i=1}^{7} T_i$ | 9.400 ms | 9.400 ms | **PASS** |
| **TerampilVokasi AI** | `P3_FORMULA_NOTATION`| Latency Formula Units | $S$ unit & $\times 1000$ conversion | Accurate | Notation Mismatch | **FAIL (WARN)** |
| **TerampilVokasi AI** | `P3_RAMPUP_Y1` | Year 1 Revenue Ramp-up | AGENT.md Section 5 Rule 4 | Gradual ramp | Full 12 mo mult | **FAIL** |
| **TerampilVokasi AI** | `P3_COGS_PROFORMA`| Pro-Forma COGS Consistency | Pure AI+Storage vs Table row | Rp 116,16/yr | Rp 312,00/yr | **FAIL (WARN)** |
| **SuaraWarga AI** | `P4_WHISPER_IDR` | Whisper STT Cost / Session | $2\text{ min} \times \$0,006 \times 16.000$ | Rp 192,00 | Rp 192,00 | **PASS** |
| **SuaraWarga AI** | `P4_GEMINI_IDR` | Gemini Flash Cost / Session | $\$0,00018435 \times 16.000$ | Rp 2,9496 | Rp 2,95 | **PASS** |
| **SuaraWarga AI** | `P4_AI_SUBTOTAL` | Pure AI Subtotal / Session | $192,00 + 2,95$ | Rp 194,95 | Rp 194,95 | **PASS** |
| **SuaraWarga AI** | `P4_REAL_COGS` | Real COGS / Session | $194,95 + 25,00 + 15,00$ | Rp 234,95 | Rp 234,95 | **PASS** |
| **SuaraWarga AI** | `P4_GROSS_MARGIN` | True Gross Margin | $(250.000 - 23.495) / 250.000$ | 90,60% | 90,60% | **PASS** |
| **SuaraWarga AI** | `P4_LATENCY_P50` | Critical Path p50 Sum | $\sum_{i=1}^{7} T_i$ | 1.833 ms | 1.833 ms | **PASS** |
| **SuaraWarga AI** | `P4_LATENCY_P95` | Critical Path p95 Sum | $\sum_{i=1}^{7} T_i$ | 3.200 ms | 3.200 ms | **PASS** |
| **SuaraWarga AI** | `P4_LATENCY_WIFI` | Table 6.1 Row 1 Total Latency | $1.833 - (208 - 78)$ | 1.703 ms | 1.623 ms | **FAIL** |
| **SuaraWarga AI** | `P4_LATENCY_3G` | Table 6.1 Row 3 Total Latency | $1.833 + (390 - 208)$ | 2.015 ms | 2.505 ms | **FAIL** |
| **SuaraWarga AI** | `P4_RAMPUP_Y1` | Year 1 Revenue Ramp-up | AGENT.md Section 5 Rule 4 | Gradual ramp | Full 12 mo mult | **FAIL** |
| **SuaraWarga AI** | `P4_COGS_DOUBLECOUNT`| Pro-Forma COGS Double Count | Pure AI COGS vs Total COGS used | Rp 194,95/sess | Rp 235,00/sess | **FAIL** |

---

## 4. Robust Areas Verified Without Issue
1. **Model Pricing Benchmarks:** All 4 proposals accurately reference verified official API rates:
   - Google Vertex AI Gemini 1.5 Flash: $0.075 / 1M input tokens, $0.30 / 1M output tokens.
   - OpenAI Whisper-1: $0.006 / audio minute.
   - OpenAI gpt-4o-mini: $0.15 / 1M input tokens, $0.60 / 1M output tokens.
   - Cloudflare R2 Storage: $0.015 / GB-month.
   - Bank Indonesia conservative exchange rate: USD 1 = Rp 16,000.
2. **PasarLokal AI Math & Latency:** 100% mathematically consistent. Table 6.1 (1,595 ms p50 / 2,440 ms p95) accounts for all 8 stages including compression, network uplink/downlink, STT, LLM, SQL query, and TTS. Real COGS (Rp 7,805.32) and Gross Margin (47.96%) are exact.
3. **Pydantic Validation & Reject-by-Default:** All 4 proposals have fully defined deterministic non-LLM guardrails, Pydantic v2 schemas, and strict fallback procedures.

---

## 5. Unchallenged Areas (Out of Scope)
- Clinical medical accuracy of the specific Glycemic Index values from TKPI 2020 (assumed verified by Kemenkes RI).
- Welding skill assessment rubrics adherence to SKKNI 2018 (assumed authentic vocational standard).
- Local village administrative forms (F-1.01, SPTJM) legal validity under Kemendagri regulations (assumed compliant).
