# PROPOSAL & CETAK BIRU REKAYASA SISTEM HACKVIDIA 11.0 ITB
## Subtema: Inclusive Access (Iterasi 1 — Revisi Terverifikasi & Anti-Halusinasi)
# TuliSapa AI: Bidirectional Communication Bridge & Visual Scaffolding untuk Meja Layanan Publik dan Fasilitas Kesehatan Inklusif Indonesia

---

## DAFTAR ISI
1. [Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)](#bab-1-ringkasan-eksekutif--visi-human-centered-ai-hcai)
2. [Bab 2: Perumusan Masalah & Konteks Empati Human-Centered](#bab-2-perumusan-masalah--konteks-empati-human-centered)
   - 2.1 [Akar Masalah Nyata di Meja Layanan Publik Indonesia](#21-akar-masalah-nyata-di-meja-layanan-publik-indonesia)
   - 2.2 [Dekonstruksi Kritis: Keterbatasan Optik 2D & Penolakan Solusi Klise](#22-dekonstruksi-kritis-keterbatasan-optik-2d--penolakan-solusi-klise)
   - 2.3 [Spesifikasi Persona Hipotesis Pengguna](#23-spesifikasi-persona-hipotesis-pengguna)
3. [Bab 3: Konsep Solusi & Nilai Keunikan (USP)](#bab-3-konsep-solusi--nilai-keunikan-usp)
   - 3.1 [Definisi Konsep Solusi: Kios Komunikasi Dua-Arah Terarah](#31-definisi-konsep-solusi-kios-komunikasi-dua-arah-terarah)
   - 3.2 [Keunggulan Komparatif & Pendekatan Visual Scaffolding](#32-keunggulan-komparatif--pendekatan-visual-scaffolding)
   - 3.3 [Matriks Posisi Kompetitif Objektif](#33-matriks-posisi-kompetitif-objektif)
4. [Bab 4: Fitur Utama & Paradigma Interaksi Human-AI](#bab-4-fitur-utama--paradigma-interaksi-human-ai)
   - 4.1 [Rincian Empat Fitur Utama](#41-rincian-empat-fitur-utama)
   - 4.2 [Gerbang Disambiguasi Human-in-the-Loop & Keselamatan Klinis](#42-gerbang-disambiguasi-human-in-the-loop--keselamatan-klinis)
   - 4.3 [Prinsip Desain Non-Infantilization & Restorasi Kontak Mata](#43-prinsip-desain-non-infantilization--restorasi-kontak-mata)
5. [Bab 5: Arsitektur Teknis AI & Penelusuran Aliran Data (Data Flow Trace)](#bab-5-arsitektur-teknis-ai--penelusuran-aliran-data-data-flow-trace)
   - 5.1 [Diagram Pipeline Dua Arah & Penelusuran Aliran Data](#51-diagram-pipeline-dua-arah--penelusuran-aliran-data)
   - 5.2 [Skema Data Pydantic Strict Mode (Deterministik Type-Safe)](#52-skema-data-pydantic-strict-mode-deterministik-type-safe)
   - 5.3 [Profil Anggaran Latensi & Analisis Biaya Operasional Riil](#53-profil-anggaran-latensi--analisis-biaya-operasional-riil)
   - 5.4 [Opsi Cadangan Luring (Offline Fallback & Low-Connectivity)](#54-opsi-cadangan-luring-offline-fallback--low-connectivity)
6. [Bab 6: Aspek Etika, Privasi Data Medis, & Kepatuhan Regulasi](#bab-6-aspek-etika-privasi-data-medis--kepatuhan-regulasi)
   - 6.1 [Kepatuhan terhadap UU No. 27 Tahun 2022 (UU PDP) & Transfer Lintas Negara](#61-kepatuhan-terhadap-uu-no-27-tahun-2022-uu-pdp--transfer-lintas-negara)
   - 6.2 [Prinsip "Nothing About Us Without Us" & Rencana Validasi Komunitas](#62-prinsip-nothing-about-us-without-us--rencana-validasi-komunitas)
   - 6.3 [Matriks Mitigasi Risiko & Mode Kegagalan Kritis](#63-matriks-mitigasi-risiko--mode-kegagalan-kritis)
7. [Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0](#bab-7-penyelarasan-solusi-terhadap-kriteria-penilaian-hackvidia-110)
8. [Bab 8: Cetak Biru Eksekusi 24 Jam Final Stage ITB](#bab-8-cetak-biru-eksekusi-24-jam-final-stage-itb)
   - 8.1 [Golden Tech Stack 24 Jam](#81-golden-tech-stack-24-jam)
   - 8.2 [Timeline Eksekusi Jam demi Jam (H00 – H24)](#82-timeline-eksekusi-jam-demi-jam-h00--h24)
   - 8.3 [Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap](#83-matriks-pembagian-cakupan-mvp-live-demo-vs-simulasi-vs-cache-vs-roadmap)
   - 8.4 [Skenario Demonstrasi Panggung 5 Menit Terukur](#84-skenario-demonstrasi-panggung-5-menit-terukur)
   - 8.5 [Model Bisnis B2G, Kemitraan CSR, & Pengadaan Perangkat Keras](#85-model-bisnis-b2g-kemitraan-csr--pengadaan-perangkat-keras)

---

## Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)

Akses terhadap layanan dasar publik—mulai dari loket pendaftaran Puskesmas, meja administrasi kependudukan di Kelurahan, hingga loket pelayanan kepolisian—merupakan hak konstitusional setiap warga negara. Namun, bagi komunitas **Teman Tuli di Indonesia yang diperkirakan berjumlah lebih dari 2,5 juta jiwa `[ASUMSI] (estimasi komunitas disabilitas berbasis Survei Sosial Ekonomi Nasional BPS)`**, meja layanan publik kerap menghadirkan friksi komunikasi yang melelahkan. Bahasa Isyarat Indonesia (**BISINDO**) yang menjadi bahasa ibu dan media berpikir utama komunitas Tuli umumnya tidak dipahami oleh petugas garda depan (*frontline officers*) yang belum pernah mendapatkan pelatihan disabilitas `[HIPOTESIS]`. Di sisi lain, jumlah Juru Bahasa Isyarat (JBI) bersertifikasi profesional tercatat sangat terbatas (diperkirakan kurang dari 1.000 orang untuk melayani kebutuhan di 38 provinsi) `[ASUMSI]`.

Kesenjangan komunikasi ini berisiko memicu kesalahpahaman informasi di loket layanan, kebingungan pengurusan dokumen kependudukan (KTP/BPJS), serta ketergantungan Teman Tuli pada pendamping keluarga saat berurusan dengan birokrasi harian. Upaya digitalisasi yang ada saat ini sebagian besar bekerja secara satu-arah (*speech-to-text* pasif) yang menghasilkan transkripsi teks birokrasi berbelit-belit yang kurang ramah terhadap struktur gramatika spasial-visual Teman Tuli.

**TuliSapa AI** hadir sebagai *Bidirectional Communication Bridge & Visual Scaffolding* yang dirancang dengan filosofi **Human-Centered Engineering (HCAI)**:
1. **Jembatan Komunikasi Dua-Arah Terarah:**
   - **Arah Tuli ke Petugas (Sign-to-Speech & Ubin Frasa Cepat):** Kamera tablet menangkap gestur isyarat diskrit terpilih melalui pustaka *MediaPipe* di sisi klien (in-memory peramban), dikombinasikan dengan ubin sentuh frasa darurat untuk mengartikulasikan ucapan vokal bahasa Indonesia yang jelas (*Neural TTS*) dan teks di layar petugas.
   - **Arah Petugas ke Tuli (Speech-to-Visual Scaffolding):** Ucapan verbal petugas ditranskripsi oleh *OpenAI Whisper API*, disederhanakan struktur birokrasinya oleh *OpenAI gpt-4o-mini*, lalu ditampilkan dalam bentuk **kartu instruksi visual berikon jelas (*visual scaffolding*)** dan glosarium BISINDO yang mudah dipahami.
2. **Kamus Domain Layanan Terfokus:** Menguasai glosarium keluhan medis dasar (demam, pusing, mual, alergi, poli tujuan) dan administrasi kependudukan (KTP, KK, rujukan BPJS).
3. **Disambiguasi Interaktif Human-in-the-Loop:** Menampilkan kartu konfirmasi visual satu-sentuhan jika terdapat keraguan pada klasifikasi gestur, mencegah salah terka secara mandiri.
4. **Privasi & Penafian Medis Tegas:** Ekstraksi landmark video dilakukan lokal di memori peramban tanpa penyimpanan video mentah, serta dilengkapi banner penafian permanen bahwa sistem berfungsi sebagai alat bantu komunikasi, bukan instrumen diagnosis klinis.

---

## Bab 2: Perumusan Masalah & Konteks Empati Human-Centered

### 2.1 Akar Masalah Nyata di Meja Layanan Publik Indonesia
1. **Defisit Kritis Juru Bahasa Isyarat (JBI) Profesional:**
   Perkiraan asosiasi juru bahasa isyarat mencatat jumlah JBI bersertifikat di Indonesia masih berada di bawah 1.000 orang `[ASUMSI]`. Secara logistik dan anggaran, pemerintah daerah belum mampu menempatkan JBI manusia secara penuh waktu di **10.374 Puskesmas `[TERVERIFIKASI] (Kemenkes RI, 2023)`** dan **83.763 kantor Desa/Kelurahan `[TERVERIFIKASI] (Kemendagri, 2023)`** di seluruh Indonesia.
2. **Keterbatasan Solusi Transkripsi Satu-Arah Konvensional:**
   Aplikasi transkripsi suara komersial (seperti *live captioning*) hanya mengubah suara petugas menjadi teks linier panjang. Pendekatan ini memiliki kelemahan bagi penutur BISINDO:
   - BISINDO memiliki struktur tata bahasa spasial-visual (*topik-komen*), berbeda dari bahasa Indonesia formal dengan imbuhan bertingkat (*meng-kan*, *di-per-i*). Kalimat birokrasi panjang seperti: *"Silakan menuju loket verifikasi dokumen untuk legalisir berkas rujukan faskes tingkat pertama"* kerap menimbulkan kebingungan interpretasi `[HIPOTESIS]`.
   - Ketika Teman Tuli hendak merespons, mereka dipaksa menulis di secarik kertas memo atau mengetik di layar ponsel. Proses ini lambat, rentan salah baca tulisan tangan, dan mengurangi privasi keluhan penyakit di tengah antrean loket.
3. **Risiko Kesalahpahaman Informasi Medis:**
   Di loket pendaftaran dan triase awal Puskesmas, kesalahpahaman dalam mencatat lokasi nyeri atau riwayat alergi obat dapat mempengaruhi ketepatan rujukan poli dan keselamatan penanganan pasien.

### 2.2 Dekonstruksi Kritis: Keterbatasan Optik 2D & Penolakan Solusi Klise

```
+----------------------------------------------------------------------------------------------------+
| DEKONSTRUKSI BATASAN TEKNIS PENERJEMAH ISYARAT COMPUTER VISION 2D HACKATHON                        |
+----------------------------------------------------------------------------------------------------+
| 1. AMBIGUITAS RUANG GERAK 3D (Z-DEPTH AMBIGUITY):                                                  |
|    BISINDO beroperasi pada ruang gerak 3D di depan dada penutur. Kamera webcam monokular 2D        |
|    memproyeksikan gestur tersebut ke bidang piksel datar (X, Y). Gerakan mendekati dan menjauhi    |
|    lensa mengalami distorsi kedalaman yang parah.                                                  |
|                                                                                                    |
| 2. OKLUSI SENDIRI & HAND-CROSSING:                                                                 |
|    Banyak isyarat dinamis melibatkan kedua tangan yang saling bertumpuk atau menyentuh bagian      |
|    wajah. Pelacak landmark 2D standar rentan membalik label tangan (hand-flipping) saat tangan     |
|    saling bersilangan pada kecepatan perekaman standar (30 FPS).                                   |
|                                                                                                    |
| 3. KETIDAKMUNGKINAN MODEL KONTINU DALAM SPRINT 24 JAM:                                             |
|    Mengklaim bahwa model machine learning dapat dilatih dalam waktu 5 jam saat hackathon untuk     |
|    menerjemahkan kalimat bahasa isyarat kontinu bebas (*continuous sign language*) adalah halusinasi|
|    teknis yang tidak dapat dipertanggungjawabkan.                                                  |
+----------------------------------------------------------------------------------------------------+
```

**Reposisi Rekayasa TuliSapa AI:**
Menyadari batasan di atas, TuliSapa AI **menolak klaim penerjemah kalimat kontinu bebas**. Rekayasa difokuskan pada:
- Deteksi isyarat diskrit terisolasi untuk 10–15 kata kunci darurat layanan kesehatan (misal: *Demam*, *Pusing*, *Mual*, *BPJS*, *Sakit Perut*) `[SIMULASI / TARGET]`.
- Pengalihan beban komunikasi kompleks ke **Visual Scaffolding (Kartu Instruksi Visual Berikon)** dan **Disambiguasi 1-Ketuk (*Human-in-the-Loop*)**, memastikan keandalan interaksi tanpa bergantung pada akurasi Computer Vision semata.

### 2.3 Spesifikasi Persona Hipotesis Pengguna

```
+----------------------------------------------------------------------------------------------------+
| PERSONA HIPOTESIS 1 (PENERIMA MANFAAT): FAJAR (23 TAHUN) — MAHASISWA TEMAN TULI                    |
+----------------------------------------------------------------------------------------------------+
| Karakteristik   : Tuli sejak lahir, pengguna aktif BISINDO.                                        |
| Kebutuhan       : Hendak memeriksakan gejala sakit demam dan memperbarui rujukan BPJS Kesehatan    |
|                 di Puskesmas tanpa harus bergantung pada pendampingan orang tua.                   |
|                                                                                                    |
| Narasi Kebutuhan [HIPOTESIS]:                                                                      |
| "Ketika ke Puskesmas, petugas loket sering bingung berkomunikasi dengan saya dan menyodorkan       |
| kertas tulis. Tulisan tangan petugas sering terburu-buru dan sulit saya pahami. Saya membutuhkan   |
| instruksi langkah demi langkah yang ditampilkan dalam bentuk gambar kartu visual yang jelas."      |
+----------------------------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------------------------+
| PERSONA HIPOTESIS 2 (OPERATOR LAYANAN): IBU RATNA (46 TAHUN) — STAF LOKET PUSKESMAS                |
+----------------------------------------------------------------------------------------------------+
| Karakteristik   : Petugas administrasi loket Puskesmas, melayani lebih dari 100 antrean per hari.  |
| Sikap Operasi   : Berniat melayani dengan ramah, namun belum pernah belajar bahasa isyarat.        |
|                                                                                                    |
| Narasi Kebutuhan [HIPOTESIS]:                                                                      |
| "Saat ada warga Tuli datang, antrean di belakang kerap tersendat karena proses tulis-menulis memo  |
| memakan waktu lama. Saya cemas salah mengarahkan poli tujuan atau salah mencatat riwayat alergi.   |
| Kami membutuhkan sistem yang membantu menyampaikan instruksi secara visual dan cepat."             |
+----------------------------------------------------------------------------------------------------+
```

---

## Bab 3: Konsep Solusi & Nilai Keunikan (USP)

### 3.1 Definisi Konsep Solusi: Kios Komunikasi Dua-Arah Terarah
**TuliSapa AI** dirancang sebagai sistem stasiun komunikasi meja (*Desktop Communication Kiosk*) yang diletakkan pada loket garda depan faskes primer atau kantor administrasi publik. Sistem menghubungkan dua antarmuka layar sentuh yang saling berhadapan: **Layar Warga Tuli** (menampilkan kamera panduan gestur, tombol frasa cepat, dan kartu visual) serta **Layar Petugas** (menampilkan transkripsi teks berjalan dan kontrol input suara).

```
+----------------------------------------------------------------------------------------------------+
|                                    ARSITEKTUR NILAI TULISAPA AI                                    |
+====================================================================================================+
|                                                                                                    |
|   [MEJA LAYANAN: WARGA TEMAN TULI]                   [MEJA LAYANAN: PETUGAS GARDA DEPAN]           |
|                  │                                                      │                          |
|                  ▼                                                      ▼                          |
|     (Gestur Isyarat Diskrit / Tombol)                      (Percakapan Suara Normal)               |
|                  │                                                      │                          |
|                  ▼                                                      ▼                          |
|     [Kamera Tablet Klien (WebRTC)]                          [Mikrofon Meja Petugas]                |
|                  │                                                      │                          |
|                  ▼                                                      ▼                          |
|   [Google MediaPipe (WASM Lokal)]                          [OpenAI Whisper Cloud API]              |
|   Ekstraksi Titik Sendi di Memori RAM                                   │                          |
|   (Frame video mentah tidak disimpan)                                   ▼                          |
|                  │                                         [LLM Simplifier: gpt-4o-mini]           |
|                  ▼                                         Menyederhanakan kalimat birokrasi       |
|   [Discrete Gesture Matcher & UI Tiles]                    menjadi intisari terstruktur            |
|   Model Diskrit Kata Kunci Medis Dasar                                  │                          |
|                  │                                                      ▼                          |
|                  ▼                                         [Visual Scaffolding Engine]             |
|   [Mesin Neural TTS Bahasa Indonesia]                      Menampilkan kartu instruksi berikon     |
|   Mengeluarkan suara santun ke petugas:                    jelas di layar warga Tuli               |
|   "Pasien mengeluhkan demam sejak dua hari"                             │                          |
|                  │                                                      ▼                          |
|                  ▼                                         [LAYAR SENTUH WARGA TULI]               |
|        [LAYAR MONITOR PETUGAS]                              Memahami instruksi langkah berikutnya  |
+----------------------------------------------------------------------------------------------------+
```

### 3.2 Keunggulan Komparatif & Pendekatan Visual Scaffolding
1. **Pendekatan Visual Scaffolding vs Teks Mentah:** Alih-alih membanjiri pengguna dengan teks transkripsi berbelit-belit, sistem mengekstrak aksi inti: *Poli Tujuan*, *Lantai Ruangan*, *Dokumen yang Harus Disiapkan*, dan merepresentasikannya melalui kartu bergambar kontras tinggi.
2. **Disambiguasi Cepat Human-in-the-Loop:** Jika keyakinan deteksi isyarat berada di bawah ambang aman ($<0.85$), antarmuka langsung menyajikan dua pilihan kartu gambar untuk dikonfirmasi pengguna dalam 1 detik.
3. **Banner Keselamatan Klinis Wajib:** Banner permanen pada layar petugas: *"Sistem ini adalah jembatan komunikasi dasar, bukan alat diagnosis medis. Verifikasi riwayat alergi dan obat secara tertulis/fisik."*

### 3.3 Matriks Posisi Kompetitif Objektif

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PERBANDINGAN SOLUSI KOMUNIKASI DISABILITAS TULI DI MEJA LAYANAN                            |
+====================+======================+======================+=================================+
| Parameter Evaluasi | Transkripsi Satu Arah| Juru Bahasa Isyarat  | TuliSapa AI                     |
|                    | (Google Transcribe)  | (JBI) Manusia        | (Pendekatan Hibrida Kios)       |
+====================+======================+======================+=================================+
| Arah Komunikasi    | Satu Arah            | Dua Arah             | Dua Arah Terarah                |
|                    | (Suara -> Teks)      | (Bahasa Alami Penuh) | (Isyarat Diskrit & Visual Cards)|
+--------------------+----------------------+----------------------+---------------------------------+
| Ketersediaan       | 24/7 di smartphone   | Sangat Langka        | Stan Kios 24/7                  |
| Layanan Loket      |                      | (< 1.000 se-Indonesia| di meja pelayanan publik        |
+--------------------+----------------------+----------------------+---------------------------------+
| Struktur Tampilan  | Teks linier panjang  | Bahasa isyarat tatap | Kartu instruksi visual berikon  |
| untuk Teman Tuli   | yang berbelit        | muka langsung        | + glosarium BISINDO terstruktur |
+--------------------+----------------------+----------------------+---------------------------------+
| Penanganan Isyarat | Tidak ada fitur baca | Alami dan luwes      | Deteksi gestur diskrit terpilih |
| dari Teman Tuli    | isyarat tangan       |                      | + ubin frasa cepat 1-sentuhan   |
+--------------------+----------------------+----------------------+---------------------------------+
| Kebutuhan Biaya    | Gratis (Aplikasi HP) | Rp 500rb - 1,5jt     | Biaya operasional token AI      |
| Operasional        |                      | per kunjungan sesi   | terjangkau per sesi pelayanan   |
+--------------------+----------------------+----------------------+---------------------------------+
```

---

## Bab 4: Fitur Utama & Paradigma Interaksi Human-AI

### 4.1 Rincian Empat Fitur Utama

#### Fitur 1: Sign-to-Speech untuk Kosakata Medis Diskrit
- Menangkap gestur tangan untuk 10–15 kata kunci keluhan medis dasar (misal: *Demam*, *Pusing*, *Batuk*, *Nyeri Perut*, *Alergi*, *BPJS*) `[TARGET]`.
- MediaPipe mengekstrak koordinat landmark sendi tangan secara lokal di memori peramban (WASM).
- Mesin klasifikasi mencocokkan sekuens koordinat dan memicu sintesis suara vokal bahasa Indonesia yang sopan ke arah speaker petugas loket: *"Pasien mengeluhkan demam dan pusing."*

#### Fitur 2: Speech-to-Visual Scaffolding & Sentence Simplifier
- Petugas berbicara secara wajar ke mikrofon: *"Baik mas, silakan bawa map kuning ini ke loket poli umum di lantai dua sebelah kiri ya."*
- Whisper STT mengubah ucapan menjadi teks mentah.
- Model `gpt-4o-mini` menyederhanakan teks birokrasi menjadi intisari instruksi terstruktur:
  ```json
  {
    "action_summary": "Menuju Poli Umum Lantai 2",
    "required_document": "Bawa Map Kuning",
    "location_direction": "Lantai 2, sebelah kiri",
    "visual_icons": ["folder_yellow", "stairs_up", "clinic_general"]
  }
  ```
- Layar sentuh warga Tuli seketika menampilkan kartu instruksi visual bergambar yang mudah dipahami.

#### Fitur 3: Smart Disambiguation & One-Tap Clarification Cards (Human-in-the-Loop)
- Jika model visi mendeteksi skor keyakinan gestur berada di bawah ambang batas aman ($<0.85$, misalnya gestur *DEMAM* vs *SAKIT KEPALA* yang memiliki posisi tangan berdekatan di dahi):
- Sistem **DILARANG MENEBAK SECARA SEMBARANGAN**. Layar sentuh warga Tuli seketika menyajikan kartu pilihan klarifikasi:
  ```
  +---------------------------------------+
  | MOHON KONFIRMASI KELUHAN ANDA:        |
  | [ 🌡️ Badan Terasa Panas / Demam ]    |
  | [ 🤕 Kepala Pusing / Sakit ]          |
  +---------------------------------------+
  ```
- Warga cukup mengetuk salah satu kartu dalam 1 detik untuk mengonfirmasi keluhan.

#### Fitur 4: Kiosk Quick-Phrase Tiles (Ubin Frasa Cepat)
- Antarmuka tablet warga dilengkapi tombol sentuh pintas untuk kebutuhan mendesak:
  - *"Saya butuh ke toilet"*
  - *"Saya memiliki riwayat alergi obat"*
  - *"Tolong panggilkan keluarga/pendamping saya"*
  - *"Berapa biaya yang harus saya bayar?"*

### 4.2 Gerbang Disambiguasi Human-in-the-Loop & Keselamatan Klinis
Sistem mematuhi aturan baku keselamatan: **AI bukan penentu keputusan medis**. Setiap data keluhan yang diterjemahkan berstatus draf konfirmasi. Petugas loket tetap wajib memverifikasi dokumen fisik identitas dan kartu BPJS sebelum menerbitkan nomor antrean poli.

### 4.3 Prinsip Desain Non-Infantilization & Restorasi Kontak Mata
Penataan sudut layar kios tablet dirancang ergonomis pada meja loket agar warga Tuli dan petugas tetap dapat saling menatap ekspresi wajah (*eye-to-eye contact*), menghindari situasi canggung di mana kedua belah pihak sibuk menunduk menulis memo di kertas.

---

## Bab 5: Arsitektur Teknis AI & Penelusuran Aliran Data (Data Flow Trace)

### 5.1 Diagram Pipeline Dua Arah & Penelusuran Aliran Data

```
+----------------------------------------------------------------------------------------------------+
|                         ARSITEKTUR & DATA FLOW TRACE TULISAPA AI                                   |
+====================================================================================================+
|                                                                                                    |
|  [SUB-PIPELINE 1: WARGA TULI KE PETUGAS (GESTUR DISKRIT & UBIN FRASA)]                             |
|                                                                                                    |
|  1. Kamera Klien Kios (WebRTC Browser Tablet: 720p @ 30 FPS)                                       |
|         │                                                                                          |
|         ▼                                                                                          |
|  2. Google MediaPipe Holistic WASM (Client-Side In-Memory)                                         |
|     - Ekstraksi 21 koordinat sendi tangan di memori RAM browser peramban lokal.                    |
|     *CATATAN PRIVASI: Frame video mentah TIDAK DIUNGGAH ke server jaringan.                       |
|         │                                                                                          |
|         ▼                                                                                          |
|  3. Model Klasifikasi Isyarat Diskrit / Deteksi Ketukan Ubin Frasa                                 |
|     - Klasifikasi koordinat terhadap 10–15 pola kata kunci medis dasar.                            |
|     - Jika confidence < 0.85 -> Picu Kartu Disambiguasi Sentuh 1-Detik.                            |
|         │                                                                                          |
|         ▼                                                                                          |
|  4. Assembler Kalimat Santun (FastAPI Backend + gpt-4o-mini)                                       |
|     - Merangkai kata kunci menjadi kalimat lisan sopan bahasa Indonesia.                           |
|         │                                                                                          |
|         ▼                                                                                          |
|  5. Mesin Sintesis Suara Neural TTS                                                                |
|     - Suara vokal keluar dari speaker monitor petugas: "Pasien mengeluhkan demam."                 |
|                                                                                                    |
|  ================================================================================================  |
|                                                                                                    |
|  [SUB-PIPELINE 2: PETUGAS KE WARGA TULI (SUARA KE KARTU VISUAL)]                                   |
|                                                                                                    |
|  1. Tangkapan Suara Petugas via Mikrofon Meja (Web Audio API Stream)                               |
|         │                                                                                          |
|         ▼                                                                                          |
|  2. Transkripsi Suara Cloud: OpenAI Whisper API (`whisper-1`)                                      |
|     *DATA PERCAKAPAN LOKET DITRANSMISIKAN KE CLOUD OPENAI SECARA TERENKRIPSI                       |
|     (Wajib informed consent sesuai Pasal 20 UU PDP No. 27/2022).                                   |
|         │                                                                                          |
|         ▼                                                                                          |
|  3. Penyederhanaan Bahasa Birokrasi: OpenAI `gpt-4o-mini`                                          |
|     - Mengubah teks birokrasi berbelit menjadi objek instruksi visual terstruktur Pydantic.        |
|         │                                                                                          |
|         ▼                                                                                          |
|  4. Visual Scaffolding UI Renderer (React Client Kios Pasien)                                      |
|     - Menampilkan kartu langkah tindakan, ikon ruangan, dan nomor loket tujuan secara visual.      |
+----------------------------------------------------------------------------------------------------+
```

### 5.2 Skema Data Pydantic Strict Mode (Deterministik Type-Safe)

```python
from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum

class ServiceDomain(str, Enum):
    HEALTHCARE_TRIAGE = "triase_kesehatan"
    CIVIL_REGISTRATION = "administrasi_kependudukan"
    GENERAL_INQUIRY = "informasi_umum"

class SignToSpeechOutput(BaseModel):
    """Skema luaran penerjemahan gestur diskrit atau ubin frasa warga Tuli."""
    detected_keywords: List[str] = Field(description="Kata kunci isyarat atau frasa yang terdeteksi.")
    confidence_score: float = Field(ge=0.0, le=1.0, description="Skor keyakinan klasifikasi (0.0 - 1.0).")
    spoken_sentence: str = Field(description="Kalimat sopan bahasa Indonesia untuk disuarakan ke petugas.")
    needs_disambiguation: bool = Field(description="True jika skor keyakinan berada di bawah ambang batas 0.85.")
    clarification_options: Optional[List[str]] = Field(
        None, description="Pilihan kartu sentuh disambiguasi jika needs_disambiguation bernilai True."
    )

class SpeechToVisualInstruction(BaseModel):
    """Skema ekstraksi instruksi visual dari ucapan verbal petugas loket."""
    original_transcript: str = Field(description="Transkrip teks mentah hasil ucapan petugas.")
    action_summary: str = Field(description="Instruksi inti ringkas untuk warga Tuli.")
    target_location: Optional[str] = Field(None, description="Nama poli atau loket tujuan, contoh: 'Poli Umum Lt. 2'.")
    required_document: Optional[str] = Field(None, description="Dokumen yang perlu disiapkan, contoh: 'Kartu BPJS'.")
    visual_icon_keys: List[str] = Field(description="Kunci ikon aset grafis pembantu pemahaman.")
```

### 5.3 Profil Anggaran Latensi & Analisis Biaya Operasional Riil

#### A. Anggaran Latensi End-to-End Jalur Kritis [TARGET]

```
+----------------------------------------------------------------------------------------------------+
| ANGGARAN LATENSI END-TO-END TULISAPA AI [TARGET]                                                   |
+=============================================+===================+==================================+
| Alur Komunikasi                             | Tahap Pipeline    | Latensi Target                   |
+=============================================+===================+==================================+
| 1. Warga Tuli -> Petugas (Sign-to-Speech)   | MediaPipe WASM    | 25 ms                            |
|                                             | Gesture Matcher   | 60 ms                            |
|                                             | gpt-4o-mini Teks  | 240 ms                           |
|                                             | Neural TTS Suara  | 180 ms                           |
|                                             | TOTAL TURNAROUND  | ~505 ms (< 0,6 detik) [TARGET]   |
+---------------------------------------------+-------------------+----------------------------------+
| 2. Petugas -> Warga Tuli (Speech-to-Visual) | Whisper-1 STT     | 1.050 ms                         |
|                                             | gpt-4o-mini Parse | 260 ms                           |
|                                             | Visual Card Render| 30 ms                            |
|                                             | TOTAL TURNAROUND  | ~1.340 ms (< 1,5 detik) [TARGET] |
+---------------------------------------------+-------------------+----------------------------------+
```

#### B. Estimasi Biaya Komputasi AI & Operasional Layanan
- **Pemrosesan Citra Video:** Dijalankan secara lokal di peramban tablet (MediaPipe WebAssembly). **Biaya komputasi visi di server: $0.00**.
- **Biaya API Cloud per Giliran Percakapan (*Turn*):**
  - Whisper STT (Audio ucapan petugas ~5 detik): $0,05 \times \$0,006 = \$0,0003$ (~Rp 4,80).
  - Model Penyederhana `gpt-4o-mini`: ~300 token input/output $\approx \$0,00009$ (~Rp 1,44).
  - Neural TTS Suara Petugas: ~Rp 3,50 per panggilan.
  - Subtotal per Giliran Interaksi: ~Rp 9,74.
- **Biaya per Sesi Pelayanan Lengkap (Rata-rata 8 Giliran Komunikasi Dua-Arah):**
  $$8 \times \text{Rp } 9,74 \approx \mathbf{Rp\ 77,92} \text{ per sesi konsultasi loket [SIMULASI]}$$
- **Biaya Pengadaan Perangkat Keras (*Hardware Kiosk*):** Unit tablet sentuh Android/layar ganda front-office diestimasikan sekitar **Rp 2.500.000 – Rp 3.500.000 per unit loket `[ASUMSI]`**, dialokasikan melalui belanja modal pengadaan sarana inklusif faskes.

### 5.4 Opsi Cadangan Luring (Offline Fallback & Low-Connectivity)
1. **Pustaka Template Visual Lokal:** Template grafis untuk 50 instruksi layanan publik paling umum tersimpan dalam cache lokal peramban (*Service Worker*), sehingga kartu visual dapat ditampilkan seketika meski koneksi jaringan faskes mengalami gangguan.
2. **Katalog Frasa Diskrit Mandiri:** Pemrosesan gestur isyarat diskrit berjalan sepenuhnya secara lokal di browser tablet tanpa memerlukan internet.

---

## Bab 6: Aspek Etika, Privasi Data Medis, & Kepatuhan Regulasi

### 6.1 Kepatuhan terhadap UU No. 27 Tahun 2022 (UU PDP) & Transfer Lintas Negara
Data percakapan keluhan medis di meja loket merupakan data pribadi spesifik. TuliSapa AI menerapkan langkah kepatuhan:
1. **Pemrosesan Citra Volatil Lokal (Pasal 35 UU PDP):** Bingkai video kamera hanya diolah sementara di memori RAM browser peramban tablet untuk ekstraksi koordinat sendi tangan. **Tidak ada video rekaman kamera yang dikirimkan ke cloud atau disimpan di penyimpanan disk.**
2. **Klausul Transfer Data Lintas Negara (Pasal 56 UU PDP):** Karena rekaman audio petugas ditranskripsi melalui API cloud eksternal (OpenAI), sistem menyediakan klausul persetujuan sadar (*informed consent*) pada antarmuka awal yang disetujui petugas dan pasien sebelum sesi dibuka.
3. **Pembersihan Sesi Otomatis:** Begitu tombol *"Selesai Layanan"* ditekan, seluruh riwayat teks percakapan pada memori lokal seketika dibersihkan.

### 6.2 Prinsip "Nothing About Us Without Us" & Rencana Validasi Komunitas
- Desain antarmuka visual kartu dan pemilihan gestur diskrit direncanakan melalui kolaborasi dan evaluasi bersama komunitas Teman Tuli lokal (GERKATIN / organisasi pegiat BISINDO) `[RENCANA VALIDASI]` guna memastikan kartu visual selaras dengan kaidah pemahaman bahasa ibu komunitas Tuli.

### 6.3 Matriks Mitigasi Risiko & Mode Kegagalan Kritis

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS MITIGASI RISIKO, MODE KEGAGALAN, & PERILAKU SISTEM                                         |
+======================+=========================+==================================================+
| Potensi Kegagalan    | Tingkat Risiko          | Perilaku Sistem & Mitigasi Aman                  |
+======================+=========================+==================================================+
| Keraguan Deteksi     | SEDANG                  | DISAMBIGUASI SENTUH: Sistem DILARANG menebak.    |
| Isyarat (Conf < 0.85)| (Salah tafsir keluhan)  | Menampilkan kartu pilihan klarifikasi 1-sentuhan |
|                      |                         | untuk dikonfirmasi langsung oleh warga Tuli.     |
+----------------------+-------------------------+--------------------------------------------------+
| Kesalahan Nama Poli  | TINGGI                  | VERIFIKASI DOKUMEN FISIK: Sistem menampilkan     |
| atau Rujukan         | (Salah kamar periksa)   | kartu konfirmasi tujuan di kedua layar; petugas  |
|                      |                         | memverifikasi berkas fisik sebelum mencetak tiket|
+----------------------+-------------------------+--------------------------------------------------+
| Kegagalan Koneksi    | SEDANG                  | FALLBACK MODE KIOS: Sistem beralih ke tombol     |
| Internet Cloud       | (Whisper API terhenti)  | ubin frasa cepat lokal dan template kartu visual |
|                      |                         | ter-cache tanpa memutus alur antrean loket.      |
+----------------------+-------------------------+--------------------------------------------------+
```

---

## Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0

Evaluasi keselarasan proposal disusun secara objektif terhadap enam kriteria penilaian resmi dalam Panduan Hackvidia 11.0 ITB:

### 1. Pemahaman Masalah & Relevansi Tema (Bobot 20%)
- **Kedalaman Empati:** Mengangkat krisis aksesibilitas layanan publik yang dialami lebih dari 2,5 juta warga Tuli Indonesia `[ASUMSI]` (Estimasi Komunitas Tuli) di tengah defisit kritis Juru Bahasa Isyarat profesional.
- **Kesesuaian Tema HCAI:** Menggunakan teknologi untuk mempererat hubungan antar-manusia di meja loket, merestorasi kontak mata, dan menghindarkan warga Tuli dari perlakuan canggung atau diskriminatif.

### 2. Inovasi & Kualitas Solusi (Bobot 20%)
- **Pendekatan Visual Scaffolding:** Menggantikan teks birokrasi yang panjang dengan kartu instruksi bergambar yang mudah dipahami, menjembatani perbedaan struktur gramatika BISINDO dan bahasa lisan.
- **Penolakan Klise yang Bertanggung Jawab:** Secara terbuka mengakui batasan Computer Vision 2D untuk bahasa isyarat kontinu, dan menggantinya dengan kombinasi realistis antara deteksi gestur diskrit terpilih dan antarmuka sentuh satu-ketuk.

### 3. Rancangan Implementasi AI (Bobot 20%)
- **Arsitektur Hibrida Efisien:** Menjalankan pelacakan landmark MediaPipe di browser peramban klien tanpa beban server video ($0), dipadukan dengan Whisper STT dan model penalaran `gpt-4o-mini`.
- **Keamanan Klinis Terdefinisi:** Skema Pydantic `strict: true` menjamin output terstruktur, didukung banner penafian klinis permanen pada layar loket.

### 4. Kelayakan Bisnis & Keberlanjutan (Bobot 15%)
- **Model Pengadaan B2G Realistis:** Ditujukan sebagai perangkat pengadaan kios layanan inklusif faskes primer melalui anggaran standarisasi pelayanan publik ramah disabilitas (Kemenkes / Dinas Kesehatan).
- **Unit Economics Murah:** Biaya komputasi token AI di bawah Rp 100 per sesi konsultasi lengkap, memungkinkan adopsi berkelanjutan tanpa membebani kas operasional faskes.

### 5. Potensi Dampak (Bobot 15%)
- **Dampak Sosial Nyata:** Menghilangkan kebingungan birokrasi bagi warga Tuli, mencegah kesalahan rujukan di fasilitas kesehatan primer, dan mempercepat alur pelayanan loket.
- **Keselarasan SDG:** Mendukung pencapaian target SDG 10.2 (inklusi sosial universal), SDG 3.8 (akses kesehatan universal berkualitas), dan SDG 16.6 (institusi publik yang efektif dan akuntabel).

### 6. Kualitas Penyampaian & Kelengkapan UX (Bobot 10%)
- **Daya Tarik Live Demo:** Menampilkan demonstrasi interaktif dua layar di atas panggung (Layar Pasien Tuli dan Layar Petugas Loket) dengan peragaan isyarat diskrit dan visual scaffolding.
- **Kesiapan Protokol Kontinjensi:** Dilengkapi cadangan luring visual kartu ter-cache dan video demonstrasi resolusi tinggi.

---

## Bab 8: Cetak Biru Eksekusi 24 Jam Final Stage ITB

### 8.1 Golden Tech Stack 24 Jam
- **Frontend / Klien:** React 18 (Vite) + Tailwind CSS + Lucide Icons + Google MediaPipe Tasks-Vision JavaScript (WASM).
- **Backend API Gateway:** FastAPI (Python 3.11), Uvicorn ASGI Server, Pydantic v2.
- **Model Eksternal:** OpenAI Whisper API (`whisper-1`), OpenAI `gpt-4o-mini` (JSON Structured Outputs), mesin sintesis vokal Neural TTS.
- **Cadangan Luring Lokal:** Service Worker Web Cache untuk template kartu visual dan Web Speech Synthesis API.

### 8.2 Timeline Eksekusi Jam demi Jam (H00 – H24)

```
+----------------------------------------------------------------------------------------------------+
| TIMELINE SPRINT 24 JAM FINAL STAGE ITB                                                             |
+====================================================================================================+
| [H00 - H03] FASE 1: SETUP KONTRAK DATA & INFRASTRUKTUR MONOREPO                                    |
| - Inisialisasi Vite + FastAPI; kunci skema Pydantic `SignToSpeechOutput` & `SpeechToVisual`.       |
| - Konfigurasi pustaka MediaPipe Tasks-Vision WASM pada browser peramban klien.                    |
| - Uji koneksi API key Whisper STT dan model penalaran `gpt-4o-mini`.                              |
|                                                                                                    |
| [H03 - H08] FASE 2: GESTURE DETECTION & PEMILIHAN KOSAKATA MEDIS                                   |
| - Implementasi ekstraksi titik sendi landmark tangan MediaPipe pada loop video peramban 30 FPS.     |
| - Pembuatan classifier gestur diskrit untuk 5–10 gestur panggung utama (Demam, Sakit Kepala, dll). |
| - Integrasi audio recorder mikrofon petugas ke Whisper STT.                                        |
|                                                                                                    |
| [H08 - H13] FASE 3: DUAL-VIEW INTERFACE & VISUAL SCAFFOLDING RENDERER                              |
| - Bangun antarmuka Layar Pasien Tuli: Viewfinder kamera, tombol frasa cepat, dan kartu visual.     |
| - Bangun antarmuka Layar Petugas Loket: Transkrip teks berjalan dan kontrol mikrofon.              |
| - Integrasi perenderan kartu visual berikon berdasarkan JSON luaran `gpt-4o-mini`.                 |
|                                                                                                    |
| [H13 - H17] FASE 4: DISAMBIGUASI SENTUH 1-DETIK & BANNER PENAFIAN                                  |
| - Implementasi logika gerbang disambiguasi saat confidence gestur < 0.85.                          |
| - Pemasangan banner penafian keselamatan klinis permanen di kedua layar.                           |
| - Integrasi mesin sintesis vokal bahasa Indonesia untuk menyuarakan keluhan ke petugas.            |
|                                                                                                    |
| [H17 - H20] FASE 5: CADANGAN LURING & REHEARSAL SKENARIO PANGGUNG                                  |
| - Caching 20 template kartu instruksi visual ke dalam Service Worker peramban lokal.               |
| - Uji coba pemutusan jaringan internet untuk memastikan kartu visual tetap tampil luring.          |
| - Rekam video cadangan demonstrasi alur penuh 1080p 60fps untuk proteksi darurat.                  |
|                                                                                                    |
| [H20 - H24] FASE 6: CODE FREEZE, FINAL POLISH, & ISTIRAHAT TIM                                     |
| - Pembekuan kode (Code Freeze), commit repositori final evaluasi ITB.                              |
| - Finalisasi slide presentasi 10 halaman; pengecekan audio output speaker panggung.                |
| - Istirahat fisik tim demi menjaga stamina mental saat sesi tanya jawab dewan juri.                |
+----------------------------------------------------------------------------------------------------+
```

### 8.3 Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PEMBAGIAN CAKUPAN PENGEMBANGAN 24 JAM HACKVIDIA 11.0                                       |
+====================================================================================================+
| 1. LIVE DEMO HERO SCOPE (BERFUNGSI PENUH DI PANGGUNG FINAL):                                       |
|    - Pelacakan landmark tangan kamera laptop live via MediaPipe WASM di browser.                   |
|    - Klasifikasi gestur diskrit panggung (contoh: gestur Demam / Sakit Kepala).                    |
|    - Gerbang disambiguasi 1-sentuhan interaktif jika keyakinan gestur berada di batas ambang.      |
|    - Transkripsi suara lisan petugas live via mic laptop menggunakan Whisper API.                  |
|    - Perenderan kartu instruksi visual langkah demi langkah di layar pasien secara real-time.      |
|    - Suara sintesis vokal santun diputar melalui speaker laptop ke arah petugas loket.             |
|                                                                                                    |
| 2. SIMULATED SANDBOX SCOPE (DISIMULASIKAN SECARA KONSEPTUAL):                                      |
|    - Pencetakan tiket antrean fisik loket faskes (disimulasikan dengan pop-up dialog digital).     |
|    - Integrasi basis data rekam medis Puskesmas Simpus (disimulasikan dengan mock JSON lokal).     |
|                                                                                                    |
| 3. CACHED & CONTINGENCY SCOPE (CADANGAN KONTINJENSI DARURAT):                                      |
|    - Service Worker Cache: 20 template kartu visual tersimpan lokal di peramban jika internet drop.|
|    - Video Screencast 1080p 60fps demonstrasi lengkap siap tayang via shortcut `Ctrl+Shift+V`.     |
|                                                                                                    |
| 4. FUTURE ROADMAP (PENGEMBANGAN PASCA-HACKATHON):                                                  |
|    - Pilot implementasi kios pada Puskesmas percontohan ramah disabilitas di Kota Bandung.         |
|    - Ekspansi korpus kosakata isyarat bersama asosiasi pemerhati BISINDO dan GERKATIN.             |
|    - Integrasi modul pengadaan e-Katalog LKPP untuk standarisasi perangkat faskes nasional.        |
+----------------------------------------------------------------------------------------------------+
```

### 8.4 Skenario Demonstrasi Panggung 5 Menit Terukur
1. **0:00 – 0:45 (45 Detik) — Pengantar Masalah:** Pemateri membuka presentasi dengan salam isyarat BISINDO tanpa suara selama 10 detik, menggambarkan kesunyian dan tantangan komunikasi yang dialami warga Tuli saat berhadapan dengan petugas loket publik.
2. **0:45 – 2:30 (105 Detik) — Live Action Demonstration:**
   - Anggota tim 1 berperan sebagai warga Tuli di depan kamera laptop; anggota tim 2 berperan sebagai petugas loket.
   - Anggota tim 1 memperagakan gestur isyarat diskrit *DEMAM*; sistem membunyikan suara vokal jelas: *"Pasien mengeluhkan demam."*
   - Peragakan fitur disambiguasi satu-ketuk untuk menunjukkan respon sistem saat gestur membutuhkan konfirmasi.
   - Petugas membalas dengan suara normal: *"Baik, silakan menuju Poli Umum di lantai dua ya."*
   - Layar proyektor memperlihatkan kartu instruksi visual Poli Umum Lantai 2 seketika muncul di layar pasien dalam tempo < 1,5 detik.
3. **2:30 – 3:45 (75 Detik) — Arsitektur & Kepatuhan Privasi:** Memaparkan pemrosesan video in-memory (zero video upload), biaya komputasi hemat di bawah Rp 100 per sesi, dan transparansi transfer audio suara.
4. **3:45 – 5:00 (75 Detik) — Model Bisnis B2G & Penutup:** Memaparkan peluang adopsi loket Puskesmas inklusif melalui kemitraan dinas kesehatan, ditutup dengan pesan bahwa layanan publik yang adil adalah layanan yang mampu mendengar mereka yang tak bersuara.

### 8.5 Model Bisnis B2G, Kemitraan CSR, & Pengadaan Perangkat Keras
- **Skema Pengadaan B2G (Smart City & Standarisasi Faskes Inklusif):** Kios TuliSapa AI ditawarkan sebagai paket peranti lunak dan panduan perangkat keras ramah disabilitas untuk Dinas Kesehatan Kabupaten/Kota dan Puskesmas guna memenuhi indikator pelayanan publik ramah kelompok rentan (anggaran Dana Alokasi Khusus / DAK Kesehatan).
- **Kemitraan CSR BUMN & Korporat:** Penyaluran unit kios inklusif di loket stasiun kereta api atau kantor pelayanan nasabah bank melalui dana Tanggung Jawab Sosial dan Lingkungan (TJSL).

---
*Proposal teknis ini disusun dengan mematuhi prinsip kejujuran ilmiah, kerendahan hati rekayasa, dan panduan anti-halusinasi AGENT.md untuk Hackvidia 11.0 Institut Teknologi Bandung.*
