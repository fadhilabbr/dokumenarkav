# HW-03 — GerakPulih AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing (Versi Remediasi)

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Folder:** [Master Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | [Log Audit & Remediasi](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)  
**Status Dokumen:** Diremediasi dari temuan audit `plan2/pengujian/02_uji_health_wellbeing.md` (penghapusan `Edge-TTS` non-SLA online dan penggantian menjadi paket klip audio lokal statis luring, normalisasi kurs BI `Rp 18.392/USD`, penambahan *Calibration Gate* kamera sejajar & penguncian *single-person skeleton*, pembatasan rilis awal ke 2–3 gerakan duduk sub-maksimal aman, serta penyertaan perangkat acuan latensi & rencana etik KEPK/Sp.KFR).

---

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **GerakPulih AI**
- **Tagline:** *Pendamping Latihan Fisioterapi Duduk di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose On-Device dengan Batas Keamanan Terapis*
- **Ringkasan:** **GerakPulih AI** adalah sistem asistensi rehabilitasi fisik duduk di rumah untuk pasien pasca-stroke fase pemulihan dan pasien pasca-cedera muskuloskeletal (seperti bahu kaku atau lutut pasca-cedera) yang kesulitan rutin pulang-pergi ke poli rehabilitasi medik rumah sakit. Fisioterapis menetapkan resep gerakan duduk berisiko rendah, target rentang gerak sub-maksimal aman (*Range of Motion / ROM*, misalnya $<90^\circ$ guna mencegah nyeri bahu hemiplegia), dan batas nyeri henti saat kontrol di klinik; di rumah, kamera ponsel atau laptop menjalankan pelacakan rangka tubuh **sepenuhnya di perangkat (*on-device* via MediaPipe Pose WASM)** dengan *Calibration Gate* orientasi kamera awal serta *single-person tracking lock*, menghitung tren sudut sendi secara **deterministik**, memandu tempo lewat **klip audio lokal statis luring**, dan menghentikan sesi seketika (*Reject-by-Default*) saat terdeteksi pusing, nyeri tajam, atau visibilitas sendi rendah.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi **stroke nasional mencapai 8,3 per 1.000 penduduk** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Pemulihan fungsi motorik pasca-stroke dan cedera sendi membutuhkan pengulangan latihan terarah berbulan-bulan, sementara layanan poli rehabilitasi medik di rumah sakit rujukan menghadapi keterbatasan kuota kunjungan, biaya transportasi keluarga/ambulans, serta ketergantungan pasien pada pendamping kerja (`[HIPOTESIS LAPANGAN]`).
  - Ketika berlatih sendiri di rumah berbekal selembar kertas fotokopi gambar gerakan atau video YouTube umum, pasien rentan memaksakan sudut gerak berlebihan atau melakukan kompensasi postur yang memicu nyeri bahu hemiplegia (*hemiplegic shoulder pain*) `[ASUMSI KLINIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa banyak pasien pasca-stroke mengalami kemunduran atau nyeri sendi sekunder selama pemulihan di rumah? -> Karena latihan mandiri di rumah berhenti lebih awal atau dilakukan melampaui rentang nyaman dengan postur kompensatori ekstrem.
  2. *Why 2:* Mengapa pasien melakukan latihan keliru atau berhenti? -> Karena tidak ada umpan balik tempo dan batas postur saat berlatih sendiri, sementara pasien takut melukai sendi.
  3. *Why 3:* Mengapa mereka tidak menambah jadwal latihan langsung dengan fisioterapis? -> Karena keterbatasan kuota poli rehab medik RS, jarak tempuh, dan biaya transportasi/pendamping.
  4. *Why 4:* Mengapa fisioterapis tidak bisa mengevaluasi latihan harian via pengiriman video mentah di chat? -> Karena mengirim video latihan harian mahal kuota, berisiko privasi tinggi (pasien berpakaian rumah), dan menuntut waktu tonton manual terapis yang tidak skalabel (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat pemantau pose *on-device* berbiaya nol-bandwidth yang mengunci batas aman fisioterapis klinik dan hanya mengirimkan metrik tren sudut ringkas (tanpa video tubuh mentah) saat kontrol.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bapak Rahmat (58 tahun), penyintas stroke ringan 3 bulan lalu di Bekasi dengan kelemahan sisi tubuh kiri (*hemiparesis*), didampingi putrinya Rina (27 tahun). Ia hanya sanggup datang ke poli rehab medik RS dua kali sebulan karena antrean dan ongkos taksi/ojek.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Mas Bima, S.Ft (30 tahun), fisioterapis klinik/RS yang ingin memantau kepatuhan latihan duduk serta tren sudut elevasi bahu/lutut pasien di antara dua jadwal kontrol tanpa harus menonton video panjang.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik GerakPulih AI |
|---|---|---|---|
| **Lembar Kertas Latihan Fotokopi dari Poli Rehab** | Gratis, tahan lama, tanpa listrik | Tidak menghitung repetisi, tidak mendeteksi kemiringan badan ekstrem, tidak merespons keluhan nyeri | Memberi panduan tempo suara luring & pengingat batas sudut aman yang disetel terapis |
| **Video Latihan YouTube Umum** | Visual jelas, gratis | Tempo terlalu cepat untuk pasien pasca-stroke, tidak disesuaikan dengan sisi tubuh lemah/batas nyeri individu | Tempo adaptif mengikuti kecepatan gerak pasien dan wajib *check-in* nyeri/pusing sebelum memulai |
| **Telerehabilitasi Video Call Langsung dengan Terapis** | Evaluasi klinis autentik dan interaktif | Biaya sesi privat tinggi, butuh koneksi video stabil, jadwal terikat | Mengisi hari-hari latihan mandiri di antara sesi tatap muka/tele-konsultasi resmi |
| **Aplikasi Fisioterapi Impor (misal Kaia / Sword)** | Tervalidasi secara klinis di luar negeri | Berbahasa Inggris, mahal/model asuransi AS-Eropa, sering memakai sensor tambahan khusus (*wearable*) | Memakai kamera browser/HP tanpa sensor tambahan, berbahasa Indonesia santun, privat *on-device* |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama (Dikunci ke Gerakan Duduk Aman di Rilis Awal):**
  1. **Kalibrasi Batas Aman oleh Terapis (*Therapist-in-the-Loop*):** Fisioterapis di klinik memilih maksimal **2–3 gerakan duduk berisiko rendah** (*seated elbow flexion/extension*, *seated shoulder flexion sub-maksimal $<90^\circ$*, atau *seated knee extension*—**latihan berdiri ditiadakan pada rilis awal rumah** untuk menghilangkan risiko jatuh tanpa verifikasi pendamping), serta menetapkan batas sudut aman individu dan ambang henti nyeri.
  2. **Check-in Keselamatan & Gerbang Kalibrasi Kamera (*Calibration Gate*):** Sebelum latihan berjalan, sistem menanyakan kondisi pusing/nyeri dada/sesak napas (bila Ya -> tolak latihan seketika). Selanjutnya kamera memeriksa **keselarasan posisi duduk menghadap/sejajar kamera** (rasio lebar bahu, visibilitas sendi $\ge 0,65$, serta penguncian 1 orang terdekat/*single-person tracking*) agar sudut 2D tidak bias oleh posisi miring (*foreshortening*).
  3. **Pelacakan Pose *On-Device* + Hitungan Geometris Deterministik + Klip Audio Lokal:** MediaPipe Pose berjalan lokal di browser; rumus vektor deterministik (`atan2` dengan referensi vertikal gravitasi telinga–bahu bila pinggul teroklusi meja/pakaian) memantau tren relatif gerak dan kemiringan badan ekstrem, dipandu oleh **klip audio statis pre-recorded lokal** yang sepenuhnya bekerja tanpa internet.
  4. **Ringkasan Harian untuk Kontrol Terapis:** Hanya metrik tren ringkas (repetisi selesai, tren sudut relatif, skor nyeri pasca-sesi) yang dikirim ke dasbor terapis; video pasien tidak pernah keluar perangkat.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Non-Diagnosis & Bukan Pengganti Goniometer/Terapis:** Sistem secara tegas menyatakan bahwa angka sudut kamera 2D rumah adalah **tren relatif latihan** (bukan pengganti pengukuran goniometer klinis terapis) dan **bukan pengganti fisioterapis atau dokter Sp.KFR**.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`MediaPipe Pose Landmarker`** (WASM/WebGL *on-device* di peramban pengguna) untuk ekstraksi 33 titik sendi dengan penguncian orang terdekat; (b) **`gpt-4o-mini-transcribe`** (opsional pasca-latihan bila pengguna memilih suara alih-alih tombol skala nyeri); (c) **`gpt-4o-mini`** untuk merapikan catatan keluhan suara menjadi log terstruktur bagi terapis (tidak pernah mengubah target sudut atau dosis latihan).
  - *Deterministik:* (a) *Calibration Gate* keselarasan bidang kamera; (b) Kalkulator sudut vektor deterministik (`atan2`) + *state machine* histeresis anti-tremor; (c) **Paket klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA) untuk instruksi tempo & peringatan henti (*tanpa `Edge-TTS` dan tanpa ketergantungan TTS cloud*); (d) Filter keamanan pra-sesi dan pemutus sesi darurat saat nyeri/pusing dilaporkan.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Kamera:* Aliran frame video dari kamera HP/laptop **diproses murni di memori peramban (*true on-device*)** oleh MediaPipe Pose WASM. **Frame video mentah tidak pernah dikirim ke server sendiri maupun API luar negeri**, dan tidak direkam ke disk.
  2. *Data yang Keluar dari Perangkat:* Hanya JSON metrik tren sudut relatif/repetisi dan skor nyeri yang dikirim ke server aplikasi, serta klip audio keluhan opsional (jika pengguna memilih rekam suara) yang dikirim via TLS ke `gpt-4o-mini-transcribe` (transfer lintas negara Pasal 56 UU PDP — dengan alternatif murni lokal berupa tombol skala nyeri agar nol audio keluar perangkat).
  3. *Consent:* Persetujuan eksplisit pasien saat sesi pertama tentang pencatatan log progres latihan untuk dibagikan kepada fisioterapis yang ditunjuk.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Batas Optik Kamera 2D (*Foreshortening* & Pakaian Longgar Indonesia):* Kamera 2D tunggal tidak akurat mengukur sudut jika posisi kamera miring $25^\circ$–$35^\circ$, jika pinggul tertutup daster/sarung/meja, atau pada pencahayaan kamar redup `[BELUM DIUJI TERHADAP GONIOMETER]`. **Pencegahan:** *Calibration Gate* menolak memulai bila posisi kamera miring/gelap (*Reject-by-Default*), menggunakan referensi sumbu vertikal gravitasi bahu–telinga bila pinggul teroklusi, dan mengunci rilis awal ke gerakan duduk di bidang datar kamera.
  - *Kompensasi Skapula Halus ($1$–$3\text{ cm}$ / *Hemiplegic Shoulder Pain*):* Kamera 2D di atas baju rumah **tidak dapat mendeteksi secara andal elevasi skapula halus $1$–$3\text{ cm}$**. **Pencegahan:** Latihan bahu dibatasi kaku oleh terapis hanya pada rentang sub-maksimal aman ($<90^\circ$, bukan angkat penuh di atas kepala), dipadukan tombol **"Berhenti Karena Nyeri"** besar dan wajib *check-in* nyeri setiap akhir set.
  - *Rencana Evaluasi Keselamatan (2 Tahap):* (a) **Tahap Teknis Pra-Klinis:** Uji galat sudut terhadap goniometer fisik pada 30 relawan sehat dalam variasi pencahayaan, sudut kamera ($0^\circ, 15^\circ, 30^\circ$), dan pakaian longgar untuk mengukur *MAE*, *precision/recall*, serta *confusion matrix* penolakan *Calibration Gate*; (b) **Tahap Klinis Terkawal:** Uji kelayakan terbatas pada pasien pasca-stroke/cedera **hanya setelah mendapat persetujuan etik KEPK/IRB** dan di bawah pengawasan langsung dokter Sp.KFR + minimal 2 fisioterapis ber-STR `[TARGET, BELUM DIUJI]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Pose Real-Time On-Device (per frame, tanpa jaringan):* Tangkap kamera & `MediaPipe Pose` WASM (25 ms p50 / 50 ms p95 pada laptop atau smartphone kelas menengah Snapdragon 7xx/setara; dapat turun ke 3–7 FPS pada HP Android RAM 2–3 GB) + kalkulator sudut vektor deterministik (1 ms / 3 ms) + klip audio lokal statis (<15 ms) = **Total ~41 ms p50 / ~68 ms p95 per frame di perangkat acuan** *(wajib diuji pada HP Android RAM 3 GB sebelum rilis)*.
  - *Jalur Ringkasan Suara Keluhan Pasca-Sesi (opsional cloud):* Unggah audio & jaringan (400 ms p50 / 1.100 ms p95) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + ringkas `gpt-4o-mini` (550 ms / 1.200 ms) + simpan log (50 ms / 150 ms) = **Total ~1.600 ms p50 / ~3.850 ms p95** (fallback tombol skala nyeri lokal = 10 ms).
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - **`MediaPipe Pose`:** Apache 2.0, *on-device* (`Rp 0`).
  - **`gpt-4o-mini`:** `$0,15 / 1 juta input`, `$0,60 / 1 juta output`; **`gpt-4o-mini-transcribe`:** `$0,003 / menit` `[TERVERIFIKASI per 2026-12-01]`.
  - **Audio Keluaran:** Paket klip audio lokal statis pre-recorded (`Rp 0`, 100% luring — **tidak menggunakan `Edge-TTS`**).
  - **Kurs Acuan:** Kurs tengah BI per `2026-12-01` = **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Pelacakan pose *on-device* MediaPipe + *Calibration Gate* + *single-person lock* | **LIVE** | Berjalan real-time di kamera laptop panggung tanpa perlu internet sama sekali |
| Latihan duduk aman (fleksi bahu $<90^\circ$ / fleksi siku) + klip audio lokal statis | **LIVE** | Paket audio statis ter-cache di PWA; nol ketergantungan *Edge-TTS* online |
| *Safety check-in* pra-sesi + tombol henti nyeri besar | **LIVE** | Berjalan lokal di peramban & SQLite lokal |
| Ringkasan suara keluhan via `gpt-4o-mini-transcribe` + `gpt-4o-mini` | **LIVE (dengan Fallback)** | Memakai API live; fallback ke tombol skala nyeri lokal jika Wi-Fi aula putus |
| Integrasi rekam medis poli rehab RS & persetujuan etik KEPK | **ROADMAP** | Membutuhkan validasi goniometer, KEPK/IRB, dan kemitraan klinik |

- **Daya Pikat Demo Panggung:** Demo panggung yang tahan banting meski Wi-Fi aula dimatikan total: presenter duduk di kursi panggung, kamera laptop mengunci rangka presenter (mengabaikan orang lewat di belakang), *Calibration Gate* menyala hijau saat duduk sejajar, koreksi postur miring diputar lewat audio lokal luring tanpa video keluar browser, lalu saat menekan "Pusing", sesi langsung terkunci aman.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Model **B2B2C Klinik Fisioterapi Swasta / RS Rehabilitasi / Layanan Homecare** (klinik membundel dasbor pemantauan latihan duduk dalam paket terapi bulanan pasien). Asumsi tarif: **`Rp 35.000 / pasien aktif / bulan`** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Pasien Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* Pelacakan pose = **Rp 0** (*on-device*). Biaya cloud hanya untuk 10 menit transkripsi catatan keluhan opsional (`gpt-4o-mini-transcribe` = `$0,03`) + 12 ringkasan sesi (`gpt-4o-mini`: `~20.000 in, 6.000 out` = `$0,0066`) = **`$0,0366 × Rp 18.392 ≈ Rp 673 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (4 pesan pengingat jadwal kontrol/alert ke terapis atau keluarga via WhatsApp Utility):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `4 × Rp 395,88` = **`Rp 1.584 / bulan`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `4 × Rp 510,38` = **`Rp 2.042 / bulan`**.
  - *Biaya Hosting & Dasbor Klinik:* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 3.000 / bulan`** `[ASUMSI]`.
  - *Amortisasi Uji Klinis & Konsultasi Validator Fisioterapis:* **`Rp 6.000 / bulan`** `[ASUMSI]` *(catatan: pada tahap awal sebelum skala ratusan pasien, biaya izin etik KEPK dan validasi fisioterapis akan disokong hibah/CSR riset)*.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 673 + Rp 1.584 + Rp 2.000 + Rp 3.000 + Rp 6.000` = **`Rp 13.257 / pasien / bulan`**.
    - Skenario B (WA USD): `Rp 673 + Rp 2.042 + Rp 2.000 + Rp 3.000 + Rp 6.000` = **`Rp 13.715 / pasien / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(35.000 − 673) / 35.000` = **`98,1%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`62,1%`** (Skenario A WA IDR) atau **`60,8%`** (Skenario B WA USD).
  - *Catatan CAC & Churn:* Penjualan B2B2C lewat klinik fisioterapi menurunkan CAC dibanding iklan B2C; masa aktif alami pasien rata-rata 3–6 bulan selama masa pemulihan intensif.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (pemulihan dan kualitas hidup penyintas stroke) dan **SDG 10.2** (inklusi akses rehabilitasi bagi pasien dengan keterbatasan mobilitas/jarak).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab kesenjangan nyata pemulihan stroke (8,3 per 1.000 penduduk, SKI 2023) di antara kunjungan poli RS dan rumah dengan memahami risiko klinis nyeri bahu hemiplegia dan jatuh.
- **2. Inovasi & Kualitas Solusi (20%):** Mengunci batas gerakan duduk aman oleh fisioterapis dan menjalankan *pose tracking* murni lokal dengan *Calibration Gate* dan klip audio luring.
- **3. Rancangan Implementasi AI (20%):** *On-device MediaPipe Pose* meniadakan biaya/latensi streaming video serta melindungi privasi tubuh pasien, jujur mengakui batas 2D terhadap elevasi skapula 1–3 cm dan pakaian longgar. *Yang harus dibuktikan ke juri:* kestabilan *Calibration Gate* dan ketahanan *single-person lock* di aula ITB.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Margin kotor riil tertinggi di klaster kesehatan (`60,8%–62,1%`) melalui klinik fisioterapi/homecare tanpa ketergantungan APBD. *Yang harus dibuktikan:* minat klinik fisioterapi atas dasbor ringkas 1 halaman.
- **5. Potensi Dampak Transformasional (15%):** Membuka kontinuitas rehabilitasi duduk aman bagi pasien daerah. *Yang harus dibuktikan:* protokol uji goniometer pada 30 relawan dan rencana etik KEPK.
- **6. Kualitas Penyampaian & UX (10%):** Demo panggung visual yang berjalan stabil tanpa Wi-Fi dengan suara lokal luring dan tombol henti nyeri besar ramah lansia.
