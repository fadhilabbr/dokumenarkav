# MASTER HUB SUBTEMA HEALTH & WELLBEING — HACKVIDIA 11.0 ITB
## Panduan Strategis, Pagar Keselamatan Klinis, Portofolio Solusi Ter-remediasi, dan Rekomendasi Eksekusi

**Dokumen:** `health_wellbeing/00_master_health_wellbeing.md`  
**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema Sentral:** *"Human-Centered Engineering in the AI Era"*  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (Anti-Halusinasi, Seksi 8 Domain Berisiko Tinggi Kesehatan, Tanpa Skor Buatan)  
**Tanggal Sinkronisasi & Verifikasi:** `2026-12-01`

---

## 1. Indeks Dokumen Folder `health_wellbeing/`

Seluruh berkas dalam folder ini difokuskan khusus pada subtema **Health & Wellbeing** dan telah melalui siklus **perancangan (`plan2`) -> pengujian adversarial (`plan2/pengujian/02`) -> remediasi cacat pasti**:

| Berkas | Peran & Status | Keterangan |
|---|---|---|
| [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | **Master Hub & Panduan Pilihan** | Kerangka HCAI klinis, acuan model/kurs BI `Rp 18.392/USD`, peta 7 solusi (5 baru + 2 di `plans/`), matriks kualitatif, dan peta jalan Preliminary |
| [01_audit_dan_catatan_remediasi.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md) | **Log Audit & Remediasi** | Rincian seluruh `[PASTI SALAH]` yang telah diperbaiki vs `[HIPOTESIS RAPUH]` yang masih wajib diuji lapangan/klinis |
| [hw_01_bundajaga_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md) | **HW-01 — BundaJaga AI** *(Diremediasi)* | Pemantauan tanda bahaya kehamilan risiko tinggi & nifas 42 hari berbasis Buku KIA terverifikasi bidan |
| [hw_02_pulihsadar_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md) | **HW-02 — PulihSadar AI** *(Diremediasi — Kandidat Kuat)* | Literasi resume pulang rawat inap, pra-operasi elektif, & komparator lab *citation-anchored* berbasis verifikasi perawat |
| [hw_03_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md) | **HW-03 — GerakPulih AI** *(Diremediasi — Kandidat Kuat)* | Pendamping latihan fisioterapi duduk pasca-stroke/cedera berbasis pose *on-device* MediaPipe WASM |
| [hw_04_ragakerja_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md) | **HW-04 — RagaKerja AI** *(Diremediasi)* | Manajemen kelelahan, hidrasi, & ergonomi *worker-first* untuk pekerja shift gudang/pabrik dan armada logistik |
| [hw_05_udararumah_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md) | **HW-05 — UdaraRumah AI** *(Diremediasi)* | Inspeksi titik sarang nyamuk tersembunyi & risiko lingkungan rumah tangga dengan triase MTBS & verifikasi kader Jumantik |

*(Catatan arsip: dua solusi Health & Wellbeing generasi awal tetap berada di folder `plans/` sebagai referensi komplementer tanpa diubah: [SobatTenang AI](file:///d:/projects_vsssl/ARKAVIDIA/plans/plan_health_wellbeing_sobattenang_iter1.md) untuk PFA psikososial remaja, dan [PanduGula AI](file:///d:/projects_vsssl/ARKAVIDIA/plans/plan_health_wellbeing_pandugula_iter1.md) untuk dekonstruksi indeks glikemik piring warteg).*

### 1.2 Indeks Eksplorasi 15 Ide Baru & Audit Multi-Perspektif

| Berkas | Peran & Cakupan | Tautan Klaster / Perspektif Terkait |
|---|---|---|
| [00_katalog_15_ide_baru_hw.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/eksplorasi_ide/00_katalog_15_ide_baru_hw.md) | **Katalog Induk 15 Ide Baru (`HW-06`–`HW-20`):** Tabel spesifikasi, unit economics (`Rp 18.392/USD`), matriks kualitatif non-skor, & *shortlist* tahan uji | [01 Kronis & Infeksi (`HW-06`–`HW-10`)](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/eksplorasi_ide/01_ide_kronis_dan_infeksi.md) · [02 Keluarga & Gizi (`HW-11`–`HW-15`)](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/eksplorasi_ide/02_ide_keluarga_dan_gizi.md) · [03 Keselamatan & Faskes (`HW-16`–`HW-20`)](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/eksplorasi_ide/03_ide_keselamatan_dan_faskes.md) |
| [00_sintesis_audit_5_perspektif.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/00_sintesis_audit_5_perspektif.md) | **Sintesis Audit 5 Perspektif & Peta *Shortlist* 20 Ide (`HW-01`–`HW-20`):** Verifikasi cacat residual pasca-remediasi, *Rapid Adversarial Screening*, & Top 10 *Killer Q&A* | [01 Klinis](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/01_perspektif_klinis_dan_keselamatan.md) · [02 Teknis AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/02_perspektif_teknis_ai_dan_sistem.md) · [03 Hukum UU PDP](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/03_perspektif_hukum_uupdp_dan_etika.md) · [04 Bisnis/JKN](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/04_perspektif_bisnis_jkn_dan_lapangan.md) · [05 HCI & Demo 24 Jam](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/05_perspektif_hci_ux_dan_demo24jam.md) |

---

## 2. Paradigma HCAI & 7 Pagar Keselamatan Klinis (`AGENT.md` Seksi 8)

Pada kompetisi **Hackvidia 11.0 ITB**, subtema **Health & Wellbeing** memiliki nilai empati tertinggi namun juga menjadi sasaran tembak terkeras dari dewan juri STEI ITB dan pakar HCI/kesehatan. Sistem yang sekadar membungkus LLM menjadi *"dokter saku"* akan langsung gugur karena risiko keselamatan jiwa (*false reassurance* atau saran medis keliru).

Oleh karena itu, seluruh arsitektur di folder ini mematuhi **7 pagar rekayasa wajib**:
1. **Non-Diagnosis Eksplisit:** Setiap layar dan klip suara wajib menyatakan sistem **bukan alat diagnosis medis dan bukan pengganti dokter, bidan, perawat, fisioterapis, atau ahli K3**.
2. **Reject-by-Default sebagai Jalur Utama:** Ketika foto buram, gejala mengarah pada kegawatan (*red flag*), atau situasi berada di luar batas keamanan alat, sistem menolak menebak dan langsung mengarahkan ke faskes/nakes manusia (IGD/PONED/Puskesmas/119).
3. **Larangan Skor Keyakinan sebagai Kepastian:** Dilarang keras menampilkan label seperti *"99% Aman"* atau *"Hasil Lab Normal"*.
4. **Human-Verified Source of Truth:** Data awal (profil risiko Buku KIA, instruksi operasi, atau batas sudut aman ROM) harus dikonfirmasi tenaga kesehatan/manusia, bukan mengandalkan OCR mentah berulang.
5. **Validator Klinis Ahli:** Aturan triase dan daftar tilik wajib ditinjau oleh tenaga kesehatan berwenang (Sp.OG/bidan, dokter/perawat RS, Sp.KFR/fisioterapis, Sp.Ok/ahli K3, atau dokter Puskesmas). Sebelum diaudit, seluruhnya berstatus `[BELUM DIUJI SECARA KLINIS]`.
6. **Pemetaan Mode Kegagalan Berbahaya:** Mengantisipasi kegagalan spesifik domain Indonesia (preeklamsia atipikal mirip maag, sepsis awal dengan lab di batas rentang, nyeri bahu hemiplegia pasca-stroke, kebohongan *check-in* pekerja shift, dan DBD fase kritis afebris).
7. **Kepatuhan Data Kesehatan UU PDP No. 27/2022:** Data kesehatan termasuk **data pribadi spesifik** yang mewajibkan *explicit consent* dari subjek data langsung (pasien/ibu/pekerja), penyamaran PII sebelum keluar perangkat, serta keterbukaan transfer lintas negara (Pasal 56 UU PDP).

---

## 3. Standar Acuan Model, Tarif, dan Kurs Seragam (`2026-12-01`)

Seluruh 5 dokumen `hw_01`–`hw_05` dalam folder ini telah dinormalisasi ke satu basis acuan seragam:
- **Kurs Tengah Bank Indonesia (`2026-12-01`):** **`1 USD = Rp 18.392`** (menghapus ketertinggalan asumsi lama `Rp 16.000/USD`).
- **Model VLM Aktif:** **`Gemini 3.5 Flash-Lite`** (`$0,30 / 1M token input`, `$2,50 / 1M token output`) — menggantikan `Gemini 2.0 Flash` (dimatikan Google 1 Juni 2026) dan `Gemini 2.5 Flash` (*deprecated/auto-routed* per 1 Desember 2026).
- **Model Bahasa & Transkripsi Suara:** **`gpt-4o-mini`** (`$0,15 / $0,60` per 1M token) dan **`gpt-4o-mini-transcribe`** (`$0,003 / menit`).
- **Keluaran Suara:** **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di PWA, `Rp 0`, 100% luring) — menggantikan `Edge-TTS` non-SLA online dan menutup celah komponen TTS hantu.
- **Tarif WhatsApp Cloud API Utility Indonesia (`+62`):** Dicatat dengan dua skenario jujur:
  - **Skenario A (Meta IDR Rate Card):** `Rp 356,65 + PPN 11% = Rp 395,88 / pesan`.
  - **Skenario B (Penagihan USD BSP):** `$0,0250 + PPN 11% = $0,02775 × Rp 18.392 = Rp 510,38 / pesan`.

---

## 4. Peta Lengkap Portofolio Health & Wellbeing (7 Solusi) & Matriks Kualitatif

| Kode & Solusi | Sumber & Lokasi | Masalah Inti Indonesia | Keunggulan Arsitektur HCAI | Kesiapan Audit (`plan2/pengujian/02`) & Catatan Kunci | Harga, COGS & Margin Riil (Kurs `Rp 18.392/USD`) `[ASUMSI]` |
|---|---|---|---|---|---|
| **[HW-02 — PulihSadar AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md)** | `health_wellbeing/` *(Diremediasi)* | Kesalahpahaman resume pulang RS, instruksi puasa pra-operasi, & rentang lab dalam alur rujukan JKN (Perpres 82/2018). | *Freehand redaction brush* klien + terjemah *citation-anchored* + komparator lab hanya terhadap rentang tercetak + *Reject-by-Default* tulisan tangan kritis. | **`Layak Bersyarat` — Kandidat Terkuat 1.** ROI B2B klinik bedah/RS swasta paling tajam (cegah batal operasi elektif). Wajib validasi perawat poli & uji 80 dokumen. | Harga `Rp 25.000/siklus` · AI `Rp 583` · COGS `Rp 10.958` (WA IDR) / `Rp 11.645` (WA USD) · Margin Riil **`53,4%–56,2%`** |
| **[HW-03 — GerakPulih AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md)** | `health_wellbeing/` *(Diremediasi)* | Terhentinya latihan fisik di rumah & nyeri bahu kompensatori penyintas stroke (`8,3/1.000` pddk, SKI 2023). | **100% *on-device* MediaPipe Pose WASM** (nol video ke cloud) + *Calibration Gate* + *single-person lock* + klip audio lokal luring + kunci gerakan duduk $<90^\circ$. | **`Layak Bersyarat` — Kandidat Terkuat 2.** Paling tahan demo offline aula ITB & paling kuat privasinya. Wajib uji goniometer 30 relawan & izin KEPK sebelum pasien stroke. | Harga `Rp 35.000/bln` · AI `Rp 673` · COGS `Rp 13.257` (WA IDR) / `Rp 13.715` (WA USD) · Margin Riil **`60,8%–62,1%`** |
| **[HW-01 — BundaJaga AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md)** | `health_wellbeing/` *(Diremediasi)* | Keterlambatan deteksi tanda bahaya ibu hamil risiko tinggi & nifas 42 hari (4.151 kematian ibu 2024; 27,7% anemia SKI 2023). | Triase tombol tertutup + kamus idiom lokal Kemenkes (tanpa LLM penentu triase) + instruksi langsung PONED/119 + *onboarding* Buku KIA bersama bidan ANC. | **`Berisiko Tinggi` (Butuh Bukti Berat).** Dampak empati sangat tinggi, tetapi butuh review Sp.OG/bidan nyata, uji tulisan tangan Buku KIA, & mitigasi siklus B2G/e-Kohort. | Harga `Rp 15.000/bln` · AI `Rp 1.048` · COGS `Rp 8.915` (WA IDR) / `Rp 9.831` (WA USD) · Margin Riil **`34,5%–40,6%`** |
| **[HW-04 — RagaKerja AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md)** | `health_wellbeing/` *(Diremediasi)* | Risiko *microsleep*, dehidrasi panas, & nyeri punggung pekerja shift/armada (sektor informal `57,95%`, BPS 2024). | *Worker-first* anonim (agregat $\ge 10$ pekerja) + *pull-based check-in* aman di parkiran + cuaca BMKG + audio peregangan luring + *stop-work alert*. | **`Berisiko Tinggi` (Butuh Bukti Berat).** Wajib membuktikan pekerja mau melapor jujur lewat wawancara lapangan & memfokuskan B2B ke gudang/pabrik berjeda K3 berbayar. | Harga `Rp 12.000/bln` · AI `Rp 498` · COGS `Rp 4.998` (WA `Rp 0`) · Margin Riil **`58,4%`** |
| **[HW-05 — UdaraRumah AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md)** | `health_wellbeing/` *(Diremediasi)* | DBD (`210.644` kasus Okt 2024) & ISPA balita (`34,2%`, SKI 2023) di hunian kontrakan padat. | Triase MTBS + fase kritis DBD afebris + *client-side face/person blur* aktif MVP + deteksi wadah tersembunyi & verifikasi *Before-After* kader Jumantik. | **`Berisiko Tinggi` (Butuh Bukti Berat).** Harus membuktikan nilai tambah VLM di atas checklist kertas statis & menguji triase DBD dengan dokter Puskesmas. | Harga `Rp 10.000/bln` · AI `Rp 213` · COGS `Rp 4.601` (WA IDR) / `Rp 4.944` (WA USD) · Margin Riil **`50,6%–54,0%`** |
| **[SobatTenang AI](file:///d:/projects_vsssl/ARKAVIDIA/plans/plan_health_wellbeing_sobattenang_iter1.md)** | `plans/` *(Arsip Terkait)* | Krisis kesehatan mental remaja (`1 dari 3` masalah emosional, I-NAMHS 2022) & ketimpangan rasio psikolog. | Pendamping PFA/CBT ringan terkurasi + guardrail krisis 0 ms + rujukan Sejiwa 119 eks. 8. | Arsip iterasi 1 di `plans/`; beda domain dengan `HW-01`–`HW-05` (psikososial vs klinis fisik/lingkungan/K3). | Lihat dokumen di `plans/` |
| **[PanduGula AI](file:///d:/projects_vsssl/ARKAVIDIA/plans/plan_health_wellbeing_pandugula_iter1.md)** | `plans/` *(Arsip Terkait)* | Kontrol indeks glikemik harian pekerja pada menu warteg/nasi padang murah untuk pencegahan diabetes. | Dekonstruksi komponen piring lokal + substitusi murah berbasis pangan sekitar. | Arsip iterasi 1 di `plans/`; beda domain dengan `HW-01`–`HW-05` (nutrisi glikemik vs transisi RS/rehab/maternal/K3/lingkungan). | Lihat dokumen di `plans/` |

---

## 5. Rekomendasi Pemilihan & Peta Jalan Menuju Preliminary

### 5.1 Pilihan Paling Rasional Jika Tim Fokus di Health & Wellbeing
1. **Opsi Utama 1 — [HW-02 — PulihSadar AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md):** Paling seimbang antara **nilai empati klinis, ketajaman ROI bisnis B2B (klinik bedah/RS swasta), dan kelayakan demo 24 jam**. Tidak bergantung pada pose 2D atau jaringan seluler desa; demo *freehand masking* + *citation-anchored translation* + penolakan tulisan tangan buram sangat mudah memukau juri dalam 3 menit.
2. **Opsi Utama 2 — [HW-03 — GerakPulih AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md):** Pilihan terbaik jika tim kuat di **Computer Vision / Frontend WASM**. Merupakan satu-satunya solusi yang bekerja **100% *on-device* untuk video tubuh** (kebal terhadap matinya Wi-Fi auditorium ITB dan sangat kuat di UU PDP), selama tim disiplin mengunci cakupan ke gerakan duduk sub-maksimal $<90^\circ$ serta menyiapkan rencana uji goniometer dan KEPK.
3. **Kapan memilih `HW-01`, `HW-04`, atau `HW-05`?** Hanya jika tim memiliki akses langsung sebelum Preliminary ke validator lapangan masing-masing (bidan/Sp.OG puskesmas untuk `HW-01`, koordinator K3 gudang & 5–10 pekerja shift untuk `HW-04`, atau dokter MTBS Puskesmas & kader Jumantik RW untuk `HW-05`) guna mengubah hipotesis adopsi menjadi bukti awal nyata.

### 5.2 Checklist Langkah Sebelum Submit Preliminary
1. **Validasi Ahli & Pengguna Nyata (Hari 1–3):** Lakukan minimal 1 sesi tinjauan tertulis dengan tenaga kesehatan relevan + wawancara 5–10 pengguna target untuk melengkapi persona (atau pertahankan label `[HIPOTESIS]` bila belum sempat).
2. **Uji Sampel Teknis Kecil (Hari 3–4):** Siapkan benchmark jujur (misal 30 dokumen sintetis untuk `HW-02` atau 15–30 klip uji sudut kamera untuk `HW-03`) dan laporkan kondisi uji serta kasus gagalnya secara terbuka (`AGENT.md` Seksi 8 #6).
3. **Susun 4 Deliverable Preliminary (Hari 5–7):**
   - **Lean Canvas (1 Halaman):** Gunakan angka COGS & margin persis dari tabel Seksi 4 di atas (`Rp 18.392/USD`).
   - **Proposal Maksimal 10 Halaman:** Alokasikan 1,5–2 halaman khusus membahas pagar keselamatan klinis Seksi 8, *Data Flow Trace* UU PDP No. 27/2022, dan batas sistem.
   - **6 Low-Fidelity Wireframes:** Wajib menyertakan layar *Explicit Consent & Non-Diagnosis*, layar *Masking/Calibration Gate*, dan layar *Reject-by-Default* rujukan faskes/nakes.
   - **Video Pitch Unlisted YouTube (Maks 5 Menit):** Tunjukkan demo nyata beserta momen sistem **menolak menebak** saat kondisi input tidak aman/buram.
