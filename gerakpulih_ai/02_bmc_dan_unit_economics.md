# BUSINESS MODEL CANVAS (BMC), TAM/SAM/SOM & UNIT ECONOMICS — GERAKPULIH AI (`HW-03`)
## Bahan Kanvas Bisnis & Pemodelan Finansial Terverifikasi — Hackvidia 11.0 ITB

**Sumber Tunggal Kebenaran:** [00_master_spec_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/00_master_spec_gerakpulih_ai.md) · **Pendamping Proposal:** [01_bahan_proposal_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/01_bahan_proposal_gerakpulih_ai.md)  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (Seksi 5 & 6) · **Acuan Kurs BI & Tarif API:** `Rp 18.392 / USD` (per `2026-12-01` / `2026-12-02`)  
**Verifikasi Aritmetika:** Seluruh angka pada dokumen ini dihitung ulang menggunakan skrip komputasi (bukan perkiraan memori).

---

## 1. Ringkasan Visual 9 Blok Business Model Canvas (BMC — Siap Salin 1 Halaman)

| **KEY PARTNERS (Mitra Kunci)** | **KEY ACTIVITIES (Aktivitas Kunci)** | **VALUE PROPOSITIONS (Proposisi Nilai)** | **CUSTOMER RELATIONSHIPS (Hubungan Pelanggan)** | **CUSTOMER SEGMENTS (Segmen Pelanggan)** |
|---|---|---|---|---|
| 1. **Klinik Fisioterapi Swasta, Unit Rehab RS Swasta & Layanan *Homecare*** (mitra pilot & distribusi B2B2C).<br>2. **Dokter Sp.KFR & Fisioterapis ber-STR / IFI** (validator klinis protokol & skrining).<br>3. **Perguruan Tinggi (ITB/FK/Prodi Fisioterapi) & RS Pendidikan** (hibah riset, uji goniometer 30 relawan, & komite etik KEPK/IRB).<br>4. **Penyedia Infrastruktur & API** (*cloud* Indonesia untuk dasbor; OpenAI & Meta WA hanya untuk fitur opsional ber-DPA). | 1. **Rekayasa & pemeliharaan *Pose Engine* *on-device*** (`MediaPipe WASM`, *Calibration Gate* frontal, *IoU lock*, & optimasi Android RAM 2–3 GB).<br>2. **Validasi pra-klinis & klinis** (uji goniometer 30 relawan, KEPK/IRB, pra-klasifikasi SaMD Kepmenkes 951/2026).<br>3. **Tata kelola UU PDP** (DPIA Pasal 34, DPA klinik, keamanan data).<br>4. **Pendampingan *onboarding* klinik** & pelatihan fisioterapis memakai dasbor 1 halaman. | **Untuk Pembayar (Klinik Swasta & *Homecare*):**<br>• Mengubah pasien fase lanjutan (*step-down*) yang biasa *churn* setelah bulan ke-1 menjadi **pendapatan berulang baru tanpa mengkanibalisasi kunjungan tatap muka akut**.<br>• Dasbor tren sudut & kepatuhan ringkas tanpa menonton video panjang.<br><br>**Untuk Pengguna Akhir (Pasien & Pendamping):**<br>• Latihan duduk aman di rumah dikunci batas sudut terapis (`45°–85°`), panduan audio lokal luring, *Auto-Pause* bebas membungkuk, & **video tubuh tidak pernah keluar perangkat**. | 1. **B2B Klinik (*High-Touch Onboarding*):** Pelatihan singkat fisioterapis, kontrak DPA & SLA dukungan teknis, serta tinjauan retensi bulanan.<br>2. **Pasien & Pendamping (*Assisted Self-Service*):** Pengaturan resep awal dilakukan bersama terapis di klinik; di rumah dibantu *accessible UI* kontras tinggi & audio bahasa Indonesia lambat (Pasal 26 UU PDP). | **Segmen Pembayar Utama (B2B2C — Tahun 1):**<br>• **Klinik Fisioterapi Swasta**, **Unit Rehab RS Swasta Kelas B/C**, dan **Layanan *Homecare* Fisioterapi** di koridor Jabodetabek, Bandung Raya, Surabaya, & DIY.<br><br>**Pengguna Akhir (*End-Users*):**<br>• Penyintas stroke fase pemulihan lanjutan (*step-down*) dengan *hemiparesis* ringan–sedang (MAS $< 3$) & pasien pasca-cedera ekstremitas atas, beserta pendamping keluarga.<br><br>*(Poli JKN BPJS bukan pembayar Tahun 1 karena ketatnya paket INA-CBGs).* |
| | **KEY RESOURCES (Sumber Daya Kunci)** | | **CHANNELS (Kanal Distribusi)** | |
| | 1. **Perangkat lunak *on-device* PWA** (`MediaPipe Pose WASM` + algoritma deterministik *Calibration Gate*/`atan2`/*Auto-Pause* + aset klip audio lokal luring).<br>2. **Protokol skrining klinis** tervalidasi Sp.KFR/fisioterapis & dokumen kepatuhan (DPIA, IFU, IEC 62304).<br>3. **Tim rekayasa CV/Web & jejaring riset kampus–klinik.** | | 1. **Penjualan langsung B2B (*Direct Consultative Sales*)** ke pemilik/kepala fisioterapis klinik swasta & layanan *homecare*.<br>2. **Seminar/workshop komunitas profesi** (jaringan Ikatan Fisioterapis Indonesia / IFI & alumni prodi fisioterapi).<br>3. **Distribusi ke pasien melalui *onboarding* di klinik** (tautan PWA/QR langsung di hari kontrol terakhir fase akut). | |

| **COST STRUCTURE (Struktur Biaya)** | **REVENUE STREAMS (Arus Pendapatan)** |
|---|---|
| **1. Biaya Variabel per Pasien Aktif/Bulan `[ASUMSI]`:**<br>• Video pose *on-device* & audio lokal = **`Rp 0`**.<br>• AI cloud opsional (`gpt-transcribe` + `gpt-6-luna`, default OFF) = maks. **`Rp 920`**.<br>• WhatsApp Utility (4 pesan netral/bln) = **`Rp 1.584`** (Skenario A IDR) / **`Rp 2.042`** (Skenario B USD) / **`Rp 0`** (Mode Nol-WA).<br>• Dukungan operasional variabel = **`Rp 3.000`**.<br>→ **Total Variabel Murni:** **`Rp 5.504`** (Sken. A) / **`Rp 5.962`** (Sken. B) per pasien/bln.<br><br>**2. Biaya Tetap Operasional Bulanan `[ASUMSI]`:**<br>• Hosting terenkripsi, retainer validator klinis, & kepatuhan UU PDP/DPO: **`Rp 5.000.000 / bulan`** *(skenario layak produksi; versi hemat awal Rp 2.000.000/bln)*.<br><br>**3. Biaya Pra-Komersial (Non-Operasional Q1 — Didanai Hibah Riset):**<br>• Studi goniometer 30 relawan, komite etik KEPK/IRB, & konsultasi pra-klasifikasi SaMD. | **1. Arus Utama — Langganan B2B *Minimum Facility Fee* `[ASUMSI]`:**<br>• **Paket Klinik Standar:** **`Rp 3.000.000 / klinik / bulan`** mencakup kuota hingga **85 pasien aktif** *(setara efektif `Rp 35.294 / pasien / bulan` pada utilisasi penuh)*.<br>• **Kelebihan Kuota (*Overage*):** **`Rp 35.000 / pasien aktif / bulan`** di atas 85 pasien.<br><br>**2. Mekanisme Aliran Uang (Anti-Kanibalisasi):**<br>• Klinik menjual paket ***Post-Discharge Hybrid Maintenance*** kepada pasien/keluarga fase lanjutan (misal **`Rp 100.000 / pasien / bulan`** `[ASUMSI]`, termasuk 1× evaluasi singkat bulanan + akses GerakPulih).<br>• Pada **60 pasien aktif**, klinik meraup **`Rp 6.000.000/bln`**, membayar GerakPulih **`Rp 3.000.000/bln`**, dan mengantongi **pendapatan berulang baru bersih `Rp 3.000.000/bln`** (impas klinik cukup 30 pasien).<br><br>**3. Sumber Dana Non-Dilutif Pra-Komersial (Q1):**<br>• Hibah riset kampus/inkubasi/CSR kesehatan untuk uji goniometer & izin etik KEPK/IRB. |

---

## 2. *Value Proposition Canvas* (2 Sisi: Pembayar Klinik vs Pengguna Pasien)

| Dimensi | Sisi Pembayar: Klinik Fisioterapi Swasta / *Homecare* | Sisi Pengguna Akhir: Pasien Pasca-Stroke & Pendamping |
|---|---|---|
| **Customer Jobs** | Mempertahankan kesembuhan pasien pasca-fase akut, menjaga arus kas berulang dari pasien yang selesai paket intensif, dan memantau progres latihan rumah secara efisien. | Melakukan latihan fisik duduk secara rutin di rumah selama 3–6 bulan tanpa cedera bahu, tanpa bergantung penuh pada jadwal perjalanan ke RS. |
| **Pains** | Pasien berhenti datang (*churn*) setelah bulan ke-1 karena ongkos/transportasi; menonton video latihan kiriman WA memakan waktu; khawatir aplikasi mandiri mengkanibalisasi kunjungan tatap muka berbayar. | Takut salah gerak/nyeri bahu; lupa tempo & hitungan dari kertas fotokopi; malu/khawatir privasi jika harus mengirim video tubuh berpakaian rumah; kesulitan membungkuk menekan layar HP saat pusing. |
| **Gains** | Sumber pendapatan baru (*step-down maintenance*) tanpa menyita slot kunjungan fisik; ringkasan tren sudut & alarm nyeri 1 halaman sebelum pasien kontrol; citra klinik modern & aman. | Merasa aman karena batas sudut dikunci fisioterapis sendiri; suara pemandu bahasa Indonesia perlahan bekerja tanpa internet; privasi tubuh tetap di perangkat sendiri. |
| **Pain Relievers & Gain Creators** | Skema *hybrid* pasca-paket (`Rp 3 juta/klinik` vs potensi `Rp 6 juta/klinik` pada 60 pasien); dasbor pseudonim tanpa beban unduh video; DPA UU PDP & skrining klinis terstruktur. | *Calibration Gate* frontal + *Auto-Pause* diam $>5$ dtk; skrining subluksasi & rem kursi roda; video murni *on-device*; fallback panduan audio bila kalibrasi gagal 2×. |

---

## 3. Metodologi TAM / SAM / SOM (Berbasis Fasilitas Nyata, Bukan Populasi × Prevalensi)

Sesuai `AGENT.md` Seksi 6, ukuran pasar tidak dihitung dari mengalikan populasi Indonesia dengan prevalensi stroke (`8,3/1.000`), melainkan dari **jumlah fasilitas pembayar yang dapat diidentifikasi** dan harga paket institusional (`Rp 3.000.000 / fasilitas / bulan = Rp 36.000.000 / fasilitas / tahun` `[ASUMSI]`).

> **Catatan Kejujuran Data Fasilitas:** Publikasi resmi **Profil Kesehatan Indonesia 2024** Kementerian Kesehatan RI mencatat **3.228 Rumah Sakit** (`2.710` RSU + `518` RSK) dan **3.549 Klinik Utama** (dari total `20.693` klinik teregistrasi per Desember 2024) `[TERVERIFIKASI: Kemenkes RI, Profil Kesehatan Indonesia 2024]`, sementara Ikatan Fisioterapis Indonesia mencatat **lebih dari 25.000 fisioterapis** tersebar di Indonesia `[TERVERIFIKASI: detikHealth, 11 Feb 2026]`. Namun Kemenkes tidak menerbitkan angka nasional terpisah khusus "klinik fisioterapi/*homecare* mandiri". Oleh karena itu, porsi fasilitas yang memiliki layanan fisioterapi/rehabilitasi aktif di bawah ini ditandai secara eksplisit sebagai `[ASUMSI]`.

| Lapisan Pasar | Metodologi & Asumsi Eksplisit | Jumlah Fasilitas | Rumus Nilai Tahunan | Nilai Pasar |
|---|---|---|---|---|
| **TAM** *(Total Addressable Market — Nasional)* | `60%` dari `3.228` RS (`1.937` RS) + `25%` dari `3.549` Klinik Utama (`887` klinik) + estimasi `~176` klinik fisioterapi/layanan *homecare* swasta mandiri `[ASUMSI]` = basis `3.000` fasilitas layanan rehabilitasi/fisioterapi Indonesia. | **3.000 fasilitas** `[ASUMSI]` | `3.000 × Rp 3.000.000 × 12 bln` | **`Rp 108,0 miliar / tahun`** |
| **SAM** *(Serviceable Available Market — 4 Koridor Urban Swasta)* | Fokus awal pada RS swasta kelas B/C, Klinik Utama swasta, & layanan *homecare* fisioterapi berbayar di Jabodetabek, Bandung Raya, Surabaya, dan DIY (`15%` dari TAM `[ASUMSI]`, wilayah dengan daya beli swasta & prevalensi stroke tinggi seperti DIY `11,4/1.000`). | **450 fasilitas** `[ASUMSI]` | `450 × Rp 3.000.000 × 12 bln` | **`Rp 16,2 miliar / tahun`** |
| **SOM Tahun 1** *(Serviceable Obtainable Market — Adopsi Bertahap)* | **Pertumbuhan bertahap per kuartal** (`AGENT.md` Seksi 5 #4, bukan jumlah akhir tahun × 12): Q1 (`0` klinik berbayar — pilot/validasi KEPK), Q2 (`2` klinik), Q3 (`4` klinik), Q4 (`6` klinik) → total **`(0×3) + (2×3) + (4×3) + (6×3) = 36 klinik-bulan`**. | **6 klinik aktif** di akhir Q4 *(1,3% dari SAM)* `[TARGET]` | `36 klinik-bulan × Rp 3.000.000` | **`Rp 108.000.000` (Pendapatan Tahun 1)** *(Run-rate akhir Tahun 1 = `Rp 216.000.000/thn`)* |

---

## 4. Perhitungan Unit Economics Terverifikasi & Pemisahan Margin Jujur

**Basis Acuan (`2026-12-04`):**
- Kurs JISDOR Bank Indonesia (`1 Des 2026`): **`Rp 18.392 / USD`**
- `MediaPipe Pose Landmarker` (WASM *on-device*): **`Rp 0`**
- Klip audio lokal statis pre-recorded (luring, tanpa `Edge-TTS`): **`Rp 0`**
- `gpt-transcribe` (opsional, default OFF; menggantikan `gpt-4o-mini-transcribe` yang berhenti 26 Feb 2027): **`$0,0045 / menit`** `[TERVERIFIKASI per 2026-12-04]`
- `gpt-6-luna` (opsional, default OFF; menggantikan `gpt-4o-mini` yang berhenti 14 Jan 2027): **`$0,10 / 1M input`**, **`$0,50 / 1M output`** `[TERVERIFIKASI per 2026-12-04]`
- WhatsApp Cloud API Utility Indonesia (`+62`, 4 pesan netral/pasien/bulan; catatan: tarif Indonesia dijadwalkan turun per 1 Jan 2027):
  - **Skenario A (Meta IDR Rate Card):** `Rp 356,65 × 1,11 (PPN 11%) = Rp 395,88 / pesan` → `4 × Rp 395,88 = Rp 1.584 / bulan`
  - **Skenario B (Penagihan USD BSP):** `$0,0250 × 1,11 × Rp 18.392 = Rp 510,38 / pesan` → `4 × Rp 510,38 = Rp 2.042 / bulan`

### 4.1 Rincian Biaya & Margin per 1 Pasien Aktif / Bulan (Tarif Acuan `Rp 35.000 / pasien / bulan` `[ASUMSI]`)
| Komponen Biaya | Rumus Perhitungan | Skenario A (WA IDR) | Skenario B (WA USD) | Mode Nol-WA *(Dasbor/Email Saja)* |
|---|---|---:|---:|---:|
| 1. Pelacakan Pose *On-Device* & Audio Lokal | Lokal browser / PWA cache | Rp 0 | Rp 0 | Rp 0 |
| 2. AI Cloud Opsional *(batas atas asumsi aktif)* | `(10 mnt × $0,0045) + (20.000×$0,10 + 6.000×$0,50)/10^6 = $0,0500 × Rp 18.392` | Rp 920 | Rp 920 | Rp 920 |
| 3. Kanal Pesan WhatsApp Utility (4 pesan netral) | `4 × Rp 395,88` (A) atau `4 × Rp 510,38` (B) | Rp 1.584 | Rp 2.042 | Rp 0 |
| 4. Dukungan Pelanggan & Operasional Variabel | Estimasi dukungan tiket klinik/pasien `[ASUMSI]` | Rp 3.000 | Rp 3.000 | Rp 3.000 |
| **Subtotal Biaya Variabel Murni** | `AI + WA + Operasional Variabel` | **Rp 5.504** | **Rp 5.962** | **Rp 3.920** |
| 5. Alokasi Hosting & Dasbor Klinik *(pada skala)* | Amortisasi pada skala $N \ge 625$ `[ASUMSI]` | Rp 2.000 | Rp 2.000 | Rp 2.000 |
| 6. Alokasi Tata Kelola Klinis & Audit UU PDP *(pada skala)* | Amortisasi retainer validator/DPO pada skala $N \ge 625$ `[ASUMSI]` | Rp 6.000 | Rp 6.000 | Rp 6.000 |
| **TOTAL COGS PENUH (PADA SKALA $N \ge 625$)** | `Subtotal Variabel + Hosting + Tata Kelola` | **Rp 13.504** | **Rp 13.962** | **Rp 11.920** |

**Pemisahan 3 Tingkat Margin Secara Jujur (`AGENT.md` Seksi 6):**
1. **Margin Biaya AI Saja:** `(35.000 − 920) / 35.000` = **`97,4%`** *(bukan margin kotor usaha!)*.
2. **Margin Kontribusi Variabel (Sebelum Biaya Tetap & CAC):**
   - Skenario A (WA IDR): `(35.000 − 5.504) / 35.000` = **`84,3%`** (`Rp 29.496 / pasien / bln`).
   - Skenario B (WA USD): `(35.000 − 5.962) / 35.000` = **`83,0%`** (`Rp 29.038 / pasien / bln`).
3. **Margin Kotor Operasional Riil pada Skala Penuh ($N \ge 625$ pasien, Sebelum CAC):**
   - Skenario A (WA IDR): `(35.000 − 13.504) / 35.000` = **`61,4%`** (`Rp 21.496 / pasien / bln`).
   - Skenario B (WA USD): `(35.000 − 13.962) / 35.000` = **`60,1%`** (`Rp 21.038 / pasien / bln`).

---

## 5. Mengatasi *Scale-Floor Fallacy*: Analisis Titik Impas ($N^*$ & $K^*$), LTV/CAC & Proyeksi Tahun 1

### 5.1 Uji Stres Model Lama (Per-Pasien Eceran) vs Model Baru (*Minimum Facility Fee*)
Dengan asumsi beban tetap operasional minimum sebesar **`Rp 5.000.000 / bulan`** (hosting terenkripsi + retainer validator klinis & kepatuhan UU PDP `[ASUMSI]`):
- **Jika memakai model eceran murni (`Rp 35.000/pasien`):**
  - Pada $N = 100$ pasien aktif: Pendapatan `Rp 3.500.000` vs Biaya `(100 × Rp 5.504) + Rp 5.000.000 = Rp 5.550.400` → **Rugi `-Rp 2.050.400` (Margin `-58,6%`)**.
  - Butuh minimal **`170` pasien aktif** (Skenario A) atau **`173` pasien aktif** (Skenario B) untuk impas kas operasional, dan **`625` pasien aktif** agar alokasi tetap `Rp 8.000/pasien` tercapai.
- **Dengan model baru *Minimum Facility Fee* (`Rp 3.000.000 / klinik / bulan`, kuota 85 pasien aktif):**

| Utilisasi Pasien Aktif per Klinik | Biaya Variabel Klinik (Sken. A / B) | Margin Kontribusi per Klinik (Sken. A / B) | % Margin Kontribusi | Jumlah Klinik untuk Impas Biaya Tetap `Rp 5 jt/bln` ($K^*$) |
|---|---:|---:|---:|---:|
| **40 pasien / klinik** *(tahap awal)* | Rp 220.160 / Rp 238.480 | Rp 2.779.840 / Rp 2.761.520 | `92,7%` / `92,1%` | **`1,80` / `1,81` klinik (2 klinik)** |
| **60 pasien / klinik** *(basis proyeksi)* | Rp 330.240 / Rp 357.720 | Rp 2.669.760 / Rp 2.642.280 | `89,0%` / `88,1%` | **`1,87` / `1,89` klinik (2 klinik)** |
| **85 pasien / klinik** *(kuota penuh)* | Rp 467.840 / Rp 506.770 | Rp 2.532.160 / Rp 2.493.230 | `84,4%` / `83,1%` | **`1,97` / `2,01` klinik (2 klinik)** |

> **Kesimpulan Kunci:** Dengan *Minimum Facility Fee* `Rp 3.000.000/klinik/bulan`, **2 klinik mitra saja** sudah menutup biaya tetap operasional bulanan (`Rp 5.000.000/bln`) tanpa menunggu 625 pasien ritel!

### 5.2 Analisis LTV vs Plafon CAC (Rasio Sehat `LTV:CAC >= 3:1`) `[ASUMSI]`
- **Pada level pasien individual (durasi aktif pemulihan alami 3–6 bulan, rata-rata 4,5 bulan):**
  - Laba kotor skala 4,5 bulan = `4,5 × Rp 21.496` = **`Rp 96.732`** (Skenario A) atau **`Rp 94.671`** (Skenario B) → plafon CAC maksimal per pasien hanya `Rp 31.557–Rp 32.244` *(ini membuktikan akuisisi B2C lewat iklan langsung tidak ekonomis!)*.
- **Pada level kontrak B2B klinik (asumsi retensi kontrak 12 bulan, 60 pasien aktif/klinik):**
  - Kontribusi variabel 12 bulan per klinik = `12 × Rp 2.669.760` = **`Rp 32.037.120`** (Skenario A) atau **`Rp 31.707.360`** (Skenario B).
  - Plafon CAC maksimal per klinik (rasio 3:1) = **`Rp 10.569.120 – Rp 10.679.040 / klinik`** → sangat memadai untuk penjualan konsultatif langsung ke pemilik klinik fisioterapi swasta!

### 5.3 Proyeksi Arus Kas Operasional Bertahap Tahun 1 (Q1–Q4) `[TARGET & ASUMSI]`
*Asumsi: 60 pasien aktif/klinik, biaya tetap operasional `Rp 5.000.000/bln` aktif mulai Q2 (fase Q1 pra-komersial & izin etik KEPK/uji goniometer didanai hibah riset kampus/RS pendidikan).*

| Kuartal | Klinik Berbayar | Pendapatan (`Rp 3 jt/kl/bln`) | Biaya Variabel (Sken. A) | Biaya Tetap Operasional | Arus Kas Operasional Bersih (Sken. A) | Arus Kas Operasional Bersih (Sken. B) |
|---|---:|---:|---:|---:|---:|---:|
| **Q1 (Bln 1–3)** | 0 *(validasi & KEPK via hibah)* | Rp 0 | Rp 0 | Didanai hibah riset | Rp 0 | Rp 0 |
| **Q2 (Bln 4–6)** | 2 klinik | Rp 18.000.000 | Rp 1.981.440 | Rp 15.000.000 | **+Rp 1.018.560** | **+Rp 853.680** |
| **Q3 (Bln 7–9)** | 4 klinik | Rp 36.000.000 | Rp 3.962.880 | Rp 15.000.000 | **+Rp 17.037.120** | **+Rp 16.707.360** |
| **Q4 (Bln 10–12)** | 6 klinik | Rp 54.000.000 | Rp 5.944.320 | Rp 15.000.000 | **+Rp 33.055.680** | **+Rp 32.561.040** |
| **TOTAL TAHUN 1 (Q2–Q4)** | **36 klinik-bulan** | **Rp 108.000.000** | **Rp 11.888.640** | **Rp 45.000.000** | **+Rp 51.111.360 (`47,3%`)** | **+Rp 50.122.080 (`46,4%`)** |

*(Catatan keterbukaan `AGENT.md` Seksi 6: Angka arus kas operasional di atas adalah **sebelum gaji pendiri, pajak, CAC penjualan B2B, dan biaya perizinan SaMD lanjutan**).*

---

## 6. Versi Ringkas *Lean Canvas* (1 Halaman — Opsional Jika Panitia Meminta Format Lean Canvas)

| Blok Lean Canvas | Isi Ringkas Siap Tempel (`GerakPulih AI`) |
|---|---|
| **1. Problem** | (a) Penyintas stroke (`8,3/1.000`, SKI 2023; `Rp 7,2 T` / `9,5 juta` kasus BPJS 2025) berisiko berhenti latihan rumah setelah bulan ke-1 karena ongkos/transportasi; (b) Fotokopi/YouTube umum tidak menyesuaikan batas sudut & berisiko memicu nyeri bahu hemiplegia; (c) Mengirim video latihan lewat chat melanggar privasi & tidak skalabel bagi fisioterapis (`>25.000` orang, IFI 2026). |
| **2. Customer Segments** | **Pembayar:** Klinik fisioterapi swasta, unit rehab RS swasta, & *homecare* (SAM `450` fasilitas `[ASUMSI]`). **Pengguna:** Pasien pasca-stroke fase *step-down* (MAS $< 3$) & pendamping keluarga. |
| **3. Unique Value Proposition** | *Pendamping latihan duduk pasca-stroke berbasis pose on-device yang mengunci batas sudut terapis tanpa mengunggah video tubuh—mengubah pasien drop-off menjadi layanan hybrid berulang bagi klinik.* |
| **4. Solution** | (a) Skrining klinis & resep 2 gerakan duduk bidang frontal (`45°–85°`, *active-assisted*); (b) Pelacakan pose *on-device* MediaPipe WASM + *Calibration Gate* orientasi perangkat + *IoU lock*; (c) Klip audio luring + *Auto-Pause* bebas membungkuk + dasbor tren ringkas. |
| **5. Unfair Advantage** | Arsitektur video murni *on-device* selaras UU PDP No. 27/2022 + rancangan keselamatan klinis *Reject-by-Default* yang dibangun untuk validasi lokal bersama Sp.KFR/fisioterapis Indonesia *(bukan klaim monopoli permanen)*. |
| **6. Channels** | Penjualan langsung B2B ke klinik fisioterapi swasta/*homecare*, jejaring komunitas profesi fisioterapi (IFI), dan *onboarding* pasien di ruang kontrol klinik. |
| **7. Revenue Streams** | *Minimum Facility Fee* **`Rp 3.000.000 / klinik / bulan`** (kuota 85 pasien aktif; kelebihan `Rp 35.000/pasien/bln`) `[ASUMSI]`; hibah riset kampus/RS pendidikan untuk studi KEPK Q1. |
| **8. Cost Structure** | Variabel murni **`Rp 5.504–Rp 5.962/pasien/bln`** (AI `Rp 920` + WA `Rp 1.584–2.042` + Ops `Rp 3.000`); biaya tetap operasional **`Rp 5.000.000/bln`** (impas pada **2 klinik mitra**); COGS skala penuh **`Rp 13.504–Rp 13.962`** (`60,1%–61,4%` pada $N \ge 625$). |
| **9. Key Metrics** | (a) Keselamatan: rasio sesi *Reject-by-Default* & galat sudut MAE terhadap goniometer `[BELUM DIUJI]`; (b) Adopsi: retensi latihan rumah pasien 90 hari; (c) Bisnis: jumlah klinik aktif berbayar & rasio `LTV:CAC >= 3:1`. |
