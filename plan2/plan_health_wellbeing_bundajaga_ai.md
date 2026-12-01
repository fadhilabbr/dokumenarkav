# HW-01 — BundaJaga AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/plan2/03_ide_health_wellbeing.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **BundaJaga AI**
- **Tagline:** *Pendamping Pemantauan Tanda Bahaya Kehamilan Risiko Tinggi & Masa Nifas 42 Hari Berbasis Buku KIA untuk Ibu dan Bidan Desa*
- **Ringkasan:** **BundaJaga AI** adalah sistem pendamping keselamatan maternal berbasis web ringan dan pengingat selektif WhatsApp yang membantu ibu hamil risiko tinggi, ibu pasca-persalinan (masa nifas 42 hari), serta suami/keluarga memantau tanda bahaya kebidanan secara terstruktur berdasarkan catatan Buku KIA (Buku Pink) yang telah dikonfirmasi bidan saat kunjungan awal. Alih-alih memberikan nasihat medis otonom, sistem memadukan ekstraksi catatan kunjungan ANC (Antenatal Care) dari foto Buku KIA dengan mesin aturan klinis **deterministik** standar Kemenkes untuk menyaring keluhan harian (seperti nyeri ulu hati, pandangan kabur, bengkak mendadak, demam nifas, atau perdarahan berlebih), membunyikan peringatan dini untuk kepatuhan konsumsi Tablet Tambah Darah (TTD), dan secara otomatis memicu eskalasi rujukan satu-ketukan ke bidan desa atau Puskesmas PONED ketika muncul indikasi bahaya.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data program Kesehatan Keluarga Kementerian Kesehatan RI mencatat jumlah kematian ibu di Indonesia mencapai **4.482 kasus pada tahun 2023** dan **4.151 kasus pada tahun 2024** `[TERVERIFIKASI: Kemenkes RI, 2023/2024]`, dengan **perdarahan obstetrik (955 kasus pada 2024)** dan **hipertensi dalam kehamilan/preeklamsia** sebagai penyebab dominan `[TERVERIFIKASI: Kemenkes RI, 2024]`.
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, sebesar **27,7% ibu hamil mengalami anemia**, sekitar **17% berisiko Kurang Energi Kronik (KEK)**, dan kepatuhan konsumsi Tablet Tambah Darah (TTD) sesuai rekomendasi baru mencapai **44,2%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Sebagian besar kehamilan dan pemulihan pasca-persalinan berlangsung di rumah di antara jadwal kontrol bulanan. Banyak keluarga tidak mengenali perbedaan antara keluhan kehamilan normal (misalnya kaki pegal ringan) dan gejala darurat preeklamsia atau komplikasi nifas (misalnya sakit kepala hebat disertai pandangan kabur atau lokia berbau/perdarahan banyak) `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kasus komplikasi preeklamsia dan perdarahan nifas masih sering terlambat ditangani di IGD/PONED? → Karena ibu dan keluarga baru berangkat ke fasilitas kesehatan setelah kondisi memburuk atau kejang/syok terjadi.
  2. *Why 2:* Mengapa keluarga terlambat mengenali perburukan kondisi di rumah? → Karena informasi tanda bahaya di Buku KIA tertulis padat dalam bentuk teks statis yang jarang dibaca ulang saat gejala muncul malam hari.
  3. *Why 3:* Mengapa keluarga tidak langsung menghubungi bidan saat ragu di rumah? → Karena takut dianggap merepotkan untuk keluhan "sepele", atau sebaliknya mengandalkan saran grup pesan/orang tua agar ditunggu sampai pagi (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa bidan desa sulit memantau puluhan ibu hamil risiko tinggi secara proaktif di antara jadwal ANC? → Karena pencatatan kohort masih terfragmentasi di buku fisik dan tidak ada kanal penyaringan keluhan harian berisiko rendah-tinggi secara terstruktur (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada jembatan harian antara catatan medis Buku KIA yang sudah dipegang ibu dengan mesin penyaringan tanda bahaya berambang ketat yang menghubungkan keputusan keluarga di rumah kepada bidan/PONED secara cepat.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Sari (29 tahun), hamil anak kedua usia kandungan 31 minggu di Kabupaten Bandung Barat, tercatat memiliki riwayat tekanan darah perbatasan pada kunjungan Puskesmas terakhir. Suaminya, Pak Dani (32 tahun), bekerja sebagai buruh harian lepas hingga sore. Ibu Sari memiliki ponsel Android kelas pemula dan Buku KIA fisik.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bidan Ratna (36 tahun), bidan koordinator desa yang membawahi 1 wilayah kerja dengan beban puluhan ibu hamil aktif dan pencatatan kohort rutin.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik BundaJaga AI |
|---|---|---|---|
| **Buku KIA Fisik (Buku Pink Kemenkes)** | Gratis, standar resmi nasional, memuat grafik & tanda bahaya lengkap | Bersifat pasif; tidak mengingatkan minum TTD, tidak menyaring keluhan interaktif saat malam hari, tulisan kecil | Mengubah data kunjungan Buku KIA menjadi pengingat aktif harian dan penyaring gejala terpandu satu-ketukan |
| **Grup WhatsApp Ibu Hamil / Kelas Ibu Hamil Puskesmas** | Hangat, berbasis komunitas nyata, gratis | Pesan keluhan tenggelam dalam obrolan umum; berisiko saran keliru dari sesama anggota non-nakes | Memberi jalur privat terstruktur berstandar aturan Buku KIA dan langsung mengarahkan ke bidan saat ada *red flag* |
| **Aplikasi Kehamilan Komersial (misal HaloBumil/Teman Bumil)** | Konten artikel lengkap, kalender janin visual | Umumnya berfokus pada artikel umum kelas menengah urban, berisiko membebani paket data/memori HP, minim alur rujukan ke bidan desa lokal | Berjalan sebagai PWA ringan tanpa unduh aplikasi besar, terikat pada profil risiko spesifik pengguna dari Buku KIA |
| **Catatan Kertas + Alarm Ponsel Biasa** | Sederhana, tidak butuh koneksi | Hanya pengingat waktu statis, tidak paham konteks usia kehamilan/nifas maupun eskalasi tanda bahaya | Menggabungkan jadwal pengingat dengan penyaring tanda bahaya deterministik dan ringkasan untuk bidan |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Onboarding Terverifikasi Bidan (*Human-Verified Source of Truth*):** Saat kunjungan ANC atau *discharge* persalinan, bidan atau ibu memfoto halaman ringkasan Buku KIA (usia kehamilan/tanggal persalinan, faktor risiko, jadwal TTD, jadwal kontrol berikutnya). Sistem mengekstraksi data ke format terstruktur, lalu **wajib dikonfirmasi secara eksplisit oleh bidan/pengguna** sebelum diaktifkan.
  2. **Check-in Gejala & Kepatuhan TTD Berfrekuensi Ringan:** Ibu memilih keluhan melalui tombol visual besar/input suara singkat (misal: "Minum TTD hari ini", "Pusing/pandangan kabur", "Bengkak kaki/wajah", "Gerakan janin berkurang", atau pada masa nifas: "Perdarahan ganti pembalut <1 jam", "Demam/luka jahitan nyeri").
  3. **Mesin Aturan Klinis Deterministik (*Tanpa Tebakan LLM* untuk Triase):** Evaluasi merah/kuning/hijau dijalankan oleh tabel keputusan deterministik berbasis pedoman Buku KIA Kemenkes, bukan oleh kreativitas LLM.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **High Automation + High Human Control:** AI membantu membaca teks Buku KIA dan mentranskrip suara keluhan menjadi daftar terstruktur; pengguna melihat ringkasan dan memilih konfirmasi, sedangkan keputusan berangkat ke faskes dan tindakan klinis tetap berada pada ibu/suami/bidan.
  - **Reject-by-Default & Disclaimer Non-Diagnosis:** Setiap layar menampilkan keterangan *"Bukan diagnosis medis dan bukan pengganti bidan/dokter"*. Jika pengguna menyebut gejala darurat atau keluhan ambigu yang tidak jelas intensitasnya, sistem **menolak menyatakan aman** dan menampilkan tombol panggil Bidan Desa / Puskesmas PONED / 119.
  - **Batasan Pengukuran Fisik:** BundaJaga AI **tidak** mengklaim dapat mengukur tekanan darah atau kadar hemoglobin dari kamera ponsel. Angka tekanan darah hanya dicatat jika diukur dengan tensimeter fisik terkalibrasi (di rumah atau di bidan/apotek).

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) `Gemini 2.0 Flash` (Vision) untuk mengekstrak kolom teks cetak/tulisan pada foto halaman Buku KIA saat *onboarding*; (b) `gpt-4o-mini-transcribe` untuk mengubah catatan suara keluhan ibu (maks 20 detik) menjadi teks Bahasa Indonesia; (c) `gpt-4o-mini` (Structured Output / Pydantic) untuk merangkum keluhan bebas ke kategori gejala baku **hanya sebagai usulan yang dikonfirmasi pengguna**.
  - *Deterministik:* (a) Mesin triase tanda bahaya berbasis aturan (Python *rule engine*) yang memetakan kombinasi gejala dan usia gestasi/hari nifas ke tingkat rujukan Hijau/Kuning/Merah; (b) Penjadwal pengingat TTD & kontrol ANC; (c) Generator kartu ringkasan SBAR singkat untuk bidan.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto halaman Buku KIA (berisi nama, riwayat ANC, dan berpotensi NIK) atau pesan suara keluhan dari perangkat ibu.
  2. *Titik Pertama & Redaksi:* Foto Buku KIA masuk ke backend server aplikasi di Indonesia (atau gateway API terenkripsi TLS). **Penyaringan teks regex tidak dapat meredaksi nama/NIK yang masih berada di dalam piksel gambar mentah sebelum dikirim ke VLM cloud**; oleh karena itu, sistem wajib menyediakan **alat potong/tutup kotak hitam (*client-side crop/mask*) di browser pengguna** sebelum unggah sehingga kolom identitas (Nama/NIK) tertutup di perangkat ibu sebelum gambar dikirim ke `Gemini 2.0 Flash` (server luar negeri).
  3. *Audio Suara:* Pesan suara dikirim melalui TLS ke endpoint transkripsi eksternal (`gpt-4o-mini-transcribe`), lalu teks hasil transkripsi disaring secara lokal. Klaim privasi dinyatakan jujur: audio mentah melewati server penyedia STT sebelum redaksi teks lokal berjalan.
  4. *Consent & Penyimpanan:* Persetujuan eksplisit diperoleh dari **ibu sebagai subjek data** (bukan hanya suami/keluarga yang mendaftarkan). Riwayat log gejala disimpan di basis data terenkripsi dengan masa retensi terbatas (misal hingga 90 hari pasca-nifas atau dapat dihapus instan oleh ibu). Tidak ada klaim *"zero retention"* selama log disimpan untuk pantauan bidan.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Tulisan Tangan Bidan Tidak Terbaca:* Pada foto Buku KIA tulisan tangan miring/pudar, OCR VLM rentan salah angka usia kehamilan atau tensi `[BELUM DIUJI PADA KORPUS BUKU KIA]`. **Pencegahan:** Wajib verifikasi manual setiap angka kunci saat *onboarding*; jika keyakinan ekstraksi rendah/terpotong, tolak otomatis (*Reject-by-Default*) dan minta input angka manual oleh bidan/ibu.
  - *False Reassurance (Kegagalan Paling Berbahaya):* Pengguna mengetik "cuma pusing dikit dari semalam" padahal punya riwayat tensi tinggi. **Pencegahan:** Sistem melarang output LLM bebas untuk menilai keluhan; aturan deterministik langsung menaikkan status ke eskalasi pemeriksaan tensi bila riwayat hipertensi tercatat + sakit kepala muncul.
  - *Rencana Evaluasi Keselamatan:* Uji wajib pasca-hackathon terhadap minimal 100 skenario keluhan kebidanan sintetis (termasuk 30 kasus *red flag* preeklamsia/perdarahan/sepsis nifas, kondisi teks ambigu, dan variasi dialek) yang divalidasi oleh **bidan/dokter obgyn validator ahli**, mengukur *precision*, *recall*, dan *confusion matrix* termasuk **analisis kasus gagal (*false negative* dan *false positive*)** sebelum uji coba terbatas pada pengguna nyata `[TARGET]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Check-in Suara & Triase Harian:* Unggah audio + jaringan (400 ms p50 / 1.100 ms p95) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + parser gejala `gpt-4o-mini` (550 ms / 1.200 ms) + mesin aturan deterministik (5 ms / 15 ms) + render kartu & TTS lokal (150 ms / 385 ms) = **Total 1.705 ms p50 (~1,7 detik) / 4.100 ms p95 (~4,1 detik)**.
  - *Jalur Onboarding Foto Buku KIA:* Unggah + jaringan (500 ms p50 / 1.500 ms p95) + VLM `Gemini 2.0 Flash` (1.200 ms / 2.800 ms) + render verifikasi manusia (200 ms / 400 ms) = **Total 1.900 ms p50 (~1,9 detik) / 4.700 ms p95 (~4,7 detik)**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 2.0 Flash`: ~$0,15 / 1 juta token input teks, ~$0,60 / 1 juta token output teks; `gpt-4o-mini`: $0,15 / 1 juta input, $0,60 / 1 juta output; `gpt-4o-mini-transcribe`: ~$0,003/menit (menggantikan `whisper-1` yang berstatus *deprecated* sejak pertengahan 2026 dengan jadwal *sunset* awal 2027). Harga ini diverifikasi dari dokumentasi/ringkasan penyedia per 2026-12-01 dan dapat berubah sesuai kebijakan penyedia.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Antarmuka PWA check-in gejala & tombol eskalasi darurat | **LIVE** | Berjalan penuh di browser HP/laptop lokal dengan desain kontras jelas |
| Alat masking kotak hitam di sisi klien + ekstraksi sampel Buku KIA | **LIVE (dengan Fallback)** | Menggunakan `Gemini 2.0 Flash` live; beralih ke respons cache JSON lokal jika Wi-Fi aula kongesti |
| Mesin triase tanda bahaya deterministik Kemenkes | **LIVE** | Berjalan sepenuhnya lokal di backend Python tanpa ketergantungan internet |
| Notifikasi pengingat ke WhatsApp | **SIMULASI** | Ditampilkan via antarmuka mock WhatsApp & log webhook karena aktivasi WABA produksi resmi butuh verifikasi bisnis Meta |
| Validasi klinis resmi Kemenkes / POGI / IBI | **ROADMAP** | Menggunakan draf buku panduan Buku KIA publik sebagai acuan prototipe; wajib audit validator klinis sebelum rilis publik |

- **Daya Pikat Demo Panggung:** Juri melihat secara langsung alur *client-side masking* Buku KIA (bukti nyata perlindungan UU PDP), lalu simulasi ibu hamil menekan gejala "pandangan kabur + nyeri ulu hati" pada pukul 22.00 WIB yang seketika memicu layar merah non-diagnosis + ringkasan SBAR siap kirim ke bidan desa, bahkan saat Wi-Fi dimatikan (*offline deterministic fallback*).

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Skema **B2G / B2B2C** kepada Dinas Kesehatan Daerah, Puskesmas BLUD, atau Klinik Pratama/Bidan Praktik Mandiri (paket manajemen kohort ibu hamil risiko tinggi: asumsi harga Rp 15.000 per ibu aktif per bulan `[ASUMSI]`), bukan memungut biaya dari ibu keluarga prasejahtera. Skema sekunder CSR perusahaan/asuransi mikro kesehatan ibu-anak.
- **Unit Economics Jujur (per 1 Ibu Aktif / Bulan, kurs Rp 16.000/USD):**
  - *Biaya Inferensi AI:* 2 ekstraksi Buku KIA/lab (~2.000 token input, 600 token output `Gemini 2.0 Flash`) + 15 menit total audio check-in (`gpt-4o-mini-transcribe`) + 30 ringkasan check-in (`gpt-4o-mini`, ~30.000 in, 9.000 out) = $0,0556 ≈ **Rp 889 / bulan**.
  - *Biaya Kanal Pesan:* 8 pesan pengingat/eskalasi kritis WhatsApp Cloud API Utility Indonesia (~Rp 357 + PPN 11% ≈ Rp 396/pesan, pasca-perubahan tarif per-pesan 2025/2026) = 8 × Rp 396 ≈ **Rp 3.168 / bulan** (check-in harian memakai PWA/Web Push gratis).
  - *Biaya Hosting, Penyimpanan & Bandwidth:* **Rp 1.200 / bulan** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **Rp 1.500 / bulan** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis & Audit Kepatuhan:* **Rp 2.000 / bulan** `[ASUMSI]`.
  - **Total COGS Lengkap:** Rp 889 + Rp 3.168 + Rp 1.200 + Rp 1.500 + Rp 2.000 = **Rp 8.757 / ibu / bulan**.
  - **Perbandingan Margin:** *AI Inference Cost Margin* = (15.000 − 889) / 15.000 = **94,1%**, sedangkan **Margin Kotor Sebenarnya (*Real Gross Margin*)** = (15.000 − 8.757) / 15.000 = **41,6%**.
  - *Catatan CAC & Churn:* Penjualan B2G/Puskesmas memiliki siklus pengadaan panjang (3–9 bulan, CAC per institusi tinggi yang diamortisasi ke ratusan ibu), sedangkan *churn* alamiah per pengguna adalah siklus ~9 bulan kehamilan + 42 hari nifas (~10,5 bulan), sehingga akuisisi di level fasilitas kesehatan jauh lebih efisien daripada B2C ritel.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.1** (menurunkan angka kematian ibu global menuju <70 per 100.000 kelahiran hidup) dan **SDG 3.2** (mencegah kematian neonatal akibat komplikasi kehamilan tidak terdeteksi) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Kuat pada pengungkapan kesenjangan pemantauan antara jadwal ANC bulanan di Puskesmas dan krisis mendadak di rumah, berbasis data SKI 2023 dan laporan kematian ibu Kemenkes 2023–2024.
- **2. Inovasi & Kualitas Solusi (20%):** Menghindari jebakan "chatbot dokter ibu hamil" dengan memadukan ekstraksi Buku KIA terverifikasi bidan dan mesin aturan deterministik non-diagnosis.
- **3. Rancangan Implementasi AI (20%):** Pemisahan tegas antara VLM/STT (persepsi) dan *rule engine* (keputusan keselamatan), ditambah masking citra di sisi klien. *Yang harus dibuktikan ke juri:* akurasi parsing contoh Buku KIA nyata dan kecepatan *offline fallback* triase merah.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Model B2G/Puskesmas menghindarkan hambatan bayar bagi ibu miskin, dengan perhitungan jujur biaya per-pesan WhatsApp Cloud API Indonesia yang memangkas margin AI dari 94,1% menjadi margin kotor riil 41,6%. *Yang harus dibuktikan ke juri:* jalur adopsi di tingkat Puskesmas/klinik tanpa menambah beban kerja administratif bidan.
- **5. Potensi Dampak Transformasional (15%):** Berpotensi menjembatani rujukan tepat waktu di wilayah dengan keterbatasan akses dokter kandungan. *Yang harus dibuktikan:* kesiapan kemitraan validator klinis (IBI/POGI/Puskesmas) pasca-hackathon.
- **6. Kualitas Penyampaian & UX (10%):** Antarmuka sederhana tombol besar berorientasi ibu dengan literasi digital terbatas, plus demonstrasi alur masking privasi yang jelas.
