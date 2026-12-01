# ANALISIS SUBTEMA INCLUSIVE ACCESS & 5 IDE SOLUSI BARU HACKVIDIA 11.0 ITB

**Identifikasi Dokumen:** `plan2/04_ide_inclusive_access.md`  
**Subtema:** Inclusive Access (Tema Utama: *"Human-Centered Engineering in the AI Era"*)  
**Tanggal Penyusunan & Verifikasi Model/Harga:** 2026-12-01  
**Standar Kepatuhan:** `AGENT.md` (Anti-Halusinasi, Label Epistemik Wajib, Data Flow Trace, Anti-Disability Dongle, & Checklist Seksi 12)  
**Batasan Ruang Lingkup:** Dokumen eksplorasi ide baru yang sepenuhnya terpisah dari 12 ide eksisting di `plans/`.

---

## BAGIAN A: ANALISIS SUBTEMA INCLUSIVE ACCESS

### A.1 Hakikat Inclusive Access dalam Paradigma HCAI Hackvidia 11.0
Dalam kerangka *Human-Centered Artificial Intelligence* (HCAI) oleh Ben Shneiderman dan Don Norman—yang memadukan **Otomasi Mesin Tingkat Tinggi (*High Machine Automation*)** dan **Kendali Manusia Tingkat Tinggi (*High Human Control*)**—subtema **Inclusive Access** bukan sekadar membuat fitur aksesibilitas tambahan (*bolt-on accessibility*). Fokus utamanya adalah meruntuhkan hambatan sistemik (*systemic barriers*) yang membuat kelompok rentan kehilangan agensi, martabat, keselamatan hukum, atau partisipasi ekonomi.

Pergeseran desain yang dituntut Hackvidia 11.0 adalah beranjak dari **model medis disabilitas** (menganggap tubuh atau kognisi pengguna sebagai "masalah yang harus diperbaiki mesin") menuju **model sosial aksesibilitas**:
1. **Lingkungan dan format informasi yang gagal menyesuaikan diri** (teks hukum berbelit, trotoar terputus, dasbor toko daring yang hanya ramah motorik halus, layanan publik berbasis 4G penuh) adalah akar eksklusi yang harus direkayasa ulang.
2. **AI berperan sebagai kopilot adaptif (*adaptive scaffolding*)**, bukan pengambil keputusan otonom yang berbicara atas nama kelompok marginal tanpa hak veto manusia.
3. **Mandat Regulasi Nasional:** Rekayasa aksesibilitas di Indonesia memiliki pijakan hukum jelas pada **UU No. 8 Tahun 2016 tentang Penyandang Disabilitas** `[TERVERIFIKASI: Lembaran Negara RI, 2016]` (hak aksesibilitas fisik, informasi, dan kesempatan kerja) serta **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** `[TERVERIFIKASI: Lembaran Negara RI, 2022]` yang mengkategorikan data kesehatan, biometrik, dan disabilitas sebagai data pribadi spesifik yang memerlukan persetujuan eksplisit.

### A.2 Penolakan Tegas terhadap *"The Disability Dongle"* & Klaim Komunitas Palsu
Sesuai `AGENT.md` Seksi 10, dokumen ini menolak dua pola cacat desain yang sering muncul dalam kompetisi teknologi inklusif:

1. **Penolakan terhadap *"The Disability Dongle"*** (istilah Liz Jackson untuk perangkat/solusi berteknologi tinggi yang dibuat tanpa riset kebutuhan nyata dan justru membebani pengguna):
   - **Klise yang Ditolak:** Kamera web 2D yang diklaim dapat menerjemahkan bahasa isyarat kontinu secara penuh, kacamata pintar berbiaya jutaan rupiah yang diklaim "menggantikan mata", sensor LiDAR mahal yang ditempel ke kursi roda, atau klaim bahwa LLM dapat "mendiagnosis dan menyembuhkan" autisme/disleksia.
   - **Prinsip Pengganti:** Memanfaatkan perangkat keras yang sudah dimiliki masyarakat (ponsel Android kelas pemula, peramban web standar WCAG AAA, SMS 2G, atau terminal kios sederhana di balai desa/tempat kerja) serta memisahkan secara tegas peran probabilistik AI dari logika deterministik dan pengawasan manusia.

2. **Kejujuran Klaim Keterlibatan Komunitas (`AGENT.md` Seksi 10):**
   - Seluruh profil pengguna pada dokumen ini diberi label eksplisit **`[PERSONA HIPOTESIS]`**.
   - **Belum ada wawancara pengguna, FGD, atau uji coba lapangan nyata yang dilakukan pada tahap eksplorasi ide ini.** Oleh karena itu, dokumen ini tidak mengklaim "telah dikonsultasikan dengan komunitas X" atau "telah memenuhi *Nothing About Us Without Us*". Sebaliknya, setiap ide menyertakan **Rencana Validasi Komunitas & Validator Ahli** yang wajib dijalankan sebelum pengembangan menuju tahap produksi.

### A.3 Peta Celah (*Whitespace*) di Luar 12 Ide Eksisting `plans/`
Agar portofolio solusi baru tidak tumpang tindih dengan 12 ide yang telah ada, berikut pemetaan wilayah masalah yang sudah terisi versus celah nyata Indonesia yang masih kosong:

| Ide Eksisting di `plans/` | Subtema | Wilayah Masalah yang Sudah Diisi | Celah yang Sengaja Ditinggalkan / Masih Kosong |
|---|---|---|---|
| **TuliSapa AI** | Inclusive Access | Komunikasi dua arah Teman Tuli dan petugas loket Puskesmas/Kelurahan (kios piktogram & gestur terbatas). | Aksesibilitas bagi disabilitas kognitif/neurodivergen di tempat kerja; akses mobilitas fisik ruang kota. |
| **NetraFin AI** | Inclusive Access | Otonomi pembayaran QRIS, panduan haptik kamera, & deteksi stiker QRIS palsu bagi tunanetra. | Akses kreator/penjual disabilitas motorik/fisik mengelola pesanan toko daring secara mandiri. |
| **SuaraWarga AI** | Inclusive Access | Pengisian formulir birokrasi domestik (F-1.01, PTSL, BPJS PBI) via kamera ponsel & suara Jawa/Sunda untuk lansia berliterasi rendah. | Kontrak kerja lintas negara/bahasa bagi PMI & PRT rentan; wilayah 3T tanpa 4G/tanpa smartphone. |
| **9 Ide Subtema Lain** | Daily Living, Health, Learning, Community | *SakuSobat* (kas warung), *MedisAsih* (obat lansia), *SobatTenang* (kesehatan mental remaja), *PanduGula* (nutrisi diabetes), *Naluri* (PR matematika/sains), *TerampilVokasi* (video kompetensi SMK), *KaderAsih* (stunting Posyandu), *WargaSiaga* (banjir RT/RW), *PasarLokal* (rantai pasok pasar). | Belum ada solusi untuk: (1) pekerja neurodivergen/kognitif, (2) pengguna kursi roda di transportasi publik, (3) audit kontrak kerja PMI/PRT, (4) dasbor penjual aksesibel bagi perajin disabilitas, dan (5) layanan 3T berbasis luring/SMS 2G. |

Berdasarkan statistik makro Badan Pusat Statistik (BPS), estimasi jumlah penyandang disabilitas di Indonesia berkisar antara **17,8 juta jiwa** (berdasarkan pemutakhiran Regsosek 2022 yang dirujuk dalam publikasi BPS/lembaga negara 2024–2025 untuk kategori disabilitas ringan hingga berat) `[TERVERIFIKASI: Integrasi data Regsosek 2022 / publikasi BPS & lembaga negara, 2024–2025]` hingga **22,97 juta jiwa (~8,5% populasi)** `[TERVERIFIKASI: BPS Susenas, 2020; dirujuk dalam publikasi makro Kemenko PMK/KemenPUPR, 2023]` bergantung definisi ambang kesulitan fungsional. Dari populasi tersebut, sekitar **17 juta jiwa berada pada usia produktif**, namun tingkat partisipasi kerjanya baru berkisar **23%–45%** dan didominasi sektor informal/wirausaha `[TERVERIFIKASI: Analisis data BPS Sakernas/Susenas, 2023–2024]`. Di sisi geografis, survei APJII bersama BAKTI Kominfo di daerah 3T menunjukkan bahwa meskipun penetrasi internet mencapai **82,6%**, masih terdapat **17,4% penduduk daerah 3T yang belum terhubung internet**, dan wilayah 3T hanya menyumbang **1,91%** pengguna internet nasional `[TERVERIFIKASI: Survei APJII & BAKTI Kominfo Daerah Tertinggal, 2024]`. Lima ide baru pada Bagian B dirumuskan langsung untuk mengisi celah-celah tersebut.

---

## BAGIAN B: 5 IDE SOLUSI BARU INCLUSIVE ACCESS

---

## IDE 1: RagamBaca AI

### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**RagamBaca AI** — *Kopilot Adaptasi Instruksi Kerja Easy-Read & Dukungan Regulasi Sensori bagi Pekerja Disabilitas Kognitif, Disleksia, dan Autisme*  
RagamBaca AI adalah aplikasi web progresif (PWA) berbasis HCAI yang membantu tempat kerja inklusif (ritel, perhotelan, kafe inklusi, UMKM, dan unit layanan publik) mengubah dokumen SOP kerja, jadwal shift, dan pengumuman HR yang padat teks menjadi kartu langkah mikro berstandar *Easy-Read* (kalimat pendek, ikon visual konsisten, dan audio bertempo lambat) yang **wajib diverifikasi oleh penyelia manusia (*job coach*) sebelum diterbitkan kepada pekerja**. Sistem ini tidak mencoba "mendiagnosis" atau "mengubah" kondisi neurologis pekerja, melainkan memodifikasi lingkungan informasi tempat kerja agar pekerja dengan disleksia, autisme, atau disabilitas intelektual ringan dapat bekerja lebih mandiri tanpa bergantung terus-menerus pada pendampingan lisan berulang.

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Meskipun UU No. 8 Tahun 2016 mengamanatkan kuota dan kesempatan kerja bagi penyandang disabilitas `[TERVERIFIKASI: Lembaran Negara RI, 2016]`, pekerja dengan hambatan kognitif, disleksia, atau spektrum autisme menghadapi dinding tak kasatmata di tempat kerja: SOP dicetak dalam paragraf panjang berbahasa administratif, perubahan tugas disampaikan cepat secara lisan di ruang bising, dan jadwal kerja berbentuk tabel padat angka kecil. Kondisi ini memicu kecemasan kerja, kesalahan urutan tugas, hingga pemutusan kerja dini `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa pekerja disabilitas kognitif/disleksia sering kesulitan atau keluar lebih awal dari pekerjaan ritel/jasa?* Karena mereka kerap melakukan kesalahan urutan tugas atau mengalami kelelahan kognitif saat terjadi perubahan prosedur mendadak `[HIPOTESIS]`.
  2. *Mengapa kesalahan urutan tugas dan kelelahan kognitif terjadi?* Karena instruksi kerja disampaikan melalui dokumen teks rapat atau arahan verbal beruntun tanpa pemecahan langkah visual yang stabil `[HIPOTESIS]`.
  3. *Mengapa penyelia/HR tidak menyediakan panduan Easy-Read bergambar untuk setiap perubahan tugas?* Karena menyusun versi *Easy-Read* terstruktur membutuhkan waktu dan keterampilan desain khusus yang tidak dimiliki kepala toko atau UMKM `[ASUMSI]`.
  4. *Mengapa alat penerjemah/ringkasan AI biasa tidak langsung bisa dipakai oleh pekerja?* Karena ringkasan LLM generik tetap menghasilkan paragraf abstrak, rentan menyisipkan halusinasi prosedur keselamatan (misal takaran bahan kimia pembersih), dan tidak memiliki kontrol peninjauan penyelia `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Tempat kerja di Indonesia tidak memiliki alat penengah (*authoring & adaptation pipeline*) yang cepat bagi penyelia untuk mengubah instruksi kompleks menjadi format *Easy-Read* terverifikasi yang aman dari risiko kesalahan prosedur.

### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Penerima Manfaat:* Pekerja muda (20–30 tahun) dengan disabilitas intelektual ringan, autisme, atau disleksia yang bekerja sebagai kru dapur kafe inklusi, staf penataan rak ritel, atau petugas pengarsipan dokumen di kota besar/penyangga.
  - *Pengguna Operator / Validator:* Penyelia lini (*shift leader*) atau pendamping kerja (*job coach*) dari yayasan/HR perusahaan yang bertanggung jawab atas keselamatan dan kejelasan tugas tim.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum ada konsultasi dengan komunitas. Rencana validasi: uji pemahaman kartu *Easy-Read* bersama pendamping dari Asosiasi Disleksia Indonesia dan komunitas autisme/jaringan kerja inklusif lokal di Bandung setelah seleksi tahap awal.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik RagamBaca AI |
|---|---|---|---|
| **Kertas Laminasi Gambar Manual** (dibuat *job coach*) | Nol biaya server, aman luring, stabil secara visual. | Sangat lambat diperbarui saat menu/SOP/shift berubah; memakan jam kerja pendamping. | Mengotomasi draf pemecahan SOP menjadi kartu langkah + audio dalam <30 detik untuk disetujui penyelia. |
| **Chat WhatsApp Grup Kerja** | Sudah terpasang di ponsel semua staf. | Pesan tertimbun obrolan lain; teks panjang sulit dipindai pekerja disleksia; memicu kecemasan notifikasi bertubi-tubi. | Tampilan satu-tugas-per-layar (*single-step focus*), font ramah disleksia, dan mode tenang tanpa suara notifikasi mendadak. |
| **ChatGPT / LLM Generik** | Cepat meringkas teks gratis. | Tidak ada kontrol persetujuan penyelia, rentan mengubah aturan keselamatan kerja, antarmuka penuh teks kecil. | Menerapkan *Human-in-the-Loop Gate* (kartu tidak tampil ke pekerja sebelum penyelia menekan "Setujui") + logika batas keselamatan. |

### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:**
  - *Otomasi Tinggi:* Penyelia mengunggah PDF/foto/teks SOP baru. Sistem secara otomatis memecah teks menjadi langkah atomik (maksimal 12 kata per kartu `[TARGET DESAIN]`), menyarankan ikon piktogram dari pustaka terkurasi (misal set piktogram terbuka *OpenMoji* / *ARASAAC* berlisensi CC BY-NC-SA—catatan: untuk komersialisasi penuh wajib memakai aset berlisensi komersial seperti *OpenMoji* CC BY-SA 4.0 atau aset buatan sendiri `[CATATAN LISENSI]`), dan menghasilkan audio instruksi bertempo lambat.
  - *Kendali Manusia Tinggi:* Status draf selalu **terkunci (*Reject-by-Default*)** sampai penyelia memeriksa poin kritis (suhu mesin, bahan kimia, nominal uang) dan menekan persetujuan eksplisit.
- **Fitur Pendukung Martabat Kerja:**
  - **Kartu Sinyal Jeda Sensori (*Sensory Break Card*):** Tombol besar satu-ketukan bagi pekerja untuk meminta jeda tenang 5 menit atau bantuan penyelia secara bermartabat tanpa harus menjelaskan secara verbal di depan pelanggan saat mengalami kelebihan beban sensori (*sensory overload*).
  - **Tanpa Pelabelan Medis:** Aplikasi tidak menyimpan label diagnosis medis karyawan di sisi antarmuka pekerja; antarmuka cukup disetel berdasarkan preferensi tampilan (ukuran huruf, kontras redup/hangat, kecepatan suara).

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Probabilistik:* Ekstraksi teks foto SOP (jika input gambar) memakai `Gemini 3.8 Flash` (atau `gpt-4o-mini` untuk teks SOP murni) yang dipaksa mengeluarkan skema JSON ketat (Pydantic v2: `judul_tugas`, `daftar_langkah[]`, `peringatan_kritis_terdeteksi`). Untuk sintesis suara pada lingkungan produksi, sistem menggunakan **Google Cloud Text-to-Speech (WaveNet/Standard)** berlisensi komersial resmi (sementara `Edge-TTS` hanya dipakai sebagai alat bantu prototipe/demo 24 jam karena merupakan pustaka tidak resmi tanpa lisensi komersial; lihat `AGENT.md` Seksi 4 #3), atau Web Speech API sebagai cadangan luring.
  - *Deterministik:* Validasi panjang kalimat per kartu (maksimal 12 kata), pemblokiran kata kerja/angka yang hilang dibanding teks sumber pada baris berlabel "keselamatan/bahan kimia" (pencocokan angka deterministik), mesin status persetujuan penyelia (`DRAFT -> APPROVED_BY_SUPERVISOR -> PUBLISHED`), dan penyimpanan riwayat kartu di SQLite/IndexedDB agar bisa dibuka saat sinyal lemah.
- **Data Flow Trace & UU PDP No. 27/2022:**
  1. **Persetujuan (*Consent*) Subjek Data:** Sebelum aktivasi akun, organisasi/perusahaan mitra wajib memperoleh persetujuan eksplisit dari penyelia dan pekerja (disampaikan dalam format *Easy-Read* + audio bagi pekerja) mengenai pemrosesan teks instruksi kerja, preferensi aksesibilitas, serta pengiriman draf SOP ke API cloud lintas negara.
  2. Penyelia mengunggah teks/foto SOP melalui peramban PWA.
  3. Regex pra-kirim lokal di klien/backend menyaring pola angka yang menyerupai NIK, nomor telepon, atau nama pribadi karyawan dari teks SOP sebelum dikirim ke API LLM (`gpt-4o-mini` / `Gemini 3.8 Flash` di server luar negeri — **transfer data lintas negara**). *Catatan jujur:* jika penyelia mengunggah **foto** SOP, penyaringan regex tidak bekerja pada piksel gambar mentah sebelum VLM membacanya; oleh karena itu antarmuka mewajibkan penyelia memastikan tidak ada data pribadi karyawan di foto sebelum unggah (`AGENT.md` Seksi 7).
  4. **Bukan Zero Retention:** SOP yang disetujui disimpan di database server/SQLite dan IndexedDB perangkat agar dapat diaudit dan diakses luring oleh pekerja; jangka waktu retensi mengikuti masa aktif akun perusahaan.
- **Batas Teknis & Mode Kegagalan:**
  - *Kegagalan:* LLM menyederhanakan instruksi keselamatan secara keliru (misal menghapus peringatan "jangan campur pemutih dengan pembersih asam"). *Mitigasi:* Detektor kata kunci bahaya deterministik menandai kartu terkait dengan warna kuning wajib-cek oleh penyelia sebelum tombol "Terbitkan" aktif.
  - *Dukungan Platform:* Web Speech API dan *font* lokal berjalan di Chrome Android dan Safari iOS, tetapi suara TTS kualitas konsisten lebih baik dirender di backend (Google Cloud TTS pada produksi; `Edge-TTS` hanya untuk demo hackathon) menjadi berkas MP3 kecil yang di-*cache* di IndexedDB.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `gpt-4o-mini`: `$0,15 / 1M input tokens`, `$0,60 / 1M output tokens` `[TERVERIFIKASI: Dokumentasi harga OpenAI, dicek 2026-12-01]`.
  - `Gemini 3.8 Flash`: tarif promo s.d. 31 Desember 2026 `$0,75 / 1M input`, `$3,75 / 1M output`; tarif standar efektif 1 Januari 2027 `$1,50 / 1M input`, `$7,50 / 1M output` `[TERVERIFIKASI: Dokumentasi harga Google Gemini API, dicek 2026-12-01]` (unit economics dihitung konservatif memakai tarif standar 2027).
  - `gpt-transcribe`: `$0,0045 / menit` (menggantikan `whisper-1` `$0,006/menit` yang dijadwalkan *sunset*) `[TERVERIFIKASI: Dokumentasi harga OpenAI, dicek 2026-12-01]`.
  - `Google Cloud Text-to-Speech (Standard/WaveNet)`: `$4,00 / 1M karakter` (`$0,004 / 1.000 karakter`, di luar kuota gratis 4 juta karakter/bulan) `[TERVERIFIKASI: Dokumentasi harga Google Cloud TTS, dicek 2026-12-01]`.

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Pemecahan teks/foto SOP menjadi JSON langkah *Easy-Read* + gerbang persetujuan penyelia | **LIVE** | Pipeline FastAPI + `gpt-4o-mini` / `Gemini 3.8 Flash` Pydantic v2 + tampilan web dua peran (Penyelia vs Pekerja). |
| Pemutaran suara langkah lambat + pengubahan mode kontras/font disleksia | **LIVE (PROTOTIPE)** | MP3 hasil `Edge-TTS` (khusus prototipe/demo 24 jam, bukan lisensi komersial; produksi bermigrasi ke Google Cloud TTS WaveNet) + antarmuka PWA responsif. |
| Paket SOP contoh & audio cadangan jika Wi-Fi aula ITB padat | **CACHE / OFFLINE FALLBACK** | 3 SOP ritel/kafe sudah di-cache di IndexedDB/SQLite lokal. |
| Integrasi ke sistem HRIS perusahaan (Talenta/Mekari/SAP) | **SIMULASI / ROADMAP** | Ekspor jadwal shift disimulasikan dari berkas CSV/JSON lokal. |
- **Daya Pikat Demo Panggung:** Juri melihat langsung bagaimana SOP padat 1 halaman penuh angka dan istilah HR diubah dalam hitungan detik menjadi alur kartu visual yang menenangkan, lalu mengalami skenario keamanan saat sistem memblokir kartu takaran pembersih sampai "penyelia" di panggung memverifikasi angkanya.

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (B2B CSR & Tempat Kerja Inklusif):** Perusahaan ritel, hotel, dan yayasan pelatihan kerja membayar langganan per pekerja aktif per bulan (atau paket korporat untuk memenuhi kepatuhan kuota pekerja disabilitas 1% swasta / 2% BUMN sesuai UU No. 8/2016).
- **Unit Economics Jujur per Pekerja per Bulan (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi pemakaian bulanan per pekerja: `60` kartu/SOP diperbarui atau dipersonalisasi, terdiri atas `48` SOP teks (`1.500` input + `500` output tokens per SOP via `gpt-4o-mini`) dan `12` SOP foto (`2.000` input + `500` output tokens per foto via `Gemini 3.8 Flash` tarif standar 2027), plus `5` menit transkripsi instruksi lisan penyelia via `gpt-transcribe`, dan sintesis audio komersial `30.000` karakter (`60 × 500` karakter) via Google Cloud TTS WaveNet (`$4,00/1M karakter` tanpa mengandalkan kuota gratis).
  - **Harga Jual Asumsi:** **Rp 25.000 / pekerja / bulan** `[ASUMSI]`.
  - **Biaya Inferensi AI & Layanan Suara Komersial:**
    - Input LLM (`48` SOP teks): `(48 × 1.500 / 1.000.000) × $0,15 × Rp 16.000` = **Rp 173**
    - Output LLM (`48` SOP teks): `(48 × 500 / 1.000.000) × $0,60 × Rp 16.000` = **Rp 230**
    - Input VLM (`12` SOP foto): `(12 × 2.000 / 1.000.000) × $1,50 × Rp 16.000` = **Rp 576**
    - Output VLM (`12` SOP foto): `(12 × 500 / 1.000.000) × $7,50 × Rp 16.000` = **Rp 720**
    - Transkripsi suara (`5` menit): `5 × $0,0045 × Rp 16.000` = **Rp 360**
    - Sintesis TTS komersial (`30.000` karakter): `(30.000 / 1.000.000) × $4,00 × Rp 16.000` = **Rp 1.920**
    - **Subtotal Biaya Inferensi AI & TTS = Rp 3.979 / pekerja / bulan**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - Hosting, storage audio/gambar & bandwidth: **Rp 3.500**
    - Dukungan onboarding & pemeliharaan pustaka piktogram: **Rp 2.500**
    - Biaya payment gateway / administrasi: **Rp 1.500**
    - **Subtotal Biaya Non-AI = Rp 7.500 / pekerja / bulan**
  - **Total COGS Riil = Rp 3.979 + Rp 7.500 = Rp 11.479**
  - **Margin Biaya AI & TTS saja:** `(25.000 - 3.979) / 25.000` = **84,1%** (bukan margin kotor usaha).
  - **Margin Kotor Operasional Sebenarnya:** `(25.000 - 11.479) / 25.000` = **54,1%** (Rp 13.521/pekerja/bulan sebelum CAC dan biaya pemasaran).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8 (Pekerjaan Layak dan Pertumbuhan Ekonomi)** dan **SDG 10 (Berkurangnya Kesenjangan)** dengan membantu retensi kerja pekerja neurodivergen `[TARGET DAMPAK]`.

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menyasar kelompok disabilitas kognitif/neurodivergen yang hampir selalu terlupakan dalam solusi teknologi Indonesia; memetakan akar masalah ke beban desain instruksi tempat kerja, bukan "memperbaiki" pengguna. *Yang perlu dibuktikan ke juri:* bukti bahwa penyelia memang kesulitan membuat materi *Easy-Read* manual.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan konsep *Easy-Read* + kartu jeda sensori + gerbang persetujuan penyelia (*Reject-by-Default*). *Yang perlu dibuktikan:* perbedaan jelas antara keluaran RagamBaca dengan sekadar prompt peringkas ChatGPT.
- **Rancangan Implementasi AI (20%):** Pemisahan tegas ekstraksi LLM terstruktur vs validasi angka keselamatan deterministik dan penyimpanan luring. *Yang perlu dibuktikan:* demonstrasi kegagalan jika angka kritis dihilangkan dan sistem berhasil menahan penerbitan.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Mekanisme bayar jelas dari anggaran HR/CSR perusahaan yang berkewajiban memenuhi kuota UU No. 8/2016, dengan pemisahan margin AI vs margin operasional. *Yang perlu dibuktikan:* kesediaan bayar (*willingness to pay*) perusahaan/yayasan ritel.
- **Potensi Dampak Transformasional (15%):** Mudah direplikasi lintas cabang ritel/UMKM karena berbasis peramban tanpa perangkat keras khusus. *Yang perlu dibuktikan:* metrik uji keterbacaan bersama pendamping disabilitas pasca-hackathon.
- **Kualitas Penyampaian & UX (10%):** Antarmuka tenang dengan tipografi ramah disleksia dan kontras hangat yang bisa langsung diuji juri di layar ponsel.

---

## IDE 2: JalurSetara AI

### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**JalurSetara AI** — *Navigator Rute Bebas-Hambatan Terverifikasi Komunitas untuk Pengguna Kursi Roda & Mobilitas Terbatas di Transportasi Publik Indonesia*  
JalurSetara AI adalah kopilot perencanaan perjalanan dan pelaporan hambatan aksesibilitas mikro (trotoar terputus, lift stasiun mati, ramp curam, JPO hanya tangga, atau parkir liar di jalur pemandu) bagi pengguna kursi roda, pengguna kruk, dan lansia dengan alat bantu jalan di kota-kota Indonesia. Sistem memadukan **audit foto berbasis VLM yang dikalibrasi dengan kategorisasi tingkat hambatan**, **mesin perutean graf deterministik berbasis bobot hambatan (*barrier-weighted routing*)**, dan **verifikasi berlapis oleh komunitas serta operator transportasi** sebelum sebuah segmen rute dinyatakan aman dilalui secara mandiri.

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Di kota-kota Indonesia seperti Jakarta, Bandung, dan Surabaya, aplikasi peta populer menampilkan rute pejalan kaki berdasarkan keberadaan jalan atau jalur transit secara umum, tetapi tidak memetakan apakah akses tersebut dapat dilewati kursi roda `[HIPOTESIS]`. Di lapangan, pengguna kursi roda kerap terhenti mendadak oleh selisih ketinggian trotoar (*curb*) tanpa landaian, tiang penghalang (*bollard*) yang terlalu sempit untuk lebar kursi roda, jembatan penyeberangan orang (JPO) tanpa lift/ramp, atau lift halte/stasiun yang rusak tanpa pengumuman waktu nyata `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa pengguna kursi roda sering terjebak atau harus memutar jauh saat menggunakan transportasi publik dan trotoar kota?* Karena mereka baru mengetahui adanya tangga, ramp rusak, atau penghalang fisik setelah tiba di lokasi `[HIPOTESIS]`.
  2. *Mengapa informasi hambatan mikro tersebut tidak muncul di aplikasi peta standar?* Karena peta navigasi komersial dioptimalkan untuk lalu lintas kendaraan bermotor dan data jalan makro, bukan kondisi mikro trotoar atau status lift stasiun `[ASUMSI]`.
  3. *Mengapa pelaporan manual warga berbasis teks saja tidak cukup untuk membangun peta aksesibilitas?* Karena warga umum sering tidak memahami ukuran atau jenis hambatan yang kritis bagi kursi roda (misalnya mengira anak tangga 10 cm atau selokan terbuka "masih bisa dilewati") `[HIPOTESIS]`.
  4. *Mengapa solusi berbasis perangkat keras sensor pada kursi roda tidak realistis diadopsi luas?* Karena penambahan perangkat IoT/LiDAR menambah biaya, bobot, dan perawatan kursi roda (*Disability Dongle*), sementara masalah utamanya adalah informasi rute sebelum berangkat `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Tidak ada jembatan data terstruktur antara laporan visual warga/pengguna di lapangan dengan mesin perutean pejalan kaki yang menerjemahkan kondisi fisik menjadi rute yang jujur beserta tingkat ketidakpastiannya.

### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Pengguna Navigasi:* Mahasiswa atau pekerja pengguna kursi roda manual/elektrik berusia 19–40 tahun yang bepergian harian menggunakan KRL/TransJakarta/bus kota serta ojek daring ke titik jemput yang datar.
  - *Kontributor Pelapor:* Pengguna kursi roda, pendamping, relawan kota inklusif, atau petugas stasiun yang memotret kondisi hambatan di titik transit.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum dilakukan uji lapangan bersama komunitas. Rencana validasi: kolaborasi audit rute koridor contoh (misal koridor TransJakarta atau area kampus/stasiun Bandung) bersama organisasi penyandang disabilitas fisik (seperti PPDI/komunitas pengguna kursi roda lokal) untuk mengkalibrasi kategori hambatan.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik JalurSetara AI |
|---|---|---|---|
| **Google Maps (Mode Wheelchair Accessible)** | Peta global luas, gratis. | Cakupan atribut aksesibilitas stasiun/trotoar mikro di kota-kota Indonesia masih minim dan tidak melacak trotoar terblokir sementara atau lift mati lokal `[ASUMSI]`. | Memetakan hambatan mikro khas Indonesia (JPO bertangga, selokan tanpa penutup, parkir motor di trotoar) dengan status kesegaran (*freshness timestamp*). |
| **Bertanya di Grup Komunitas WhatsApp** | Informasi dari sesama pengguna kursi roda sangat akurat. | Tidak terindeks secara spasial; sulit dicari mendadak saat berada di jalan. | Mengubah foto laporan warga menjadi node status di graf peta sehingga bisa dicari per koridor. |
| **Audit Manual Dinas / NGO Setahun Sekali** | Data resmi dan terukur dengan meteran. | Cepat usang saat ada proyek galian kabel, banjir lokal, atau lift rusak mendadak. | Memungkinkan pembaruan kondisi lapangan harian berbasis foto terverifikasi komunitas. |

### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:**
  - *Otomasi Persepsi Terbatas yang Jujur:* Pengguna atau relawan mengambil foto hambatan (misal ujung trotoar, tangga JPO, pintu lift). VLM mengklasifikasikan kategori hambatan terstruktur (Tangga Tanpa Ramp / Trotoar Terputus / Hambatan Sementara / Lift Rusak / Permukaan Rusak Berat) dan menghasilkan deskripsi singkat.
  - *Kendali Manusia & Reject-by-Default:* Sistem **tidak pernah** melabeli sebuah rute "ramah kursi roda sepenuhnya" hanya dari 1 foto atau data usang. Status segmen hanya berubah menjadi `TERVERIFIKASI KURSI RODA` setelah dikonfirmasi minimal dua laporan konsisten atau konfirmasi operator/moderator, dan rute yang datanya sudah kedaluwarsa (misal >30 hari) atau tidak lengkap ditandai eksplisit sebagai **`BELUM TERVERIFIKASI — PERLU KEWASPADAAN`**.
- **Anti-Disability Dongle:** Tidak ada sensor tambahan pada kursi roda, tidak ada klaim pengukuran sudut kemiringan ramp secara presisi dari kamera 2D tunggal (karena melanggar batas fisika optik tanpa objek kalibrasi referensi).

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Probabilistik:* `Gemini 3.8 Flash` membaca foto laporan untuk mengekstrak tipe hambatan, tingkat keparahan kategorikal (`BLOQUER_TOTAL`, `HAMBATAN_SEDANG`, `LANCAR`), serta mendeteksi apakah ada wajah/pelat nomor kendaraan agar diburamkan sebelum publikasi.
  - *Deterministik:* Mesin perutean graf berbasis **OpenStreetMap (OSM) + NetworkX / algoritma Dijkstra/A*** dengan bobot penalti kaku per node hambatan (`BLOQUER_TOTAL` = bobot tak terhingga / diblokir untuk profil kursi roda), serta mesin *TTL (Time-to-Live)* kedaluwarsa laporan (laporan hambatan sementara otomatis turun bobot kepercayaannya setelah 7 hari jika tidak dikonfirmasi ulang).
- **Data Flow Trace & UU PDP No. 27/2022:**
  1. Pelapor mengambil foto hambatan dan koordinat GPS via PWA.
  2. **Persetujuan (*Consent*) Subjek Data:** Sebelum unggahan pertama atau pengaktifan kamera/GPS, pelapor wajib menyetujui kotak persetujuan eksplisit (termasuk pemberitahuan pemrosesan citra oleh VLM cloud lintas negara) dan diimbau tidak memotret orang dari jarak dekat tanpa izin.
  3. Sebelum dikirim ke publik, pemburaman wajah/pelat nomor dijalankan; namun **pengakuan jujur:** jika foto mentah dikirim ke API cloud `Gemini 3.8 Flash` (**transfer data lintas negara**) untuk klasifikasi sebelum penyimpanan lokal, citra mentah meninggalkan perangkat menuju penyedia cloud kecuali deteksi kotak pembatas wajah/pelat dijalankan lebih dulu di klien. Pada desain JalurSetara AI, **pemburaman wajah/pelat dilakukan di browser klien (WASM/Canvas via MediaPipe Face Detection) sebelum foto dikirim ke VLM cloud** untuk menyelaraskan dengan prinsip minimasi data UU PDP No. 27/2022.
  4. Lokasi GPS pengguna saat mencari rute tidak disimpan permanen sebagai riwayat pelacakan individu (hanya koordinat laporan hambatan publik yang disimpan dengan ID pelapor anonim ter-hash; foto hambatan publik dan log laporan tetap tersimpan di server aplikasi, bukan *zero retention*).
- **Batas Teknis & Mode Kegagalan:**
  - *Batas Optik 2D (`AGENT.md` Seksi 4):* Kamera 2D tidak dapat mengukur kemiringan ramp (apakah memenuhi standar rasio 1:12 atau terlalu curam 1:6) atau lebar pasti celah *bollard* dalam milimeter tanpa penanda ukuran. Oleh karena itu VLM hanya memberi klasifikasi awal dan memunculkan **checklist konfirmasi 1-ketukan kepada pelapor** (*"Apakah kursi roda standar bisa lewat celah ini? Ya / Tidak / Ragu"*).
  - *Mode Kegagalan:* Laporan palsu/spam yang menutup jalur aman. *Mitigasi:* Sistem reputasi kontributor terverifikasi dan kewajiban persetujuan moderator untuk perubahan status permanen.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 3.8 Flash`: tarif promo s.d. 31 Desember 2026 `$0,75 / 1M input`, `$3,75 / 1M output`; tarif standar efektif 1 Januari 2027 `$1,50 / 1M input`, `$7,50 / 1M output` `[TERVERIFIKASI: Dokumentasi harga Google Gemini API, dicek 2026-12-01]`. Untuk kehati-hatian jangka panjang, unit economics dihitung memakai **tarif standar 2027**.

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Unggah foto hambatan -> blur wajah di browser -> klasifikasi VLM JSON + checklist pelapor | **LIVE** | FastAPI + Gemini 3.8 Flash + Canvas Face Blur di browser + formulir konfirmasi 1-ketukan. |
| Perutean graf deterministik menghindari node terblokir (studi kasus koridor Bandung / Stasiun–Halte) | **LIVE** | Graf NetworkX + Leaflet/OSM dengan toggle "Mode Standar vs Mode Kursi Roda". |
| Data 15–20 titik hambatan historis di sekitar Bandung/Jakarta | **CACHE / DATASET STATIS** | Dipetakan manual sebagai data awal demonstrasi (diberi label jelas sebagai data contoh). |
| Integrasi API waktu nyata status lift PT KAI / TransJakarta | **SIMULASI / ROADMAP** | Status lift disimulasikan melalui panel admin operator tiruan. |
- **Daya Pikat Demo Panggung:** Juri melihat peta yang awalnya menampilkan rute "3 menit jalan kaki" melewati jembatan tangga, lalu ketika foto tangga diunggah langsung di panggung, graf seketika menghitung ulang rute aman datar beserta peringatan transparan bagian mana yang belum terverifikasi.

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (B2G Operator Transit, Pemda & CSR Kota Inklusif):** Dinas Perhubungan/operator transportasi (TransJakarta, MRT, KAI Commuter, BRT daerah) dan pengelola kawasan komersial membayar lisensi dasbor pemetaan & pemantauan kerusakan fasilitas aksesibilitas berbasis koridor/pengguna aktif.
- **Unit Economics Jujur per Pengguna Aktif Ekuivalen per Bulan (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi aktivitas rata-rata per pengguna aktif/bulan: `20` unggahan/verifikasi foto hambatan (`2.000` input tokens termasuk citra + `400` output tokens via `Gemini 3.8 Flash` **tarif standar 2027** `$1,50/$7,50`); perutean graf berjalan deterministik di server tanpa biaya token LLM.
  - **Pendapatan B2G Ekuivalen:** **Rp 15.000 / pengguna aktif / bulan** `[ASUMSI: kontrak Rp 15.000.000/bulan per koridor/kota untuk kapasitas 1.000 pengguna aktif]`.
  - **Biaya Inferensi AI:**
    - Input VLM: `(20 × 2.000 / 1.000.000) × $1,50 × Rp 16.000` = **Rp 960**
    - Output VLM: `(20 × 400 / 1.000.000) × $7,50 × Rp 16.000` = **Rp 960**
    - **Subtotal Biaya Inferensi AI = Rp 1.920 / pengguna aktif / bulan**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - Server graf peta/tile & penyimpanan foto terkompresi: **Rp 3.000**
    - Insentif/operasional moderator verifikasi data komunitas: **Rp 3.500**
    - Dukungan teknis & administrasi pajak B2G: **Rp 1.500**
    - **Subtotal Biaya Non-AI = Rp 8.000 / pengguna aktif / bulan**
  - **Total COGS Riil = Rp 1.920 + Rp 8.000 = Rp 9.920**
  - **Margin Biaya AI saja:** `(15.000 - 1.920) / 15.000` = **87,2%**
  - **Margin Kotor Operasional Sebenarnya:** `(15.000 - 9.920) / 15.000` = **33,9%** (Rp 5.080/pengguna/bulan — realistis untuk platform peta B2G yang padat biaya moderasi manusia).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 11 (Kota dan Permukiman yang Inklusif, Aman, Tangguh, dan Berkelanjutan)**—khususnya Target 11.2 tentang akses transportasi aman bagi penyandang disabilitas dan lansia—serta **SDG 10**.

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat masalah klasik ruang publik Indonesia yang selama ini dijawab dengan foto seremonial, tetapi tanpa informasi operasional bagi pengguna kursi roda. *Yang perlu dibuktikan ke juri:* kesenjangan nyata peta komersial di koridor transit Indonesia.
- **Inovasi & Kualitas Solusi (20%):** Kombinasi blur privasi sisi klien + VLM kategorikal + graf deterministik dengan status kejujuran (`BELUM TERVERIFIKASI`). *Yang perlu dibuktikan:* mengapa sistem tidak mengklaim mengukur derajat kemiringan ramp dari foto.
- **Rancangan Implementasi AI (20%):** Jelas membedakan tugas persepsi VLM dari perutean Dijkstra/NetworkX dan batas TTL laporan. *Yang perlu dibuktikan:* ketahanan graf saat rute alternatif memang tidak ada (sistem jujur menyatakan jalan buntu, bukan memaksa lewat tangga).
- **Kelayakan Bisnis & Keberlanjutan (15%):** Posisi pembayar B2G yang realistis (operator transit/Pemda butuh data inventaris perbaikan trotoar dan lift rusak) dengan biaya moderasi manusia yang sudah dihitung ke dalam COGS.
- **Potensi Dampak Transformasional (15%):** Data agregat titik merah hambatan dapat langsung dipakai dinas PU/perhubungan sebagai prioritas perbaikan infrastruktur berbasis bukti.
- **Kualitas Penyampaian & UX (10%):** Peta interaktif kontras jelas dengan tombol besar di layar ponsel yang ramah kontrol motorik terbatas.

---

## IDE 3: LindungMigran AI

### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**LindungMigran AI** — *Auditor Klausul Kontrak Kerja Lintas Bahasa & Kopilot Eskalasi Hak bagi Calon Pekerja Migran Indonesia dan Pekerja Rumah Tangga Rentan*  
LindungMigran AI adalah sistem pendamping pra-keberangkatan dan perlindungan kerja bagi Calon Pekerja Migran Indonesia (CPMI) serta Pekerja Rumah Tangga (PRT) domestik untuk memeriksa kesesuaian dokumen Perjanjian Kerja (PK) atau Perjanjian Penempatan yang sering ditulis dalam bahasa asing (Mandarin, Melayu, Inggris, atau Arab) maupun bahasa hukum rumit. Sistem menggunakan VLM/LLM untuk mengekstrak klausul kunci dan mencocokkannya secara deterministik terhadap **daftar merah pelanggaran normatif ketenagakerjaan** (seperti penahanan paspor/dokumen identitas, pemotongan gaji tanpa batas, ketiadaan hari libur, dan klausul kerja di luar sektor), lalu menyampaikan ringkasan lisan berbahasa sederhana sekaligus menerapkan aturan **Reject-by-Default dengan eskalasi wajib ke pendamping manusia (P4MI/KP2MI, Dinas Tenaga Kerja, atau LBH/serikat buruh)**.

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Berdasarkan data BP2MI/KP2MI (2024–2025), penempatan Pekerja Migran Indonesia (PMI) didominasi ke Malaysia, Taiwan, Hong Kong, Singapura, Jepang, dan Korea Selatan, dengan sektor terbanyak mencakup *House Maid/Domestic Worker*, *Caregiver*, pekerja perkebunan, dan ABK, berasal terutama dari Jawa Timur, Jawa Tengah, Jawa Barat, dan NTB `[TERVERIFIKASI: Laporan & Satu Data BP2MI/KP2MI, 2024–2025]`. Dalam rekapitulasi pengaduan *Crisis Center* BP2MI/P4MI, pelanggaran kontrak kerja—berupa ketidaksesuaian isi Perjanjian Kerja dengan realisasi di negara tujuan, penahanan/pemotongan upah di luar ketentuan, perubahan jam kerja sepihak, serta pemutusan kerja sepihak—secara konsisten menjadi salah satu kelompok aduan terbesar `[TERVERIFIKASI: Laporan BP2MI/KP2MI, 2024–2025]`. Hal serupa terjadi pada PRT domestik yang bekerja tanpa kontrak tertulis jelas `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa banyak PMI dan PRT baru menyadari haknya dilanggar setelah tiba di rumah majikan atau luar negeri?* Karena mereka menandatangani perjanjian kerja sebelum berangkat tanpa memahami isi rincian klausul yang mengikat `[TERVERIFIKASI pola aduan ketidaksesuaian PK BP2MI; HIPOTESIS penyebab psikologis]`.
  2. *Mengapa mereka tidak memahami rincian isi kontrak saat menandatangani?* Karena kontrak sering menggunakan dua bahasa dengan versi hukum berbahasa asing (Mandarin/Inggris/Melayu) atau istilah hukum padat, dan diserahkan secara tergesa-gesa menjelang keberangkatan `[HIPOTESIS]`.
  3. *Mengapa calon pekerja tidak langsung berkonsultasi ke pengacara atau P4MI untuk setiap lembar kontrak?* Karena keterbatasan akses pendamping hukum di tingkat desa asal (Jawa Timur, NTB, dll.) serta kekhawatiran ditunda keberangkatannya oleh oknum penyalur jika banyak bertanya `[HIPOTESIS]`.
  4. *Mengapa penerjemah foto biasa (seperti Google Translate) tidak cukup melindungi pekerja?* Karena terjemahan harfiah per kata tidak menandai klausul tersembunyi yang bertentangan dengan standar hukum pelindungan (misal klausul *"employer holds passport for safekeeping"* yang tampak netral saat diterjemahkan biasa).
  5. *Akar Masalah Struktural:* Adanya asimetri informasi linguistik dan hukum yang ekstrem antara penyalur/pemberi kerja dan calon pekerja pada momen paling krusial sebelum tanda tangan.

### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Pekerja/Calon PMI:* Perempuan berusia 23–40 tahun dari kabupaten kantong PMI (misal Indramayu, Banyuwangi, Lombok Timur) yang hendak bekerja sebagai *caregiver* atau pekerja rumah tangga, memiliki ponsel Android dan terbiasa menggunakan WhatsApp serta pesan suara.
  - *Validator Hukum/Pendamping:* Petugas P4MI daerah, paralegal serikat buruh migran, atau staf LSM pendamping yang menerima eskalasi berkas bertanda merah.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum pernah diuji atau dikonsultasikan dengan organisasi pekerja migran. Rencana validasi: verifikasi daftar aturan red-flag kontrak bersama paralegal Serikat Buruh Migran Indonesia (SBMI) / LBH / petugas P4MI daerah menggunakan minimal 30 contoh kontrak anonim yang telah disensor identitasnya.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik LindungMigran AI |
|---|---|---|---|
| **Pemeriksaan di Balai P4MI / Disnaker** | Sah secara hukum dan otoritatif. | Lokasi kantor di ibu kota kabupaten/provinsi; calon pekerja sering menandatangani draf awal di rumah atau penampungan sebelum pemeriksaan resmi `[HIPOTESIS]`. | Menjadi saringan awal (*pre-screening*) cepat dari desa sebelum berkas ditandatangani, lalu menghubungkan ke P4MI/paralegal jika ada kejanggalan. |
| **Aplikasi Terjemahan Kamera Umum** | Gratis, mendukung banyak bahasa. | Terjemahan harfiah sering rancu untuk istilah kontrak dan tidak mengenali klausul berbahaya (misal pemotongan upah melebihi batas atau penahanan paspor). | Memetakan isi kontrak ke *checklist* deterministik standar pelindungan PMI dan menjelaskan artinya dalam bahasa Indonesia lisan yang lugas. |
| **Tanya Saudara/Tetangga yang Sudah Pulang** | Membangun rasa percaya tinggi. | Pengalaman satu orang berbeda-beda antar negara tujuan (Taiwan vs Hong Kong vs Malaysia) dan aturan upah minimum selalu berubah. | Menggunakan basis aturan spesifik per negara penempatan yang dapat diperbarui oleh validator hukum. |

### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control (Domain Hukum Berisiko Tinggi — `AGENT.md` Seksi 8):**
  - *Penafian Hukum Tegas:* LindungMigran AI **bukan penasihat hukum dan tidak mengeluarkan putusan sah/tidaknya sebuah kontrak**. Label permanen di layar dan audio menegaskan: *"Alat bantu pemeriksaan awal; konsultasikan ke petugas P4MI/paralegal sebelum menandatangani."*
  - *Otomasi Cerdas:* Calon pekerja memotret halaman kontrak. Sistem mengekstrak pasangan klausul (gaji pokok, potongan bulanan, durasi kontrak, hari libur, pemegang paspor, alamat kontak darurat, pekerjaan yang dijanjikan) dan mencocokkannya dengan tabel aturan deterministik negara tujuan.
  - *Reject-by-Default & Eskalasi Manusia:* Jika foto buram, teks asing terpotong, atau terdeteksi satu saja indikator risiko (misal tertulis gaji di bawah acuan atau pemegang paspor adalah majikan), sistem **menolak menyimpulkan "Aman"** dan otomatis menyiapkan paket ringkasan (tanpa data identitas mentah bila pengguna memilih mode anonim) untuk diteruskan ke petugas P4MI/paralegal manusia.

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Probabilistik:* `Gemini 3.8 Flash` melakukan OCR multibahasa (Mandarin/Inggris/Melayu/Arab/Indonesia) dan menerjemahkan ayat kontrak secara terstruktur (JSON Pydantic); `gpt-4o-mini` menyusun penjelasan lisan bahasa Indonesia sehari-hari berdasarkan klausul yang terekstrak.
  - *Deterministik:* **Mesin Aturan Kepatuhan Statis (Python Rule Engine)** yang mengecek nilai numerik dan logika biner tanpa campur tangan LLM (misal: `if passport_holder != "WORKER": flag_red("INDIKASI_PENAHANAN_PASPOR")`, `if rest_days_per_month < 4: flag_amber(...)`, pencocokan konsistensi nominal gaji antara halaman versi bahasa Indonesia dan versi bahasa asing).
- **Data Flow Trace & UU PDP No. 27/2022 (`AGENT.md` Seksi 7):**
  1. Foto lembar kontrak masuk ke aplikasi web/klien pengguna.
  2. **Transparansi Mutlak Aliran Data:** Di klien, sistem menyediakan **alat tutup kotak hitam manual (*manual brush/box masking*)** agar pengguna (atau pendamping) dapat menutupi nama lengkap, nomor paspor, NIK, dan tanda tangan sebelum gambar dikirim ke server. Namun, jika pengguna melewati tahap tutup manual, foto kontrak mentah akan dikirim melalui TLS ke server FastAPI lalu ke API cloud `Gemini 3.8 Flash` (**transfer data lintas negara**) karena regex teks tidak dapat menyaring piksel foto sebelum OCR.
  3. **Kebijakan Penyimpanan:** Berkas gambar dan log audit kontrak disimpan terenkripsi hanya selama sesi pemeriksaan (misal auto-hapus 24 jam jika pengguna tidak mengaktifkan eskalasi ke paralegal) atau sesuai persetujuan eksplisit saat pengguna meminta eskalasi ke P4MI/LBH—bukan klaim palsu "zero retention".
- **Batas Teknis & Mode Kegagalan:**
  - *Tulisan Tangan/Stempel Menutupi Angka Gaji:* Pada kontrak cetakan fotokopi buram atau angka tulisan tangan yang tertimpa cap basah, VLM berisiko salah membaca angka nominal (misal `4.500` terbaca `1.500`). *Mitigasi:* Mesin deterministik mewajibkan **konfirmasi angka berpasangan**—menampilkan potongan gambar angka gaji asli berdampingan dengan angka hasil bacaan agar pengguna mengecek dengan mata sendiri.
  - *Ketidaksamaan Hukum Antar Negara:* Aturan tiap negara penempatan (Hong Kong vs Taiwan vs Malaysia vs Arab Saudi) berbeda dan berubah; versi awal harus membatasi cakupan deterministik pada 2–3 koridor uji dengan catatan tanggal berlakunya aturan.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 3.8 Flash` (tarif standar 2027 konservatif: `$1,50/1M input`, `$7,50/1M output`), `gpt-4o-mini` (`$0,15/1M input`, `$0,60/1M output`), `Google Cloud TTS WaveNet/Standard` (`$4,00/1M karakter` untuk produksi; `Edge-TTS` hanya dipakai pada prototipe hackathon karena bukan pustaka komersial resmi), serta WhatsApp Business API Indonesia kategori Utility `~Rp 357/pesan` (+ PPN 11% = `~Rp 396/pesan`) `[TERVERIFIKASI: OpenAI, Google Gemini, Google Cloud TTS, dan tarif Meta WhatsApp Indonesia, dicek 2026-12-01]`.

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| OCR multibahasa kontrak kerja + cek ketidaksesuaian antar bahasa + *Rule Engine* daftar merah | **LIVE** | FastAPI + Gemini 3.8 Flash + Python Rule Engine + alat tutup identitas manual di layar unggah. |
| Pembacaan hasil audit kontrak dalam suara Indonesia santun + kartu konfirmasi angka gaji asli | **LIVE (PROTOTIPE)** | Audio `Edge-TTS` (khusus prototipe/demo 24 jam, tidak berlisensi komersial; produksi bermigrasi ke Google Cloud TTS WaveNet) + tampilan *cropped badge* angka gaji asli vs bacaan sistem. |
| Paket 3 contoh kontrak tiruan (aman, potongan gaji terselubung, penahanan paspor versi Mandarin/Inggris) | **CACHE / SINTETIS** | Kontrak tiruan anonim disiapkan agar tidak melanggar privasi pihak mana pun dan tersedia cadangan luring. |
| Pengiriman tiket eskalasi langsung ke dashboard P4MI/SBMI & WhatsApp resmi | **SIMULASI** | Antarmuka dasbor paralegal tiruan dan simulasi notifikasi WhatsApp Utility di web. |
- **Daya Pikat Demo Panggung:** Juri memotret kontrak dua bahasa (Inggris/Mandarin dan Indonesia) di mana versi bahasa Indonesia tampak wajar, tetapi di versi bahasa asing terdapat klausul penahanan paspor dan gaji berbeda; sistem langsung memerahkannya dan menolak meluluskan kontrak tersebut.

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (B2G KP2MI/Disnaker Pemda & Hibah NGO/CSR Pelindungan Pekerja):** Pemerintah daerah kantong PMI (Dana Desa/Disnaker), BP2MI/KP2MI, atau organisasi buruh/filantropi mendanai biaya pemeriksaan paket pra-keberangkatan gratis bagi CPMI (CPMI **tidak dibebani biaya sepeser pun** untuk mencegah beban utang tambahan).
- **Unit Economics Jujur per Paket Audit Kontrak CPMI (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi per paket audit kontrak lengkap (rata-rata `15` halaman foto kontrak + diskusi ringkasan + pembacaan suara `2.500` karakter via Google Cloud TTS WaveNet + `3` pesan notifikasi WhatsApp Utility ke CPMI/pendamping):
    - `Gemini 3.8 Flash` (**tarif standar 2027**): `15 × 2.000` = `30.000` input tokens; `15 × 800` = `12.000` output tokens.
    - `gpt-4o-mini` (perangkum dialog): `10.000` input tokens + `3.000` output tokens.
  - **Tarif Kontrak B2G/Sponsor per Paket Audit:** **Rp 30.000 / paket CPMI** `[ASUMSI]`.
  - **Biaya Inferensi AI & Layanan Suara Komersial:**
    - Input VLM: `(30.000 / 1.000.000) × $1,50 × Rp 16.000` = **Rp 720**
    - Output VLM: `(12.000 / 1.000.000) × $7,50 × Rp 16.000` = **Rp 1.440**
    - Input LLM: `(10.000 / 1.000.000) × $0,15 × Rp 16.000` = **Rp 24**
    - Output LLM: `(3.000 / 1.000.000) × $0,60 × Rp 16.000` = **Rp 29**
    - Sintesis TTS komersial (`2.500` karakter): `(2.500 / 1.000.000) × $4,00 × Rp 16.000` = **Rp 160**
    - **Subtotal Biaya Inferensi AI & TTS = Rp 2.373 / paket**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - `3` pesan WhatsApp Utility Meta Indonesia (Rp 357 + PPN 11% ≈ Rp 396/pesan): **Rp 1.188**
    - Hosting, enkripsi berkas & manajemen akses: **Rp 2.500**
    - Alokasi biaya tinjauan paralegal/admin eskalasi kasus merah: **Rp 8.000**
    - **Subtotal Biaya Non-AI = Rp 11.688 / paket**
  - **Total COGS Riil = Rp 2.373 + Rp 11.688 = Rp 14.061**
  - **Margin Biaya AI & TTS saja:** `(30.000 - 2.373) / 30.000` = **92,1%**
  - **Margin Kotor Operasional Sebenarnya:** `(30.000 - 14.061) / 30.000` = **53,1%** (Rp 15.939/paket sebelum biaya akuisisi kemitraan pemda/BSP bulanan).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8 (Target 8.8: Melindungi hak-hak pekerja dan mempromosikan lingkungan kerja yang aman bagi pekerja migran)** dan **SDG 16 (Akses Keadilan bagi Semua)**.

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menggunakan data resmi BP2MI/KP2MI 2024–2025 tentang ketidaksesuaian perjanjian kerja pada kelompok pekerja migran dan PRT yang sangat rentan terhadap asimetri bahasa dan hukum.
- **Inovasi & Kualitas Solusi (20%):** Memadukan perbandingan lintas-bahasa (mendeteksi perbedaan isi halaman Indonesia vs asing) dengan prinsip hukum *Reject-by-Default* dan eskalasi paralegal manusia.
- **Rancangan Implementasi AI (20%):** Aturan kepatuhan ditulis secara deterministik (bukan diserahkan ke selera LLM), disertai pemotongan bukti angka asli agar pengguna dapat mengaudit bacaan OCR. *Yang perlu dibuktikan:* akurasi pemindaian pada fotokopi kontrak dua bahasa yang miring/buram.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Tidak memungut biaya dari pekerja rentan; mengandalkan B2G (Pemda/KP2MI) dan donor/NGO dengan komponen biaya paralegal & WhatsApp Utility dihitung jujur.
- **Potensi Dampak Transformasional (15%):** Mencegah sengketa sebelum pekerja berangkat jauh lebih murah daripada biaya pemulangan dan pendampingan kasus di luar negeri.
- **Kualitas Penyampaian & UX (10%):** Antarmuka penutupan identitas manual yang mudah dipahami serta hasil audit berupa kartu merah/kuning/hijau disertai suara penjelasan sederhana.

---

## IDE 4: KaryaAkses AI

### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**KaryaAkses AI** — *Studio Toko Daring Aksesibel Berbasis Kontrol Adaptif & Kopilot Pemenuhan Pesanan untuk Perajin dan Kreator Penyandang Disabilitas*  
KaryaAkses AI adalah lapisan kerja (*accessible seller workspace*) yang dirancang khusus bagi pelaku UMKM dan kreator kreatif penyandang disabilitas motorik, *cerebral palsy*, *low-vision*, maupun disleksia agar mampu memotret produk, memperbarui stok, membalas pertanyaan pembeli dengan cepat, dan menyiapkan resi pengiriman secara mandiri tanpa terhambat antarmuka *marketplace* konvensional yang padat tombol kecil dan menuntut kecepatan ketik tinggi. Sistem menggabungkan kontrol adaptif ramah aksesibilitas (tombol target ekstra besar WCAG AAA, pemindaian *single-switch* / papan ketik tab, dan perintah suara dengan verifikasi ulang) bersama draf balasan chat AI yang **tidak pernah terkirim tanpa ketukan persetujuan penjual** dan perhitungan harga/ongkir yang sepenuhnya deterministik.

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Dari sekitar **17 juta penyandang disabilitas usia produktif di Indonesia**, tingkat partisipasi kerja baru berada pada kisaran **23%–45%**, dengan sebagian besar bertumpu pada sektor informal atau wirausaha mandiri `[TERVERIFIKASI: Analisis data BPS Sakernas/Susenas, 2023–2024]`. Banyak perajin dan pekerja kreatif disabilitas menghasilkan produk berkualitas (batik, anyaman, aksesori, desain grafis, kue kering), tetapi penjualan daring mereka sering terhambat oleh antarmuka aplikasi penjual modern: tabel stok kecil, formulir variasi produk yang panjang, serta tuntutan membalas chat calon pembeli dalam hitungan menit agar performa toko tidak turun `[HIPOTESIS]`. Akibatnya, sebagian penjual disabilitas bergantung pada perantara atau anggota keluarga untuk mengoperasikan akun toko mereka, yang mengurangi otonomi ekonomi mereka `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa banyak perajin penyandang disabilitas motorik, disleksia, atau low-vision kesulitan mengelola toko daring secara mandiri?* Karena proses mengunggah produk, membaca/menjawab chat pembeli cepat, dan menghitung varian pesanan menimbulkan beban fisik dan kognitif tinggi `[HIPOTESIS]`.
  2. *Mengapa tugas-tugas operasional toko daring tersebut berat bagi mereka?* Karena platform *e-commerce* dan media sosial merancang dasbor penjual dengan asumsi penglihatan normal, kontrol jari presisi pada target kecil, dan kecepatan mengetik tinggi `[ASUMSI]`.
  3. *Mengapa fitur aksesibilitas bawaan ponsel (seperti TalkBack atau Voice Access) belum sepenuhnya menuntaskan masalah ini?* Karena halaman penjual *marketplace* penuh elemen dinamis tak berlabel rapi, dan perintah suara masih rentan salah dengar pada pengguna dengan hambatan artikulasi bicara (*disartria*) atau kebisingan bengkel kerja `[HIPOTESIS]`.
  4. *Mengapa penjual tidak langsung menyerahkan seluruh balasan chat ke bot otomatis sepenuhnya?* Karena bot otonom tanpa pengawasan kerap mengarang diskon, menjanjikan stok warna yang sudah habis, atau memberi estimasi kirim keliru yang merugikan penjual `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Ekonomi digital Indonesia belum menyediakan ruang kerja penjual *accessibility-first* yang menggabungkan antarmuka kontrol adaptif dengan otomasi draf operasional berpagar aritmatika deterministik dan hak veto penjual.

### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Penjual Utama:* Perajin atau pelaku usaha kreatif usia 22–45 tahun dengan disabilitas motorik tangan (*fine-motor impairment*), tremor ringan, *low-vision*, atau disleksia yang memproduksi barang kerajinan/makanan rumahan di Jawa/Bali/kota lain dan ingin mengelola pesanan WhatsApp/katalog web secara mandiri.
  - *Pembeli:* Pelanggan umum yang berinteraksi melalui halaman katalog web bersih atau WhatsApp tanpa perlu tahu kompleksitas antarmuka penjual di baliknya.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum diuji bersama pengguna disabilitas nyata. Rencana validasi: uji kegunaan (*usability testing*) ukuran target sentuh, mode *switch-scanning*, dan toleransi transkripsi suara bersama komunitas wirausaha disabilitas (misal jaringan UMKM Disabilitas / Yayasan Cheshire / komunitas perajin inklusif) sebelum rilis publik.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik KaryaAkses AI |
|---|---|---|---|
| **Meminta Anggota Keluarga / Admin Menjadi Operator** | Fleksibel, bisa menangani kasus tak terduga. | Penjual kehilangan kemandirian dan privasi arus kas; operasi terhenti saat admin berhalangan. | Mengembalikan kendali penuh persetujuan dan keuangan langsung ke tangan pemilik usaha disabilitas. |
| **Aplikasi Penjual Shopee / Tokopedia / WA Business** | Ekosistem pembeli besar. | Elemen UI kecil dan padat, sulit dinavigasi dengan *single switch* atau *low vision*, serta menekan penjual dengan metrik kecepatan balas chat manual. | Menyediakan antarmuka kontrol besar (WCAG AAA, mode *switch* 1-2 tombol, suara konfirmasi ulang) untuk menyiapkan katalog dan menyetujui draf balasan cepat. |
| **Chatbot Toko Otomatis Generik** | Menjawab 24/7 tanpa mengetik. | Berisiko mengarang harga/promo atau salah membaca varian stok dari chat pembeli yang memakai bahasa gaul (*"yg item msh ada ga kak?"*). | Memisahkan aritmatika stok/harga ke database SQLite deterministik dan mewajibkan satu ketukan persetujuan penjual untuk draf balasan transaksi. |

### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:**
  - *Otomasi Cerdas:* Saat penjual memotret produk baru (misal tas rajut) dan mengucapkan deskripsi singkat atau memilih tag besar, `Gemini 3.8 Flash` menyiapkan draf judul, deskripsi ramah SEO/katalog, dan saran kategori. Saat pesan pembeli masuk (*"Kak, tas biru 2 pcs ke Surabaya ongkir berapa?"*), `gpt-4o-mini` mengekstrak maksud dan varian, mengecek ketersediaan stok & tarif dari tabel SQLite deterministik, lalu menyodorkan **2 tombol raksasa ke penjual: `[SETUJU & KIRIM]` atau `[UBAH STOK/TOLAK]`** (dengan pembacaan audio ringkas untuk pengguna *low-vision*/disleksia).
  - *Kendali Manusia Tinggi:* AI **tidak pernah** mengubah harga, memberi potongan harga, atau mengonfirmasi pesanan lunas secara sepihak.
- **Aksesibilitas Lintas Kondisi (`AGENT.md` Seksi 4 #5):**
  - Mendukung 3 mode input adaptif: (1) **Sentuh Target Besar** (tombol minimal 64×64 px, kontras WCAG AAA), (2) **Single-Switch / Keyboard Scanning** (peramban menyorot tombol bergantian tiap 1,5 detik; penjual cukup menekan spasi/tombol switch eksternal atau mengetuk area mana saja di layar saat sorotan berada di pilihan yang diinginkan — bekerja stabil di Chrome & Safari), dan (3) **Perintah Suara dengan Konfirmasi Ganda** (bukan klaim pengenalan disartria tanpa galat; setiap transkripsi wajib dibacakan ulang untuk disetujui).

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Probabilistik:* `Gemini 3.8 Flash` menyusun draf deskripsi visual produk dari foto; `gpt-transcribe` mentranskripsi perintah suara penjual; `gpt-4o-mini` menyusun draf kalimat balasan ramah dari data pesanan terstruktur.
  - *Deterministik:* **Mesin Inventori, Harga & Ongkir (Python + SQLite)** menghitung perkalian `harga × jumlah + ongkir tabel statis/API`, mengunci stok sementara saat checkout, dan memvalidasi bahwa draf balasan AI mengandung nominal angka yang identik dengan keluaran kalkulasi Python (jika nominal berbeda, draf diblokir otomatis sebelum tampil ke penjual!).
- **Data Flow Trace & UU PDP No. 27/2022:**
  1. **Persetujuan (*Consent*) Penjual & Pembeli:** Saat *onboarding*, penjual disabilitas memberikan persetujuan eksplisit (dalam format visual ramah baca + audio) untuk pemrosesan foto produk, rekaman suara perintah, dan pesan masuk oleh API cloud lintas negara (`Gemini 3.8 Flash` / `gpt-transcribe` / `gpt-4o-mini`). Untuk **subjek data pembeli** yang mengirim pesan di WhatsApp/web katalog, pesan balasan awal menyertakan pemberitahuan singkat bahwa asisten draf toko membantu pencatatan pesanan serta tautan kebijakan privasi (*notice & consent* sebelum pembeli mengirim alamat pengiriman).
  2. Penjual memotret produk atau merekam suara catatan produk di PWA.
  3. Foto produk (non-sensitif) dan audio suara perintah dikirim via TLS ke backend FastAPI lalu ke API cloud penyedia model luar negeri (**transfer data lintas negara**).
  4. **Privasi Pembeli:** Nomor WhatsApp/alamat pembeli dalam pesan masuk disamarkan dengan token internal (misal `PEMBELI_#104`) oleh regex lokal di server FastAPI **sebelum** teks pertanyaan pembeli dikirim ke `gpt-4o-mini` untuk penyusunan draf balasan.
  5. Data transaksi dan katalog disimpan di database aplikasi untuk riwayat pesanan (bukan *zero retention*), dengan kontrol ekspor dan penghapusan akun oleh penjual.
- **Batas Teknis & Mode Kegagalan:**
  - *Batas Pengenalan Suara pada Disartria (`BELUM DIUJI`):* Model STT komersial (`gpt-transcribe`) umumnya dilatih pada suara penutur standar; akurasinya pada penutur dengan disartria/cerebral palsy **belum diuji** dan berisiko tinggi salah kata. *Mitigasi:* Input suara tidak dijadikan satu-satunya jalur; mode *single-switch scanning* dan ubin pilihan cepat menjadi jalur utama yang setara andalnya.
  - *Mode Kegagalan:* Penjual secara tidak sengaja mengetuk `[KIRIM]` karena tremor. *Mitigasi:* Jeda pembatalan 5 detik (*undo window*) sebelum pesan benar-benar dilepas ke kanal pembeli.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `gpt-4o-mini` (`$0,15` in / `$0,60` out per 1M), `gpt-transcribe` (`$0,0045/menit`), `Gemini 3.8 Flash` tarif standar 2027 (`$1,50` in / `$7,50` out per 1M), dan WhatsApp Business API Utility (`~Rp 396/pesan` inkl. PPN 11%) `[TERVERIFIKASI: Dicek 2026-12-01]`.

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Antarmuka penjual 3-mode (Target Besar WCAG AAA, *Single-Switch Auto-Scan*, & Suara) | **LIVE** | Dibangun dengan React/HTML5 + CSS kontras tinggi + loop *auto-scan* JavaScript (spasi/klik layar). |
| Pembuatan draf katalog dari foto + draf balasan chat pembeli + cek aritmatika deterministik Python | **LIVE** | FastAPI + Gemini 3.8 Flash + gpt-4o-mini + SQLite inventori lokal. |
| Kanal pesan pembeli (simulasi chat pembeli masuk dan terima balasan setelah penjual tekan Setuju) | **SIMULASI** | Panel split-screen: sisi kanan antarmuka chat pembeli tiruan (pengganti WhatsApp webhook langsung), sisi kiri dasbor aksesibel penjual. |
| Integrasi API cek ongkir kurir riil (RajaOngkir/Biteship) & mutasi QRIS otomatis | **CACHE / SIMULASI** | Tabel ongkir antarkota utama di-cache di SQLite agar kebal kongesti Wi-Fi aula ITB. |
- **Daya Pikat Demo Panggung:** Salah satu anggota tim memdemo mengelola pesanan masuk **hanya dengan satu tombol spasi (*single-switch mode*) dan suara** di layar kontras tinggi, sementara juri bisa menguji langsung bagaimana AI dilarang mengirim balasan yang mengubah harga toko.

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (SaaS Terjangkau & Sponsor Koperasi/CSR Inklusif):** Langganan bulanan per toko aktif (dapat dibayar mandiri oleh UMKM mapan atau disubsidi oleh koperasi disabilitas, Kemensos/Kemenkop UKM, dan CSR korporasi).
- **Unit Economics Jujur per Toko Aktif per Bulan (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi pemakaian per toko/bulan: `300` interaksi draf balasan/pesanan (`1.200` input + `300` output tokens via `gpt-4o-mini`), `60` menit input suara via `gpt-transcribe`, `20` foto katalog baru via `Gemini 3.8 Flash` (tarif standar 2027), dan `20` notifikasi WhatsApp Utility keluar (`20 × Rp 396` inkl. PPN). *(Asumsi arsitektur kanal: setiap toko menghubungkan nomor WhatsApp masing-masing sebagai sub-nomor WABA sehingga kuota gratis `1.000` pesan layanan/bulan per nomor WABA Meta `[TERVERIFIKASI: berlaku per nomor telepon WABA; pembaruan kebijakan Meta efektif 1 Okt 2026]` memadai untuk balasan chat pembeli; risiko: apabila platform memakai 1 nomor WABA tunggal bersama untuk ratusan toko, kuota gratis akan langsung terlampaui sehingga biaya pesan layanan tambahan harus ditambahkan ke COGS atau obrolan dialihkan ke halaman web katalog).*
  - **Harga Langganan:** **Rp 49.000 / toko / bulan** `[ASUMSI]`.
  - **Biaya Inferensi AI:**
    - Input LLM: `(300 × 1.200 / 1.000.000) × $0,15 × Rp 16.000` = **Rp 864**
    - Output LLM: `(300 × 300 / 1.000.000) × $0,60 × Rp 16.000` = **Rp 864**
    - Transkripsi suara: `60 × $0,0045 × Rp 16.000` = **Rp 4.320**
    - Input VLM foto katalog: `(20 × 2.000 / 1.000.000) × $1,50 × Rp 16.000` = **Rp 960**
    - Output VLM foto katalog: `(20 × 400 / 1.000.000) × $7,50 × Rp 16.000` = **Rp 960**
    - **Subtotal Biaya Inferensi AI = Rp 7.968 / toko / bulan**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - `20` template WhatsApp Utility proaktif inkl. PPN 11% (`20 × Rp 396`): **Rp 7.920**
    - Hosting server, CDN foto katalog & database: **Rp 5.000**
    - Dukungan pelanggan, onboarding aksesibel & biaya transfer pembayaran: **Rp 5.000**
    - **Subtotal Biaya Non-AI = Rp 17.920 / toko / bulan**
  - **Total COGS Riil = Rp 7.968 + Rp 17.920 = Rp 25.888**
  - **Margin Biaya AI saja:** `(49.000 - 7.968) / 49.000` = **83,7%**
  - **Margin Kotor Operasional Sebenarnya:** `(49.000 - 25.888) / 49.000` = **47,2%** (Rp 23.112/toko/bulan sebelum CAC dan biaya BSP WhatsApp tetap per klaster).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8 (Pekerjaan Layak & Kewirausahaan Inklusif)** dan **SDG 10 (Pengurangan Kesenjangan Ekonomi)**.

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menjawab kesenjangan partisipasi kerja penyandang disabilitas (23%–45%, mayoritas wirausaha/informal `[TERVERIFIKASI: Analisis data BPS Sakernas/Susenas, 2023–2024]`) dengan membidik sisi *penjual*, bukan sekadar sisi konsumen.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan mode *single-switch scanning* langsung di peramban dengan pengawal angka harga/stok deterministik dan jeda pembatalan 5 detik. *Yang perlu dibuktikan:* kecepatan dan kenyamanan nyata mode *switch-scanning* pada alur toko sungguhan.
- **Rancangan Implementasi AI (20%):** AI hanya bertugas menyusun draf bahasa/deskripsi; validasi stok, total rupiah, dan pengiriman pesan tunduk pada aturan SQLite deterministik dan persetujuan manusia.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Sumber pendapatan jelas (SaaS toko/subsidi koperasi UMKM), serta jujur memasukkan biaya pesan WhatsApp Utility dan transkripsi suara ke dalam COGS.
- **Potensi Dampak Transformasional (15%):** Memutus ketergantungan penjual disabilitas pada perantara sehingga margin usaha tetap utuh di tangan pembuat karya.
- **Kualitas Penyampaian & UX (10%):** Antarmuka kontras tinggi WCAG AAA dan mode *switch* dapat dicoba langsung oleh juri hanya dengan satu jari/spasi.

---

## IDE 5: Pijar3T AI

### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**Pijar3T AI** — *Kios Balai Desa Luring-Utama & Jembatan SMS 2G untuk Akses Hak Layanan Publik, Beasiswa Inklusif, dan Pengaduan Warga Daerah 3T*  
Pijar3T AI adalah sistem akses informasi dan pelaporan layanan dasar bagi masyarakat di wilayah Tertinggal, Terdepan, dan Terluar (3T) yang belum terjangkau internet stabil atau tidak memiliki ponsel pintar pribadi. Mengandalkan arsitektur **Offline-First Edge Kiosk** di kantor desa/Posyandu/rumah kader yang dipadukan dengan **jembatan SMS 2G terkompresi**, sistem memungkinkan warga menanyakan syarat bantuan sosial (PKH/BPJS PBI), beasiswa pendidikan (KIP/afirmasi 3T), layanan akta kependudukan, serta mencatat keluhan layanan publik secara luring atau lewat SMS singkat, lalu menyinkronkan antrean berkas secara tertunda (*delay-tolerant sync*) saat operator desa memperoleh koneksi internet—dengan petugas desa sebagai pemverifikasi utama di dalam lingkaran keputusan.

### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Survei APJII dan BAKTI Kominfo di daerah tertinggal (2024) menunjukkan bahwa masih terdapat **17,4% penduduk wilayah 3T yang belum terhubung dengan internet**, dan secara keseluruhan wilayah 3T hanya mewakili **1,91%** dari total pengguna internet nasional `[TERVERIFIKASI: Survei APJII & BAKTI Kominfo Daerah Tertinggal, 2024]`. Di banyak pulau kecil dan pegunungan pedalaman (Nusa Tenggara Timur, Maluku, Papua, kepulauan perbatasan), koneksi 4G kerap terputus berhari-hari akibat cuaca atau keterbatasan listrik BTS, sementara sebagian keluarga lansia dan masyarakat adat masih menggunakan ponsel fitur (*feature phone* SMS/telepon) `[HIPOTESIS]`. Akibatnya, program layanan publik nasional yang mewajibkan portal web atau aplikasi seluler justru mengunci warga 3T dari informasi hak dasar mereka.
- **Analisis 5-Whys:**
  1. *Mengapa banyak warga di desa 3T tertinggal dalam mengakses beasiswa afirmatif, pembaruan bansos, atau rujukan layanan dasar?* Karena informasi syarat dan prosedur sering berubah di portal daring pusat tanpa pernah sampai dalam format yang bisa diakses di desa `[HIPOTESIS]`.
  2. *Mengapa warga 3T tidak mengakses langsung portal pemerintah dari rumah?* Karena 17,4% warga di wilayah 3T belum tersambung internet `[TERVERIFIKASI: APJII & BAKTI Kominfo, 2024]` dan sebagian besar penduduk tidak memiliki kuota stabil atau ponsel pintar memadai `[HIPOTESIS]`.
  3. *Mengapa solusi aplikasi AI mobile berbasis cloud (seperti aplikasi suara 4G di Jawa) gagal di desa 3T?* Karena pengunggahan audio/foto ke cloud gagal atau sangat mahal di jaringan 2G/EDGE yang putus-nyambung, dan mengasumsikan kepemilikan ponsel pintar pribadi `[HIPOTESIS]`.
  4. *Mengapa papan pengumuman fisik atau selebaran desa tidak menyelesaikan masalah?* Karena kebutuhan tiap keluarga spesifik (misal perbedaan syarat pindah domisili vs pengaktifan BPJS PBI nonaktif vs syarat KIP Kuliah daerah 3T), dan warga kerap ragu menanyakan detail ke kantor kecamatan yang berjarak berjam-jam perjalanan `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Ketidakcocokan arsitektur layanan digital yang serba *always-online* terhadap realitas infrastruktur komunikasi terputus (*intermittent connectivity*) dan akses berbasis komunitas di wilayah 3T.

### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Warga Penerima Manfaat:* Petani, nelayan, atau orang tua siswa di desa kepulauan/pedalaman 3T (misal Kabupaten Sabu Raijua atau Kepulauan Tanimbar) yang memakai ponsel fitur 2G atau datang ke balai desa dengan berjalan kaki.
  - *Operator Komunitas (Human-in-the-Loop):* Sekretaris desa, kader PKK, atau guru desa yang mengoperasikan komputer/tablet kios luring di balai desa dan membawa perangkat ke titik sinyal (kantor kecamatan/hotspot BAKTI) 2–3 kali seminggu.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum pernah diuji lapangan di wilayah 3T. Rencana validasi: uji alur interaksi SMS dan kios luring bersama perangkat desa dan pendamping lokal (misal mitra relawan pendidikan/kesehatan di salah satu kabupaten 3T NTT atau Maluku) sebelum implementasi luas.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik Pijar3T AI |
|---|---|---|---|
| **Buku Panduan Cetak & Papan Pengumuman Desa** | Berjalan tanpa listrik dan tanpa internet. | Cepat kedaluwarsa saat aturan pusat berubah; sulit dicari untuk kasus keluarga yang spesifik. | Basis data pengetahuan terindeks lokal di SQLite/FTS5 dapat diperbarui sekali tarik saat sinkronisasi di titik hotspot, lalu dicari instan secara luring. |
| **Aplikasi Layanan Publik Berbasis Android 4G** | Antarmuka visual lengkap jika ada sinyal. | Tidak berfungsi di area kosong sinyal (*blank spot*) dan mengeksklusi pemilik ponsel 2G/tanpa ponsel pintar. | Berjalan penuh luring di kios desa + menerima kueri ringkas lewat SMS teks 160 karakter tanpa aplikasi smartphone. |
| **Perjalanan Fisik ke Kantor Kecamatan / Dinas Kabupaten** | Bisa bertanya langsung ke petugas. | Biaya transportasi perahu/ojek tinggi (bisa ratusan ribu rupiah sekali jalan) dan berisiko pulang tangan kosong karena kurang satu berkas `[HIPOTESIS]`. | Memeriksa kelengkapan syarat berkas dan status antrean di desa sebelum warga mengeluarkan ongkos perjalanan jauh. |

### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control (Arsitektur Dua Kecepatan: Instan Luring + Sinkron Tertunda):**
  - *Jalur Instan Luring (0 ms ketergantungan internet):* Kios desa menyimpan indeks peraturan layanan dasar, daftar periksa dokumen, dan templat pengaduan resmi secara luring (pencarian hibrid lokal: SQLite FTS5 + embedding ringan lokal/BM25). Saat warga mengirim **SMS terstruktur atau bebas ringkas** (atau bertanya langsung ke operator kios), sistem mencocokkan pertanyaan dengan dokumen terkurasi yang sudah ditinjau petugas daerah dan mengembalikan jawaban ringkas <160 karakter per SMS atau mencetak/membacakan lembar periksa di kios.
  - *Jalur Sinkronisasi Cloud & Human-in-the-Loop:* Untuk pertanyaan kompleks atau pengaduan warga yang belum tercakup di indeks luring, berkas masuk ke **Antrean Sinkronisasi (*Outbox*)**. Saat perangkat operator terhubung ke hotspot internet, sistem menyinkronkan antrean ke cloud (`gpt-4o-mini` untuk merangkum pertanyaan bebas warga menjadi draf jawaban/klasifikasi tiket pengaduan resmi) — **tetapi jawaban baru boleh dikirim ke SMS warga setelah operator desa atau petugas dinas memeriksa dan menyetujui drafnya (*Human-in-the-Loop*)**.
  - *Reject-by-Default:* Jika tingkat kecocokan pencocokan lokal di bawah ambang batas aman, sistem dilarang mengarang prosedur; kios/SMS otomatis membalas: *"Informasi spesifik belum tersedia di indeks desa; pertanyaan diteruskan ke antrean verifikasi petugas kecamatan."*

### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Deterministik (Luring di Kios Desa):* Mesin pencarian teks SQLite FTS5 / BM25 atas paket pengetahuan resmi yang sudah dikurasi (*pre-verified knowledge pack*), kompresor balasan SMS <= 160 karakter (atau maks 2 segmen SMS), antrean sinkronisasi berbasis status (`PENDING_SYNC -> SYNCED_DRAFT -> APPROVED_OPERATOR -> SENT_SMS`), dan redaksi NIK/nomor KK lokal sebelum antrean disinkronkan keluar.
  - *Probabilistik (Hanya Saat Sinkron Online):* `gpt-4o-mini` merangkum pengaduan warga yang berantakan menjadi ringkasan terstruktur (Pydantic v2) untuk tiket dinas, serta menyederhanakan pembaruan regulasi pusat menjadi entri ringkas siap-indeks untuk diunduh oleh seluruh kios desa. *(Catatan jujur: sistem tidak mengklaim menjalankan LLM 70B di laptop desa murah; pemrosesan berat terjadi di cloud saat sinkronisasi agar kios desa cukup berjalan di laptop/mini-PC/tablet berdaya rendah).*
- **Data Flow Trace & UU PDP No. 27/2022 (`AGENT.md` Seksi 7):**
  1. Warga mengirim SMS ke nomor gerbang desa atau melapor lisan ke operator kios balai desa.
  2. Data dicatat pertama kali di database **SQLite lokal kios desa** (dalam wilayah Indonesia).
  3. **Penyaringan PII Lokal Sebelum Cloud:** Modul regex Python di kios lokal mendeteksi pola NIK 16 digit, nomor telepon, dan nama dari kolom pengaduan sebelum menyinkronkan kueri ke `gpt-4o-mini` di server cloud luar negeri (**transfer data lintas negara** untuk perangkuman teks). Nomor telepon warga tetap disimpan lokal di kios untuk membalas SMS setelah operator menyetujui jawaban.
  4. **Persetujuan Subjek Data:** Karena warga dapat datang tanpa ponsel pintar atau buta huruf aksara birokrasi, operator desa membacakan formulir persetujuan singkat lisan dan mencatat konfirmasi warga pada kotak centang persetujuan sebelum tiket pengaduan disinkronkan ke dinas kabupaten.
  5. **Retensi:** Log SMS dan antrean pengaduan disimpan di kios lokal selama masa penanganan kasus dan dihapus berkala sesuai kebijakan arsip desa (bukan *zero retention*).
- **Batas Teknis & Mode Kegagalan:**
  - *Keterbatasan Bahasa Daerah Timur & Pedalaman (`BELUM DIUJI`):* Model LLM global seperti `gpt-4o-mini` memiliki performa yang belum teruji secara empiris pada bahasa-bahasa daerah di NTT, Maluku, dan Papua `[BELUM DIUJI]`. *Mitigasi:* Interaksi SMS dan kios menggunakan bahasa Indonesia sederhana dan glosarium istilah lokal yang diisi oleh operator desa manusia sebagai penerjemah kultural langsung di balai desa.
  - *Biaya & Keterbatasan Karakter SMS:* Pengiriman SMS panjang terpecah menjadi banyak segmen dan memakan biaya per segmen. *Mitigasi:* Batas deterministik pemotongan jawaban 160–300 karakter ditambah kode referensi ambil cetak di balai desa.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `gpt-4o-mini`: `$0,15 / 1M input tokens`, `$0,60 / 1M output tokens` `[TERVERIFIKASI: Dokumentasi OpenAI, dicek 2026-12-01]`.
  - Biaya gateway SMS aggregator Indonesia bersifat bervariasi menurut operator/volume (`[ASUMSI: Rp 250 / segmen SMS keluar, perlu verifikasi penawaran resmi aggregator SMS lokal]`).

### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Kios Luring SQLite FTS5 + mesin antrean *Delay-Tolerant Outbox* (berjalan penuh saat mode pesawat / Wi-Fi dimatikan) | **LIVE** | Aplikasi FastAPI + SQLite lokal + PWA; demonstrasi dapat dilakukan sambil mematikan koneksi internet laptop demo. |
| Tombol sinkronisasi tertunda saat koneksi pulih (`gpt-4o-mini` merangkum tiket & menyiapkan draf balasan untuk persetujuan operator) | **LIVE** | Menyambungkan kembali internet -> menjalankan batch sync -> menampilkan draf persetujuan operator. |
| Gateway SMS 2G riil ke jaringan seluler Telkomsel/Indosat | **SIMULASI** | Antarmuka simulator ponsel fitur Nokia jadul di browser (mengirim & menerima payload SMS <=160 karakter) yang menembak endpoint gateway lokal. |
| Basis data awal 25 paket layanan dasar (KIP, PKH, BPJS PBI, akta lahir) | **CACHE / DATASET STATIS** | Dikurasi dari ringkasan pedoman resmi layanan publik untuk keperluan demo. |
- **Daya Pikat Demo Panggung:** Di tengah aula ITB yang penuh atau bahkan dengan **Wi-Fi dimatikan total**, tim mendemonstrasikan "warga pulau terluar" mengirim SMS dari simulator ponsel fitur dan langsung menerima panduan syarat dari kios balai desa luring—kemudian saat "operator desa naik ke bukit sinyal" (Wi-Fi dinyalakan), antrean keluhan tersinkronisasi rapi dan menunggu ketukan persetujuan operator.

### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (B2G Dana Desa / Pemda 3T / Program Desa Digital BAKTI & CSR):** Pemerintah kabupaten 3T, program desa digital, atau mitra CSR mendanai paket kios per desa per bulan untuk melayani warga tanpa biaya di sisi warga.
- **Unit Economics Jujur per Kios Desa per Bulan (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi volume rata-rata per kios desa/bulan: `150` kueri/tiket warga yang tersinkron ke cloud (`1.500` input + `500` output tokens per kueri via `gpt-4o-mini`; kueri yang dijawab luring murni di FTS5 berbiaya token Rp 0), serta `300` segmen SMS balasan keluar via aggregator SMS lokal (`Rp 250 / SMS` `[ASUMSI]`).
  - **Harga Paket per Kios Desa:** **Rp 250.000 / desa / bulan** `[ASUMSI: dapat masuk skema alokasi operasional TIK Dana Desa / proyek Pemda]`.
  - **Biaya Inferensi AI:**
    - Input LLM: `(150 × 1.500 / 1.000.000) × $0,15 × Rp 16.000` = **Rp 540**
    - Output LLM: `(150 × 500 / 1.000.000) × $0,60 × Rp 16.000` = **Rp 720**
    - **Subtotal Biaya Inferensi AI = Rp 1.260 / desa / bulan**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - Biaya `300` segmen SMS keluar (`300 × Rp 250`): **Rp 75.000**
    - Hosting server sinkronisasi pusat & pembaruan indeks pengetahuan: **Rp 25.000**
    - Dukungan teknis, pemeliharaan perangkat kios & insentif/pelatihan operator desa: **Rp 35.000**
    - **Subtotal Biaya Non-AI = Rp 135.000 / desa / bulan**
  - **Total COGS Riil = Rp 1.260 + Rp 135.000 = Rp 136.260**
  - **Margin Biaya AI saja:** `(250.000 - 1.260) / 250.000` = **99,5%** *(angka semu bila melupakan biaya SMS!)*
  - **Margin Kotor Operasional Sebenarnya:** `(250.000 - 136.260) / 250.000` = **45,5%** (Rp 113.740/desa/bulan sebelum biaya pengadaan perangkat awal jika desa belum memiliki laptop/tablet bekas).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 9 (Infrastruktur Inklusif & Akses Informasi)**, **SDG 10 (Mengurangi Kesenjangan Wilayah 3T)**, dan **SDG 16 (Layanan Publik yang Transparan dan Inklusif)**.

### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Berpijak pada data terverifikasi APJII & BAKTI Kominfo 2024 tentang 17,4% warga 3T yang belum tersambung internet; menolak asumsi Jakarta-sentris bahwa semua warga memiliki 4G dan smartphone.
- **Inovasi & Kualitas Solusi (20%):** Arsitektur *Offline-First + Delay-Tolerant Sync + SMS 2G Bridge* yang jarang disentuh di hackathon berorientasi cloud modern, sambil mempertahankan operator desa sebagai pengendali manusia.
- **Rancangan Implementasi AI (20%):** Penggunaan LLM dibatasi secara cerdas hanya pada fase sinkronisasi untuk merangkum dan mengklasifikasi, sementara pencarian jawaban cepat di desa dijalankan deterministik luring (SQLite FTS5) agar aman dari kegagalan jaringan.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Contoh paling transparan dalam membedakan margin biaya token AI (99,5%) dari margin kotor operasional riil (45,5%) karena biaya SMS gateway jauh lebih besar daripada biaya AI.
- **Potensi Dampak Transformasional (15%):** Menghemat ongkos perjalanan fisik warga kepulauan/pedalaman menuju ibu kota kecamatan/kabupaten hanya untuk menanyakan syarat berkas.
- **Kualitas Penyampaian & UX (10%):** Demo panggung dengan Wi-Fi dimatikan total membuktikan ketangguhan teknis di hadapan juri dan audiens aula ITB.

---

## RINGKASAN KOMPARATIF 5 IDE BARU (Kepatuhan Anti-Halusinasi `AGENT.md`)

| Nama Ide | Fokus Kelompok & Celah | Peran AI Probabilistik | Komponen Deterministik & HCAI Control | Biaya AI vs COGS Riil / Unit | Margin AI vs Margin Kotor Riil |
|---|---|---|---|---|---|
| **RagamBaca AI** | Disabilitas kognitif, disleksia, autisme di tempat kerja | Pemecahan SOP ke draf *Easy-Read* (`gpt-4o-mini` / `Gemini 3.8 Flash`), transkripsi (`gpt-transcribe`), & Google Cloud TTS WaveNet | Validasi panjang & angka keselamatan + **Persetujuan Penyelia** | Rp 3.979 vs Rp 11.479 (Harga Rp 25.000) | 84,1% vs **54,1%** |
| **JalurSetara AI** | Pengguna kursi roda & mobilitas terbatas di ruang kota/transit | Klasifikasi foto hambatan (`Gemini 3.8 Flash`) setelah blur di browser | Perutean graf NetworkX/OSM + TTL + **Konfirmasi Komunitas** | Rp 1.920 vs Rp 9.920 (Harga Rp 15.000) | 87,2% vs **33,9%** |
| **LindungMigran AI** | Calon PMI & PRT rentan kontrak kerja lintas bahasa | OCR multibahasa (`Gemini 3.8 Flash`), penjelas (`gpt-4o-mini`), & Google Cloud TTS WaveNet | Mesin aturan *red-flag* statis + **Reject-by-Default & Eskalasi P4MI/LBH** | Rp 2.373 vs Rp 14.061 (Harga Rp 30.000) | 92,1% vs **53,1%** |
| **KaryaAkses AI** | Perajin/kreator disabilitas motorik, *low-vision*, disleksia | Draf katalog (`Gemini 3.8 Flash`), suara (`gpt-transcribe`), draf chat (`gpt-4o-mini`) | Kalkulasi harga/stok/ongkir SQLite + **Veto Penjual & Switch-Scan** | Rp 7.968 vs Rp 25.888 (Harga Rp 49.000) | 83,7% vs **47,2%** |
| **Pijar3T AI** | Warga wilayah 3T non-4G / tanpa smartphone | Perangkuman tiket sinkron tertunda (`gpt-4o-mini`) | Pencarian luring SQLite FTS5 + batas SMS + **Verifikasi Operator Desa** | Rp 1.260 vs Rp 136.260 (Harga Rp 250.000) | 99,5% vs **45,5%** |

*Catatan Akhir Kepatuhan (`AGENT.md` Seksi 12):* Seluruh statistik tanpa sitasi sumber dan tahun telah dihindari atau dilabeli `[ASUMSI]`/`[HIPOTESIS]`; seluruh persona berlabel `[PERSONA HIPOTESIS]`; tidak ada klaim absolut, tidak ada skor buatan, tidak ada klaim konsultasi komunitas fiktif, dan seluruh perhitungan harga model telah diperiksa per tanggal **2026-12-01**.
