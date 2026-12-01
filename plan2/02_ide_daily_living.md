# EKSPLORASI SUBTEMA DAILY LIVING: 5 IDE SOLUSI BARU HACKVIDIA 11.0 ITB
## Pendekatan Human-Centered Artificial Intelligence (HCAI) yang Membumi di Indonesia

**Identifikasi Dokumen:** `plan2/02_ide_daily_living.md`  
**Subtema Resmi:** Daily Living  
**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"* (Hackvidia 11.0 — Arkavidia STEI ITB)  
**Standar Kepatuhan:** `AGENT.md` (Anti-Halusinasi, Label Epistemik Wajib, Data Flow Trace Jujur, Unit Economics Terbuka)  
**Tanggal Verifikasi Model, Harga, & Kurs:** 1 Desember 2026 (`2026-12-01`), acuan kurs konservatif **1 USD = Rp 18.400** `[TERVERIFIKASI: Kurs Referensi/Tengah Bank Indonesia ~Rp 18.392 per 2026-12-01 (Kurs Jual Rp 18.483,96; Kurs Beli Rp 18.300,04) via ortax.org, dibulatkan konservatif]`

---

## BAGIAN A: ANALISIS SUBTEMA DAILY LIVING DALAM KONTEKS HCAI HACKVIDIA 11.0

### A.1 Makna *Daily Living* dalam Lensa HCAI (Shneiderman & Norman)
Dalam kompetisi Hackvidia 11.0 ITB bertema *"Human-Centered Engineering in the AI Era"*, subtema **Daily Living** sering disalahpahami sebagai pembuatan aplikasi gaya hidup generik (*to-do list*, pengingat minum air, atau *chatbot* resep instan). Padahal, dalam kerangka *Human-Centered AI* (HCAI), teknologi untuk kehidupan sehari-hari harus berada pada kuadran **Otomasi Mesin Tinggi + Kontrol Manusia Tinggi (*High Automation + High Human Control*)**: mesin mengambil alih beban kognitif berulang (*cognitive toil*), pembacaan dokumen/meteran yang melelahkan, dan deteksi dini anomali, sementara keputusan finansial, hukum rumah tangga, keselamatan pangan, dan perawatan aset tetap berada di bawah kendali sadar pengguna.

Di Indonesia, *daily living* memiliki friksi struktural yang khas: dominasi ekonomi informal dan pekerja gig, tingginya ketergantungan pada infrastruktur prabayar (token listrik), pasar pangan basah tradisional tanpa label kedaluwarsa standar, kontrak sewa tempat tinggal informal berbasis WhatsApp atau kesepakatan lisan, serta pengelolaan kewajiban administrasi aset rumah tangga lintas generasi yang masih bergantung pada kertas fisik.

### A.2 Pemetaan Celah (*Whitespace*) terhadap 12 Ide Eksisting di `plans/`
Agar portofolio `plan2` tidak tumpang tindih dengan 12 ide yang telah disusun di direktori `plans/`, analisis ini memastikan pemisahan ruang masalah secara tegas:

1. **Posisi terhadap 2 Ide Eksisting di Subtema Daily Living:**
   - **SakuSobat AI** berfokus pada *pencatatan arus kas harian sektor informal & warung serta penyangga anggaran generasi sandwich ("Safe-to-Spend")*.
   - **MedisAsih AI** berfokus pada *kepatuhan konsumsi polifarmasi obat lansia melalui WhatsApp suara dan pemindaian kemasan blister*.
   - **Celah Daily Living yang Belum Tersentuh:**
     1. **Manajemen utilitas rumah tangga prabayar (listrik token PLN)** dan deteksi anomali beban alat rumah tangga sebelum mati lampu mendadak.
     2. **Perlindungan penyewa hunian harian (kos & kontrakan)** terhadap klausul kontrak sewa sepihak dan sengketa pemotongan uang jaminan (*deposit*).
     3. **Pencegahan pemborosan bahan pangan rumah tangga (*household food waste*)** berbasis inventaris kulkas/bahan pasar lokal dengan pagar keselamatan pangan.
     4. **Perawatan preventif kendaraan produksi harian & verifikasi kewajaran nota bengkel** bagi pengemudi ojol, kurir, dan pekerja lapangan.
     5. **Pengelolaan masa berlaku dokumen aset, pajak rutin, garansi, dan kewajiban administrasi keluarga** (STNK, PBB, garansi elektronik, SIM, iuran keluarga) di luar belanja harian dan obat-obatan.

2. **Batas Pemisahan dengan 10 Ide Eksisting di Subtema Lain:**
   - Tidak menyentuh psikososial/CBT (*SobatTenang AI*) maupun manajemen glikemik diabetes (*PanduGula AI*).
   - Tidak menyentuh komunikasi BISINDO (*TuliSapa AI*), transaksi tunanetra/QRIS (*NetraFin AI*), maupun navigator dialek anti-calo loket birokrasi pemerintah bagi warga minim aksara (*SuaraWarga AI*).
   - Tidak menyentuh pembelajaran sokratik siswa (*Naluri AI*) maupun evaluasi praktik vokasi SMK (*TerampilVokasi AI*).
   - Tidak menyentuh antropometri Posyandu (*KaderAsih AI*), peringatan dini banjir RT/RW (*WargaSiaga AI*), maupun rantai pasok komoditas pasar lokal (*PasarLokal AI*).

### A.3 Referensi Harga & Teknologi Terverifikasi (Per `2026-12-01`)
Seluruh estimasi arsitektur dan *unit economics* pada Bagian B menggunakan data harga yang dicek per **2026-12-01** dengan asumsi kurs **1 USD = Rp 18.400**:
- **Google Gemini 2.5 Flash-Lite (`ai.google.dev`):** Input teks/gambar/video **$0,10 / 1 juta token**; input audio **$0,30 / 1 juta token**; output **$0,40 / 1 juta token** `[TERVERIFIKASI: Google AI Studio / ai.google.dev pricing, dicek 2026-12-01]`.
- **Google Gemini 2.5 Flash (`ai.google.dev` / OpenRouter):** Input **$0,30 / 1 juta token**; output **$2,50 / 1 juta token** `[TERVERIFIKASI: OpenRouter / dokumen harga Gemini, dicek 2026-12-01; catatan siklus hidup: perlu memantau jalur transisi model Flash terbaru Google bila diimplementasikan pasca-kompetisi]`.
- **OpenAI `gpt-4o-mini-transcribe`:** **$0,003 / menit audio** (pengganti generasi lebih hemat dari `whisper-1` yang bertarif $0,006/menit dan dijadwalkan depresiasi) `[TERVERIFIKASI: sumber harga OpenAI audio transcription, dicek 2026-12-01; perlu verifikasi ulang di halaman resmi OpenAI sebelum rilis produksi]`.
- **WhatsApp Business Platform Indonesia (`+62`):** Tarif pesan template **Utility** sebesar **$0,0250 / pesan terkirim**, ditambah PPN Indonesia 11% menjadi **$0,02775 / pesan** (~**Rp 510,60 / pesan** pada kurs Rp 18.400/USD). Balasan *service* dalam jendela 24 jam memiliki kuota gratis **1.000 pesan layanan/nomor/bulan** (kebijakan efektif per 1 Oktober 2026) `[TERVERIFIKASI: dokumentasi tarif Meta & penyedia BSP Indonesia, dicek 2026-12-01]`.
- **Supabase PostgreSQL:** Free Tier **$0/bulan** (500 MB DB, 1 GB *file storage*, jeda otomatis setelah 7 hari tidak aktif — khusus prototipe); Pro Tier **$25/bulan** (~**Rp 460.000/bulan**) mencakup 8 GB DB, 100 GB *storage*, 100.000 MAU `[TERVERIFIKASI: Supabase pricing, dicek 2026-12-01]`.

---

## BAGIAN B: 5 IDE SOLUSI BARU SUBTEMA DAILY LIVING

---

## IDE 1: DayaJaga AI
### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**DayaJaga AI** — *"Baca Meteran Token PLN Lewat Foto, Prediksi Habis Daya, dan Deteksi Boros Alat Rumah Sebelum Mati Lampu Tengah Malam."*

**Ringkasan:** DayaJaga AI adalah asisten pengelolaan listrik prabayar (*token* PLN) berbasis PWA (*Progressive Web App*) bagi rumah tangga, penghuni kos, dan pengelola kontrakan di Indonesia yang tidak memiliki perangkat keras *smart meter* mahal. Cukup dengan memotret layar LCD meteran prabayar PLN (sisa kWh) dan struk pembelian token, pengguna memperoleh pembacaan otomatis yang diteruskan ke mesin perhitungan deterministik untuk memprediksi sisa hari sebelum listrik padam, mendeteksi lonjakan laju konsumsi abnormal (seperti pompa air bocor terus-menerus atau karet pintu kulkas aus), serta mensimulasikan skenario penghematan dari label watt peralatan rumah tangga tanpa melakukan pemutusan arus otomatis yang berisiko.

---

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Pada tahun 2025, total pelanggan PLN mencapai **96,2 juta pelanggan**, dengan segmen rumah tangga mendominasi sebesar **87,40 juta pelanggan** (naik dari 84,66 juta pada 2024) `[TERVERIFIKASI: Publikasi data pelanggan PLN 2025 via segmennews.com/validnews.id; proporsi spesifik prabayar vs pascabayar tidak dirinci terpisah dalam ringkasan tersebut]`. Sebagian besar sambungan rumah tangga baru serta unit kos modern menggunakan meteran prabayar (token) untuk pengendalian pemakaian dan menghindari tunggakan `[ASUMSI: berdasar arah migrasi program sambungan baru PLN]`.
- **Friksi Harian Nyata:** Meteran token PLN hanya berbunyi *beep* saat sisa kWh sudah sangat kritis (umumnya di ambang batas kWh rendah di kotak meteran luar rumah). Bagi pekerja harian, penghuni kos, atau pemilik usaha rumahan (kulkas penyimpanan bahan makanan/ASI), suara alarm di luar pagar sering tidak terdengar saat tidur atau saat sedang berada di luar rumah. Akibatnya terjadi mati lampu mendadak di malam hari, makanan kulkas rusak, atau penghuni kos bertengkar soal siapa yang paling boros memakai AC/pemanas air.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa rumah tangga prabayar sering mengalami listrik padam mendadak atau tagihan token membengkak di luar dugaan?* Karena mereka tidak mengetahui laju konsumsi kWh harian riil dan kapan sisa kWh saat ini akan habis.
  2. *Mengapa mereka tidak mengetahui laju konsumsi harian riil?* Karena kotak meteran token berada di dinding luar tanpa riwayat grafik, dan aplikasi transaksi hanya mencatat riwayat pembelian rupiah token, bukan sisa kWh aktual di meteran.
  3. *Mengapa pengguna tidak memakai smart energy monitor / smart plug IoT?* Karena perangkat IoT terpasang pada MCB atau stopkontak memerlukan biaya perangkat keras ratusan ribu hingga jutaan rupiah per jalur dan keahlian teknisi listrik `[ASUMSI]`.
  4. *Mengapa keluhan "token cepat habis" sulit dilacak ke alat tertentu?* Karena pengguna awam tidak memahami konversi daya (Watt × jam pakai ÷ 1.000 = kWh) maupun gejala kebocoran daya alat rusak (seperti pompa air *jet pump* yang menyala berulang karena klep bocor).
  5. *Akar Masalah Sistemik:* Kesenjangan observabilitas energi antara layar meteran prabayar konvensional yang pasif dengan kebutuhan keputusan harian rumah tangga yang berpenghasilan pas-pasan `[HIPOTESIS]`.

---

### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Ibu Ratna (38 tahun, Depok, Jawa Barat) `[HIPOTESIS]`:** Ibu rumah tangga dan penjual *frozen food* skala rumahan dari kulkas tambahan di rumah dengan daya 1.300 VA prabayar. Ia khawatir listrik padam saat tidur membuat stok jualannya mencair, sekaligus bingung mengapa pengeluaran token bulan ini melonjak Rp 150.000 dari biasanya.
- **Persona Hipotesis 2 — Dimas (23 tahun, Bandung, Jawa Barat) `[HIPOTESIS]`:** Karyawan muda yang berbagi satu meteran token 2.200 VA bersama 3 penghuni kontrakan lain, sering memicu perdebatan patungan token karena pemakaian AC dan *water heater* tidak merata.

| Aspek Perbandingan | Alternatif Non-AI: Mencatat Manual di Buku / Excel & Alarm Meteran | Alternatif Eksisting: Aplikasi Pembelian Token (PLN Mobile / E-Wallet) & Smart Plug | **DayaJaga AI** |
|---|---|---|---|
| **Biaya Perangkat Tambahan** | Rp 0 | Rp 0 (aplikasi) atau Rp 150.000–Rp 500.000+ per unit (*smart plug* / meteran Wi-Fi) `[ASUMSI]` | Rp 0 perangkat tambahan (cukup kamera ponsel) |
| **Mengetahui Sisa kWh Riil di Meteran** | Harus lihat langsung dan hitung manual | Aplikasi beli token **tidak membaca** sisa kWh aktual di meteran prabayar; *smart plug* hanya membaca 1 stopkontak | Foto layar meteran -> hitung sisa hari otomatis |
| **Deteksi Anomali Lonjakan Harian** | Sulit tanpa hitung selisih tanggal & jam | Tidak ada pada pembelian token biasa | Membandingkan laju kWh/hari antar-foto secara deterministik |
| **Kelebihan Alternatif vs DayaJaga** | Sangat andal bila disiplin mencatat | *Smart plug* mampu memantau *real-time* per detik tanpa perlu memotret manual | DayaJaga AI masih bergantung pada kebiasaan user memfoto meteran minimal 2–3 hari sekali |

---

### 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Rendah Friksi:**
  1. **Foto Layar Meteran (`2 detik`):** Pengguna memotret layar LCD meteran prabayar (angka kWh tersisa) saat lewat teras rumah atau saat hendak berangkat kerja.
  2. **Foto Struk Token & Label Alat (Opsional):** Saat isi token atau curiga alat boros, pengguna memotret struk pembelian (untuk menghitung tarif efektif setelah pajak PPJ/admin) dan stiker spesifikasi watt di belakang kulkas/pompa air/AC.
  3. **Kartu Konfirmasi Human-in-the-Loop:** Sistem menampilkan angka hasil baca OCR (misal `42,8 kWh`) secara besar dan meminta **konfirmasi 1-ketuk** atau koreksi cepat jika pantulan kaca meteran membuat satu digit keliru.
  4. **Dashboard Sisa Hari & Audit Anomali:** Sistem menampilkan estimasi rentang sisa hari (misal `4–5 hari lagi pada laju rata-rata 9,1 kWh/hari`), menandai bila laju naik signifikan dibanding minggu sebelumnya, dan menyediakan **Simulator "Matikan/Servis Alat"** berbasis hitungan watt deterministik.
- **Prinsip HCAI:**
  - *High Automation + High Human Control:* AI hanya membantu ekstraksi optik angka meteran dan ringkasan bahasa sederhana; pengguna tetap mengonfirmasi angka pembacaan dan memutuskan alat mana yang dimatikan atau diperiksa teknisinya.
  - *Anti-Black-Box & Reject-by-Default:* Jika foto meteran buram, terhalang refleksi kaca kotak meteran, atau tidak menampilkan kode angka yang terbaca jelas, sistem **menolak menebak** dan meminta pengguna memotret ulang atau memasukkan 4 digit angka secara manual. Sistem **tidak pernah** menjanjikan deteksi korsleting listrik yang membahayakan jiwa dari foto (hanya anomali laju konsumsi kWh).

---

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik (Vision AI):** `Google Gemini 2.5 Flash-Lite` mengekstrak `kwh_remaining` (float), `meter_brand_hint`, `receipt_kwh_added`, dan `appliance_watt_label` ke dalam skema **Pydantic v2 Strict**.
  - **Deterministik (Murni Non-LLM Python Engine):**
    - Menghitung `burn_rate_kwh_per_day = (prev_kwh + token_added_kwh - curr_kwh) / elapsed_days`.
    - Menghitung proyeksi rentang hari habis berdasarkan kuartil pemakaian (`min_days` hingga `max_days`), bukan satu angka kepastian palsu.
    - Menjalankan *z-score / threshold check* sederhana untuk menandai lonjakan pemakaian >30% di luar pola akhir pekan.
- **Data Flow Trace (UU PDP No. 27/2022):**
  1. **Input di Perangkat:** Foto meteran/struk diambil lewat PWA. Di sisi klien (*browser Canvas*), pengguna disediakan *bounding-box crop* otomatis/manual agar **ID Pelanggan / Nomor Meter 11–12 digit tidak ikut terkirim** bila pengguna memilih privasi ketat; sistem juga menyarankan tidak memfoto nomor meter utuh.
  2. **Transmisi Pertama:** Gambar terpotong dikirim melalui HTTPS ke backend FastAPI, lalu diteruskan ke API **Google Gemini 2.5 Flash-Lite** (pemrosesan lintas negara ke server Google Cloud di luar Indonesia — wajib dicantumkan dalam persetujuan eksplisit pengguna sesuai **UU PDP No. 27/2022**).
  3. **Penyimpanan:** Hanya hasil angka kWh, riwayat tanggal, dan profil watt alat yang disimpan di PostgreSQL (Supabase). Foto mentah dihapus dari memori sementara backend setelah konfirmasi pengguna (*ephemeral processing*), bukan disimpan permanen, kecuali pengguna mengaktifkan arsip bukti struk (*opt-in*). *(Sistem tidak mengklaim penghapusan total log karena log waktu baca dan angka kWh historis disimpan).*
- **Profil Latensi Jalur Kritis `[TARGET]`:** Kompresi & unggah gambar ~300 KB di jaringan seluler (350–700 ms) + Inferensi Gemini 2.5 Flash-Lite JSON (700–1.200 ms) + Perhitungan deterministik & render kartu UI (50–100 ms; tanpa tahap STT/TTS karena interaksi berbasis foto & kartu visual) = **~1.100 – 2.000 ms (p50 ~1.450 ms; p95 ~1.950 ms)** `[TARGET, BELUM DIUJI di aula ITB]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Silau / embun pada kaca kotak meteran PLN* menyebabkan angka `8` terbaca `3` atau `0` `[BELUM DIUJI akurasinya pada berbagai merek meteran Itron/Hexing/Sanxing]` -> Mitigasi: tombol koreksi angka manual wajib di kartu konfirmasi dan pemeriksaan kewajaran deterministik (jika `curr_kwh > prev_kwh` tanpa input isi token, sistem otomatis curiga salah baca atau baru isi token).
  - *Bukan pengukur real-time:* Tidak mendeteksi kebocoran arus listrik atau bahaya kebakaran instalasi secara *real-time*; hanya memantau tren antar-foto.

---

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Mobile Camera & Crop Box + Konfirmasi 1-Ketuk** | **Live** | Dibangun dengan Next.js/React PWA, berjalan langsung di ponsel/laptop demo. |
| **Ekstraksi Angka kWh Meteran & Label Watt Alat** | **Live** | Memanggil API `Gemini 2.5 Flash-Lite` dengan skema JSON ketat menggunakan 2–3 foto meteran uji nyata. |
| **Mesin Hitung Laju kWh, Sisa Hari & Deteksi Anomali** | **Live** | Sepenuhnya kode Python/TypeScript deterministik di backend/klien. |
| **Riwayat 30 Hari & Notifikasi Push/Telegram** | **Simulasi / Pre-seeded** | Data histori 30 hari di-*seed* lokal untuk memvisualisasikan grafik lonjakan pompa air bocor; notifikasi Web Push/Telegram disimulasikan di layar. |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Jika Wi-Fi aula putus, PWA menyimpan input manual 4 digit angka meteran di `IndexedDB` dan tetap menghitung proyeksi hari & simulator alat secara lokal (tanpa perlu internet). |

- **Daya Pikat Demo Panggung:** Juri diajak memotret langsung cetakan/layar foto meteran token PLN dan stiker kulkas, melihat sistem memfilter angka kWh vs nomor meter, langsung menghitung mundur sisa hari, lalu memicu simulasi *"Pompa air klep bocor (+4,5 kWh/hari)"* yang memberi rekomendasi pengecekan konkret.

---

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium B2C:* Gratis untuk 1 meteran dan 6 kali scan/bulan. Paket **DayaJaga Rumah/Kos (Rp 15.000/bulan)** untuk pemantauan tanpa batas, multi-penghuni kos (pembagian patungan transparan), dan pengingat proaktif.
  - *B2B2C Pemilik Kos / Pengelola Kontrakan:* Paket **Rp 75.000/bulan** untuk 10–25 pintu kos dengan rekap pemakaian kWh per kamar.
- **Unit Economics Jujur (Segmen Berbayar Rp 15.000/bulan, 20 sesi foto/bulan, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:* Per sesi ~1.800 token input gambar+prompt ($0,10/1M) + 400 token output ($0,40/1M) = **$0,00034 ≈ Rp 6,26/sesi**. Untuk 20 sesi/bulan = **Rp 125,20/pengguna/bulan** `[ASUMSI: tarif Gemini 2.5 Flash-Lite per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(15.000 - 125,20) / 15.000` = **99,2%** *(hanya menghitung token AI, bukan margin usaha)*.
  - *Biaya Non-AI (Kanal, Hosting, Payment, Ops & Kepatuhan):* Menggunakan PWA + Web Push/Telegram Bot sehingga **biaya template WhatsApp = Rp 0**; alokasi hosting DB & compute (Supabase Pro Rp 460.000/bln dibagi basis pengguna + server) **Rp 2.500** + biaya *payment gateway* QRIS/e-wallet (~2%) **Rp 300** + dukungan pengguna, cadangan ops & kepatuhan privasi UU PDP No. 27/2022 **Rp 1.200** = **Rp 4.000/pengguna/bulan** `[ASUMSI skala 500+ pengguna berbayar]`.
  - *Total COGS Sebelum CAC:* `Rp 125,20 + Rp 4.000` = **Rp 4.125,20/bulan**.
  - *Margin Kotor Riil Sebelum CAC:* `(15.000 - 4.125,20) / 15.000` = **72,5%** `[ASUMSI]`. *(Catatan jujur: margin bersih aktual masih harus dikurangi biaya akuisisi pelanggan/CAC, risiko churn bulanan jika user merasa sudah paham pola listriknya, audit keamanan berkala saat skala membesar, serta subsidi pengguna gratis).*
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 7 (Energi Bersih dan Terjangkau)** melalui efisiensi konsumsi listrik rumah tangga tanpa investasi perangkat keras mahal, dan **SDG 12 (Konsumsi dan Produksi yang Bertanggung Jawab)**.

---

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengangkat friksi listrik prabayar yang dialami puluhan juta rumah tangga PLN secara nyata, alih-alih membuat "smart home" yang menuntut penggantian meteran. *Yang harus dibuktikan ke juri:* Validasi cepat ke minimal 10 pengguna listrik token dan penghuni kos sebelum babak final tentang seberapa sering mereka lupa isi token atau bingung melacak boros listrik.
- **Inovasi & Kualitas Solusi (20%):** Menghilangkan ketergantungan perangkat IoT fisik dengan menggabungkan kamera ponsel + model termodinamika watt deterministik. *Yang harus dibuktikan:* Mengapa pendekatan foto berkala cukup akurat untuk mendeteksi lonjakan alat tanpa sensor *real-time*.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas antara OCR VLM dan perhitungan aritmatika kWh/hari + perlindungan nomor ID meteran. *Yang harus dibuktikan:* Akurasi pembacaan angka LCD 7-segmen pada kondisi pencahayaan redup/silau melalui uji *benchmark* 30–50 foto meteran nyata.
- **Kelayakan Bisnis (15%):** Menghindari jebakan biaya kanal WhatsApp pada segmen sensitif harga dengan memilih PWA + Web Push/Telegram dan menawarkan paket pemilik kos B2B2C. *Yang harus dibuktikan:* Kesediaan pemilik kos atau rumah tangga membayar Rp 15.000/bulan.
- **Potensi Dampak (15%):** Dampak langsung mencegah pemborosan biaya listrik keluarga berpenghasilan menengah-bawah dan kerusakan stok pangan/jualan akibat mati lampu mendadak. *Yang harus dibuktikan:* Estimasi penghematan realistis berdasar uji coba lapangan, bukan angka klaim.
- **Penyampaian & UX (10%):** Antarmuka ringkas berfokus pada satu tombol kamera dan visualisasi "Sisa Hari Aman" yang mudah dipahami. *Yang harus dibuktikan:* Kemudahan pakai bagi ibu rumah tangga/penghuni kos dalam waktu < 30 detik.

---

## IDE 2: SewaTilik AI
### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**SewaTilik AI** — *"Bedah Klausul Kontrak Kos & Kontrakan Sebelum Tanda Tangan, Kunci Bukti Kondisi Kamar Saat Masuk agar Uang Deposit Aman."*

**Ringkasan:** SewaTilik AI adalah pendamping penelaahan perjanjian sewa tempat tinggal (*kos* dan kontrakan) serta pencatat bukti kondisi serah-terima hunian berbasis web/PWA bagi mahasiswa perantau dan pekerja urban di Indonesia. Pengguna cukup mengunggah foto atau PDF draf surat perjanjian sewa (atau tangkapan layar aturan sewa di WhatsApp) untuk mendapatkan pemetaan klausul berisiko tinggi—seperti syarat hangus uang jaminan (*deposit*), denda sepihak, dan pembebanan biaya perbaikan struktural—yang dicocokkan dengan aturan hukum sewa-menyewa standar KUHPerdata, disertai draf pertanyaan negosiasi sopan dan brankas foto kondisi awal kamar berpenanda waktu (*Check-in Condition Log*) sebelum serah-terima kunci.

---

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Berdasarkan Survei Sosial Ekonomi Nasional (Susenas) BPS, rumah tangga Indonesia yang menempati bangunan berstatus **kontrak atau sewa** tercatat sebesar **5,06% pada tahun 2024** (5,05% pada 2023), dengan konsentrasi tertinggi di wilayah perkotaan seperti **DKI Jakarta yang mencapai sekitar 21%–21,3%** rumah tangga pengontrak/penyewa `[TERVERIFIKASI: BPS Susenas 2023 & 2024 via katadata.co.id/goodstats.id]`. Angka tersebut belum termasuk jutaan mahasiswa perantau dan pekerja lajang penghuni kamar indekos individual yang secara statistik kerap tercatat dalam blok sensus berbeda `[ASUMSI]`.
- **Friksi Harian Nyata:** Di kota pendidikan dan industri (Bandung, Yogyakarta, Jakarta, Surabaya), draf perjanjian sewa kos atau kontrakan sering dikirim mendadak dalam bentuk foto kertas kusut, PDF hasil pindai miring, atau sekadar daftar aturan panjang di WhatsApp saat penyewa terburu-buru butuh tempat tinggal. Banyak penyewa baru sadar belakangan adanya pasal berat sebelah: uang deposit Rp 1–3 juta dipotong habis karena cat mengelupas/keran bocor yang sebenarnya sudah ada sejak hari pertama masuk, biaya listrik/IPL tidak transparan, atau aturan pengusiran mendadak tanpa pengembalian sisa sewa.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa banyak penyewa kos/kontrakan kehilangan uang deposit atau terjebak denda sepihak?* Karena mereka menyetujui aturan sewa yang tidak seimbang dan tidak punya bukti kondisi kamar saat pertama masuk.
  2. *Mengapa mereka tetap menandatangani kontrak yang merugikan?* Karena mereka terdesak kebutuhan tempat tinggal, membaca kontrak hukum bertele-tele terasa melelahkan, dan takut dianggap "rewel" oleh pemilik kos.
  3. *Mengapa penyewa tidak berkonsultasi dengan pengacara atau membaca KUHPerdata?* Karena biaya konsultasi hukum jauh lebih mahal daripada nilai sewa bulanan kos/kontrakan, dan pasal hukum perdata sulit diterjemahkan ke bahasa praktis sehari-hari.
  4. *Mengapa sengketa kerusakan kamar saat check-out sering dimenangkan sepihak oleh pengelola?* Karena serah-terima kamar di Indonesia umumnya tidak disertai berita acara foto kondisi awal yang disepakati bersama secara tertulis.
  5. *Akar Masalah Sistemik:* Ketimpangan informasi (*information asymmetry*) dan ketiadaan dokumentasi serah-terima standar dalam pasar sewa hunian informal/semi-formal Indonesia `[HIPOTESIS]`.

---

### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Nadia (19 tahun, Mahasiswa Rantau asal Lampung di Bandung) `[HIPOTESIS]`:** Baru pertama kali mengontrak rumah petak bersama 2 teman kuliah dengan nilai sewa tahunan Rp 24 juta dan deposit Rp 2 juta. Ibu kos menyodorkan surat kontrak 4 halaman dan meminta ditandatangani hari itu juga.
- **Persona Hipotesis 2 — Fajar (27 tahun, Pekerja Rantau di Jakarta Selatan) `[HIPOTESIS]`:** Sering berpindah kos karyawan tiap 6–12 bulan dan pernah mengalami deposit Rp 1,5 juta tidak dikembalikan dengan alasan kerusakan plafon rembes yang sebenarnya sudah terjadi sebelum ia menyewa.

| Aspek Perbandingan | Alternatif Non-AI: Membaca Sendiri / Tanya Teman / Foto ke Galeri HP | Alternatif Eksisting: Chatbot LLM Umum (ChatGPT/Gemini Chat) | **SewaTilik AI** |
|---|---|---|---|
| **Pemeriksaan Klausul Berbasis KUHPerdata Indonesia** | Bergantung pengalaman pribadi | Rentan halusinasi pasal jika tanpa *grounding* aturan sewa Indonesia | Ekstraksi terstruktur dicocokkan ke *rule-table* deterministik KUHPerdata Buku III |
| **Perlindungan Bukti Kondisi Masuk (*Check-in*)** | Foto tersebar di galeri HP, mudah terhapus & tanpa daftar periksa | Tidak memiliki alur *handover checklist* & arsip terstruktur | Panduan foto terstruktur (dinding, keran, stopkontak, meteran) + hash integritas & ekspor PDF Berita Acara |
| **Draf Negosiasi Kultural** | Bingung merangkai kalimat sopan ke pemilik yang lebih tua | Sering kaku atau terlalu konfrontatif (*legalistic*) | Templat kalimat sopan (*tepa slira*) untuk negosiasi sebelum tanda tangan |
| **Kelebihan Alternatif vs SewaTilik** | Gratis sepenuhnya | Lebih fleksibel untuk tanya jawab umum | SewaTilik AI memberi struktur arsip bukti dan pagar hukum lokal yang konsisten |

---

### 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Pindai Draf Kontrak / Chat Aturan Sewa:** Pengguna mengunggah foto/PDF perjanjian sewa (atau teks *copy-paste*).
  2. **Peta Klausul "Lampu Lalu Lintas" (Merah / Kuning / Hijau):** Sistem merangkum dalam bahasa Indonesia lugas: (a) hak & kewajiban inti (nilai sewa, jatuh tempo, batas pengembalian deposit), (b) klausul berpotensi merugikan (*red flags*, misal "kerusakan atap/pipa menjadi tanggung jawab penuh penyewa" yang bertentangan dengan kelaziman tanggung jawab pemeliharaan besar pemilik pada Pasal 1550–1552 KUHPerdata `[TERVERIFIKASI: kerangka umum KUHPerdata Buku III Bab VII tentang Sewa Menyewa]`), dan (c) hal penting yang *tidak tertulis* (ketidakjelasan syarat pengembalian deposit).
  3. **Generator Klarifikasi Sopan:** Memberikan 3 butir pertanyaan sopan yang bisa langsung disalin pengguna ke WhatsApp pemilik kos untuk diklarifikasi secara tertulis sebelum transfer uang muka.
  4. **Check-in Condition Vault (Berita Acara Masuk):** Saat hari pertama masuk, pengguna dipandu memfoto 6 titik rawan sengketa (kunci/pintu, keran air, plafon/rembesan, dinding, kasur/lemari, meteran listrik/air). Sistem mencatat deskripsi kerusakan awal + tanda waktu dan menghasilkan **PDF Ringkasan Kondisi Awal** untuk dikirim ke pemilik kos sebagai bukti bersama.
- **Prinsip HCAI:**
  - *Bukan Pengganti Advokat & Reject-by-Default:* Sistem mencantumkan penafian jelas bahwa analisis bersifat **edukatif-informatif, bukan nasihat hukum resmi**. Jika kontrak mengandung klausul kompleks (nilai kontrak besar, sengketa pengadilan, atau klausul arbitrase/gadai), sistem menolak memberi rekomendasi final dan menyarankan konsultasi ke Lembaga Bantuan Hukum (LBH) / notaris / advokat.
  - *Kendali Penuh Pengguna:* Keputusan menandatangani, menawar, atau membatalkan sewa tetap sepenuhnya di tangan pengguna.

---

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik (Document & Vision Reasoning):** `Google Gemini 2.5 Flash` memproses foto/PDF kontrak (hingga ~10 halaman) menjadi JSON **Pydantic v2** berisi daftar klausul terklasifikasi (`deposit_terms`, `repair_liability`, `termination_notice`, `hidden_fees`, `penalty_rate`) beserta kutipan kata persis dari dokumen (*exact verbatim quote* untuk mencegah halusinasi). Sedangkan `Gemini 2.5 Flash-Lite` memberi label deskriptif awal pada foto kondisi kamar saat *check-in* (misal mendeteksi noda air atau cat terkelupas yang kemudian wajib dikonfirmasi penyewa).
  - **Deterministik:** Mesin aturan berbasis Python memeriksa keberadaan 12 klausul perlindungan minimum penyewa dan membandingkan nilai denda/masa pemberitahuan dengan *rule-table* referensi KUHPerdata Buku III serta menghasilkan SHA-256 hash pada PDF Berita Acara Kondisi Awal untuk keutuhan arsip.
- **Data Flow Trace (UU PDP No. 27/2022):**
  1. **Di Perangkat Pengguna (Klien):** Sebelum dokumen diunggah, PWA menyediakan layar *Pre-Upload Privacy Brush* bagi pengguna untuk menutup/memblokir nomor KTP (NIK), nomor rekening bank, dan tanda tangan pemilik/penyewa langsung pada kanvas gambar/PDF di browser *(karena redaksi berbasis regex tidak dapat menyaring piksel teks pada foto/scan mentah)*.
  2. **Transmisi ke Server & AI Cloud:** Gambar/PDF yang telah disamarkan dikirim via HTTPS ke backend FastAPI, lalu ke API Google Gemini (transfer lintas batas ke infrastruktur Google di luar Indonesia — memerlukan persetujuan eksplisit penyewa, dan pengguna diinstruksikan tidak mengunggah KTP pemilik kos tanpa izin karena pemilik kos adalah subjek data lain menurut UU PDP No. 27/2022).
  3. **Retensi:** Teks kontrak mentah dihapus segera setelah ringkasan JSON terbentuk, sedangkan foto *Check-in Condition Log* dan PDF Berita Acara disimpan terenkripsi selama masa sewa aktif (misal 12 bulan) atau dapat dihapus seketika oleh pengguna.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Unggah kontrak 4 halaman terkompresi di jaringan seluler (800–1.500 ms) + Inferensi Gemini 2.5 Flash ekstraksi terstruktur (3.000–5.500 ms) + Validasi aturan deterministik & render kartu klausul UI (150–250 ms; tanpa tahap STT/TTS) = **~3.950 – 7.250 ms (p50 ~5.200 ms; p95 ~7.100 ms)** untuk analisis kontrak lengkap `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Foto kontrak buram/tulisan tangan tidak terbaca:* Sistem menolak memberi penilaian aman dan menandai "Bagian tidak terbaca — unggah ulang foto lebih terang" (*Reject-by-Default*).
  - *Kesepakatan lisan tanpa dokumen:* Tidak dapat diaudit secara otomatis; sistem beralih ke mode "Templat Catatan Konfirmasi WhatsApp" agar penyewa bisa meminta konfirmasi tertulis dari pemilik.
  - *Risiko salah kutip atau salah tafsir hukum:* Dimoderasi dengan mewajibkan LLM menyertakan kutipan teks asli per klausul sehingga pengguna bisa memverifikasi langsung sumber kalimatnya.

---

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Upload Kontrak + Privacy Brush Klien** | **Live** | Kanvas HTML5 untuk coret/tutup NIK & no. rekening sebelum upload berjalan penuh di browser. |
| **Bedah Kontrak & Deteksi Red Flag + Draft Negosiasi** | **Live** | Memanggil `Gemini 2.5 Flash` + *deterministic rule-checker* pada 2–3 contoh kontrak kos/kontrakan nyata (yang dianonimkan). |
| **Check-in Condition Log & Ekspor PDF Berita Acara** | **Live** | Pengambilan foto kondisi kamar + penamaan label + pembuatan PDF dengan timestamp & hash lokal. |
| **Integrasi Tanda Tangan Elektronik Tersertifikasi (PSrE)** | **Di luar cakupan (Roadmap)** | Tidak mengklaim tanda tangan elektronik tersertifikasi; hanya menghasilkan PDF berita acara bukti dokumentasi bersama. |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | *Check-in checklist* & ekspor PDF Berita Acara tetap berjalan sepenuhnya lokal di browser; analisis kontrak cadangan menggunakan 2 contoh kontrak yang di-*cache* jika API gagal. |

- **Daya Pikat Demo Panggung:** Juri melihat bagaimana kontrak sewa kos 3 halaman penuh jebakan ("deposit hangus jika pindah sebelum 1 tahun walau atap bocor", "denda keterlambatan Rp 100.000/hari") dibongkar dalam hitungan detik menjadi kartu warna-warni beserta pesan WhatsApp sopan untuk menawar ke ibu kos, dilanjutkan pembuatan PDF bukti kondisi kamar masuk.

---

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium:* 1 kali pemindaian ringkas kontrak gratis.
  - *Pay-per-Lease (`Rp 19.000 / kontrak`):* Paket lengkap bedah kontrak multi-halaman, generator negosiasi, dan penyimpanan brankas foto kondisi masuk selama 12 bulan (cocok dengan siklus tahunan pindah kos/kontrakan).
  - *B2B Ekosistem Kampus / HR Perusahaan:* Lisensi massal bagi kantor kemahasiswaan (*student housing*) atau program *onboarding* karyawan perantau.
- **Unit Economics Jujur (Per Transaksi Paket Rp 19.000, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:*
    - Bedah kontrak (`Gemini 2.5 Flash`, ~12.000 token input gambar/teks + 2.000 token output): `(0,012 × $0,30 + 0,002 × $2,50) × Rp 18.400` = `$0,0086 × 18.400` = **Rp 158,24**.
    - Analisis 12 foto *check-in* (`Gemini 2.5 Flash-Lite`, ~15.000 token input + 1.500 token output): `(0,015 × $0,10 + 0,0015 × $0,40) × Rp 18.400` = `$0,0021 × 18.400` = **Rp 38,64**.
    - Total biaya AI per transaksi = **Rp 196,88** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(19.000 - 196,88) / 19.000` = **99,0%**.
  - *Biaya Non-AI (Storage 12 bulan, Hosting, Payment, Ops/Review Templat & Kepatuhan):* Biaya penyimpanan foto 12 bulan + DB/server **Rp 3.500** + *fee payment gateway* (~2,1%) **Rp 400** + cadangan kurasi/pembaruan aturan hukum, kepatuhan UU PDP No. 27/2022 & dukungan pelanggan **Rp 2.000** = **Rp 5.900/transaksi** `[ASUMSI]`. (Biaya kanal WA = Rp 0 karena berbasis web/PWA).
  - *Total COGS Sebelum CAC:* `Rp 196,88 + Rp 5.900` = **Rp 6.096,88/transaksi**.
  - *Margin Kotor Riil Sebelum CAC:* `(19.000 - 6.096,88) / 19.000` = **67,9%** `[ASUMSI]`. *(Catatan jujur: produk transaksional tahunan memiliki tantangan frekuensi beli rendah sehingga CAC per pelanggan harus ditekan lewat kemitraan komunitas mahasiswa/perantau atau media organik).*
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 11 (Kota dan Permukiman yang Berkelanjutan)** melalui perlindungan hak penghuni hunian sewa yang adil dan **SDG 16 (Akses Keadilan dan Kelembagaan Tangguh)** dalam penyediaan literasi kontrak yang terjangkau.

---

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menyasar masalah klasik jutaan perantau dan mahasiswa (termasuk peserta dan juri di ITB sendiri pernah mengalaminya) dengan pendekatan pencegahan sebelum tanda tangan dan bukti kondisi fisik. *Yang harus dibuktikan ke juri:* Bukti pola klausul bermasalah dari sampel kontrak kos/kontrakan nyata di kota seperti Bandung/Jakarta.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan bedah kontrak + *Check-in Condition Vault* + draf negosiasi kultural, bukan sekadar *PDF summarizer*. *Yang harus dibuktikan:* Mengapa penggabungan berita acara foto awal jauh lebih melindungi penyewa daripada sekadar ringkasan pasal.
- **Rancangan Implementasi AI (20%):** Pemisahan ekstraksi kutipan verbatim (probabilistik) dari mesin pemeriksa aturan KUHPerdata (deterministik) + kanvas redaksi NIK klien. *Yang harus dibuktikan:* Konsistensi model mengutip teks klausul secara akurat tanpa mengarang pasal yang tidak ada di dokumen.
- **Kelayakan Bisnis (15%):** Penetapan harga sekali bayar per masa sewa (Rp 19.000) yang sesuai psikologi pengeluaran pindah kos dibanding langganan bulanan yang memicu churn. *Yang harus dibuktikan:* Strategi distribusi organik berbiaya rendah (CAC) di sekitar kampus/kawasan industri.
- **Potensi Dampak (15%):** Melindungi simpanan deposit pekerja muda/mahasiswa dari pemotongan sepihak dan mendorong standar transparansi pasar sewa informal. *Yang harus dibuktikan:* Rencana validasi bersama komunitas mahasiswa atau serikat penyewa/LBH lokal.
- **Penyampaian & UX (10%):** Tampilan lampu lalu lintas yang langsung dimengerti dalam 10 detik dan fitur salin pesan negosiasi. *Yang harus dibuktikan:* Alur *onboarding* dan pengisian foto *check-in* yang tidak memakan waktu lebih dari 3 menit.

---

## IDE 3: KulkasTepat AI
### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**KulkasTepat AI** — *"Foto Isi Kulkas Bahan Lokal Indonesia, Masak yang Hampir Kedaluwarsa Duluan Tanpa Menebak Makanan Basi."*

**Ringkasan:** KulkasTepat AI adalah asisten pencegahan pemborosan bahan pangan rumah tangga (*household food waste*) berbasis PWA untuk keluarga urban-suburban Indonesia yang rutin berbelanja bahan basah tanpa label tanggal kedaluwarsa (tempe, tahu, kangkung, ayam ungkep, santan, bumbu giling, dan lauk sisa). Melalui foto cepat rak kulkas atau catatan suara dapur singkat, sistem mengidentifikasi bahan pangan lokal, memetakan usia simpan konservatif secara deterministik menggunakan tabel keamanan pangan suhu kulkas, menyusun resep masakan rumahan Indonesia 15 menit berbasis prioritas *First-In First-Out* (FIFO), dan menerapkan prinsip keselamatan ketat **Reject-by-Default ("Buang Jika Ragu")** agar AI tidak pernah menyatakan makanan berisiko tinggi aman dikonsumsi.

---

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Berdasarkan kajian resmi *Food Loss and Waste* (FLW) oleh Kementerian PPN/Bappenas bersama Waste4Change dan WRI (2021), Indonesia mencatat timbulan susut dan sisa pangan sebesar **23–48 juta ton per tahun** (setara **115–184 kg per kapita per tahun**) pada periode 2000–2019, dengan potensi kerugian ekonomi **Rp 213–551 triliun per tahun** (4–5% PDB) `[TERVERIFIKASI: Bappenas, Kajian FLW Indonesia, 2021]`. Pada tahap konsumsi (5–19 juta ton/tahun), **sekitar 80% sampah makanan (*food waste*) bersumber dari aktivitas rumah tangga**, dan **sekitar 44%** dari total sampah makanan tersebut sebenarnya masih layak dikonsumsi `[TERVERIFIKASI: Bappenas, 2021 via daaitv.co.id & ejournalwiraraja.com]`.
- **Friksi Harian Nyata:** Berbeda dari bahan makanan kemasan supermarket Barat yang memiliki *barcode* dan tanggal *best-before*, kulkas rumah tangga Indonesia dipenuhi kantong plastik pasar tradisional, kotak tupperware berisi lauk bersantan sisa kemarin, tahu dalam rendaman air, cabai rawit, dan tempe setengah papan. Ibu/bapak rumah tangga pekerja sibuk sering lupa apa yang tersimpan di rak belakang hingga layu/berlendir, lalu memilih membeli makanan baru atau memesan daring karena bingung mengolah sisa bahan yang tanggung. Di sisi lain, sebagian orang justru ragu apakah sisa santan atau ayam di kulkas sudah melewati batas aman konsumsi.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa rumah tangga Indonesia membuang jutaan ton bahan makanan layak konsumsi setiap tahun?* Karena bahan pangan basah di kulkas sering terlewat masa segarnya dan lauk sisa tidak segera diolah ulang.
  2. *Mengapa bahan di kulkas sering terlupakan hingga membusuk?* Karena bahan pasar dan lauk rumahan tidak memiliki label tanggal simpan yang terlihat jelas saat membuka pintu kulkas.
  3. *Mengapa aplikasi pelacak stok bahan makanan konvensional gagal dipakai di rumah tangga?* Karena aplikasi yang mengharuskan mengetik nama barang, berat gram, dan memindai *barcode* satu per satu setiap pulang belanja menimbulkan kelelahan mencatat (*logging fatigue*) dalam hitungan hari `[ASUMSI]`.
  4. *Mengapa saat punya bahan sisa di kulkas pengguna tetap memesan makanan di luar?* Karena menyusun ide menu dari 3–4 bahan sisa yang tidak lengkap membutuhkan tenaga pikir ekstra di akhir hari kerja yang melelahkan.
  5. *Akar Masalah Sistemik:* Ketiadaan alat inventarisasi visual tanpa *barcode* untuk bahan pangan lokal yang menggabungkan prioritas habis pakai (FIFO) dengan pagar keselamatan pangan rumah tangga `[HIPOTESIS]`.

---

### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Ibu Sari (33 tahun, Bekasi, Pekerja Kantoran & Ibu 1 Anak) `[HIPOTESIS]`:** Belanja mingguan bahan segar setiap Minggu pagi di pasar/tukang sayur, namun pada Kamis malam sering mendapati bayam menguning, tahu asam, dan sisa tumisan yang terbuang karena tidak sempat mencatat stok kulkas.
- **Persona Hipotesis 2 — Raka (24 tahun, Anak Kos di Yogyakarta) `[HIPOTESIS]`:** Memakai kulkas bersama atau kulkas mini; sering membeli bahan masakan lalu bingung mengolah sisa wortel, telur, dan tempe sebelum jam kerja.

| Aspek Perbandingan | Alternatif Non-AI: Daftar Tempel di Pintu Kulkas / Wadah Transparan | Alternatif Eksisting: Aplikasi Resep (Cookpad) & Pelacak Stok Barcode | **KulkasTepat AI** |
|---|---|---|---|
| **Pelacakan Bahan Pasar Tanpa Barcode (Tempe, Cabai, Sayur, Lauk)** | Bisa, namun harus ditulis tangan tiap selesai belanja | Pelacak *barcode* gagal total pada bahan curah pasar dan makanan sisa | Foto rak kulkas terbuka atau sebut cepat via suara 10 detik saat menaruh barang |
| **Prioritas "Masak Duluan" (FIFO)** | Bergantung disiplin menulis tanggal beli dengan spidol | Cookpad hanya mencari resep berdasar input bahan, tidak tahu mana yang hampir basi | Mengurutkan bahan berdasarkan sisa jendela kesegaran deterministik |
| **Pagar Keselamatan Pangan** | Mengandalkan indra penciuman & penglihatan sendiri | Tidak ada peringatan batas aman simpan lauk bersantan/nasi/daging | Wajib menerapkan aturan konservatif batas hari simpan & *Reject-by-Default* |
| **Kelebihan Alternatif vs KulkasTepat** | Spidol *masking tape* pada wadah sangat murah dan pasti | Cookpad punya ratusan ribu resep teruji dari komunitas | KulkasTepat bergantung pada kejelasan foto rak (bahan di dalam wadah tertutup rapat harus disebut/dibuka) |

---

### 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Foto Rak Kulkas / Catatan Suara Belanja:** Saat baru pulang belanja atau membuka kulkas sebelum masak, pengguna memotret rak atau menekan tombol mikrofon 10 detik (*"Ada sisa opor kemarin, tahu putih 4 kotak, bayam seikat, sama tempe setengah"*).
  2. **Konfirmasi Cepat Daftar Stok (Human-in-the-Loop):** Sistem menampilkan kartu stok dengan taksiran tanggal masuk dan masa aman konservatif (misal: *Bayam: prioritas 1–2 hari; Tahu air: ganti air tiap hari, maks 3–4 hari; Sisa masakan bersantan: maks 2–3 hari di kulkas*). Pengguna dapat mengoreksi jumlah/bahan dengan 1 ketukan.
  3. **Saran Menu "Selamatkan Hari Ini" (15 Menit):** AI meracik 2 opsi resep masakan rumahan Indonesia dari bahan yang paling mendekati batas simpan (*urgent items*) ditambah bumbu dasar dapur umum (bawang, garam, kecap).
  4. **Pagar Keselamatan Pangan (*Food Safety Gate*):** Jika suatu bahan melewati batas simpan aman atau pengguna mengirim foto makanan dengan tanda perubahan warna/jamur/menggelembung, sistem **menolak** membuat resep dan menampilkan peringatan: *"Melewati batas aman penyimpanan kulkas. AI tidak dapat menilai keamanan bakteri dari foto. Mohon periksa bau, tekstur/lendir, atau buang demi keselamatan."*
- **Prinsip HCAI:**
  - *High Automation + High Human Control:* AI mengenali bahan dan menyusun opsi masakan, tetapi indra manusia (penciuman, penglihatan jarak dekat, rasa) dan keputusan akhir memasak atau membuang selalu menjadi otoritas penuh pengguna.

---

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik:**
    - `Google Gemini 2.5 Flash-Lite` (Vision): Mengidentifikasi bahan pangan lokal Indonesia & kondisi wadah terbuka dari foto kulkas menjadi JSON **Pydantic v2** (`item_name`, `category`, `is_cooked_leftover`, `visual_anomaly_flag`).
    - `OpenAI gpt-4o-mini-transcribe` (opsional saat tangan basah di dapur): Mentranskripsi pesan suara Bahasa Indonesia + kosakata bahan lokal menjadi teks, lalu dipetakan ke skema item oleh Flash-Lite.
    - *Recipe Composer* (`Gemini 2.5 Flash-Lite`): Menyusun langkah masak ringkas hanya dari daftar bahan yang **sudah lolos** gerbang keamanan pangan deterministik.
  - **Deterministik (Murni Non-LLM):**
    - **Food Safety & Shelf-Life Engine:** Tabel aturan berbasis kategori pangan merujuk pedoman konservatif keamanan pangan penyimpanan dingin (~4°C, mengadaptasi panduan BPOM/USDA untuk bahan lokal seperti lauk bersantan, unggas matang, tahu basah, sayur daun) `[ASUMSI: perlu tinjauan ahli gizi/keamanan pangan sebelum peluncuran publik]`.
    - Jika `days_stored > max_safe_days` atau `visual_anomaly_flag == true`, mesin deterministik mengunci status `EXPIRED_OR_UNSAFE` dan **memblokir** bahan tersebut dari prompt generator resep!
- **Data Flow Trace (UU PDP No. 27/2022):**
  1. Foto isi kulkas atau audio suara dapur dikirim dari PWA pengguna melalui HTTPS ke backend FastAPI.
  2. Foto/audio diteruskan ke API **Google Gemini 2.5 Flash-Lite** (dan/atau **OpenAI** untuk transkripsi suara) di server luar negeri (memerlukan persetujuan eksplisit pengguna terkait transfer data lintas batas sesuai UU PDP No. 27/2022).
  3. Karena isi kulkas jarang berisi PII sensitif langsung (namun bisa tidak sengaja memuat foto keluarga/catatan tempel di pintu kulkas), UI memandu pengguna memotret *bagian dalam rak kulkas* saja. Foto dan rekaman suara dihapus segera setelah ekstraksi JSON selesai (*ephemeral media*); hanya daftar nama bahan & tanggal masuk yang disimpan di database pengguna hingga dihapus manual.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Jalur foto: kompresi & unggah foto di jaringan seluler (350–650 ms) + Ekstraksi Gemini 2.5 Flash-Lite (750–1.300 ms) + Filter Food Safety deterministik (10 ms) + Generasi 2 resep ringkas & render UI teks (800–1.300 ms; tanpa TTS) = **~1.910 – 3.260 ms (p50 ~2.450 ms; p95 ~3.200 ms)**. Jalur suara: unggah audio + STT `gpt-4o-mini-transcribe` (~500–800 ms) + pemetaan item & Food Safety + generasi resep & render UI = **~2.410 – 4.060 ms (p50 ~3.100 ms; p95 ~4.000 ms)** `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Wadah plastik buram / tumpukan belakang kulkas:* Kamera tidak dapat melihat isi panci tertutup atau bahan di belakang `[BELUM DIUJI pada beragam tata letak kulkas rumah tangga]` -> Mitigasi: input suara 10 detik sebagai pasangan pelengkap foto.
  - *Bakteri/toksin tak kasat mata:* Foto tidak dapat mendeteksi *Salmonella*, *Bacillus cereus* pada nasi, atau bau tengik santan. Karena itu sistem **dilarang** memberi jaminan "pasti aman dimakan" dan selalu mewajibkan pemeriksaan bau/tekstur manusia serta menolak item melewati batas hari konservatif.

---

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Foto Bahan Kulkas + Input Suara Cepat** | **Live** | Pemotretan bahan pangan nyata di panggung & perekaman audio browser (`MediaRecorder` -> `gpt-4o-mini-transcribe`). |
| **Identifikasi Bahan Lokal + Tabel Shelf-Life Deterministik** | **Live** | `Gemini 2.5 Flash-Lite` memetakan bahan ke tabel batas simpan lokal (~40 bahan pokok Indonesia di database). |
| **Demo Food Safety Gate (Reject-by-Default)** | **Live** | Simulasi skenario lauk bersantan berusia 4 hari: sistem secara deterministik memblokir resep dan menampilkan peringatan keselamatan pangan. |
| **Estimasi Rupiah Penghematan Makanan Bulanan** | **Simulasi / Kalkulator Indikatif** | Menghitung estimasi nilai bahan terselamatkan memakai harga acuan pasar lokal statis (bukan harga *real-time* tiap pasar). |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Tabel batas simpan dan 20 resep penyelamat bahan sisa tersimpan lokal di PWA (`IndexedDB`), plus demo foto ter-*cache* jika sinyal terputus. |

- **Daya Pikat Demo Panggung:** Di atas panggung, tim memperlihatkan satu keranjang bahan pasar nyata (tempe, kangkung, tahu, tomat, telur) lalu memfoto dan mengucap sisa lauk santan berumur 4 hari — juri langsung melihat AI mengolah bahan segar jadi 2 resep cepat 15 menit sambil **menolak tegas** mengolah sisa santan tua dengan alasan keselamatan pangan.

---

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium B2C:* Gratis inventaris dasar (maks 15 item/minggu). Paket **KulkasTepat Keluarga (Rp 19.000/bulan)** untuk pemindaian tanpa batas, sinkronisasi stok antar-anggota keluarga/ART, dan rencana masak mingguan anti-limbah.
  - *B2B2C Kemitraan E-Grocery / Supermarket Segar:* Integrasi daftar belanja pengisian ulang hanya untuk bahan yang habis (*smart restock affiliate* yang opt-in tanpa mendorong belanja berlebihan).
- **Unit Economics Jujur (Paket Rp 19.000/bulan, 45 sesi/bulan, 50% memakai suara 10 detik, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:*
    - Vision + Resep (`Gemini 2.5 Flash-Lite`, ~2.000 token input + 500 token output): `(0,002 × $0,10 + 0,0005 × $0,40) × Rp 18.400` = **Rp 7,36/sesi**.
    - STT Suara (`gpt-4o-mini-transcribe` $0,003/menit, 10 detik pada 50% sesi): `(10/60) × $0,003 × Rp 18.400 × 0,5` = **Rp 4,60/sesi rata-rata**.
    - Total biaya AI per sesi rata-rata = `Rp 7,36 + Rp 4,60` = **Rp 11,96/sesi**; untuk 45 sesi/bulan = **Rp 538,20/pengguna/bulan** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(19.000 - 538,20) / 19.000` = **97,2%**.
  - *Biaya Non-AI (Hosting, Payment, Ops/Kurasi Keamanan Pangan & Kepatuhan):* PWA tanpa biaya WhatsApp (Rp 0) + hosting/DB **Rp 2.800** + *fee payment gateway* (2%) **Rp 380** + dukungan operasional, kepatuhan privasi UU PDP No. 27/2022 & tinjauan berkala tabel keamanan pangan **Rp 1.500** = **Rp 4.680/pengguna/bulan** `[ASUMSI]`.
  - *Total COGS Sebelum CAC:* `Rp 538,20 + Rp 4.680` = **Rp 5.218,20/pengguna/bulan**.
  - *Margin Kotor Riil Sebelum CAC:* `(19.000 - 5.218,20) / 19.000` = **72,5%** `[ASUMSI]`. *(Catatan jujur: margin bersih aktual wajib memperhitungkan biaya akuisisi pelanggan/CAC di pasar B2C konsumen, risiko churn tinggi jika kebiasaan foto kulkas tidak bertahan melewati bulan ke-2, biaya validasi awal ahli gizi/keamanan pangan, serta subsidi pengguna gratis).*
- **Potensi Dampak Sosial (SDG):** Mendukung langsung **SDG 12 (Target 12.3: Pengurangan Limbah Pangan Per Kapita Global hingga setengahnya pada 2030)** dan **SDG 2 (Ketahanan Pangan Rumah Tangga)**.

---

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Berpijak pada data Bappenas bahwa ~80% *food waste* tahap konsumsi di Indonesia berasal dari rumah tangga dan menyoroti kegagalan aplikasi *barcode* untuk bahan pasar tradisional. *Yang harus dibuktikan ke juri:* Uji empiris bahwa keluarga bersedia memotret kulkas 2–3 kali seminggu tanpa merasa terbebani.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan pengenalan bahan lokal non-barcode dengan *Food Safety Gate* deterministik yang berani menolak bahan berisiko. *Yang harus dibuktikan:* Mengapa pendekatan foto kulkas + suara lebih rendah friksi daripada aplikasi *meal planner* biasa.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas pengenalan multimodal vs tabel batas simpan deterministik + pencegahan kontaminasi resep oleh bahan kedaluwarsa. *Yang harus dibuktikan:* Evaluasi kemampuan VLM mengenali bahan lokal mirip (misal tempe vs tahu, santan kemasan vs susu, kunyit vs jahe) pada pencahayaan kulkas nyata.
- **Kelayakan Bisnis (15%):** Unit economics transparan tanpa biaya kanal pesan berulang serta peluang kemitraan *e-grocery* bahan segar. *Yang harus dibuktikan:* Alasan pengguna mau berlangganan Rp 19.000/bulan (atau bukti potensi penghematan belanja mingguan rumah tangga).
- **Potensi Dampak (15%):** Mengurangi pemborosan pengeluaran pangan keluarga dan volume sampah organik rumah tangga yang menghasilkan gas metana di TPA. *Yang harus dibuktikan:* Rencana pengukuran pengurangan sampah makanan pada kelompok uji rumah tangga kecil.
- **Penyampaian & UX (10%):** Antarmuka FIFO warna-warni ("Masak Hari Ini" vs "Aman 4 Hari") dan tombol audio 1-ketuk untuk tangan yang sedang memegang belanjaan. *Yang harus dibuktikan:* Ketepatan bahasa resep yang ringkas dan akrab bagi juru masak rumah tangga Indonesia.

---

## IDE 4: RawatRoda AI
### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**RawatRoda AI** — *"Pantau Jarak Servis Motor dari Foto Spedometer dan Periksa Kewajaran Nota Bengkel Agar Pekerja Jalanan Tidak Terjebak Mogok & Getok Harga."*

**Ringkasan:** RawatRoda AI adalah asisten perawatan preventif kendaraan harian dan verifikasi transparansi nota servis bengkel bagi pengemudi ojek daring (*ojol*), kurir logistik, dan pekerja lapangan di Indonesia. Tanpa memerlukan perangkat OBD/GPS tambahan, pengemudi cukup memotret angka odometer pada *speedometer* motor secara berkala (misalnya saat mengisi bensin) agar mesin deterministik menghitung jarak tempuh riil terhadap jadwal servis pabrikan (oli mesin, oli gardan, *V-belt*, kampas rem), serta dapat memotret estimasi/nota perbaikan bengkel tulisan tangan untuk mengecek item mana yang krusial bagi keselamatan berkendara dan membandingkan harganya dengan rentang harga suku cadang referensi pabrikan/OEM.

---

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Data BPS bersumber dari Korlantas Polri mencatat jumlah sepeda motor di Indonesia mencapai **139.450.013 unit pada tahun 2024** atau sekitar **83,8%** dari total 166.465.914 kendaraan bermotor nasional `[TERVERIFIKASI: BPS / Korlantas Polri, 2024 via statsindo.com]`. Di sektor pekerjaan lapangan, Kementerian Perhubungan mencatat akumulasi mitra pengemudi layanan transportasi/kurir daring menembus **lebih dari 7 juta akun terdaftar** (sementara estimasi asosiasi seperti ADOI/Garda serta studi berbasis Sakernas memperkirakan sekitar **2 juta hingga 4,2 juta pengemudi aktif**) `[TERVERIFIKASI: Kemenhub & estimasi asosiasi ADOI/Garda/Next Policy, 2024–2025 via detik.com & suaramuslim.net]`.
- **Friksi Harian Nyata:** Bagi pengemudi ojol dan kurir, sepeda motor adalah satu-satunya alat produksi; satu hari motor mogok atau turun mesin berarti hilangnya penghasilan harian sekaligus munculnya biaya perbaikan besar mendadak. Dalam praktik harian, pengemudi sering menempuh 80–150 km per hari sehingga pergantian oli atau *V-belt* datang setiap beberapa minggu, bukan setiap 2–3 bulan seperti pengguna biasa—namun mereka kerap lupa mencatat km terakhir. Masalah kedua yang sama menyakitkan terjadi saat motor bermasalah di jalan: mekanik bengkel pinggir jalan menyodorkan estimasi atau nota tulisan tangan berisi 5–8 komponen dengan harga yang sulit diverifikasi kewajarannya oleh pengemudi di bawah tekanan waktu.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa pengemudi ojol/kurir sering mengalami kerusakan motor mendadak berbiaya tinggi atau merasa dirugikan di bengkel umum?* Karena perawatan preventif terlewat dari ambang kilometer nyata dan terdapat ketimpangan informasi teknis saat menyetujui perbaikan bengkel.
  2. *Mengapa jadwal servis berbasis kilometer sering terlewat?* Karena pengingat kalender bulanan tidak cocok untuk jarak tempuh harian pengemudi yang sangat fluktuatif, dan stiker kertas ganti oli sering pudar atau hilang.
  3. *Mengapa pengemudi sulit menilai kewajaran nota bengkel sebelum membayar?* Karena nota bengkel umum ditulis tangan dengan istilah singkatan mekanik dan tanpa acuan harga suku cadang resmi/OEM di layar mereka.
  4. *Mengapa aplikasi catatan servis kendaraan yang sudah ada jarang dipakai pengemudi lapangan?* Karena mengetik angka odometer 5–6 digit dan memilih jenis suku cadang secara manual di tengah jam narik terasa merepotkan.
  5. *Akar Masalah Sistemik:* Ketiadaan pencatat odometer nol-ketik (*photo-first*) yang terhubung dengan referensi interval servis pabrikan dan transparansi harga suku cadang untuk melindungi alat produksi pekerja harian `[HIPOTESIS]`.

---

### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Mas Hendra (32 tahun, Pengemudi Ojol & Kurir Paket di Bandung) `[HIPOTESIS]`:** Mengendarai motor matic 125cc rata-rata 110 km/hari. Pernah mengalami *V-belt* putus di tengah pengantaran karena lupa kapan terakhir ganti, lalu terpaksa membayar perbaikan darurat Rp 480.000 di bengkel pinggir jalan tanpa tahu rincian harga komponennya.
- **Persona Hipotesis 2 — Mbak Rina (28 tahun, Sales Lapangan di Surabaya) `[HIPOTESIS]`:** Mengandalkan motor harian ke banyak toko dan tidak paham komponen teknis motor sehingga kerap langsung menyetujui semua saran ganti komponen dari mekanik.

| Aspek Perbandingan | Alternatif Non-AI: Stiker Ganti Oli di Dashboard / Grup WA Driver | Alternatif Eksisting: Aplikasi Bengkel Resmi (AHASS/Yamaha) | **RawatRoda AI** |
|---|---|---|---|
| **Pelacakan Kilometer Nyata** | Mengingat angka di stiker kertas kecil (mudah lepas/luntur) | Hanya mencatat saat servis di bengkel resmi; buta pemakaian harian antar-servis | Foto speedometer kapan saja (misal saat antre SPBU) -> hitung otomatis laju km/hari |
| **Pemantauan Bengkel Umum / Non-Resmi** | Bertanya di grup WA sesama driver (sering lambat saat darurat) | Aplikasi merek tidak melayani atau mengecek nota bengkel pinggir jalan | Membaca nota tulisan tangan/struk bengkel umum & membandingkan harga acuan OEM/resmi |
| **Kelebihan Alternatif vs RawatRoda** | Tanya sesama driver di pangkalan membangun solidaritas dan rekomendasi bengkel jujur lokal | Bengkel resmi memiliki riwayat garansi dan suku cadang terjamin asli | RawatRoda AI tidak memvalidasi keaslian fisik komponen (*KW vs asli*), hanya membantu transparansi harga & jadwal |

---

### 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Foto Odometer (`1 klik`):** Saat mengisi BBM, pengemudi memfoto angka kilometer pada *speedometer* (pengenalan angka terkonfirmasi 1-ketuk).
  2. **Kalkulator Interval Pabrikan & Peringatan Dini:** Mesin deterministik menghitung estimasi tanggal jatuh tempo servis berikutnya berdasar rata-rata km/hari nyata (misal: *"Oli mesin sisa ~320 km atau ±3 hari lagi; kampas rem belakang perlu dicek saat servis berikutnya"*).
  3. **Cek Nota / Estimasi Bengkel:** Sebelum menyetujui perbaikan besar atau saat menerima nota tulisan tangan, pengguna memotret daftar item dan harga. AI mengekstrak nama suku cadang dan biaya, lalu sistem menandai tiga kategori secara objektif: (a) komponen terkait keselamatan langsung (rem, ban, rantai), (b) komponen perawatan rutin vs opsional, dan (c) perbandingan harga dengan rentang referensi pasar resmi/OEM terkurasi (jika data part tersedia di katalog).
- **Prinsip HCAI:**
  - *Bukan Mekanik & Reject-by-Default:* Sistem **dilarang** mendiagnosis kerusakan mesin internal hanya dari foto luar atau mengizinkan motor tetap dipakai saat ada gejala keselamatan kritis. Jika pengguna melaporkan rem blong, bau bensin bocor, atau getaran stang parah, sistem wajib **menolak** kalkulasi jadwal lanjutan dan menyarankan berhenti serta inspeksi mekanik langsung.
  - *Anti-Fitnah Bengkel:* Saat membandingkan nota, sistem **tidak menuduh bengkel menipu**, melainkan menampilkan secara netral: *"Harga acuan suku cadang resmi berkisar Rp X–Y (belum termasuk jasa bongkar pasang dan variasi lokasi)."* Keputusan tawar-menawar atau pindah bengkel tetap berada di tangan pengemudi.

---

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik (Vision AI):** `Google Gemini 2.5 Flash-Lite` mengekstrak angka `odometer_km` (integer) dari layar LCD/analog speedometer serta mengekstrak daftar `part_name`, `qty`, `unit_price_idr`, `labor_fee_idr` dari foto nota bengkel ke skema **Pydantic v2**.
  - **Deterministik (Murni Non-LLM):**
    - **Maintenance Scheduler:** Mencocokkan selisih kilometer (`curr_km - last_service_km`) terhadap tabel interval resmi beberapa model motor populer Indonesia (misal tipe matic 110–160cc & bebek).
    - **Reference Price Comparator:** Mencocokkan nama komponen yang dinormalisasi terhadap basis data rentang harga suku cadang resmi/OEM yang dikurasi tim (beserta tanggal pembaruan harga katalog). Jika komponen tidak ditemukan di basis data terkurasi, sistem wajib menulis **"Harga referensi belum tersedia di katalog"** (bukan mengarang angka dari LLM!).
- **Data Flow Trace (UU PDP No. 27/2022):**
  1. Foto speedometer atau foto nota bengkel dikirim dari PWA melalui HTTPS ke server FastAPI.
  2. Jika foto nota memuat nama/nomor telepon bengkel atau pelat nomor kendaraan pada header nota, sistem menyediakan kotak potong cepat (*quick-crop*) di klien agar pengguna cukup memfoto bagian rincian barang dan harga.
  3. Gambar dikirim ke **Google Gemini 2.5 Flash-Lite** (transfer lintas negara ke server Google; memerlukan persetujuan pengguna sesuai UU PDP No. 27/2022).
  4. Foto mentah dihapus setelah angka odometer/nota dikonfirmasi pengguna; yang disimpan hanya log angka km, tipe motor, tanggal servis, dan kategori komponen.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Kompresi & unggah foto di jaringan seluler (350–650 ms) + Inferensi Gemini 2.5 Flash-Lite (750–1.300 ms) + Pencocokan katalog/interval deterministik & render kartu UI (50–100 ms; tanpa tahap STT/TTS) = **~1.150 – 2.050 ms (p50 ~1.500 ms; p95 ~2.000 ms)** `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Tulisan tangan mekanik sangat coret/singkatan lokal* (misal `"kmp blk"`, `"vb"`, `"slp"`) `[BELUM DIUJI pada beragam nota bengkel umum]` -> Mitigasi: konfirmasi 1-ketuk/edit item oleh pengguna sebelum pencocokan harga, dan status "Tidak yakin terbaca — mohon klarifikasi item" bila keyakinan ekstraksi rendah.
  - *Odometer digital pudar (sunburn) atau kabel speedometer putus:* Jika kabel putus, angka km berhenti bertambah; sistem mendeteksi jika dua foto berjarak >7 hari memiliki angka km identik lalu menyarankan input estimasi jarak harian sementara dan perbaikan kabel.

---

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Mobile Scan Odometer & Hitung Interval Servis** | **Live** | Pemotretan langsung foto dashboard speedometer nyata & kalkulasi sisa km terhadap tabel 5 model motor populer Indonesia. |
| **Scan Nota Bengkel + Pencocokan Harga Referensi** | **Live** | Ekstraksi item nota tulisan tangan/struk via `Gemini 2.5 Flash-Lite` dan pencocokan ke database harga referensi terkurasi lokal (SQLite/Postgres). |
| **Safety Guardrail Gejala Kritis** | **Live** | Alur penolakan otomatis jika dipilih gejala rem blong / kebocoran bahan bakar. |
| **Pengingat WhatsApp Utility Otomatis** | **Simulasi** | Notifikasi H-200 km menuju servis ditampilkan melalui simulator webhook WhatsApp di UI (karena integrasi Meta Business verification membutuhkan waktu >24 jam). |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Katalog referensi suku cadang dan kalkulator interval km tersimpan lokal di PWA; tersedia input km manual instan bila kamera/API mengalami latensi jaringan aula. |

- **Daya Pikat Demo Panggung:** Mengundang juri menguji 2 foto nyata: (1) foto *speedometer* motor matic untuk melihat sisa km menuju ganti oli dan *V-belt*, lalu (2) foto nota bengkel tulisan tangan dengan satu item *overpriced* (misal kampas rem ditagih 2,5× harga acuan resmi) sehingga layar langsung menyorot selisih harga secara objektif tanpa menyudutkan bengkel.

---

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium Pengemudi:* Gratis pelacakan odometer dan 2 kali cek nota/bulan. Paket **RawatRoda Mitra (Rp 15.000/bulan)** untuk cek nota tak terbatas, pengingat WhatsApp H-200 km (maks 4 pesan/bulan), dan rekap riwayat servis untuk menjaga nilai jual kembali motor.
  - *B2B Armada Kurir / Kemitraan Koperasi Driver / Bengkel Terverifikasi:* Paket armada **Rp 10.000/unit/bulan** untuk perusahaan logistik *last-mile* atau koperasi komunitas ojol, serta direktori bengkel transparan tanpa komisi tersembunyi (*listing* terverifikasi).
- **Unit Economics Jujur (Paket Rp 15.000/bulan, 10 foto/bulan + 4 pengingat WA Utility/bulan, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:* 10 sesi foto (`Gemini 2.5 Flash-Lite`, ~2.000 input + 450 output token): per sesi `(0,002 × $0,10 + 0,00045 × $0,40) × Rp 18.400` = **Rp 6,99/sesi** × 10 = **Rp 69,90/pengguna/bulan** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(15.000 - 69,90) / 15.000` = **99,5%**.
  - *Biaya Kanal WhatsApp Resmi (Komponen Terbesar):* 4 pesan template *Utility* × `$0,02775` (termasuk PPN 11%) × Rp 18.400 = `4 × Rp 510,60` = **Rp 2.042,40/pengguna/bulan** `[TERVERIFIKASI acuan tarif Meta +62 per 2026-12-01]`.
  - *Biaya Hosting, Payment, Kepatuhan & Kurasi Katalog Part:* Hosting/DB **Rp 2.000** + *fee payment gateway* (2%) **Rp 300** + pembaruan data harga suku cadang, kepatuhan privasi UU PDP No. 27/2022 & dukungan **Rp 1.200** = **Rp 3.500/pengguna/bulan** `[ASUMSI]`.
  - *Total Biaya Non-AI:* `Rp 2.042,40 + Rp 3.500` = **Rp 5.542,40/bulan**.
  - *Total COGS Sebelum CAC:* `Rp 69,90 + Rp 5.542,40` = **Rp 5.612,30/pengguna/bulan**.
  - *Margin Kotor Riil Sebelum CAC:* `(15.000 - 5.612,30) / 15.000` = **62,6%** `[ASUMSI]`. *(Catatan jujur: biaya notifikasi WhatsApp saja ~29× lebih mahal daripada biaya inferensi AI; selain itu margin bersih aktual masih menghadapi risiko CAC, sensitivitas harga/churn pekerja gig pada paket Rp 15.000/bulan, serta subsidi pengguna paket gratis — sehingga saluran B2B koperasi/armada kurir dan opsi pengingat PWA non-WA perlu diprioritaskan).*
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8 (Pekerjaan Layak dan Pertumbuhan Ekonomi)** dengan menjaga stabilitas penghasilan harian pekerja gig/informal dan **SDG 12** melalui perpanjangan umur pakai komponen kendaraan bermotor.

---

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menyasar risiko kehilangan nafkah harian jutaan pengendara motor pekerja lapangan akibat kerusakan tak terduga dan asimetri informasi harga bengkel. *Yang harus dibuktikan ke juri:* Validasi langsung dengan 5–10 pengemudi ojol/kurir di Bandung mengenai masalah terbesar mereka saat servis motor di jalan.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan pembacaan odometer tanpa perangkat keras dengan audit kewajaran nota bengkel yang anti-fitnah dan berbasis katalog terkurasi. *Yang harus dibuktikan:* Mekanisme penanganan singkatan mekanik bengkel umum Indonesia.
- **Rancangan Implementasi AI (20%):** Memisahkan tugas OCR Vision dari basis data katalog harga referensi yang dikurasi manusia agar AI tidak mengarang harga suku cadang. *Yang harus dibuktikan:* Uji akurasi pembacaan tulisan tangan nota bengkel dan angka odometer pada berbagai kondisi layar motor.
- **Kelayakan Bisnis (15%):** Transparansi tinggi terhadap beban biaya pesan WhatsApp vs PWA serta potensi B2B armada logistik/koperasi ojol. *Yang harus dibuktikan:* Daya bayar pengemudi Rp 15.000/bulan atau kecocokan model B2B2C melalui koperasi/aplikator.
- **Potensi Dampak (15%):** Mencegah biaya perbaikan darurat besar (*turun mesin*) yang sering menjebak pekerja lapangan ke pinjaman daring berbunga tinggi. *Yang harus dibuktikan:* Estimasi keterkaitan servis tepat waktu terhadap pencegahan kerusakan berat berdasarkan manual pabrikan.
- **Penyampaian & UX (10%):** Desain tombol besar berkontras tinggi yang mudah dibaca pengemudi di luar ruangan di bawah terik matahari. *Yang harus dibuktikan:* Kecepatan proses foto-ke-hasil di bawah 5 detik saat digunakan sambil berhenti di SPBU.

---

## IDE 5: ArsipRumah AI
### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**ArsipRumah AI** — *"Brankas Cerdas Masa Berlaku STNK, Pajak Aset, Garansi Elektronik, dan Administrasi Keluarga Sebelum Denda atau Penghapusan Data."*

**Ringkasan:** ArsipRumah AI adalah pengelola dokumen penting, masa berlaku aset, dan kewajiban administrasi rutin rumah tangga lintas generasi berbasis PWA dengan penyamaran privasi di sisi perangkat bagi keluarga sibuk dan generasi sandwich di Indonesia. Berbeda dari pencatat pengeluaran harian maupun asisten kepatuhan obat atau penerjemah dialek loket birokrasi, ArsipRumah AI memindai foto surat aset keluarga (STNK, PBB, SIM, paspor, kartu BPJS keluarga, dan struk garansi peralatan rumah tangga) setelah pengguna menutup NIK/nomor rekening di kanvas lokal, mengekstrak tanggal jatuh tempo serta syarat berkas ke mesin pengingat kalender deterministik (H-30, H-7, H-1), dan menyusun *checklist* dokumen fisik sebelum anggota keluarga berangkat mengurus perpanjangan agar tidak terkena denda keterlambatan maupun sanksi penghapusan data kendaraan.

---

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Laporan Tim Pembina Samsat Nasional (Korlantas Polri, PT Jasa Raharja, dan Kemendagri) mencatat bahwa tingkat kepatuhan masyarakat Indonesia dalam melakukan registrasi ulang / pembayaran Pajak Kendaraan Bermotor (PKB) dan pengesahan STNK baru berada di kisaran **52% hingga 54%**—artinya sekitar **46% hingga 48% pemilik kendaraan tercatat menunggak atau belum daftar ulang**, dengan sisa potensi PKB yang tidak terbayar mencapai **Rp 54,92 triliun pada tahun 2024** (Rp 52,48 triliun pada 2023; Rp 36,14 triliun periode Januari–Agustus 2025) `[TERVERIFIKASI: Jasa Raharja / Tim Pembina Samsat Nasional, 2024–2025 via ddtc.co.id & kabarbisnis.com]`. Di sisi lain, **Pasal 74 UU No. 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan (LLAJ)** menetapkan bahwa data registrasi kendaraan yang tidak melakukan registrasi ulang sekurang-kurangnya 2 tahun setelah masa berlaku STNK 5 tahunan habis dapat **dihapus secara permanen** (tidak dapat diregistrasi kembali) `[TERVERIFIKASI: UU No. 22/2009 Pasal 74]`.
- **Friksi Harian Nyata:** Di dalam satu rumah tangga Indonesia (apalagi yang ikut mengurus aset orang tua lansia), dokumen penting tersebar di laci meja, map plastik, hingga tertimbun ratusan foto di grup WhatsApp keluarga: STNK motor ayah, jatuh tempo PBB rumah, masa berlaku SIM/paspor, iuran BPJS non-PBI anggota keluarga, serta struk garansi mesin cuci atau kulkas yang tinta termalnya cepat pudar. Akibatnya, keluarga baru sadar STNK mati saat terkena razia atau kena denda, lupa mengklaim garansi barang elektronik rusak padahal masih berlaku, dan harus bolak-balik ke Samsat atau kantor layanan karena kurang fotokopi KTP/BPKB asli.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa keluarga Indonesia sering terkena denda keterlambatan pajak aset, gagal klaim garansi, atau bolak-balik mengurus perpanjangan dokumen?* Karena tanggal jatuh tempo berbagai aset keluarga tidak terpantau terpadu dan syarat berkas baru dicari di hari-H.
  2. *Mengapa tanggal jatuh tempo dan foto dokumen di galeri/grup WhatsApp keluarga tidak membantu?* Karena foto menumpuk tanpa indeks tanggal kedaluwarsa, tanpa pengingat mundur, dan tinta struk garansi memudar dalam beberapa bulan.
  3. *Mengapa aplikasi penyimpanan cloud umum (Google Drive) atau kalender ponsel tidak menyelesaikan masalah?* Karena pengguna malas mengetik manual tanggal jatuh tempo setiap dokumen baru ke kalender dan menamai ratusan berkas di folder Drive.
  4. *Mengapa orang tua atau anggota keluarga lain tidak saling mengingatkan?* Karena dokumen fisik sering dipegang satu orang di rumah, sementara anak perantau atau pasangan tidak punya akses salinan terindeks.
  5. *Akar Masalah Sistemik:* Ketiadaan indeks dokumen rumah tangga lintas-anggota yang otomatis mengekstrak tanggal tenggat administratif, menjaga privasi identitas di sisi klien, dan menerjemahkannya menjadi pengingat & *checklist* persiapan fisik `[HIPOTESIS]`.

---

### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Mas Adi (35 tahun, Karyawan di Tangerang & Pengurus Administrasi Orang Tua di Solo) `[HIPOTESIS]`:** Mengelola 2 STNK motor (satu di rumah orang tua), 1 PBB rumah, SIM, dan garansi beberapa perabot rumah tangga. Tahun lalu sempat telat bayar STNK motor orang tua 4 bulan karena STNK terselip di map rumah Solo.
- **Persona Hipotesis 2 — Mbak Lita (30 tahun, Ibu Bekerja di Jakarta) `[HIPOTESIS]`:** Sering kesulitan mencari struk garansi kulkas/AC saat barang rusak sebelum 1 tahun dan pernah harus pulang dari kantor Samsat karena lupa membawa fotokopi KTP pemilik kendaraan yang tertera di STNK.

| Aspek Perbandingan | Alternatif Non-AI: Map Dokumen Fisik + Kalender Dinding / Google Calendar | Alternatif Eksisting: Google Drive / Aplikasi Pengingat Tunggal (SIGNAL) | **ArsipRumah AI** |
|---|---|---|---|
| **Cakupan Lintas Jenis Dokumen Rumah Tangga** | Semua ada di map, namun harus dicek manual satu-satu untuk tahu mana yang akan mati | SIGNAL khusus kendaraan bermotor; Google Drive hanya menyimpan file pasif | Satu indeks terpadu: STNK, SIM, PBB, Paspor, Garansi Elektronik, Iuran BPJS/Asuransi Keluarga |
| **Otomatisasi Tanggal Jatuh Tempo & Syarat Fisik** | Harus tulis manual ke kalender | Harus cek manual tiap layanan | Foto dokumen -> ekstrak tanggal jatuh tempo -> jadwal otomatis H-30/H-7/H-1 + *checklist* berkas fisik |
| **Kontrol Privasi NIK/Identitas** | Aman di rumah selama tidak hilang, namun sulit diakses anggota keluarga lain | Cloud menyimpan dokumen mentah utuh tanpa redaksi NIK | Alat redaksi/buram (*client-side blur*) di browser sebelum gambar dikirim ke AI cloud |
| **Kelebihan Alternatif vs ArsipRumah** | Tidak bergantung internet maupun server cloud (meski tetap rentan hilang/rusak fisik) | Aplikasi resmi pemerintah (SIGNAL/IKD) terhubung langsung ke basis data negara | ArsipRumah AI **bukan** portal pembayaran pajak resmi; ia asisten penata pengingat & persiapan |

---

### 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Foto & Tutup Data Sensitif di Perangkat (*Client-Side Privacy Blur*):** Pengguna memotret STNK, PBB, atau struk garansi (sebelum tinta termal pudar). Browser PWA otomatis menyarankan bingkai buram atau memberi kuas tutup cepat agar **NIK, nomor rangka/mesin penuh, atau nomor rekening tidak dikirim ke API eksternal**—yang disisakan hanya jenis dokumen, nama panggilan aset (misal *"Motor Ibu di Solo"*), dan bagian tanggal berlaku/jatuh tempo.
  2. **Ekstraksi Tenggat & Konfirmasi 1-Ketuk:** AI membaca tanggal jatuh tempo (misal masa berlaku STNK 1 tahunan vs 5 tahunan ganti kaleng) dan meminta konfirmasi pengguna.
  3. **Kalender Tenggat Lintas Generasi & *Checklist* Berangkat:** Mesin deterministik menjadwalkan pengingat H-30, H-7, H-1 ke pemilik dan/atau anggota keluarga yang ditunjuk. Saat H-7 tiba, aplikasi menampilkan *checklist* dokumen yang harus dibawa (misal untuk pajak 5 tahunan: KTP asli sesuai STNK, STNK asli, BPKB asli + cek fisik) berdasarkan aturan baku terkurasi.
- **Prinsip HCAI:**
  - *Bukan Payment Aggregator & Bukan Portal Pemerintah Resmi:* ArsipRumah AI tidak memungut uang pajak/tagihan dan tidak mengakses data Dukcapil/Samsat secara ilegal; untuk pembayaran daring, sistem hanya mengarahkan pengguna ke kanal resmi pemerintah/perbankan (*deep-link* informasi).
  - *Reject-by-Default & Verifikasi Manusia:* Jika tanggal cetak pada struk garansi atau STNK buram/terpotong, sistem menolak mengisi tanggal jatuh tempo secara otomatis dan meminta input tanggal manual dari pengguna.

---

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik (Vision AI):** `Google Gemini 2.5 Flash-Lite` membaca bagian gambar yang telah di-*masking* untuk mengekstrak `document_type`, `expiry_or_due_date` (ISO date), `five_year_plate_due_date` (khusus STNK), `warranty_duration_months`, dan `merchant_or_issuer` ke skema **Pydantic v2 Strict**.
  - **Deterministik (Murni Non-LLM):**
    - **Deadline & Escalation Engine:** Menghitung jadwal H-30, H-7, H-1 termasuk membedakan siklus pajak STNK 1 tahunan vs 5 tahunan (serta peringatan awal risiko Pasal 74 UU LLAJ jika terdeteksi dokumen telah lewat >1 tahun dari masa berlaku STNK 5 tahunan).
    - **Document Checklist Lookup:** Mengambil daftar syarat dokumen standar (Samsat 1 tahunan vs 5 tahunan, perpanjangan SIM, klaim garansi umum) dari tabel referensi statis yang dikurasi manusia—bukan digenerasi bebas oleh LLM.
- **Data Flow Trace (UU PDP No. 27/2022) — Sangat Ketat untuk Dokumen Keluarga:**
  1. **Di Perangkat Pengguna (Klien):** Foto dokumen masuk ke kanvas HTML5 lokal di browser. **Penting secara jujur:** penyaringan teks berbasis *regex* tidak dapat bekerja pada piksel gambar mentah; oleh karena itu perlindungan sebelum kirim bergantung pada **kuas redaksi manual (*Client-Side Blur/Crop*) oleh pengguna** (atau pemrosesan OCR ringan lokal opsional di masa depan) sebelum gambar dikirim ke cloud.
  2. **Transmisi ke Server & AI Cloud:** Potongan gambar yang sudah disamarkan dikirim melalui HTTPS ke backend FastAPI, lalu ke API **Google Gemini 2.5 Flash-Lite** (transfer lintas negara ke server Google; memerlukan persetujuan eksplisit pemilik dokumen/anggota keluarga sebagai subjek data sesuai UU PDP No. 27/2022).
  3. **Penyimpanan & Retensi:** Gambar yang telah disamarkan (atau arsip garansi bebas PII) disimpan terenkripsi (*at-rest*) di penyimpanan objek jika pengguna memilih fitur brankas struk; untuk dokumen identitas/STNK, sistem menyediakan mode **"Simpan Metadata Tanggal Saja"** di mana foto langsung dihapus segera setelah tanggal jatuh tempo dikonfirmasi.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Masking lokal di browser (~2–4 detik interaksi user di perangkat) -> Unggah potongan gambar di jaringan seluler (300–550 ms) + Ekstraksi Gemini 2.5 Flash-Lite (700–1.200 ms) + Penjadwalan kalender deterministik & render kartu UI (50 ms; tanpa tahap STT/TTS) = **~1.050 – 1.800 ms pemrosesan jaringan & server (p50 ~1.350 ms; p95 ~1.780 ms)** `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Pengguna lupa memburamkan NIK sebelum upload:* Jika VLM secara tidak sengaja melihat pola 16 digit angka pada gambar, backend menandai peringatan privasi, segera membuang gambar dari cache sementara, dan tidak menyimpan teks NIK ke database.
  - *Perbedaan aturan daerah:* Pajak kendaraan/PBB dan kebijakan pemutihan pajak berbeda per provinsi/pemda (`Bapenda`). Sistem harus mencantumkan bahwa *checklist* bersifat umum nasional dan menyarankan cek aplikasi resmi Samsat/Pemda daerah setempat sebelum berangkat.

---

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Client-Side Privacy Blur/Crop Sebelum Upload** | **Live** | Kanvas HTML5 bekerja langsung di browser sebelum permintaan HTTP keluar (dapat dibuktikan di tab Network DevTools di hadapan juri!). |
| **Ekstraksi Tanggal Jatuh Tempo STNK / PBB / Struk Garansi** | **Live** | Memanggil `Gemini 2.5 Flash-Lite` pada sampel struk garansi dan spesimen STNK yang sudah disamarkan. |
| **Mesin Kalender Tenggat H-30/H-7/H-1 & Checklist Syarat** | **Live** | Logika Python deterministik + tabel syarat pengurusan terkurasi + ekspor file `.ics` (kalender standar). |
| **Pengingat WhatsApp Lintas Anggota Keluarga** | **Simulasi** | Notifikasi WhatsApp H-7 ditampilkan melalui simulator antarmuka di layar dashboard keluarga. |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Fitur Privacy Blur, penyimpanan metadata lokal (`IndexedDB`), ekspor `.ics`, dan daftar *checklist* syarat bekerja sepenuhnya tanpa internet; mode demo *cache* disiapkan untuk ekstraksi AI. |

- **Daya Pikat Demo Panggung:** Tim membuka Chrome DevTools tab *Network* secara langsung di depan juri untuk membuktikan bahwa ketika pengguna memburamkan NIK/nomor polisi pada foto spesimen STNK di browser, **gambar yang benar-benar terkirim ke API cloud sudah terburamkan**, lalu sistem tetap berhasil membaca tanggal jatuh tempo STNK 1-tahunan & 5-tahunan dan langsung menghasilkan file kalender `.ics` serta *checklist* berkas Samsat.

---

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium:* Gratis hingga 5 dokumen aktif dan pengingat `.ics`/email lokal.
  - *Langganan B2C Paket Keluarga (**Rp 25.000/bulan** untuk hingga 4 anggota keluarga):* Brankas garansi terenkripsi, pengingat WhatsApp lintas generasi (anak dan orang tua), dan pemindaian dokumen tanpa batas.
  - *B2B2C Kemitraan Toko Elektronik / Peritel Perabot:* Pembeli kulkas/AC/mesin cuci mendapat QR "Simpan Garansi ke ArsipRumah" gratis 6 bulan pertama yang dibiayai mitra ritel untuk mengurangi komplain kehilangan struk garansi.
- **Unit Economics Jujur (Paket Keluarga Rp 25.000/bulan, 15 sesi scan/bulan + 3 pengingat WA Utility/bulan, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:* 15 sesi (`Gemini 2.5 Flash-Lite`, ~2.200 input + 500 output token): per sesi `(0,0022 × $0,10 + 0,0005 × $0,40) × Rp 18.400` = **Rp 7,73/sesi** × 15 = **Rp 115,95/keluarga/bulan** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(25.000 - 115,95) / 25.000` = **99,5%**.
  - *Biaya Kanal WhatsApp Resmi:* 3 pesan template *Utility* (pengingat H-7 ke anak & orang tua) × **Rp 510,60** = **Rp 1.531,80/keluarga/bulan** `[TERVERIFIKASI acuan tarif Meta +62 per 2026-12-01]`.
  - *Biaya Hosting, Penyimpanan Terenkripsi, Payment & Kepatuhan:* Penyimpanan & DB terenkripsi **Rp 3.500** + *fee payment gateway* (2%) **Rp 500** + dukungan operasional & audit kepatuhan UU PDP berkala **Rp 2.000** = **Rp 6.000/keluarga/bulan** `[ASUMSI]`.
  - *Total Biaya Non-AI:* `Rp 1.531,80 + Rp 6.000` = **Rp 7.531,80/bulan**.
  - *Total COGS Sebelum CAC:* `Rp 115,95 + Rp 7.531,80` = **Rp 7.647,75/keluarga/bulan**.
  - *Margin Kotor Riil Sebelum CAC:* `(25.000 - 7.647,75) / 25.000` = **69,4%** `[ASUMSI]`. *(Catatan jujur: produk pengelolaan aset keluarga harus menanggung risiko churn pasca-perpanjangan pajak tahunan apabila pengguna tidak melihat nilai guna bulanan, biaya CAC ritel jika tidak melalui kanal B2B2C toko elektronik, subsidi pengguna gratis, serta biaya audit keamanan informasi dan kepatuhan UU PDP No. 27/2022 yang lebih tinggi dibanding aplikasi kasual).*
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 16** (kepatuhan administrasi dan pencegahan hilangnya status legalitas kendaraan/aset warga) serta **SDG 11 & 12** (perlindungan masa garansi perbaikan elektronik agar barang rusak diperbaiki alih-alih langsung menjadi limbah elektronik).

---

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengaitkan masalah nyata keluarga lintas generasi dengan data nasional tunggakan PKB (~46–48% wajib pajak menunggak, Rp 54,92 triliun pada 2024) dan ancaman Pasal 74 UU LLAJ serta pudarnya struk garansi kertas. *Yang harus dibuktikan ke juri:* Survei cepat bahwa hambatan utama bukan ketidakinginan membayar, melainkan lupa tanggal dan hilangnya berkas/struk.
- **Inovasi & Kualitas Solusi (20%):** Memadukan *Client-Side Privacy Masking* yang dapat diverifikasi langsung oleh mata pengguna dengan penjadwalan deterministik & *checklist* berkas fisik tanpa mengambil alih fungsi pembayaran negara. *Yang harus dibuktikan:* Mengapa pengguna mau memburamkan dokumen sebelum unggah secara cepat (<5 detik).
- **Rancangan Implementasi AI (20%):** Jujur tentang batas regex terhadap gambar mentah sehingga solusi penyamaran dilakukan pada level piksel di perangkat sebelum inferensi cloud, plus mode penyimpanan tanpa retensi foto. *Yang harus dibuktikan:* Ketahanan ekstraksi tanggal format Indonesia (`DD-MM-YYYY`, singkatan bulan lokal) pada struk pudar.
- **Kelayakan Bisnis (15%):** Harga paket keluarga Rp 25.000/bulan + saluran akuisisi murah B2B2C lewat QR kartu garansi toko elektronik. *Yang harus dibuktikan:* Perhitungan biaya keamanan penyimpanan dan mengapa pengguna tetap berlangganan setelah satu tahun pertama.
- **Potensi Dampak (15%):** Mencegah denda pajak berlipat, kendaraan berstatus ilegal akibat penghapusan data STNK, dan memperpanjang usia pakai alat rumah tangga melalui klaim garansi tepat waktu. *Yang harus dibuktikan:* Rencana uji coba bersama komunitas keluarga/RT atau peritel elektronik lokal.
- **Penyampaian & UX (10%):** Bukti langsung di panggung bahwa data NIK tidak pernah keluar perangkat dan antarmuka kalender keluarga yang bersih. *Yang harus dibuktikan:* Kesederhanaan alur bagi anggota keluarga berusia lanjut maupun muda.

---

## RINGKASAN PERBANDINGAN 5 IDE BARU DAILY LIVING

| Atribut Utama | 1. DayaJaga AI | 2. SewaTilik AI | 3. KulkasTepat AI | 4. RawatRoda AI | 5. ArsipRumah AI |
|---|---|---|---|---|---|
| **Fokus Masalah Harian** | Token listrik PLN prabayar & anomali beban rumah/kos | Kontrak sewa kos/kontrakan & bukti kondisi deposit | Limbah bahan pangan pasar/kulkas & keamanan sisa makanan | Odometer servis preventif motor & cek kewajaran nota bengkel | Masa berlaku STNK, PBB, SIM, & garansi aset keluarga |
| **Target Pengguna Utama** | Rumah tangga prabayar, UMKM rumahan, penghuni kos | Mahasiswa rantau & pekerja pengontrak hunian | Keluarga urban-suburban & anak kos yang memasak | Pengemudi ojol, kurir paket, & pekerja lapangan | Keluarga sibuk & generasi sandwich pengurus aset orang tua |
| **Kanal & Model AI** | PWA + `Gemini 2.5 Flash-Lite` | PWA + `Gemini 2.5 Flash` & `Flash-Lite` | PWA + `Gemini 2.5 Flash-Lite` + `gpt-4o-mini-transcribe` | PWA (+ opsi WA) + `Gemini 2.5 Flash-Lite` | PWA + `Gemini 2.5 Flash-Lite` |
| **Mesin Deterministik Inti** | Kalkulator laju kWh/hari & profil watt | Pembanding aturan KUHPerdata Buku III & hash SHA-256 | Tabel batas hari simpan aman (~4°C) & blokir resep basi | Interval km pabrikan & katalog harga part terkurasi | Kalender H-30/H-7/H-1 & tabel syarat dokumen resmi |
| **Mekanisme HCAI / Tolak Bawaan** | Tolak tebak angka LCD buram; tidak memutus arus | Bukan nasihat hukum resmi; rujuk LBH bila sengketa kompleks | Blokir bahan lewat batas aman ("Buang Jika Ragu") | Tolak tunda servis jika gejala rem/bocor kritis; anti-fitnah | Redaksi piksel NIK di browser; bukan kanal bayar resmi |
| **Harga & COGS/Bulan `[ASUMSI]`** | Rp 15.000/bln (COGS Rp 4.125; Margin 72,5%) | Rp 19.000/kontrak (COGS Rp 6.097; Margin 67,9%) | Rp 19.000/bln (COGS Rp 5.218; Margin 72,5%) | Rp 15.000/bln (COGS Rp 5.612; Margin 62,6%) | Rp 25.000/bln (COGS Rp 7.648; Margin 69,4%) |

---
*Catatan Akhir Kepatuhan `AGENT.md`: Seluruh angka proyeksi biaya, margin kotor sebelum CAC, latensi target, dan persona dalam dokumen ini berstatus `[ASUMSI]`, `[TARGET]`, atau `[HIPOTESIS]` dan wajib diverifikasi melalui uji pengguna nyata serta tolok ukur teknis sebelum pengajuan proposal final.*
