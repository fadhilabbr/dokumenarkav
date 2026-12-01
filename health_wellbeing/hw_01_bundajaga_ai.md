# HW-01 — BundaJaga AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing (Versi Remediasi)

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Folder:** [Master Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | [Log Audit & Remediasi](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)  
**Status Dokumen:** Diremediasi dari temuan audit `plan2/pengujian/02_uji_health_wellbeing.md` (migrasi ke `Gemini 3.5 Flash-Lite`, normalisasi kurs BI `Rp 18.392/USD`, penutupan celah *false reassurance* preeklamsia atipikal, perintah keras langsung ke PONED/119 tanpa tunggu bidan, dan *onboarding* Buku KIA di Puskesmas/ANC).

---

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **BundaJaga AI**
- **Tagline:** *Pendamping Pemantauan Tanda Bahaya Kehamilan Risiko Tinggi & Masa Nifas 42 Hari Berbasis Buku KIA Terverifikasi Bidan*
- **Ringkasan:** **BundaJaga AI** adalah sistem pendamping keselamatan maternal berbasis PWA ringan dan pengingat selektif WhatsApp yang membantu ibu hamil risiko tinggi, ibu pasca-persalinan (masa nifas 42 hari), serta suami/keluarga memantau tanda bahaya kebidanan di rumah berdasarkan catatan Buku KIA (Buku Pink) yang dipindai dan dikonfirmasi bersama bidan saat kunjungan ANC. Untuk mencegah celah *false reassurance*, evaluasi tanda bahaya Merah/Kuning/Hijau **tidak pernah menggunakan klasifikasi bebas LLM pada keluhan suara**; jalur triase menggunakan kuesioner visual tertutup berpasangan audio lokal statis serta kamus idiom keluhan lokal deterministik standar Kemenkes, sedangkan suara keluhan hanya ditranskrip sebagai catatan naratif tambahan bagi bidan. Ketika terdeteksi *red flag* (seperti nyeri ulu hati, pandangan kabur, bengkak mendadak, gerakan janin berkurang, atau perdarahan nifas berat), sistem langsung memunculkan instruksi keras menuju IGD/PONED/119 tanpa menunggu balasan bidan.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data program Kesehatan Keluarga Kementerian Kesehatan RI mencatat jumlah kematian ibu di Indonesia mencapai **4.482 kasus pada tahun 2023** dan **4.151 kasus pada tahun 2024** `[TERVERIFIKASI: Kemenkes RI, 2023/2024]`, dengan **perdarahan obstetrik (955 kasus pada 2024)** dan **hipertensi dalam kehamilan/preeklamsia** sebagai penyebab dominan `[TERVERIFIKASI: Kemenkes RI, 2024]`.
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, sebesar **27,7% ibu hamil mengalami anemia**, sekitar **17% berisiko Kurang Energi Kronik (KEK)**, dan kepatuhan konsumsi Tablet Tambah Darah (TTD) sesuai rekomendasi baru mencapai **44,2%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Sebagian besar kehamilan dan pemulihan pasca-persalinan berlangsung di rumah di antara jadwal kontrol bulanan. Banyak keluarga tidak mengenali perbedaan antara keluhan kehamilan normal (misalnya kaki pegal ringan) dan gejala darurat preeklamsia atau komplikasi nifas (misalnya nyeri ulu hati yang disalahartikan sebagai sakit maag, pandangan kabur, atau perdarahan berlebih) `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kasus komplikasi preeklamsia dan perdarahan nifas masih sering terlambat ditangani di IGD/PONED? -> Karena ibu dan keluarga baru berangkat ke fasilitas kesehatan setelah kondisi memburuk atau kejang/syok terjadi.
  2. *Why 2:* Mengapa keluarga terlambat mengenali perburukan kondisi di rumah? -> Karena informasi tanda bahaya di Buku KIA tertulis padat dalam teks statis, dan gejala atipikal (seperti nyeri epigastrium preeklamsia yang terasa seperti maag) kerap dianggap ringan.
  3. *Why 3:* Mengapa keluarga sering menunda berangkat ke IGD pada malam hari? -> Karena takut dianggap merepotkan untuk keluhan yang dikira sepele, atau menunggu saran pesan/telepon dari bidan desa hingga pagi (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa bidan desa sulit memantau puluhan ibu hamil risiko tinggi secara proaktif di antara jadwal ANC? -> Karena pencatatan kohort masih terfragmentasi di buku fisik/e-Kohort Puskesmas dan tidak ada jalur penyaringan keluhan harian yang terhubung dengan profil risiko Buku KIA (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada jembatan harian berambang keselamatan ketat antara catatan Buku KIA yang sudah dipegang ibu dengan keputusan cepat keluarga untuk langsung mengakses PONED/IGD serta ringkasan terstruktur di jam kerja bidan.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Sari (29 tahun), hamil anak kedua usia kandungan 31 minggu di Kabupaten Bandung Barat, tercatat memiliki riwayat tekanan darah perbatasan pada kunjungan Puskesmas terakhir. Suaminya, Pak Dani (32 tahun), bekerja sebagai buruh harian lepas hingga sore. Ibu Sari memiliki ponsel Android kelas pemula dan Buku KIA fisik.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bidan Ratna (36 tahun), bidan koordinator desa yang membawahi 1 wilayah kerja dengan beban puluhan ibu hamil aktif dan pencatatan kohort rutin di e-Kohort.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik BundaJaga AI |
|---|---|---|---|
| **Buku KIA Fisik (Buku Pink Kemenkes)** | Gratis, standar resmi nasional, memuat grafik & tanda bahaya lengkap | Bersifat pasif; tidak mengingatkan minum TTD, tidak menyaring keluhan interaktif saat malam hari, tulisan kecil | Mengubah data kunjungan Buku KIA terverifikasi bidan menjadi pengingat aktif harian dan penyaring gejala terpandu |
| **Grup WhatsApp Ibu Hamil / Kelas Ibu Hamil Puskesmas** | Hangat, berbasis komunitas nyata, gratis | Pesan keluhan tenggelam dalam obrolan umum; berisiko saran keliru dari sesama anggota non-nakes | Memberi jalur privat terstruktur berstandar aturan Buku KIA dengan perintah tegas langsung ke PONED/119 bila ada *red flag* |
| **Aplikasi Kehamilan Komersial (misal HaloBumil/Teman Bumil)** | Konten artikel lengkap, kalender janin visual | Umumnya berfokus pada artikel umum kelas menengah urban, berisiko membebani memori HP, minim integrasi profil risiko bidan desa | Berjalan sebagai PWA ringan tanpa unduh aplikasi besar, terikat pada profil risiko spesifik pengguna dari Buku KIA |
| **Catatan Kertas + Alarm Ponsel Biasa** | Sederhana, tidak butuh koneksi | Hanya pengingat waktu statis, tidak paham konteks usia kehamilan/nifas maupun eskalasi tanda bahaya | Menggabungkan jadwal pengingat dengan penyaring tanda bahaya deterministik + kamus idiom lokal |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Onboarding Terstruktur Bersama Bidan di Puskesmas/Posyandu (*Human-Verified Source of Truth*):** Agar ibu hamil tidak terbebani melakukan *crop/mask* sendirian saat cemas, pemindaian halaman ringkasan Buku KIA dilakukan saat kunjungan ANC bersama bidan/kader memakai panduan bingkai (*viewfinder template*) agar kolom Nama/NIK tidak terpotong ke cloud, lalu **wajib dikonfirmasi secara eksplisit oleh bidan** (dengan fallback input manual jika tulisan tangan buram).
  2. **Check-in Tertutup Berpasangan Audio Lokal + Catatan Suara Tambahan:** Untuk keselamatan klinis mutlak, triase harian dijalankan lewat **tombol visual tertutup berpasangan klip audio statis lokal** (misal pilihan keluhan: *"Sakit kepala hebat"*, *"Pandangan kabur"*, *"Nyeri ulu hati / perih lambung atas"*, *"Bengkak wajah/tangan mendadak"*, *"Gerakan janin berkurang"*, *"Perdarahan/demam nifas"*). Ibu juga dapat merekam catatan suara opsional (maks 20 detik) yang ditranskrip sebagai catatan naratif bagi bidan dan dicocokkan terhadap **kamus sinonim idiom lokal deterministik** (misal *"ulu hati"*, *"maag"*, *"kunang-kunang"*), **bukan** diringkas bebas oleh LLM untuk menentukan aman/tidak.
  3. **Eskalasi Darurat Tanpa Ilusi Tunggu Balasan Bidan:** Jika aturan deterministik memicu status **Merah**, layar langsung mengeluarkan alarm suara lokal + instruksi keras: **"JANGAN TUNGGU BALASAN CHAT BIDAN — SEGERA BERANGKAT KE PUSKESMAS PONED / IGD RS / HUBUNGI 119"** beserta tombol panggilan cepat dan ringkasan SBAR siap tunjuk ke petugas IGD (sementara rekap non-darurat dikirim terjadwal di jam kerja bidan atau dapat diekspor ke e-Kohort).
- **Prinsip HCAI & Keselamatan Klinis:**
  - **High Automation + High Human Control:** AI hanya membantu ekstraksi awal catatan cetak/tulisan Buku KIA dan transkripsi catatan suara tambahan; aturan keselamatan sepenuhnya deterministik dan keputusan rujukan darurat dipegang keluarga + faskes.
  - **Reject-by-Default & Disclaimer Non-Diagnosis:** Setiap layar dan klip audio menampilkan keterangan *"Bukan alat diagnosis medis dan bukan pengganti bidan atau dokter"*. Sistem **tidak pernah** menyatakan gejala aman ("Hijau") bila ada keluhan nyeri/pusing pada ibu dengan riwayat hipertensi, dan menolak menebak angka Buku KIA yang buram.
  - **Batasan Pengukuran Fisik:** BundaJaga AI **tidak** mengklaim dapat mengukur tekanan darah atau kadar hemoglobin dari kamera ponsel. Angka tekanan darah hanya dicatat jika diukur dengan tensimeter fisik terkalibrasi.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) untuk mengekstrak kolom teks cetak/tulisan pada foto halaman Buku KIA saat *onboarding* bersama bidan; (b) **`gpt-4o-mini-transcribe`** untuk transkripsi catatan suara opsional ibu (maks 20 detik) menjadi teks naratif untuk bidan; (c) **`gpt-4o-mini`** (Structured Output) hanya untuk merapikan format teks ringkasan SBAR naratif dari catatan yang sudah melalui gerbang aturan—**tidak pernah digunakan untuk memutuskan atau menurunkan tingkat triase merah/kuning/hijau**.
  - *Deterministik:* (a) Mesin triase tanda bahaya Kemenkes (Python *rule engine* + kamus sinonim idiom keluhan lokal terkurasi) yang memetakan kombinasi jawaban tombol tertutup, kata kunci idiom berisiko, dan riwayat ANC Buku KIA ke tingkat rujukan Hijau/Kuning/Merah; (b) **Klip audio statis lokal pre-recorded** (`.mp3`/`.ogg` di cache PWA) untuk memandu pertanyaan dan perintah darurat secara luring tanpa dependensi cloud TTS; (c) Penjadwal TTD & ekspor ringkasan e-Kohort/SBAR.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto halaman Buku KIA (dipandu bidan saat ANC dengan *viewfinder mask* menutup area Nama/NIK/alamat di sisi klien) atau rekaman suara naratif opsional dari perangkat ibu.
  2. *Titik Pertama & Redaksi:* Di perangkat (browser klien), bingkai *client-side crop/mask* menutup area identitas sebelum foto diunggah via HTTPS/TLS ke backend Indonesia dan diteruskan ke API `Gemini 3.5 Flash-Lite` (pemrosesan lintas negara ke infrastruktur Google Cloud sesuai Pasal 56 UU PDP). **Kejujuran teknis:** regex teks tidak dapat menyensor identitas di dalam piksel gambar mentah bila pengguna memotret di luar bingkai panduan; karena itu pratinjau masker wajib disetujui secara visual sebelum tombol unggah aktif.
  3. *Audio Suara Opsional:* Klip suara naratif dikirim melalui TLS ke endpoint `gpt-4o-mini-transcribe` (server luar negeri) sebelum teks hasil transkripsi disaring secara lokal—sehingga pengguna diperingatkan di awal agar tidak menyebut nama lengkap/NIK di dalam rekaman suara.
  4. *Consent & Penyimpanan:* Persetujuan eksplisit diperoleh dari **ibu sebagai subjek data** (Pasal 20 & data pribadi spesifik UU PDP). Riwayat log gejala disimpan terenkripsi dengan masa retensi terbatas (maks 90 hari pasca-nifas atau dapat dihapus instan oleh ibu). Sistem tidak mengklaim *"zero retention"*.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Tulisan Tangan Bidan Tidak Terbaca:* Pada foto Buku KIA tulisan tangan miring/pudar, OCR VLM rentan salah angka usia kehamilan atau tensi `[BELUM DIUJI PADA KORPUS BUKU KIA]`. **Pencegahan:** Karena *onboarding* dilakukan bersama bidan saat ANC, bidan memverifikasi langsung setiap angka kunci atau beralih ke input tombol/angka manual bila sistem menolak foto buram (*Reject-by-Default*).
  - *False Reassurance Gejala Atipikal (Misal Preeklamsia Terasa Seperti Maag):* **Pencegahan:** Jalur triase tidak lagi mengandalkan klasifikasi semantik bebas `gpt-4o-mini`. Tombol keluhan secara eksplisit menamakan `"Nyeri ulu hati / perih seperti maag yang tidak biasa"` dan kamus idiom deterministik langsung memicu eskalasi Kuning/Merah bila disertai riwayat hipertensi atau gejala penyerta.
  - *Rencana Evaluasi Keselamatan:* Wajib diaudit oleh **bidan koordinator & dokter Sp.OG validator ahli** pada minimal 100 skenario keluhan kebidanan sintetis (termasuk 30 kasus *red flag* preeklamsia atipikal/perdarahan/sepsis nifas, variasi dialek, dan 30 foto Buku KIA bervariasi pencahayaannya), mengukur *precision*, *recall*, dan *confusion matrix* dengan target *recall* tinggi pada kasus bahaya serta analisis kegagalan lengkap `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Check-in Tertutup & Triase Harian (tanpa catatan suara opsional):* Input tombol lokal + mesin aturan deterministik (5–15 ms) + putar klip audio statis lokal (<20 ms) = **~25–50 ms lokal (berjalan mulus 100% luring)**.
  - *Jalur Check-in dengan Catatan Suara Opsional (20 detik):* Unggah audio & jaringan (400 ms p50 / 1.100 ms p95) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + pencocokan kamus & mesin aturan (5 ms / 15 ms) + format SBAR `gpt-4o-mini` (550 ms / 1.200 ms) + render kartu & klip audio lokal (20 ms / 45 ms) = **Total ~1.575 ms p50 / ~3.760 ms p95**.
  - *Jalur Onboarding Foto Buku KIA:* Masking lokal (50 ms / 100 ms) + unggah & jaringan (500 ms / 1.500 ms) + VLM `Gemini 3.5 Flash-Lite` (1.100 ms / 2.600 ms) + render konfirmasi bidan (150 ms / 300 ms) = **Total ~1.800 ms p50 / ~4.500 ms p95**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - **`Gemini 3.5 Flash-Lite`:** `~$0,30 / 1 juta token input`, `~$2,50 / 1 juta token output` *(pengganti aktif seri `2.0 Flash` yang telah dimatikan Google per 1 Juni 2026)* `[TERVERIFIKASI per 2026-12-01]`.
  - **`gpt-4o-mini`:** `$0,15 / 1 juta input`, `$0,60 / 1 juta output`; **`gpt-4o-mini-transcribe`:** `~$0,003 / menit` `[TERVERIFIKASI per 2026-12-01]`.
  - **Audio Keluaran:** Klip audio lokal statis pre-recorded (`Rp 0`, luring).
  - **Kurs Acuan:** Kurs tengah BI per `2026-12-01` = **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA check-in tertutup + kamus idiom lokal + klip audio lokal statis | **LIVE** | Berjalan 100% di browser HP/laptop termasuk tanpa sinyal internet |
| *Viewfinder masking* di klien + ekstraksi sampel Buku KIA | **LIVE (dengan Fallback)** | Memanggil **`Gemini 3.5 Flash-Lite`** live; fallback ke JSON cache + input manual bila Wi-Fi aula kongesti |
| Mesin triase Kemenkes deterministik + layar instruksi PONED/119 | **LIVE** | Berjalan lokal di backend Python / browser tanpa bergantung internet |
| Pengingat selektif ke WhatsApp & ekspor CSV e-Kohort | **SIMULASI** | Ditampilkan via panel pratinjau mock WhatsApp & contoh file ekspor kohort |
| Validasi klinis resmi POGI / IBI / Kemenkes | **ROADMAP** | Wajib audit klinis Sp.OG & bidan sebelum uji lapangan nyata |

- **Daya Pikat Demo Panggung:** Juri menyaksikan bidan melakukan *onboarding* Buku KIA dengan *viewfinder masking* yang menutup kolom NIK di klien, lalu saat disimulasikan keluhan malam hari *"perih ulu hati seperti maag + mata agak buram"* pukul 22.00 WIB pada ibu berisiko hipertensi, sistem menolak menyebut aman, langsung membunyikan perintah suara lokal menuju PONED/119 (tanpa menunggu chat bidan), dan tetap bekerja meski Wi-Fi aula dimatikan.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Skema **B2G / B2B2C** kepada Dinas Kesehatan Daerah, Puskesmas BLUD, atau Klinik Pratama/Bidan Praktik Mandiri (paket manajemen kohort ibu hamil risiko tinggi: **`Rp 15.000 / ibu aktif / bulan`** `[ASUMSI]`, ibu tidak dipungut biaya). Jalur pelengkap: program CSR korporasi atau asuransi mikro kesehatan ibu-anak untuk menghindari ketergantungan penuh pada siklus APBD awal.
- **Unit Economics Jujur (per 1 Ibu Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 2 ekstraksi Buku KIA/lab (`Gemini 3.5 Flash-Lite` skema dasar `~2.000 in, 600 out = $0,0021`; catatan: apabila membutuhkan `4.000 in, 1.200 out` + 1× ulang foto buram, biayanya bertambah `~Rp 40–60/bulan`) + 15 menit audio opsional (`gpt-4o-mini-transcribe` = `$0,045`) + 30 ringkasan SBAR (`gpt-4o-mini`: `~30.000 in, 9.000 out` = `$0,0099`) = **`$0,0570 × Rp 18.392 ≈ Rp 1.048 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (8 pesan WhatsApp Utility kritis/bulan; check-in harian lewat PWA gratis):*
    - *Skenario A (Meta IDR Rate Card `Rp 356,65 + PPN 11% = Rp 395,88/pesan`):* `8 × Rp 395,88` = **`Rp 3.167 / bulan`**.
    - *Skenario B (Penagihan USD BSP `$0,0250 + PPN 11% = Rp 510,38/pesan`):* `8 × Rp 510,38` = **`Rp 4.083 / bulan`**.
  - *Biaya Hosting, DB & Bandwidth:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis & Audit Kepatuhan:* **`Rp 2.000 / bulan`** `[ASUMSI]` *(catatan: pada skala awal ratusan ibu, biaya review Sp.OG & audit keamanan UU PDP perlu ditopang anggaran tetap/CSR sebelum skala ribuan ibu tercapai)*.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 1.048 + Rp 3.167 + Rp 1.200 + Rp 1.500 + Rp 2.000` = **`Rp 8.915 / ibu / bulan`**.
    - Skenario B (WA USD): `Rp 1.048 + Rp 4.083 + Rp 1.200 + Rp 1.500 + Rp 2.000` = **`Rp 9.831 / ibu / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(15.000 − 1.048) / 15.000` = **`93,0%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`40,6%`** (Skenario A WA IDR) atau **`34,5%`** (Skenario B WA USD).
  - *Catatan CAC & Churn:* Penjualan B2G/Puskesmas memiliki siklus pengadaan panjang (3–9 bulan) dan CAC institusional awal yang tinggi; masa aktif per ibu alami ~10,5 bulan (9 bulan hamil + 42 hari nifas).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.1** (penurunan angka kematian ibu) dan **SDG 3.2** (pencegahan kematian neonatal akibat keterlambatan deteksi komplikasi) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat celah deteksi dini antara jadwal ANC bulanan dan krisis di rumah dengan data kematian ibu Kemenkes 2023–2024 dan SKI 2023, termasuk mengenali gejala atipikal yang sering disalahartikan sebagai masuk angin/maag.
- **2. Inovasi & Kualitas Solusi (20%):** Menjaga keselamatan dengan melarang LLM menentukan triase (kuesioner tertutup + kamus idiom lokal deterministik) serta langsung mengarahkan ke PONED/119 tanpa ilusi tunggu bidan.
- **3. Rancangan Implementasi AI (20%):** Menggunakan model aktif `Gemini 3.5 Flash-Lite`, klip audio lokal luring, serta *viewfinder masking* saat ANC. *Yang harus dibuktikan ke juri:* uji akurasi pembacaan tulisan tangan Buku KIA nyata dan validasi aturan triase bersama bidan/Sp.OG.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Transparan membedakan skenario tarif WA IDR vs USD pada kurs BI `Rp 18.392/USD` dan mengakui tipisnya margin (`34,5%–40,6%`) serta perlunya dukungan hibah/CSR pada fase pilot awal. *Yang harus dibuktikan:* kesediaan minimal 1 klinik/Puskesmas atau mitra CSR menguji tanpa membebani kerja bidan (ekspor e-Kohort).
- **5. Potensi Dampak Transformasional (15%):** Berpotensi mengurangi keterlambatan tahap pertama (keputusan keluarga berangkat ke faskes). *Yang harus dibuktikan:* hasil uji coba terbatas 20–30 skenario idiom keluhan bersama bidan nyata sebelum Preliminary.
- **6. Kualitas Penyampaian & UX (10%):** Antarmuka tombol besar berpasangan audio lokal untuk ibu hamil dalam kondisi cemas dan demo masking privasi yang jelas di panggung.
