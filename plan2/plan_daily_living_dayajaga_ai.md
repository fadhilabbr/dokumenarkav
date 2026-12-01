# DL-01 — DayaJaga AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Daily Living

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Daily Living  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Daily Living](file:///d:/projects_vsssl/ARKAVIDIA/plan2/02_ide_daily_living.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**DayaJaga AI** — *"Baca Meteran Token PLN Lewat Foto, Prediksi Habis Daya, dan Deteksi Boros Alat Rumah Sebelum Mati Lampu Tengah Malam."*

**Ringkasan:** DayaJaga AI adalah asisten pengelolaan listrik prabayar (*token* PLN) berbasis PWA (*Progressive Web App*) bagi rumah tangga, penghuni kos, dan pengelola kontrakan di Indonesia yang tidak memiliki perangkat keras *smart meter* mahal. Cukup dengan memotret layar LCD meteran prabayar PLN (sisa kWh) dan struk pembelian token, pengguna memperoleh pembacaan otomatis yang diteruskan ke mesin perhitungan deterministik untuk memprediksi sisa hari sebelum listrik padam, mendeteksi lonjakan laju konsumsi abnormal (seperti pompa air bocor terus-menerus atau karet pintu kulkas aus), serta mensimulasikan skenario penghematan dari label watt peralatan rumah tangga tanpa melakukan pemutusan arus otomatis yang berisiko.

---

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Pada tahun 2025, total pelanggan PLN mencapai **96,2 juta pelanggan**, dengan segmen rumah tangga mendominasi sebesar **87,40 juta pelanggan** (naik dari 84,66 juta pada 2024) `[TERVERIFIKASI: Publikasi data pelanggan PLN 2025 via segmennews.com/validnews.id; proporsi spesifik prabayar vs pascabayar tidak dirinci terpisah dalam ringkasan tersebut]`. Sebagian besar sambungan rumah tangga baru serta unit kos modern menggunakan meteran prabayar (token) untuk pengendalian pemakaian dan menghindari tunggakan `[ASUMSI: berdasar arah migrasi program sambungan baru PLN]`.
- **Friksi Harian Nyata:** Meteran token PLN hanya berbunyi *beep* saat sisa kWh sudah sangat kritis (umumnya di ambang batas kWh rendah di kotak meteran luar rumah). Bagi pekerja harian, penghuni kos, atau pemilik usaha rumahan (kulkas penyimpanan bahan makanan/ASI), suara alarm di luar pagar sering tidak terdengar saat tidur atau saat sedang berada di luar rumah. Akibatnya terjadi mati lampu mendadak di malam hari, makanan kulkas rusak, atau penghuni kos bertengkar soal siapa yang paling boros memakai AC/pemanas air.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa rumah tangga prabayar sering mengalami listrik padam mendadak atau tagihan token membengkak di luar dugaan?* Karena mereka tidak mengetahui laju konsumsi kWh harian riil dan kapan sisa kWh saat ini akan habis.
  2. *Mengapa mereka tidak mengetahui laju konsumsi harian riil?* Karena kotak meteran token berada di dinding luar tanpa riwayat grafik, dan aplikasi transaksi hanya mencatat riwayat pembelian rupiah token, bukan sisa kWh aktual di meteran.
  3. *Mengapa pengguna tidak memakai smart energy monitor / smart plug IoT?* Karena perangkat IoT terpasang pada MCB atau stopkontak memerlukan biaya perangkat keras ratusan ribu hingga jutaan rupiah per jalur dan keahlian teknisi listrik `[ASUMSI]`.
  4. *Mengapa keluhan "token cepat habis" sulit dilacak ke alat tertentu?* Karena pengguna awam tidak memahami konversi daya (Watt × jam pakai ÷ 1.000 = kWh) maupun gejala kebocoran daya alat rusak (seperti pompa air *jet pump* yang menyala berulang karena klep bocor).
  5. *Akar Masalah Sistemik:* Kesenjangan observabilitas energi antara layar meteran prabayar konvensional yang pasif dengan kebutuhan keputusan harian rumah tangga yang berpenghasilan pas-pasan `[HIPOTESIS]`.

---

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Ibu Ratna (38 tahun, Depok, Jawa Barat) `[HIPOTESIS]`:** Ibu rumah tangga dan penjual *frozen food* skala rumahan dari kulkas tambahan di rumah dengan daya 1.300 VA prabayar. Ia khawatir listrik padam saat tidur membuat stok jualannya mencair, sekaligus bingung mengapa pengeluaran token bulan ini melonjak Rp 150.000 dari biasanya.
- **Persona Hipotesis 2 — Dimas (23 tahun, Bandung, Jawa Barat) `[HIPOTESIS]`:** Karyawan muda yang berbagi satu meteran token 2.200 VA bersama 3 penghuni kontrakan lain, sering memicu perdebatan patungan token karena pemakaian AC dan *water heater* tidak merata.

| Aspek Perbandingan | Alternatif Non-AI: Mencatat Manual di Buku / Excel & Alarm Meteran | Alternatif Eksisting: Aplikasi Pembelian Token (PLN Mobile / E-Wallet) & Smart Plug | **DayaJaga AI** |
|---|---|---|---|
| **Biaya Perangkat Tambahan** | Rp 0 | Rp 0 (aplikasi) atau Rp 150.000–Rp 500.000+ per unit (*smart plug* / meteran Wi-Fi) `[ASUMSI]` | Rp 0 perangkat tambahan (cukup kamera ponsel) |
| **Mengetahui Sisa kWh Riil di Meteran** | Harus lihat langsung dan hitung manual | Aplikasi beli token **tidak membaca** sisa kWh aktual di meteran prabayar; *smart plug* hanya membaca 1 stopkontak | Foto layar meteran -> hitung sisa hari otomatis |
| **Deteksi Anomali Lonjakan Harian** | Sulit tanpa hitung selisih tanggal & jam | Tidak ada pada pembelian token biasa | Membandingkan laju kWh/hari antar-foto secara deterministik |
| **Kelebihan Alternatif vs DayaJaga** | Sangat andal bila disiplin mencatat | *Smart plug* mampu memantau *real-time* per detik tanpa perlu memotret manual | DayaJaga AI masih bergantung pada kebiasaan user memfoto meteran minimal 2–3 hari sekali |

---

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Rendah Friksi:**
  1. **Foto Layar Meteran (`2 detik`):** Pengguna memotret layar LCD meteran prabayar (angka kWh tersisa) saat lewat teras rumah atau saat hendak berangkat kerja.
  2. **Foto Struk Token & Label Alat (Opsional):** Saat isi token atau curiga alat boros, pengguna memotret struk pembelian (untuk menghitung tarif efektif setelah pajak PPJ/admin) dan stiker spesifikasi watt di belakang kulkas/pompa air/AC.
  3. **Kartu Konfirmasi Human-in-the-Loop:** Sistem menampilkan angka hasil baca OCR (misal `42,8 kWh`) secara besar dan meminta **konfirmasi 1-ketuk** atau koreksi cepat jika pantulan kaca meteran membuat satu digit keliru.
  4. **Dashboard Sisa Hari & Audit Anomali:** Sistem menampilkan estimasi rentang sisa hari (misal `4–5 hari lagi pada laju rata-rata 9,1 kWh/hari`), menandai bila laju naik signifikan dibanding minggu sebelumnya, dan menyediakan **Simulator "Matikan/Servis Alat"** berbasis hitungan watt deterministik.
- **Prinsip HCAI:**
  - *High Automation + High Human Control:* AI hanya membantu ekstraksi optik angka meteran dan ringkasan bahasa sederhana; pengguna tetap mengonfirmasi angka pembacaan dan memutuskan alat mana yang dimatikan atau diperiksa teknisinya.
  - *Anti-Black-Box & Reject-by-Default:* Jika foto meteran buram, terhalang refleksi kaca kotak meteran, atau tidak menampilkan kode angka yang terbaca jelas, sistem **menolak menebak** dan meminta pengguna memotret ulang atau memasukkan 4 digit angka secara manual. Sistem **tidak pernah** menjanjikan deteksi korsleting listrik yang membahayakan jiwa dari foto (hanya anomali laju konsumsi kWh).

---

## 5) Arsitektur AI & Aliran Data Ringkas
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

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Mobile Camera & Crop Box + Konfirmasi 1-Ketuk** | **Live** | Dibangun dengan Next.js/React PWA, berjalan langsung di ponsel/laptop demo. |
| **Ekstraksi Angka kWh Meteran & Label Watt Alat** | **Live** | Memanggil API `Gemini 2.5 Flash-Lite` dengan skema JSON ketat menggunakan 2–3 foto meteran uji nyata. |
| **Mesin Hitung Laju kWh, Sisa Hari & Deteksi Anomali** | **Live** | Sepenuhnya kode Python/TypeScript deterministik di backend/klien. |
| **Riwayat 30 Hari & Notifikasi Push/Telegram** | **Simulasi / Pre-seeded** | Data histori 30 hari di-*seed* lokal untuk memvisualisasikan grafik lonjakan pompa air bocor; notifikasi Web Push/Telegram disimulasikan di layar. |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Jika Wi-Fi aula putus, PWA menyimpan input manual 4 digit angka meteran di `IndexedDB` dan tetap menghitung proyeksi hari & simulator alat secara lokal (tanpa perlu internet). |

- **Daya Pikat Demo Panggung:** Juri diajak memotret langsung cetakan/layar foto meteran token PLN dan stiker kulkas, melihat sistem memfilter angka kWh vs nomor meter, langsung menghitung mundur sisa hari, lalu memicu simulasi *"Pompa air klep bocor (+4,5 kWh/hari)"* yang memberi rekomendasi pengecekan konkret.

---

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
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

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengangkat friksi listrik prabayar yang dialami puluhan juta rumah tangga PLN secara nyata, alih-alih membuat "smart home" yang menuntut penggantian meteran. *Yang harus dibuktikan ke juri:* Validasi cepat ke minimal 10 pengguna listrik token dan penghuni kos sebelum babak final tentang seberapa sering mereka lupa isi token atau bingung melacak boros listrik.
- **Inovasi & Kualitas Solusi (20%):** Menghilangkan ketergantungan perangkat IoT fisik dengan menggabungkan kamera ponsel + model termodinamika watt deterministik. *Yang harus dibuktikan:* Mengapa pendekatan foto berkala cukup akurat untuk mendeteksi lonjakan alat tanpa sensor *real-time*.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas antara OCR VLM dan perhitungan aritmatika kWh/hari + perlindungan nomor ID meteran. *Yang harus dibuktikan:* Akurasi pembacaan angka LCD 7-segmen pada kondisi pencahayaan redup/silau melalui uji *benchmark* 30–50 foto meteran nyata.
- **Kelayakan Bisnis (15%):** Menghindari jebakan biaya kanal WhatsApp pada segmen sensitif harga dengan memilih PWA + Web Push/Telegram dan menawarkan paket pemilik kos B2B2C. *Yang harus dibuktikan:* Kesediaan pemilik kos atau rumah tangga membayar Rp 15.000/bulan.
- **Potensi Dampak (15%):** Dampak langsung mencegah pemborosan biaya listrik keluarga berpenghasilan menengah-bawah dan kerusakan stok pangan/jualan akibat mati lampu mendadak. *Yang harus dibuktikan:* Estimasi penghematan realistis berdasar uji coba lapangan, bukan angka klaim.
- **Penyampaian & UX (10%):** Antarmuka ringkas berfokus pada satu tombol kamera dan visualisasi "Sisa Hari Aman" yang mudah dipahami. *Yang harus dibuktikan:* Kemudahan pakai bagi ibu rumah tangga/penghuni kos dalam waktu < 30 detik.
