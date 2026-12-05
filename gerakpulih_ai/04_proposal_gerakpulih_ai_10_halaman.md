<!--
PETUNJUK EKSPOR PDF (Sesuai Guidebook Hackvidia 11.0 Hal. 10-11):
1. Hapus blok komentar ini sebelum konversi ke PDF.
2. Pengaturan dokumen: Kertas A4, Font Times New Roman 12pt, Line Spacing 1.5, Margin 1 inci (2,54 cm) di seluruh sisi.
3. Ganti placeholder [Isi Nama Tim], [Isi Nama Perguruan Tinggi], anggota tim, dan tautan video YouTube Unlisted.
4. Batas panjang: Versi ini dipadatkan (~2.350 kata teks inti + pustaka) agar muat <= 10 halaman A4 (Bab 1 s.d. Daftar Pustaka), DI LUAR Halaman Sampul dan Lampiran Wireframe.
5. Nama berkas pengumpulan: <Nama Tim>_Proposal.pdf (Batas akhir: 6 Desember 2026, 23.59 WIB).
-->

# HALAMAN SAMPUL (COVER)

**PROPOSAL INOVASI TEKNOLOGI AI — HACKVIDIA 11.0**  
**ARKAVIDIA 11.0 — HIMPUNAN MAHASISWA INFORMATIKA (HMIF) ITB**

---

### **GERAKPULIH AI**
*Safe Home Recovery, Therapist-Guided*

Pendamping latihan fisioterapi duduk di rumah bagi penyintas pascastroke dan cedera sendi ekstremitas atas berbasis pelacakan pose *on-device* dengan batas keamanan yang dikunci langsung oleh fisioterapis.

---

- **Tema Kompetisi:** *Human-Centered Engineering in the AI Era*
- **Subtema Pilihan:** *AI for Health & Wellbeing*
- **Nama Tim:** `[Isi Nama Tim]`
- **Asal Perguruan Tinggi:** `[Isi Nama Perguruan Tinggi]`
- **Anggota Tim:**
  1. `[Nama Ketua Tim]` — `[NIM / Program Studi]` *(Ketua)*
  2. `[Nama Anggota 2]` — `[NIM / Program Studi]`
  3. `[Nama Anggota 3]` — `[NIM / Program Studi]` *(opsional, maks. 4 anggota)*
- **Tautan Video Penjelasan (*Unlisted*):** `[Isi Tautan YouTube: <Nama Tim> - GerakPulih AI - Hackvidia 11.0]`

Bandung, Desember 2026

---
\newpage

# BAB 1 — ABSTRAKSI / RINGKASAN EKSEKUTIF

Pemulihan fungsi motorik pascastroke dan cedera sendi ekstremitas atas membutuhkan rehabilitasi rutin dalam jangka panjang. Di Indonesia, prevalensi stroke mencapai 8,3 per 1.000 penduduk berusia ≥15 tahun [1], dengan pembiayaan BPJS Kesehatan sebesar Rp7,2 triliun untuk 9,5 juta kasus pada 2025 [2]. Meskipun terdapat lebih dari 25.000 fisioterapis di Indonesia [3], keberlanjutan rehabilitasi masih berpotensi terkendala oleh keterbatasan layanan, biaya transportasi, dan waktu pendamping keluarga. Sebagai hipotesis yang perlu divalidasi melalui riset lapangan, kendala tersebut dapat menyebabkan pasien menghentikan latihan mandiri atau berlatih tanpa pengawasan gerakan dan batas sudut yang aman.

Untuk mengatasi permasalahan tersebut, dikembangkan **GerakPulih AI**, aplikasi pendamping fisioterapi duduk di rumah berbasis Progressive Web App (PWA) dengan teknologi *on-device pose tracking*. Mengusung pendekatan *Therapist-in-the-Loop* dan *Human-Centered AI* (HCAI) [4], aplikasi menempatkan fisioterapis sebagai pengendali keputusan klinis. Fisioterapis terlebih dahulu mengevaluasi kondisi pasien, termasuk risiko subluksasi bahu [5], spastisitas menggunakan *Modified Ashworth Scale* (MAS) [6], dan keseimbangan duduk, sebelum menetapkan maksimal dua gerakan beserta rentang sudut aman individual (45°–85°). Saat latihan, MediaPipe Pose Landmarker berbasis WASM mendeteksi 33 titik sendi secara lokal tanpa mengirim video ke server [7]. Sistem juga memvalidasi posisi kamera menggunakan *DeviceOrientationEvent* [8] dan IoU, menyediakan panduan tempo audio luring, serta menjeda latihan otomatis ketika terdeteksi indikasi nyeri atau gangguan selama sesi.

GerakPulih AI bukan alat diagnosis maupun pengganti dokter Sp.KFR, fisioterapis ber-STR, atau goniometer klinis. Pengembangannya mengacu pada UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi [9] dan regulasi SaMD [10]. Dari sisi bisnis, model B2B2C diterapkan melalui skema *Minimum Facility Fee* sebesar Rp3.000.000 per klinik per bulan untuk maksimal 85 pasien aktif. Layanan ini dirancang sebagai solusi *Post-Discharge* atau *Step-Down Hybrid Maintenance*, sehingga klinik dan penyedia *homecare* dapat memperoleh pendapatan berulang dari pendampingan rehabilitasi lanjutan tanpa menggantikan terapi tatap muka pada fase akut.

**Kata Kunci:** Rehabilitasi Pascastroke, Fisioterapi Duduk, *Pose Tracking*, *Human-Centered AI*, UU PDP.

---

# BAB 2 — LATAR BELAKANG, TUJUAN, DAN MANFAAT

## 2.1 Latar Belakang Masalah
Stroke menjadi penyebab utama kecacatan jangka panjang di Indonesia. Survei Kesehatan Indonesia (SKI) 2023 mencatat prevalensi stroke nasional sebesar 8,3 per 1.000 penduduk usia $\ge 15$ tahun—tertinggi di DI Yogyakarta (11,4/1.000) dan terendah di Papua Pegunungan (0,9/1.000) [1]. Pada 2025, klaim BPJS Kesehatan untuk stroke mencapai Rp7,2 triliun atas 9,5 juta kasus, tertinggi keempat setelah jantung, gagal ginjal, dan kanker [2].

Di sisi penyedia layanan, meski jumlah fisioterapis telah melampaui 25.000 orang [3] untuk melayani ekosistem 3.228 rumah sakit dan 3.549 Klinik Utama [11], sebaran tenaga ahli belum sebanding dengan tingginya kebutuhan rehabilitasi. Berdasarkan hipotesis tim yang akan divalidasi di lapangan, selepas bulan pertama terapi, pasien kerap menghentikan latihan akibat antrean poli, ongkos transportasi, dan kesibukan pendamping. Latihan mandiri bermodalkan fotokopi gambar atau video umum berisiko memicu berhenti dini maupun gerakan kompensatori pemicu nyeri bahu hemiplegia [5], [12]; sebaliknya, mengirim video mentah lewat aplikasi pesan instan tidak skalabel bagi terapis dan rentan melanggar privasi pasien.

## 2.2 Tujuan dan Manfaat Karya
**Tujuan:** (1) Menyediakan pendamping latihan duduk di rumah dengan batas sudut aman yang dikunci fisioterapis; (2) Menjaga privasi tubuh lewat pemrosesan pose *on-device* tanpa unggah video; (3) Menekan risiko cedera sekunder melalui skrining klinis, *Calibration Gate*, dan *Auto-Pause* / *Reject-by-Default*; serta (4) Menyajikan ringkasan tren kepatuhan dan alarm nyeri bagi terapis tanpa menonton video panjang.

**Manfaat:** Pasien dan pendamping memperoleh panduan latihan berbahasa Indonesia bertempo lambat (*self-paced*) yang bekerja luring, aman sesuai batas terapis, serta menjaga privasi video di perangkat. Klinik fisioterapi dan *homecare* memperoleh ringkasan progres pasien dalam satu dasbor sekaligus aliran pendapatan berulang dari layanan *Post-Discharge Hybrid Maintenance* tanpa mengurangi kunjungan tatap muka akut.

---

# BAB 3 — DESKRIPSI SOLUSI

## 3.1 Alur Kerja 5 Tahap (*Therapist-in-the-Loop*)
**GerakPulih AI** adalah PWA di peramban ponsel Android maupun laptop tanpa sensor *wearable*. Mengacu kerangka *Supertool* HCAI [4], fisioterapis memegang kendali klinis penuh melalui lima tahap:
1. **Skrining Klinis & Resep Digital:** Terapis memeriksa subluksasi bahu [5], [12] (bila ada, sistem mengunci mode *active-assisted* dengan batas `45°–60°`), spastisitas MAS [6] (mengecualikan $\text{MAS} \ge 3$ atau klonus berat), dan keseimbangan duduk (menetapkan wajib pendamping). Rilis awal meniadakan latihan berdiri dan mengunci maksimal **dua gerakan duduk bidang frontal**: *Seated Shoulder Abduction* sub-maksimal (`45°–85°`, fleksibel per pasien) dan *Seated Elbow Flexion–Extension* *(bidang sagital masuk Fase 2)*. Rentang sudut dan ambang eksklusi tersebut merupakan parameter rancangan awal tim dan wajib divalidasi Sp.KFR/fisioterapis sebelum dipakai pada pasien.
2. ***Accessible Consent* & *Safety Check-in* 2 Bagian:** Antarmuka berhuruf besar kontras tinggi dengan audio lambat selaras **Pasal 26 UU PDP** [9]. Layar 0 memeriksa gejala henti (pusing, nyeri dada, sesak, nyeri bahu tajam, spasme → jika Ya, blokir sesi via *Reject-by-Default* menuju klinik/IGD 119) serta keamanan duduk (kursi bersandaran tangan, **rem kursi roda terkunci**, kaki menapak, dan pendamping).
3. ***Calibration Gate* Frontal & *IoU Lock*:** Kamera memvalidasi tegak perangkat via `DeviceOrientationEvent` [8] (atau sumbu $Y$ laptop), rasio lebar bahu, kecukupan cahaya (`visibility >= 0.65`), dan penguncian 1 subjek (`numPoses = 2` + *IoU/centroid*). Bila gagal 2× berturut-turut, sistem menawarkan **Mode Panduan Audio Tempo Aman (Tanpa Kamera)**.
4. **Eksekusi *On-Device* & *Auto-Pause*:** Sudut dihitung deterministik (`atan2`) terhadap **sumbu vertikal yang diestimasi dari data orientasi perangkat**, memantau *trunk lean*, dan dipandu klip audio luring *self-paced*. Agar pasien hemiparesis tidak perlu membungkuk ke layar dari jarak $\sim 1,5\text{–}2$ m, sesi otomatis ***Auto-Pause*** bila lengan diam $>5$ detik atau subjek kedua masuk bingkai, disertai tombol besar pendamping dan perintah suara henti opsional.
5. **Evaluasi Pasca-Sesi:** Pasien mengisi skala nyeri visual 0–10 lokal (suara opsional *default OFF*) dan sistem mengirim JSON tren relatif ke dasbor klinik.

## 3.2 Perbandingan Jujur dengan Alternatif di Pasar
| Alternatif Eksisting | Kelebihan | Keterbatasan di Lapangan | Nilai Tambah GerakPulih AI |
|---|---|---|---|
| **Fotokopi Poli / YouTube** | Gratis, mudah diakses | Tempo seragam cepat, abaikan subluksasi, tanpa rekap | Batas sudut dikunci terapis, cek kursi/nyeri, audio luring |
| **Tele-konsultasi *Video Call*** | Evaluasi klinis 2 arah | Biaya tinggi, butuh sinyal stabil, terikat jadwal | Mengisi latihan harian tanpa beban kuota *streaming* video |
| **Aplikasi Impor (Kaia/Sword)** | Studi klinis luar negeri | Bahasa Inggris, model asuransi mahal, butuh *wearable* | Kamera peramban standar tanpa *wearable*, *on-device* |

---

# BAB 4 — RANCANGAN, METODE KARYA, DAN IMPLEMENTASI AI

## 4.1 Metodologi (*Agile*), Batasan, dan Kebutuhan Sistem
Pengembangan mengikuti ***Agile Software Development*** secara iteratif [13] (enam fase: *Requirement, Design, Development, Testing, Deployment, Review*). Batasan rilis awal: berjalan sebagai PWA dengan akses kamera/orientasi; hanya dua gerakan duduk bidang frontal; mengecualikan $\text{MAS} \ge 3$ atau tanpa pendamping bila diwajibkan; serta sudut kamera dilaporkan sebagai **tren relatif** yang belum tervalidasi terhadap goniometer fisik.
- **Kebutuhan Fungsional & Non-Fungsional:** Mencakup skrining terapis, *accessible consent*, *Safety Check-in* 2 bagian, *Calibration Gate* batas 2× gagal, hitung sudut `atan2`, *Auto-Pause* diam $>5$ dtk, skala nyeri lokal, serta dasbor terapis. Secara non-fungsional, video diproses lokal di RAM tanpa unggah, fungsi inti berjalan luring dengan *fallback* Mode Panduan Audio bila Android RAM 2–3 GB turun $<3$ FPS, dan siap patuh UU PDP serta SaMD.
- **Identifikasi Aktor (Persona Hipotesis — Belum Diwawancarai):** **(1) Pasien & Pendamping** (*Bapak Rahmat, 58 tahun*, pasca-stroke *hemiparesis* kiri, didampingi *Rina, 27 tahun*); serta **(2) Fisioterapis Klinik/*Homecare*** (*Mas Bima, S.Ft, 30 tahun*) yang membutuhkan instrumen skrining dan rekap kepatuhan ringkas.

## 4.2 Implementasi AI, Geometri CV, dan Batas Teknis
| Lapisan | Teknologi | Peran Spesifik | Biaya (Des 2026) |
|---|---|---|---|
| **Pose *(CV On-Device)*** | `MediaPipe Pose Landmarker` (WASM) [7] | Ekstraksi 33 *landmarks* 2D di RAM (`numPoses = 2`) berarsitektur BlazePose [14] tanpa unggah video. | **`Rp 0`** |
| **Geometri & Pengaman** | `DeviceOrientationEvent` [8], *IoU*, `atan2`, FSM, *Auto-Pause* | Hilangkan *foreshortening* dan bias kepala miring, kunci 1 subjek, dan deteksi *trunk lean*. | **`Rp 0`** |
| **Audio & Cache Luring** | Klip audio (`.mp3`/`.ogg`) + `IndexedDB`/`OPFS` | Panduan tempo luring tanpa layanan TTS *cloud*. | **`Rp 0`** |
| **Keluhan *(Opsional, OFF)*** | `gpt-transcribe` + `gpt-6-luna` [15] | Ringkas keluhan suara pasca-sesi (pengganti `gpt-4o-mini` & `gpt-4o-mini-transcribe` yang tutup awal 2027). | STT `$0,0045/mnt`; LLM `$0,10/$0,50` per 1M token [15] |

Rilis awal menyelaraskan cek *rasio lebar bahu* dengan gerakan bidang frontal memakai *landmarks* 2D terkalibrasi—menghindari *2D foreshortening* sagital dan *noise* kedalaman-$Z$ *worldLandmarks* 3D—serta mengganti acuan `telinga–bahu` (asumsi tim yang belum diuji dapat bias $10^\circ\text{–}25^\circ$ akibat *lateral head tilt*) menjadi **sumbu vertikal estimasi orientasi perangkat** [8]. Batas sensor 2D diakui jujur: elevasi skapula halus $1\text{–}3\text{ cm}$ di balik pakaian longgar tidak terdeteksi andal oleh kamera 2D (dimitigasi skrining subluksasi, *active-assisted*, dan *check-in* nyeri), sedangkan penurunan ke `3–7 FPS` pada Android RAM 2–3 GB ditangani *time-window smoothing* dan peralihan ke Mode Panduan Audio bila $<3$ FPS.

---

# BAB 5 — RENCANA DATA, PRIVASI UU PDP, DAN REGULASI KESEHATAN

## 5.1 Sumber Data Model AI dan Rencana Evaluasi 2 Tahap
GerakPulih AI **tidak melatih model AI pada data pasien**, melainkan memakai `MediaPipe Pose Landmarker` pra-latih [7], [14] dan API terkelola opsional [15]. Validasi direncanakan sebagai target dua tahap yang belum diuji: **(1) Tahap 1 — Pra-Klinis:** Uji sudut kamera 2D terhadap **goniometer fisik** pada **30 relawan sehat** (variasi cahaya, daster/pakaian longgar, *trunk lean*) dan **HP Android RAM 3 GB nyata** (melaporkan *MAE*, *Bland-Altman*, *precision/recall*, dan *confusion matrix* *Calibration Gate*); **(2) Tahap 2 — Klinis Terkawal:** Dijalankan pada pasien stroke hanya setelah Tahap 1 lolos ambang galat, ditinjau **1 dokter Sp.KFR + 2 fisioterapis ber-STR**, DPIA rampung, dan mengantongi **izin etik KEPK/IRB**.

## 5.2 *Data Flow Trace*, UU PDP No. 27/2022, dan Regulasi SaMD
Data rehabilitasi berstatus **Data Pribadi Spesifik** (Pasal 4 ayat (2) huruf a UU PDP [9]):
1. **Video Kamera:** Diproses di RAM lokal (`MediaPipe WASM` [7]), langsung dibuang; nol unggah dan nol transfer luar negeri.
2. **Log Metrik JSON:** `IndexedDB`/`OPFS` → server aplikasi (TLS 1.3, target server Indonesia), hanya angka tren, skor nyeri, dan ID pseudonim.
3. **Audio Keluhan *(Default OFF)*:** Ke OpenAI API [15] dengan *consent* terpisah (Pasal 56 [9], DPA *no-training*) dan peringatan tanpa Nama/NIK; **alternatif default:** skala nyeri lokal.
4. **Pengingat WA *(Opsional)*:** Ke WhatsApp Cloud API (maks. 4 pesan netral/bln tanpa diagnosis/skor, *consent* terpisah [9]); **alternatif:** Mode Nol-WA.

Tata kelola sebelum pilot mencakup **Pasal 26** (*accessible consent* disabilitas + verifikasi wali), **Pasal 34** (DPIA), **Pasal 46** (notifikasi insiden $\le 3 \times 24$ jam), **Pasal 53** (DPO), DPA **Klinik = Pengendali** vs **GerakPulih = Prosesor** [9], serta selaras telekesehatan **UU No. 17 Tahun 2023** [16]. Mengacu **Kepmenkes No. HK.01.07/MENKES/951/2026** [10], tim mengakui *disclaimer* tidak membebaskan sistem dari evaluasi **SaMD / AI-ML**; sebelum komersialisasi penuh akan ditempuh pra-klasifikasi ke Ditjen Farmalkes (`e-Regalkes`), dokumentasi **IEC 62304:2006+AMD1:2015** [17], dan *Instructions for Use* (IFU) Bahasa Indonesia [10].

---

# BAB 6 — MODEL BISNIS, UNIT ECONOMICS, DAN KONSISTENSI LEAN CANVAS

GerakPulih AI menyasar pasien pascastroke/cedera usia 40–70 tahun beserta keluarga (25–45 tahun) yang mengutamakan privasi di rumah dan rentan berhenti latihan setelah bulan pertama (*step-down*). Untuk menghindari kanibalisasi sesi tatap muka akut klinik swasta/*homecare* maupun ketatnya INA-CBGs poli JKN, produk diposisikan sebagai **layanan *Post-Discharge Hybrid Maintenance***. Dalam skema asumsi kami, klinik menjual paket lanjutan ke keluarga (asumsi `Rp 100.000/pasien/bln`) dan berlangganan ***Minimum Facility Fee* `Rp 3.000.000 / klinik / bulan`** (kuota hingga **85 pasien aktif**, kelebihan asumsi `Rp 35.000/pasien/bln`). Pada 60 pasien aktif, klinik meraih omzet `Rp 6.000.000/bln` dan laba bersih berulang `Rp 3.000.000/bln`.

Seluruh blok bisnis berikut **sinkron penuh dengan *Lean Canvas*** pada kurs JISDOR BI **`Rp 18.392 / USD`** per 1 Desember 2026 [18]:
- **Customer Segments & TAM/SAM/SOM:** Pembayar B2B adalah klinik swasta, unit rehab RS swasta, dan *homecare* di Jabodetabek, Bandung Raya, Surabaya, dan DIY; pengguna akhir adalah pasien *step-down* ($\text{MAS} < 3$) [6]. Berjangkar pada **Profil Kesehatan Indonesia 2024** (`3.228` RS dan `3.549` Klinik Utama) [11], **TAM nasional** diestimasi dari asumsi `3.000` fasilitas (`60%` RS = `1.937`, `25%` Klinik Utama = `887`, plus `~176` praktik/*homecare* mandiri) $\times \text{Rp } 36\text{ jt/thn} =$ **`Rp 108,0 miliar / tahun`**. **SAM** (asumsi 15% TAM = `450` fasilitas urban) = **`Rp 16,2 miliar / tahun`**. **SOM Tahun 1** bertahap (`Q1=0`, `Q2=2`, `Q3=4`, `Q4=6` klinik = `36` klinik-bulan) = **`Rp 108.000.000`** *(run-rate akhir Tahun 1 = `Rp 216.000.000/thn`)*.
- **Value Propositions, Channels, & Partners:** Memberi klinik pendapatan berulang dari pasien *drop-off* via dasbor 1 halaman, serta memberi pasien latihan aman *on-device*. Distribusi lewat penjualan B2B, jejaring IFI, dan *onboarding* di klinik; bermitra dengan klinik/*homecare*, Sp.KFR, fisioterapis ber-STR, serta kampus/RS pendidikan untuk hibah riset studi goniometer dan KEPK/IRB Q1.
- **Cost Structure, Unit Economics, & Key Metrics:** Merujuk tarif OpenAI (`gpt-transcribe` & `gpt-6-luna`) [15], JISDOR BI [18], dan tarif *Utility* WhatsApp Indonesia [19] *(yang dikabarkan turun per 1 Jan 2027; tersedia Mode Nol-WA)*, biaya variabel murni per pasien/bln = **`Rp 5.504`** (Skenario A: AI opsional `Rp 920` + WA IDR 4 pesan `Rp 1.584` + asumsi Ops `Rp 3.000`) atau **`Rp 5.962`** (Skenario B: WA USD `Rp 2.042`). Margin AI saja (`97,4%`) dipisahkan tegas dari **margin kontribusi variabel per klinik** pada 60 pasien (**`Rp 2.669.760/bln` / `89,0%`** Skenario A; **`Rp 2.642.280/bln` / `88,1%`** Skenario B) serta COGS skala penuh dengan asumsi hosting `Rp 2.000` dan tata kelola `Rp 6.000` pada $N \ge 625$ (**`Rp 13.504` / `61,4%`** Skenario A; **`Rp 13.962` / `60,1%`** Skenario B). Beban tetap operasional (asumsi **`Rp 5.000.000/bln`**) **impas pada 2 klinik mitra** (`1,87–1,89` klinik), menutup rugi `-58,6%` pada model eceran 100 pasien. *Key Metrics:* galat MAE goniometer, rasio *Reject-by-Default*, retensi 90 hari, dan jumlah klinik aktif. *Unfair Advantage:* arsitektur video *on-device* selaras UU PDP [9] dan protokol skrining klinis terkurasi.

---

# BAB 7 — RANCANGAN IMPLEMENTASI, DAMPAK, DAN KEBERLANJUTAN

## 7.1 *Tech Stack*, Arsitektur, Latensi, & *Hacking Day 24 Jam*
Aplikasi memakai **React + TypeScript + Vite (PWA)**, **`@mediapipe/tasks-vision`** [7], Web Audio API, `DeviceOrientationEvent` [8], dan `IndexedDB`/`OPFS`; serta **Node.js/Fastify + PostgreSQL** terenkripsi dan modul opsional **OpenAI API** (`gpt-transcribe` + `gpt-6-luna`) [15] ber-fallback lokal. Sesuai aturan *Hacking Day* 24 jam di ITB, prototipe fungsional MVP (termasuk demo *Reject-by-Default* luring) akan dibangun selama sesi *Hacking Day* dan dikomit pada 4 *checkpoint* tiap 6 jam.

```mermaid
flowchart LR
    subgraph CLIENT["Perangkat Pasien (PWA On-Device)"]
        A["Kamera + DeviceOrientation"] --> B["MediaPipe Pose WASM (RAM Saja)"]
        B --> C["Calibration Gate + IoU Lock + atan2 + Auto-Pause"]
        C --> D["Klip Audio Luring + IndexedDB/OPFS"]
        F["Skala Nyeri Lokal (Default) / Suara (OFF)"] --> D
    end
    D -- "TLS 1.3 (JSON Pseudonim)" --> G["Backend API & PostgreSQL"]
    F -. "Opsional + Consent Ps. 56" .-> H["OpenAI STT & LLM (Fallback Lokal)"]
    H -.-> G
    G --> I["Dasbor Terapis"]
    G -. "Opsional: 4 WA Netral (Mode Nol-WA Ada)" .-> J["WhatsApp Cloud API"]
```

Profil latensi jalur kritis (target awal yang belum diuji): laptop/Snapdragon 7xx (WebGL) ditargetkan **`28 ms` p50 (`~35,7 FPS`) / `58 ms` p95 (`~17,2 FPS`)** (`<15 ms` tambahan saat audio diputar); Android RAM 2–3 GB (CPU WASM) pada **`152 ms` p50 (`~6,6 FPS`) / `333 ms` p95 (`~3,0 FPS`)** dengan peralihan ke Mode Panduan Audio bila $<3$ FPS; dan catatan suara opsional cloud pada **`1.600 ms` p50 / `3.850 ms` p95** (*fallback* skala nyeri lokal `~10 ms`).

## 7.2 *Roadmap* 12 Bulan dan Dampak Sosial
- **Q1 (Pra-Komersial via Hibah Riset):** Wawancara 5–10 fisioterapis/pasien, uji goniometer 30 relawan & Android RAM 3 GB, tinjauan Sp.KFR + 2 fisioterapis, DPIA & izin etik KEPK/IRB [9], pra-klasifikasi SaMD (`e-Regalkes`) [10], dan dokumentasi IEC 62304 [17].
- **Q2 (Komersialisasi Awal):** Uji klinis terbatas pasca-KEPK dan peluncuran pada **2 klinik mitra** (impas operasional).
- **Q3–Q4 (Ekspansi & Fase 2):** Pertumbuhan ke **4–6 klinik mitra**, penambahan mode kamera sagital, dan persiapan konektor SATUSEHAT.

Secara sosial, GerakPulih AI menargetkan kontribusi bagi Agenda Pembangunan Berkelanjutan PBB (**SDG 3.4 & 3.8** untuk kontinuitas pemulihan penyintas stroke dan akses rehabilitasi aman, serta **SDG 10.2** untuk inklusi teknologi kesehatan ramah disabilitas tanpa *wearable* mahal) [20].

---

# DAFTAR PUSTAKA

[1] Badan Kebijakan Pembangunan Kesehatan (BKPK), Kementerian Kesehatan RI, *Survei Kesehatan Indonesia (SKI) 2023 dalam Angka*. Jakarta: Kemenkes RI, 2023. [Online]. Available: https://www.badankebijakan.kemkes.go.id/ski-2023-dalamangka/ (diakses 4 Desember 2026).

[2] "Penyakit jantung jadi penyedot klaim BPJS Kesehatan terbesar pada 2025," *Kompas.com*, 2 Juli 2026. [Online]. Available: https://money.kompas.com/read/2026/07/02/171000826/penyakit-jantung-jadi-penyedot-klaim-bpjs-kesehatan-terbesar-pada-2025 (diakses 4 Desember 2026).

[3] "Disangka mirip 'dokter SpKFR' oleh netizen, asosiasi fisioterapi angkat bicara," *detikHealth*, 11 Februari 2026 (mengutip Sekjen IFI Muhammad Irfan).

[4] B. Shneiderman, *Human-Centered AI*. Oxford, U.K.: Oxford University Press, 2022, ISBN 978-0192845290.

[5] C. Griffin, "Management of the hemiplegic shoulder complex," *Top. Stroke Rehabil.*, vol. 21, no. 4, pp. 316–318, Jul.–Aug. 2014, doi: 10.1310/tsr2104-316.

[6] R. W. Bohannon and M. B. Smith, "Interrater reliability of a Modified Ashworth Scale of muscle spasticity," *Phys. Ther.*, vol. 67, no. 2, pp. 206–207, Feb. 1987, doi: 10.1093/ptj/67.2.206.

[7] Google AI for Developers, "MediaPipe Pose Landmarker Guide," *Google AI Edge*, 2026. [Online]. Available: https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker (diakses 4 Desember 2026).

[8] MDN Web Docs, "DeviceOrientationEvent — Web APIs," *Mozilla*, 2026. [Online]. Available: https://developer.mozilla.org/en-US/docs/Web/API/DeviceOrientationEvent (diakses 4 Desember 2026).

[9] Republik Indonesia, *Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi*. Jakarta, 2022.

[10] Kementerian Kesehatan RI, *Keputusan Menteri Kesehatan Nomor HK.01.07/MENKES/951/2026 tentang Pedoman Izin Edar Alat Kesehatan Berbasis Perangkat Lunak*. Jakarta: JDIH Kemenkes RI, 7 September 2026. [Online]. Available: https://jdih.kemkes.go.id/storage/documents/pdfs/2026kepmenkes951.pdf (diakses 4 Desember 2026).

[11] Kementerian Kesehatan RI, *Profil Kesehatan Indonesia 2024*. Jakarta: Kemenkes RI, 2025. [Online]. Available: https://www.kemkes.go.id (diakses 4 Desember 2026).

[12] J. M. Vasudevan and B. J. Browne, "Hemiplegic shoulder pain: An approach to diagnosis and management," *Phys. Med. Rehabil. Clin. N. Am.*, vol. 25, no. 2, pp. 411–437, 2014, doi: 10.1016/j.pmr.2014.01.010.

[13] K. Beck *et al.*, "Manifesto for Agile Software Development," 2001. [Online]. Available: https://agilemanifesto.org/ (diakses 4 Desember 2026).

[14] V. Bazarevsky, I. Grishchenko, K. Raveendran, T. Zhu, F. Zhang, and M. Grundmann, "BlazePose: On-device real-time body pose tracking," *arXiv preprint arXiv:2006.10204*, Jun. 2020. [Online]. Available: https://arxiv.org/abs/2006.10204 (diakses 4 Desember 2026).

[15] OpenAI, "API Pricing & Deprecations," *OpenAI Platform*, 2026. [Online]. Available: https://openai.com/api/pricing/ (diakses 4 Desember 2026).

[16] Republik Indonesia, *Undang-Undang Nomor 17 Tahun 2023 tentang Kesehatan*. Jakarta, 2023.

[17] International Electrotechnical Commission, *IEC 62304:2006+AMD1:2015 Medical Device Software — Software Life Cycle Processes*. Geneva: IEC, 2015.

[18] Bank Indonesia, "JISDOR," data 1 Desember 2026. [Online]. Available: https://www.bi.go.id/id/statistik/informasi-kurs/jisdor/default.aspx (diakses 4 Desember 2026).

[19] Meta Platforms, "WhatsApp Business Platform Pricing," *Meta for Developers*, 2026. [Online]. Available: https://developers.facebook.com/docs/whatsapp/pricing (diakses 1 Desember 2026).

[20] United Nations, *Transforming Our World: The 2030 Agenda for Sustainable Development*, Resolution A/RES/70/1. New York: United Nations, 2015.

---
\newpage

# LAMPIRAN — DESAIN ANTARMUKA, WIREFRAME LOW-FIDELITY, DAN RENCANA VALIDASI
*(Berada di luar batas 10 halaman teks sesuai ketentuan Guidebook Hackvidia 11.0)*

Berikut adalah penjabaran alur antarmuka secara deskriptif beserta enam sketsa *wireframe low-fidelity* yang merepresentasikan perjalanan pengguna dari sisi pasien/pendamping (Layar 1–5) dan fisioterapis klinik (Layar 6).

## 1. Alur *Accessible Consent* dan *Safety Check-in* (Layar 1 & Layar 2)
Ketika pasien membuka aplikasi PWA untuk pertama kali, sistem menampilkan **Layar 1 (*Accessible Consent* & Penegasan Non-Diagnosis)** dengan tipografi besar kontras tinggi serta tombol putar narasi audio lambat berbahasa Indonesia sesuai Pasal 26 UU PDP [9]. Pasien atau pendamping menyetujui dua kotak terpisah—pemrosesan video lokal wajib dan fitur cloud opsional yang secara *default* dimatikan—disertai penegasan bahwa aplikasi bukan pengganti dokter atau goniometer klinis. Setelah persetujuan dikonfirmasi, pengguna masuk ke **Layar 2 (*Safety Check-in* 2 Bagian)** untuk memeriksa gejala henti medis aktual dan memastikan rem kursi roda terkunci serta pendamping berada di ruangan sesuai catatan terapis.

```text
+-------------------------------------------------------------------+
|  [Logo] GERAKPULIH AI                    [🔊 Putar Audio Narasi]  |
|-------------------------------------------------------------------|
|  LAYAR 1: PERSETUJUAN & BATAS LAYANAN (PASAL 26 UU PDP)           |
|  [!] PENTING: Aplikasi ini BUKAN alat diagnosis medis dan BUKAN   |
|      pengganti dokter Sp.KFR atau fisioterapis Anda.              |
|  [✓] 1. Pemrosesan Video Lokal di Perangkat (WAJIB)               |
|         Video tubuh hanya di RAM perangkat; TIDAK dikirim/simpan. |
|  [ ] 2. Fitur Opsional Catatan Suara & Pengingat WA (Default OFF) |
|  [✓] Didampingi oleh: Rina (Keluarga)                             |
|               [  LANJUT KE CEK KESELAMATAN  ]                     |
+-------------------------------------------------------------------+

+-------------------------------------------------------------------+
|  LAYAR 2: CEK KESELAMATAN SEBELUM LATIHAN      [🔊 Dengarkan]     |
|-------------------------------------------------------------------|
|  BAGIAN A — KONDISI TUBUH SAAT INI                                |
|  Apakah Anda pusing, nyeri dada, sesak napas, nyeri bahu tajam    |
|  saat diam, atau lengan terasa kaku/kejang mendadak?              |
|     [  YA, ADA KELUHAN  ]          [  TIDAK, SAYA MERASA BAIK ]   |
|-------------------------------------------------------------------|
|  BAGIAN B — KEAMANAN TEMPAT DUDUK                                 |
|  [✓] Kursi stabil bersandaran tangan / REM KURSI RODA TERKUNCI    |
|  [✓] Telapak kaki menapak rata di lantai                          |
|  [✓] Pendamping berada di ruangan (sesuai catatan terapis)        |
|                 [  MULAI KALIBRASI KAMERA  ]                      |
+-------------------------------------------------------------------+
```

## 2. Alur *Calibration Gate*, Sesi Latihan *On-Device*, dan *Auto-Pause* (Layar 3 & Layar 4)
Apabila seluruh pemeriksaan keselamatan lolos, pengguna masuk ke **Layar 3 (*Calibration Gate* Bidang Frontal)**. Pada layar ini ditampilkan indikator *waterpass* kemiringan ponsel (`DeviceOrientationEvent` [8]), siluet panduan duduk menghadap depan, status kecukupan cahaya, dan penguncian satu subjek (*IoU Lock*). Apabila kalibrasi gagal dua kali berturut-turut, tombol *Mode Panduan Audio Aman (Tanpa Kamera)* muncul otomatis agar pasien lansia tidak kelelahan. Setelah kalibrasi hijau, **Layar 4 (Sesi Latihan Duduk *On-Device*)** berjalan lokal di perangkat (`MediaPipe Pose WASM` [7]) dengan busur target sudut dari terapis (misalnya `60°` pada mode *active-assisted*), penghitung repetisi, klip audio tempo lambat luring, serta *Auto-Pause* otomatis jika lengan diam $>5$ detik atau orang lain masuk ke bingkai.

```text
+-------------------------------------------------------------------+
|  LAYAR 3: KALIBRASI KAMERA DUDUK (Percobaan 1 dari 2)             |
|-------------------------------------------------------------------|
|  +-------------------------------------------------------------+  |
|  |  [Waterpass Perangkat: TEGAK 0° ✓]   [Kunci 1 Subjek: ✓]    |  |
|  |                  (  Siluet Duduk Frontal  )                 |  |
|  |                    o---[Bahu Sejajar]---o                   |  |
|  |                    |    Bahu & Siku     |                   |  |
|  |  [✓] Cahaya Cukup   [✓] Menghadap Depan   [✓] Jarak ~1,5 m  |  |
|  +-------------------------------------------------------------+  |
|  Jika gagal 2x berturut-turut:                                    |
|  [  Pakai Mode Panduan Audio Aman (Tanpa Kamera)  ]               |
+-------------------------------------------------------------------+

+-------------------------------------------------------------------+
|  LAYAR 4: LATIHAN ABDUKSI BAHU DUDUK (Mode: Active-Assisted)      |
|  [🔒 Video Diproses Lokal di Perangkat]     Batas Terapis: 60°    |
|-------------------------------------------------------------------|
|  +-------------------------------------+  +--------------------+  |
|  |        (o)  <-- Rangka Lokal        |  | REPETISI   : 3 / 8 |  |
|  |       / | \     Busur Target 60°    |  | SUDUT REL. : 54°   |  |
|  |   [✓] Badan Tegak (No Trunk Lean)   |  | STATUS     : AKTIF |  |
|  |   [🔊 "Angkat pelan... tahan..."]   |  +--------------------+  |
|  +-------------------------------------+                          |
|  *Auto-Pause otomatis aktif jika lengan diam >5 dtk / orang masuk.|
|  [       BERHENTI / NYERI (TOMBOL BESAR PENDAMPING)        ]      |
+-------------------------------------------------------------------+
```

## 3. Alur Penanganan Bahaya (*Reject-by-Default*), Skala Nyeri, dan Dasbor Terapis (Layar 5 & Layar 6)
Bila pada tahap mana pun pasien melaporkan gejala bahaya atau nyeri tajam, **Layar 5A (Blokir Keselamatan)** seketika menghentikan sesi dan menampilkan tombol panggil cepat ke klinik atau IGD/119. Sebaliknya, ketika set latihan selesai aman, **Layar 5B** mewajibkan pemilihan skala nyeri visual 0–10 lokal (dengan sakelar opsional catatan suara tidak aktif secara *default*). Seluruh log tren sudut relatif, kepatuhan sesi, dan bendera alarm nyeri—tanpa satu pun video mentah—kemudian dirangkum di **Layar 6 (Dasbor Ringkas Fisioterapis Klinik)** tempat terapis mengatur skrining awal (subluksasi [5], MAS [6], dan kewajiban pendamping) serta mengevaluasi progres pasien sebelum jadwal kontrol berikutnya.

```text
+-------------------------------+  +--------------------------------+
|  LAYAR 5A: BLOKIR KESELAMATAN |  | LAYAR 5B: CEK NYERI (LOKAL)    |
|-------------------------------|  |--------------------------------|
|  [!] SESI DIHENTIKAN AMAN     |  |  Rasa bahu setelah set ini?    |
|  Terdeteksi keluhan/gangguan  |  |  [0-2] Nyaman                  |
|  keamanan duduk. Jangan lanjut|  |  [3-5] Pegal Ringan            |
|  [ HUBUNGI IGD / 119 ]        |  |  [6-10] NYERI -> STOP SESI     |
|  [ HUBUNGI KLINIK ]           |  |  [ ] Suara (Opsional - OFF)    |
|                               |  |  [ SIMPAN KE LOG LOKAL ]       |
+-------------------------------+  +--------------------------------+

+-------------------------------------------------------------------+
|  LAYAR 6: DASBOR TERAPIS — KLINIK FISIOTERAPI MITRA               |
|-------------------------------------------------------------------|
|  Pasien ID: #GP-0142 (Pseudonim) | Status: Step-Down Maintenance  |
|  SKRINING: Subluksasi [Ya->Active-Assisted] | MAS [1+] | Pendamping|
|  RESEP   : Abduksi Bahu [Maks 60°] | Fleksi Siku [Maks 80°]       |
|  ---------------------------------------------------------------  |
|  RINGKASAN 14 HARI (NOL VIDEO MENTAH):                            |
|  - Kepatuhan: 10/12 sesi  |  Tren Sudut Relatif: 45° -> 56°       |
|  - Auto-Pause / Nyeri: 1x (skor 6 pada 30 Nov -> sesi berhenti)   |
|  [ Ekspor Ringkasan Kontrol ]          [ Ubah Resep Latihan ]     |
+-------------------------------------------------------------------+
```

## 4. Rencana Instrumen Survei & Uji Lapangan *(Belum Dilakukan)*
Selaras dengan etika pelaporan ilmiah, tim belum mencantumkan hasil wawancara maupun survei pengguna sebelum pengumpulan data nyata dilaksanakan. Pada tahap Q1, dua validasi terstruktur direncanakan berjalan: **(1) Wawancara Klinik & Fisioterapis (target 5–10 responden)** untuk menguji tingkat *churn* pasca-bulan ke-1 dan kesediaan berlangganan skema *Minimum Facility Fee* `Rp 3.000.000/klinik/bulan`; serta **(2) Uji Eksperimen Goniometer (30 relawan sehat)** untuk mengukur galat sudut MAE terhadap goniometer fisik pada variasi pencahayaan, pakaian rumah longgar, simulasi *trunk lean*, dan performa FPS pada ponsel Android RAM 3 GB sebelum pengajuan etik KEPK/IRB.
