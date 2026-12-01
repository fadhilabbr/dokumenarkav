# IA-03 — LindungMigran AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Inclusive Access

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Inclusive Access  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Inclusive Access](file:///d:/projects_vsssl/ARKAVIDIA/plan2/04_ide_inclusive_access.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**LindungMigran AI** — *Auditor Klausul Kontrak Kerja Lintas Bahasa & Kopilot Eskalasi Hak bagi Calon Pekerja Migran Indonesia dan Pekerja Rumah Tangga Rentan*  
LindungMigran AI adalah sistem pendamping pra-keberangkatan dan perlindungan kerja bagi Calon Pekerja Migran Indonesia (CPMI) serta Pekerja Rumah Tangga (PRT) domestik untuk memeriksa kesesuaian dokumen Perjanjian Kerja (PK) atau Perjanjian Penempatan yang sering ditulis dalam bahasa asing (Mandarin, Melayu, Inggris, atau Arab) maupun bahasa hukum rumit. Sistem menggunakan VLM/LLM untuk mengekstrak klausul kunci dan mencocokkannya secara deterministik terhadap **daftar merah pelanggaran normatif ketenagakerjaan** (seperti penahanan paspor/dokumen identitas, pemotongan gaji tanpa batas, ketiadaan hari libur, dan klausul kerja di luar sektor), lalu menyampaikan ringkasan lisan berbahasa sederhana sekaligus menerapkan aturan **Reject-by-Default dengan eskalasi wajib ke pendamping manusia (P4MI/KP2MI, Dinas Tenaga Kerja, atau LBH/serikat buruh)**.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Berdasarkan data BP2MI/KP2MI (2024–2025), penempatan Pekerja Migran Indonesia (PMI) didominasi ke Malaysia, Taiwan, Hong Kong, Singapura, Jepang, dan Korea Selatan, dengan sektor terbanyak mencakup *House Maid/Domestic Worker*, *Caregiver*, pekerja perkebunan, dan ABK, berasal terutama dari Jawa Timur, Jawa Tengah, Jawa Barat, dan NTB `[TERVERIFIKASI: Laporan & Satu Data BP2MI/KP2MI, 2024–2025]`. Dalam rekapitulasi pengaduan *Crisis Center* BP2MI/P4MI, pelanggaran kontrak kerja—berupa ketidaksesuaian isi Perjanjian Kerja dengan realisasi di negara tujuan, penahanan/pemotongan upah di luar ketentuan, perubahan jam kerja sepihak, serta pemutusan kerja sepihak—secara konsisten menjadi salah satu kelompok aduan terbesar `[TERVERIFIKASI: Laporan BP2MI/KP2MI, 2024–2025]`. Hal serupa terjadi pada PRT domestik yang bekerja tanpa kontrak tertulis jelas `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa banyak PMI dan PRT baru menyadari haknya dilanggar setelah tiba di rumah majikan atau luar negeri?* Karena mereka menandatangani perjanjian kerja sebelum berangkat tanpa memahami isi rincian klausul yang mengikat `[TERVERIFIKASI pola aduan ketidaksesuaian PK BP2MI; HIPOTESIS penyebab psikologis]`.
  2. *Mengapa mereka tidak memahami rincian isi kontrak saat menandatangani?* Karena kontrak sering menggunakan dua bahasa dengan versi hukum berbahasa asing (Mandarin/Inggris/Melayu) atau istilah hukum padat, dan diserahkan secara tergesa-gesa menjelang keberangkatan `[HIPOTESIS]`.
  3. *Mengapa calon pekerja tidak langsung berkonsultasi ke pengacara atau P4MI untuk setiap lembar kontrak?* Karena keterbatasan akses pendamping hukum di tingkat desa asal (Jawa Timur, NTB, dll.) serta kekhawatiran ditunda keberangkatannya oleh oknum penyalur jika banyak bertanya `[HIPOTESIS]`.
  4. *Mengapa penerjemah foto biasa (seperti Google Translate) tidak cukup melindungi pekerja?* Karena terjemahan harfiah per kata tidak menandai klausul tersembunyi yang bertentangan dengan standar hukum pelindungan (misal klausul *"employer holds passport for safekeeping"* yang tampak netral saat diterjemahkan biasa).
  5. *Akar Masalah Struktural:* Adanya asimetri informasi linguistik dan hukum yang ekstrem antara penyalur/pemberi kerja dan calon pekerja pada momen paling krusial sebelum tanda tangan.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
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

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control (Domain Hukum Berisiko Tinggi — `AGENT.md` Seksi 8):**
  - *Penafian Hukum Tegas:* LindungMigran AI **bukan penasihat hukum dan tidak mengeluarkan putusan sah/tidaknya sebuah kontrak**. Label permanen di layar dan audio menegaskan: *"Alat bantu pemeriksaan awal; konsultasikan ke petugas P4MI/paralegal sebelum menandatangani."*
  - *Otomasi Cerdas:* Calon pekerja memotret halaman kontrak. Sistem mengekstrak pasangan klausul (gaji pokok, potongan bulanan, durasi kontrak, hari libur, pemegang paspor, alamat kontak darurat, pekerjaan yang dijanjikan) dan mencocokkannya dengan tabel aturan deterministik negara tujuan.
  - *Reject-by-Default & Eskalasi Manusia:* Jika foto buram, teks asing terpotong, atau terdeteksi satu saja indikator risiko (misal tertulis gaji di bawah acuan atau pemegang paspor adalah majikan), sistem **menolak menyimpulkan "Aman"** dan otomatis menyiapkan paket ringkasan (tanpa data identitas mentah bila pengguna memilih mode anonim) untuk diteruskan ke petugas P4MI/paralegal manusia.

## 5) Arsitektur AI & Aliran Data Ringkas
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

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| OCR multibahasa kontrak kerja + cek ketidaksesuaian antar bahasa + *Rule Engine* daftar merah | **LIVE** | FastAPI + Gemini 3.8 Flash + Python Rule Engine + alat tutup identitas manual di layar unggah. |
| Pembacaan hasil audit kontrak dalam suara Indonesia santun + kartu konfirmasi angka gaji asli | **LIVE (PROTOTIPE)** | Audio `Edge-TTS` (khusus prototipe/demo 24 jam, tidak berlisensi komersial; produksi bermigrasi ke Google Cloud TTS WaveNet) + tampilan *cropped badge* angka gaji asli vs bacaan sistem. |
| Paket 3 contoh kontrak tiruan (aman, potongan gaji terselubung, penahanan paspor versi Mandarin/Inggris) | **CACHE / SINTETIS** | Kontrak tiruan anonim disiapkan agar tidak melanggar privasi pihak mana pun dan tersedia cadangan luring. |
| Pengiriman tiket eskalasi langsung ke dashboard P4MI/SBMI & WhatsApp resmi | **SIMULASI** | Antarmuka dasbor paralegal tiruan dan simulasi notifikasi WhatsApp Utility di web. |
- **Daya Pikat Demo Panggung:** Juri memotret kontrak dua bahasa (Inggris/Mandarin dan Indonesia) di mana versi bahasa Indonesia tampak wajar, tetapi di versi bahasa asing terdapat klausul penahanan paspor dan gaji berbeda; sistem langsung memerahkannya dan menolak meluluskan kontrak tersebut.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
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

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menggunakan data resmi BP2MI/KP2MI 2024–2025 tentang ketidaksesuaian perjanjian kerja pada kelompok pekerja migran dan PRT yang sangat rentan terhadap asimetri bahasa dan hukum.
- **Inovasi & Kualitas Solusi (20%):** Memadukan perbandingan lintas-bahasa (mendeteksi perbedaan isi halaman Indonesia vs asing) dengan prinsip hukum *Reject-by-Default* dan eskalasi paralegal manusia.
- **Rancangan Implementasi AI (20%):** Aturan kepatuhan ditulis secara deterministik (bukan diserahkan ke selera LLM), disertai pemotongan bukti angka asli agar pengguna dapat mengaudit bacaan OCR. *Yang perlu dibuktikan:* akurasi pemindaian pada fotokopi kontrak dua bahasa yang miring/buram.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Tidak memungut biaya dari pekerja rentan; mengandalkan B2G (Pemda/KP2MI) dan donor/NGO dengan komponen biaya paralegal & WhatsApp Utility dihitung jujur.
- **Potensi Dampak Transformasional (15%):** Mencegah sengketa sebelum pekerja berangkat jauh lebih murah daripada biaya pemulangan dan pendampingan kasus di luar negeri.
- **Kualitas Penyampaian & UX (10%):** Antarmuka penutupan identitas manual yang mudah dipahami serta hasil audit berupa kartu merah/kuning/hijau disertai suara penjelasan sederhana.
