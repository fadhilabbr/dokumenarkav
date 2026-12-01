# IA-01 — RagamBaca AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Inclusive Access

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Inclusive Access  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Inclusive Access](file:///d:/projects_vsssl/ARKAVIDIA/plan2/04_ide_inclusive_access.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**RagamBaca AI** — *Kopilot Adaptasi Instruksi Kerja Easy-Read & Dukungan Regulasi Sensori bagi Pekerja Disabilitas Kognitif, Disleksia, dan Autisme*  
RagamBaca AI adalah aplikasi web progresif (PWA) berbasis HCAI yang membantu tempat kerja inklusif (ritel, perhotelan, kafe inklusi, UMKM, dan unit layanan publik) mengubah dokumen SOP kerja, jadwal shift, dan pengumuman HR yang padat teks menjadi kartu langkah mikro berstandar *Easy-Read* (kalimat pendek, ikon visual konsisten, dan audio bertempo lambat) yang **wajib diverifikasi oleh penyelia manusia (*job coach*) sebelum diterbitkan kepada pekerja**. Sistem ini tidak mencoba "mendiagnosis" atau "mengubah" kondisi neurologis pekerja, melainkan memodifikasi lingkungan informasi tempat kerja agar pekerja dengan disleksia, autisme, atau disabilitas intelektual ringan dapat bekerja lebih mandiri tanpa bergantung terus-menerus pada pendampingan lisan berulang.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Meskipun UU No. 8 Tahun 2016 mengamanatkan kuota dan kesempatan kerja bagi penyandang disabilitas `[TERVERIFIKASI: Lembaran Negara RI, 2016]`, pekerja dengan hambatan kognitif, disleksia, atau spektrum autisme menghadapi dinding tak kasatmata di tempat kerja: SOP dicetak dalam paragraf panjang berbahasa administratif, perubahan tugas disampaikan cepat secara lisan di ruang bising, dan jadwal kerja berbentuk tabel padat angka kecil. Kondisi ini memicu kecemasan kerja, kesalahan urutan tugas, hingga pemutusan kerja dini `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa pekerja disabilitas kognitif/disleksia sering kesulitan atau keluar lebih awal dari pekerjaan ritel/jasa?* Karena mereka kerap melakukan kesalahan urutan tugas atau mengalami kelelahan kognitif saat terjadi perubahan prosedur mendadak `[HIPOTESIS]`.
  2. *Mengapa kesalahan urutan tugas dan kelelahan kognitif terjadi?* Karena instruksi kerja disampaikan melalui dokumen teks rapat atau arahan verbal beruntun tanpa pemecahan langkah visual yang stabil `[HIPOTESIS]`.
  3. *Mengapa penyelia/HR tidak menyediakan panduan Easy-Read bergambar untuk setiap perubahan tugas?* Karena menyusun versi *Easy-Read* terstruktur membutuhkan waktu dan keterampilan desain khusus yang tidak dimiliki kepala toko atau UMKM `[ASUMSI]`.
  4. *Mengapa alat penerjemah/ringkasan AI biasa tidak langsung bisa dipakai oleh pekerja?* Karena ringkasan LLM generik tetap menghasilkan paragraf abstrak, rentan menyisipkan halusinasi prosedur keselamatan (misal takaran bahan kimia pembersih), dan tidak memiliki kontrol peninjauan penyelia `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Tempat kerja di Indonesia tidak memiliki alat penengah (*authoring & adaptation pipeline*) yang cepat bagi penyelia untuk mengubah instruksi kompleks menjadi format *Easy-Read* terverifikasi yang aman dari risiko kesalahan prosedur.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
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

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:**
  - *Otomasi Tinggi:* Penyelia mengunggah PDF/foto/teks SOP baru. Sistem secara otomatis memecah teks menjadi langkah atomik (maksimal 12 kata per kartu `[TARGET DESAIN]`), menyarankan ikon piktogram dari pustaka terkurasi (misal set piktogram terbuka *OpenMoji* / *ARASAAC* berlisensi CC BY-NC-SA—catatan: untuk komersialisasi penuh wajib memakai aset berlisensi komersial seperti *OpenMoji* CC BY-SA 4.0 atau aset buatan sendiri `[CATATAN LISENSI]`), dan menghasilkan audio instruksi bertempo lambat.
  - *Kendali Manusia Tinggi:* Status draf selalu **terkunci (*Reject-by-Default*)** sampai penyelia memeriksa poin kritis (suhu mesin, bahan kimia, nominal uang) dan menekan persetujuan eksplisit.
- **Fitur Pendukung Martabat Kerja:**
  - **Kartu Sinyal Jeda Sensori (*Sensory Break Card*):** Tombol besar satu-ketukan bagi pekerja untuk meminta jeda tenang 5 menit atau bantuan penyelia secara bermartabat tanpa harus menjelaskan secara verbal di depan pelanggan saat mengalami kelebihan beban sensori (*sensory overload*).
  - **Tanpa Pelabelan Medis:** Aplikasi tidak menyimpan label diagnosis medis karyawan di sisi antarmuka pekerja; antarmuka cukup disetel berdasarkan preferensi tampilan (ukuran huruf, kontras redup/hangat, kecepatan suara).

## 5) Arsitektur AI & Aliran Data Ringkas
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

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Pemecahan teks/foto SOP menjadi JSON langkah *Easy-Read* + gerbang persetujuan penyelia | **LIVE** | Pipeline FastAPI + `gpt-4o-mini` / `Gemini 3.8 Flash` Pydantic v2 + tampilan web dua peran (Penyelia vs Pekerja). |
| Pemutaran suara langkah lambat + pengubahan mode kontras/font disleksia | **LIVE (PROTOTIPE)** | MP3 hasil `Edge-TTS` (khusus prototipe/demo 24 jam, bukan lisensi komersial; produksi bermigrasi ke Google Cloud TTS WaveNet) + antarmuka PWA responsif. |
| Paket SOP contoh & audio cadangan jika Wi-Fi aula ITB padat | **CACHE / OFFLINE FALLBACK** | 3 SOP ritel/kafe sudah di-cache di IndexedDB/SQLite lokal. |
| Integrasi ke sistem HRIS perusahaan (Talenta/Mekari/SAP) | **SIMULASI / ROADMAP** | Ekspor jadwal shift disimulasikan dari berkas CSV/JSON lokal. |
- **Daya Pikat Demo Panggung:** Juri melihat langsung bagaimana SOP padat 1 halaman penuh angka dan istilah HR diubah dalam hitungan detik menjadi alur kartu visual yang menenangkan, lalu mengalami skenario keamanan saat sistem memblokir kartu takaran pembersih sampai "penyelia" di panggung memverifikasi angkanya.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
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

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menyasar kelompok disabilitas kognitif/neurodivergen yang hampir selalu terlupakan dalam solusi teknologi Indonesia; memetakan akar masalah ke beban desain instruksi tempat kerja, bukan "memperbaiki" pengguna. *Yang perlu dibuktikan ke juri:* bukti bahwa penyelia memang kesulitan membuat materi *Easy-Read* manual.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan konsep *Easy-Read* + kartu jeda sensori + gerbang persetujuan penyelia (*Reject-by-Default*). *Yang perlu dibuktikan:* perbedaan jelas antara keluaran RagamBaca dengan sekadar prompt peringkas ChatGPT.
- **Rancangan Implementasi AI (20%):** Pemisahan tegas ekstraksi LLM terstruktur vs validasi angka keselamatan deterministik dan penyimpanan luring. *Yang perlu dibuktikan:* demonstrasi kegagalan jika angka kritis dihilangkan dan sistem berhasil menahan penerbitan.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Mekanisme bayar jelas dari anggaran HR/CSR perusahaan yang berkewajiban memenuhi kuota UU No. 8/2016, dengan pemisahan margin AI vs margin operasional. *Yang perlu dibuktikan:* kesediaan bayar (*willingness to pay*) perusahaan/yayasan ritel.
- **Potensi Dampak Transformasional (15%):** Mudah direplikasi lintas cabang ritel/UMKM karena berbasis peramban tanpa perangkat keras khusus. *Yang perlu dibuktikan:* metrik uji keterbacaan bersama pendamping disabilitas pasca-hackathon.
- **Kualitas Penyampaian & UX (10%):** Antarmuka tenang dengan tipografi ramah disleksia dan kontras hangat yang bisa langsung diuji juri di layar ponsel.
