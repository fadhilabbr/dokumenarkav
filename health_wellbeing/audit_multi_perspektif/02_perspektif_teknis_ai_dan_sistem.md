# AUDIT TEKNIS AI, COMPUTER VISION, SPEECH & SYSTEMS ENGINEERING
## Tinjauan Forensik Portofolio Health & Wellbeing (`00`, `01`, `hw_01`–`hw_05`) — Perspektif Penguji STEI ITB

**Dokumen Laporan:** `health_wellbeing/audit_multi_perspektif/02_perspektif_teknis_ai_dan_sistem.md`  
**Peran Penguji:** Auditor Teknis AI, Computer Vision, Speech Processing & Distributed Systems (STEI ITB)  
**Objek Audit (Read-Only):**
- [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md)
- [01_audit_dan_catatan_remediasi.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)
- [hw_01_bundajaga_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md)
- [hw_02_pulihsadar_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md)
- [hw_03_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md)
- [hw_04_ragakerja_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md)
- [hw_05_udararumah_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md)

**Standar Acuan Audit:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (Seksi 3, 4, 5, 7, 11, dan 12)  
**Tanggal Verifikasi Model, Tarif API & Kurs BI:** `2026-12-01` (Kurs Tengah BI acuan dokumen: `Rp 18.392 / USD`; verifikasi harga API melalui dokumentasi penyedia per `2026-12-01`).

> [!IMPORTANT]
> **Definisi Putusan Kualitatif Teknis (Tanpa Skor Angka / Tanpa Peringkat):**
> Sesuai `AGENT.md` Seksi 3 dan Seksi 11, laporan ini **tidak** menggunakan skor numerik maupun peringkat buatan. Setiap solusi dinilai memakai tiga putusan kualitatif rekayasa:
> - **`Kokoh Secara Arsitektur`**: Seluruh jalur inferensi, anggaran token/latensi, aritmetika biaya, aliran data, dan batas fisis telah sinkron serta terverifikasi.
> - **`Layak Bersyarat Teknis`**: Arsitektur inti dan aritmetika utama konsisten, tetapi menyisakan cacat sinkronisasi komponen/latensi atau asumsi batas fisis yang wajib ditambal sebelum implementasi penuh.
> - **`Rapuh Secara Rekayasa`**: Terdapat komponen hantu/hilang di jalur kritis, ketidakselarasan langsung antara klaim privasi/CV dengan kemampuan algoritma yang dipilih, atau celah *false negative* pada antarmuka ASR/VLM ke mesin aturan.

---

## 1. Ringkasan Eksekutif & Matriks Arsitektur/Aritmetika (`00`, `01`, `hw_01`–`hw_05`)

### 1.1 Kesimpulan Umum Lintas Portofolio
Pasca-remediasi dari `plan2/pengujian/02_uji_health_wellbeing.md`, ketujuh dokumen di `health_wellbeing/` menunjukkan peningkatan disiplin rekayasa yang signifikan:
1. **Normalisasi Model & Tarif (`2026-12-01`):** Seluruh dokumen telah membersihkan dependensi usang (`Gemini 2.0 Flash`, `Gemini 2.5 Flash`, `Edge-TTS` online) dan menyelaraskan tarif ke **`Gemini 3.5 Flash-Lite`** (`$0,30 / 1M` input multimodal termasuk gambar, `$2,50 / 1M` output), **`gpt-4o-mini`** (`$0,15 / $0,60` per 1M token), **`gpt-4o-mini-transcribe`** (`$0,003 / menit`), audio keluaran statis lokal (`Rp 0`), dan kurs BI **`Rp 18.392 / USD`** beserta dua skenario WhatsApp Cloud API Utility Indonesia (`Rp 395,88` IDR card vs `Rp 510,38` USD BSP).
2. **Aritmetika Dasar COGS & Margin Utama Akurat:** Audit ulang seluruh perkalian dan pembulatan pada Bagian 7 `hw_01`–`hw_05` serta tabel ringkas di `00_master_health_wellbeing.md` (Seksi 4, L62–66) mengonfirmasi bahwa angka **COGS total dan margin kotor operasional riil sudah dihitung ulang dengan benar**.
3. **Cacat Teknis Residual Lintas-Dokumen yang Masih Tersisa (`[CACAT RESIDUAL PASTI]`):**
   - **Nihilnya Anggaran *Thinking Tokens* (`thinking_budget`):** Pada `Gemini 3.5 Flash-Lite`, *reasoning/thinking tokens* ditagih dengan tarif **token output (`$2,50 / 1M`)** — yaitu **8,33× lebih mahal** daripada token input (`$0,30 / 1M`). Keempat solusi berbasis VLM (`hw_01`, `hw_02`, `hw_04`, `hw_05`) tidak menyebutkan konfigurasi `thinking_budget = 0` atau batas atasnya; pada skema JSON dokumen padat (`hw_02`) atau 4 foto (`hw_05`), *thinking* bawaan dapat menggandakan biaya output dan mendorong latensi p95 melewati target.
   - **Inkonsistensi Anggaran Token Gambar vs Resolusi:** `hw_01` menganggarkan `~1.000` input token per foto Buku KIA (`2.000` untuk 2 ekstraksi), sedangkan `hw_02` (`2.000 in/dok`), `hw_04` (`2.000 in/foto`), dan `hw_05` (`1.500 in/foto`) berbeda tanpa menyertakan aturan *client-side resize* (dimensi piksel & kompresi JPEG) untuk menyeimbangkan ketajaman OCR dengan latensi unggah jaringan seluler Indonesia.
   - **Ketidaksinkronan Lokal Antar-Bagian (`Bagian 4` vs `5` vs `6` vs `7`):** Ditemukan pada catatan sensitivitas token `hw_01` (L92), modul OCR lokal & rumus latensi suara `hw_02` (L45 vs L54–55, L66), kontradiksi geometri kamera & WASM FPS `hw_03` (L45–47, L65), absennya `gpt-4o-mini` di tabel latensi & kurangnya kamus idiom `hw_04` (L55, L66, L90), serta komponen yatim `gpt-4o-mini` dan kesalahan klaim `BlazeFace` sebagai *person blur* di `hw_05` (L56, L67).

### 1.2 Matriks Arsitektur, Verifikasi Aritmetika & Putusan Teknis (`00`, `01`, `hw_01`–`hw_05`)

| Berkas / Kode | Stack AI & Edge Aktif | Verifikasi Matematis COGS & Margin (Kurs `Rp 18.392`) | Sinkronisasi Antar Bagian (`4`, `5`, `6`, `7`) | Putusan Kualitatif Teknis |
|---|---|---|---|---|
| [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | Acuan seragam (`Gemini 3.5 Flash-Lite`, `gpt-4o-mini`, `gpt-4o-mini-transcribe`, klip lokal) | **Sinkron penuh** dengan angka Bagian 7 seluruh `hw_01`–`hw_05` (L62–66) | Konsisten pada standar model/kurs; belum mencantumkan standar `thinking_budget` & batas dimensi gambar | **Layak Bersyarat Teknis** |
| [01_audit_dan_catatan_remediasi.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md) | Log remediasi dari `plan2/pengujian/02` | Merujuk skenario WA IDR `Rp 395,88` & USD `Rp 510,38` secara konsisten (L27, L62) | Mengklaim seluruh cacat pasti telah ditutup (L14), padahal 5 file masih menyisakan cacat residual teknis di Bagian 4–7 | **Layak Bersyarat Teknis** |
| [hw_01_bundajaga_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md) | `Gemini 3.5 Flash-Lite` + `gpt-4o-mini-transcribe` + `gpt-4o-mini` (SBAR) + Rule Engine & Kamus Idiom + Audio Lokal | AI `Rp 1.048` · COGS `Rp 8.915` / `Rp 9.831` · Margin `40,6%` / `34,5%` (**Utama tepat**; **catatan sensitivitas L92 salah hitung**) | Kuota klip audio `20 dtk` (`15 mnt` $\ge 45$ klip) tidak sinkron dengan `30` SBAR (L46, L92); *viewfinder* kaku (L45) | **Layak Bersyarat Teknis** |
| [hw_02_pulihsadar_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md) | `Gemini 3.5 Flash-Lite` + `gpt-4o-mini` + `gpt-4o-mini-transcribe` + HTML5 Canvas + Komparator Python + Audio Lokal | AI `Rp 583` · COGS `Rp 10.958` / `Rp 11.645` · Margin `56,2%` / `53,4%` (**Tepat**) | **3 cacat:** OCR/regex lokal (L45) hilang di Bag. 5–6; latensi tanya suara (L66) salah tumpuk ke jalur foto; 2 LLM berurutan dipadatkan ke `1.600 ms` (L65) | **Layak Bersyarat Teknis** |
| [hw_03_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md) | `MediaPipe Pose Landmarker` WASM/WebGL (*on-device*) + `atan2` + `gpt-4o-mini-transcribe` + `gpt-4o-mini` + Audio Lokal | AI `Rp 673` · COGS `Rp 13.257` / `Rp 13.715` · Margin `62,1%` / `60,8%` (**Tepat**) | Kontradiksi geometri `rasio lebar bahu` (frontal) vs *fleksi bahu* (sagittal) (L45–46); acuan `telinga–bahu` (L47); gap `68 ms` vs `3–7 FPS` HP murah (L65) | **Layak Bersyarat Teknis** |
| [hw_04_ragakerja_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md) | `gpt-4o-mini-transcribe` + `Gemini 3.5 Flash-Lite` + `gpt-4o-mini` + BMKG/Open-Meteo + Rule Engine + Audio Lokal | AI `Rp 498` · COGS `Rp 4.998` (WA `Rp 0`) · Margin `58,4%` (**Tepat**) | **`gpt-4o-mini` hilang di tabel latensi L66**; tanpa kamus idiom deterministik; Web Push L92 absen di Bag. 5–6; detail BMKG `adm4` belum terdefinisi | **Rapuh Secara Rekayasa** |
| [hw_05_udararumah_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md) | `MediaPipe/BlazeFace` lokal + `Gemini 3.5 Flash-Lite` + MTBS Rule Engine + Audio Lokal | AI `Rp 213` · COGS `Rp 4.601` / `Rp 4.944` · Margin `54,0%` / `50,6%` (**Tepat**) | **`gpt-4o-mini` yatim di L67**; salah kaprah `BlazeFace` (hanya wajah) untuk *person blur* (L56); klaim anti-checklist tanpa anti-spoofing *Before-After* | **Rapuh Secara Rekayasa** |

---

## 2. Audit Teknis & Forensik Angka per Solusi

### 2.1 Evaluasi Sinkronisasi `00_master_health_wellbeing.md` & `01_audit_dan_catatan_remediasi.md`
- **Sinkronisasi Matriks (`00` L62–66):** Seluruh 5 baris harga, biaya AI, COGS Skenario A/B, dan margin riil di `00_master_health_wellbeing.md` identik dengan hitungan di Bagian 7 `hw_01`–`hw_05`. Tarif acuan di `00` (L48–54) juga akurat terhadap verifikasi API eksternal per `2026-12-01`: `Gemini 3.5 Flash-Lite` (`$0,30 / 1M` input teks/gambar/audio/video; `$2,50 / 1M` output termasuk *thinking tokens*), `gpt-4o-mini` (`$0,15 / $0,60` per 1M token), `gpt-4o-mini-transcribe` (`$0,003 / menit`), serta tarif WA Utility (`Rp 356,65 × 1,11 = Rp 395,88` dan `$0,0250 × 1,11 × Rp 18.392 = Rp 510,38`).
- **`[CACAT RESIDUAL PASTI]` pada `01` L14 & L38:**
  1. `01_audit_dan_catatan_remediasi.md` L14 menyatakan bahwa seluruh cacat `[PASTI SALAH / INKONSISTEN]` *"telah diremediasi penuh di dalam berkas `hw_01`–`hw_05`"*. Faktanya, proses remediasi memunculkan atau menyisakan cacat sinkronisasi baru di dalam Bagian 4–7 (terutama pada `hw_01` L92, `hw_02` L45/L66, `hw_04` L66, dan `hw_05` L56/L67).
  2. `01` L38 menyebut `hw_03` *"mencantumkan perangkat acuan FPS"*, padahal di `hw_03` L65 angka yang tercantum adalah latensi `41 ms p50 / 68 ms p95` per frame untuk laptop/Snapdragon 7xx tanpa menyebut angka FPS acuan secara eksplisit, dan hanya menyebut penurunan `3–7 FPS` pada Android RAM 2–3 GB.

---

### 2.2 Audit `HW-01` — [hw_01_bundajaga_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md)
**Putusan Teknis:** **`Layak Bersyarat Teknis`**

#### A. Forensik Angka, Token & Latensi
- **Perhitungan Utama COGS & Margin (Bagian 7, L92–105):**
  - `Gemini 3.5 Flash-Lite` (2 ekstraksi, total `2.000 in, 600 out`): $(2.000 \times 0,30 + 600 \times 2,50) / 10^6 = \$0,0021$.
  - `gpt-4o-mini-transcribe` (15 menit): $15 \times \$0,003 = \$0,0450$.
  - `gpt-4o-mini` (30 SBAR, total `30.000 in, 9.000 out`): $(30.000 \times 0,15 + 9.000 \times 0,60) / 10^6 = \$0,0099$.
  - Total AI = $\$0,0570 \times 18.392 = \text{Rp } 1.048,34 \approx \text{Rp } 1.048$.
  - WA IDR: $8 \times 395,88 = \text{Rp } 3.167,04 \approx \text{Rp } 3.167 \rightarrow \text{COGS} = \text{Rp } 8.915$ · Margin $(15.000 - 8.915)/15.000 = 40,57\% \approx \mathbf{40,6\%}$.
  - WA USD: $8 \times 510,38 = \text{Rp } 4.083,04 \approx \text{Rp } 4.083 \rightarrow \text{COGS} = \text{Rp } 9.831$ · Margin $(15.000 - 9.831)/15.000 = 34,46\% \approx \mathbf{34,5\%}$.
  - Margin AI saja: $(15.000 - 1.048)/15.000 = \mathbf{93,0\%}$. *(Seluruh hitungan utama ini akurat).*
- **Penjumlahan Latensi (Bagian 5, L68–69):**
  - Jalur suara: $400 + 600 + 5 + 550 + 20 = 1.575\text{ ms}$ (p50); $1.100 + 1.400 + 15 + 1.200 + 45 = 3.760\text{ ms}$ (p95). *(Tepat).*
  - Jalur foto KIA: $50 + 500 + 1.100 + 150 = 1.800\text{ ms}$ (p50); $100 + 1.500 + 2.600 + 300 = 4.500\text{ ms}$ (p95). *(Tepat secara aritmetika).*

#### B. `[CACAT RESIDUAL PASTI]`
1. **Kesalahan Aritmetika Catatan Sensitivitas Token (`hw_01` Bagian 7, L92):** Teks menulis *"apabila membutuhkan `4.000 in, 1.200 out` + 1× ulang foto buram, biayanya bertambah `~Rp 40–60/bulan`"*. Secara matematis, dasar `2.000 in, 600 out` berbiaya $\$0,0021 = \text{Rp } 38,62$. Menggandakannya ke `4.000 in, 1.200 out` sudah menjadi $\text{Rp } 77,25$ (**selisih $+\text{Rp } 38,62$ sebelum *retry***); jika ditambah 1× ulang foto buram (`2.000 in, 600 out` = $\text{Rp } 38,62$), total pertambahan biaya adalah **$+\text{Rp } 77,25\text{/bulan}$** (atau $+\text{Rp } 193,12\text{/bulan}$ apabila `4.000 in, 1.200 out` yang dimaksud berlaku per ekstraksi). Klaim `~Rp 40–60` tidak akurat.
2. **Ketidaksinkronan Kuota Klip Suara vs SBAR (`hw_01` Bagian 4 L46 vs Bagian 7 L92):** L46 membatasi catatan suara `maks 20 detik`, sehingga anggaran `15 menit/bulan` (`900 detik`) setara dengan **minimal 45 klip suara** (bahkan lebih jika rata-rata klip 10–15 detik), namun `gpt-4o-mini` hanya dianggarkan untuk `30 ringkasan SBAR`.
3. **Ketiadaan `thinking_budget` & Anggaran Token Gambar Ketat (`hw_01` Bagian 5 L55 & Bagian 7 L92):** Menganggarkan `~1.000` token input per foto Buku KIA (*system prompt* + skema JSON + piksel gambar tabel padat) terlalu sempit dibanding `hw_02`/`hw_04` (`2.000 in/foto`), dan ketiadaan batas *thinking tokens* dapat memicu lonjakan biaya `$2,50/1M`.

#### C. `[HIPOTESIS TEKNIS BELUM TERUJI]`
1. **OCR Tulisan Tangan Tabel Buku KIA & Variasi Edisi (`hw_01` Bagian 4 L45, Bagian 5 L59 & L63):** Tulisan tangan bidan (tensi `140/90`, Hb `9,2`, usia gestasi, edema) kerap miring, bertumpuk garis tabel, atau memakai pulpen pudar. Selain itu, *viewfinder template* kaku pada `L45`/`L59` mengasumsikan posisi kolom Nama/NIK seragam, padahal Buku KIA cetakan Kemenkes 2015, 2020, dan 2023/2024 memiliki tata letak halaman ringkasan yang berbeda—berisiko gagal menutup PII atau memotong baris klinis.
2. **Akurasi `gpt-4o-mini-transcribe` pada Aksen Daerah & *Code-Switching* Medis (`hw_01` Bagian 5 L55 & L64):** Istilah seperti *"ulu hati"*, *"nyeri sebah"*, *"kunang-kunang"*, atau istilah lokal Jawa/Sunda dari ibu cemas di kamar bising belum teruji tidak mengalami *substitution error* oleh STT yang dapat membuat kamus idiom gagal mencocokkan kata kunci.

---

### 2.3 Audit `HW-02` — [hw_02_pulihsadar_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md)
**Putusan Teknis:** **`Layak Bersyarat Teknis`**

#### A. Forensik Angka, Token & Latensi
- **Perhitungan Utama COGS & Margin (Bagian 7, L89–102):**
  - `Gemini 3.5 Flash-Lite` (4 foto, `8.000 in, 2.000 out`): $(8.000 \times 0,30 + 2.000 \times 2,50)/10^6 = \$0,0074$.
  - `gpt-4o-mini` (20 sesi, `30.000 in, 8.000 out`): $(30.000 \times 0,15 + 8.000 \times 0,60)/10^6 = \$0,0093$.
  - `gpt-4o-mini-transcribe` (5 menit): $5 \times \$0,003 = \$0,0150$.
  - Total AI = $\$0,0317 \times 18.392 = \text{Rp } 583,03 \approx \text{Rp } 583$.
  - WA IDR: $6 \times 395,88 = \text{Rp } 2.375,28 \approx \text{Rp } 2.375 \rightarrow \text{COGS} = \text{Rp } 10.958$ · Margin $(25.000 - 10.958)/25.000 = \mathbf{56,2\%}$.
  - WA USD: $6 \times 510,38 = \text{Rp } 3.062,28 \approx \text{Rp } 3.062 \rightarrow \text{COGS} = \text{Rp } 11.645$ · Margin $(25.000 - 11.645)/25.000 = \mathbf{53,4\%}$.
  - Margin AI saja: $(25.000 - 583)/25.000 = \mathbf{97,7\%}$. *(Seluruh hitungan biaya akurat).*
- **Penjumlahan Latensi (Bagian 5, L65–66):**
  - Jalur foto: $50 + 600 + 1.600 + 10 + 50 = 2.310\text{ ms}$ (p50); $100 + 1.800 + 3.800 + 30 + 120 = 5.850\text{ ms}$ (p95). *(Secara penjumlahan tepat, tetapi rincian teknisnya cacat — lihat di bawah).*

#### B. `[CACAT RESIDUAL PASTI]`
1. **Komponen Hantu & Kontradiksi *Data Flow* OCR/Regex Lokal (`hw_02` Bagian 4 L45 vs Bagian 5 L54–55, L58, L65 & Bagian 6 L78):**
   - `L45` menyatakan bahwa kuas *freehand* *"dibantu deteksi pola lokal ringan (regex/OCR kata kunci) sebagai pengingat area yang mungkin terlewat"*.
   - Sebagaimana ditegaskan `AGENT.md` Seksi 7 #4, *regex* tidak dapat bekerja pada piksel gambar mentah tanpa mesin OCR! Untuk melakukan *"regex/OCR kata kunci"* **di perangkat sebelum unggah**, sistem wajib memuat pustaka OCR browser (misalnya `Tesseract.js` WASM, ~10–15 MB + pemrosesan CPU 1.500–4.000 ms pada HP Android menengah-bawah).
   - Namun pustaka OCR lokal tersebut **tidak terdaftar** pada daftar komponen Bagian 5 (`L54–55`), **tidak disebut** di matriks MVP Bagian 6 (`L78`), dan **tidak masuk** ke anggaran latensi `Masking freehand klien lokal (50 ms p50 / 100 ms p95)` (`L65`). Waktu `50 ms` hanya cukup untuk menggambar goresan kuas HTML5 Canvas, mustahil menjalankan OCR lokal!
2. **Rumus Latensi `Jalur Tanya Suara Opsional` Cacat Secara Arsitektural (`hw_02` Bagian 5, L66):**
   - `L66` menulis: `+ unggah audio & gpt-4o-mini-transcribe (+600 ms p50 / +1.400 ms p95) -> Total ~2.910 ms p50 / ~7.250 ms p95`.
   - Angka itu menjumlahkan latensi suara ke atas **`Jalur Analisis Foto Resume/Lab` (`2.310 / 5.850 ms`)**! Padahal pasien menanyakan pertanyaan suara terhadap **daftar tilik yang sudah terkonfirmasi** (`L54`), bukan mengunggah ulang 4 foto resume sekaligus setiap kali bertanya. Selain salah basis, jalur tanya suara ini juga menghilangkan waktu inferensi **`gpt-4o-mini`** untuk menjawab pertanyaan *citation-anchored* tersebut!
3. **Pemadatan Tidak Realistis Dua LLM Sekuensial + Celah *Thinking Tokens* (`hw_02` Bagian 5, L54 & L65):**
   - `L65` menggabungkan panggilan **`Gemini 3.5 Flash-Lite`** + **`gpt-4o-mini`** dalam satu baris **`1.600 ms p50 / 3.800 ms p95`**. Bandingkan dengan `hw_01` (L68–69) di mana `Gemini 3.5 Flash-Lite` saja butuh `1.100 / 2.600 ms` dan `gpt-4o-mini` saja butuh `550 / 1.200 ms` untuk input lebih ringan. Dua panggilan sekuensial atas resume medis yang padat (ditambah risiko *thinking tokens* jika `thinking_budget` tidak dimatikan) sangat rentan melampaui `1.600 ms p50`.

#### C. `[HIPOTESIS TEKNIS BELUM TERUJI]`
1. **Integritas *Citation-Anchoring* Lintas 2 Model (`hw_02` Bagian 5, L54):** Jika `Gemini 3.5 Flash-Lite` mengekstrak teks mentah lalu `gpt-4o-mini` menyusun JSON *citation-anchored*, tidak ada mekanisme deterministik (*exact/fuzzy substring check*) yang ditulis untuk memverifikasi bahwa string kutipan yang dihasilkan `gpt-4o-mini` benar-benar identik dengan hasil OCR sumber (rentan *drift* kutipan).
2. **Ketergantungan Audio Lokal Statis pada Pasien Pasca-Operasi (`hw_02` Bagian 5, L55):** Klip audio statis (`Rp 0`) memadai untuk alarm darurat generik, tetapi tidak dapat membacakan poin instruksi spesifik resume pulang pasien berliterasi rendah/gangguan penglihatan pasca-anestesi.

---

### 2.4 Audit `HW-03` — [hw_03_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md)
**Putusan Teknis:** **`Layak Bersyarat Teknis`**

#### A. Forensik Angka, Token & Latensi
- **Perhitungan Utama COGS & Margin (Bagian 7, L89–102):**
  - `MediaPipe Pose`: `Rp 0` (*on-device*).
  - `gpt-4o-mini-transcribe` (10 menit): $10 \times \$0,003 = \$0,0300$.
  - `gpt-4o-mini` (12 ringkasan, `20.000 in, 6.000 out`): $(20.000 \times 0,15 + 6.000 \times 0,60)/10^6 = \$0,0066$.
  - Total AI = $\$0,0366 \times 18.392 = \text{Rp } 673,15 \approx \text{Rp } 673$.
  - WA IDR: $4 \times 395,88 = \text{Rp } 1.583,52 \approx \text{Rp } 1.584 \rightarrow \text{COGS} = \text{Rp } 13.257$ · Margin $(35.000 - 13.257)/35.000 = 62,12\% \approx \mathbf{62,1\%}$.
  - WA USD: $4 \times 510,38 = \text{Rp } 2.041,52 \approx \text{Rp } 2.042 \rightarrow \text{COGS} = \text{Rp } 13.715$ · Margin $(35.000 - 13.715)/35.000 = 60,81\% \approx \mathbf{60,8\%}$.
  - Margin AI saja: $(35.000 - 673)/35.000 = \mathbf{98,1\%}$. *(Seluruh hitungan biaya akurat).*
- **Penjumlahan Latensi (Bagian 5, L65–66):**
  - Jalur pose *per frame*: $25 + 1 + 15 = 41\text{ ms}$ (p50); $50 + 3 + 15 = 68\text{ ms}$ (p95). *(Catatan: klip audio 15 ms tidak diputar setiap frame, sehingga angka ini konservatif sebagai batas atas per frame di perangkat acuan; namun kontras dengan Android murah — lihat di bawah).*
  - Jalur suara pasca-sesi: $400 + 600 + 550 + 50 = 1.600\text{ ms}$ (p50); $1.100 + 1.400 + 1.200 + 150 = 3.850\text{ ms}$ (p95). *(Tepat).*

#### B. `[CACAT RESIDUAL PASTI]`
1. **Kontradiksi Geometri *Calibration Gate* vs Bidang Gerakan (*2D Foreshortening*) (`hw_03` Bagian 4, L45–46):**
   - `L46` merancang *Calibration Gate* dengan memeriksa **`rasio lebar bahu`** dan *"posisi duduk menghadap/sejajar kamera"* untuk mencegah *2D foreshortening*. Pemeriksaan *rasio lebar bahu* secara fisik hanya bermakna apabila pengguna **menghadap langsung ke kamera (bidang frontal/koronal)**.
   - Namun `L45` menetapkan latihan utama **`seated shoulder flexion sub-maksimal <90°`**. Dalam biomekanika, **fleksi bahu** (*shoulder flexion*, mengangkat lengan lurus ke depan) terjadi di **bidang sagital**! Jika kamera berada di **depan (frontal)** karena dipaksa oleh gerbang *rasio lebar bahu*, lengan yang bergerak ke arah kamera mengalami ***2D foreshortening* ekstrem** (proyeksi panjang lengan menyusut sebesar $\sin\theta$, sehingga sudut elevasi tampak jauh lebih kecil atau kacau pada proyeksi 2D)! Sebaliknya, jika kamera diletakkan di samping (sagital), *rasio lebar bahu* menyusut mendekati nol dan gerbang kalibrasi akan menolak pengguna! Untuk sudut kamera frontal, gerakan yang geometris valid pada bidang 2D adalah *shoulder abduction* (angkat menyamping), bukan *shoulder flexion*!
   - Selain itu, dokumen tidak menegaskan apakah kalkulasi vektor memakai **`landmarks` 2D** atau **`worldLandmarks` 3D metrik (meter)** dari MediaPipe Pose Landmarker (di mana `worldLandmarks` mengurangi *foreshortening* skala 2D tetapi tetap membawa *noise* estimasi kedalaman $Z$ monokuler saat pinggul teroklusi).
2. **Referensi Vertikal `Telinga–Bahu` Tidak Valid Secara Biomekanis pada Pasien Stroke (`hw_03` Bagian 4, L47):**
   - `L47` menulis *"rumus vektor deterministik (`atan2` dengan referensi vertikal gravitasi telinga–bahu bila pinggul teroklusi meja/pakaian)"*.
   - Garis `telinga–bahu` **bukan** vektor gravitasi tetap! Pasien pasca-stroke sering mengalami *lateral head tilt* (kepala miring), *forward head posture*, atau asimetri tonus otot leher (*hemiparesis*). Memakai garis telinga–bahu sebagai sumbu vertikal referensi $0^\circ$ akan menghasilkan bias sudut sistematis sebesar $10^\circ$–$25^\circ$. Seharusnya sumbu vertikal mutlak mengambil sumbu gravitasi kamera/perangkat (`DeviceOrientationEvent` / akselerometer pada ponsel, atau garis vertikal sumbu $Y$ citra jika kamera terkalibrasi tegak).
3. **Kesenjangan Performa WASM di Target Perangkat Nyata & Celah *Single-Person Lock* (`hw_03` Bagian 5 L54 & L65; Bagian 6 L80):**
   - `L65` mencantumkan p95 `68 ms` (~14,7 FPS) untuk laptop/Snapdragon 7xx, lalu di dalam tanda kurung mengakui performa jatuh ke **`3–7 FPS` (`143–333 ms/frame`) pada HP Android RAM 2–3 GB** (profil perangkat mayoritas pasien Indonesia seperti Bapak Rahmat di `hw_01`/`hw_03`). Pada `3–7 FPS` (sering terjadi saat WebGL *delegate* gagal dan jatuh ke CPU WASM XNNPACK atau mengalami *thermal throttling*), *state machine* histeresis repetisi tidak cukup rapat menangkap puncak gerak maupun menghentikan kompensasi cepat. Selain itu, waktu *cold-start* unduh & kompilasi model MediaPipe `.task` + WASM (~10–15 MB) dan latensi `ImageBitmap`/canvas *readback* belum tercatat.
   - `L46` menyebut *single-person tracking lock*, tetapi jika `MediaPipe PoseLandmarker` dijalankan dengan `numPoses = 1` tanpa *tracker* ID berbasis IoU *bounding-box*, detektor BlazePose dapat berpindah kunci ke anggota keluarga yang melintas ketika pasien diam. Dibutuhkan `numPoses >= 2` + penguncian *IoU/centroid* persisten atau *Reject-by-Default* saat terdeteksi $>1$ orang.
   - `L80` menyebut *"berjalan lokal di peramban & SQLite lokal"* sekaligus klaim demo tanpa internet; perlu penegasan apakah SQLite berjalan via server Python/Node *localhost* atau via `SQLite-WASM/OPFS` di browser.

#### C. `[HIPOTESIS TEKNIS BELUM TERUJI]`
1. **Galat Sudut *WorldLandmarks* vs Goniometer pada Pakaian Rumah Longgar (`hw_03` Bagian 5 L61 & L63):** Daster/sarung/baju rumah longgar dan cahaya kamar redup dapat menggeser titik sendi bahu/siku MediaPipe secara signifikan; belum ada data empiris MAE pada 30 relawan sehat.

---

### 2.5 Audit `HW-04` — [hw_04_ragakerja_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md)
**Putusan Teknis:** **`Rapuh Secara Rekayasa`**

#### A. Forensik Angka, Token & Latensi
- **Perhitungan Utama COGS & Margin (Bagian 7, L90–99):**
  - `gpt-4o-mini-transcribe` ($25 \times 15\text{ dtk} = 6,25\text{ menit}$): $6,25 \times \$0,003 = \$0,01875$.
  - `Gemini 3.5 Flash-Lite` (2 foto, `4.000 in, 1.000 out`): $(4.000 \times 0,30 + 1.000 \times 2,50)/10^6 = \$0,00370$.
  - `gpt-4o-mini` (25 ringkasan, `15.000 in, 4.000 out`): $(15.000 \times 0,15 + 4.000 \times 0,60)/10^6 = \$0,00465$.
  - Total AI = $\$0,02710 \times 18.392 = \text{Rp } 498,42 \approx \text{Rp } 498$.
  - Total COGS (`WA Rp 0`): $498 + 0 + 1.200 + 1.800 + 1.500 = \text{Rp } 4.998$.
  - Margin AI: $(12.000 - 498)/12.000 = \mathbf{95,9\%}$ · Margin riil: $(12.000 - 4.998)/12.000 = 58,35\% \approx \mathbf{58,4\%}$. *(Hitungan biaya akurat).*
- **Penjumlahan Latensi (Bagian 5, L66–67):**
  - Jalur suara: $350 + 550 + 15 + 20 = 935\text{ ms}$ (p50); $1.000 + 1.300 + 40 + 20 = 2.360\text{ ms}$ (p95). *(Penjumlahan cocok, tetapi **menghilangkan 1 tahap inferensi wajib** — lihat cacat di bawah).*
  - Jalur foto postur: $40 + 500 + 1.100 + 150 = 1.790\text{ ms}$ (p50); $90 + 1.400 + 2.600 + 350 = 4.440\text{ ms}$ (p95). *(Tepat secara aritmetika).*

#### B. `[CACAT RESIDUAL PASTI]`
1. **Penghilangan Tahap Inferensi `gpt-4o-mini` dari Jalur Kritis Latensi (`hw_04` Bagian 5 L55 & Bagian 7 L90 vs Bagian 5 L66):**
   - `L55` dan `L90` mendefinisikan `gpt-4o-mini` berjalan **25 kali/bulan** (setiap hari kerja!) untuk merangkum saran jeda singkat saat *check-in*. Namun di `L66` (`Jalur Check-in Suara Pra-Shift`), **`gpt-4o-mini` hilang sepenuhnya dari rantai latensi**! Mengacu ke standar `hw_01`/`hw_03` (`~550 ms p50 / ~1.200 ms p95`), latensi riil seharusnya **~1.485 ms p50 / ~3.560 ms p95** (melanggar `AGENT.md` Seksi 5 #5).
2. **Celah *False Negative* Antarmuka STT ke Mesin Aturan Tanpa Kamus Idiom Deterministik (`hw_04` Bagian 5 L55–56 vs Bagian 6 L85):**
   - Di `L55`, `gpt-4o-mini` dilarang memproses atau mereduksi *red flag* medis. Di sisi lain, masukan pekerja berasal dari *check-in* suara bebas 15 detik dalam *"bahasa santai/istilah lapangan"* (misal L85: *"baru tidur 4 jam dan mata sempat merem"*).
   - Berbeda dengan `hw_01` yang merancang **kamus sinonim idiom lokal deterministik** secara eksplisit, `hw_04` tidak menyebutkan kamus slang kelelahan/kardiak maupun gerbang tombol tertutup sebagai jalur keselamatan utama sebelum suara (`L66` hanya menyebut tombol 3 ketuk sebagai *fallback*, bukan gerbang primer). Akibatnya, satu kesalahan transkripsi ASR di gudang bising (`"merem"` $\rightarrow$ `"malam"`, `"kliyengan"` $\rightarrow$ `"kelilingan"`) akan **meloloskan *near-miss microsleep*** tanpa memicu protokol *stop-work*!
3. **Arsitektur API Cuaca BMKG Tidak Lengkap (`hw_04` Bagian 4 L46 & Bagian 5 L56, L66, L71):**
   - Berdasarkan verifikasi endpoint resmi BMKG (`https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4={kode_wilayah_tingkat_iv}`), API publik BMKG menggunakan **kode wilayah administrasi tingkat IV (`adm4` kelurahan/desa)**, memiliki *rate limit* **60 permintaan/menit per IP**, interval data **per 3 jam** (pembaruan 2×/hari), dan **mewajibkan atribusi sumber BMKG**.
   - `hw_04` belum merancang: (a) mekanisme pemetaan koordinat GPS/lokasi gudang ke kode `adm4` Kemendagri, (b) kebijakan *shared cache* per `adm4` di backend (agar ratusan pekerja satu kawasan industri tidak menembus batas 60 req/min per IP jika dipanggil dari backend tunggal), (c) atribusi wajib BMKG di UI, dan (d) pemisahan suhu luar ruangan BMKG vs suhu panas dalam ruang gudang beratap seng (*heat index* dalam ruang sering lebih tinggi $+3^\circ\text{C}$–$8^\circ\text{C}$ dari prakiraan cuaca luar ruangan).
4. **Inkonsistensi `PWA Web Push` (`hw_04` Bagian 7 L92 vs Bagian 5–6 & Platform iOS):**
   - `L92` menuliskan `PWA Web Push`, padahal tidak ada arsitektur *Push Server* (VAPID/Service Worker) di Bagian 5 atau Bagian 6, dan tidak dicatat syarat platform iOS Safari (wajib *Add to Home Screen* sejak iOS 16.4+, sesuai `AGENT.md` Seksi 4 #5).

#### C. `[HIPOTESIS TEKNIS BELUM TERUJI]`
1. **Akurasi ASR pada Kebisingan Gudang/Mesin & VLM Postur 2D (`hw_04` Bagian 5 L63–64):** Kinerja `gpt-4o-mini-transcribe` pada kebisingan mesin diesel/forklift (>70 dB) dan ketepatan `Gemini 3.5 Flash-Lite` menilai *neutral spine* dari foto samping pekerja tanpa titik sendi geometris belum diuji.

---

### 2.6 Audit `HW-05` — [hw_05_udararumah_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md)
**Putusan Teknis:** **`Rapuh Secara Rekayasa`**

#### A. Forensik Angka, Token & Latensi
- **Perhitungan Utama COGS & Margin (Bagian 7, L87–100):**
  - `Gemini 3.5 Flash-Lite` inspeksi 4 foto (`6.000 in, 1.200 out`): $(6.000 \times 0,30 + 1.200 \times 2,50)/10^6 = \$0,0048$.
  - `Gemini 3.5 Flash-Lite` 2 verifikasi *Before-After* (`6.000 in, 2.000 out`): $(6.000 \times 0,30 + 2.000 \times 2,50)/10^6 = \$0,0068$.
  - Total AI = $\$0,0116 \times 18.392 = \text{Rp } 213,35 \approx \text{Rp } 213$.
  - WA IDR: $3 \times 395,88 = \text{Rp } 1.187,64 \approx \text{Rp } 1.188 \rightarrow \text{COGS} = \text{Rp } 4.601$ · Margin $(10.000 - 4.601)/10.000 = 53,99\% \approx \mathbf{54,0\%}$.
  - WA USD: $3 \times 510,38 = \text{Rp } 1.531,14 \approx \text{Rp } 1.531 \rightarrow \text{COGS} = \text{Rp } 4.944$ · Margin $(10.000 - 4.944)/10.000 = 50,56\% \approx \mathbf{50,6\%}$.
  - Margin AI saja: $(10.000 - 213)/10.000 = \mathbf{97,9\%}$. *(Hitungan biaya akurat).*
- **Penjumlahan Latensi (Bagian 5, L64):**
  - $60 + 800 + 1.500 + 10 + 50 = 2.420\text{ ms}$ (p50); $130 + 2.200 + 3.400 + 30 + 120 = 5.880\text{ ms}$ (p95). *(Penjumlahan konsisten, namun angka per tahap terlalu optimistis untuk 4 foto — lihat di bawah).*

#### B. `[CACAT RESIDUAL PASTI]`
1. **Komponen Yatim `gpt-4o-mini` Tidak Sinkron (`hw_05` Bagian 5, L67 vs L52–53, Bagian 6, Bagian 7 L87):**
   - `L67` mencantumkan tarif **`gpt-4o-mini` (`$0,15 / $0,60`, *"opsional penyusunan ringkasan kader"*)**, tetapi `gpt-4o-mini` **tidak tercantum** pada daftar komponen AI Bagian 5 (`L52–53`), tidak ada di tabel demo Bagian 6 (`L74–80`), dan **tidak dihitung** pada Unit Economics Bagian 7 (`L87`, yang hanya menghitung 2 pemanggilan `Gemini 3.5 Flash-Lite`).
2. **Kesalahan Teknis Klaim `MediaPipe/BlazeFace` sebagai *Face/Person Blur* (`hw_05` Bagian 4 L45, Bagian 5 L56, Bagian 6 L77):**
   - `L56` dan `L77` mengklaim *"client-side face/person blur"* dijalankan oleh **`MediaPipe/BlazeFace`**.
   - Secara teknis Computer Vision, **BlazeFace (`MediaPipe FaceDetector`) hanya mendeteksi wajah menghadap/semi-samping**, dan **sama sekali tidak mendeteksi tubuh manusia (*person*)**! Di ruang sempit kontrakan 1 kamar, balita atau penghuni yang membelakangi kamera, tertidur menyamping, atau wajahnya terhalang benda tidak akan terdeteksi oleh BlazeFace sehingga **tubuh/pakaian penghuni tetap terkirim tidak terburamkan ke API VLM cloud**. Untuk *person blur*, diperlukan **`MediaPipe Image Segmenter` (Selfie/Multiclass Segmentation)** atau detektor objek manusia (misal `COCO-SSD` / `YOLOv8n` ONNX/WASM) — yang jauh lebih berat dari BlazeFace.
3. **Anggaran Latensi Terlalu Optimistis untuk 4 Foto Berurutan (`hw_05` Bagian 5, L64):**
   - Menjalankan inferensi deteksi lokal + *canvas Gaussian blur* + *downscaling/compression* JPEG pada **4 foto resolusi ponsel** dalam **`60 ms p50 / 130 ms p95`** (~15–32 ms/foto termasuk *image decode* dan re-encode) tidak realistis pada browser ponsel menengah-bawah. Demikian pula unggah **4 foto** sekaligus dalam `800 ms p50 / 2.200 ms p95` belum menetapkan batas ukuran berkas target (misal maksimal `1024 px`, `<=150 KB/foto` = `600 KB` total) di jaringan seluler padat penduduk.

#### C. `[HIPOTESIS TEKNIS BELUM TERUJI]`
1. **Nilai Tambah VLM vs *Static Checklist* & Celah *Spoofing* Foto *Before-After* (`hw_05` Bagian 3 L39, Bagian 4 L45, Bagian 5 L52 & L60):**
   - Belum ada bukti empiris bahwa `Gemini 3.5 Flash-Lite` mampu mendeteksi tatakan dispenser/kaleng kecil di sudut gelap/berantakan kontrakan dengan *precision/recall* yang memadai tanpa banjir *false positive* (`"benda mirip wadah"`).
   - Untuk verifikasi *Before-After* kader Jumantik, sistem tidak merancang kontrol **anti-*spoofing***: tidak ada larangan unggah foto dari galeri (*live camera capture only* via `capture="environment"` + deteksi manipulasi dasar) dan tidak ada verifikasi kesamaan latar ruang antara foto *Before* dan *After* (warga bisa memotret ember tertutup milik tetangga atau sudut bersih lain).
2. **Catatan Uji 100% pada `hw_05` L61:** Target *"sensitivitas (recall) 100% skenario simulasi demam/syok/napas cepat"* hanya sah sebagai cakupan *unit test* mesin aturan **deterministik** MTBS, tidak boleh ditafsirkan sebagai akurasi klinis model VLM.

---

## 3. 10 Pertanyaan Pembunuh Penguji STEI ITB (2 per Solusi) & Strategi Mitigasi Rekayasa

### 3.1 `HW-01` — BundaJaga AI
1. **Q1 (CV/OCR & Privasi *Viewfinder*):** *"Buku KIA terbitan 2015, 2020, dan 2023–2024 punya posisi kolom Nama/NIK dan tabel ANC yang berbeda-beda, sementara tulisan tangan bidan sering melintang antar-baris. Bagaimana `viewfinder template` kaku menjamin NIK tidak bocor ke Gemini, dan mengapa kuota `1.000 input token` plus catatan sensitivitas `Rp 40–60` tidak cocok dengan hitungan Anda sendiri?"*
   - **Mitigasi Rekayasa:** (a) Ganti *viewfinder* statis tunggal menjadi **pemilih templat per edisi Buku KIA + kuas *freehand black-box*** wajib di pratinjau sebelum unggah (mengadopsi pola `hw_02`); (b) Koreksi catatan sensitivitas L92 menjadi `~Rp 77–193/bulan`, kunci `thinking_budget = 0`, dan naikkan alokasi standar ke `~2.000 in / 500 out` per foto Buku KIA.
2. **Q2 (Speech & Sinkronisasi Kuota):** *"Anda membatasi audio `maks 20 detik` (`15 menit/bln` = minimal 45 klip), tetapi hanya menganggarkan `30` ringkasan SBAR. Lebih kritis lagi: jika `gpt-4o-mini-transcribe` salah mentranskripsi aksen daerah (`'ulu hati'` atau `'sebah'`) di ruangan bising, bukankah pencocokan kamus idiom deterministik tetap mengalami false negative?"*
   - **Mitigasi Rekayasa:** (a) Sinkronkan kuota menjadi `30 klip × maks 20 detik = 10 menit/bulan` (`$0,030`) atau naikkan SBAR ke `45/bulan`; (b) Tegaskan aturan antarmuka bahwa **tombol visual tertutup + audio lokal adalah gerbang wajib triase** (bukan suara bebas), tambahkan *fuzzy phonetic matching* (Levenshtein/metaphone ringan) di atas kamus idiom, dan tampilkan hasil transkrip ke pengguna untuk konfirmasi cepat.

### 3.2 `HW-02` — PulihSadar AI
3. **Q3 (Data Flow & Komponen Hantu OCR Lokal):** *"Di Bagian 4 baris 45, Anda menjanjikan deteksi pola lokal `(regex/OCR kata kunci)` di perangkat sebelum foto diunggah. Regex tidak bisa membaca piksel gambar! Di mana modul WASM OCR-nya di Bagian 5–6, dan bagaimana mungkin ia selesai dalam `50 ms p50`?"*
   - **Mitigasi Rekayasa:** Pilih salah satu secara tegas dan sinkronkan seluruh dokumen: **Opsi A (Disarankan untuk 24 jam):** hapus klaim OCR lokal di browser dan pertahankan **kuas *freehand redaction*** + panduan visual sorot area wajib (*header, No. RM, paragraf pembuka*) sehingga `50 ms` benar-benar jujur; atau **Opsi B:** tambahkan `Tesseract.js` WASM secara eksplisit di Bagian 5–6 dengan beban unduh `~10–15 MB` (di-*cache* PWA) dan latensi lokal `1.500–4.000 ms`.
4. **Q4 (Pemodelan Latensi & Integritas *Citation-Anchoring*):** *"Mengapa di baris 66 jalur tanya suara Anda menjumlahkan `+600 ms` ke atas jalur analisis 4 foto (`2.310 ms`) dan melupakan latensi `gpt-4o-mini`? Lalu bagaimana Anda membuktikan secara sistem bahwa `gpt-4o-mini` tidak memelintir kutipan asli dari `Gemini 3.5 Flash-Lite`?"*
   - **Mitigasi Rekayasa:** (a) Pisahkan jalur tanya suara sebagai alur mandiri: `unggah audio (350 ms) + STT (550 ms) + gpt-4o-mini QA (550 ms) + render (40 ms) = ~1.490 ms p50 / ~3.450 ms p95`; (b) Pisahkan estimasi latensi `Gemini 3.5 Flash-Lite` (`1.200 ms`) + `gpt-4o-mini` (`650 ms`) atau gabungkan ke 1 panggilan terstruktur `Gemini 3.5 Flash-Lite` (`thinking_budget = 0`) + tambahkan **validator *substring matching* deterministik** di Python agar setiap kutipan wajib terverifikasi ada di teks sumber OCR.

### 3.3 `HW-03` — GerakPulih AI
5. **Q5 (Geometri CV & *2D Foreshortening*):** *"Gerbang kalibrasi Anda mengecek `rasio lebar bahu` yang memaksa pasien menghadap kamera (bidang frontal), padahal latihan utama Anda adalah `fleksi bahu <90°` yang terjadi di bidang sagital! Dari depan, lengan yang diangkat ke depan memendek oleh proyeksi 2D, ditambah sumbu vertikal `telinga–bahu` akan miring pada pasien stroke dengan asimetri leher. Bagaimana sudut Anda bisa dipercaya?"*
   - **Mitigasi Rekayasa:** (a) Pisahkan mode kamera berdasarkan jenis latihan: **frontal** untuk *shoulder abduction / elbow flexion* di bidang koronal, dan **sagital (samping 90°)** untuk *seated shoulder flexion* (mengganti cek *rasio lebar bahu* menjadi *rasio jarak bahu–pinggul* serta visibilitas sisi tubuh target); (b) Uji pemanfaatan **`worldLandmarks` 3D metrik** dibandingkan proyeksi 2D dan ganti referensi gravitasi `telinga–bahu` dengan **`DeviceOrientationEvent` / sumbu vertikal Y kamera terkalibrasi datar**.
6. **Q6 (Performa WASM HP Murah & *Single-Person Lock*):** *"Anda menulis latensi `68 ms` (14,7 FPS), tetapi di kurung mengakui Android RAM 2–3 GB turun ke `3–7 FPS` (`143–333 ms/frame`). Dengan jeda 300 ms antar-frame dan `numPoses=1`, apa yang mencegah tracker MediaPipe meloncat mengunci cucu/perawat yang lewat di belakang pasien?"*
   - **Mitigasi Rekayasa:** (a) Laporkan p95 secara jujur berdasarkan target Android RAM 2–3 GB (`~150–330 ms/frame`), wajibkan `runningMode: "LIVE_STREAM"`, model `pose_landmarker_lite` di-*cache* Service Worker, dan *downscale* frame input ke `320×240` atau `480×360` sebelum inferensi; (b) Implementasikan `numPoses: 2` + **pelacak persistensi *bounding-box IoU* / jarak *centroid* antar-frame** yang membekukan (*Reject-by-Default*) hitungan repetisi jika terdeteksi $>1$ rangka di zona utama.

### 3.4 `HW-04` — RagaKerja AI
7. **Q7 (Arsitektur Latensi & *False Negative* Slang ASR):** *"Anda menganggarkan `25` panggilan `gpt-4o-mini` per pekerja per bulan di Bagian 5 dan 7, tetapi menghapusnya dari jalur kritis latensi baris 66. Lebih fatal lagi: tanpa kamus idiom deterministik seperti di `hw_01`, apa yang terjadi jika pekerja gudang berteriak di dekat forklift `'mata sempat merem'` dan STT menulis `'malam sempat beres'`?"*
   - **Mitigasi Rekayasa:** (a) Masukkan `gpt-4o-mini` (`~550 ms p50 / ~1.200 ms p95`) ke jalur latensi baris 66 (atau hapus sepenuhnya dari Bagian 5 & 7 jika diganti template deterministik); (b) Jadikan **kuesioner tombol cepat 3-ketuk** (kantuk berat / *near-miss* / pusing-nyeri dada) sebagai **gerbang keselamatan primer**, dan lengkapi jalur suara opsional dengan **kamus idiom/slang kelelahan deterministik + pencocokan fonetik** sebelum aturan K3 dijalankan.
8. **Q8 (Integrasi BMKG & Suhu Gudang):** *"Endpoint publik BMKG (`api.bmkg.go.id/publik/prakiraan-cuaca`) mewajibkan kode kelurahan `adm4`, punya limit `60 req/min per IP`, hanya update 2×/hari per 3 jam, dan mengukur udara luar—bukan gudang beratap seng. Bagaimana arsitektur Anda menangani ini beserta klaim `PWA Web Push` di iOS?"*
   - **Mitigasi Rekayasa:** (a) Tambahkan modul pemetaan GPS/alamat gudang $\rightarrow$ kode `adm4` Kemendagri, **cache Redis/SQLite di backend per `adm4` ber-TTL 3 jam** (1 *request* per kelurahan melayani ribuan pekerja), serta **atribusi wajib BMKG**; (b) Tambahkan faktor koreksi/pilihan kondisi ruang (*Gudang Seng/Tanpa Ventilasi* vs *Luar Ruang*) karena data BMKG adalah suhu luar ruang; (c) Sinkronkan arsitektur *Web Push* (VAPID/Service Worker) di Bagian 5–6 dengan catatan dukungan iOS Safari 16.4+ (*Add to Home Screen*).

### 3.5 `HW-05` — UdaraRumah AI
9. **Q9 (Kesenjangan Teknis `BlazeFace` vs *Person Blur*):** *"Kalian mengklaim `client-side face/person blur` menggunakan `MediaPipe/BlazeFace` dalam `60 ms` untuk 4 foto. Mahasiswa CV tahun ketiga tahu BlazeFace hanya mendeteksi **wajah**—kalau ada balita tertidur membelakangi kamera di kontrakan sempit, fotonya terkirim utuh tanpa blur ke Gemini! Bagaimana Anda mempertanggungjawabkan klaim privasi ini?"*
   - **Mitigasi Rekayasa:** (a) Hentikan penyebutan `BlazeFace` sebagai *person blur*; ganti ke **`MediaPipe Image Segmenter` (multiclass/selfie segmentation)** untuk memburamkan siluet seluruh tubuh manusia (atau `BlazeFace` + model deteksi orang ringan `COCO-SSD` / `YOLOv8n-WASM`), atau persempit klaim secara jujur menjadi *"face blur + pratinjau manual wajib"* jika hanya memakai BlazeFace; (b) Tetapkan batas resolusi kompresi klien (`max 1024 px`, JPEG Q75) dan ukur ulang latensi riil 4 foto di Android RAM 3 GB.
10. **Q10 (VLM vs Checklist Statis & Anti-*Spoofing* *Before-After*):** *"Mengapa rumah tangga miskin harus memfoto 4 sudut ruangan dan membakar kuota VLM jika 80% temuan bisa dijawab checklist bergambar statis, dan bagaimana mencegah warga mengunggah foto galeri lama atau foto ember tetangga untuk lolos verifikasi `Before-After` kader Jumantik?"*
    - **Mitigasi Rekayasa:** (a) Jalankan uji *ablation* kecil (30–60 foto kontrakan nyata/sintetis) yang membuktikan jumlah wadah tersembunyi di luar kesadaran warga yang tertangkap VLM dibanding checklist statis; (b) Terapkan **pengambilan kamera langsung (*live-only*, menonaktifkan pemilih galeri via WebRTC `getUserMedia`)**, *timestamp* server + pencocokan konsistensi latar (*spatial anchor check* pada prompt *Before-After* VLM) agar foto dari sudut/lokasi berbeda ditolak (*Reject-by-Default*).

---

## 4. Daftar Perbaikan Arsitektur & Benchmark Wajib

Sebelum dokumen atau prototipe diserahkan ke tahap Preliminary/Final Hackvidia 11.0 ITB, seluruh perbaikan dan *benchmark* berikut wajib dieksekusi:

### 4.1 Perbaikan Dokumen & Sinkronisasi Sistem (Immediate Engineering Fixes)
1. **Standardisasi `thinking_budget` & Kompresi Citra (Semua Solusi VLM: `hw_01`, `hw_02`, `hw_04`, `hw_05`):**
   - Tetapkan secara eksplisit `thinking_budget = 0` (atau batas token *thinking* terukur dalam kuota output) untuk panggilan ekstraksi JSON agar biaya output `$2,50/1M` dan latensi p95 terkendali.
   - Definisikan kebijakan pra-pemrosesan gambar di browser (*client-side resize* sisi terpanjang `1024–1280 px`, JPEG quality `0,75–0,80`) guna mengunci ukuran payload unggah dan jumlah token gambar.
2. **Perbaikan Sinkronisasi Spesifik per File:**
   - **`hw_01`:** Perbaiki hitungan sensitivitas token di `L92` (`+Rp 77–193/bulan`, bukan `~Rp 40–60`); selaraskan jumlah klip audio `20 dtk` vs kuota SBAR (`30` vs `45`); dukung templat masker *viewfinder* multi-edisi Buku KIA + kuas manual.
   - **`hw_02`:** Selaraskan klaim OCR/regex lokal `L45` dengan Bagian 5–6 (hapus klaim OCR lokal atau tambahkan `Tesseract.js` beserta beban ~10–15 MB & latensi 1,5–4 detik); pisahkan jalur latensi tanya suara dari jalur foto (`L66`); tambahkan validator *substring matching* deterministik untuk *citation-anchoring*.
   - **`hw_03`:** Pisahkan protokol posisi kamera (*frontal* untuk gerak koronal vs *sagital* untuk *shoulder flexion*); ganti acuan vertikal `telinga–bahu` ke akselerometer/`DeviceOrientationEvent` atau sumbu vertikal kamera terkalibrasi; spesifikan `numPoses >= 2` + *IoU tracking lock*; perbarui latensi p95 sesuai target Android RAM 2–3 GB.
   - **`hw_04`:** Masukkan `gpt-4o-mini` ke jalur latensi `L66` (atau hapus dari `L55` & `L90`); tambahkan **kamus idiom/slang kelelahan deterministik** + gerbang tombol 3-ketuk primer; lengkapi arsitektur endpoint BMKG (`adm4` lookup + backend *shared cache* 3 jam + atribusi + faktor ruang dalam gudang) dan arsitektur *Web Push* + catatan iOS Safari.
   - **`hw_05`:** Sinkronkan/hapus komponen yatim `gpt-4o-mini` di `L67`; ganti `BlazeFace` dengan model segmentasi/deteksi tubuh manusia jika tetap mengklaim *person blur*; ukur ulang latensi 4 foto; tambahkan kontrol *live-capture only* & validasi latar *Before-After*.

### 4.2 Benchmark Empiris Wajib (Mengubah `[HIPOTESIS TEKNIS BELUM TERUJI]` Menjadi Data Uji)
1. **Benchmark OCR/VLM Medis & Lingkungan (`hw_01`, `hw_02`, `hw_05`):**
   - `hw_01`: Uji `Gemini 3.5 Flash-Lite` pada **30 foto halaman Buku KIA sintetis/terdegradasi** (tulisan tangan miring, cahaya redup 50–100 lux, variasi edisi) — ukur *Field Extraction Accuracy*, tingkat penolakan *Reject-by-Default*, dan distribusi token riil (input, output, thinking).
   - `hw_02`: Uji **80 dokumen resume/lab sintetis** — ukur *Recall* penolakan tulisan tangan kritis, *Exact-Match Citation Verification Rate*, dan latensi *end-to-end* p50/p95 terukur.
   - `hw_05`: Uji **60 foto sudut kontrakan** (terang/redup) untuk mengukur *Precision/Recall* deteksi wadah air tersembunyi vs *static checklist* serta *False Negative Rate* pada modul *person/face blur* klien pada posisi membelakangi kamera.
2. **Benchmark Speech & Noise (`hw_01`, `hw_04`):**
   - Uji `gpt-4o-mini-transcribe` pada **30 klip suara berbahasa Indonesia beraksen daerah & slang K3** di kondisi bising latar (`SNR ~5–10 dB`, simulasi gudang/rumah) — ukur *Keyword/Idiom Recall* setelah dipasangkan dengan kamus deterministik.
3. **Benchmark Edge Computer Vision (`hw_03`):**
   - Uji **MediaPipe Pose Landmarker (`lite` vs `full`)** di browser **HP Android fisik RAM 3 GB** (Chrome Android) dan laptop pada **30 relawan sehat** terhadap **goniometer fisik** ($0^\circ, 15^\circ, 30^\circ, 60^\circ, 85^\circ$, pakaian rumah longgar) — ukur **MAE (derajat)**, **FPS riil**, **suhu/throttling 10 menit**, dan *Confusion Matrix* penolakan *Calibration Gate*.
