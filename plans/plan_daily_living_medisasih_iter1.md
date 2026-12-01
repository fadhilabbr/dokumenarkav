# PROPOSAL & CETAK BIRU REKAYASA SISTEM HACKVIDIA 11.0 ITB
## Subtema: Daily Living (Iterasi 1 — Revisi Terverifikasi & Anti-Halusinasi)
# MedisAsih AI: Multimodal Multi-Generational Medication Adherence & Vitality Co-pilot untuk Generasi Sandwich dan Lansia Indonesia

---

## DAFTAR ISI
1. [Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)](#bab-1-ringkasan-eksekutif--visi-human-centered-ai-hcai)
2. [Bab 2: Latar Belakang Masalah & Dekonstruksi Kritis Aplikasi Daily Living Konvensional](#bab-2-latar-belakang-masalah--dekonstruksi-kritis-aplikasi-daily-living-konvensional)
   - 2.1 [Dekonstruksi Kegagalan Desain Aplikasi Keseharian di Indonesia](#21-dekonstruksi-kegagalan-desain-aplikasi-keseharian-di-indonesia)
   - 2.2 [Beban Ganda Generasi Sandwich & Epidemi Penyakit Tidak Menular (PTM) Lansia](#22-beban-ganda-generasi-sandwich--epidemi-penyakit-tidak-menular-ptm-lansia)
   - 2.3 [Tantangan Polifarmasi BPJS: Kantong Klip Plastik, Etiket Singkatan, & Blister Kembar](#23-tantangan-polifarmasi-bpjs-kantong-klip-plastik-etiket-singkatan--blister-kembar)
   - 2.4 [Karakteristik Literasi Digital Lansia & Peran WhatsApp Voice Notes](#24-karakteristik-literasi-digital-lansia--peran-whatsapp-voice-notes)
3. [Bab 3: Target Pengguna, Persona Hipotesis, dan Extreme User Journey](#bab-3-target-pengguna-persona-hipotesis-dan-extreme-user-journey)
   - 3.1 [Spesifikasi Persona Hipotesis Multi-Generasi](#31-spesifikasi-persona-hipotesis-multi-generasi)
   - 3.2 [Extreme User Journey: Simulasi 24 Jam Bersama Ibu Fatimah & Dewi](#32-extreme-user-journey-simulasi-24-jam-bersama-ibu-fatimah--dewi)
   - 3.3 [Prinsip Desain Non-Infantilization & Tepa Slira](#33-prinsip-desain-non-infantilization--tepa-slira)
4. [Bab 4: Arsitektur Sistem & Rekayasa AI Multimodal](#bab-4-arsitektur-sistem--rekayasa-ai-multimodal)
   - 4.1 [Diagram Pipeline Data End-to-End & Penelusuran Aliran Data (Data Flow Trace)](#41-diagram-pipeline-data-end-to-end--penelusuran-aliran-data-data-flow-trace)
   - 4.2 [Modul Persepsi Visi: Gemini 1.5 Flash Vision & Batasan Optik Foil Blister](#42-modul-persepsi-visi-gemini-15-flash-vision--batasan-optik-foil-blister)
   - 4.3 [Modul Transkripsi Suara: Whisper STT Bahasa Indonesia & Dialek Percakapan](#43-modul-transkripsi-suara-whisper-stt-bahasa-indonesia--dialek-percakapan)
   - 4.4 [Empathy & Reasoning Engine: gpt-4o-mini dengan Pydantic Strict Schema](#44-empathy--reasoning-engine-gpt-4o-mini-dengan-pydantic-strict-schema)
   - 4.5 [Deterministic Medication Scheduler: Pemisahan Tegas LLM dari Logika Klinis](#45-deterministic-medication-scheduler-pemisahan-tegas-llm-dari-logika-klinis)
   - 4.6 [Voice Synthesizer: Neural TTS Nada Santun (id-ID-GadisNeural / ArdiNeural)](#46-voice-synthesizer-neural-tts-nada-santun-id-id-gadisneural--ardineural)
   - 4.7 [Sinkronisasi Real-Time Dua Arah (WhatsApp Bridge & Family Hub)](#47-sinkronisasi-real-time-dua-arah-whatsapp-bridge--family-hub)
   - 4.8 [Profil Anggaran Latensi & Analisis Biaya Operasional Riil (Unit Economics)](#48-profil-anggaran-latensi--analisis-biaya-operasional-riil-unit-economics)
   - 4.9 [Privasi Data Medis, Hak Hapus, & Kepatuhan UU PDP No. 27/2022](#49-privasi-data-medis-hak-hapus--kepatuhan-uu-pdp-no-272022)
5. [Bab 5: Cetak Biru Eksekusi 24 Jam Final Stage ITB](#bab-5-cetak-biru-eksekusi-24-jam-final-stage-itb)
   - 5.1 [Golden Tech Stack 24 Jam](#51-golden-tech-stack-24-jam)
   - 5.2 [Roadmap Sprint Jam demi Jam (H00 – H24)](#52-roadmap-sprint-jam-demi-jam-h00--h24)
   - 5.3 [Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap](#53-matriks-pembagian-cakupan-mvp-live-demo-vs-simulasi-vs-cache-vs-roadmap)
   - 5.4 [Protokol Pertahanan 4-Lapis Venue ITB](#54-protokol-pertahanan-4-lapis-venue-itb)
   - 5.5 [Hero Demo Flow Panggung Juri (5 Menit Terukur)](#55-hero-demo-flow-panggung-juri-5-menit-terukur)
   - 5.6 [Pembagian Peran Tim 3 Orang & Matriks RACI](#56-pembagian-peran-tim-3-orang--matriks-raci)
6. [Bab 6: Kelayakan Bisnis, Monetisasi, & Keberlanjutan](#bab-6-kelayakan-bisnis-monetisasi--keberlanjutan)
   - 6.1 [Analisis Ukuran Pasar: TAM, SAM, SOM di Indonesia](#61-analisis-ukuran-pasar-tam-sam-som-di-indonesia)
   - 6.2 [Lean Canvas 9 Blok MedisAsih AI](#62-lean-canvas-9-blok-medisasih-ai)
   - 6.3 [Model Monetisasi Tiga Saluran (B2C, B2B2C, B2B/B2G)](#63-model-monetisasi-tiga-saluran-b2c-b2b2c-b2bb2g)
   - 6.4 [Struktur Biaya, Margin Kotor Riil, dan Proyeksi Arus Kas Bertahap](#64-struktur-biaya-margin-kotor-riil-dan-proyeksi-arus-kas-bertahap)
   - 6.5 [Roadmap Komersialisasi 18 Bulan](#65-roadmap-komersialisasi-18-bulan)
7. [Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0](#bab-7-penyelarasan-solusi-terhadap-kriteria-penilaian-hackvidia-110)
8. [Bab 8: Dampak Sosial, Etika AI, dan Penyelarasan SDG](#bab-8-dampak-sosial-etika-ai-dan-penyelarasan-sdg)
   - 8.1 [Penyelarasan Target Kuantitatif SDG PBB](#81-penyelarasan-target-kuantitatif-sdg-pbb)
   - 8.2 [Prinsip Etika AI & Penguatan Martabat Kemanusiaan](#82-prinsip-etika-ai--penguatan-martabat-kemanusiaan)
   - 8.3 [Pedoman Keselamatan Klinis: Prinsip Reject-by-Default & Human-in-the-Loop](#83-pedoman-keselamatan-klinis-prinsip-reject-by-default--human-in-the-loop)
   - 8.4 [Matriks Mitigasi Risiko & Mode Kegagalan Kritis](#84-matriks-mitigasi-risiko--mode-kegagalan-kritis)
   - 8.5 [Manifesto Penutup MedisAsih AI](#85-manifesto-penutup-medisasih-ai)

---

## Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)

### 1.1 Visi Solusi
Dalam era akselerasi kecerdasan artifisial, rekayasa teknologi kerap terjebak dalam otomasi dingin: menciptakan aplikasi rumit yang menuntut manusia beradaptasi dengan mesin. Dalam subtema **Daily Living** pada Hackvidia 11.0 ITB dengan tema *"Human-Centered Engineering in the AI Era"*, **MedisAsih AI** dirancang berakar pada realitas antropologis keluarga Indonesia: kehidupan keseharian (*daily living*) tidak dijalani oleh individu terisolasi, melainkan terjalin erat dalam relasi antar-generasi.

Tantangan keseharian paling berat dihadapi oleh **Generasi Sandwich**—jutaan pemuda produktif perkotaan yang menafkahi keluarga inti sekaligus menanggung pemeliharaan orang tua lanjut usia (lansia) penderita penyakit kronis di kampung halaman. Di sisi lain, para lansia berjuang menjaga kesehatan di tengah penurunan memori, penglihatan kabur, dan labirin konsumsi obat-obatan generik BPJS Kesehatan (polifarmasi) yang membingungkan `[HIPOTESIS]`.

**MedisAsih AI** adalah *Multimodal Multi-Generational Medication Adherence & Vitality Co-pilot* yang menghubungkan perhatian anak perantau dengan keselamatan konsumsi obat orang tua melalui antarmuka paling alami di Indonesia: **WhatsApp Voice-First** dan **Vision AI untuk Pemeriksaan Kemasan Obat**. MedisAsih AI tidak mewajibkan lansia mengunduh aplikasi terpisah. Sistem menyapa lansia melalui pesan suara santun berbahasa Indonesia maupun bahasa daerah (*tepa slira*), memverifikasi strip obat terdaftar, dan menyinkronkan status ketenangan batin (*peace-of-mind status*) ke ponsel anak secara seketika (*real-time*).

```
+----------------------------------------------------------------------------------------------------+
|                                    NILAI INTI MEDISASIH AI                                         |
+----------------------------------------------------------------------------------------------------+
|  1. LOW-BARRIER UNTUK LANSIA        : Beroperasi via Pesan Suara WhatsApp yang familiar.           |
|  2. VISION PACKAGING INSPECTION     : Gemini 1.5 Flash Vision membantu identifikasi etiket & strip.|
|  3. DETERMINISTIC CLINICAL CORE     : LLM dilarang menghitung dosis; jadwal dikunci state machine. |
|  4. PEACE-OF-MIND CAREGIVER SYNC    : Menghilangkan kecemasan generasi sandwich via Family Hub.    |
+----------------------------------------------------------------------------------------------------+
```

### 1.2 Ringkasan Metrik Teknis & Bisnis Utama
- **Kecepatan Inferensi Jalur Kritis [TARGET]**: ~1.530 ms dari penerimaan pesan suara lansia hingga sintesis balasan audio santun.
- **Biaya Pemrosesan Token AI [SIMULASI]**: ~Rp 7,02 per sesi interaksi suara (atau ~Rp 631,80 per lansia per bulan pada 90 sesi).
- **Biaya Operasional Riil (COGS Total) [ASUMSI]**: ~Rp 14.632 per pengguna aktif bulanan (mencakup biaya pesan resmi WhatsApp Business API per jendela percakapan 24 jam, fee payment gateway, server, dan operasional).
- **Margin Kotor Bisnis Sebenarnya [ASUMSI]**: Diproyeksikan sekitar **49,5% – 51,3%** pada harga langganan B2C Rp 29.000/bulan (membedakan secara jujur margin token AI dari margin kotor usaha).
- **Keselarasan Regulasi**: Dirancang selaras dengan mandat pelindungan data kesehatan spesifik pada **UU Pelindungan Data Pribadi (UU PDP) No. 27 Tahun 2022**.
- **Kesiapan Eksekusi 24 Jam**: Menggunakan arsitektur modular teruji (Next.js 14, FastAPI, Gemini 1.5 Flash Vision, Whisper-1 STT, dan SQLite Golden Cache) untuk demonstrasi babak final di ITB.

---

## Bab 2: Latar Belakang Masalah & Dekonstruksi Kritis Aplikasi Daily Living Konvensional

### 2.1 Dekonstruksi Kegagalan Desain Aplikasi Keseharian di Indonesia
Pasar teknologi dipenuhi oleh aplikasi kategori *daily living*: pelacak kebiasaan (*habit trackers*), pengatur obat (*pill reminders*), dan to-do list digital. Namun, riset retensi industri menunjukkan tingkat pengabaian (*drop-off rate*) yang tinggi dalam beberapa hari pertama penggunaan `[ASUMSI]`.

Kegagalan ini berakar pada empat faktor desain mendasar:
1. **Beban Kognitif Pencatatan Berulang (*Cognitive Logging Fatigue*):** Aplikasi konvensional menuntut pengguna mengetik manual, memilih menu dropdown berjenjang, dan mencatat waktu secara kaku.
2. **Pendekatan Notifikasi yang Menghakimi (*The Guilt & Judgment Paradox*):** Notifikasi dengan nada memperingatkan ("Anda Terlambat Minum Obat!") memicu resistensi emosional dan penolakan penggunaan aplikasi.
3. **Asumsi Individualis vs Realitas Multi-Generasi Indonesia:** Aplikasi yang dirancang di luar negeri mengasumsikan pengguna tinggal sendiri. Di Indonesia, pemeliharaan kesehatan lansia terhubung erat dengan dukungan keluarga besar (*caregiver ecosystem*).
4. **Hambatan Literasi Digital pada Kelompok Lansia:** Lansia menghadapi penurunan fungsi visual (katarak/presbiopi) dan motorik halus (tremor), sehingga antarmuka tombol kecil pada layar sentuh ponsel sulit dinavigasi.

### 2.2 Beban Ganda Generasi Sandwich & Epidemi Penyakit Tidak Menular (PTM) Lansia
Berdasarkan data Badan Pusat Statistik (BPS):
- Jumlah penduduk lanjut usia (usia 60 tahun ke atas) telah menembus **32,5 juta jiwa atau 11,75% dari total populasi `[TERVERIFIKASI] (BPS, Profil Penduduk Lanjut Usia 2024)`**.

Dari sisi kesehatan masyarakat, data Kementerian Kesehatan RI:
- Prevalensi **Hipertensi** tercatat sebesar **34,1%** pada populasi dewasa dan meningkat di atas **55%** pada kelompok lansia `[TERVERIFIKASI] (Kemenkes RI, Riset Kesehatan Dasar / Riskesdas 2018)`.
- Prevalensi **Diabetes Melitus** berada pada angka **10,9%** `[TERVERIFIKASI] (Kemenkes RI, Riskesdas 2018; diperbarui dalam Survei Kesehatan Indonesia / SKI 2023)`.
- Sebagian besar lansia dengan kondisi kronis memerlukan kepatuhan konsumsi obat jangka panjang (*lifetime medication adherence*).

Di sisi penopang, survei Katadata Insight Center (KIC) mencatat bahwa **64% pekerja usia produktif perkotaan di Indonesia tergolong generasi sandwich `[ASUMSI] (KIC, 2021)`**. Mereka memikul tanggung jawab finansial ganda dan kerap didera kecemasan jarak jauh (*filial anxiety*) mengenai kepatuhan konsumsi obat orang tua mereka di kampung halaman `[HIPOTESIS]`.

### 2.3 Tantangan Polifarmasi BPJS: Kantong Klip Plastik, Etiket Singkatan, & Blister Kembar
Di bawah skema Program Rujuk Balik (PRB) BPJS Kesehatan, lansia penderita penyakit kronis menerima jatah obat rutin bulanan dari fasilitas kesehatan primer atau apotek jejaring. Realitas kemasan obat yang mereka hadapi:

```
+----------------------------------------------------------------------------------------------------+
|                         ANATOMI FISIK KEMASAN OBAT POLIFARMASI BPJS                                |
+----------------------------------------------------------------------------------------------------+
|  [KANTONG KLIP PLASTIK BENING]                                                                     |
|   Obat kerap diserahkan dalam beberapa kantong plastik klip bening tanpa kardus kemasan pabrik.   |
|                                                                                                    |
|  [ETIKET KERTAS TULISAN TANGAN / SINGKATAN LATIN APOTEKER]                                         |
|   - Tulisan pulpen manual berisiko pudar jika terkena cairan atau gesekan di meja makan.           |
|   - Memuat singkatan aturan pakai: "3 x 1 d.c.", "1 x 1 mane", "1 x 1 nocte".                      |
|                                                                                                    |
|  [STRIP ALUMINIUM FOIL PERAK IDENTIK]                                                              |
|   - Strip blister aluminium foil generik antar jenis obat memiliki kemiripan warna dan bentuk fisik|
|     (misal: Amlodipine 10 mg dan Glimepiride 2 mg sama-sama berbentuk strip foil perak dengan      |
|     tablet putih kecil).                                                                           |
+----------------------------------------------------------------------------------------------------+
```

Kekeliruan konsumsi obat (misal: meminum obat hipoglikemik oral secara ganda atau melewatkan obat antihipertensi) membawa risiko klinis yang serius, mulai dari syok hipoglikemia hingga lonjakan tekanan darah mendadak `[TERVERIFIKASI] (Farmakope Indonesia)`.

### 2.4 Karakteristik Literasi Digital Lansia & Peran WhatsApp Voice Notes
Berdasarkan survei Asosiasi Penyelenggara Jasa Internet Indonesia (APJII), aplikasi perpesanan WhatsApp memiliki penetrasi dominan pada kelompok pengguna usia matang `[ASUMSI] (APJII, 2023)`. Khususnya, fitur **Pesan Suara (*Voice Note*)** menjadi media komunikasi yang mudah digunakan oleh lansia karena tidak memerlukan kemampuan mengetik keyboard virtual. MedisAsih AI memanfaatkan kebiasaan yang telah terbentuk ini tanpa menuntut lansia mempelajari alur aplikasi baru.

---

## Bab 3: Target Pengguna, Persona Hipotesis, dan Extreme User Journey

### 3.1 Spesifikasi Persona Hipotesis Multi-Generasi

```
+----------------------------------------------------------------------------------------------------+
| PERSONA HIPOTESIS 1 (LANSIA KRONIS): IBU FATIMAH (67 TAHUN)                                        |
+----------------------------------------------------------------------------------------------------+
| Profil Demografi : Wanita, 67 tahun, pensiunan guru SD, tinggal di Magelang, Jawa Tengah.          |
| Riwayat Kondisi  : Hipertensi dan Diabetes Melitus Tipe 2 terkontrol.                              |
| Rejimen Obat BPJS: Amlodipine 10 mg (pagi), Metformin 500 mg (siang/malam), Glimepiride (pagi).   |
| Kondisi Fisik    : Penurunan penglihatan dekat (presbiopi), tremor tangan ringan.                  |
| Penggunaan Gawai : Menggunakan smartphone Android entry-level untuk mendengar audio pengajian      |
|                    dan mengirim pesan suara WhatsApp ke keluarga.                                  |
| Kebutuhan Utama  : Pengingat obat yang ramah, santun, dan tidak membingungkan.                     |
+----------------------------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------------------------+
| PERSONA HIPOTESIS 2 (CAREGIVER GENERASI SANDWICH): DEWI (28 TAHUN)                                 |
+----------------------------------------------------------------------------------------------------+
| Profil Demografi : Wanita, 28 tahun, tinggal dan bekerja di Jakarta Selatan; asal Magelang.        |
| Profesi          : Karyawan swasta di bidang komunikasi pemasaran.                                 |
| Tanggungan       : Menafkahi diri sendiri dan mengirimkan biaya kebutuhan orang tua di daerah.     |
| Titik Frustrasi  : Kerap cemas apakah Ibu di Magelang sudah meminum obat tepat waktu di tengah     |
|                    kesibukan jam kerja kantor yang padat.                                          |
| Kebutuhan Utama  : Dashboard pemantauan ketenangan batin yang memverifikasi kepatuhan obat Ibu     |
|                    secara transparan tanpa harus menelepon berkali-kali setiap jam kerja.          |
+----------------------------------------------------------------------------------------------------+
```

### 3.2 Extreme User Journey: Simulasi 24 Jam Bersama Ibu Fatimah & Dewi [SIMULASI]

```
[06:45 WIB] PENGINGAT SUARA PAGI (WHATSAPP VOICE NOTE)
   ├─ MedisAsih AI mengirimkan pesan suara WhatsApp ke ponsel Ibu Fatimah di Magelang.
   ├─ Suara sintesis ramah GadisNeural mengalun santun dalam bahasa campuran Jawa-Indonesia:
   │  "Assalamu'alaikum Ibu Fatimah, sugeng enjang. Sakderengipun sarapan, ampun kesupen obat gula
   │   Glimepiride-nipun dipun unjuk rumiyin nggih Bu, supados sarapanipun langkung berkah..."
   └─ Ibu Fatimah mendengarkan pesan dan meminum obat sebelum sarapan.
   │
[07:05 WIB] KONFIRMASI SUARA LANSIA (VOICE INGESTION)
   ├─ Sambil sarapan, Ibu Fatimah menekan tombol mikrofon WhatsApp:
   │  "Iya Mbak Asih, iki wis takombe obat gulane, saiki lagi sarapan bubur."
   ├─ Whisper STT mentranskripsi audio -> gpt-4o-mini memvalidasi konfirmasi kepatuhan obat pagi.
   └─ Bot membalas santun: "Alhamdulillah Ibu, sugeng dhahar nggih. Nanti kita sambung lagi..."
   │
[07:06 WIB] SINKRONISASI DASBOR KELUARGA (FAMILY HUB)
   ├─ Di Jakarta, layar dasbor Dewi menerima pembaruan status:
   │  "Status Ibu Fatimah: Obat Pagi Terkonfirmasi (07:05 WIB). Catatan: Sedang sarapan bubur."
   └─ Dewi dapat memulai hari kerja dengan perasaan tenang.
   │
[13:00 WIB] AMBIGUITAS KEMASAN OBAT SIANG (HUMAN-IN-THE-LOOP RESOLUTION)
   ├─ Ibu Fatimah ragu membedakan strip obat siang karena tulisan etiket spidol sedikit pudar.
   ├─ Ibu Fatimah mengambil foto strip obat dan mengirimkan voice note:
   │  "Mbak Asih, iki sing dinggo awan sing endi yo? Tulisane burem..."
   ├─ Gemini 1.5 Flash Vision menganalisis citra kemasan:
   │  - JIKA KEYAKINAN TINGGI: Menjelaskan ciri fisik tablet lonjong Metformin.
   │  - JIKA SILAU / TIDAK YAKIN: Sistem DILARANG MENEBAK, menyuarakan:
   │    "Ibu Fatimah, gambarnya agak silau pantulan lampu. Tolong jangan diminum dulu ya Bu,
   │     Mbak Asih kirimkan pesan ke Mbak Dewi untuk bantu pastikan."
   └─ Notifikasi verifikasi dikirimkan ke dasbor Dewi untuk konfirmasi visual anak.
   │
[14:30 WIB] PROTOKOL ESKALASI BERTINGKAT NIR-PANIK
   ├─ Jika lansia belum mengonfirmasi jadwal obat dalam 90 menit:
   ├─ Sistem TIDAK membunyikan alarm darurat yang menakuti lansia.
   └─ Sistem mengirimkan pesan ramah ke WhatsApp anak: "Hai Dewi, Ibu belum mengonfirmasi jadwal
      obat siangnya. Luangkan waktu sejenak untuk menyapa Ibu lewat telepon santai ya."
```

### 3.3 Prinsip Desain Non-Infantilization & Tepa Slira
1. **Prinsip Non-Infantilization (Menolak Memperlakukan Lansia Seperti Balita):** Antarmuka dan gaya komunikasi MedisAsih AI menghindari nada bicara kekanak-kanakan (*baby talk*). Lansia diposisikan sebagai sosok orang tua yang dihormati (*di-ajeni*), dengan gaya tutur perawat keluarga yang santun.
2. **Filosofi Tepa Slira (Empati Kultural):** Jika lansia terlupa meminum obat, sistem tidak memberikan peringatan merah bernada menghakimi. Sistem merespons dengan kalimat suportif: *"Mboten napa-napa Ibu, sakmenika dipun unjuk sesarengan toya anget nggih..."* (Tidak apa-apa Ibu, sekarang diminum bersama air hangat ya).

---

## Bab 4: Arsitektur Sistem & Rekayasa AI Multimodal

### 4.1 Diagram Pipeline Data End-to-End & Penelusuran Aliran Data (Data Flow Trace)

Sesuai ketentuan **UU PDP No. 27 Tahun 2022**, berikut adalah penelusuran aliran data (*Data Flow Trace*) yang transparan dan jujur:

```
+----------------------------------------------------------------------------------------------------+
|                         ARSITEKTUR & DATA FLOW TRACE MEDISASIH AI                                  |
+====================================================================================================+
|                                                                                                    |
|  [PENGGUNA MULTI-GENERASI (KLIEN)]                                                                 |
|   - Lansia: Pesan Suara & Foto Kemasan dikirimkan melalui aplikasi WhatsApp.                       |
|   - Anak: Dasbor Web PWA (Next.js 14) untuk monitoring status dan pendaftaran resep awal.          |
|                                 |                                                                  |
|  ────────────────────────── ENCRYPTED NETWORK TRANSMISSION (HTTPS / WSS) ─────────────────────────  |
|                                 |                                                                  |
|  [SERVER BACKEND API GATEWAY (FASTAPI PYTHON 3.11 RUNTIME)]                                        |
|   - Webhook Ingestion: Menerima payload pesan WhatsApp (verifikasi token Meta/Twilio).             |
|   - Audio Converter: Mengonversi format OGG/Opus WhatsApp menjadi WAV 16 kHz mono.                 |
|   - Image Preprocessor: Menyesuaikan orientasi dan normalisasi kontras citra.                      |
|                                 |                                                                  |
|         +-----------------------+-----------------------+                                          |
|         |                                               |                                          |
|         v (Kirim File Audio)                            v (Kirim Citra Kemasan)                    |
|  [OPENAI WHISPER CLOUD API]                      [GOOGLE GEMINI 1.5 FLASH VISION CLOUD API]        |
|  - Mentranskripsi suara ke teks mentah           - Mengekstraksi teks etiket / bentuk tablet       |
|  *DATA KELUAR KE SERVER CLOUD AS                 *CITRA KELUAR KE SERVER CLOUD GOOGLE              |
|         |                                               |                                          |
|         +-----------------------+-----------------------+                                          |
|                                 |                                                                  |
|                                 v                                                                  |
|  [SERVER-SIDE PII SANITIZATION & REDACTION (Python Presidio + Regex di Server Sendiri)]            |
|   - Menyaring dan meredaksi NIK 16 digit, No. BPJS 13 digit, dan nama dokter dari transkrip teks.  |
|   *CATATAN ARSITEKTURAL: Pemfilteran ini berjalan di backend peladen, bukan on-device di HP lansia.|
|                                 |                                                                  |
|                                 v                                                                  |
|  [EMPATHY & REASONING ENGINE (OpenAI gpt-4o-mini + Pydantic Strict Schema)]                        |
|   - Mengklasifikasikan intensi balasan lansia: [Sudah Minum | Belum | Bingung | Efek Samping].     |
|   - Menyusun draf respon teks bernada santun adaptif budaya lokal.                                 |
|                                 |                                                                  |
|                                 v                                                                  |
|  [DETERMINISTIC CLINICAL SAFETY & SCHEDULING CORE (Python Runtime Tertutup - NON-LLM)]             |
|   - Mesin Penjadwalan Berbasis Waktu (State Machine & Cron Scheduler).                             |
|   - LLM DILARANG MENGHITUNG DOSIS / MENETAPKAN WAKTU MINUM OBAT.                                   |
|   - Jadwal dan dosis dikunci dari resep awal yang telah diverifikasi manusia (anak/apoteker).      |
|                                 |                                                                  |
|                                 v                                                                  |
|  [LAPISAN OUTPUT & SINKRONISASI DUA ARAH]                                                          |
|   ├─ Voice Synthesizer: Neural TTS merender file audio respons santun (MP3/OGG).                   |
|   ├─ WhatsApp Dispatcher: Mengirim pesan suara balasan ke ruang chat lansia.                       |
|   └─ WebSocket Family Hub: Memperbarui kartu status ketenangan batin pada dasbor web anak.         |
+----------------------------------------------------------------------------------------------------+
```

### 4.2 Modul Persepsi Visi: Gemini 1.5 Flash Vision & Batasan Optik Foil Blister
Modul penglihatan komputer menggunakan **Google Gemini 1.5 Flash Vision API** untuk membaca teks etiket resep dan strip obat:
- **Kemampuan:** Membaca etiket cetak fasilitas kesehatan, mengidentifikasi singkatan waktu minum obat (*a.c., d.c., p.c., mane, nocte*), dan mendeteksi warna serta bentuk tablet.
- **Batasan Optik Nyata & Penafian Sensorik:**
  - Strip blister generik BPJS berbahan aluminium foil perak menimbulkan pantulan spekular (*glare*) yang tinggi di bawah pencahayaan lampu rumah. Kode cetak timbul (*embossed marking*) tanpa tinta warna kerap tidak terbaca oleh kamera ponsel beresolusi rendah.
  - **Prinsip Keamanan Klinis:** Sistem DILARANG menetapkan identitas obat secara mandiri jika keyakinan model < 0.90 atau jika permukaan obat buram. Sistem wajib memicu jalur penolakan aman (*Reject-by-Default*) dan meminta verifikasi visual manusia.
  - **Sumber Kebenaran Terverifikasi (*Ground Truth*):** Nama obat, aturan pakai, dan jadwal harian WAJIB didaftarkan dan dikonfirmasi oleh anak/keluarga saat pendaftaran awal (*onboarding*), bukan ditebak dari nol setiap hari.

### 4.3 Modul Transkripsi Suara: Whisper STT Bahasa Indonesia & Dialek Percakapan
- Menggunakan endpoint **OpenAI Whisper API (`whisper-1`)** dengan audio WAV 16 kHz.
- Diberikan *contextual priming prompt* bahasa Indonesia sehari-hari untuk memfasilitasi transkripsi istilah kesehatan, dialek percakapan, dan nama obat generik umum.
- Target akurasi transkripsi dirancang untuk menangkap intisari konfirmasi kepatuhan, bukan transkripsi verbatim fonetik absolut `[TARGET]`.

### 4.4 Empathy & Reasoning Engine: gpt-4o-mini dengan Pydantic Strict Schema
Model **OpenAI gpt-4o-mini** dikonfigurasi dengan *Structured Outputs* menggunakan skema **Pydantic `strict: true`** untuk memastikan format respon selalu mematuhi struktur data yang diharapkan:

```python
from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum

class ResponseSentiment(str, Enum):
    TAKEN_CONFIRMED = "sudah_diminum"
    NOT_YET_TAKEN = "belum_diminum_akan_segera"
    CONFUSED_QUESTIONING = "bingung_tanya_aturan"
    SIDE_EFFECT_REPORTED = "keluhan_efek_samping"
    UNRELATED_CHATTER = "obrolan_di_luar_obat"

class MealTimingRule(str, Enum):
    BEFORE_MEAL = "sebelum_makan_ac"
    WITH_MEAL = "bersama_makan_dc"
    AFTER_MEAL = "sesudah_makan_pc"
    BEFORE_SLEEP = "sebelum_tidur"

class MedicationItem(BaseModel):
    """Representasi data obat individual hasil verifikasi resep."""
    brand_or_generic_name: str = Field(description="Nama obat generik resmi, contoh: Amlodipine, Metformin")
    dosage_mg: str = Field(description="Dosis obat dalam satuan mg, contoh: 10 mg, 500 mg")
    timing_rule: MealTimingRule = Field(description="Waktu konsumsi terkait jadwal makan")
    scheduled_time: str = Field(description="Waktu jadwal minum format HH:MM, contoh: 07:00, 13:00")
    visual_clue: str = Field(description="Deskripsi visual kemasan, contoh: strip perak tablet putih lonjong")

class PrescriptionParseResult(BaseModel):
    """Skema ekstraksi resep atau kemasan obat oleh Gemini Flash Vision."""
    extracted_medications: List[MedicationItem] = Field(description="Daftar obat yang teridentifikasi")
    unreadable_items_count: int = Field(0, description="Jumlah item obat yang buram atau tidak terbaca")
    requires_manual_verification: bool = Field(description="True jika ada keraguan pada dosis atau identitas obat")

class ElderVoiceProcessingResult(BaseModel):
    """Skema luaran penalaran terhadap pesan suara lansia."""
    sentiment_category: ResponseSentiment = Field(description="Kategori semantik balasan lansia")
    medication_confirmed_name: Optional[str] = Field(None, description="Nama obat spesifik yang dikonfirmasi")
    confidence_score: float = Field(ge=0.0, le=1.0, description="Skor keyakinan pemahaman semantik (0.0 - 1.0)")
    reported_symptom_detail: Optional[str] = Field(None, description="Keluhan fisik jika dilaporkan lansia")
    requires_caregiver_escalation: bool = Field(description="True jika lansia mengeluhkan gejala darurat")
    empathetic_spoken_response: str = Field(description="Naskah balasan santun untuk disintesis via TTS")
```

### 4.5 Deterministic Medication Scheduler: Pemisahan Tegas LLM dari Logika Klinis
Salah satu prinsip fundamental dalam AGENT.md untuk domain kesehatan adalah **larangan menyerahkan keputusan klinis atau penghitungan dosis kepada LLM probabilistik**:
1. **Peran LLM:** Murni terbatas pada pemahaman bahasa alami (apakah lansia mengatakan sudah minum atau belum) dan penyusunan kalimat empati yang santun.
2. **Peran State Machine Python (Tertutup & Deterministik):**
   - Menghitung waktu pengingat berikutnya secara matematis murni menggunakan pustaka waktu standar Python.
   - Status jadwal tersimpan dalam basis data dengan transisi status: `PENDING` $\rightarrow$ `REMINDED` $\rightarrow$ `CONFIRMED` atau `ESCALATED`.
   - Mengunci aturan interaksi obat dari basis data statis, bukan hasil inferensi teks generatif.

### 4.6 Voice Synthesizer: Neural TTS Nada Santun (`id-ID-GadisNeural` / `ArdiNeural`)
- Menggunakan mesin sintesis suara neural bahasa Indonesia dengan intonasi ramah.
- Tempo artikulasi diatur sedikit lebih lambat (-8%) untuk memudahkan pendengaran lansia yang mengalami penurunan sensitivitas akustik.
- Menghasilkan berkas audio OGG/MP3 ringan yang siap ditransmisikan kembali melalui antarmuka pesan WhatsApp dalam waktu < 300 ms.

### 4.7 Sinkronisasi Real-Time Dua Arah (WhatsApp Bridge & Family Hub)
- **Sisi Lansia (Saluran WhatsApp):** Berkomunikasi secara wajar melalui pertukaran pesan suara dan foto tanpa memerlukan instalasi aplikasi tambahan.
- **Sisi Anak (Saluran Dasbor PWA):** Aplikasi web progresif yang terhubung via WebSocket ke backend FastAPI. Setiap kali lansia memberikan konfirmasi suara, dasbor anak menerima pembaruan indikator vitalitas secara seketika.
- **Protokol Eskalasi Bertahap:**
  - *Tingkat 1 (Menit ke-0):* Pengingat suara pertama ke WhatsApp lansia.
  - *Tingkat 2 (Menit ke-45):* Pengingat ramah kedua jika belum ada respons.
  - *Tingkat 3 (Menit ke-90):* Pesan personal ke WhatsApp anak untuk menyarankan menyapa orang tua melalui telepon santai.

### 4.8 Profil Anggaran Latensi & Analisis Biaya Operasional Riil (Unit Economics)

#### A. Profil Anggaran Latensi Jalur Kritis [TARGET]

```
+----------------------------------------------------------------------------------------------------+
| ANGGARAN LATENSI END-TO-END INTERAKSI SUARA MEDISASIH AI [TARGET]                                  |
+=============================================+===================+==================================+
| Tahapan Jalur Kritis                        | Latensi Target    | Catatan Optimasi Rekayasa        |
+=============================================+===================+==================================+
| 1. WhatsApp Ingestion Webhook Gateway       | 50 ms             | FastAPI Non-blocking Async I/O   |
| 2. Audio Transcoding (Opus -> WAV 16kHz)    | 60 ms             | In-memory ffmpeg audio pipeline  |
| 3. Speech-to-Text Transcription (Whisper-1) | 780 ms            | Audio aktif 2,8 detik pasca-VAD  |
| 4. Server-Side PII Scrubbing                | 15 ms             | Precompiled Python Regex Engine  |
| 5. Empathy Reasoning & Entity Extraction    | 340 ms            | gpt-4o-mini (Max 120 token out)  |
| 6. Deterministic Schedule Update            | 5 ms              | State Machine Python / SQLite    |
| 7. Neural Voice Synthesis (TTS)             | 280 ms            | First-chunk audio rendering      |
+=============================================+===================+==================================+
| TOTAL WAKTU RESPON JALUR KRITIS [TARGET]    | ~1.530 ms         | Di bawah ambang batas 2,0 detik  |
+---------------------------------------------+-------------------+----------------------------------+
```

#### B. Rekonsiliasi Biaya Operasional Riil (Unit Economics Bulanan)
Proposal awal yang mengklaim Gross Margin 97,82% (dengan hanya menghitung token AI Rp 631,80/bulan) telah diaudit dan direvisi secara menyeluruh. Pengoperasian resmi di atas WhatsApp memerlukan perhitungan biaya kanal pesan Meta WhatsApp Business API dan biaya payment gateway:

```
+----------------------------------------------------------------------------------------------------+
| REKONSILIASI STRUKTUR BIAYA POKOK PENJUALAN (COGS) BULANAN PER LANSIA [ASUMSI]                     |
+====================================================================================================+
| 1. Biaya Pesan WhatsApp Business API (Kategori Utility di Indonesia):                              |
|    - Pengingat obat 3x sehari = rata-rata membuka 1 jendela percakapan 24 jam setiap hari.         |
|    - Tarif percakapan utility WhatsApp di Indonesia: ~Rp 350 per sesi 24 jam.                      |
|    - Biaya WhatsApp Bulanan: 30 hari x Rp 350 = Rp 10.500,00 / bulan.                              |
|                                                                                                    |
| 2. Biaya Token Inferensi AI Cloud:                                                                 |
|    - Whisper STT (90 sesi x ~Rp 4,50): Rp 405,00                                                   |
|    - gpt-4o-mini Semantik (90 sesi x ~Rp 1,37): Rp 123,30                                          |
|    - Gemini 1.5 Flash Vision (Verifikasi kemasan awal diamortisasi): Rp 103,50                     |
|    - Subtotal Biaya Token AI: ~Rp 631,80 / bulan.                                                  |
|                                                                                                    |
| 3. Biaya Gerbang Pembayaran (Payment Gateway Recurring Subscription):                              |
|    - Fee transaksi langganan bulanan Midtrans / Xendit: ~Rp 2.500,00 per penagihan.                |
|                                                                                                    |
| 4. Infrastruktur Cloud & Operasional Pendukung:                                                    |
|    - Server FastAPI, WebSocket, Database, & Layanan Bantuan: ~Rp 1.000,00 per pengguna aktif.     |
+====================================================================================================+
| TOTAL COGS RIIL BULANAN PER PENGGUNA AKTIF:                                                        |
| Rp 10.500 (WhatsApp) + Rp 631,80 (AI) + Rp 2.500 (Payment) + Rp 1.000 (Server) = Rp 14.631,80     |
+----------------------------------------------------------------------------------------------------+

PERHITUNGAN MARGIN KOTOR USAHA SEBENARNYA:
Harga Langganan B2C Bulanan: Rp 29.000,00
Beban Pokok Penjualan Riil : Rp 14.631,80
Laba Kotor Bulanan         : Rp 29.000,00 - Rp 14.631,80 = Rp 14.368,20
Gross Margin Sebenarnya    : (Rp 14.368,20 / Rp 29.000,00) x 100% ≈ 49,55% [ASUMSI]
```
*Interpretasi:* Margin kotor riil sekitar **~50%** adalah angka yang sehat dan realistis untuk bisnis berbasis perpesanan resmi, berbeda jauh dari klaim semu 97% yang mengabaikan biaya infrastruktur telekomunikasi.

### 4.9 Privasi Data Medis, Hak Hapus, & Kepatuhan UU PDP No. 27/2022
Data kesehatan lansia dan rincian obat merupakan data pribadi yang bersifat spesifik sesuai **Pasal 4 Ayat 2 UU No. 27 Tahun 2022**:
1. **Persetujuan Eksplisit Pengguna (Pasal 20 UU PDP):** Pada saat pendaftaran awal di dasbor keluarga, anak dan lansia diberikan lembar persetujuan sadar (*explicit consent*) mengenai pemrosesan suara dan citra obat melalui layanan API eksternal terenkripsi.
2. **Pemusnahan Citra Volatil (*Zero Image Retention*):** Citra kemasan obat yang diunggah hanya diproses sementara di RAM server untuk ekstraksi teks OCR, lalu dihapus dari memori server.
3. **Hak Penghapusan Mandiri (Pasal 8 UU PDP):** Dasbor anak menyediakan tombol satu-ketuk untuk menghapus seluruh riwayat percakapan dan rekaman obat dari basis data secara permanen (*Self-Serve Data Purge*).

---

## Bab 5: Cetak Biru Eksekusi 24 Jam Final Stage ITB

### 5.1 Golden Tech Stack 24 Jam
- **Frontend Klien:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Lucide Icons.
- **Viewport Demonstrasi Panggung:** Dual-View terpisah: Layar Kiri = Simulator WhatsApp Web Lansia; Layar Kanan = Dasbor PWA Vitalitas Anak.
- **Backend API Gateway:** FastAPI (Python 3.11), Uvicorn ASGI Server, Pydantic v2.
- **Penyedia AI Cloud:** Google Gemini 1.5 Flash Vision SDK, OpenAI Whisper API (`whisper-1`), OpenAI `gpt-4o-mini`, mesin sintesis suara TTS.
- **Basis Data & Komunikasi:** SQLite lokal berbasis WAL, WebSocket terpadu (FastAPI $\leftrightarrow$ Next.js).

### 5.2 Roadmap Sprint Jam demi Jam (H00 – H24)

```
+----------------------------------------------------------------------------------------------------+
| ROADMAP SPRINT 24 JAM FINAL STAGE ITB                                                              |
+====================================================================================================+
| [H00 - H03] FASE 1: SETUP FONDASI & KONTRAK DATA PYDANTIC                                          |
| - Inisialisasi monorepo Next.js + FastAPI; kunci skema Pydantic `strict: true`.                    |
| - Seeding basis data SQLite dengan 10 obat generik kronis PRB BPJS terpopuler.                     |
| - Uji koneksi API key Gemini 1.5 Flash Vision dan Whisper-1 STT.                                   |
|                                                                                                    |
| [H03 - H08] FASE 2: PIPELINE MULTIMODAL CORE                                                       |
| - Integrasi Gemini 1.5 Flash Vision untuk OCR foto kemasan strip obat.                             |
| - Integrasi audio recorder browser -> transkripsi Whisper STT -> klasifikasi gpt-4o-mini.          |
| - Integrasi sintesis vokal balasan santun melalui mesin TTS bahasa Indonesia.                      |
|                                                                                                    |
| [H08 - H13] FASE 3: FRONTEND DUAL-VIEW & SIMULASI WHATSAPP                                         |
| - Bangun viewport kiri: Web simulator obrolan WhatsApp dengan bubble audio interaktif.             |
| - Bangun viewport kanan: Dasbor PWA Anak (Kartu Vitalitas, Jadwal Obat, Indikator Ketenangan).     |
| - Hubungkan event WebSocket untuk sinkronisasi pembaruan status seketika.                          |
|                                                                                                    |
| [H13 - H17] FASE 4: STATE MACHINE DETERMINISTIK & SAFETY GUARDRAILS                                |
| - Implementasi jadwal waktu obat tertutup di Python (terpisah dari LLM).                           |
| - Penerapan aturan Reject-by-Default jika foto kemasan obat terdeteksi silau/buram.               |
| - Implementasi modul sanitasi data identitas (PII regex).                                          |
|                                                                                                    |
| [H17 - H20] FASE 5: CADANGAN LURING & SEEDING GOLDEN CACHE                                         |
| - Konfigurasi SQLite Golden Cache: simpan 5 skenario obat BPJS terverifikasi panggung.             |
| - Pengujian circuit breaker timeout 2.000 ms untuk mengantisipasi jaringan lambat.                 |
|                                                                                                    |
| [H20 - H22] FASE 6: DRY-RUN PANGGUNG DENGAN OBAT FISIK ASLI                                       |
| - Latihan demonstrasi live 5 menit di hadapan stopwatch menggunakan strip blister obat fisik.      |
| - Perekaman video cadangan resolusi tinggi 1080p 60fps untuk antisipasi kegagalan perangkat.       |
|                                                                                                    |
| [H22 - H24] FASE 7: CODE FREEZE & FINALISASI SLIDE PRESENTASI                                      |
| - Pembekuan kode (Code Freeze), commit final ke repositori evaluasi ITB.                           |
| - Finalisasi slide presentasi 10 halaman; pengecekan output audio speaker laptop.                  |
| - Istirahat fisik tim demi menjaga kesiapan sesi tanya jawab dewan juri.                           |
+----------------------------------------------------------------------------------------------------+
```

### 5.3 Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PEMBAGIAN CAKUPAN PENGEMBANGAN 24 JAM HACKVIDIA 11.0                                       |
+====================================================================================================+
| 1. LIVE DEMO HERO SCOPE (BERFUNGSI PENUH DI PANGGUNG FINAL):                                       |
|    - Pemindaian webcam langsung terhadap strip blister obat BPJS fisik menggunakan Gemini Vision.  |
|    - Perekaman pesan suara bahasa Indonesia live via mic browser dan transkripsi riil Whisper STT. |
|    - Sintesis audio balasan santun berbahasa Indonesia diputar langsung melalui speaker laptop.    |
|    - Pembaruan status kartu vitalitas secara real-time via WebSocket dari chat ke dasbor anak.     |
|    - Eksekusi state machine deterministik Python dan validasi skema Pydantic terstruktur.          |
|                                                                                                    |
| 2. SIMULATED SANDBOX SCOPE (DISIMULASIKAN SECARA KONSEPTUAL):                                      |
|    - Saluran WhatsApp disimulasikan melalui antarmuka web client (WhatsApp Web Simulator) karena   |
|      proses verifikasi akun Meta Business Cloud API membutuhkan waktu administrasi beberapa hari.  |
|    - Verifikasi nomor izin edar BPOM RI (disimulasikan dengan basis data mock lokal).              |
|    - Integrasi Rekam Medis Elektronik (RME) SatuSehat (disimulasikan dengan payload JSON FHIR).    |
|                                                                                                    |
| 3. CACHED & CONTINGENCY SCOPE (CADANGAN KONTINJENSI DARURAT):                                      |
|    - Golden Path SQLite: 5 skenario obat panggung tersimpan lokal untuk proteksi Wi-Fi auditorium. |
|    - Video Screencast 1080p 60fps rekaman demonstrasi penuh siap diputar dalam situasi darurat.    |
|                                                                                                    |
| 4. FUTURE ROADMAP (PENGEMBANGAN PASCA-HACKATHON):                                                  |
|    - Integrasi resmi WhatsApp Business Cloud API berbayar dengan nomor bisnis terverifikasi.       |
|    - Pilot kemitraan dengan apotek pengelola Program Rujuk Balik (PRB) BPJS Kesehatan.             |
|    - Sertifikasi kepatuhan sistem informasi kesehatan terdaftar Kemenkes RI.                       |
+----------------------------------------------------------------------------------------------------+
```

### 5.4 Protokol Pertahanan 4-Lapis Venue ITB
- **Lapis 1 (Hotspot Mandiri):** Modem 4G/5G portabel independen (Dual-SIM Telkomsel & Indosat) dengan pita 5 GHz terpisah dari jaringan publik aula.
- **Lapis 2 (Fast-Fail Circuit Breaker & SQLite Cache):** Jika latensi cloud melonjak melampaui 2.000 ms, sistem otomatis mengalihkan request ke SQLite Golden Cache lokal yang memuat skenario spesimen obat terverifikasi.
- **Lapis 3 (Fallback Data Mock Klien):** Jika jaringan internet putus total, frontend beralih ke dataset lokal peramban tanpa memunculkan pesan error teknis.
- **Lapis 4 (Video Cadangan 1080p):** Video rekaman demonstrasi alur penuh 1080p 60fps siap diputar dari penyimpanan lokal laptop presenter.

### 5.5 Hero Demo Flow Panggung Juri (5 Menit Terukur)
1. **0:00 – 0:45 (45 Detik) — Konteks Masalah:** Pemateri memperlihatkan strip blister obat generik BPJS fisik dan kantong plastik klip bening, menjelaskan kebingungan lansia membedakan obat di pagi hari serta kecemasan anak perantau generasi sandwich.
2. **0:45 – 1:45 (60 Detik) — Live Demo Visi Obat:** Kamera diarahkan ke strip obat fisik Amlodipine 10 mg; dalam tempo < 1 detik sistem menampilkan hasil ekstraksi kemasan dan mengingatkan aturan minum obat terkait sarapan.
3. **1:45 – 3:00 (75 Detik) — Live Demo Suara & Family Hub:** Menampilkan layar terbelah (Simulator WhatsApp Lansia vs Dasbor Anak). Pemateri memutar pesan suara ramah pengingat obat, merekam balasan konfirmasi suara, dan memperlihatkan pembaruan indikator vitalitas anak secara seketika.
4. **3:00 – 4:00 (60 Detik) — Arsitektur & Keamanan Data:** Memaparkan pemisahan tegas antara LLM dan state machine klinis, prinsip Reject-by-Default saat citra silau, dan unit economics yang transparan.
5. **4:00 – 5:00 (60 Detik) — Kelayakan Bisnis & Penutup:** Memaparkan model langganan keluarga B2C dan kemitraan B2B benefit korporat, diakhiri dengan visi human-centered engineering yang menjaga martabat lansia.

### 5.6 Pembagian Peran Tim 3 Orang & Matriks RACI
- **Hacker (Lead AI & Backend Engineer):** FastAPI, Gemini Flash Vision, Whisper API, Pydantic Structured Outputs, state machine jadwal, dan WebSocket. (Beban: ~13,5 jam).
- **Hipster (Lead UI/UX & Frontend Engineer):** Next.js 14, Tailwind CSS, perancangan antarmuka dual-view (Simulator WhatsApp & Dasbor Anak), dan slide presentasi. (Beban: ~12,5 jam).
- **Hustler (Product Lead & Pitch Presenter):** Spesimen fisik obat BPJS, naskah presentasi 5 menit, pemodelan keuangan unit economics, dan penyampaian pitch di hadapan juri. (Beban: ~12,0 jam).

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS RACI IMPLEMENTASI 24 JAM                                                                   |
+=============================================+===========+==========+===========+===================+
| Komponen Pekerjaan                          |  Hustler  |  Hacker  |  Hipster  | Output Terverifikasi|
+=============================================+===========+==========+===========+===================+
| Perumusan Masalah & Naskah Presentasi       |  Account  | Consult  |  Inform   | Naskah Pitch Final|
| Pydantic Schema & Pipeline Multimodal       |  Inform   | Account  |  Consult  | Backend API Test  |
| Frontend Dual-View & WebSockets             |  Consult  | Inform   |  Account  | Next.js App       |
| State Machine Jadwal & Sanitasi Data        |  Inform   | Account  |  Support  | Unit Test Python  |
| Seeding Spesimen Obat & Golden Cache        |  Support  | Account  |  Support  | Database SQLite   |
| Slide Presentasi 10 Halaman                 |  Account  | Support  |  Account  | Pitch Deck Final  |
+---------------------------------------------+-----------+----------+-----------+-------------------+
```

---

## Bab 6: Kelayakan Bisnis, Monetisasi, & Keberlanjutan

### 6.1 Analisis Ukuran Pasar: TAM, SAM, SOM di Indonesia

```
+----------------------------------------------------------------------------------------------------+
| ESTIMASI UKURAN PASAR (MARKET SIZING) MEDISASIH AI [ASUMSI]                                        |
+====================================================================================================+
| 1. TOTAL ADDRESSABLE MARKET (TAM) [ASUMSI]: Rp 2,26 Triliun / Tahun                                |
|    - Metodologi: Berdasarkan 32,5 juta lansia di Indonesia (BPS 2024), di mana estimasi 65%        |
|      mengidap penyakit kronis (~21,1 juta jiwa [ASUMSI] (Estimasi BPS & Kemenkes)). Jika dialokasi  |
|      anggaran kepatuhan/layanan lansia rata-rata Rp 107.000/tahun per keluarga rentan.              |
|                                                                                                    |
| 2. SERVICEABLE ADDRESSABLE MARKET (SAM) [ASUMSI]: Rp 417 Miliar / Tahun                           |
|    - Metodologi: Berfokus pada 1,2 juta keluarga generasi sandwich kelas menengah di 6 kota         |
|      metropolitan utama (Jabodetabek, Bandung, Surabaya, Medan, Semarang, Makassar) yang memiliki |
|      orang tua lansia berpenyakit kronis dan memiliki kemampuan membayar langganan bulanan.        |
|                                                                                                    |
| 3. SERVICEABLE OBTAINABLE MARKET (SOM - TARGET 24 BULAN) [ASUMSI]: Rp 8,7 Miliar / Tahun          |
|    - Metodologi: Target realistis mengakuisisi 25.000 keluarga pengguna berbayar aktif             |
|      (sekitar 2,08% dari SAM perkotaan) dalam 24 bulan pertama komersialisasi.                     |
+----------------------------------------------------------------------------------------------------+
```

### 6.2 Lean Canvas 9 Blok MedisAsih AI

```
+-------------------+-------------------+-------------------+-------------------+-------------------+
| 1. PROBLEM        | 4. SOLUTION       | 3. UNIQUE VALUE   | 9. UNFAIR         | 2. CUSTOMER       |
| - Polifarmasi obat| - Pengingat suara |    PROPOSITION    |    ADVANTAGE      |    SEGMENTS       |
|   BPJS membingung-|   santun WhatsApp | "Sahabat Suara    | - Arsitektur dialek| - Generasi Sand-  |
|   kan lansia.     |   tanpa app baru. |  Santun Lansia,   |   percakapan lokal|   wich usia 23-38 |
| - Literasi digital| - Vision AI untuk |  Ketenangan Batin |   teruji.         |   tahun di kota.  |
|   terbatas (hanya |   inspeksi kemasan|  Anak Perantau"   | - Logika klinis   | - Lansia penderita|
|   bisa voice note)| - State machine   |                   |   deterministik   |   penyakit kronis |
| - Kecemasan harian|   tertutup (bebas | Pendamping obat   |   bebas halusinasi|   di daerah.      |
|   anak perantau.  |   halusinasi dosis| terpadu berbasis  | - Hubungan dekat  | - B2B: Perusahaan |
|                   | - Family Hub real-| WhatsApp yang     |   dengan komunitas|   penyedia benefit|
|                   |   time untuk anak.| ramah lansia.     |   keluarga lansia.|   karyawan.       |
+-------------------+-------------------+-------------------+-------------------+-------------------+
| 8. KEY METRICS                        | 5. CHANNELS                                                   |
| - Rasio Kepatuhan Obat Harian [TARGET]| - Rujukan keluarga dan konten edukasi perawat lansia.         |
| - Retensi Pengguna Bulanan (D-30)     | - Komunitas senam lansia faskes primer & posyandu lansia.     |
| - Tingkat Resolusi Peringatan Jadwal  | - Saluran kemitraan tunjangan kesejahteraan karyawan (HR B2B).|
+---------------------------------------+---------------------------------------------------------------+
| 7. COST STRUCTURE                     | 6. REVENUE STREAMS                                            |
| - Biaya pesan WhatsApp Business API.  | - Langganan B2C Family Peace-of-Mind: Rp 29.000 / bulan.      |
| - Token AI Cloud (Whisper, Gemini).   | - B2B2C Corporate Eldercare Benefit: Rp 18.000 / staff / bln. |
| - Hosting server, database, support.  | - Kemitraan dasbor analitik kepatuhan faskes PRB.             |
+---------------------------------------+---------------------------------------------------------------+
```

### 6.3 Model Monetisasi Tiga Saluran (B2C, B2B2C, B2B/B2G)
1. **B2C Family Peace-of-Mind Subscription (Basis Utama):** Paket langganan Rp 29.000 / bulan per lansia, mencakup pengingat suara WhatsApp rutin, akses dasbor multi-anak (kakak-adik dapat memantau bersama), dan riwayat kepatuhan bulanan.
2. **B2B2C Corporate Eldercare Wellness Benefit:** Kemitraan dengan perusahaan swasta/BUMN sebagai fasilitas tunjangan kesejahteraan karyawan generasi sandwich guna mengurangi tingkat absen mendadak akibat orang tua sakit.
3. **B2B Kemitraan Fasilitas Kesehatan & Apotek PRB:** Penyediaan dasbor pemantauan kepatuhan minum obat bagi fasilitas kesehatan primer untuk membantu evaluasi program pengelolaan penyakit kronis.

### 6.4 Struktur Biaya, Margin Kotor Riil, dan Proyeksi Arus Kas Bertahap

```
+----------------------------------------------------------------------------------------------------+
| PROYEKSI KEUANGAN 3 TAHUN DENGAN PERTUMBUHAN BERTAHAP (RAMP-UP) [ASUMSI]                           |
+========================================+==================+===================+====================+
| Parameter Finansial                    | Tahun 1 (Y1)     | Tahun 2 (Y2)      | Tahun 3 (Y3)       |
+========================================+==================+===================+====================+
| Pengguna Akhir Tahun (B2C + B2B2C)     | 4.000 Pengguna   | 18.000 Pengguna   | 50.000 Pengguna    |
| Rata-rata Pengguna Aktif Tahunan       | 2.100 Pengguna   | 11.500 Pengguna   | 34.000 Pengguna    |
| Pendapatan Bruto Riil (Ramp-Up Curve)  | Rp 730.800.000   | Rp 4.002.000.000  | Rp 11.832.000.000  |
| Beban Pokok Penjualan (COGS Riil ~50%) | (Rp 368.700.000) | (Rp 2.019.000.000)| (Rp 5.969.000.000) |
| Laba Kotor Usaha (Gross Profit)        | Rp 362.100.000   | Rp 1.983.000.000  | Rp 5.863.000.000   |
| Margin Kotor Riil (%)                  | ~49,5%           | ~49,5%            | ~49,5%             |
| Beban Operasional (Gaji, Server, Mktg) | (Rp 310.000.000) | (Rp 1.150.000.000)| (Rp 2.900.000.000) |
+========================================+==================+===================+====================+
| LABA BERSIH SEBELUM PAJAK (EBITDA)     | +Rp 52.100.000   | +Rp 833.000.000   | +Rp 2.963.000.000  |
+----------------------------------------+------------------+-------------------+--------------------+
```
*Catatan Perhitungan:* Pendapatan Tahun 1 dihitung berdasarkan kurva pertumbuhan bertahap (mulai dari 150 pengguna di bulan pertama hingga 4.000 pengguna di akhir tahun), bukan mengalikan jumlah pengguna akhir tahun secara statis dengan 12 bulan.

### 6.5 Roadmap Komersialisasi 18 Bulan
- **Fase 1: Bulan 01 – 04 (Validasi Komunitas & Uji Coba Terbatas):** Uji coba tertutup bersama 100 keluarga lansia kronis di wilayah Jawa Barat; evaluasi kejelasan artikulasi suara sintesis dan akurasi OCR kemasan.
- **Fase 2: Bulan 05 – 10 (Peluncuran Resmi & Integrasi WhatsApp API):** Pengaktifan akun Meta WhatsApp Business Cloud resmi; peluncuran layanan berbayar B2C; integrasi sistem pembayaran otomatis.
- **Fase 3: Bulan 11 – 18 (Skalasi Perkotaan & Kemitraan Korporat):** Menjalin program kemitraan tunjangan karyawan (B2B2C) dengan perusahaan rintisan dan agensi di Jakarta; perluasan ke faskes primer.

---

## Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0

Evaluasi keselarasan proposal disusun secara objektif terhadap enam kriteria penilaian resmi dalam Panduan Hackvidia 11.0 ITB:

### 1. Pemahaman Masalah & Relevansi Tema (Bobot 20%)
- **Kedalaman Masalah:** Menyentuh dinamika keseharian nyata masyarakat Indonesia: beban mental generasi sandwich perkotaan dan risiko polifarmasi pada 32,5 juta penduduk lanjut usia.
- **Kesesuaian Human-Centered Engineering (HCAI):** Menggunakan AI bukan untuk menggantikan interaksi keluarga, melainkan memperkuat komunikasi antar-generasi melalui media yang telah dikuasai pengguna (suara).
- **Validitas Sumber Data:** Mengacu pada data resmi BPS (Profil Penduduk Lanjut Usia 2024), Riskesdas Kemenkes RI (2018), dan survei generasi sandwich KIC.

### 2. Inovasi & Kualitas Solusi (Bobot 20%)
- **Penolakan Friksi Aplikasi Baru:** Mengeliminasi keharusan lansia mengunduh aplikasi tambahan dengan memanfaatkan interaksi suara WhatsApp yang alami.
- **Penyelarasan Kultural (*Tepa Slira*):** Menerapkan gaya komunikasi santun yang menghormati kemandirian lansia tanpa nada bicara menghakimi.

### 3. Rancangan Implementasi AI (Bobot 20%)
- **Integritas Keselamatan Medis:** Pemisahan tegas antara tugas pemahaman bahasa oleh LLM dan perhitungan jadwal/dosis oleh mesin status deterministik berbasis aturan farmasi tertutup.
- **Prinsip Keamanan Sensorik:** Penerapan prinsip Reject-by-Default ketika citra kemasan obat terdeteksi silau atau tidak jelas, mewajibkan konfirmasi visual manusia.
- **Penegakan Tipe Data:** Penggunaan skema Pydantic `strict: true` untuk menjamin kepastian format data keluaran model.

### 4. Kelayakan Bisnis & Keberlanjutan (Bobot 15%)
- **Unit Economics Transparan:** Menghitung secara jujur seluruh komponen biaya operasional, termasuk tarif resmi perpesanan WhatsApp Business API dan gerbang pembayaran, menghasilkan margin kotor usaha riil sekitar ~50%.
- **Proyeksi Keuangan Bertahap:** Pemodelan arus kas tahun pertama mencerminkan kurva pertumbuhan bertahap (*ramp-up curve*) yang akuntabel.

### 5. Potensi Dampak (Bobot 15%)
- **Pencegahan Risiko Fatal:** Membantu lansia mengonsumsi obat tepat waktu dan tepat aturan guna mencegah komplikasi penyakit tidak menular kronis.
- **Pelepasan Beban Mental:** Mengurangi kecemasan kronis jutaan pekerja generasi sandwich di tempat kerja.
- **Penyelarasan SDG:** Mendukung langsung pencapaian target SDG 3.4 (pencegahan penyakit tidak menular), SDG 3.8 (akses obat esensial aman), dan SDG 8.8 (lingkungan kerja sehat).

### 6. Kualitas Penyampaian & Kelengkapan UX (Bobot 10%)
- **Desain Demonstrasi Panggung:** Menampilkan antarmuka dual-view interaktif (Simulator WhatsApp Lansia dan Dasbor Analitik Anak) dengan alur pengujian menggunakan strip blister obat fisik asli.
- **Ketahanan Luring:** Dilengkapi protokol kontinjensi 4-lapis termasuk SQLite Golden Cache lokal dan video screencast cadangan resolusi tinggi.

---

## Bab 8: Dampak Sosial, Etika AI, dan Penyelarasan SDG

### 8.1 Penyelarasan Target Kuantitatif SDG PBB

```
+----------------------------------------------------------------------------------------------------+
| PENYELARASAN TARGET SUSTAINABLE DEVELOPMENT GOALS (SDG) PBB                                        |
+====================================================================================================+
| SDG 3: KEHIDUPAN SEHAT & SEJAHTERA                                                                 |
| - Target 3.4: Mengurangi kematian dini akibat penyakit tidak menular melalui pencegahan dan        |
|   pengobatan serta meningkatkan kesehatan mental dan kesejahteraan.                                |
| - Kontribusi: Membantu menjaga kedisiplinan minum obat hipertensi dan diabetes pada lansia.        |
|                                                                                                    |
| - Target 3.8: Mencapai cakupan kesehatan universal, termasuk perlindungan risiko keuangan, akses   |
|   terhadap pelayanan kesehatan dasar berkualitas, dan obat-obatan esensial yang aman dan terjangkau|
| - Kontribusi: Membantu lansia memahami aturan konsumsi obat generik BPJS secara tepat.             |
|                                                                                                    |
| SDG 8: PEKERJAAN LAYAK & PERTUMBUHAN EKONOMI                                                       |
| - Target 8.8: Melindungi hak ketenagakerjaan dan mempromosikan lingkungan kerja yang aman dan      |
|   terjamin bagi semua pekerja.                                                                     |
| - Kontribusi: Meringankan stres kecemasan keluarga pada jutaan pekerja muda generasi sandwich.     |
+----------------------------------------------------------------------------------------------------+
```

### 8.2 Prinsip Etika AI & Penguatan Martabat Kemanusiaan
1. **Penegasan Batasan Peran (*Scope Limitation*):** MedisAsih AI secara tegas **bukan alat diagnosis medis dan bukan pengganti dokter/apoteker**. Sistem tidak berhak mengubah dosis atau meresepkan terapi baru. Sistem murni berfungsi sebagai pendamping kepatuhan jadwal (*adherence companion*).
2. **Keadilan Akses Bahasa Kultural:** Mendukung percakapan santun bahasa Indonesia dan dialek daerah sehari-hari, memastikan kesetaraan keramahan bagi lansia di berbagai latar belakang budaya.
3. **Penguatan Otonomi Diri:** Masa tua tetap dihormati dengan memberikan antarmuka suara yang ramah, memelihara kemandirian lansia tanpa membuat mereka merasa menjadi beban keluarga.

### 8.3 Pedoman Keselamatan Klinis: Prinsip Reject-by-Default & Human-in-the-Loop
Dalam sistem yang berkaitan dengan keselamatan fisik:
- **Default Menolak, Bukan Menebak:** Jika citra blister obat mengalami pantulan cahaya, kode emboss tidak terbaca jelas, atau keyakinan model < 0.90, sistem DILARANG menyatakan obat aman. Sistem wajib menolak memvalidasi dan mengarahkan lansia untuk memeriksa kemasan fisik atau menunggu bantuan keluarga.
- **Verifikasi Manusia Sejak Awal:** Jadwal obat dan dosis wajib dimasukkan atau dikonfirmasi oleh anggota keluarga/tenaga farmasi saat pendaftaran awal.

### 8.4 Matriks Mitigasi Risiko & Mode Kegagalan Kritis

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS MITIGASI RISIKO, MODE KEGAGALAN KRITIS, & PERILAKU SISTEM                                  |
+======================+=========================+==================================================+
| Potensi Kegagalan    | Tingkat Risiko          | Perilaku Sistem & Tindakan Pencegahan            |
+======================+=========================+==================================================+
| Salah Identifikasi   | KRITIS                  | REJECT-BY-DEFAULT: Sistem DILARANG menebak obat  |
| Kemasan Blister      | (Potensi dosis salah)   | jika citra buram/silau. Sistem menyuarakan:      |
|                      |                         | "Tulisan obat kurang jelas, tolong jangan diminum|
|                      |                         | dulu ya Bu, silakan minta tolong keluarga."      |
+----------------------+-------------------------+--------------------------------------------------+
| Dosis Ganda Akibat   | TINGGI                  | STATE MACHINE LOCK: Jika lansia sudah mengonfir- |
| Lupa Sudah Minum     | (Overdosis obat)        | masi jadwal tertentu, sistem mengunci status dan |
|                      |                         | menyuarakan: "Jadwal obat ini sudah diminum tadi |
|                      |                         | pukul 07:05 WIB nggih Bu."                       |
+----------------------+-------------------------+--------------------------------------------------+
| Laporan Efek Samping | TINGGI                  | ESKALASI LANGSUNG: Sistem mendeteksi kata keluhan|
| Akut (Pusing, Mual)  | (Komplikasi kesehatan)  | (lemas, pusing berputar), menyarankan istirahat, |
|                      |                         | dan mengirim peringatan langsung ke ponsel anak. |
+----------------------+-------------------------+--------------------------------------------------+
| Kegagalan Koneksi    | SEDANG                  | FAST-FAIL CIRCUIT BREAKER: Beralih ke data cache |
| Internet Cloud       | (Pesan tertunda)        | lokal SQLite untuk mencegah antrean macet.       |
+----------------------+-------------------------+--------------------------------------------------+
```

### 8.5 Manifesto Penutup MedisAsih AI
Teknologi kecerdasan artifisial yang paling bernilai bukanlah yang membuat manusia merasa kerdil atau asing di hadapan kecanggihan algoritma. Kemajuan rekayasa sejati diukur dari bagaimana teknologi mampu menjaga napas, martabat, dan ketenangan batin manusia dalam ritme kehidupan kesehariannya.

MedisAsih AI membuktikan bahwa kecerdasan artifisial dapat dirancang dengan kelembutan budi: menjadi sahabat suara yang santun bagi para orang tua kita, dan menjadi penyejuk hati bagi anak-anak yang berjuang di perantauan.

*"Merawat orang tua adalah bakti luhur kehidupan. Bersama MedisAsih AI, setiap langkah kepatuhan dijalani dengan kasih sayang, ketenangan, dan martabat seutuhnya."*

---
*Proposal teknis ini disusun dengan mematuhi prinsip integritas ilmiah, kerendahan hati rekayasa, dan panduan anti-halusinasi AGENT.md untuk Hackvidia 11.0 Institut Teknologi Bandung.*
