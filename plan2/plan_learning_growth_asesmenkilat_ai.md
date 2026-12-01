# LG-01 — AsesmenKilat AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Learning & Growth

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Learning & Growth  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Learning & Growth](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**AsesmenKilat AI** — *Asisten Diagnostik Awal Literasi & Numerasi Berbasis Suara dan Foto untuk Guru SD–SMP Daerah Tanpa Menggantikan Keputusan Pedagogis.*  
AsesmenKilat AI membantu guru SD dan SMP—khususnya di sekolah negeri berkelas padat atau wilayah non-metropolitan—melakukan asesmen diagnostik awal Kurikulum Merdeka (gaya *Teaching at the Right Level* / TaRL) dalam hitungan menit. Guru merekam siswa membaca nyaring teks pendek selama 45–60 detik atau memfoto lembar latihan hitung dasar (penjumlahan, pengurangan, perkalian, pembagian), lalu sistem menghasilkan draf penandaan suku kata yang terbaca ragu/terlewat serta jenis kesalahan prosedur hitung untuk direview dan disesuaikan secara manual oleh guru guna menyusun kelompok belajar terdiferensiasi.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Kurikulum Merdeka mendorong pembelajaran terdiferensiasi sesuai tingkat kesiapan murid (*Teaching at the Right Level* / TaRL), di mana guru perlu memetakan kemampuan awal membaca dan berhitung siswa sebelum masuk ke materi kelas. Namun, pada kenyataannya, rendahnya kemahiran dasar literasi dan numerasi masih menjadi persoalan luas—tercermin secara makro dari capaian PISA 2022 Indonesia di mana mayoritas peserta didik usia 15 tahun belum mencapai Level 2 minimum pada membaca (hanya ~25%–27% mencapai Level 2+) dan matematika (hanya ~18% mencapai Level 2+) `[TERVERIFIKASI: OECD PISA 2022, 2023]`. Di kelas SD/SMP negeri yang berisi 30–36 siswa per rombongan belajar `[ASUMSI: kapasitas rombel sekolah negeri Indonesia]`, guru tidak sempat menguji baca nyaring dan memeriksa detail langkah hitung setiap murid secara individu.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa guru SD/SMP jarang menjalankan asesmen diagnostik awal literasi-numerasi secara rutin per murid?* Karena menguji 35 murid satu per satu (baca nyaring + cek cara hitung) dan merekap hasilnya ke kelompok belajar membutuhkan waktu berjam-jam di luar jam mengajar `[HIPOTESIS]`.
2. *Mengapa beban perekapan tersebut memakan waktu sangat lama?* Karena guru harus menyimak langsung, mencatat kata yang terlewat di kertas, lalu mengelompokkan murid secara manual ke dalam kategori kesiapan belajar sambil tetap mengejar target administrasi mengajar `[HIPOTESIS]`.
3. *Mengapa solusi ujian pilihan ganda daring (seperti Google Form atau aplikasi kuis) tidak menyelesaikan masalah ini?* Karena pilihan ganda tidak dapat mendiagnosis kelancaran membaca nyaring (*oral reading fluency*), artikulasi suku kata, atau letak kesalahan prosedural (misal lupa meminjam pada pengurangan bersusun) pada anak SD `[HIPOTESIS]`.
4. *Mengapa guru di daerah tidak memakai platform asesmen berbayar dari luar negeri?* Karena platform luar berbahasa Inggris, mahal, menuntut komputer per siswa, dan tidak sesuai dengan struktur tugas Kurikulum Merdeka maupun keterbatasan sinyal sekolah `[HIPOTESIS]`.
5. **Akar Masalah Utama:** Ketiadaan alat bantu diagnostik kelas ringan berbasis perangkat tunggal milik guru (*one-device-per-classroom*) yang mampu melakukan transkripsi awal bacaan pendek serta pemeriksaan lembar hitung dasar secara cepat, sambil tetap menyerahkan otoritas penuh pengelompokan murid kepada guru.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1 — Pengguna Utama]: Ibu Rina Wulandari, S.Pd. (34 tahun), Guru Wali Kelas IV SD Negeri di Kabupaten Garut.** Mengajar 34 siswa dengan ponsel Android kelas menengah dan laptop sekolah lama; kewalahan membedakan siswa yang sudah lancar membaca pemahaman dari siswa yang masih mengeja suku kata pada awal semester `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2 — Pengguna Sekunder]: Bapak Hendra Saputra, S.Pd. (41 tahun), Guru Matematika Kelas VII SMP di Lampung.** Menghadapi siswa kelas VII yang sebagian belum menguasai operasi dasar pembagian dan pecahan, tetapi sulit membagi waktu remidi di tengah jadwal mengajar 24 jam pelajaran per minggu `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah AsesmenKilat AI |
|---|---|---|---|
| **Lembar Cek Kertas EGRA/EGMA Manual + Stopwatch** | Biaya nyaris nol, tidak butuh listrik/internet, kendali penuh guru. | Guru tidak punya bukti rekaman audio untuk dicek ulang; rekap 35 siswa ke matriks kelompok TaRL memakan waktu 2–4 jam `[ASUMSI]`. | Menyimpan klip audio singkat dan menandai kandidat kata terlewat/salah secara otomatis sebagai draf, mempersingkat proses rekap ke papan kelompok guru. |
| **Platform Kuis Digital (Quizizz / Google Form)** | Rekap skor pilihan ganda instan dan akrab bagi guru muda. | Mengukur tebakan pilihan ganda; gagal menangkap kelancaran membaca lisan dan proses hitung bersusun; butuh gawai tiap siswa. | Cukup **1 ponsel milik guru** untuk menguji murid bergiliran tanpa perlu seluruh murid membawa HP ke sekolah. |
| **Naluri AI *(eksisting di plans/)*** | Kuat untuk membimbing PR matematika/sains SMA secara sokratik dengan SymPy. | Ditujukan untuk siswa belajar mandiri di rumah pada soal tingkat lanjut, bukan alat diagnostik kelas massal guru SD/SMP untuk kelancaran baca awal. | Fokus murni pada **diagnostik awal guru SD–SMP** (baca nyaring & operasi dasar) dan papan pengelompokan aktivitas TaRL. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi pencocokan kata hasil transkripsi audio terhadap naskah baku dan membaca tulisan angka pada kertas latihan hitung, tetapi **tidak pernah memutuskan peringkat atau label permanen siswa**. Seluruh hasil tampil sebagai **Draf Observasi** dengan tombol putar ulang klip audio 5 detik pada kata yang ditandai meragukan.
- **Human-in-the-Loop Governance:** Guru wajib meninjau draf kelompok belajar (*leveling* sementara berbasis tugas, bukan label kecerdasan) dan bebas menggeser kartu nama siswa (*drag-and-drop*) sebelum mengunduh lembar aktivitas latihan terdiferensiasi.
- **Reject-by-Default pada Kondisi Bising / Citra Buram:** Jika rasio sinyal terhadap derau (*Signal-to-Noise Ratio* / SNR) audio kelas terlalu rendah akibat suara riuh ruang kelas, atau foto kertas buram/terpotong, sistem **menolak menghasilkan penilaian otomatis** dan meminta guru merekam ulang di sudut kelas yang lebih tenang atau menilai manual langsung pada layar.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. Guru merekam suara murid membaca naskah standar (45–60 detik, format `.webm`/`.wav`) atau memfoto lembar hitung 5 soal melalui PWA di ponsel guru.
  2. Di perangkat guru, sistem hanya mengikat data ke **ID Anonim Lokal** (misal `MURID-04`); nama lengkap murid disimpan terpisah di penyimpanan lokal peramban (*IndexedDB*) dan **tidak dikirim bersama audio/foto ke API cloud**.
  3. Audio dan foto dikirim melalui koneksi HTTPS/TLS ke server backend (yang meneruskannya ke API pihak ketiga lintas negara: `gpt-transcribe` OpenAI untuk transkripsi suara dan `gemini-2.5-flash` untuk OCR tulisan angka kertas). **Pengakuan jujur:** Data suara biologis anak dan citra tulisan tangan keluar dari perangkat menuju server pemrosesan AI cloud lintas negara sebelum analisis teks dihasilkan.
  4. Backend menjalankan verifikasi deterministik, mengembalikan draf JSON terstruktur ke PWA guru, lalu menghapus file audio/foto mentah dari server setelah sesi selesai (kecuali jika guru memilih menyimpannya di arsip sekolah—bukan tanpa penyimpanan sama sekali jika pencadangan sekolah diaktifkan).
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* `gpt-transcribe` mentranskripsi bacaan nyaring; `gemini-2.5-flash` mengekstrak angka dan langkah hitung dari foto kertas; `gpt-4o-mini` menyusun draf saran aktivitas latihan kelas yang ramah guru.
  - *Deterministik:* Algoritma Python menghitung *Word Error Rate* (WER) per kata, selisih penyelarasan kata (*Levenshtein/SequenceMatcher*) terhadap naskah target, dan memverifikasi kebenaran aritmatika hasil OCR menggunakan evaluator ekspresi matematika Python eksak (bukan oleh LLM).
- **Kepatuhan UU PDP No. 27/2022:** Data suara siswa tergolong data pribadi anak (**Pasal 25 UU PDP**) dan pengiriman audio/foto ke API cloud luar negeri tunduk pada ketentuan transfer data lintas negara (**Pasal 56 UU PDP**), sehingga memerlukan mekanisme persetujuan (*consent*) eksplisit orang tua/wali melalui pihak sekolah sebelum fitur analisis cloud diaktifkan. Tersedia mode **Offline Manual Scoring** bila orang tua tidak menyetujui pemrosesan ke cloud.
- **Profil Latensi Jalur Kritis & Batas Teknis (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi 1 asesmen suara/foto:* unggah audio/foto 0,5–1,5 dtk + STT (`gpt-transcribe`) / VLM (`gemini-2.5-flash`) 1,5–3,5 dtk + aturan deterministik Python <0,1 dtk + jaringan bolak-balik 0,5–1,0 dtk -> target **p50 ~3,0 dtk, p95 ~6,0 dtk** (tanpa TTS).
  - *Akurasi STT pada suara anak & dialek daerah:* Model `gpt-transcribe` belum teruji secara empiris pada pelafalan anak usia 6–9 tahun dengan logat daerah kental dan kebisingan latar ruang kelas Indonesia `[BELUM DIUJI]`.
  - *OCR tulisan tangan angka anak:* Angka tulisan pensil tipis atau coretan berulang mudah salah terbaca sebagai angka lain `[BELUM DIUJI]`. Mitigasi: guru wajib mengonfirmasi angka hasil bacaan sebelum skor dihitung.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-transcribe` ($0,0045/menit; menggantikan `whisper-1` $0,006/menit yang *deprecated* per 26 Agt 2026 dan *sunset* 26 Feb 2027), `gemini-2.5-flash` ($0,30/1M input teks/gambar, $2,50/1M output), `gpt-4o-mini` ($0,15/1M input, $0,60/1M output).

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Antarmuka PWA Guru, Perekam Suara & Papan Kelompok TaRL** | **Live** | React/Next.js + Tailwind + IndexedDB lokal untuk pemetaan nama murid dan *drag-and-drop* kelompok belajar. |
| **Pipeline Transkripsi & Perbandingan Naskah Deterministik** | **Live** | Unggah rekaman suara baca paragraf pendek -> backend FastAPI -> `gpt-transcribe` -> diff kata per kata berwarna merah/kuning/hijau di UI. |
| **OCR Lembar Hitung 5 Soal & Koreksi Aritmatika Python** | **Live** | Foto kertas soal hitung sederhana -> `gemini-2.5-flash` JSON schema -> validasi aritmatika eksak Python -> tampilkan tombol koreksi guru. |
| **Sinkronisasi ke Dapodik / Rapor Pendidikan & Penyimpanan Cloud Sekolah** | **Simulasi** | Ekspor CSV/PDF ringkasan kelas lokal disimulasikan siap unggah tanpa integrasi langsung ke sistem resmi Kemendikbudristek. |
| **Penanganan Kongesti Wi-Fi Aula ITB** | **Cache / Offline Fallback** | 3 paket sampel audio baca murid & foto lembar hitung sudah di-*preload* beserta respons JSON ter-cache lokal sehingga alur diagnostik & koreksi guru tetap dapat didemokan tanpa internet. |

**Daya Pikat Demo Panggung:** Juri melihat langsung dalam 60 detik bagaimana satu klip suara pembacaan tersendat dan satu foto kertas coretan pensil berubah menjadi peta diagnostik kelas yang adil, lengkap dengan momen guru menggeser manual satu murid setelah memutar ulang bukti audio 5 detik.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Model B2B/B2G ringan berlangganan per sekolah (**Paket Sekolah Rp 150.000/bulan**, mencakup 1 siklus asesmen per kuartal untuk 100 murid) dengan sumber anggaran dari alokasi pemanfaatan alat bantu ajar/BOS Kinerja atau langganan KKG/MGMP daerah `[HIPOTESIS]`, plus tingkat gratis terbatas (*freemium*) untuk 10 murid/bulan.
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`):**
  - *Biaya AI per 1 asesmen murid:*
    - Audio 1 menit (`gpt-transcribe`): `$0,004500` = **Rp 82,76**
    - Vision OCR lembar hitung (`gemini-2.5-flash`, 2.000 input token @ `$0,30/1M` + 400 output token @ `$2,50/1M`): `$0,000600 + $0,001000 = $0,001600` = **Rp 29,43**
    - Saran pengelompokan & latihan (`gpt-4o-mini`, 1.500 input @ `$0,15/1M` + 400 output @ `$0,60/1M`): `$0,000225 + $0,000240 = $0,000465` = **Rp 8,55**
    - **Total Biaya Inferensi AI per murid:** `$0,006565` = **Rp 120,74**
  - *Biaya AI per bulan untuk 1 sekolah (100 murid, 1 siklus per 3 bulan):* `(100 × $0,006565 × Rp 18.392) / 3 = Rp 12.074,35 / 3` = **Rp 4.024,78/bulan** `[ASUMSI frekuensi 1 siklus per kuartal]`.
  - *Biaya Non-AI per sekolah per bulan `[ASUMSI]`:* Hosting backend, penyimpanan sementara, & dukungan operasional prorata **Rp 45.000/bulan** + biaya gerbang pembayaran (*payment gateway*) **Rp 5.000/bulan** = **Rp 50.000/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 150.000 - Rp 4.024,78) / Rp 150.000` = **97,32%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 150.000 - Rp 4.024,78 - Rp 50.000) / Rp 150.000` = **63,98%** *(belum termasuk biaya akuisisi sekolah/CAC, risiko churn tahun ajaran, pelatihan guru, dan audit kepatuhan UU PDP sebagai biaya operasional tetap).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 4 (Pendidikan Berkualitas, Target 4.1 & 4.6)** melalui deteksi dini kesenjangan literasi dan numerasi dasar agar siswa tidak tertinggal secara senyap saat naik kelas `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat friksi administratif guru SD/SMP kelas padat di Indonesia yang jarang dilayani produk AI pelajar SMA. *Yang harus dibuktikan ke juri:* Validasi alur diagnostik terhadap format asesmen awal Kurikulum Merdeka bersama guru SD/SMP nyata pasca-kompetisi.
- **Inovasi & Kualitas Solusi (20%):** Pendekatan *single-device classroom tool* dengan *Human-in-the-Loop* dan penolakan otomatis pada audio kelas bising. *Yang harus dibuktikan:* Mengapa mekanisme review 5 detik tidak justru menambah beban baru bagi guru.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas antara STT/VLM probabilistik dan pencocokan kata/koreksi hitung deterministik Python. *Yang harus dibuktikan:* Ketahanan transkripsi pada variasi intonasi pembacaan anak dan pencahayaan foto ruang kelas.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Unit economics transparan dengan memisahkan margin AI vs biaya hosting/ops sekolah. *Yang harus dibuktikan:* Mekanisme adopsi pengadaan sekolah negeri/swasta serta kesesuaian regulasi belanja dana sekolah.
- **Potensi Dampak Transformasional (15%):** Dapat direplikasi dari satu sekolah ke seluruh gugus KKG kabupaten dengan perangkat Android standar. *Yang harus dibuktikan:* Dampak terukur terhadap percepatan pengelompokan belajar di awal semester.
- **Kualitas Penyampaian & UX (10%):** Antarmuka papan kelompok TaRL bersih, minim klik, serta cadangan demo offline yang tangguh.
