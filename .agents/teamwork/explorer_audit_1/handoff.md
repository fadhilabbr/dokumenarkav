# Handoff Report: Anti-Hallucination & Technical Feasibility Survey

**Sender**: `explorer_audit_1`  
**Recipient**: `parent` (`9e72f5c6-e3e7-41eb-9191-94b32fe6f8df`)  
**Scope**: Audit of 4 existing hackathon proposal files (`plan_inclusive_access.md`, `plan_daily_living.md`, `plan_netrafin_ai.md`, `plan_medisasih_ai.md`) against `AGENT.md` and `ORIGINAL_REQUEST.md`.  
**Full Artifact Output**: `d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\explorer_audit_1\survey_report.md`

---

## 1. Observation

Direct observations from examining the source files in `d:\projects_vsssl\ARKAVIDIA\`:

1. **Self-Awarded Scores & Fabricated Rankings**:
   - `plan_inclusive_access.md:21`: *"Rekomendasi Juara Utama (#1 Champion Pick) Hackvidia 11.0 dengan skor proyeksi 95.0 / 100"*; line 347: *"TOTAL PROYEKSI SKOR KELAYAKAN : 95.0 / 100.0 (PERINGKAT 1 / REKOMENDASI)"*.
   - `plan_daily_living.md:345`: *"TOTAL PROYEKSI SKOR KELAYAKAN : 89.5 / 100.0"*.
   - `plan_netrafin_ai.md:73`: *"skor 96.0 / 100"*; line 87: *"96.0 / 100.0 (Rekomendasi Juara Utama #1)"*; line 839: *"96.0 / 100 REKOMENDASI JUARA UTAMA (#1 PICK)"*.
   - `plan_medisasih_ai.md:809`: Table 7.1 assigns competitor rankings: *"SakuSobat AI (89.5/100, Peringkat 3), TegapRaga AI (92.0/100, Peringkat 2), MedisAsih AI (95.0/100, JUARA SUBTEMA)"*; line 937: *"telah diverifikasi memenuhi seluruh ketentuan Guidebook Hackvidia 11.0..."*.
2. **Absolute & Superlative Claims**:
   - `plan_inclusive_access.md:13,19,112,317`: *"pertama di Indonesia"*, *"Privasi Medis Mutlak"*, *"100% di memori lokal"*, *"kepatuhan paripurna"*, *"Satu-satunya Solusi Dua-Arah Sejati"*.
   - `plan_daily_living.md:3,19,110,215`: *"Zero-Friction"*, *"nol-halusinasi"*, *"Satu-satunya solusi yang secara native mampu membaca nota karbon kuning..."*.
   - `plan_netrafin_ai.md:61,70,85,348,392,850,908`: *"100% buta"*, *"Zero PII Cloud Leakage"*, *"100% Patuh UU PDP 27/2022"*, *"keandalan 100% tanpa risiko false-positive"*, *"0% credential leakage"*, *"solusi pertama di Indonesia"*, *"Zero Algorithmic Bias"*.
   - `plan_medisasih_ai.md:63,65,257,294,407,843,857`: *"100% Beroperasi via WhatsApp"*, *"Nol halusinasi dosis/waktu"*, *"zero-tolerance for medical hallucination"*, *"Jaminan 0% JSON Error"*, *"Biaya Komputasi $0"*, *"tak tertandingi"*, *"Tear-Jerking & High-Retention Live Demo"*, *"Visi Blister BPJS Belum Pernah Ada"*.
3. **Sensor, Optical & Security Bypass Physical Limitations**:
   - `plan_inclusive_access.md:138-143,207-212`: Continuous dynamic BISINDO sign language classification from 2D webcam video stream via 2-layer Bi-LSTM trained in 5 hours (violates 3D depth, self-occlusion, non-manual facial grammar constraints; contradicts `ORIGINAL_REQUEST.md` R3 which prohibits camera sign-language translators).
   - `plan_netrafin_ai.md:328,357-360`: Detecting physical sticker offset anomalies (>1.0 mm) and specular disparity on reflective acrylic QRIS stands via a 720p smartphone camera held by a blind person with claimed "100% reliability without false-positives". Also claims forensic font pixel misalignment detection on compressed m-banking screenshots.
   - `plan_medisasih_ai.md:64,229,320,629`: Reading colorless embossed medication markings on crinkled, shiny silver aluminum blister foils ("AML 10", "MET 500") in 580 ms via Gemini Flash without human verification, risking lethal drug misidentification (e.g. Amlodipine vs Glimepiride).
   - `plan_daily_living.md:110,196-199`: Deterministic OCR extraction of low-contrast, torn, greasy yellow carbon receipts from roadside warungs.
4. **Uncited Statistics & Forbidden Claims**:
   - `plan_medisasih_ai.md:337`: *"memangkas tingkat kesalahan kata (Word Error Rate - WER) dari 14,2% menjadi di bawah 5,8%"* (matches the forbidden example in `AGENT.md:46` verbatim!).
   - `plan_medisasih_ai.md:883`: *"rasio kepatuhan obat... dari 42% menjadi di atas 92%"* (matches forbidden example in `AGENT.md:46`).
   - `plan_medisasih_ai.md:109`: Cites Riskesdas (34,1% hypertension, 10,9% diabetes) without specifying the publication year 2018 or mentioning SKI 2023.
   - `plan_inclusive_access.md:9`: 2,5M deaf, 99% officers uninformed, <1.000 certified JBI (uncited).
   - `plan_daily_living.md:11,30,34`: 80% drop-off in 5 days, 64% sandwich gen (no year), BNPL debt >30% YoY (no period).
   - `plan_netrafin_ai.md:144,734-754`: Rp 13,9T digital fraud loss (no report title), TAM Rp 3,4T (unfounded multiplication).
5. **Untagged Persona Quotes**:
   - `plan_inclusive_access.md:50-70`: Personas Fajar and Ibu Ratna with verbatim quotes.
   - `plan_daily_living.md:55-64`: Persona Rian with verbatim quotes.
   - `plan_netrafin_ai.md:215-244`: Personas Pak Hendra and Ibu Sumi with verbatim quotes.
   - `plan_medisasih_ai.md:165-194,200-243`: Personas Ibu Fatimah and Dewi with verbatim conversational quotes.
6. **Financial Calculation Inconsistencies & Unit Economics Semantics**:
   - `plan_medisasih_ai.md:469-477`: Claims AI cost of Rp 7,02/session and Rp 631,80/month for 90 sessions, claiming a 97.82% Gross Margin on a Rp 29.000/month subscription. Omits official WhatsApp Business API conversation fees in Indonesia (~Rp 350 per 24h window x 30 days = Rp 10.500/month) and payment gateway fees (~Rp 2.500/tx). Real COGS is ~Rp 14.132/month, making actual Gross Margin ~51.27%, not 97.82%.
   - `plan_daily_living.md:294,365`: Claims COGS of Rp 380/user/month and >85% margin, omitting WhatsApp conversation fees ($0.015/session = ~Rp 4.800/mo for 20 active logging days) and payment gateway cuts.
   - `plan_netrafin_ai.md:591`: Claims operations can be funded by taking a cut of Bank Indonesia's 0,3% QRIS Merchant Discount Rate (MDR), which a third-party app has no legal right to collect.
   - `plan_inclusive_access.md:300`, `plan_netrafin_ai.md:585`, `plan_medisasih_ai.md:465`: Treats Microsoft Edge-TTS as an open-source, commercial, zero-cost API ($0.00), violating `AGENT.md:60` regarding unofficial wrapper libraries.
7. **Cloud vs On-Device Data Flow Contradictions**:
   - `plan_netrafin_ai.md:425`: Code shows `RobustOnDevicePIIScrubber` runs on text transcribed by OpenAI Whisper Cloud API. Spoken audio containing user PINs is uploaded to OpenAI cloud servers before regex redaction runs, violating the claim of "PIN never leaves device/memory".
   - `plan_medisasih_ai.md:286`: Component labeled "On-Device PII Sanitization & Redaction" is placed inside a cloud FastAPI webhook receiver diagram.
   - `plan_daily_living.md:196`: Raw images are sent directly to Google Gemini Cloud API before text-based PII regex masking occurs.
   - `plan_inclusive_access.md:230`: Puskesmas health conversations are streamed to OpenAI Whisper Cloud without evaluating UU PDP cross-border data transfer.
8. **24-Hour Hackathon Feasibility**:
   - TuliSapa AI claims training continuous gesture models in 5 hours. SakuSobat AI claims running local Ollama alongside Next.js and FastAPI on laptop. NetraFin AI claims 6 modules live 100%. MedisAsih AI claims full local offline contingency (faster-whisper + Piper TTS + OpenCV).

---

## 2. Logic Chain

1. **From Observation 1**: All four proposals feature self-assigned judge scores, competitive rankings, and declarations of victory ("Champion Pick", "Juara Subtema"). `AGENT.md` Section 3 explicitly bans self-awarded scores ("96/100", "rekomendasi juara #1", "peringkat 1") and scores of other teams because agents have no official judging mandate. **Inference**: Every numerical score, ranking table, and claim of guidebook verification must be excised completely from all four proposals.
2. **From Observation 2**: All proposals frequently use superlatives ("100%", "zero leakage", "nol halusinasi", "tanpa risiko", "tear-jerking"). `AGENT.md` Section 3 bans absolute claims unless mathematically proven. **Inference**: Language must be replaced with factual descriptions and engineering boundaries.
3. **From Observation 3**: TuliSapa AI relies on 2D camera gesture translation for BISINDO, which is technically brittle and expressly forbidden by `ORIGINAL_REQUEST.md` R3 ("avoid conventional camera sign-language translators"). NetraFin claims VLM can reliably inspect 1mm sticker overlays and fake screenshot typography, while MedisAsih claims 580ms VLM OCR on reflective silver foil blister packs. **Inference**: These sensor/optical capabilities must be labeled `[BELUM DIUJI]` / `[HIPOTESIS]`, safety fallbacks ("Reject by Default") must be introduced, human-in-the-loop validation must be mandated, and TuliSapa must be tagged as an archived baseline or redirected to visual scaffolding.
4. **From Observation 4 & 5**: Statistics (including exact forbidden examples from `AGENT.md` like WER drop from 14.2% to 5.8%) and persona quotes are presented without citations or demographic boundaries. **Inference**: All quantitative figures must be verified or labeled (`[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`), and all personas/quotes must be labeled `[HIPOTESIS]`.
5. **From Observation 6**: Unit economics conflate "AI token inferencing costs" with "True Cost of Goods Sold (COGS)", completely ignoring WhatsApp Business API session charges (~Rp 300-450 per 24h conversation), payment gateway fees (Rp 2.000-4.000/tx), and servers. Gross margins are distorted from ~51% up to 97.82%. NetraFin claims MDR revenue without legal standing. **Inference**: Unit economics must be thoroughly recalculated with explicit formulas, separating AI token margins from actual gross margins, and illegal revenue streams (MDR) must be replaced with legitimate B2B SDK licensing.
6. **From Observation 7**: Data flows claim "on-device" and "zero leakage" while sending raw voice notes (containing PINs) to OpenAI Whisper or raw receipt images to Google Gemini before text regex runs. Server components are mislabeled as "on-device". **Inference**: True data flows must be documented, server components labeled accurately, biometric/on-device authorization used instead of voice PINs, and UU PDP consent/cross-border transfer articulated.
7. **From Observation 8**: 24-hour sprint timelines over-promise dual stacks (cloud + local LLMs/TTS). **Inference**: Honest hackathon scope breakdown must segregate live demos (using cloud APIs + cached golden paths) from simulated endpoints (SNAP BI, Meta WhatsApp approval) and future roadmap items.

---

## 3. Caveats

- **Scope boundary**: This audit is restricted to the 4 files requested (`plan_inclusive_access.md`, `plan_daily_living.md`, `plan_netrafin_ai.md`, `plan_medisasih_ai.md`). Associated synthesis files (`plan.md`, `plan_overview.md`, `plan_community_impact.md`, etc.) also contain comparative matrices and should be reviewed separately.
- **Assumptions**: Pricing for WhatsApp Business Cloud API was evaluated based on standard Meta conversation pricing in Indonesia for Utility and Service categories (approx. IDR 300 to IDR 450 per 24-hour session). Payment gateway charges assume standard domestic aggregation fees (Midtrans/Xendit IDR 2.000–4.000 per recurring transaction).
- **Alternative Interpretations**: TuliSapa AI could theoretically be retained as a historical reference proposal (`iter1`) documenting the transition away from the "disability dongle" camera cliché towards grounded visual scaffolding, or completely replaced by a fresh, grounded proposal as requested in R3.

---

## 4. Conclusion

The 4 existing proposals provide compelling empathetic problem framing but suffer from pervasive violations of `AGENT.md`:
1. **Target Filenames Defined**:
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_tulisapa_iter1.md`
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_daily_living_sakusobat_iter1.md`
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_netrafin_iter1.md`
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_daily_living_medisasih_iter1.md`
2. **Remediation Action Items**:
   - Strip all self-awarded scores (89.5 to 96.0/100) and competitor ranking comparisons. Replace Chapter 7 with qualitative criteria alignment.
   - Demote absolute claims ("100%", "zero leakage", "nol halusinasi") to bounded, testable statements.
   - Apply epistemic labels (`[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, `[HIPOTESIS]`, `[BELUM DIUJI]`, `[SIMULASI]`) across all statistics and personas.
   - Recalculate financial unit economics (incorporating WhatsApp API conversation fees and payment gateway fees; MedisAsih gross margin corrected from 97.8% to ~51.3%; Year 1 revenue modeled with monthly ramp-up).
   - Correct data flow traces to reflect actual cloud transfers (Whisper/Gemini) and establish "reject-by-default" clinical and financial guardrails.
   - Demarcate 24-hour hackathon deliverables honestly (Live Demo vs Simulated vs Roadmap).

---

## 5. Verification Method

To independently verify the observations and conclusions in this report:

1. **Verify Verbatim Forbidden Phrases**:
   Run grep search for forbidden scoring and metric claims:
   - `grep -n "95.0 / 100" d:\projects_vsssl\ARKAVIDIA\plan_*.md`
   - `grep -n "96.0 / 100" d:\projects_vsssl\ARKAVIDIA\plan_*.md`
   - `grep -n "WER" d:\projects_vsssl\ARKAVIDIA\plan_medisasih_ai.md` (check line 337: 14,2% to 5,8%)
   - `grep -n "kepatuhan" d:\projects_vsssl\ARKAVIDIA\plan_medisasih_ai.md` (check line 883: 42% to 92%)
   - `grep -n "memenuhi seluruh ketentuan Guidebook" d:\projects_vsssl\ARKAVIDIA\plan_medisasih_ai.md` (check line 937)
2. **Verify Financial Math & Gross Margin Flaw**:
   - Open `plan_medisasih_ai.md` lines 469–477.
   - Calculate monthly WhatsApp Business API cost for 90 interactions across 30 days: $30 \text{ days} \times \text{Rp } 350 = \text{Rp } 10.500$.
   - Add Payment Gateway fee: $\text{Rp } 2.500$. Add Token AI: $\text{Rp } 631,80$. Add Hosting: $\text{Rp } 500$. Total COGS: $\text{Rp } 14.131,80$.
   - Real Gross Margin on Rp 29.000: $(29.000 - 14.131,80) / 29.000 = 51,27\%$.
   - Confirm discrepancy with claimed 97.82%.
3. **Verify Data Flow Trace & PIN Leakage**:
   - Inspect `plan_netrafin_ai.md` lines 425–433: Confirm `RobustOnDevicePIIScrubber` runs on `text` originating from `OpenAI Whisper STT` output, proving audio containing spoken PIN leaves the device before regex runs.
4. **Inspect Comprehensive Survey Report**:
   - Read `d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\explorer_audit_1\survey_report.md` for full 350+ line itemized audit.
