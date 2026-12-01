# PROPOSAL & CETAK BIRU REKAYASA SISTEM HACKVIDIA 11.0 ITB
## Subtema: Daily Living (Iterasi 1 — Revisi Terverifikasi & Anti-Halusinasi)
# SakuSobat AI: Low-Friction Multimodal Financial & Mental Budgeting Copilot untuk Generasi Sandwich dan Pekerja Sektor Informal Indonesia

---

## DAFTAR ISI
1. [Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)](#bab-1-ringkasan-eksekutif--visi-human-centered-ai-hcai)
2. [Bab 2: Perumusan Masalah & Konteks Empati Human-Centered](#bab-2-perumusan-masalah--konteks-empati-human-centered)
   - 2.1 [Lanskap Sosio-Ekonomi Sektor Informal & Beban Generasi Sandwich](#21-lanskap-sosio-ekonomi-sektor-informal--beban-generasi-sandwich)
   - 2.2 [Dekonstruksi Kegagalan Desain Aplikasi Finansial Konvensional](#22-dekonstruksi-kegagalan-desain-aplikasi-finansial-konvensional)
   - 2.3 [Spesifikasi Persona Hipotesis Pengguna](#23-spesifikasi-persona-hipotesis-pengguna)
3. [Bab 3: Konsep Solusi & Nilai Keunikan (USP)](#bab-3-konsep-solusi--nilai-keunikan-usp)
   - 3.1 [Definisi Konsep Solusi: Copilot Keuangan Berbasis WhatsApp](#31-definisi-konsep-solusi-copilot-keuangan-berbasis-whatsapp)
   - 3.2 [Keunggulan Komparatif & Paradigma Safe-to-Spend Harian](#32-keunggulan-komparatif--paradigma-safe-to-spend-harian)
   - 3.3 [Matriks Posisi Kompetitif Objektif](#33-matriks-posisi-kompetitif-objektif)
4. [Bab 4: Fitur Utama & Paradigma Interaksi Human-AI](#bab-4-fitur-utama--paradigma-interaksi-human-ai)
   - 4.1 [Rincian Empat Fitur Utama](#41-rincian-empat-fitur-utama)
   - 4.2 [Gerbang Konfirmasi Interaktif 1-Ketuk (Human-in-the-Loop)](#42-gerbang-konfirmasi-interaktif-1-ketuk-human-in-the-loop)
   - 4.3 [Pendekatan Suportif Non-Judgmental](#43-pendekatan-suportif-non-judgmental)
5. [Bab 5: Arsitektur Teknis AI & Penelusuran Aliran Data (Data Flow Trace)](#bab-5-arsitektur-teknis-ai--penelusuran-aliran-data-data-flow-trace)
   - 5.1 [Diagram Pipeline Data End-to-End & Penelusuran Aliran Data](#51-diagram-pipeline-data-end-to-end--penelusuran-aliran-data)
   - 5.2 [Skema Data Pydantic Strict Mode (Deterministik Type-Safe)](#52-skema-data-pydantic-strict-mode-deterministik-type-safe)
   - 5.3 [Profil Anggaran Latensi Jalur Kritis](#53-profil-anggaran-latensi-jalur-kritis)
   - 5.4 [Analisis Biaya Operasional Riil (Rekonsiliasi Biaya WhatsApp & COGS)](#54-analisis-biaya-operasional-riil-rekonsiliasi-biaya-whatsapp--cogs)
   - 5.5 [Opsi Cadangan Luring (Local-First Storage PWA)](#55-opsi-cadangan-luring-local-first-storage-pwa)
6. [Bab 6: Aspek Etika, Privasi Data, & Kepatuhan Regulasi](#bab-6-aspek-etika-privasi-data--kepatuhan-regulasi)
   - 6.1 [Kepatuhan terhadap UU No. 27 Tahun 2022 (UU PDP)](#61-kepatuhan-terhadap-uu-no-27-tahun-2022-uu-pdp)
   - 6.2 [Mitigasi Halusinasi Finansial & Pemisahan Mesin Aritmatika](#62-mitigasi-halusinasi-finansial--pemisahan-mesin-aritmatika)
   - 6.3 [Kebijakan Anti-Predatori & Independensi Finansial](#63-kebijakan-anti-predatori--independensi-finansial)
   - 6.4 [Matriks Mitigasi Risiko & Mode Kegagalan Kritis](#64-matriks-mitigasi-risiko--mode-kegagalan-kritis)
7. [Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0](#bab-7-penyelarasan-solusi-terhadap-kriteria-penilaian-hackvidia-110)
8. [Bab 8: Cetak Biru Eksekusi 24 Jam Final Stage ITB](#bab-8-cetak-biru-eksekusi-24-jam-final-stage-itb)
   - 8.1 [Golden Tech Stack 24 Jam](#81-golden-tech-stack-24-jam)
   - 8.2 [Timeline Eksekusi Jam demi Jam (H00 – H24)](#82-timeline-eksekusi-jam-demi-jam-h00--h24)
   - 8.3 [Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap](#83-matriks-pembagian-cakupan-mvp-live-demo-vs-simulasi-vs-cache-vs-roadmap)
   - 8.4 [Skenario Demonstrasi Panggung 5 Menit Terukur](#84-skenario-demonstrasi-panggung-5-menit-terukur)
   - 8.5 [Model Monetisasi B2C & B2B2C Berkelanjutan](#85-model-monetisasi-b2c--b2b2c-berkelanjutan)

---

## Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)

Di tengah akselerasi ekonomi digital Indonesia, jutaan generasi muda dan pekerja sektor informal menghadapi tekanan finansial ganda yang memicu kecemasan mental (*financial anxiety*). Fenomena **generasi sandwich (*sandwich generation*)** menuntut alokasi nafkah simultan bagi orang tua dan keluarga inti, sementara ekosistem transaksi harian di Indonesia terfragmentasi secara ekstrem antara uang tunai warung (*cash*), QRIS statis UMKM, dompet digital (GoPay, OVO, ShopeePay, DANA), hingga jeratan fasilitas kredit konsumtif instan (*paylater*).

Aplikasi pencatat keuangan konvensional yang beredar di pasaran kerap ditinggalkan pengguna dalam hitungan hari (*logging fatigue*) `[ASUMSI]`: pengguna dipaksa mengetik manual, memilih kategori dropdown yang kaku, dan dihakimi oleh rumus anggaran baku impor (seperti aturan 50/30/20) yang sulit diterapkan pada arus kas fluktuatif pekerja informal.

**SakuSobat AI** hadir sebagai *Low-Friction Multimodal Financial & Mental Budgeting Copilot* yang berakar pada filosofi **Human-Centered Engineering (HCAI)**:
1. **Pencatatan Rendah Friksi (*Low-Friction Ingestion*):** Mencatat pengeluaran semudah mengirim foto nota belanja warung, tangkapan layar (*screenshot*) bukti transfer m-banking/e-wallet, pesan suara santai 5 detik via WhatsApp Bot, atau pesan teks ringkas tanpa keharusan mengunduh aplikasi terpisah.
2. **Safe-to-Spend Daily Engine ("Uang Jajan Aman Hari Ini"):** Mengubah kecemasan saldo akhir bulan menjadi kepastian nominal harian dinamis setelah mengamankan pos kewajiban wajib (sewa tempat tinggal, kiriman orang tua, cicilan, dan dana darurat).
3. **Penyangga Kultural (*Sandwich & Cultural Buffer*):** Mengantisipasi pengeluaran sosial khas masyarakat Indonesia (arisan keluarga, amplop kondangan, patungan kantor) secara adaptif.
4. **Refleksi Empatik Non-Judgmental:** Dialog refleksi keuangan berkala yang bernada suportif guna memperkuat agensi dan ketenangan mental pengguna, tanpa nada menghakimi.

Secara teknis, SakuSobat AI memadukan **Google Gemini 1.5 Flash** untuk *Vision OCR* kemasan/nota, **OpenAI Whisper** untuk transkripsi audio slang Indonesia, serta **OpenAI gpt-4o-mini** dengan skema Pydantic terstruktur untuk ekstraksi entitas secara deterministik. Seluruh operasi aritmatika dieksekusi terpisah oleh modul komputasi lokal, mematuhi prinsip *Human-in-the-Loop* (kartu konfirmasi 1-ketuk), serta memenuhi ketentuan **UU Pelindungan Data Pribadi No. 27/2022 (UU PDP)** melalui redaksi data sensitif di sisi server.

---

## Bab 2: Perumusan Masalah & Konteks Empati Human-Centered

### 2.1 Lanskap Sosio-Ekonomi Sektor Informal & Beban Generasi Sandwich
Lanskap sosio-ekonomi Indonesia memiliki karakteristik unik yang jarang diakomodasi oleh produk manajemen keuangan konvensional:
1. **Dominasi Sektor Informal:**
   Berdasarkan data Badan Pusat Statistik (BPS) per Agustus 2024, sebesar **57,95% tenaga kerja Indonesia (83,8 juta jiwa) bekerja di sektor informal `[TERVERIFIKASI] (BPS, Sakernas Agustus 2024)`** (pekerja lepas, kurir logistik, pengemudi transportasi daring, pedagang UMKM). Pendapatan mereka bersifat harian atau mingguan yang berfluktuasi, sehingga penganggaran bulanan statis sulit diterapkan.
2. **Beban Nafkah Ganda Generasi Sandwich:**
   Survei Katadata Insight Center (KIC) mencatat bahwa **64% generasi muda produktif perkotaan di Indonesia tergolong generasi sandwich `[ASUMSI] (KIC, 2021)`**. Tuntutan budaya berbakti (*filial piety*) membuat pengeluaran keluarga menjadi prioritas mutlak, menimbulkan tekanan psikologis ketika cadangan likuiditas menipis sebelum akhir bulan `[HIPOTESIS]`.
3. **Fenomena Transaksi Mikro ("Bocor Halus"):**
   Pengeluaran bernominal kecil antara Rp 5.000 hingga Rp 25.000 (parkir tunai, jajanan kaki lima, biaya admin perbankan) kerap luput dari pencatatan (*phantom spending*), menimbulkan kebingungan saat saldo rekening berkurang signifikan tanpa jejak evaluasi yang jelas.
4. **Pertumbuhan Kredit Konsumtif Instan:**
   Otoritas Jasa Keuangan (OJK) mencatat pertumbuhan baki debet *Buy Now Pay Later* (BNPL) melonjak di atas 30% YoY `[TERVERIFIKASI] (OJK, Laporan Perkembangan Industri Pembiayaan 2023)`. Akses pembiayaan instan yang mudah tanpa didampingi pembimbingan alokasi harian meningkatkan risiko gali lubang tutup lubang.

### 2.2 Dekonstruksi Kegagalan Desain Aplikasi Finansial Konvensional
- **Cognitive Logging Fatigue:** Aplikasi keuangan konvensional menuntut pengguna menginput nominal, memilih dompet/akun, menentukan kategori, dan menambahkan catatan secara manual berkali-kali sehari. Riset kegunaan menunjukkan pengguna rata-rata berhenti mencatat dalam beberapa hari pertama `[ASUMSI]`.
- **Ketiadaan Akses Open Banking Konsumen Menyeluruh:** Ketiadaan API perbankan terbuka ritel yang terpadu untuk pihak ketiga di Indonesia menyebabkan aplikasi pelacak otomatis sering mengalami kegagalan sinkronisasi, terhalang autentikasi dua faktor, serta buta terhadap transaksi tunai warung.
- **Pendekatan Notifikasi yang Menakut-nakuti:** Notifikasi agresif (*"Anggaran Makan Anda Melebihi Batas!"*) memicu rasa bersalah dan penolakan mental (*app avoidance*) pada pengguna yang terpaksa mengeluarkan uang untuk kebutuhan darurat keluarga.

### 2.3 Spesifikasi Persona Hipotesis Pengguna

```
+----------------------------------------------------------------------------------------------------+
| PERSONA HIPOTESIS: RIAN (25 TAHUN) — JUNIOR DESIGNER & GENERASI SANDWICH                           |
+----------------------------------------------------------------------------------------------------+
| Profil Demografi : Pria, 25 tahun, tinggal di indekos Setiabudi (Jakarta Selatan); asal Solo.      |
| Pekerjaan        : Karyawan kontrak di agensi periklanan + desainer lepas di malam hari.           |
| Pendapatan       : Gaji pokok Rp 6.000.000/bln + proyek lepas Rp 1.500.000/bln [ASUMSI] (Rp 7.500.000).|
| Pengeluaran Tetap: Sewa kos (Rp 1.500.000), cicilan (Rp 1.200.000), utilitas (Rp 750.000). Total:    |
|                    Rp 3.450.000. Tabungan Darurat: Rp 2.000.000. Total Deduksi: Rp 5.450.000.       |
| Sisa untuk Hidup : Safe-to-Spend Bulanan Rp 2.050.000 (Safe-to-Spend Harian 30 hari: Rp 68.333/hari).|
| Pengeluaran Rutin: Makan harian di warung/kantin, kopi susu, parkir tunai, iuran sosial kantor.     |
|                                                                                                    |
| Narasi Titik Frustrasi [HIPOTESIS]:                                                                |
| "Setiap tanggal 20 saldo m-banking saya sudah menipis, padahal saya merasa tidak belanja barang    |
| mewah. Pernah mencoba mencatat di spreadsheet dan aplikasi ponsel, tapi hanya bertahan 3 hari      |
| karena malas mengetik setiap kali beli es teh di pinggir jalan. Saya hanya butuh panduan sederhana |
| setiap pagi: berapa ratus ribu rupiah yang aman saya belanjakan hari ini tanpa membuat tekor."     |
+----------------------------------------------------------------------------------------------------+
```

---

## Bab 3: Konsep Solusi & Nilai Keunikan (USP)

### 3.1 Definisi Konsep Solusi: Copilot Keuangan Berbasis WhatsApp
**SakuSobat AI** adalah pendamping finansial cerdas yang beroperasi di saluran komunikasi harian yang familiar: **WhatsApp Bot** dan **Aplikasi Web Ringan (PWA)**. Sistem tidak bertindak sebagai auditor yang kaku, melainkan pendamping yang mempermudah proses pencatatan dan membimbing keputusan belanja harian secara kontekstual.

```
+----------------------------------------------------------------------------------------------------+
|                                    ARSITEKTUR NILAI SAKUSOBAT AI                                   |
+====================================================================================================+
|                                                                                                    |
|  [MASUKAN MULTIMODAL RENDAH FRIKSI]                                                                |
|   - Foto Nota Warung Makan Kertas (Gemini 1.5 Flash Vision OCR)                                    |
|   - Tangkapan Layar Bukti Transfer QRIS / m-Banking (Gemini Vision)                                |
|   - Pesan Suara WhatsApp 5 Detik Bahasa Gaul (Whisper Speech-to-Text)                              |
|   - Teks WhatsApp Ringkas: "pecel ayam 25rb qris"                                                  |
|                                 │                                                                  |
|                                 ▼                                                                  |
|  [CORE REASONING ENGINE: gpt-4o-mini + Pydantic Structured Outputs]                                |
|   - Normalisasi Slang Indonesia (ceban, gopay, kondangan, arisan)                                  |
|   - Kategorisasi Pengeluaran Otomatis                                                              |
|   - Redaksi PII Server (Nomor Rekening, NIK)                                                       |
|                                 │                                                                  |
|                                 ▼                                                                  |
|  [GERBANG KONTROL MANUSIA (KARTU KONFIRMASI 1-KETUK DI WHATSAPP)]                                  |
|   "Tercatat: Warteg Barokah Rp 22.000 (Makan) via QRIS. Betul begini, Rian? [Ya] [Koreksi]"        |
|                                 │                                                                  |
|                                 ▼                                                                  |
|  [DETERMINISTIC FINANCIAL ENGINE (PYTHON CALCULATOR - NON-LLM)]                                    |
|   - Safe-to-Spend Daily Engine ("Uang Jajan Aman Hari Ini: Rp 68.333")                             |
|   - Sandwich Obligation Vault (Alokasi sewa kos & kiriman ortu terkunci aman)                      |
|   - Penyangga Kultural Bergulir (*Rolling Cultural Buffer*)                                        |
|                                 │                                                                  |
|                                 ▼                                                                  |
|  [REFLEKSI SUPORTIF MINGGUAN (SUNDAY CHILL-CHECK)]                                                 |
|   - Refleksi berkala bernada hangat dan empatik tanpa penghakiman moral                            |
+----------------------------------------------------------------------------------------------------+
```

### 3.2 Keunggulan Komparatif & Paradigma Safe-to-Spend Harian
1. **Tanpa Hambatan Instalasi Aplikasi Terpisah:** Pengguna berinteraksi langsung melalui ruang obrolan WhatsApp yang telah digunakan sehari-hari.
2. **Toleransi Terhadap Karakteristik Transaksi Indonesia:** Mendukung pemrosesan teks slang (*gocap, ceban, patungan*), struk minimarket, dan foto bukti transfer m-banking.
3. **Paradigma Safe-to-Spend vs Penganggaran Kaku:** Alih-alih menampilkan puluhan kategori yang membingungkan, sistem mengedepankan **1 metrik operasional harian**: Kuota nominal yang aman dihabiskan hari ini. Jika kemarin hemat, sisa kuota didistribusikan ke hari berikutnya secara bertahap.
4. **Penyelarasan Kultural:** Mengakomodasi pos pengeluaran sosial khas Indonesia (*amplop kondangan, besuk kerabat sakit, iuran arisan RT, uang bensin mudik*).

### 3.3 Matriks Posisi Kompetitif Objektif

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PERBANDINGAN METODE PENCATATAN KEUANGAN PERSONAL                                           |
+====================+======================+======================+=================================+
| Parameter          | Spreadsheet / Excel  | Aplikasi Finansial   | SakuSobat AI                    |
|                    |                      | Konvensional         | (Multimodal WhatsApp Bot)       |
+====================+======================+======================+=================================+
| Saluran Akses      | Laptop / Desktop     | Aplikasi Terpisah    | WhatsApp Bot + Web PWA          |
| Beban Input        | Sangat Tinggi        | Tinggi (Dropdown)    | Rendah (Foto, Suara, Chat)      |
| Dukungan Tunai     | Manual               | Manual               | Foto Nota & Pesan Suara         |
| Panduan Harian     | Tidak Ada            | Alokasi Bulanan Kaku | Dinamis Harian (Safe-to-Spend)  |
| Konteks Kultural   | Tidak Ada            | Terbatas (Standar)   | Adaptif Slang & Buffer Keluarga|
| Nada Komunikasi    | Netral/Tabel         | Formal/Menghakimi    | Hangat & Non-Judgmental         |
+--------------------+----------------------+----------------------+---------------------------------+
```

---

## Bab 4: Fitur Utama & Paradigma Interaksi Human-AI

### 4.1 Rincian Empat Fitur Utama

#### Fitur 1: Ingestion Multimodal Rendah Friksi (WhatsApp & PWA)
- **Pesan Suara (Voice Note):** Pengguna merekam suara santai 5 detik: *"Barusan bayar pecel lele 22 ribu pake QRIS terus parkir 2 ribu koin."*
- **Foto Nota & Bukti Transfer:** Mengunggah foto struk belanjaan atau tangkapan layar bukti transfer m-banking/e-wallet.
- **Teks Singkat:** Mengirimkan pesan teks kilat seperti *"kopi kenangan 24rb gopay"* atau *"bensin pertalite 30rb"*.

#### Fitur 2: Safe-to-Spend Daily Engine ("Uang Jajan Aman Hari Ini")
- Pada awal siklus gajian, pengguna mendaftarkan target pos wajib dan tabungan:
  - Total Pendapatan ($I$): Rp 7.500.000
  - Pengeluaran Tetap Terkunci ($O_{fixed}$): Rp 3.450.000 (Sewa kos: Rp 1.500.000, Cicilan: Rp 1.200.000, Utilitas: Rp 750.000)
  - Alokasi Tabungan Darurat & Proteksi ($S$): Rp 2.000.000
  - Total Deduksi ($O_{fixed} + S$): Rp 3.450.000 + Rp 2.000.000 = Rp 5.450.000
- Sisa untuk Hidup (Safe-to-Spend Bulanan / Dana Fleksibel $D_{flex}$):
  $$D_{flex} = I - (O_{fixed} + S) = \text{Rp } 7.500.000 - \text{Rp } 5.450.000 = \text{Rp } 2.050.000$$
- Safe-to-Spend Harian Awal ($J_{daily}$) untuk periode 30 hari:
  $$J_{daily} = \frac{D_{flex}}{30} = \frac{\text{Rp } 2.050.000}{30} \approx \text{Rp } 68.333 \text{ / hari [SIMULASI]}$$
- Jika pada hari tertentu pengguna hanya membelanjakan Rp 35.000, surplus dialirkan ke cadangan penyangga bergulir (*Rolling Buffer*).

#### Fitur 3: Sandwich Buffer & Perencana Pengeluaran Kultural
Modul pengingat ramah untuk pos kewajiban keluarga & tagihan tetap: *"Hai Rian, tanggal 15 adalah jadwal pembayaran pos tetap sewa kos dan cicilan. Dana sebesar Rp 3.450.000 sudah aman terkunci di pos kewajiban tetap dan tidak mengganggu kuota jajan harianmu ya."*

#### Fitur 4: Refleksi Empatik Mingguan (Sunday Chill-Check)
Setiap Minggu malam pukul 19.30 WIB, sistem mengirimkan rangkuman santai: *"Halo Rian! Minggu ini pengeluaran jajanmu terkendali dengan surplus Rp 45.000. Kerja bagus! Sisa surplus ini mau dialihkan ke tabungan darurat atau dijadikan tambahan jajan kopi besok Senin?"*

### 4.2 Gerbang Konfirmasi Interaktif 1-Ketuk (Human-in-the-Loop)
Sistem **TIDAK PERNAH mencatat transaksi secara diam-diam (*no silent execution*)**. Setiap hasil ekstraksi multimodal menghasilkan kartu konfirmasi interaktif di WhatsApp:

```
[KARTU KONFIRMASI TRANSAKSI]
Toko/Vendor : Warteg Barokah
Nominal     : Rp 22.000
Kategori    : Makan & Minum
Metode      : QRIS
---------------------------------
[ ✅ Konfirmasi ]  [ ✏️ Koreksi ]
```
Pengguna dapat mengonfirmasi dalam 1 ketukan atau membalas teks koreksi sederhana jika terdapat kekeliruan nominal.

### 4.3 Pendekatan Suportif Non-Judgmental
Jika pengeluaran harian melampaui target, sistem menghindari warna merah menyala atau nada menyalahkan. Sistem merespons dengan pendekatan solutif: *"Hari ini ada makan bareng teman ya? Nggak masalah! Untuk menyeimbangkannya, kita sesuaikan kuota jajan 3 hari ke depan turun sedikit Rp 10.000 per hari agar akhir bulan tetap aman. Setuju?"*

---

## Bab 5: Arsitektur Teknis AI & Penelusuran Aliran Data (Data Flow Trace)

### 5.1 Diagram Pipeline Data End-to-End & Penelusuran Aliran Data

Sesuai ketentuan **UU PDP No. 27 Tahun 2022**, berikut adalah penelusuran aliran data (*Data Flow Trace*) yang transparan dan akuntabel:

```
+----------------------------------------------------------------------------------------------------+
|                         ARSITEKTUR & DATA FLOW TRACE SAKUSOBAT AI                                  |
+====================================================================================================+
|                                                                                                    |
|  [PENGGUNA: WHATSAPP BOT / PWA CLIENT]                                                             |
|         │                                                                                          |
|         ▼ (Kirim Foto Nota / Rekaman Suara / Teks Transaksi)                                       |
|  [GATEWAY INGESTION: Meta WhatsApp Cloud API / Webhook FastAPI]                                    |
|         │                                                                                          |
|         +---> Identifikasi Jenis Masukan                                                           |
|         │                                                                                          |
|         ├───> [Cabang Audio]: Berkas audio dikirim ke OpenAI Whisper API (`whisper-1`)             |
|         │      *REKAMAN SUARA MASUK KE SERVER CLOUD OPENAI (Transmisi Lintas Negara)               |
|         │      - Menghasilkan transkrip teks percakapan.                                           |
|         │                                                                                          |
|         └───> [Cabang Citra]: Foto nota/struk dikirim ke Google Gemini 1.5 Flash Vision            |
|                *FOTO NOTA/STRUK MASUK KE SERVER CLOUD GOOGLE                                       |
|                - Menghasilkan ekstraksi teks mentah dari gambar.                                   |
|                                                                                                    |
|         │ (Teks Transkrip / Hasil OCR Masuk ke Backend)                                            |
|         ▼                                                                                          |
|  [SERVER-SIDE PII SANITIZATION & REDACTION (Python Regex)]                                         |
|   - Menyaring dan meredaksi nomor rekening bank (10-16 digit) menjadi format berkedok (5220******).|
|   - Menghapus saldo total rekening dan nomor identitas pribadi.                                    |
|   *CATATAN ARSITEKTURAL: Pemfilteran ini berjalan di backend peladen pada teks hasil OCR/STT.     |
|                                                                                                    |
|         │ (Teks Tersanitasi)                                                                       |
|         ▼                                                                                          |
|  [EXTRACTOR & NORMALIZER: OpenAI gpt-4o-mini + Pydantic Schema]                                    |
|   - Mengklasifikasikan kategori transaksi, nama vendor, dan nominal angka bulat.                  |
|   - Menghasilkan payload data terstruktur type-safe.                                               |
|                                                                                                    |
|         │                                                                                          |
|         ▼                                                                                          |
|  [DETERMINISTIC FINANCIAL ENGINE (Python 3.11 Runtime Tertutup - NON-LLM)]                         |
|   - Menghitung sisa saldo dan kuota Safe-to-Spend secara matematis murni.                          |
|   - LLM DILARANG MENGHITUNG SALDO ATAU MENGURANGI ANGGARAN SECARA MANDIRI.                         |
|   - Gerbang Pemeriksaan Nilai Ekstrem (Outlier Gate) jika nominal >5x rata-rata harian.           |
|                                                                                                    |
|         │                                                                                          |
|         ▼                                                                                          |
|  [BASIS DATA & DISPATCH PESAN]                                                                     |
|   - Penyimpanan riwayat transaksi terenkripsi di PostgreSQL / SQLite lokal.                        |
|   - Mengirim kartu konfirmasi interaktif kembali ke ruang chat WhatsApp pengguna (< 1,5 dtk total).|
+----------------------------------------------------------------------------------------------------+
```

### 5.2 Skema Data Pydantic Strict Mode (Deterministik Type-Safe)

```python
from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum

class TransactionType(str, Enum):
    EXPENSE = "pengeluaran"
    INCOME = "pemasukan"
    TRANSFER = "transfer_internal"

class TransactionCategory(str, Enum):
    FOOD_DRINK = "makan_minum"
    TRANSPORT = "transportasi"
    GROCERIES = "kebutuhan_harian"
    SANDWICH_FAMILY = "nafkah_keluarga_ortu"
    CULTURAL_SOCIAL = "sosial_arisan_kondangan"
    BILLS_OBLIGATIONS = "tagihan_cicilan_kos"
    HEALTH = "kesehatan"
    ENTERTAINMENT = "hiburan_jajan"
    OTHER = "lainnya"

class SingleExpenseItem(BaseModel):
    """Item transaksi individual dalam sebuah pesan suara, nota fisik, atau teks percakapan."""
    merchant_name: str = Field(description="Nama toko, warung, atau penerima transfer.")
    amount: int = Field(description="Nominal transaksi dalam Rupiah (bilangan bulat tanpa desimal).")
    category: TransactionCategory
    payment_method: str = Field(description="Metode bayar: QRIS, Tunai, Bank BCA, GoPay, dsb.")
    notes: Optional[str] = Field(None, description="Catatan tambahan rincian menu atau tujuan pengeluaran.")

class FinancialTransactionBatch(BaseModel):
    """Skema ekstraksi batch transaksi finansial hasil penalaran model AI (menangani transaksi tunggal maupun majemuk)."""
    is_valid_transaction: bool = Field(description="True jika masukan memuat data transaksi keuangan valid.")
    transaction_type: TransactionType
    items: List[SingleExpenseItem] = Field(default_factory=list, description="Daftar transaksi yang terdeteksi dari masukan pengguna.")
    total_amount: int = Field(description="Total akumulasi nominal transaksi dalam Rupiah.")
    confidence_score: float = Field(ge=0.0, le=1.0, description="Skor keyakinan ekstraksi model AI.")
    requires_human_clarification: bool = Field(description="True jika nominal atau kategori memiliki ambiguitas.")
    clarification_question: Optional[str] = Field(None, description="Pertanyaan klarifikasi jika diperlukan.")

# Alias backward-compatibility untuk endpoint transaksi tunggal maupun kontainer batch
FinancialTransactionOutput = FinancialTransactionBatch
```

### 5.3 Profil Anggaran Latensi Jalur Kritis [TARGET]

```
+----------------------------------------------------------------------------------------------------+
| ANGGARAN LATENSI END-TO-END TRANSAKSI SAKUSOBAT AI [TARGET]                                        |
+=============================================+===================+==================================+
| Tahapan Jalur Kritis                        | Latensi Target    | Catatan Optimasi Rekayasa        |
+=============================================+===================+==================================+
| 1. Penerimaan Webhook Pesan Masuk           | 45 ms             | FastAPI Non-blocking Async I/O   |
| 2. OCR Nota / Bukti Bayar (Gemini Flash)    | 520 ms            | Kompresi citra WebP < 150 KB     |
|    (atau Whisper STT jika masukan audio)    | (1.050 ms)        | (Audio 5 detik bahasa gaul)      |
| 3. Redaksi PII Teks di Backend              | 15 ms             | Python Regex Precompiled Engine  |
| 4. Structured Entity Extraction (gpt-4o)    | 320 ms            | Max token 120, skema terstruktur |
| 5. Deterministic Calculation (Python Core)  | 5 ms              | State Machine & Aritmatika Murni |
| 6. Dispatch Pesan Balasan WhatsApp          | 180 ms            | Template Kartu Interaktif Meta   |
+=============================================+===================+==================================+
| TOTAL WAKTU RESPON (CITRA / TEKS) [TARGET]  | ~1.085 ms         | Nyaman di bawah ambang 1,5 detik |
| TOTAL WAKTU RESPON (AUDIO SUARA) [TARGET]   | ~1.615 ms         | Disertai indikator status mengetik|
+---------------------------------------------+-------------------+----------------------------------+
```

### 5.4 Analisis Biaya Operasional Riil (Rekonsiliasi Biaya WhatsApp & COGS)
Proposal awal yang mengklaim total biaya teknis ~Rp 380 per pengguna/bulan dengan margin kotor >85% direvisi secara menyeluruh dengan memasukkan tarif resmi percakapan WhatsApp Business API dan biaya gerbang pembayaran:

```
+----------------------------------------------------------------------------------------------------+
| REKONSILIASI STRUKTUR BIAYA POKOK PENJUALAN (COGS) BULANAN PER PENGGUNA AKTIF [ASUMSI]             |
+====================================================================================================+
| 1. Biaya Pesan WhatsApp Business Cloud API (Kategori Utility di Indonesia):                        |
|    - Pengguna aktif mencatat rata-rata 45 transaksi per bulan yang tersebar di ~20 hari aktif.     |
|    - Membuka sekitar 20 jendela percakapan 24 jam @ ~Rp 350 per jendela utility.                   |
|    - Biaya Percakapan WhatsApp: 20 jendela x Rp 350 = Rp 7.000,00 / bulan.                         |
|                                                                                                    |
| 2. Biaya Token Inferensi AI Cloud:                                                                 |
|    - 45 transaksi x ~Rp 2,88 (Gemini Flash OCR + gpt-4o-mini extraction): Rp 129,60 / bulan.       |
|                                                                                                    |
| 3. Biaya Gerbang Pembayaran (Payment Gateway Recurring Subscription):                              |
|    - Biaya transaksi penagihan langganan otomatis Midtrans / Xendit: ~Rp 2.500,00 per bulan.        |
|                                                                                                    |
| 4. Infrastruktur Cloud & Basis Data:                                                               |
|    - Server FastAPI, PostgreSQL terenkripsi, & Redis Cache: ~Rp 500,00 per pengguna aktif.         |
+====================================================================================================+
| TOTAL COGS RIIL BULANAN PER PENGGUNA AKTIF:                                                        |
| Rp 7.000 (WhatsApp) + Rp 129,60 (AI) + Rp 2.500 (Payment) + Rp 500 (Server) = Rp 10.129,60        |
+----------------------------------------------------------------------------------------------------+

PERHITUNGAN MARGIN KOTOR USAHA SEBENARNYA:
Harga Langganan SakuSobat Pro Bulanan : Rp 19.000,00
Beban Pokok Penjualan Riil (COGS)     : Rp 10.129,60
Laba Kotor Bulanan                    : Rp 19.000,00 - Rp 10.129,60 = Rp 8.870,40
Gross Margin Sebenarnya               : (Rp 8.870,40 / Rp 19.000,00) x 100% ≈ 46,69% [ASUMSI]
```
*Interpretasi:* Margin kotor riil sekitar **~47%** adalah proyeksi yang akuntabel dan sehat bagi layanan berbasis WhatsApp Business berbayar.

### 5.5 Opsi Cadangan Luring (Local-First Storage PWA)
- Bagi pengguna yang berada di area dengan konektivitas minim (seperti basement parkir atau pasar tradisional), aplikasi web progresif (PWA) SakuSobat AI menyediakan antarmuka lokal berbasis IndexedDB.
- Pengguna dapat mengetik transaksi atau mengambil foto secara offline; antrean sinkronisasi akan diteruskan secara otomatis ke server saat perangkat kembali mendeteksi sinyal internet aktif.

---

## Bab 6: Aspek Etika, Privasi Data, & Kepatuhan Regulasi

### 6.1 Kepatuhan terhadap UU No. 27 Tahun 2022 (UU PDP)
Data transaksi keuangan merupakan data pribadi yang sensitif:
1. **Persetujuan Sadar Pengguna (Pasal 20 UU PDP):** Pada interaksi awal, pengguna diberikan klausul persetujuan transparan mengenai jenis data yang diproses (foto nota, teks nominal) dan transmisi terenkripsi ke layanan API cloud.
2. **Redaksi Otomatis Data Rekening:** Nomor rekening perbankan pada tangkapan layar bukti transfer disamarkan secara otomatis di sisi server sebelum teks disimpan permanen.
3. **Hak Penghapusan Data (Pasal 8 UU PDP):** Pengguna memiliki kendali penuh untuk menghapus seluruh riwayat transaksi mereka kapan saja cukup dengan mengetik pesan *"HAPUS SEMUA DATA SAYA"*.

### 6.2 Mitigasi Halusinasi Finansial & Pemisahan Mesin Aritmatika
- **Larangan Aritmatika pada LLM:** Model bahasa generatif dilarang menjumlahkan atau mengurangi saldo rekening. Perhitungan sisa dana harian dieksekusi secara deterministik oleh modul komputasi Python.
- **Gerbang Pemeriksaan Nilai Ekstrem (*Outlier Sanity Gate*):** Jika hasil OCR mendeteksi angka yang menyimpang drastis dari pola harian pengguna (>5x deviasi rata-rata), sistem secara otomatis menandai `requires_human_clarification: true` dan meminta konfirmasi sebelum mengubah kuota Safe-to-Spend.

### 6.3 Kebijakan Anti-Predatori & Independensi Finansial
SakuSobat AI berpegang teguh pada prinsip etika untuk **tidak terafiliasi dengan entitas pinjaman online ilegal, aplikasi kredit konsumtif berbunga tinggi, atau platform perjudian digital**. Model bisnis berfokus murni pada nilai manfaat langsung bagi pengguna.

### 6.4 Matriks Mitigasi Risiko & Mode Kegagalan Kritis

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS MITIGASI RISIKO, MODE KEGAGALAN, & PERILAKU SISTEM                                         |
+======================+=========================+==================================================+
| Potensi Kegagalan    | Tingkat Risiko          | Perilaku Sistem & Tindakan Pencegahan            |
+======================+=========================+==================================================+
| OCR Nota Karbon      | SEDANG                  | KARTU KONFIRMASI WAJIB: Sistem DILARANG mencatat |
| Buram / Terlipat     | (Salah catat nominal)   | transaksi tanpa persetujuan. Menampilkan kartu   |
|                      |                         | konfirmasi 1-ketuk dengan opsi koreksi manual.   |
+----------------------+-------------------------+--------------------------------------------------+
| Salah Baca Digit     | TINGGI                  | OUTLIER SANITY GATE: Jika nominal terdeteksi     |
| Ekstrem (Nomor Resi) | (Distorsi kuota harian) | >5x rata-rata harian, sistem meminta konfirmasi  |
|                      |                         | ulang sebelum memperbarui data Safe-to-Spend.    |
+----------------------+-------------------------+--------------------------------------------------+
| Kegagalan API        | SEDANG                  | ANTRIAN ASINKRON: Webhook menyimpan payload di   |
| WhatsApp Cloud       | (Pesan respon tertunda) | antrean Redis untuk dicoba kembali otomatis.     |
+----------------------+-------------------------+--------------------------------------------------+
```

---

## Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0

Evaluasi keselarasan proposal disusun secara objektif terhadap enam kriteria penilaian resmi dalam Panduan Hackvidia 11.0 ITB:

### 1. Pemahaman Masalah & Relevansi Tema (Bobot 20%)
- **Kedalaman Empati:** Mengangkat dinamika nyata pekerja sektor informal (57,95% tenaga kerja Indonesia / 83,8 juta jiwa) dan generasi sandwich yang menghadapi kecemasan finansial harian di tengah maraknya transaksi nontunai mikro.
- **Kesesuaian HCAI:** Menggunakan kecerdasan artifisial untuk mengurangi beban kognitif pencatatan dan membangun ketenangan batin, bukan menciptakan sistem pengawasan yang menakutkan.

### 2. Inovasi & Kualitas Solusi (Bobot 20%)
- **Penolakan Pendekatan Kaku:** Menolak metode pencatatan konvensional yang terbukti memicu kelelahan (*logging fatigue*), beralih ke saluran interaksi WhatsApp multimodal yang bersahabat.
- **Paradigma Safe-to-Spend Dinamis:** Menggantikan grafik anggaran bulanan yang kaku dengan 1 metrik praktis harian yang adaptif terhadap fluktuasi arus kas.

### 3. Rancangan Implementasi AI (Bobot 20%)
- **Pemisahan Logika Deterministik:** Menyerahkan tugas penalaran bahasa slang kepada LLM, sementara seluruh perhitungan saldo dikunci oleh mesin aritmatika Python untuk mencegah halusinasi hitungan uang.
- **Kesiapan Eksekusi:** Menggunakan endpoint model komersial nyata (Gemini 1.5 Flash Vision, Whisper STT, gpt-4o-mini) dengan skema Pydantic type-safe.

### 4. Kelayakan Bisnis & Keberlanjutan (Bobot 15%)
- **Unit Economics Sehat:** Perhitungan biaya operasional yang realistis (memperhitungkan tarif pesan resmi WhatsApp Business API dan gerbang pembayaran) menghasilkan margin kotor usaha riil sekitar ~47%.
- **Dua Pilar Monetisasi:** Model langganan B2C SakuSobat Pro yang terjangkau dan penawaran kemitraan B2B2C untuk program kesejahteraan karyawan (*financial wellness*).

### 5. Potensi Dampak (Bobot 15%)
- **Pengurangan Stres Finansial:** Membantu generasi muda mengelola arus kas harian secara tenang, mencegah jebakan utang konsumtif, dan memelihara komitmen nafkah keluarga.
- **Keselarasan Agenda PBB:** Mendukung target SDG 8.10 (penguatan kapasitas institusi keuangan domestik dan inklusi finansial) serta SDG 3.4 (kesejahteraan mental).

### 6. Kualitas Penyampaian & Kelengkapan UX (Bobot 10%)
- **Desain Demonstrasi Panggung:** Memperagakan alur pemotretan nota fisik warung dan pengiriman pesan suara slang di panggung live, memperlihatkan pembaruan kartu konfirmasi dan kuota Safe-to-Spend dalam waktu < 1,5 detik.
- **Dukungan Protokol Kontinjensi:** Dilengkapi cadangan data mock SQLite lokal dan video screencast cadangan resolusi tinggi.

---

## Bab 8: Cetak Biru Eksekusi 24 Jam Final Stage ITB

### 8.1 Golden Tech Stack 24 Jam
- **Frontend Klien:** Next.js 14 (App Router) + Tailwind CSS + Shadcn UI + Lucide Icons (Tampilan mobile-first yang disimulasikan sebagai WhatsApp Web & Dasbor PWA).
- **Backend API Gateway:** FastAPI (Python 3.11), Uvicorn ASGI Server, Pydantic v2.
- **Penyedia AI Cloud:** Google Gemini 1.5 Flash Vision API, OpenAI Whisper API (`whisper-1`), OpenAI `gpt-4o-mini`.
- **Basis Data & Cache:** SQLite lokal berbasis WAL (Write-Ahead Logging) terstruktur.
- **Cadangan Luring Lokal:** Service Worker Web Cache untuk dasbor PWA offline.

### 8.2 Timeline Eksekusi Jam demi Jam (H00 – H24)

```
+----------------------------------------------------------------------------------------------------+
| TIMELINE SPRINT 24 JAM FINAL STAGE ITB                                                             |
+====================================================================================================+
| [H00 - H03] FASE 1: SETUP REPOSITORI & SKEMA PYDANTIC                                              |
| - Inisialisasi monorepo Next.js + FastAPI; kunci skema Pydantic `FinancialTransactionOutput`.       |
| - Verifikasi API key Gemini 1.5 Flash Vision dan Whisper STT.                                      |
| - Setup basis data SQLite lokal untuk pencatatan transaksi dan kuota harian.                       |
|                                                                                                    |
| [H03 - H08] FASE 2: PIPELINE MULTIMODAL CORE                                                       |
| - Integrasi Gemini Flash Vision untuk ekstraksi foto nota kertas warung nyata.                     |
| - Integrasi perekam audio browser -> transkripsi Whisper STT -> ekstraksi gpt-4o-mini.              |
| - Pengujian unit test pemfilteran PII pada teks hasil ekstraksi.                                   |
|                                                                                                    |
| [H08 - H13] FASE 3: FRONTEND SIMULASI WHATSAPP & DASBOR SAFE-TO-SPEND                              |
| - Bangun antarmuka simulasi obrolan WhatsApp dengan bubble kartu interaktif [Konfirmasi/Koreksi].   |
| - Bangun dasbor PWA pengukur kuota Safe-to-Spend harian dan alokasi pos wajib orang tua.           |
| - Sambungkan webhook lokal FastAPI dengan antarmuka web Next.js.                                   |
|                                                                                                    |
| [H13 - H17] FASE 4: DETERMINISTIC ENGINE & OUTLIER SANITY GATE                                     |
| - Implementasi kalkulator aritmatika Safe-to-Spend dan sandwich buffer di Python.                  |
| - Implementasi logika penanganan nilai ekstrem (Outlier Gate) jika nominal >5x rata-rata.          |
| - Integrasi pengingat refleksi mingguan terstruktur.                                               |
|                                                                                                    |
| [H17 - H20] FASE 5: SEEDING GOLDEN CACHE & REHEARSAL PANGGUNG                                      |
| - Seeding 5 spesimen nota warung nyata ke basis data cache SQLite untuk mitigasi Wi-Fi.            |
| - Uji coba simulasi jaringan putus untuk memastikan dasbor PWA tetap berjalan luring.              |
| - Rekam video cadangan demonstrasi alur hero 1080p 60fps untuk antisipasi darurat.                 |
|                                                                                                    |
| [H20 - H24] FASE 6: CODE FREEZE & FINALISASI SLIDE PRESENTASI                                      |
| - Pembekuan kode (Code Freeze), commit repositori final evaluasi ITB.                              |
| - Finalisasi slide presentasi 10 halaman; uji coba alur pitch 5 menit bersama stopwatch.          |
| - Istirahat fisik tim demi menjaga kesiapan sesi tanya jawab dewan juri.                           |
+----------------------------------------------------------------------------------------------------+
```

### 8.3 Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PEMBAGIAN CAKUPAN PENGEMBANGAN 24 JAM HACKVIDIA 11.0                                       |
+====================================================================================================+
| 1. LIVE DEMO HERO SCOPE (BERFUNGSI PENUH DI PANGGUNG FINAL):                                       |
|    - Pemotretan nota warung fisik nyata live via webcam laptop menggunakan Gemini Flash OCR.       |
|    - Perekaman pesan suara bahasa slang live via mic laptop dan transkripsi riil Whisper STT.      |
|    - Penampilan kartu konfirmasi interaktif 1-ketuk secara real-time pada simulator obrolan.       |
|    - Pembaruan kuota nominal Safe-to-Spend harian secara deterministik pada dasbor PWA.            |
|    - Verifikasi penyaringan data nomor rekening sensitif di sisi server.                           |
|                                                                                                    |
| 2. SIMULATED SANDBOX SCOPE (DISIMULASIKAN SECARA KONSEPTUAL):                                      |
|    - Saluran WhatsApp disimulasikan melalui antarmuka web client (WhatsApp Web Simulator) karena   |
|      proses verifikasi akun Meta Business Cloud API membutuhkan waktu administrasi beberapa hari.  |
|    - Sinkronisasi mutasi rekening bank otomatis (disimulasikan dengan mock payload JSON perbankan).|
|                                                                                                    |
| 3. CACHED & CONTINGENCY SCOPE (CADANGAN KONTINJENSI DARURAT):                                      |
|    - SQLite Golden Cache: 5 spesimen nota warung terverifikasi tersimpan lokal di laptop.         |
|    - Video Screencast 1080p 60fps demonstrasi lengkap siap tayang via shortcut `Ctrl+Shift+V`.     |
|                                                                                                    |
| 4. FUTURE ROADMAP (PENGEMBANGAN PASCA-HACKATHON):                                                  |
|    - Pendaftaran nomor resmi WhatsApp Business Cloud API berbayar dengan centang hijau bisnis.     |
|    - Pilot program penawaran benefit kesejahteraan finansial karyawan ke agensi startup Jakarta.   |
|    - Pendaftaran izin Penyelenggara Inovasi Keuangan Digital (IKD) di Otoritas Jasa Keuangan.       |
+----------------------------------------------------------------------------------------------------+
```

### 8.4 Skenario Demonstrasi Panggung 5 Menit Terukur
1. **0:00 – 0:45 (45 Detik) — Konteks Masalah:** Pemateri menceritakan kegelisahan Rian (generasi sandwich) yang cemas melihat saldo m-banking menipis di pertengahan bulan, frustrasi mencatat di Excel, dan bingung cara berbakti pada orang tua tanpa membuat diri sendiri kekurangan.
2. **0:45 – 2:30 (105 Detik) — Live Product Demonstration:**
   - Pemateri memperlihatkan selembar nota fisik kantin/warung nyata di depan webcam laptop.
   - Dalam tempo ~1,1 detik, simulator obrolan menampilkan kartu konfirmasi interaktif: *"Warteg Barokah Rp 22.000 (Makan) via QRIS"*.
   - Pemateri mengirimkan pesan suara santai: *"Tadi juga bayar kopi 15 ribu di selasar"*.
   - Dasbor PWA memperlihatkan angka Safe-to-Spend hari ini terupdate secara presisi, sementara pos kewajiban orang tua tetap terkunci aman.
3. **2:30 – 3:45 (75 Detik) — Arsitektur & Unit Economics:** Menjelaskan pemisahan mesin aritmatika dari LLM untuk mencegah halusinasi hitungan uang, transparansi biaya pesan WhatsApp, dan unit economics yang berkelanjutan.
4. **3:45 – 5:00 (75 Detik) — Model Bisnis & Penutup:** Memaparkan skema langganan B2C dan benefit korporat B2B2C, ditutup dengan visi human-centered engineering yang menjaga ketenangan mental generasi muda.

### 8.5 Model Monetisasi B2C & B2B2C Berkelanjutan
1. **Freemium & B2C Subscription:** Kuota pencatatan dasar gratis hingga 30 transaksi per bulan. Paket **SakuSobat Pro** seharga **Rp 19.000 / bulan** untuk pencatatan tanpa batas, custom pos kewajiban sandwich vault, dan laporan analitik bulanan.
2. **B2B2C Corporate Financial Wellness Benefit:** Kemitraan dengan perusahaan rintisan dan agensi untuk menyediakan fasilitas tunjangan kesehatan mental finansial bagi karyawan muda perkotaan.

---
*Proposal teknis ini disusun dengan mematuhi prinsip kejujuran ilmiah, kerendahan hati rekayasa, dan panduan anti-halusinasi AGENT.md untuk Hackvidia 11.0 Institut Teknologi Bandung.*
