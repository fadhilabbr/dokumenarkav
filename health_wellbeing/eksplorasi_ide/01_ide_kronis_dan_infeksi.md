# Eksplorasi Ide Baru Health & Wellbeing (`HW-06` s.d. `HW-10`)
## Tema: Penyakit Menular, Kronis & Paliatif Rumah Tangga — Hackvidia 11.0 ITB

**Dokumen:** `health_wellbeing/eksplorasi_ide/01_ide_kronis_dan_infeksi.md`  
**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema Sentral:** *"Human-Centered Engineering in the AI Era"*  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (Anti-Halusinasi, Seksi 3–10 & 12) & [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md)  
**Tanggal Sinkronisasi Model, Tarif & Kurs:** `2026-12-01`

---

## Ringkasan Portofolio `HW-06` s.d. `HW-10` & Standar Acuan

Seluruh 5 ide baru di bawah ini dirancang agar **tidak menduplikasi** `HW-01`–`HW-05` (*BundaJaga AI, PulihSadar AI, GerakPulih AI, RagaKerja AI, UdaraRumah AI*), ide `plans/` (termasuk *MedisAsih* untuk polifarmasi lansia dan *PanduGula* untuk indeks glikemik piring warteg diabetes), maupun ide `plan2/`.

**Standar Acuan Seragam (`2026-12-01`):**
- **Kurs Tengah BI:** **`Rp 18.392 / USD`** `[TERVERIFIKASI per 2026-12-01]`
- **VLM:** **`Gemini 3.5 Flash-Lite`** (`$0,30 / 1 juta token input`, `$2,50 / 1 juta token output`) `[TERVERIFIKASI per 2026-12-01]`
- **LLM:** **`gpt-4o-mini`** (`$0,15 / 1 juta token input`, `$0,60 / 1 juta token output`) `[TERVERIFIKASI per 2026-12-01]`
- **STT:** **`gpt-4o-mini-transcribe`** (`$0,003 / menit`) `[TERVERIFIKASI per 2026-12-01]`
- **Keluaran Audio:** **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA, **`Rp 0`**, berjalan luring)
- **Tarif WhatsApp Cloud API Utility Indonesia (`+62`):**
  - **Skenario A (Meta IDR Rate Card):** `Rp 356,65 + PPN 11% = Rp 395,88 / pesan`
  - **Skenario B (Penagihan USD BSP):** `$0,0250 + PPN 11% = $0,02775 × Rp 18.392 = Rp 510,38 / pesan`

| Kode & Nama Ide | Fokus Masalah | Pagar Keselamatan Utama | Harga `[ASUMSI]` | COGS (WA IDR / WA USD) | Margin Operasional Riil (Sebelum CAC) |
|---|---|---|---|---|---|
| **HW-06 — TuntasOAT AI** | Pendamping PMO TBC 6 bulan bebas stigma & triase efek samping OAT | Notifikasi tersamarkan; *Reject-by-Default* toksisitas OAT ke Poli TBC/IGD; sumber kebenaran kartu TB-01 oleh petugas | `Rp 15.000 / bln` | `Rp 7.752` / `Rp 8.439` | **`48,3%` / `43,7%`** |
| **HW-07 — TakarGinjal AI** | Pengendali cairan & diet kalium/fosfor harian pasien PGK/hemodialisis di dapur Indonesia | Kuota cairan & *dry weight* wajib diisi nakes; larangan tebak volume kuah buram; *red flag* IDWG & sesak | `Rp 30.000 / bln` | `Rp 10.221` / `Rp 11.137` | **`65,9%` / `62,9%`** |
| **HW-08 — ZonaNapas AI** | Rencana aksi harian asma/PPOK berbasis angka *peak-flow* manual + pemicu lokal | Tanpa mikrofon/OCR jarum *peak-flow*; input angka manual + kuesioner GINA/GOLD deterministik | `Rp 12.000 / bln` | `Rp 5.747` / `Rp 6.205` | **`52,1%` / `48,3%`** |
| **HW-09 — AlihBaring AI** | Pendamping *caregiver* cegah luka tekan (*dekubitus*) pasien tirah baring | Larangan foto area intim (sakrum pakai *blanching test* taktil); tolak diagnosis stadium & tolak resep salep | `Rp 20.000 / bln` | `Rp 7.834` / `Rp 8.521` | **`60,8%` / `57,4%`** |
| **HW-10 — TensiDapur AI** | Pengelola hipertensi & natrium bumbu dapur usia produktif | Tensimeter manset fisik (bukan kamera); dilarang ubah dosis obat; peringatan KCl bagi pasien PGK | `Rp 15.000 / bln` | `Rp 6.816` / `Rp 7.389` | **`54,6%` / `50,7%`** |

---

# HW-06 — TuntasOAT AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TuntasOAT AI**
- **Tagline:** *Pendamping Pengawas Minum Obat (PMO) TBC 6 Bulan Bebas Stigma & Pemantau Efek Samping OAT Berbasis Kartu Kontrol Terverifikasi Petugas*
- **Ringkasan:** **TuntasOAT AI** adalah aplikasi PWA ringan dan kanal cadangan WhatsApp bernotifikasi netral yang membantu pasien Tuberkulosis (TBC) dan Pengawas Minum Obat (PMO) dari keluarga/kader menuntaskan terapi Obat Anti Tuberkulosis (OAT) 6 bulan (fase intensif 2 bulan dan fase lanjutan 4 bulan) tanpa rasa malu sosial. Berbeda dari pengingat pil lansia polifarmasi (*MedisAsih*), sistem ini berfokus khusus pada dinamika regimen TBC, jadwal pemeriksaan dahak/sputum bulan ke-2, ke-5, dan ke-6 berdasarkan foto kartu kontrol TB-01/TB-02 yang dikonfirmasi petugas poli TBC saat *onboarding*, serta penyaringan efek samping OAT secara deterministik (memisahkan keluhan lazim seperti urine kemerahan akibat rifampisin dari *red flag* toksisitas berat seperti mata/kulit kuning, muntah persisten, atau gangguan penglihatan akibat etambutol yang langsung memerintahkan pasien ke Poli TBC/IGD).

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Laporan *WHO Global Tuberculosis Report* 2024 mencatat estimasi kasus TBC di Indonesia mencapai sekitar **1.090.000 hingga 1.092.000 kasus baru per tahun** dengan estimasi kematian sekitar **125.000 jiwa per tahun** `[TERVERIFIKASI: WHO Global TB Report, 2024 / Kemenkes RI]`.
  - Berdasarkan evaluasi program Kementerian Kesehatan RI (2024), angka keberhasilan pengobatan TBC Sensitif Obat (SO) nasional berada di kisaran **86%** (masih di bawah target nasional **90%**), sementara keberhasilan pengobatan TBC Resisten Obat (TBC RO) baru sekitar **55%** `[TERVERIFIKASI: Kemenkes RI, 2024]`.
  - Terapi TBC SO standar berlangsung **6 bulan** (2 bulan fase intensif 2HRZE dan 4 bulan fase lanjutan 4HR) `[TERVERIFIKASI: Permenkes RI No. 67 Tahun 2016]`. Pasien kerap berhenti di bulan ke-2 atau ke-3 saat gejala batuk mereda, terganggu efek samping OAT, atau takut identitas penyakitnya terbongkar di tempat kerja/lingkungan `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa pasien TBC SO putus berobat (*lost to follow-up*) pada bulan ke-2 hingga ke-4? -> Karena mereka merasa sudah sembuh saat batuk berkurang, atau berhenti sepihak akibat mual, nyeri sendi, atau khawatir perubahan warna urine.
  2. *Why 2:* Mengapa PMO keluarga tidak selalu berhasil menjaga kepatuhan hingga bulan ke-6? -> Karena PMO sering canggung mengingatkan di depan orang lain akibat stigma TBC dan tidak memiliki panduan praktis membedakan efek samping OAT yang ringan versus yang berbahaya.
  3. *Why 3:* Mengapa pasien enggan memakai aplikasi pengingat medis biasa di ponsel? -> Karena *pop-up* notifikasi bertuliskan "Waktunya minum obat TBC" berisiko terbaca rekan kerja atau tetangga di layar kunci (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa petugas Poli TBC Puskesmas kewalahan menindaklanjuti mangkir sebelum terlambat? -> Karena pemantauan kartu TB-01 manual baru ketahuan saat pasien tidak datang mengambil stok obat bulanan.
  5. *Why 5 (Akar Sistemik):* Belum ada jembatan harian yang menjaga kerahasiaan sosial pasien di layar ponsel, menyatukan peran PMO keluarga dengan kartu kontrol resmi Puskesmas, dan menyaring efek samping OAT sebelum pasien memutuskan berhenti minum obat sendiri.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Pasien:** Mas Rizal (27 tahun), pekerja konveksi di Bandung yang baru terdiagnosis TBC paru SO dan tinggal bersama istri sekaligus PMO-nya, Mbak Nita (25 tahun). Rizal khawatir rekan pabrik melihat kata "TBC" di notifikasi ponselnya saat jam lembur.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Petugas Program TBC:** Ibu Sinta (38 tahun), perawat pengelola program TBC di Puskesmas yang memantau puluhan pasien aktif pada buku register TB-01/SITB.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik TuntasOAT AI |
|---|---|---|---|
| **Kartu Kontrol Fisik (TB-01/TB-02) & Centang PMO Kertas** | Gratis, standar resmi program TBC nasional | Tidak ada pengingat aktif, mudah terselip, tidak membedakan keluhan efek samping minor vs bahaya | Mengonversi kartu kontrol yang dikonfirmasi petugas menjadi jadwal fase & pengingat luring tersamarkan |
| **Alarm Ponsel Biasa / Pengingat Kalender** | Gratis, sederhana, tidak butuh internet | Judul alarm berisiko memicu stigma jika terbaca orang lain; tidak memahami transisi fase 2 ke 4 bulan atau gejala toksisitas OAT | Menyediakan *mode notifikasi netral* ("Cek Rutinitas Harian"), sinkronisasi konfirmasi PMO, dan triase efek samping deterministik |
| **MedisAsih (`plans/`, Polifarmasi Lansia)** | Dirancang untuk manajemen banyak botol obat lansia di rumah | Berfokus pada jadwal obat kronis umum lansia, tidak menangani stigma infeksi, fase intensif-lanjutan TBC, maupun jadwal dahak | Dikhususkan untuk alur DOTS 6 bulan, edukasi efek samping khas OAT (rifampisin/INH/etambutol), dan privasi bebas stigma |
| **Grup Chat Kader TBC / Pesan Pribadi Petugas** | Pendekatan manusiawi dan empatik | Membebani jam kerja petugas; riwayat keluhan efek samping tidak terstruktur per pasien | Mengumpulkan laporan suara/tombol secara privat dan merangkumnya ke format SBAR ringkas bagi petugas di jam kerja |

## 4) Konsep Solusi & Prinsip HCAI (Non-Diagnosis + Reject-by-Default)
- **Alur Solusi Utama:**
  1. **Onboarding Terverifikasi Petugas TBC (*Human-Verified Source of Truth*):** Saat memulai terapi di Puskesmas, petugas memotret bagian regimen & tanggal kontrol kartu TB-02 (dengan bingkai masker klien menutup Nama/NIK), lalu memverifikasi fase (Intensif 2 bulan / Lanjutan 4 bulan), berat badan awal penentu paket KDT (Kombinasi Dosis Tetap), serta jadwal periksa dahak ulang (bulan ke-2, ke-5, ke-6). Jika tulisan buram, petugas langsung mengisi lewat pilihan dropdown.
  2. **Check-in PMO & Pasien dengan Mode Notifikasi Tersamarkan:** Pengingat harian di PWA dan pesan WhatsApp cadangan memakai teks netral pilihan pasien (mis. *"Pengingat Rutinitas Pagi"* tanpa menyebut kata TBC/OAT). PMO dapat menekan konfirmasi pendampingan dari perangkatnya sendiri.
  3. **Pemantau Efek Samping OAT Berbasis Aturan Deterministik + Catatan Suara:** Pasien memilih tombol keluhan dengan ikon jelas yang dipasangkan klip audio lokal statis (*"Kencing merah/oranye"*, *"Mual ringan"*, *"Kesemutan kaki"*, *"Mata atau kulit menguning"*, *"Muntah terus tidak bisa masuk makan"*, *"Penglihatan kabur / sulit bedakan warna"*, *"Ruam gatal luas"*, *"Batuk darah"*). Catatan suara opsional (maks 20 detik) ditranskrip untuk melengkapi catatan perawat dan dicocokkan kamus idiom deterministik.
- **Prinsip HCAI, Non-Diagnosis & Reject-by-Default:**
  - **Non-Diagnosis Eksplisit:** Setiap layar menyatakan *"TuntasOAT AI bukan alat diagnosis medis, bukan pengganti dokter atau petugas Poli TBC, dan tidak berwenang mengubah atau menghentikan dosis OAT."*
  - **Reject-by-Default pada Toksisitas OAT:** Sistem tidak pernah melabeli efek samping sebagai "Aman". Jika muncul tanda bahaya hepatotoksisitas (kuning/muntah hebat), neuritis optik etambutol (kabur/buta warna), ruam luas, atau hemoptisis, sistem **langsung menolak memberi saran minum obat lanjutan mandiri** dan memunculkan perintah tegas: **"TUNDA MINUM DOSIS BERIKUTNYA SAMPAI DIPERIKSA — DATANG KE POLI TBC / IGD PUSKESMAS HARI INI"** beserta kartu SBAR gejala. Untuk urine kemerahan tunggal tanpa kuning/muntah, sistem menampilkan penjelasan terkurasi dokter paru bahwa itu efek umum rifampisin sembari tetap mencatatnya untuk kontrol berikutnya.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) hanya saat *onboarding* atau transisi fase untuk mengekstrak jadwal kontrol & regimen KDT pada foto kartu TB-02; (b) **`gpt-4o-mini-transcribe`** untuk transkripsi catatan suara keluhan opsional (maks 20 detik); (c) **`gpt-4o-mini`** (Structured Output) khusus merapikan ringkasan SBAR naratif dari log yang sudah melewati mesin aturan—**tidak pernah digunakan untuk memutuskan penghentian obat atau kelas triase**.
  - *Deterministik:* (a) Mesin aturan efek samping OAT & jadwal fase DOTS (Python *rule engine* + kamus sinonim keluhan lokal seperti *"kencing warna teh"*, *"mata burem"*, *"mual parah"*); (b) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg`, `Rp 0`, luring); (c) Generator notifikasi tersamarkan dan pengingat jadwal periksa dahak.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto bagian jadwal kartu TB-02 (dengan bingkai masker klien menutup Nama/NIK/alamat sebelum unggah) atau rekaman suara keluhan opsional dari HP pasien/PMO.
  2. *Titik Pertama & Redaksi:* Di browser klien, *client-side crop/mask* menutup area identitas kartu sebelum diunggah lewat TLS ke backend Indonesia dan diteruskan ke `Gemini 3.5 Flash-Lite` (pemrosesan lintas negara ke infrastruktur Google Cloud sesuai Pasal 56 UU PDP). Karena regex tidak dapat menyensor teks di dalam piksel gambar jika foto meleset, pratinjau masker wajib disetujui petugas/pasien sebelum tombol kirim aktif.
  3. *Audio Suara Opsional:* Rekaman audio dikirim lewat TLS ke endpoint `gpt-4o-mini-transcribe` sebelum transkrip disaring lokal; aplikasi memperingatkan agar pasien tidak menyebut nama asli atau NIK saat merekam.
  4. *Consent & Retensi:* Diagnosis TBC adalah **data pribadi spesifik** (Pasal 4 UU PDP). *Explicit consent* wajib diberikan oleh **pasien langsung** (PMO hanya mendapat akses status kepatuhan/eskalasi sesuai lingkup izin pasien). Log otomatis diarsipkan atau dihapus maksimal 60 hari setelah pasien dinyatakan selesai pengobatan, sehingga sistem secara terbuka mencantumkan kebijakan retensi terbatas alih-alih mengklaim penghapusan seketika tanpa sisa log.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Check-in Harian & Triase Efek Samping Tertutup (tanpa suara):* Input tombol + aturan deterministik (`5–15 ms`) + klip audio lokal (`<20 ms`) = **~25–35 ms lokal (berjalan penuh secara luring)**.
  - *Catatan Suara Keluhan Opsional (20 detik):* Unggah audio & jaringan (`400 ms p50 / 1.100 ms p95`) + STT `gpt-4o-mini-transcribe` (`600 ms / 1.400 ms`) + pencocokan kamus & aturan (`5 ms / 15 ms`) + format SBAR `gpt-4o-mini` (`550 ms / 1.200 ms`) + render & klip audio lokal (`20 ms / 45 ms`) = **Total `1.575 ms p50` / `3.760 ms p95`**.
  - *Onboarding Foto Kartu TB-02:* Masking lokal (`50 ms / 100 ms`) + unggah (`500 ms / 1.500 ms`) + VLM `Gemini 3.5 Flash-Lite` (`1.100 ms / 2.600 ms`) + render konfirmasi petugas (`150 ms / 300 ms`) = **Total `1.800 ms p50` / `4.500 ms p95`**.
- **Evaluasi Keselamatan Wajib `[BELUM DIUJI SECARA KLINIS]`:**
  - Mode kegagalan berbahaya: (1) *False reassurance* pada hepatotoksisitas awal (mual dianggap maag biasa padahal disertai sklera kuning) -> dicegah dengan pertanyaan wajib visual *"Apakah putih mata/kulit menguning atau urine gelap pekat seperti teh tua?"* pada setiap laporan mual; (2) Pasien menghentikan OAT sendiri karena kencing merah rifampisin -> dicegah lewat kartu audio edukasi rifampisin di hari ke-1.
  - Rencana uji: Audit bersama **dokter Sp.P / dokter pengelola TBC Puskesmas** pada minimal 80 skenario efek samping OAT sintetis (termasuk 25 skenario toksisitas hepatik/optik/alergi berat) dan 30 foto kartu TB-02 sintetis untuk mengukur *precision*, *recall*, dan *confusion matrix* sebelum pilot nyata.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA *check-in* pasien & PMO dengan mode notifikasi tersamarkan + klip audio lokal statis | **LIVE** | Berjalan penuh di browser secara luring tanpa bergantung koneksi Wi-Fi aula |
| *Viewfinder masking* & ekstraksi jadwal kartu TB-02 sintetis (`Gemini 3.5 Flash-Lite`) | **LIVE (dengan Fallback)** | Memanggil VLM live dengan cadangan JSON cache + input manual saat koneksi lambat |
| Mesin triase efek samping OAT deterministik + rujukan SBAR Poli TBC | **LIVE** | Berjalan instan di mesin aturan lokal tanpa LLM penentu keputusan |
| Pesan WhatsApp tersamarkan ke PMO & ekspor CSV ringkasan SITB | **SIMULASI** | Ditampilkan melalui panel simulator layar kunci WhatsApp & pratinjau CSV |
| Validasi klinis dokter paru & uji beban kerja petugas SITB Puskesmas | **ROADMAP** | Rencana pasca-hackathon sebelum uji coba komunitas |

## 7) Kelayakan Bisnis, Unit Economics Jujur & SDG
- **Mekanisme Pendapatan:** Model **B2G / B2B2C** kepada Puskesmas BLUD, Klinik Paru, RS rujukan TBC, atau mitra Yayasan/CSR perusahaan (`Rp 15.000 / pasien aktif / bulan` `[ASUMSI]`, gratis untuk pasien dan PMO).
- **Unit Economics Jujur (per 1 Pasien Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI `[ASUMSI]`:* 1× ekstraksi kartu TB-02 (`Gemini 3.5 Flash-Lite`: `2.000 in, 500 out` = `$0,00185`) + 10 menit STT catatan suara (`gpt-4o-mini-transcribe` = `$0,03000`) + 15× format SBAR (`gpt-4o-mini`: `15.000 in, 4.500 out` = `$0,00495`) = **`$0,03680 × Rp 18.392 ≈ Rp 677 / bulan`**.
  - *Biaya Audio Keluaran:* **`Rp 0`** (klip audio lokal statis).
  - *Biaya Kanal Pesan (6 pesan WhatsApp Utility tersamarkan per bulan sebagai eskalasi PMO & pengingat dahak):*
    - *Skenario A (Meta IDR `Rp 395,88/pesan`):* `6 × Rp 395,88` = **`Rp 2.375 / bulan`**.
    - *Skenario B (USD BSP `Rp 510,38/pesan`):* `6 × Rp 510,38` = **`Rp 3.062 / bulan`**.
  - *Biaya Hosting, DB & Bandwidth:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis (review dokter paru & audit UU PDP):* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** **`Rp 7.752 / bulan`** (Skenario A WA IDR) atau **`Rp 8.439 / bulan`** (Skenario B WA USD).
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(15.000 − 677) / 15.000` = **`95,5%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`48,3%`** (Skenario A) atau **`43,7%`** (Skenario B).
  - *Catatan CAC & Churn:* Masa terapi alami hanya 6 bulan (TBC SO), sehingga *customer lifetime* terbatas dan pengadaan Dinas Kesehatan memiliki siklus birokrasi 3–9 bulan; kemitraan yayasan TBC/CSR krusial untuk akuisisi awal.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.3** (mengakhiri epidemi tuberkulosis pada 2030 melalui peningkatan angka penyelesaian pengobatan) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif 6 Kriteria Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab akar putus berobat TBC Indonesia (stigma sosial + kebingungan efek samping OAT) berbasis data WHO 2024 dan evaluasi Kemenkes 2024.
- **2. Inovasi & Kualitas Solusi (20%):** Memadukan *mode notifikasi netral bebas stigma* bagi PMO dan triase efek samping OAT deterministik yang menolak memberi rasa aman palsu pada toksisitas berat.
- **3. Rancangan Implementasi AI (20%):** Menggunakan `Gemini 3.5 Flash-Lite` untuk kartu TB-02 dengan *viewfinder mask*, `gpt-4o-mini-transcribe` untuk keluhan suara, dan klip audio lokal luring; perlu pembuktian uji pembacaan kartu TB-02 dan validasi dokter paru.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Terbuka atas pendeknya durasi terapi 6 bulan dan perbedaan tarif WA IDR vs USD; perlu validasi kesediaan minimal 1 klinik/yayasan TBC menjadi mitra pilot.
- **5. Potensi Dampak Transformasional (15%):** Menutup celah pemantauan antara jadwal ambil obat bulanan tanpa menambah beban entri ganda petugas Puskesmas.
- **6. Kualitas Penyampaian & UX (10%):** Demo panggung sangat kuat saat memperlihatkan notifikasi layar kunci yang aman dari stigma dan penolakan instan ketika simulasi mata kuning akibat OAT diinputkan.

---

# HW-07 — TakarGinjal AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TakarGinjal AI**
- **Tagline:** *Pengendali Kuota Cairan Harian & Diet Kalium-Fosfor Dapur Indonesia bagi Pasien Penyakit Ginjal Kronis dan Hemodialisis*
- **Ringkasan:** **TakarGinjal AI** adalah asisten manajemen diri harian berbasis PWA dan catatan cepat WhatsApp yang membantu pasien Penyakit Ginjal Kronis (PGK) dan pasien hemodialisis (cuci darah) beserta keluarga yang memasak di rumah mengendalikan batas cairan harian serta asupan kalium dan fosfor dalam masakan Indonesia. Berbeda dari penakar indeks glikemik nasi warteg (*PanduGula*), sistem ini berfokus pada perhitungan sisa anggaran cairan harian (termasuk cairan tersembunyi dari kuah soto, sayur sop, es batu, dan buah berair), pemetaan risiko kalium/fosfor bumbu kemasan serta bahan pangan lokal berdasarkan database TKPI dan panduan teknik dapur (*leaching* atau rendam-buang air rebusan dua kali untuk umbi/sayur), serta deteksi dini tanda bahaya kelebihan cairan interdialitik (*IDWG* berlebih dan sesak saat telentang).

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi Penyakit Ginjal Kronis berdasarkan diagnosis dokter pada penduduk usia **$\ge 15$ tahun** mencapai **0,18%** atau sekitar **638.178 jiwa** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Laporan tahunan ke-16 **Indonesian Renal Registry (IRR / PERNEFRI, 2023)** menunjukkan bahwa sekitar **95%** pasien baru yang memulai terapi dialisis berada pada kondisi **PGK Stadium 5** (*CKD Stage 5*) `[TERVERIFIKASI: IRR/PERNEFRI, 2023]`.
  - Pasien hemodialisis umumnya harus membatasi cairan harian secara ketat (sering kali berdasarkan keluaran urin 24 jam ditambah toleransi ~500 mL sesuai instruksi dokter) serta membatasi kalium dan fosfor untuk mencegah edema paru akut atau hiperkalemia yang membahayakan irama jantung `[TERVERIFIKASI secara prinsip klinis nefrologi; angka batas tiap pasien wajib ditetapkan dokter]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa banyak pasien hemodialisis di Indonesia datang ke unit cuci darah dengan kondisi sesak napas, bengkak berat, atau lonjakan berat badan interdialitik (*IDWG*)? -> Karena asupan cairan dan garam di rumah melebihi kapasitas pembuangan antar-sesi HD.
  2. *Why 2:* Mengapa pasien dan keluarga kesulitan mematuhi batas cairan dan mineral di rumah? -> Karena kuliner Indonesia kaya kuah (soto, bakso, sayur asem), santan, bumbu kaldu instan tinggi fosfor aditif, serta buah lokal tinggi kalium (pisang, pepaya, air kelapa) yang jarang dihitung sebagai bagian dari jatah harian.
  3. *Why 3:* Mengapa brosur diet ginjal kertas dari rumah sakit kurang efektif mengubah kebiasaan masak harian? -> Karena brosur hanya berupa daftar makanan yang "dilarang" tanpa memandu cara takar gelas/mangkuk nyata dan teknik persiapan dapur (*double-boil/leaching*) agar pasien tetap bisa makan enak dengan aman.
  4. *Why 4:* Mengapa keluarga tidak berani memakai aplikasi diet luar negeri? -> Karena basis data makanannya berbasis menu Barat (keju, kentang panggang, sereal) dan tidak mengenal ukuran sendok sayur/gelas belimbing maupun bahan lokal Indonesia (`[HIPOTESIS]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat takar harian berambang aman klinis yang mengaitkan instruksi batas cairan/berat badan kering dari dokter nefrologi dengan realitas bahan dan kuah dapur rumah tangga Indonesia.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Pasien & Pengasuh Dapur:** Pak Hendra (52 tahun), pasien hemodialisis rutin 2 kali seminggu di Kota Semarang, dan istrinya Ibu Wati (49 tahun) yang setiap hari memasak di dapur dan kerap bingung menakar seberapa banyak kuah sup atau pisang yang aman bagi suaminya.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Perawat / Ahli Gizi Unit Hemodialisis:** Ners Ayu (33 tahun), perawat unit dialisis yang mencatat berat badan pra/pasca-HD dan sering mengedukasi ulang pasien yang mengalami kenaikan berat badan >3 kg antar-jadwal cuci darah.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik TakarGinjal AI |
|---|---|---|---|
| **Leaflet Diet Ginjal Kertas & Gelas Takar Fisik** | Murah, diberikan langsung oleh ahli gizi RS | Pasif, tidak menghitung sisa kuota cairan berjalan sepanjang hari, dan tidak membaca label fosfor aditif bumbu kemasan | Memberikan pengukur kuota cairan berjalan berbasis takaran gelas/sendok sayur Indonesia + pembaca label kemasan |
| **Aplikasi Penghitung Kalori/Diet Umum (FatSecret/MyFitnessPal)** | Database produk ritel besar | Fokus pada kalori/makro untuk turun berat badan, sering tidak memunculkan data kalium/fosfor atau justru menyarankan buah tinggi kalium | Fokus khusus pada anggaran cairan, kalium, fosfor, dan natrium dengan instruksi teknik *leaching* dapur lokal |
| **PanduGula (`plans/`, Piring Warteg Diabetes)** | Mengestimasi porsi & urutan makan karbohidrat glikemik | Fokus pada gula darah dan porsi piring warteg, bukan kuota mililiter cairan atau beban mineral pasien gagal ginjal | Menangani pembatasan cairan mililiter per hari, timbang berat interdialitik (*IDWG*), dan pengurangan kalium/fosfor bahan lokal |
| **Catatan Tulis Tangan di Kulkas** | Mudah dilihat anggota keluarga | Mudah basah/hilang dan tidak memicu peringatan ketika kenaikan berat badan harian melewati ambang batas aman | Mencatat tren berat harian otomatis ke grafik pra-HD dan memberi peringatan dini overload cairan |

## 4) Konsep Solusi & Prinsip HCAI (Non-Diagnosis + Reject-by-Default)
- **Alur Solusi Utama:**
  1. **Onboarding Batas Klinis Terverifikasi Unit HD (*Human-Verified Source of Truth*):** Target berat badan kering (*dry weight*), batas cairan harian (mL/hari), serta status fase (PGK pra-dialisis vs HD rutin — karena kebutuhan protein keduanya sangat berbeda!) **wajib diisi atau dikonfirmasi oleh dokter/ahli gizi/perawat unit HD** saat awal pemakaian; sistem melarang pengguna mengarang target cairannya sendiri jika tidak punya data medis.
  2. **Penghitung Anggaran Cairan Harian & Pemindai Label Bumbu Dapur:** Sepanjang hari, pasien/istri menekan ikon wadah standar Indonesia (*gelas belimbing 200 mL*, *cangkir 150 mL*, *sendok sayur kuah 50 mL*, *es batu*) atau merekam catatan suara singkat. Untuk bahan mentah/bumbu kemasan (kaldu bubuk, kornet, kecap, sarden, mi instan), foto label komposisi dipindai guna mendeteksi bahan tambahan fosfat tersembunyi (mis. *natrium tripolifosfat*) serta memberi tips teknik dapur (mis. memotong kecil & merendam/merebus buang air umbi dan sayuran tertentu untuk menurunkan kadar kalium).
  3. **Pelacak Berat Badan Pagi & Triase Overload Cairan / Hiperkalemia:** Pasien mencatat berat badan pagi di timbangan rumah dan mengisi ceklis gejala singkat. Jika terjadi lonjakan berat badan cepat atau gejala bahaya, triase deterministik mengambil alih.
- **Prinsip HCAI, Non-Diagnosis & Reject-by-Default:**
  - **Non-Diagnosis Eksplisit:** *"TakarGinjal AI bukan alat diagnosis medis, bukan pengganti dokter spesialis penyakit dalam/nefrologi maupun ahli gizi ginjal, dan tidak mengubah resep obat pengikat fosfat atau jadwal cuci darah."*
  - **Reject-by-Default pada Foto Kuah & Label Tidak Lengkap:** Banyak makanan berkuah Indonesia tampil buram atau tercampur sehingga volume cairan tidak bisa diukur akurat oleh kamera. Sistem **menolak menebak volume cairan dari foto semangkuk soto/bakso** dan meminta pengguna memilih takaran sendok sayur/gelas manual. Untuk kemasan tanpa tabel angka kalium/fosfor di label gizi Indonesia, sistem tidak pernah melabelinya "Bebas Kalium/Fosfor", melainkan memberi tanda peringatan ketidakpastian bahan dasar.
  - **Red Flag Deterministik:** Sesak napas saat berbaring (*ortopnea*), pembengkakan tungkai/wajah mendadak, kenaikan berat antar-HD melewati ambang dokter (mis. >4–5% berat kering), jantung berdebar hebat/lemah otot ekstrem (waspada hiperkalemia), atau urin mendadak berhenti langsung memicu layar merah perintah segera menghubungi Unit HD / IGD RS / 119.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) untuk mengekstrak daftar komposisi & nilai gizi dari foto kemasan bumbu/pangan ritel dan mengidentifikasi kategori bahan pangan mentah dapur; (b) **`gpt-4o-mini-transcribe`** untuk transkripsi catatan suara asupan minum/masakan; (c) **`gpt-4o-mini`** (Structured Output) untuk memetakan nama masakan lisan ke entri database TKPI/PKMK dan menyusun ringkasan kepatuhan cairan/IDWG pra-HD untuk perawat—**tidak pernah menetapkan kuota cairan atau status bahaya klinis**.
  - *Deterministik:* (a) Kalkulator pengurang kuota cairan harian (mL), pelacak selisih berat badan kering (*IDWG*), dan pencari kata kunci aditif fosfat pada daftar komposisi; (b) Mesin aturan triase bahaya cairan/hiperkalemia; (c) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg`, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto kemasan bumbu/bahan dapur atau catatan suara asupan harian dan angka timbang pagi.
  2. *Titik Pertama & Redaksi:* Foto bahan makanan/kemasan dikompresi di perangkat klien tanpa menyertakan identitas pasien sebelum dikirim via TLS ke backend Indonesia dan diteruskan ke `Gemini 3.5 Flash-Lite` (transfer lintas negara ke server Google Cloud sesuai Pasal 56 UU PDP). Jika pengguna memotret dokumen medis saat *onboarding*, *viewfinder mask* klien menutup kolom Nama/NIK terlebih dahulu; namun teks di luar kotak masker pada piksel gambar mentah tetap keluar jika pengguna mengabaikan bingkai panduan.
  3. *Audio Suara Opsional:* Dikirim via TLS ke `gpt-4o-mini-transcribe` sebelum diproses di backend; pengguna diingatkan agar tidak menyebut nama lengkap/nomor rekam medis.
  4. *Consent & Retensi:* Data kondisi ginjal/dialisis adalah **data pribadi spesifik** (UU PDP No. 27/2022). *Explicit consent* diambil langsung dari pasien (atau wali sah bila pasien tidak cakap). Riwayat log disimpan terenkripsi dengan retensi terbatas 180 hari untuk pemantauan tren antar-kontrol dokter (dapat diekspor atau dihapus kapan saja oleh pasien).
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Log Minum/Timbang & Triase Overload Cairan:* Input tombol wadah + kalkulasi kuota & IDWG (`10 ms p50 / 25 ms p95`) + klip audio lokal (`15 ms / 30 ms`) = **Total `25 ms p50` / `55 ms p95` lokal (berjalan penuh secara luring)**.
  - *Jalur Scan Kemasan Bumbu/Bahan Dapur:* Kompresi & crop lokal (`60 ms / 120 ms`) + unggah (`500 ms / 1.400 ms`) + VLM `Gemini 3.5 Flash-Lite` (`1.050 ms / 2.400 ms`) + lookup tabel TKPI & teknik *leaching* (`20 ms / 50 ms`) + render kartu (`40 ms / 80 ms`) = **Total `1.670 ms p50` / `4.050 ms p95`**.
  - *Jalur Catatan Suara Asupan + Rekap HD:* Unggah audio (`350 ms / 1.000 ms`) + STT `gpt-4o-mini-transcribe` (`550 ms / 1.300 ms`) + parser & `gpt-4o-mini` (`500 ms / 1.150 ms`) + render (`30 ms / 60 ms`) = **Total `1.430 ms p50` / `3.510 ms p95`**.
- **Evaluasi Keselamatan Wajib `[BELUM DIUJI SECARA KLINIS]`:**
  - Mode kegagalan berbahaya: (1) Tertukarnya profil PGK pra-dialisis (pembatasan protein) dengan pasien HD rutin (butuh protein lebih tinggi) -> dikunci sejak *onboarding* terverifikasi nakes; (2) Label gizi kemasan Indonesia sering tidak mencantumkan kalium/fosfor secara eksplisit -> sistem wajib menandai *"Angka fosfor tidak tercantum; cek bahan pengembang/pengawet fosfat di daftar komposisi"* alih-alih menganggap 0 mg.
  - Rencana uji: Evaluasi oleh **ahli gizi ginjal & perawat unit HD** pada minimal 60 skenario menu rumah tangga Indonesia (termasuk makanan berkuah dan bumbu kemasan) serta 20 skenario overload cairan/hiperkalemia `[BELUM DIUJI]`.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA pelacak kuota cairan gelas/sendok sayur Indonesia + timer *IDWG* & klip audio lokal | **LIVE** | Berjalan penuh secara lokal termasuk saat luring |
| Pemindai label komposisi bumbu kemasan untuk deteksi aditif fosfat (`Gemini 3.5 Flash-Lite`) | **LIVE (dengan Fallback)** | Memanggil VLM live dengan cadangan JSON lokal untuk 10 bumbu dapur populer bila Wi-Fi bermasalah |
| Database mini TKPI kalium/fosfor bahan lokal & kartu panduan teknik *leaching* | **LIVE** | Kurasi statis 50 bahan lokal Indonesia di database aplikasi |
| Pengingat WhatsApp batas cairan 75% & rekap PDF ke unit hemodialisis | **SIMULASI** | Ditampilkan via panel pratinjau mock WhatsApp & generator PDF contoh |
| Integrasi rekam medis elektronik RS & validasi ahli gizi PERNEFRI/AsDI | **ROADMAP** | Rencana uji klinis pasca-hackathon |

## 7) Kelayakan Bisnis, Unit Economics Jujur & SDG
- **Mekanisme Pendapatan:** Model **B2B** berlangganan bagi Klinik Hemodialisis Swasta / Unit HD RS (untuk menekan komplikasi edema paru darurat & memperlancar edukasi gizi pasien JKN/mandiri) atau **B2C** keluarga pasien (`Rp 30.000 / pasien aktif / bulan` `[ASUMSI]`).
- **Unit Economics Jujur (per 1 Pasien Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI `[ASUMSI]`:* 12× scan kemasan/bahan (`Gemini 3.5 Flash-Lite`: `18.000 in, 4.800 out` = `$0,01740`) + 10 menit STT suara (`gpt-4o-mini-transcribe` = `$0,03000`) + 30× ringkasan/pemetaan dapur (`gpt-4o-mini`: `30.000 in, 9.000 out` = `$0,00990`) = **`$0,05730 × Rp 18.392 ≈ Rp 1.054 / bulan`**.
  - *Biaya Audio Keluaran:* **`Rp 0`** (klip audio lokal statis).
  - *Biaya Kanal Pesan (8 pesan WhatsApp Utility per bulan untuk pengingat batas cairan & timbang pra-HD):*
    - *Skenario A (Meta IDR `Rp 395,88/pesan`):* `8 × Rp 395,88` = **`Rp 3.167 / bulan`**.
    - *Skenario B (USD BSP `Rp 510,38/pesan`):* `8 × Rp 510,38` = **`Rp 4.083 / bulan`**.
  - *Biaya Hosting, DB & Bandwidth:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis (review dokter/ahli gizi ginjal & audit UU PDP):* **`Rp 2.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** **`Rp 10.221 / bulan`** (Skenario A WA IDR) atau **`Rp 11.137 / bulan`** (Skenario B WA USD).
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(30.000 − 1.054) / 30.000` = **`96,5%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`65,9%`** (Skenario A) atau **`62,9%`** (Skenario B).
  - *Catatan CAC & Churn:* Pasien HD menjalani terapi jangka panjang sehingga potensi retensi tahunan tinggi, namun beban ekonomi keluarga pasien JKN membatasi daya beli B2C sehingga jalur kemitraan unit dialisis swasta/RS lebih realistis.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (menurunkan komplikasi fatal dan kematian dini akibat Penyakit Tidak Menular kronis melalui pengelolaan diri pasien PGK) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif 6 Kriteria Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat realitas masakan berkuah dan bumbu aditif Indonesia pada pasien PGK/HD berdasarkan data SKI 2023 dan IRR 2023.
- **2. Inovasi & Kualitas Solusi (20%):** Berbeda tegas dari aplikasi kalori/diabetes: fokus pada mililiter cairan harian, *leaching* dapur lokal, deteksi aditif fosfat kemasan, dan penolakan tebak volume foto kuah buram.
- **3. Rancangan Implementasi AI (20%):** Menggunakan VLM untuk pembacaan komposisi label dan LLM hanya untuk pemetaan TKPI/ringkasan perawat tanpa menyerahkan kalkulasi ambang batas klinis ke LLM.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Unit economics sehat (`62,9%–65,9%` margin operasional kotor sebelum CAC) dengan segmen klinik dialisis swasta (63% unit renal di IRR) yang sensitif terhadap efisiensi layanan dan pencegahan komplikasi pra-HD.
- **5. Potensi Dampak Transformasional (15%):** Mengurangi kecemasan keluarga saat memasak dan membantu pasien menjaga *IDWG* lebih stabil antar-sesi HD.
- **6. Kualitas Penyampaian & UX (10%):** Ikon gelas belimbing/sendok sayur yang sangat akrab bagi ibu rumah tangga dan demo penolakan foto semangkuk soto buram.

---

# HW-08 — ZonaNapas AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **ZonaNapas AI**
- **Tagline:** *Rencana Aksi Harian Asma & PPOK Berbasis Input Manual Peak-Flow Meter, Pemicu Lokal Lingkungan, dan Triase Zona GINA/GOLD Deterministik*
- **Ringkasan:** **ZonaNapas AI** adalah pendamping manajemen harian berbasis PWA untuk pasien asma dan Penyakit Paru Obstruktif Kronis (PPOK) di rumah yang menerjemahkan Rencana Aksi Asma/PPOK tertulis dari dokter (*Asthma/COPD Action Plan*) menjadi panduan zona **Hijau, Kuning, dan Merah** berdasarkan **input manual angka *Peak Expiratory Flow* (PEF) dari alat *peak-flow meter* fisik** (atau kuesioner gejala tertutup jika pasien belum memiliki alat) serta pencatatan pemicu lokal khas Indonesia seperti asap bakar sampah, debu jalanan/renovasi, obat nyamuk bakar, cuaca lembap, dan asap rokok. Secara desain keselamatan ketat, sistem menolak mengukur napas lewat mikrofon ponsel atau membaca jarum *peak-flow* via kamera yang rentan galat paralaks, sehingga seluruh triase zona berjalan deterministik mengikuti nilai *Personal Best* yang diverifikasi dokter.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi asma berdasarkan diagnosis dokter pada seluruh kelompok umur di Indonesia tercatat sebesar **1,6%** (sekitar **877.531 orang**), lebih tinggi di perkotaan (**1,9%**) dibanding perdesaan (**1,3%**), dan pada usia **$\ge 15$ tahun** mencapai **1,8%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Sementara itu, berdasarkan **Riskesdas Kemenkes RI 2013**, prevalensi PPOK pada penduduk usia **$\ge 30$ tahun** tercatat sebesar **3,7%** `[TERVERIFIKASI: Kemenkes RI Riskesdas, 2013]`, yang sangat dipengaruhi paparan asap rokok dan polusi udara/biomassa.
  - Eksaserbasi (serangan sesak akut) asma dan PPOK sering didahului penurunan fungsi paru bertahap selama 1–3 hari sebelum serangan berat terjadi, namun pasien di rumah kerap hanya mengandalkan inhaler pereda (*reliever*) berulang tanpa memantau tren penurunan PEF maupun pemicu lingkungan sekitar `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa pasien asma dan PPOK masih sering berakhir di IGD akibat serangan sesak mendadak? -> Karena penurunan fungsi saluran napas awal di rumah sering diabaikan sampai dada terasa sangat berat.
  2. *Why 2:* Mengapa pasien jarang menjalankan Rencana Aksi Asma/PPOK tertulis dari dokter secara konsisten? -> Karena lembar rencana aksi kertas sering hilang atau membingungkan saat harus menghitung sendiri persentase dari nilai terbaik pribadi (*Personal Best* 80% / 50%).
  3. *Why 3:* Mengapa pasien yang memiliki *peak-flow meter* mekanik sederhana jarang memakainya setiap hari? -> Karena tidak ada pencatatan tren yang langsung mengaitkan angka L/menit dengan langkah aksi spesifik maupun pemicu lingkungan sekitar rumah (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa pemicu serangan lokal (mis. pembakaran sampah sore hari di kompleks atau kabut asap/PM2.5 lokal) sulit dipetakan untuk kontrol dokter? -> Karena saat kontrol bulanan pasien lupa kapan tepatnya gejala memburuk dan pemicu apa yang mendahuluinya.
  5. *Why 5 (Akar Sistemik):* Tidak ada jembatan harian berambang aman yang menggabungkan protokol zona terverifikasi dokter dengan log angka *peak-flow* manual dan catatan pemicu lingkungan lokal di Indonesia.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Pasien Asma Dewasa:** Mbak Dinar (31 tahun), staf administrasi di Bekasi yang memiliki asma persisten ringan dan kerap kambuh saat tetangga membakar sampah sore hari atau saat debu jalanan tinggi, namun sering lupa membawa catatan *peak-flow* saat kontrol poli paru.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Pasien PPOK & Keluarga:** Pak Agus (61 tahun), mantan perokok dengan PPOK stabil yang sering sesak ketika cuaca dingin/lembap, dibantu putrinya saat mencatat gejala harian untuk kontrol PROLANIS/RS.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik ZonaNapas AI |
|---|---|---|---|
| **Buku Harian Kertas + Kalkulator Persentase** | Murah, tidak perlu baterai/internet | Merepotkan menghitung 80% dan 50% dari *Personal Best* setiap pagi; tidak melacak tren pemicu atau memberi pengingat cuaca/AQI | Menghitung zona Hijau/Kuning/Merah otomatis secara deterministik + melacak korelasi pemicu lokal untuk kontrol dokter |
| **Aplikasi *Asthma Tracker* Luar Negeri** | Grafik PEF rapi | Berbahasa Inggris, tidak memuat konteks pemicu lokal Indonesia (obat nyamuk bakar, asap sampah, dapur kayu), dan tidak memisahkan kehati-hatian PPOK | Kontekstual dengan pemicu lokal Indonesia, tersedia klip audio panduan luring Bahasa Indonesia, dan memisahkan alur asma vs PPOK |
| **Smart Peak-Flow Meter Bluetooth Komersial** | Pembacaan angka otomatis ke HP | Harga perangkat mahal (>Rp 700 ribu–1,5 juta), sulit dijangkau pasien BPJS/JKN | Bekerja dengan *peak-flow meter* mekanik standar murah (Rp 150–250 ribu) lewat input angka manual tervalidasi, atau mode gejala tanpa alat |
| **Aplikasi Pengukur Napas via Mikrofon Ponsel** | Tidak butuh alat tambahan | Akurasi akustik sangat dipengaruhi jarak mulut, kebisingan ruangan, dan tipe mikrofon ponsel | **Secara sengaja tidak memakai mikrofon**, menjaga keselamatan dengan mengandalkan alat fisik terkalibrasi atau triase gejala tertutup |

## 4) Konsep Solusi & Prinsip HCAI (Non-Diagnosis + Reject-by-Default)
- **Alur Solusi Utama:**
  1. **Onboarding Rencana Aksi Dokter (*Human-Verified Source of Truth*):** Pasien memotret lembar *Asthma/COPD Action Plan* atau resep kontrolnya (dengan masking identitas di klien) dan mengonfirmasi **kategori kondisi (Asma vs PPOK)**, **nilai *Personal Best* PEF (L/menit)**, serta **instruksi Zona Hijau/Kuning/Merah** sesuai arahan dokter. Jika tidak punya nilai *Personal Best*, sistem tetap mengizinkan mode pemantauan gejala tanpa menebak angka target PEF.
  2. **Check-in Pagi/Sore Berbasis Input Angka Manual + Pemicu Lokal:** Pasien mengetik angka skala *peak-flow meter* mekaniknya (mis. `340 L/mnt`) dan menandai gejala dengan tombol besar berpasangan audio lokal (*"Napas lega"*, *"Mengi/bengek"*, *"Batuk malam"*, *"Harus pakai inhaler pereda >2×"*, *"Susah bicara kalimat utuh"*) plus catatan pemicu suara/tombol (*asap sampah*, *debu*, *obat nyamuk*, *dingin*).
  3. **Keluaran Zona Aksi Deterministik & Rekap Kontrol Poli:** Mesin aturan langsung menghitung persentase terhadap *Personal Best* dan memetakan ke **Zona Hijau** ($\ge 80\%$ tanpa gejala berat), **Zona Kuning** ($50\%–79\%$ atau gejala perburukan: jalankan langkah Zona Kuning dokter & pantau ulang dalam 20 menit), atau **Zona Merah** ($<50\%$ atau tanda bahaya klinis).
- **Prinsip HCAI, Non-Diagnosis & Reject-by-Default:**
  - **Non-Diagnosis & Batas Pengukuran Fisik:** Sistem **bukan alat diagnosis asma/PPOK**, tidak menghitung fungsi paru dari suara tiupan mikrofon, tidak membaca jarum *peak-flow* melalui kamera, dan **tidak menentukan atau menaikkan dosis obat kortikosteroid/inhaler di luar rencana aksi yang sudah ditulis dokter**.
  - **Reject-by-Default & Kehati-hatian PPOK:** Jika pengguna mengetik angka tidak masuk akal (mis. `50` atau `950 L/mnt` yang kemungkinan salah ketik) atau memilih kategori PPOK dengan keluhan sesak memberat/dahak berubah warna kehijauan/demam, sistem menolak meredakan kekhawatiran secara otomatis dan langsung merekomendasikan evaluasi medis. Pada **Zona Merah** (PEF $<50\%$, sulit bicara satu kalimat, bibir/kuku kebiruan, atau inhaler pereda tidak memberi perbaikan dalam 15–20 menit), layar langsung mengeluarkan alarm audio lokal: **"ZONA MERAH — JALANKAN OBAT DARURAT SESUAI RENCANA DOKTER & SEGERA MENUJU IGD / HUBUNGI 119"** (serta peringatan khusus bagi pasien PPOK agar tidak menaikkan aliran oksigen sendiri tanpa instruksi nakes).

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) hanya saat *onboarding* untuk menyalin teks dari foto lembar rencana aksi dokter / label inhaler pasien; (b) **`gpt-4o-mini-transcribe`** untuk transkripsi catatan suara pemicu lingkungan opsional; (c) **`gpt-4o-mini`** (Structured Output) hanya untuk mengekstrak tag pemicu lokal dan merangkum log 30 hari menjadi laporan 1 halaman bagi dokter poli paru—**nol keterlibatan LLM dalam penentuan Zona Hijau/Kuning/Merah**.
  - *Deterministik:* (a) Mesin aturan zona GINA/GOLD (kalkulator `% Personal Best` + aturan *override* gejala merah); (b) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg`, `Rp 0`, luring); (c) Pengambil data indeks kualitas udara lokal (cache periodik saat daring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto lembar rencana aksi saat *onboarding* (dengan bingkai *client-side mask* menutup Nama/NIK/nomor rekam medis) serta input angka PEF manual dan catatan suara pemicu harian.
  2. *Titik Pertama & Redaksi:* Foto rencana aksi yang sudah ditutup area identitasnya dikirim lewat TLS ke backend Indonesia lalu ke `Gemini 3.5 Flash-Lite` (transfer lintas negara sesuai Pasal 56 UU PDP). Bila teks identitas ditulis di bagian tengah resep di luar kotak masker, data piksel tersebut tetap terkirim; oleh karena itu pengguna wajib memeriksa pratinjau blur/masker sebelum unggah.
  3. *Audio Suara Opsional:* Dikirim via TLS ke `gpt-4o-mini-transcribe` sebelum diproses lokal; pengguna diberi peringatan awal agar tidak menyebut identitas pribadi.
  4. *Consent & Retensi:* Riwayat pernapasan dan obat termasuk **data pribadi spesifik** (UU PDP No. 27/2022) sehingga membutuhkan *explicit consent* langsung dari pasien (atau orang tua/wali bila pasien remaja di bawah umur sesuai Pasal 25 UU PDP). Log disimpan terenkripsi dengan retensi 180 hari untuk pemantauan pola musiman dan dapat dihapus kapan saja.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Input Angka Peak-Flow Manual + Triase Zona:* Input angka & tombol + aturan deterministik (`10 ms p50 / 25 ms p95`) + klip audio lokal (`15 ms / 30 ms`) = **Total `25 ms p50` / `55 ms p95` lokal (berjalan penuh secara luring)**.
  - *Jalur Catatan Suara Pemicu Lokal:* Unggah audio (`350 ms / 1.000 ms`) + STT `gpt-4o-mini-transcribe` (`550 ms / 1.300 ms`) + tag pemicu & ringkas `gpt-4o-mini` (`500 ms / 1.100 ms`) + render & klip lokal (`25 ms / 50 ms`) = **Total `1.425 ms p50` / `3.450 ms p95`**.
  - *Jalur Onboarding Foto Rencana Aksi Dokter:* Masking lokal (`50 ms / 100 ms`) + unggah (`450 ms / 1.350 ms`) + VLM `Gemini 3.5 Flash-Lite` (`1.000 ms / 2.400 ms`) + render konfirmasi (`120 ms / 250 ms`) = **Total `1.620 ms p50` / `4.100 ms p95`**.
- **Evaluasi Keselamatan Wajib `[BELUM DIUJI SECARA KLINIS]`:**
  - Mode kegagalan berbahaya: (1) Pasien memasukkan angka *peak-flow* normal (Zona Hijau) padahal sedang mengalami sesak berat atau gagal bicara -> diatasi dengan aturan *worst-wins* (gejala berat selalu mengalahkan angka PEF untuk menaikkan status ke Zona Merah); (2) Pasien PPOK meniru protokol penyelamatan asma dosis tinggi tanpa arahan dokter -> diatasi dengan pemisahan alur aturan Asma vs PPOK sejak *onboarding*.
  - Rencana uji: Evaluasi oleh **dokter spesialis paru (Sp.P)** pada minimal 60 skenario variasi asma dan PPOK (termasuk skenario konflik antara angka PEF vs gejala klinis) `[BELUM DIUJI]`.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA kalkulator Zona Hijau/Kuning/Merah (input manual PEF + mode tanpa alat) + klip audio lokal | **LIVE** | Berjalan penuh secara lokal dan tahan mati sinyal di aula ITB |
| Ekstraksi lembar rencana aksi dokter sintetis (`Gemini 3.5 Flash-Lite`) | **LIVE (dengan Fallback)** | Memanggil VLM live dengan fallback JSON cache + input manual |
| Pencatat pemicu lokal suara + peta korelasi mini untuk kontrol dokter | **LIVE** | Berjalan dengan `gpt-4o-mini-transcribe` & `gpt-4o-mini` (fallback cache luring tersedia) |
| Peringatan dini AQI/asap lewat WhatsApp & sinkronisasi AQI *real-time* | **SIMULASI** | Menggunakan data AQI statis tersimulasi dan panel pratinjau WhatsApp |
| Audit klinis PDPI & uji lapangan pasien PROLANIS | **ROADMAP** | Rencana uji setelah kompetisi |

## 7) Kelayakan Bisnis, Unit Economics Jujur & SDG
- **Mekanisme Pendapatan:** Model **B2B** ke klinik paru/klinik utama/perusahaan asuransi kesehatan dan **B2C** langganan pasien/keluarga (`Rp 12.000 / pasien aktif / bulan` `[ASUMSI]`).
- **Unit Economics Jujur (per 1 Pasien Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI `[ASUMSI]`:* 2× foto rencana aksi/inhaler (`Gemini 3.5 Flash-Lite`: `3.000 in, 800 out` = `$0,00290`) + 6 menit STT catatan pemicu (`gpt-4o-mini-transcribe` = `$0,01800`) + 15× ringkasan pemicu/kontrol (`gpt-4o-mini`: `13.500 in, 3.750 out` = `$0,004275`) = **`$0,025175 × Rp 18.392 ≈ Rp 463 / bulan`**.
  - *Biaya Audio Keluaran:* **`Rp 0`** (klip audio lokal statis).
  - *Biaya Kanal Pesan (4 pesan WhatsApp Utility per bulan untuk peringatan polusi lokal & tindak lanjut Zona Kuning):*
    - *Skenario A (Meta IDR `Rp 395,88/pesan`):* `4 × Rp 395,88` = **`Rp 1.584 / bulan`**.
    - *Skenario B (USD BSP `Rp 510,38/pesan`):* `4 × Rp 510,38` = **`Rp 2.042 / bulan`**.
  - *Biaya Hosting, DB, Cache AQI & Bandwidth:* **`Rp 1.000 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis (review Sp.P & audit UU PDP):* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** **`Rp 5.747 / bulan`** (Skenario A WA IDR) atau **`Rp 6.205 / bulan`** (Skenario B WA USD).
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(12.000 − 463) / 12.000` = **`96,1%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`52,1%`** (Skenario A) atau **`48,3%`** (Skenario B).
  - *Catatan CAC & Churn:* Penyakit kronis pernapasan bersifat jangka panjang, namun pengguna B2C sering berhenti mencatat jika asma sedang stabil berbulan-bulan (*churn* musiman tinggi); karena itu penempatan sebagai layanan pendamping klinik paru/PROLANIS menekan CAC.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (pengendalian eksaserbasi penyakit pernapasan kronis) dan **SDG 3.9** (pengurangan dampak paparan polusi udara dan asap lokal terhadap kesehatan pernapasan) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif 6 Kriteria Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab kesenjangan antara rencana aksi dokter dan pemantauan harian di rumah berbasis data SKI 2023 (asma) dan Riskesdas 2013 (PPOK).
- **2. Inovasi & Kualitas Solusi (20%):** Menolak klaim berlebihan pengukuran napas via mikrofon dan menerapkan aturan *worst-wins* deterministik antara angka *peak-flow* manual dan gejala klinis.
- **3. Rancangan Implementasi AI (20%):** Memakai AI pada pembacaan resep/rencana aksi serta penandaan pemicu lingkungan lisan, dengan jalur triase inti bekerja penuh secara luring.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Biaya sangat ringan (`Rp 5.747–6.205/bln`) dengan margin operasional riil `48,3%–52,1%` sebelum CAC.
- **5. Potensi Dampak Transformasional (15%):** Membantu pasien mengenali pemicu lingkungan spesifik sebelum eksaserbasi berujung ke IGD.
- **6. Kualitas Penyampaian & UX (10%):** Demo langsung skenario konflik (angka PEF tampak sedang tetapi pasien melapor sulit bicara kalimat utuh -> sistem langsung menaikkan ke Zona Merah).

---

# HW-09 — AlihBaring AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **AlihBaring AI**
- **Tagline:** *Pendamping Caregiver Rumah Tangga untuk Jadwal Alih Baring 2 Jam dan Skrining Awal Kemerahan Kulit Berbatas Ketat Guna Mencegah Luka Tekan (Dekubitus)*
- **Ringkasan:** **AlihBaring AI** adalah aplikasi pendamping paliatif dan perawatan jangka panjang berbasis PWA untuk *caregiver* keluarga yang merawat pasien tirah baring (*bed rest* lama akibat pasca-stroke, fraktur panggul, demensia lanjut, atau penyakit terminal) di rumah. Sistem memadukan jadwal alih baring (*repositioning*) tiap **2 jam** beserta panduan posisi bantal ganjal dalam klip audio luring, catatan pergantian popok/kelembapan kulit, serta skrining visual terbatas khusus area non-intim (seperti tumit dan siku) dengan kartu referensi warna putih dan pemeriksaan taktil *blanching test* (tekan jari 3 detik). Berbeda dari alat diagnosis luka, **AlihBaring AI** melarang keras pemotretan area intim/sakrum ke cloud, menolak menilai stadium luka terbuka, dan langsung merujuk pasien ke perawat luka/Puskesmas bila ditemukan kulit tidak utuh atau kemerahan menetap.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data **BPS (*Statistik Penduduk Lanjut Usia*, 2024)** mencatat proporsi penduduk lanjut usia ($\ge 60$ tahun) di Indonesia mencapai sekitar **12%** dari populasi dengan rasio ketergantungan lansia sebesar **17,76** `[TERVERIFIKASI: BPS, 2024]`.
  - Sementara itu, **Survei Kesehatan Indonesia (SKI) 2023** mencatat prevalensi stroke berdasarkan diagnosis nakes pada penduduk usia $\ge 15$ tahun mencapai **8,3 per 1.000 penduduk** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]` — salah satu penyebab utama pasien menjalani tirah baring jangka panjang di rumah tangga.
  - Pedoman klinis internasional pencegahan luka tekan (*dekubitus*) serta praktik keperawatan di Indonesia menetapkan bahwa pencegahan pada pasien imobilisasi menuntut **alih baring rutin setiap 2 jam sekali** (disesuaikan kondisi pasien & permukaan alas tidur), manajemen kelembapan kulit/popok, dan pemantauan tanda kemerahan dini pada tonjolan tulang `[TERVERIFIKASI: EPUAP/NPIAP/PPPIA Guideline, 2019 & praktik keperawatan Kemenkes RI]`. Di rumah tangga, *caregiver* keluarga sering kewalahan dan baru membawa pasien ke fasilitas kesehatan setelah kulit terkelupas atau membusuk hingga berisiko sepsis `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa pasien tirah baring di rumah sering mengalami luka tekan derajat lanjut hingga memerlukan rawat inap ulang atau debridement? -> Karena kerusakan kulit stadium awal (kemerahan menetap) luput terdeteksi di balik sprei/popok dan jadwal alih baring sering terlewat.
  2. *Why 2:* Mengapa *caregiver* keluarga gagal melakukan alih baring tiap 2 jam dan inspeksi kulit secara konsisten? -> Karena satu keluarga sering bergantian menjaga pasien tanpa catatan serah terima posisi terakhir, ditambah kelelahan emosional dan fisik (*caregiver burnout*).
  3. *Why 3:* Mengapa kemerahan awal pada kulit orang Indonesia (sawo matang hingga gelap) sering tidak disadari oleh keluarga? -> Karena kemerahan dini pada kulit berpigmen gelap tidak selalu tampak merah terang di mata awam, sehingga perlu kombinasi pemeriksaan rabaan hangat/keras dan *blanching test*.
  4. *Why 4:* Mengapa keluarga sering terlambat memanggil perawat luka/Puskesmas atau justru mengoleskan obat/ramuan sembarangan? -> Karena tidak ada batas tegas kapan perubahan kulit masih bisa dicegah dengan *offloading* bantal versus kapan harus ditangani tenaga medis profesional (`[HIPOTESIS]`).
  5. *Why 5 (Akar Sistemik):* Belum ada alat bantu koordinasi *caregiver* rumah tangga berpagar privasi ketat yang menertibkan jadwal alih baring 2 jam, memandu deteksi dini tanpa mengunggah gambar area intim, dan mempercepat rujukan ke layanan perawatan luka rumah (*homecare*).

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Caregiver Keluarga:** Ibu Ratih (44 tahun) dan adiknya Mas Eko (38 tahun) yang bergantian merawat ayah mereka, Pak Slamet (72 tahun), yang mengalami tirah baring pasca-stroke berat di Yogyakarta. Mereka kerap lupa kapan terakhir kali Pak Slamet dimiringkan ke sisi kiri atau kanan saat berganti jaga siang ke malam.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Perawat Homecare / Puskesmas:** Ners Budi (35 tahun), perawat koordinator program *homecare* Puskesmas yang membina puluhan lansia *total care* di wilayah kecamatan.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik AlihBaring AI |
|---|---|---|---|
| **Jam Putar Kertas (*Turning Clock*) di Dinding** | Sederhana, murah, terlihat langsung | Tidak berbunyi saat malam hari, tidak memandu teknik ganjal bantal yang benar, dan tidak mencatat riwayat kulit | Alarm lokal PWA 2 jam dengan klip audio panduan posisi + log serah terima antar-*caregiver* |
| **Alarm Ponsel Biasa** | Gratis, selalu tersedia | Tidak melacak rotasi sisi (Kiri -> Terlentang -> Kanan), tidak terhubung antara dua anggota keluarga yang bergantian jaga | Mengunci urutan rotasi sisi miring 30° & menyinkronkan status serah terima ke *caregiver* berikutnya |
| **Konsultasi Foto Luka ke Grup Chat Keluarga/Kenalan** | Cepat mendapat respons | Sangat melanggar privasi tubuh lansia, rawan saran salep/obat tradisional berbahaya pada luka terbuka | **Melarang foto area intim**, menggunakan skrining visual terbatas hanya area aman + kartu putih, serta triase rujukan medis ketat |
| **GerakPulih AI (`HW-03`, Latihan Duduk Pasca-Stroke)** | Membantu rehabilitasi motorik aktif pasien stroke yang mampu duduk | Tidak ditujukan untuk pasien tirah baring total (*bedbound*) dengan risiko luka tekan | Melengkapi celah pasien *total care* yang belum mampu duduk dengan fokus pencegahan luka tekan & manajemen kelembapan |

## 4) Konsep Solusi & Prinsip HCAI (Non-Diagnosis + Reject-by-Default)
- **Alur Solusi Utama:**
  1. **Jadwal & Serah Terima Alih Baring 2 Jam Luring:** *Caregiver* mengaktifkan profil pasien tirah baring dan menerima alarm lokal tiap 2 jam dengan panduan posisi miring 30° (bukan 90° penuh agar tidak menekan trokanter pinggul) serta penempatan bantal di bawah betis agar tumit melayang (*heel offloading*) lewat klip audio statis luring. Jika ada dua *caregiver* bergantian, log posisi terakhir tersinkronisasi saat daring.
  2. **Ceklis Taktil & *Blanching Test* untuk Area Sensitif (Tanpa Foto):** Untuk area bokong/sakrum dan lipatan selangkangan, sistem **dilarang meminta foto**. *Caregiver* dipandu melakukan pemeriksaan kebersihan popok serta **uji tekan jari 3 detik (*blanching test*)** dan rabaan suhu/kekerasan kulit secara taktil dengan input tombol Ya/Tidak.
  3. **Skrining Visual Terbatas Area Non-Intim (Tumit, Siku, Pergelangan Kaki):** Khusus area kulit non-intim, *caregiver* dapat memotret jarak dekat dengan **kartu referensi warna putih/kertas HVS di samping kulit** untuk membantu koreksi pencahayaan rumah yang redup/kuning. VLM hanya melakukan pra-penyaringan tanda awal (*kemungkinan iritasi/kemerahan superfisial* vs *ditolak untuk evaluasi perawat*).
- **Prinsip HCAI, Non-Diagnosis & Reject-by-Default:**
  - **Non-Diagnosis & Larangan Terapi Luka:** *"AlihBaring AI bukan alat diagnosis stadium dekubitus (Stadium I–IV), tidak menggantikan perawat luka/dokter, dan tidak pernah merekomendasikan salep, antibiotik, atau jenis balutan luka terbuka."*
  - **Reject-by-Default pada Kulit Tidak Utuh, Pencahayaan Buruk, & Kulit Gelap:** Jika VLM atau ceklis mendeteksi **lepuhan, kulit terkelupas, luka terbuka, cairan/nanah, atau jaringan gelap**, atau jika foto buram/tanpa kartu referensi putih, sistem **menolak menilai ringan** dan langsung menginstruksikan pemeriksaan perawat luka/Puskesmas dalam 24 jam. Karena kamera kerap gagal membedakan eritema dini pada **kulit sawo matang/gelap**, sistem mewajibkan konfirmasi taktil (*apakah area terasa lebih hangat, lebih keras/bengkak, atau nyeri saat ditekan?*): bila jawabannya "Ya", sistem tetap menaikkan eskalasi meski foto terlihat normal. Demam/menggigil/bau menyengat langsung memicu instruksi IGD/119 (waspada sepsis).

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) terbatas untuk memeriksa kejelasan foto area tumit/siku non-intim, keberadaan kartu referensi putih, dan mendeteksi ada-tidaknya kerusakan permukaan kulit atau tanda kemerahan permukaan yang mencurigakan—**tidak pernah memberi label "Aman Sepenuhnya" atau menentukan stadium luka**; (b) **`gpt-4o-mini-transcribe`** untuk transkripsi catatan suara singkat *caregiver* (mis. konsistensi asupan makan/popok); (c) **`gpt-4o-mini`** (Structured Output) merapikan rekap kondisi mingguan untuk perawat *homecare*.
  - *Deterministik:* (a) Mesin penjadwal rotasi posisi alih baring 2 jam & pengingat ganti popok; (b) Mesin aturan eskalasi kombinasi jawaban taktil (*blanching test*, suhu kulit, integritas kulit, demam) + hasil pra-skrining VLM; (c) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg`, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Log tombol alih baring/uji taktil, catatan suara *caregiver*, atau foto jarak dekat khusus area tumit/siku non-intim.
  2. *Titik Pertama & Redaksi:* Validasi ukuran/crop jarak dekat dan pemeriksaan blur berlangsung di perangkat klien sebelum foto dikirim via TLS ke backend Indonesia lalu ke `Gemini 3.5 Flash-Lite` (transfer lintas negara sesuai Pasal 56 UU PDP). **Aturan keras:** Aplikasi melarang foto berjarak jauh yang memperlihatkan wajah atau bagian tubuh intim; bila VLM mendeteksi foto tubuh luas/wajah/area sensitif, gambar langsung ditolak dan tidak disimpan di server.
  3. *Audio Suara Opsional:* Dikirim via TLS ke `gpt-4o-mini-transcribe`; *caregiver* diperingatkan agar tidak menyebut nama lengkap atau identitas pasien.
  4. *Consent Subjek Data & Wali Sah:* Karena pasien tirah baring mungkin lemah atau mengalami penurunan kesadaran/demensia, UU PDP No. 27/2022 menuntut *explicit consent* dari **pasien langsung apabila masih sadar penuh**, atau dari **wali/pengampu sah** disertai penandaan status perwakilan hukum apabila pasien tidak cakap memberi persetujuan. Foto area kulit yang diproses dihapus setelah ekstraksi fitur selesai (tidak disimpan jangka panjang di server pihak ketiga sesuai ketentuan retensi API, sementara log teks terenkripsi disimpan maks 90 hari di backend aplikasi untuk riwayat *homecare*).
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Alarm & Log Alih Baring 2 Jam + Checklist Taktil:* Timer & input tombol posisi (`10 ms p50 / 25 ms p95`) + klip audio panduan lokal (`20 ms / 40 ms`) = **Total `30 ms p50` / `65 ms p95` lokal (berjalan penuh secara luring)**.
  - *Jalur Skrining Foto Area Tumit/Siku Terbatas:* Validasi *viewfinder* & kartu putih di klien (`80 ms / 160 ms`) + unggah (`500 ms / 1.450 ms`) + VLM `Gemini 3.5 Flash-Lite` (`1.100 ms / 2.600 ms`) + gerbang aturan integritas kulit & render (`40 ms / 90 ms`) = **Total `1.720 ms p50` / `4.300 ms p95`**.
  - *Jalur Catatan Suara Caregiver + Rekap Mingguan:* Unggah audio (`350 ms / 1.000 ms`) + STT `gpt-4o-mini-transcribe` (`550 ms / 1.300 ms`) + format ringkas `gpt-4o-mini` (`500 ms / 1.150 ms`) + render (`30 ms / 60 ms`) = **Total `1.430 ms p50` / `3.510 ms p95`**.
- **Evaluasi Keselamatan Wajib `[BELUM DIUJI SECARA KLINIS]`:**
  - Mode kegagalan berbahaya: (1) *False negative* kemerahan Stadium I pada kulit gelap di kamar berpencahayaan lampu kuning -> dimitigasi dengan kewajiban kartu referensi putih + pemeriksaan taktil kehangatan/pengerasan kulit (*induration*); (2) *Caregiver* mengunggah foto luka terbuka parah atau area sensitif -> ditolak di gerbang aturan & langsung diarahkan ke IGD/perawat luka.
  - Rencana uji: Evaluasi oleh **perawat spesialis luka (WOCN) / dokter geriatri** pada minimal 60 foto kulit sintetis/aset klinis berizin lintas warna kulit Indonesia (termasuk pencahayaan redup dan kasus kulit lecet/melepuh) untuk mengukur *sensitivity/recall* kasus berisiko `[BELUM DIUJI]`.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA timer alih baring 2 jam, rotasi posisi, panduan audio luring & ceklis taktil *blanching test* | **LIVE** | Berjalan penuh secara luring di browser ponsel maupun laptop |
| Skrining foto area tumit/siku dengan deteksi kartu putih & pagar *Reject-by-Default* (`Gemini 3.5 Flash-Lite`) | **LIVE (dengan Fallback)** | Memanggil VLM live dengan foto sampel terkurasi & fallback JSON cache |
| Sinkronisasi serah terima antar-*caregiver* & rekap SBAR perawat *homecare* | **LIVE (Lokal/Mock DB)** | Ditampilkan antara dua tab browser sebagai simulasi dua *caregiver* |
| Eskalasi WhatsApp saat 2 siklus alih baring terlewat | **SIMULASI** | Panel pratinjau pesan WhatsApp ke anggota keluarga cadangan |
| Validasi klinis perawat luka WOCN & uji coba keluarga pasien *homecare* | **ROADMAP** | Wajib dijalankan pasca-hackathon sebelum peluncuran |

## 7) Kelayakan Bisnis, Unit Economics Jujur & SDG
- **Mekanisme Pendapatan:** Model **B2B2C** melalui agen layanan *homecare*, panti wreda, klinik geriatri, atau paket keluarga perawat lansia (`Rp 20.000 / pasien aktif / bulan` `[ASUMSI]`).
- **Unit Economics Jujur (per 1 Pasien Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI `[ASUMSI]`:* 8× skrining foto terbatas area tumit/siku (`Gemini 3.5 Flash-Lite`: `14.400 in, 3.600 out` = `$0,01332`) + 8 menit STT catatan suara (`gpt-4o-mini-transcribe` = `$0,02400`) + 12× rekap *homecare* (`gpt-4o-mini`: `12.000 in, 3.600 out` = `$0,00396`) = **`$0,04128 × Rp 18.392 ≈ Rp 759 / bulan`**.
  - *Biaya Audio Keluaran:* **`Rp 0`** (klip audio lokal statis; alarm tiap 2 jam memakai notifikasi PWA lokal tanpa mengirim ratusan WA per bulan).
  - *Biaya Kanal Pesan (6 pesan WhatsApp Utility per bulan khusus eskalasi ke caregiver pengganti bila 2 jadwal terlewat & rekap mingguan):*
    - *Skenario A (Meta IDR `Rp 395,88/pesan`):* `6 × Rp 395,88` = **`Rp 2.375 / bulan`**.
    - *Skenario B (USD BSP `Rp 510,38/pesan`):* `6 × Rp 510,38` = **`Rp 3.062 / bulan`**.
  - *Biaya Hosting, DB & Bandwidth:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis (review perawat luka/geriatri & audit UU PDP):* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** **`Rp 7.834 / bulan`** (Skenario A WA IDR) atau **`Rp 8.521 / bulan`** (Skenario B WA USD).
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(20.000 − 759) / 20.000` = **`96,2%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`60,8%`** (Skenario A) atau **`57,4%`** (Skenario B).
  - *Catatan CAC & Churn:* Layanan perawatan lansia tirah baring rentan terhenti mendadak akibat rawat inap atau wafatnya pasien; kemitraan B2B dengan jaringan *homecare*/klinik geriatri menekan CAC dibanding pemasaran ritel satuan.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.8** (kualitas perawatan jangka panjang dan paliatif di rumah tangga yang aman dan bermartabat) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif 6 Kriteria Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengisi celah nyata perawatan paliatif & lansia *total care* di rumah tangga (BPS 2024 & SKI 2023) yang jarang tersentuh aplikasi kesehatan digital.
- **2. Inovasi & Kualitas Solusi (20%):** Menggabungkan protokol alih baring luring 2 jam + uji taktil *blanching test* untuk area intim tanpa foto + skrining visual terbatas berkartu referensi putih.
- **3. Rancangan Implementasi AI (20%):** Disiplin membatasi peran VLM hanya pada area aman non-intim dan melarang keras diagnosis stadium luka maupun rekomendasi salep.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Mengunci pengingat 2 jam di PWA lokal agar biaya pesan WhatsApp tetap rendah (`Rp 2.375–3.062/bln`), menghasilkan margin operasional riil `57,4%–60,8%` sebelum CAC.
- **5. Potensi Dampak Transformasional (15%):** Menurunkan beban kelelahan koordinasi *caregiver* keluarga dan mencegah luka tekan stadium berat yang berisiko sepsis.
- **6. Kualitas Penyampaian & UX (10%):** Demo panggung memperlihatkan simulasi dua perangkat *caregiver* berganti jaga serta penolakan tegas ketika foto tidak memakai kartu putih atau menunjukkan kulit terkelupas.

---

# HW-10 — TensiDapur AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TensiDapur AI**
- **Tagline:** *Pengendali Natrium Bumbu Dapur & Pemantau Tekanan Darah Harian untuk Pekerja Usia Produktif Indonesia*
- **Ringkasan:** **TensiDapur AI** adalah pendamping pengendalian hipertensi harian berbasis PWA dan catatan cepat suara/foto untuk orang dewasa usia produktif (25–54 tahun) dan keluarga muda di Indonesia yang sering mengonsumsi natrium tersembunyi dari bumbu dapur maupun jajanan sehari-hari (kecap manis/asin, saus tiram, terasi, tauco, kaldu bubuk/MSG, ikan asin, sambal kemasan, dan kuah mi instan). Berbeda dari penakar indeks glikemik nasi warteg untuk diabetes (*PanduGula*), sistem ini berfokus pada penghitungan anggaran natrium harian (mengacu batas anjuran **$<2.000\text{ mg}$ natrium** atau setara 1 sendok teh garam per hari), pemberian resep substitusi takaran rempah aromatik Indonesia berbasis database TKPI agar rasa masakan tetap sedap tanpa garam berlebih, serta pencatatan tren tekanan darah dari tensimeter manset digital terverifikasi beserta triase krisis hipertensi deterministik.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi hipertensi berdasarkan hasil pengukuran tekanan darah pada penduduk usia **$\ge 18$ tahun** mencapai **30,8%** (dibanding **34,1%** pada Riskesdas 2018), dan sebagian besar penderita belum terdiagnosis atau tidak menyadari kondisinya hingga dilakukan pengukuran langsung `[TERVERIFIKASI: Kemenkes RI SKI, 2023 & Riskesdas, 2018]`.
  - **Permenkes RI Nomor 30 Tahun 2013** menetapkan anjuran batas konsumsi harian dewasa guna menekan risiko PTM (termasuk hipertensi dan stroke) adalah **kurang dari 2.000 mg natrium** atau setara **5 gram (1 sendok teh) garam per hari** `[TERVERIFIKASI: Permenkes RI No. 30 Tahun 2013]`.
  - Di dapur dan meja makan Indonesia, sumber natrium terbesar sering kali bukan garam meja putih semata, melainkan akumulasi dari kecap, terasi, kaldu bubuk penyedap, saus sambal, lauk olahan/ikan asin, dan makanan pesan-antar tinggi bumbu gurih `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa tekanan darah pekerja usia produktif dengan hipertensi atau pra-hipertensi sulit turun meski merasa "tidak banyak menabur garam"? -> Karena asupan natrium harian tetap melampaui batas 2.000 mg melalui bumbu dapur kemasan, lauk olahan, dan makanan warung/ojek daring.
  2. *Why 2:* Mengapa nasihat dokter "kurangi makan asin" sering gagal dijalankan lebih dari dua minggu di rumah? -> Karena masakan tanpa garam terasa hambar dan tidak ada panduan praktis takaran pengganti menggunakan rempah lokal agar lidah tetap puas.
  3. *Why 3:* Mengapa label informasi nilai gizi pada botol kecap atau bumbu sachet jarang dihitung? -> Karena satuan di kemasan sering tertulis per takaran saji kecil (mis. per 15 mL atau 1 sendok makan) dalam miligram natrium, sehingga sulit dikonversi cepat menjadi porsi dari kuota 1 sendok teh garam per hari.
  4. *Why 4:* Mengapa pekerja usia produktif jarang melacak hubungan antara pola makan bumbu harian dan hasil pengukuran tensimeter di rumah? -> Karena catatan angka tensi terpisah di buku kecil atau memori mesin tensimeter, tidak pernah disandingkan dengan pemicu natrium 24–48 jam sebelumnya (`[HIPOTESIS]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat bantu harian berbahasa dan berselera dapur Indonesia yang mengonversi bumbu kemasan menjadi porsi anggaran natrium harian, memberi substitusi rempah konkret, dan mengawal tren tensi dengan pagar keselamatan obat/krisis yang ketat.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Pekerja Usia Produktif:** Mas Bagus (36 tahun), analis pemasaran di Jakarta dengan tensi berkisar 142/92 mmHg yang membeli makan siang di luar dan sering memasak tumisan cepat dengan saus tiram/kecap/kaldu bubuk bersama istrinya pada malam hari.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Dokter FKTP / Klinik Kantor:** dr. Rina (34 tahun), dokter klinik pratama/perusahaan yang menangani peserta PROLANIS hipertensi dan membutuhkan tren tensi 14 hari pasien yang bersih untuk evaluasi terapi obat.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik TensiDapur AI |
|---|---|---|---|
| **Brosur Diet Rendah Garam (DASH) dari Klinik** | Teruji klinis secara prinsip | Daftar makanan sering generik/Barat, tidak menerjemahkan takaran sendok kecap/terasi/kaldu bubuk menjadi sisa kuota harian | Mengonversi takaran sendok bumbu kemasan Indonesia ke persentase kuota `<2.000 mg/hari` dan memberi resep substitusi rempah lokal |
| **Aplikasi Log Tekanan Darah Bawaan Tensimeter Bluetooth** | Pencatatan angka tensi otomatis rapi | Hanya ada pada tensimeter mahal, tidak memahami konteks natrium bumbu dapur maupun pola makan Indonesia | Bisa membaca foto layar tensimeter digital murah apa pun (`Gemini 3.5 Flash-Lite`) + menggabungkan dengan log natrium dapur |
| **PanduGula (`plans/`, Piring Warteg Diabetes)** | Menguraikan porsi nasi/lauk warteg untuk glikemik diabetes | Fokus pada karbohidrat & indeks glikemik, bukan anggaran miligram natrium dari bumbu masak maupun grafik tensimeter | Fokus pada natrium bumbu dapur, substitusi rempah tanpa garam, log tensi 14 hari, dan peringatan krisis hipertensi |
| **Ganti Langsung dengan Garam Diet Kalium (KCl) Tanpa Skrining** | Mudah dibeli di toko daring | **Berbahaya bagi penderita gangguan ginjal (PGK)** karena memicu hiperkalemia fatal | Menyertakan pagar wajib pemeriksaan riwayat ginjal sebelum menyarankan opsi pengganti dan memprioritaskan substitusi rempah alami |

## 4) Konsep Solusi & Prinsip HCAI (Non-Diagnosis + Reject-by-Default)
- **Alur Solusi Utama:**
  1. **Onboarding Profil Medis & Tensimeter (*Human-Verified Source of Truth*):** Pengguna memasukkan target tekanan darah dari dokter FKTP dan menjawab skrining wajib riwayat penyakit penyerta (**apakah memiliki riwayat gangguan ginjal / PGK atau sedang mengonsumsi obat penghemat kalium**). Sistem mewajibkan penggunaan tensimeter manset lengan atas fisik dan menanyakan status kepatuhan obat antihipertensi tanpa mengubah resep.
  2. **Pemindai Label Bumbu Dapur & Kalkulator Substitusi Rempah Lokal:** Saat memasak atau makan, pengguna memotret tabel nilai gizi kecap/saus/bumbu sachet atau menyebutkannya lewat suara singkat (*"tumis kangkung pakai 1 sendok saus tiram dan terasi seujung kuku"*). VLM/LLM memetakan kandungan natrium terhadap kuota `<2.000 mg` per hari lalu menyajikan paket takaran **pengganti rasa gurih/umami alami** (kombinasi bawang putih sangrai, ketumbar, serai, jeruk nipis, asam jawa, daun salam, atau jamur bubuk tanpa garam tambahan).
  3. **Log Foto Layar Tensimeter & Triase Krisis Hipertensi:** Pengguna memotret layar tensimeter digital (atau mengetik angka manual dengan konfirmasi ulang) beserta ceklis gejala singkat. Hasil tensi disandingkan dengan tren natrium 14 hari sebagai PDF/ringkasan siap tunjuk ke dokter FKTP.
- **Prinsip HCAI, Non-Diagnosis & Reject-by-Default:**
  - **Non-Diagnosis & Larangan Ubah Obat:** *"TensiDapur AI bukan alat diagnosis hipertensi, tidak menggantikan dokter, dan dilarang menyarankan penambahan, pengurangan, atau penghentian obat tekanan darah."*
  - **Reject-by-Default & Pagar Keselamatan Khusus:**
    - Sistem **tidak pernah** mengukur tekanan darah dari kamera jari atau sensor optik ponsel.
    - Jika foto layar tensimeter atau tabel gizi buram/terpotong, sistem menolak menebak angka dan meminta input manual terkonfirmasi.
    - **Pagar Hiperkalemia:** Jika pengguna menyatakan memiliki riwayat gangguan ginjal atau belum tahu kondisi ginjalnya, sistem **melarang saran penggunaan garam diet kalium (KCl)** dan mengarahkan murni ke substitusi rempah aromatik.
    - **Krisis Hipertensi Deterministik:** Angka **sistolik $\ge 180\text{ mmHg}$ atau diastolik $\ge 120\text{ mmHg}$**, atau tekanan tinggi disertai *nyeri dada menjalar, sesak napas, sakit kepala hebat mendadak, bicara pelo, lemah sesisi tubuh, atau pandangan kabur*, langsung memicu perintah keras: **"SEGERA PERIKSA KE IGD RS / HUBUNGI 119 — JANGAN MENUNGGU TREN HARIAN"** (sambil mengingatkan untuk mengukur ulang setelah istirahat 5 menit hanya bila tanpa gejala bahaya sama sekali).

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) untuk membaca angka sistolik/diastolik/denyut nadi dari foto layar tensimeter digital dan membaca angka natrium per takaran saji pada foto label gizi bumbu kemasan; (b) **`gpt-4o-mini-transcribe`** untuk transkripsi catatan suara menu masak/jajan (maks 20 detik); (c) **`gpt-4o-mini`** (Structured Output) untuk menyarankan padanan substitusi rempah dari daftar terkurasi dan merangkum tren 14 hari untuk dokter FKTP.
  - *Deterministik:* (a) Mesin aturan krisis hipertensi (`>=180/120 mmHg` dan *red flag* neurologis/kardiak); (b) Kalkulator sisa kuota natrium harian (`<2.000 mg` atau target khusus dokter) & aturan pemblokir KCl bagi riwayat PGK; (c) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg`, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto layar tensimeter digital, foto label gizi kemasan bumbu, atau rekaman suara menu harian.
  2. *Titik Pertama & Redaksi:* Foto layar tensimeter dan kemasan bumbu dipotong/divalidasi di browser klien agar tidak memuat wajah atau dokumen identitas sebelum dikirim via TLS ke backend Indonesia dan `Gemini 3.5 Flash-Lite` (transfer lintas negara sesuai Pasal 56 UU PDP). Karena regex tidak dapat menyaring teks pada piksel gambar mentah, panduan *viewfinder* hanya mengarahkan bingkai ketat ke angka layar tensi atau tabel gizi.
  3. *Audio Suara Opsional:* Dikirim via TLS ke `gpt-4o-mini-transcribe`; aplikasi mengingatkan pengguna untuk tidak menyebut nama lengkap atau informasi pribadi sensitif dalam rekaman.
  4. *Consent & Retensi:* Data tekanan darah dan riwayat obat termasuk **data pribadi spesifik** (UU PDP No. 27/2022) sehingga membutuhkan *explicit consent* langsung dari pengguna dewasa saat registrasi. Log tensi dan natrium disimpan terenkripsi dengan retensi 180 hari (dapat diekspor/dihapus instan oleh pengguna).
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Log Tensimeter Manual + Triase Krisis Hipertensi:* Input angka + gejala + mesin aturan (`10 ms p50 / 25 ms p95`) + klip audio lokal (`15 ms / 30 ms`) = **Total `25 ms p50` / `55 ms p95` lokal (berjalan penuh secara luring)**.
  - *Jalur Scan Label Bumbu / Layar Tensimeter Digital:* Crop & validasi blur lokal (`60 ms / 120 ms`) + unggah (`450 ms / 1.300 ms`) + VLM `Gemini 3.5 Flash-Lite` (`1.000 ms / 2.300 ms`) + kalkulasi batas natrium & substitusi (`20 ms / 50 ms`) + render (`30 ms / 60 ms`) = **Total `1.560 ms p50` / `3.830 ms p95`**.
  - *Jalur Catatan Suara Menu & Substitusi Bumbu:* Unggah audio (`350 ms / 1.000 ms`) + STT `gpt-4o-mini-transcribe` (`550 ms / 1.300 ms`) + saran rempah `gpt-4o-mini` (`520 ms / 1.180 ms`) + render (`30 ms / 60 ms`) = **Total `1.450 ms p50` / `3.540 ms p95`**.
- **Evaluasi Keselamatan Wajib `[BELUM DIUJI SECARA KLINIS]`:**
  - Mode kegagalan berbahaya: (1) VLM salah baca angka 188 menjadi 108 pada layar LCD tensimeter yang silau -> diatasi dengan **layar konfirmasi angka eksplisit oleh pengguna** sebelum disimpan ke log dan penolakan otomatis foto silau/buram; (2) Pasien mengira diet rendah garam berarti boleh berhenti minum obat tensi -> diatasi dengan banner pengingat kepatuhan obat di setiap ringkasan mingguan.
  - Rencana uji: Evaluasi akurasi pembacaan 50 foto layar tensimeter beragam merek/sudut cahaya dan audit 40 skenario substitusi bumbu + krisis hipertensi oleh **dokter FKTP / spesialis penyakit dalam & ahli gizi** `[BELUM DIUJI]`.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA kalkulator anggaran natrium bumbu dapur + resep substitusi rempah + log tensi & triase krisis luring | **LIVE** | Berjalan penuh di browser termasuk saat tanpa internet |
| Pemindai label gizi kecap/bumbu kemasan & foto layar tensimeter digital (`Gemini 3.5 Flash-Lite`) | **LIVE (dengan Fallback)** | Memanggil VLM live disertai konfirmasi angka manual & JSON cache cadangan |
| Input suara menu masakan/warung (`gpt-4o-mini-transcribe` + `gpt-4o-mini`) | **LIVE (dengan Fallback)** | Memanggil STT/LLM live dengan fallback preset menu lokal |
| Pengingat ukur tensi terjadwal via WhatsApp & grafik ekspor dokter FKTP | **SIMULASI** | Panel pratinjau mock WhatsApp & contoh ringkasan PDF |
| Validasi klinis PDGMI/dokter FKTP & uji coba karyawan klinik kantor | **ROADMAP** | Rencana uji lapangan pasca-hackathon |

## 7) Kelayakan Bisnis, Unit Economics Jujur & SDG
- **Mekanisme Pendapatan:** Model **B2B** paket *corporate wellness* untuk klinik perusahaan/asuransi kesehatan dan **B2C** langganan keluarga muda/pekerja (`Rp 15.000 / pengguna aktif / bulan` `[ASUMSI]`).
- **Unit Economics Jujur (per 1 Pengguna Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI `[ASUMSI]`:* 8× scan label gizi bumbu / layar tensimeter (`Gemini 3.5 Flash-Lite`: `11.200 in, 2.800 out` = `$0,01036`) + 6 menit STT suara menu (`gpt-4o-mini-transcribe` = `$0,01800`) + 20× saran substitusi bumbu & rekap 14 hari (`gpt-4o-mini`: `18.000 in, 6.000 out` = `$0,00630`) = **`$0,03466 × Rp 18.392 ≈ Rp 637 / bulan`**.
  - *Biaya Audio Keluaran:* **`Rp 0`** (klip audio lokal statis).
  - *Biaya Kanal Pesan (5 pesan WhatsApp Utility per bulan untuk pengingat ukur tensi 2×/minggu & ringkasan tren):*
    - *Skenario A (Meta IDR `Rp 395,88/pesan`):* `5 × Rp 395,88` = **`Rp 1.979 / bulan`**.
    - *Skenario B (USD BSP `Rp 510,38/pesan`):* `5 × Rp 510,38` = **`Rp 2.552 / bulan`**.
  - *Biaya Hosting, DB & Bandwidth:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis (review dokter/ahli gizi & audit UU PDP):* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** **`Rp 6.816 / bulan`** (Skenario A WA IDR) atau **`Rp 7.389 / bulan`** (Skenario B WA USD).
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(15.000 − 637) / 15.000` = **`95,8%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`54,6%`** (Skenario A) atau **`50,7%`** (Skenario B).
  - *Catatan CAC & Churn:* Penjualan B2C langsung ke individu pra-hipertensi berisiko mengalami *churn* tinggi setelah minggu ke-3 jika tidak ada faktor pengikat; menyasar paket *wellness* HR perusahaan atau klinik PROLANIS menurunkan CAC dan meningkatkan retensi.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (pengendalian faktor risiko kardiovaskular dan stroke akibat hipertensi tidak terkontrol pada usia produktif) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif 6 Kriteria Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat fenomena *silent killer* hipertensi usia produktif (30,8% SKI 2023) melalui titik sentuh nyata: bumbu dapur kemasan Indonesia dan batas G4G1L5 Kemenkes.
- **2. Inovasi & Kualitas Solusi (20%):** Memberi solusi substitusi rempah lokal agar makanan tetap nikmat—bukan sekadar melarang garam—serta memblokir risiko hiperkalemia garam KCl pada pengguna berisiko ginjal.
- **3. Rancangan Implementasi AI (20%):** Memanfaatkan VLM untuk foto label gizi/tensimeter dengan verifikasi manusia wajib (konfirmasi angka layar LCD) serta triase krisis hipertensi deterministik.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Struktur biaya transparan (`Rp 6.816–7.389/bln`) dengan margin operasional riil `50,7%–54,6%` sebelum CAC dan jalur B2B *wellness* kantor.
- **5. Potensi Dampak Transformasional (15%):** Mengubah kebiasaan memasak satu rumah tangga sekaligus menghasilkan laporan tensi 14 hari yang berguna bagi dokter FKTP.
- **6. Kualitas Penyampaian & UX (10%):** Demo panggung sangat dekat dengan audiens kampus/pekerja: memindai botol kecap/kaldu instan untuk melihat persentase kuota garam harian langsung terpotong beserta resep gantinya.
