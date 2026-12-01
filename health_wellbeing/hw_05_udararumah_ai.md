# HW-05 — UdaraRumah AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing (Versi Remediasi)

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Folder:** [Master Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | [Log Audit & Remediasi](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)  
**Status Dokumen:** Diremediasi dari temuan audit `plan2/pengujian/02_uji_health_wellbeing.md` (migrasi `Gemini 2.0 Flash` mati -> **`Gemini 3.5 Flash-Lite`**, normalisasi kurs BI `Rp 18.392/USD`, perluasan triase MTBS wajib untuk **fase kritis DBD afebris hari ke-3–5 & hitung napas cepat balita**, kewajiban ***client-side face/person blur* aktif sejak MVP**, sinkronisasi klip audio lokal di arsitektur, serta penajaman nilai VLM ke deteksi wadah tersembunyi & verifikasi *Before-After* mingguan kader Jumantik).

---

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **UdaraRumah AI**
- **Tagline:** *Inspektor Titik Sarang Nyamuk Tersembunyi & Risiko Lingkungan Rumah Tangga dengan Triase MTBS dan Verifikasi Kader Jumantik*
- **Ringkasan:** **UdaraRumah AI** adalah asisten pencegahan lingkungan rumah tangga dan pendamping kader **1 Rumah 1 Jumantik** yang difokuskan pada dua ancaman musiman-endemik Indonesia: **Demam Berdarah Dengue (DBD)** dan **ISPA balita**. Sebelum fitur kamera terbuka, sistem menjalankan **triase klinis MTBS deterministik** yang mencakup riwayat demam 7 hari terakhir (termasuk kewaspadaan **fase kritis DBD saat demam baru turun pada hari ke-3–5**), nyeri perut/muntah terus-menerus, dan hitungan napas cepat balita—jika ada indikasi akut, sistem melakukan *Reject-by-Default* dan langsung merujuk ke Puskesmas/IGD. Untuk rumah yang bebas gejala akut, foto teras/dapur/kamar mandi diproses lewat ***client-side face/person blur* di perangkat lebih dahulu** sebelum VLM menandai benda penampung air hujan tersembunyi atau hambatan sirkulasi tata ruang serta memverifikasi bukti foto perbaikan **Sebelum vs Sesudah** secara berkala bagi kader Jumantik, dengan penegasan jujur bahwa kamera tidak dapat mendeteksi jentik mikroskopis maupun PM2.5.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data Kementerian Kesehatan RI hingga minggu ke-43 (Oktober) tahun **2024 mencatat 210.644 kasus DBD dengan 1.239 kematian** di Indonesia, menjadikan Indonesia penyumbang kasus dengue tertinggi di ASEAN `[TERVERIFIKASI: Kemenkes RI, 2024]`.
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi ISPA nasional pada semua kelompok umur tercatat sebesar **23,5%** dan khususnya pada kelompok **balita mencapai 34,2%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`. Melalui pedoman **Manajemen Terpadu Balita Sakit (MTBS)**, Kemenkes RI menggarisbawahi bahwa faktor risiko rumah tangga utama kerentanan ISPA balita meliputi **paparan asap rokok di dalam rumah, ventilasi kurang, kepadatan hunian, status gizi, dan kelengkapan imunisasi** `[TERVERIFIKASI: Kemenkes RI, Pedoman MTBS]`.
  - Di lapangan, warga dan kader Jumantik sering melewatkan wadah penampung air hujan tersembunyi (tatakan dispenser, talang, kaleng/pot di sudut teras) serta kesulitan memverifikasi bukti tindak lanjut 3M Plus mingguan pada siklus nyamuk 7–10 hari (`[HIPOTESIS LAPANGAN]`).
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kasus DBD dan episode berulang ISPA balita tetap tinggi meski penyuluhan PHBS/3M sering dilakukan? -> Karena wadah genangan tersembunyi dan sumber polusi udara dalam ruang terus bertahan di sela rutinitas rumah padat.
  2. *Why 2:* Mengapa penghuni rumah tidak membersihkan titik risiko tersebut sebelum ada yang sakit? -> Karena penyuluhan umum tidak menunjuk objek spesifik di tata ruang mereka sendiri, dan keterbatasan rumah kontrakan membuat warga tidak tahu aksi murah non-renovasi.
  3. *Why 3:* Mengapa kader Jumantik tidak dapat memeriksa dan memverifikasi ulang seluruh rumah tiap pekan? -> Karena keterbatasan jumlah kader aktif, keengganan warga menerima pemeriksaan langsung ke ruang privat, serta buku centang kertas yang mudah dimanipulasi (*self-report* asal centang) (`[ASUMSI]`).
  4. *Why 4:* Mengapa warga tidak membeli sensor PM2.5 atau mengandalkan *fogging* saja? -> Sensor PM2.5 terlalu mahal, sementara *fogging* hanya membunuh nyamuk dewasa tanpa membasmi larva di wadah air.
  5. *Why 5 (Akar Sistemik):* Dibutuhkan mekanisme inspeksi dan verifikasi *Before-After* yang jujur akan batas fisika optiknya, memisahkan tegas triase kegawatan medis MTBS/DBD fase kritis di pintu depan, serta melindungi privasi foto interior warga.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Wati (31 tahun), ibu dengan anak balita usia 2 tahun tinggal di kontrakan padat Kota Bandung dengan ruang terbatas, satu jendela samping gang, dan area cuci/teras sempit berisi ember serta pot tanaman.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Pak Dedi (45 tahun), koordinator kader Jumantik tingkat RW yang membutuhkan bukti perbaikan *Before-After* titik berisiko di teras/kamar mandi warga tanpa harus mengetuk pintu satu per satu setiap minggu.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik UdaraRumah AI |
|---|---|---|---|
| **Kartu Centang Kertas 1 Rumah 1 Jumantik** | Murah, sudah dikenal kader | Mudah hilang/basah, warga sering mencentang "bebas jentik" tanpa bukti pemeriksaan titik tersembunyi | Memfokuskan foto pada sudut teras/dapur untuk menemukan penampung air tersembunyi + bukti *Before-After* terstruktur |
| **Daftar Pertanyaan Checklist Gambar Statis (Non-AI)** | Biaya token Rp 0, nol privasi cloud | Hanya mengecek hal yang disadari pengguna (mis. "apakah bak ditutup?"); sering gagal mendeteksi wadah kecil tak terduga di latar teras/gudang | VLM secara khusus memindai benda penampung air tak disadari di latar foto & mengekstrak hambatan tata ruang spesifik untuk aksi non-renovasi |
| **Fogging Nyamuk Massal & Air Purifier** | Penanganan gejala dewasa / udara kamar berbiaya tinggi | Fogging tidak membasmi jentik; air purifier & sensor PM2.5 mahal bagi penghuni kontrakan | Mendorong aksi PSN 3M Plus dan manajemen asap/ventilasi praktis seharga Rp 0–10rb tanpa renovasi tembok kontrakan |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Gerbang Triase Klinis MTBS & Kewaspadaan DBD Fase Kritis (Wajib di Layar Pertama):** Sebelum kamera terbuka, pengguna wajib menjawab skrining deterministik yang mencakup: (a) **"Apakah ada anggota keluarga/balita yang mengalami demam dalam 7 hari terakhir—termasuk jika hari ini demamnya baru turun?"** + tanda bahaya syok DBD (nyeri perut hebat, muntah terus-menerus, lemas/gelisah, bintik merah/mimisan); serta (b) **"Apakah balita tampak napas cepat (berdasar kelompok usia MTBS), ada tarikan dinding dada, tidak mau minum, atau kejang?"**. Jika **Ya**, sistem **menolak (*Reject-by-Default*)** masuk ke inspeksi rumah dan langsung menampilkan rujukan Puskesmas (alur MTBS) / IGD terdekat.
  2. **Deteksi *Face/Person Blur* Lokal + Pemindaian Titik Tersembunyi & Verifikasi *Before-After*:** Untuk rumah bebas gejala akut, kamera dilengkapi ***client-side face/person blur* aktif sejak MVP** (plus konfirmasi pratinjau tanpa wajah manusia/anak sebelum unggah). Warga memotret area luar/teras/dapur/kamar mandi untuk mendeteksi wadah penampung air hujan tersembunyi dan hambatan sirkulasi tata ruang, lalu mesin **deterministik** menyusun aksi murah yang realistis bagi **penghuni kontrakan** (menutup/membalik wadah, memasang kasa/kelambu, menggeser lemari penutup lubang angin, dan edukasi zona bebas asap rokok rumah tangga alih-alih perintah membobol tembok). Siklus tindak lanjut memakai **kartu centang mingguan (7 hari)** selaras siklus hidup nyamuk dan **2× verifikasi foto *Before-After*** penutupan/pembersihan wadah bagi kader Jumantik.
- **Prinsip HCAI, Kejujuran Batas Fisika & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** UdaraRumah AI menegaskan di layar utama bahwa sistem **bukan alat diagnosis medis dan bukan pengganti dokter, tenaga kesehatan Puskesmas (alur MTBS), ataupun petugas kesling**.
  - **Anti-Safe-Room Theater & Anti-Pseudoscience:** Sistem melarang keras label "Rumah Aman / Bebas Jentik / Udara Bersih". Kamera dinyatakan secara terbuka **tidak bisa melihat jentik mikroskopis di air gelap, tidak bisa mengukur PM2.5/CO, dan tidak bisa menilai udara di ruangan yang tidak difoto**. Hasil selalu berbunyi *"Titik yang perlu dicek manual dengan senter dan perbaikan mingguan"*.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* **`Gemini 3.5 Flash-Lite`** *(menggantikan seri `2.0 Flash` yang dimatikan Google per 1 Juni 2026)* untuk ekstraksi objek makroskopis pada 4 foto area rumah (wadah penampung air tersembunyi di teras/talang/dapur, sumbatan ventilasi, tanda kelembapan permukaan) dan verifikasi foto *Before-After* penutupan wadah.
  - *Deterministik:* (a) Pohon triase klinis MTBS & kewaspadaan DBD fase kritis afebris; (b) Mesin skor prioritas aksi murah non-renovasi; (c) Penjadwal **siklus mingguan 7 hari** selaras siklus hidup nyamuk (kombinasi pengingat WhatsApp/checklist mingguan + 2 foto verifikasi *Before-After*); (d) **Klip audio lokal statis pre-recorded** untuk membacakan instruksi singkat triase darurat dan panduan senter manual secara luring (*tanpa TTS cloud*).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Jawaban kuesioner triase + 3–4 foto sudut rumah/teras.
  2. *Titik Pertama & Redaksi Wajib di Perangkat:* Sebelum tombol unggah diizinkan mengirim payload, detektor wajah/orang berbasis **MediaPipe/BlazeFace lokal di peramban** memburamkan otomatis wajah manusia yang tak sengaja tertangkap bingkai, disertai konfirmasi visual pengguna bahwa tidak ada anak/penghuni maupun dokumen pribadi di foto. Foto yang lolos pratinjau dikirim melalui HTTPS/TLS ke backend Indonesia lalu ke API `Gemini 3.5 Flash-Lite` (transfer lintas negara Pasal 56 UU PDP). *Kejujuran teknis:* interior ruangan rumah tetap keluar ke penyedia VLM agar ekstraksi objek berjalan, dan langsung dihapus dari server setelah daftar aksi/status *Before-After* terbentuk.
  3. *Consent & Retensi:* Persetujuan eksplisit kepala rumah tangga/pengguna; pembagian laporan ke kader Jumantik RW bersifat *opt-in* terpisah agar tidak menjadi pengawasan paksa.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Fase Kritis DBD Afebris (Demam Turun Hari ke-3–5):* **Pencegahan:** Pertanyaan triase wajib menanyakan riwayat demam **7 hari terakhir** (bukan hanya "sedang demam saat ini") beserta tanda bahaya syok dan hitung napas cepat MTBS sebelum kamera dapat dibuka.
  - *Selection Bias Foto & Ilusi Aman:* Warga hanya memotret sudut yang bersih. **Pencegahan:** Melarang frasa "Rumah Bebas Jentik/Aman", mewajibkan pengecekan manual dengan senter pada tatakan kulkas/dispenser yang gelap, serta memakai verifikasi *Before-After* untuk titik berisiko yang ditemukan.
  - *Rencana Evaluasi Keselamatan:* Validasi daftar tilik, aturan MTBS, dan kelayakan aksi kontrakan sempit oleh **dokter Puskesmas (penanggung jawab DBD/MTBS) & ahli kesling** terhadap 60 foto ruangan/teras sintetis (terang, gelap, sempit) untuk mengukur *precision*, *recall*, dan *confusion matrix* deteksi wadah air/ventilasi serta sensitivitas (*recall*) 100% skenario simulasi demam/syok/napas cepat agar seluruh kasus akut masuk jalur rujukan `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Triase Gejala MTBS Awal (lokal):* Aturan deterministik (<5 ms p50 / 15 ms p95) + klip audio peringatan lokal (<20 ms) — sepenuhnya luring.
  - *Jalur Inspeksi 4 Foto Rumah:* *Client-side face/person blur* lokal (60 ms p50 / 130 ms p95) + unggah 4 foto terkompresi & jaringan (800 ms / 2.200 ms) + VLM **`Gemini 3.5 Flash-Lite`** (1.500 ms / 3.400 ms) + mesin aksi deterministik (10 ms / 30 ms) + render kartu aksi & klip audio lokal (50 ms / 120 ms) = **Total ~2.420 ms p50 / ~5.880 ms p95**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - **`Gemini 3.5 Flash-Lite`:** `$0,30 / 1 juta input`, `$2,50 / 1 juta output` *(pengganti aktif seri `2.0 Flash` yang telah dimatikan Google per 1 Juni 2026)* `[TERVERIFIKASI per 2026-12-01]`.
  - **`gpt-4o-mini`:** `$0,15 / 1 juta input`, `$0,60 / 1 juta output` (opsional penyusunan ringkasan kader).
  - **Audio Keluaran:** Klip audio lokal statis pre-recorded (`Rp 0`, luring).
  - **Kurs Acuan:** Kurs tengah BI per `2026-12-01` = **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Triase MTBS & fase kritis DBD afebris + klip audio lokal statis | **LIVE** | Mesin aturan deterministik lokal + audio luring |
| *Client-side face/person blur* aktif di browser (MediaPipe/BlazeFace) | **LIVE** | Berjalan lokal di peramban sebelum gambar diunggah |
| Pemindaian 4 foto & verifikasi *Before-After* via **`Gemini 3.5 Flash-Lite`** | **LIVE (dengan Fallback)** | Berjalan live untuk foto uji teras/wadah air; fallback cache JSON lokal bila Wi-Fi aula mati |
| Penjadwal siklus nyamuk 7 hari + dasbor Jumantik mock WhatsApp | **LIVE / SIMULASI** | SQLite lokal + panel pratinjau mock WhatsApp |
| Integrasi pelaporan surveilans Dinkes / Kemenkes | **ROADMAP** | Membutuhkan perizinan & integrasi daerah pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri menyaksikan dua pembuktian berturut-turut: (1) saat disimulasikan anak demam 3 hari yang *panasnya baru turun pagi ini dan tampak lemas*, sistem langsung memblokir kamera dan merujuk ke Puskesmas/IGD; (2) pada skenario rumah sehat, foto teras dengan wajah orang di latar otomatis ter-blur di browser sebelum dikirim, lalu VLM menandai tatakan pot tersembunyi dan memverifikasi foto *Before-After* penutupannya untuk kader Jumantik.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2G / B2B2C Komunitas** melalui kontrak program pencegahan DBD/ISPA Dinas Kesehatan, Dana Desa/Kelurahan untuk kader Jumantik, atau program CSR/asuransi mikro kesehatan menjelang musim hujan. Asumsi harga: **`Rp 10.000 / rumah tangga / bulan`** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Rumah Tangga / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 1 inspeksi lengkap 4 foto (`Gemini 3.5 Flash-Lite`: `~6.000 in, 1.200 out` = `$0,0048`) + 2 foto verifikasi *Before-After* tindak lanjut mingguan (`~6.000 in, 2.000 out` = `$0,0068`) = **`$0,0116 × Rp 18.392 ≈ Rp 213 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (3 pengingat mingguan siklus 7 hari kuras/tutup wadah via WhatsApp Utility Indonesia):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `3 × Rp 395,88` = **`Rp 1.188 / bulan`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `3 × Rp 510,38` = **`Rp 1.531 / bulan`**.
  - *Biaya Hosting & Penyimpanan:* **`Rp 1.000 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan Kader:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Ahli Kesling & Edukasi:* **`Rp 1.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 213 + Rp 1.188 + Rp 1.000 + Rp 1.200 + Rp 1.000` = **`Rp 4.601 / rumah tangga / bulan`**.
    - Skenario B (WA USD): `Rp 213 + Rp 1.531 + Rp 1.000 + Rp 1.200 + Rp 1.000` = **`Rp 4.944 / rumah tangga / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(10.000 − 213) / 10.000` = **`97,9%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`54,0%`** (Skenario A WA IDR) atau **`50,6%`** (Skenario B WA USD).
  - *Catatan CAC & Churn:* Penjualan lewat kelurahan/CSR memangkas CAC per rumah tangga dibanding pemasaran B2C; menjaga keterlibatan warga pada siklus 7 hari dilakukan lewat checklist 1-ketuk mingguan dan verifikasi *Before-After* singkat agar tidak menimbulkan kejenuhan foto berulang.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.3** (pengendalian penyakit menular tropis DBD) dan **SDG 11.1** (lingkungan permukiman sehat bagi keluarga rentan).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menggandengkan dua penyakit endemik-musiman utama (210.644 kasus DBD hingga Okt 2024 dan 34,2% ISPA balita SKI 2023) dengan solusi pencegahan murah yang menyesuaikan keterbatasan rumah kontrakan padat.
- **2. Inovasi & Kualitas Solusi (20%):** Menjawab kritik "cukup pakai checklist kertas" dengan memfokuskan VLM pada deteksi objek penampung air tersembunyi di luar kesadaran warga serta bukti foto *Before-After* untuk kader Jumantik.
- **3. Rancangan Implementasi AI (20%):** Menggunakan model aktif `Gemini 3.5 Flash-Lite`, mewajibkan *client-side face/person blur* sejak MVP, menutup celah triase DBD fase kritis afebris, dan jujur atas batas kamera terhadap jentik/PM2.5. *Yang harus dibuktikan ke juri:* uji akurasi 60 foto ruangan/teras dan sensitivitas penuh triase MTBS.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Transparan atas kurs BI `Rp 18.392/USD` dan sensitivitas biaya WA (`Rp 395,88` vs `Rp 510,38`), menjaga margin **`50,6%–54,0%`**. *Yang harus dibuktikan:* kesediaan kader Jumantik RW/CSR membiayai paket musiman.
- **5. Potensi Dampak Transformasional (15%):** Memperkuat efektivitas program 1 Rumah 1 Jumantik dengan bukti visual ringan tanpa perangkat sensor mahal.
- **6. Kualitas Penyampaian & UX (10%):** Alur demo panggung yang tegas menunjukkan triase penolakan DBD fase kritis, blur wajah otomatis di browser, dan aksi 3M Plus non-renovasi.
