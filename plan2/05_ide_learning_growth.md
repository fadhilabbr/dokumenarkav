# ANALISIS SUBTEMA LEARNING & GROWTH DAN 5 IDE SOLUSI BARU HACKVIDIA 11.0 ITB

**Identifikasi Dokumen:** `plan2/05_ide_learning_growth.md`  
**Subtema Resmi:** AI for Learning & Growth  
**Tema Sentral Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Standar Kepatuhan:** `AGENT.md` (Label Epistemik Wajib, Data Flow Trace Jujur, Anti-Skor Buatan, Anti-Klaim Absolut)  
**Tanggal Verifikasi Model, Kurs & Data:** `2026-12-01`

> **Catatan Standar Epistemik (`AGENT.md` Seksi 2):**  
> Seluruh angka, klaim teknis, dan profil pengguna dalam dokumen ini diberi label eksplisit:  
> `[TERVERIFIKASI]` (ada sumber resmi & tahun), `[ASUMSI]` (perkiraan operasional berdasar alasan eksplisit), `[TARGET]` (sasaran capaian, bukan hasil aktual), `[HIPOTESIS]` (dugaan yang masih harus diuji di lapangan), `[BELUM DIUJI]` (fitur/klaim teknis tanpa evaluasi empiris), dan `[SIMULASI]` (tiruan untuk keperluan demonstrasi hackathon).

---

## BAGIAN A: ANALISIS SUBTEMA *LEARNING & GROWTH* DALAM KONTEKS HCAI HACKVIDIA 11.0

### A.1 Makna *Human-Centered AI* (HCAI) pada Subtema *Learning & Growth*
Dalam kerangka *Human-Centered Artificial Intelligence* (Shneiderman & Norman), tantangan rekayasa di bidang pendidikan dan pengembangan kapasitas manusia bukan terletak pada seberapa cerdas model AI mampu menjawab soal atau merangkum buku secara otonom, melainkan pada bagaimana sistem menempatkan **otonomi belajar (*learner agency*) dan otoritas pedagogis manusia (*educator control*)** di pusat arsitektur (**High Automation + High Human Control**).

Di era AI generatif, risiko terbesar dalam pembelajaran bukanlah kekurangan informasi, melainkan **pengalihdayaan kognitif (*cognitive offloading*)** dan **otomasi penilaian sepihak**:
1. **Siswa/Mahasiswa** terdorong menyalin keluaran LLM secara mentah tanpa melatih pemodelan mental, sehingga kemampuan bernalar mandiri melemah saat menghadapi situasi nyata tanpa gawai.
2. **Guru/Pendidik** dihadapkan pada ancaman sistem penilaian otomatis kotak hitam (*black-box grading*) yang berpotensi memberi label permanen pada anak tanpa memahami konteks kelas, dialek lokal, atau kondisi sosial-emosional murid.
3. **Pekerja Dewasa & Orang Tua** sering disodori platform *edtech* bergaya korporat yang penuh istilah akademis, berdurasi panjang, dan mengasumsikan kepemilikan laptop serta internet stabil.

Oleh karena itu, sistem *Learning & Growth* yang selaras dengan Hackvidia 11.0 ITB wajib berfungsi sebagai **perancah kognitif sementara (*pedagogical scaffolding*)** dan **asisten pengurang beban administratif manusia**—bukan pengganti guru, bukan mesin pembuat tugas instan, dan bukan penentu label klinis atau nasib akademik secara sepihak.

### A.2 Data Fondasi & Realitas Pendidikan/Ketenagakerjaan Indonesia
Beberapa fakta makro yang melandasi urgensi eksplorasi celah baru di Indonesia:
- **Krisis Kompetensi Dasar Literasi & Numerasi:** Berdasarkan laporan resmi OECD *PISA 2022 Results* (dirilis Desember 2023), skor rata-rata Indonesia tercatat **366 untuk Matematika** (sekitar **18%** siswa mencapai Level 2 atau lebih, sehingga >80% berada di bawah ambang kemahiran minimum), **359 untuk Membaca** (sekitar **25%–27%** mencapai Level 2 atau lebih), dan **383 untuk Sains** (sekitar **34%** mencapai Level 2 atau lebih) `[TERVERIFIKASI: OECD PISA 2022, dirilis 2023]`.
- **Dominasi Sektor Informal & Pendidikan Dasar-Menengah pada Tenaga Kerja:** Berdasarkan Survei Angkatan Kerja Nasional (Sakernas) BPS per Agustus 2024, dari sekitar **144,64 juta** penduduk bekerja di Indonesia, **57,95% (~83,83 juta jiwa)** bekerja di sektor informal `[TERVERIFIKASI: BPS Sakernas, Agustus 2024]`. Secara komposisi pendidikan terakhir, sekitar **52%** penduduk bekerja berpendidikan **SMP ke bawah**, sekitar **37%** berpendidikan **SMA/SMK sederajat**, dan sekitar **11%** berpendidikan perguruan tinggi `[TERVERIFIKASI: Kemnaker/BPS Sakernas, Agustus 2024]`.
- **Keragaman & Kerentanan Bahasa Ibu Daerah:** Data Badan Pengembangan dan Pembinaan Bahasa (Badan Bahasa) Kemendikbudristek memetakan **718 bahasa daerah** (tidak termasuk dialek dan subdialek) dari 2.560 daerah pengamatan di seluruh Indonesia (puncak pemetaan 2019 hingga pemutakhiran 2024), dengan sejumlah bahasa berstatus terancam punah hingga kritis serta belasan bahasa daerah telah dinyatakan punah `[TERVERIFIKASI: Badan Bahasa Kemendikbudristek, Pemetaan 2019 & Pemutakhiran 2024]`.

### A.3 Inventarisasi Ide Eksisting & Peta Celah (*Whitespace Gap Analysis*)
Pada portofolio `plans/` sebelumnya, subtema *Learning & Growth* baru diwakili oleh dua solusi, sementara sepuluh solusi lainnya berada di empat subtema berbeda:

| Kelompok Eksisting | Nama Solusi Eksisting | Ruang Lingkup yang Sudah Tertutup | Celah Nyata yang Masih Kosong di *Learning & Growth* |
|---|---|---|---|
| *Learning & Growth* Eksisting | **Naluri AI** | Mentor sokratik anti-contek PR Matematika & Fisika siswa SMA (foto soal + coretan pensil + SymPy + heatmap guru SMA). | Belum menyentuh **beban asesmen diagnostik awal kelas SD/SMP** (baca nyaring & hitung dasar) dan belum menyentuh **pembelajaran berbasis bukti literatur ilmiah di perguruan tinggi**. |
| *Learning & Growth* Eksisting | **TerampilVokasi AI** | Verifikasi video praktik rubrik SKKNI siswa **SMK formal**, pengesahan guru produktif, dan pencocokan kerja bengkel lokal. | Belum menyentuh **pekerja dewasa sektor informal non-SMK** (yang mayoritas berpendidikan SMP ke bawah dan belajar lewat praktik lisan di sela jam kerja). |
| Subtema Lain Eksisting | *SakuSobat, MedisAsih, SobatTenang, PanduGula, TuliSapa, NetraFin, SuaraWarga, KaderAsih, WargaSiaga, PasarLokal* | Keuangan warung, obat lansia, CBT remaja, diet diabetes, kios Tuli, QRIS tunanetra, navigasi birokrasi warga, Posyandu balita, banjir RT, rantai pasok pasar segar. | Belum ada jembatan **literasi fungsional dwibahasa (bahasa daerah ke Indonesia)** bagi anak PAUD/SD awal, dan belum ada **pendampingan orang tua di rumah** untuk anak SD awal dengan kesulitan membaca permulaan. |

### A.4 Lima Celah Strategis yang Diisi oleh Dokumen Ini
Untuk menghindari duplikasi total dengan 12 ide eksisting dan memaksimalkan dampak akar rumput Indonesia, Bagian B merumuskan **5 ide baru** pada segmen siklus belajar yang berbeda-beda:
1. **AsesmenKilat AI** — Segmen **Guru SD–SMP daerah**: meringankan beban diagnostik awal membaca nyaring dan hitung dasar kelas padat tanpa menggantikan penilaian guru.
2. **TuturIbu AI** — Segmen **Anak PAUD/SD awal & Guru/Orang Tua daerah**: jembatan literasi fungsional dwibahasa (bahasa daerah ke Bahasa Indonesia) berbasis glosarium terkurasi penutur asli.
3. **BekalKerja AI** — Segmen **Pekerja dewasa sektor informal/non-SMK**: *micro-learning* berbasis simulasi suara 5 menit dan kartu saku K3/keterampilan kerja praktis.
4. **NalarRiset AI** — Segmen **Mahasiswa D3/D4/S1**: pembimbing sintesis jurnal ilmiah berbasis verifikasi kutipan *exact-match* (*anti-ghostwriting* dan pencegah sitasi fiktif).
5. **BimbingRumah AI** — Segmen **Orang tua & anak SD awal dengan kesulitan membaca permulaan**: panduan latihan fonetik ramah anak di rumah, naskah kesabaran orang tua, dan log observasi non-diagnosis untuk rujukan ke guru/psikolog.

### A.5 Acuan Verifikasi Model, Harga API, dan Kurs (Per `2026-12-01`)
Seluruh perhitungan *Unit Economics* pada Bagian B mengacu pada data harga penyedia resmi dan kurs acuan yang dicek pada tanggal `2026-12-01`:
- **Kurs Acuan Bank Indonesia (awal Desember 2026):** Kurs Tengah **Rp 18.392 / USD** (Kurs Jual Rp 18.483,96; Kurs Beli Rp 18.300,04) `[TERVERIFIKASI: Kurs Transaksi BI / DDTC, Desember 2026]`.
- **Google Gemini 2.5 Flash (`gemini-2.5-flash`):** Input teks/gambar/video **$0,30 / 1 juta token**; Input audio **$1,00 / 1 juta token**; Output (termasuk *thinking tokens*) **$2,50 / 1 juta token**; *Context Caching Read* **$0,03 / 1 juta token** `[TERVERIFIKASI: Dokumentasi Harga Gemini API, 2026]`. *(Catatan: `gemini-2.0-flash` telah dihentikan/retired oleh Google per 1 Juni 2026, sehingga seluruh rancangan beralih ke `gemini-2.5-flash`).*
- **OpenAI `gpt-4o-mini`:** Input **$0,15 / 1 juta token**; Output **$0,60 / 1 juta token**; *Cached Input* **$0,075 / 1 juta token** `[TERVERIFIKASI: Dokumentasi Harga OpenAI API, 2026]`.
- **OpenAI `gpt-transcribe` (Pengganti Aktif `whisper-1`):** **$0,0045 / menit audio** ($0,27 / jam) untuk berkas rekaman standar `[TERVERIFIKASI: Dokumentasi Harga OpenAI API, 2026]`. *(Catatan migrasi: Model lama `whisper-1` [$0,006/menit] telah berstatus **deprecated** sejak 26 Agustus 2026 dan dijadwalkan **sunset/dimatikan pada 26 Februari 2027**; seluruh rancangan baru memakai `gpt-transcribe`, dengan catatan transisi bahwa fitur *word-level timestamps* lanjutan masih dipantau paritasnya atau dapat memakai bobot terbuka Whisper *self-hosted* bila diperlukan).*
- **Layanan *Text-to-Speech* (TTS):** Pustaka `edge-tts` hanya digunakan sebagai utilitas prototipe demonstrasi non-komersial; untuk tahap komersial berbayar wajib bermigrasi ke layanan TTS berlisensi resmi (misal Azure AI Speech / Google Cloud TTS `[PERLU DIVERIFIKASI: tarif kontrak produksi per 1 juta karakter]`) atau memanfaatkan *Web Speech API* peramban klien (`$0`, bergantung dukungan bahasa pada peramban perangkat).

---

## BAGIAN B: 5 IDE SOLUSI BARU SUBTEMA *LEARNING & GROWTH*

---

### IDE 1: ASESMENKILAT AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**AsesmenKilat AI** — *Asisten Diagnostik Awal Literasi & Numerasi Berbasis Suara dan Foto untuk Guru SD–SMP Daerah Tanpa Menggantikan Keputusan Pedagogis.*  
AsesmenKilat AI membantu guru SD dan SMP—khususnya di sekolah negeri berkelas padat atau wilayah non-metropolitan—melakukan asesmen diagnostik awal Kurikulum Merdeka (gaya *Teaching at the Right Level* / TaRL) dalam hitungan menit. Guru merekam siswa membaca nyaring teks pendek selama 45–60 detik atau memfoto lembar latihan hitung dasar (penjumlahan, pengurangan, perkalian, pembagian), lalu sistem menghasilkan draf penandaan suku kata yang terbaca ragu/terlewat serta jenis kesalahan prosedur hitung untuk direview dan disesuaikan secara manual oleh guru guna menyusun kelompok belajar terdiferensiasi.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Kurikulum Merdeka mendorong pembelajaran terdiferensiasi sesuai tingkat kesiapan murid (*Teaching at the Right Level* / TaRL), di mana guru perlu memetakan kemampuan awal membaca dan berhitung siswa sebelum masuk ke materi kelas. Namun, pada kenyataannya, rendahnya kemahiran dasar literasi dan numerasi masih menjadi persoalan luas—tercermin secara makro dari capaian PISA 2022 Indonesia di mana mayoritas peserta didik usia 15 tahun belum mencapai Level 2 minimum pada membaca (hanya ~25%–27% mencapai Level 2+) dan matematika (hanya ~18% mencapai Level 2+) `[TERVERIFIKASI: OECD PISA 2022, 2023]`. Di kelas SD/SMP negeri yang berisi 30–36 siswa per rombongan belajar `[ASUMSI: kapasitas rombel sekolah negeri Indonesia]`, guru tidak sempat menguji baca nyaring dan memeriksa detail langkah hitung setiap murid secara individu.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa guru SD/SMP jarang menjalankan asesmen diagnostik awal literasi-numerasi secara rutin per murid?* Karena menguji 35 murid satu per satu (baca nyaring + cek cara hitung) dan merekap hasilnya ke kelompok belajar membutuhkan waktu berjam-jam di luar jam mengajar `[HIPOTESIS]`.
2. *Mengapa beban perekapan tersebut memakan waktu sangat lama?* Karena guru harus menyimak langsung, mencatat kata yang terlewat di kertas, lalu mengelompokkan murid secara manual ke dalam kategori kesiapan belajar sambil tetap mengejar target administrasi mengajar `[HIPOTESIS]`.
3. *Mengapa solusi ujian pilihan ganda daring (seperti Google Form atau aplikasi kuis) tidak menyelesaikan masalah ini?* Karena pilihan ganda tidak dapat mendiagnosis kelancaran membaca nyaring (*oral reading fluency*), artikulasi suku kata, atau letak kesalahan prosedural (misal lupa meminjam pada pengurangan bersusun) pada anak SD `[HIPOTESIS]`.
4. *Mengapa guru di daerah tidak memakai platform asesmen berbayar dari luar negeri?* Karena platform luar berbahasa Inggris, mahal, menuntut komputer per siswa, dan tidak sesuai dengan struktur tugas Kurikulum Merdeka maupun keterbatasan sinyal sekolah `[HIPOTESIS]`.
5. **Akar Masalah Utama:** Ketiadaan alat bantu diagnostik kelas ringan berbasis perangkat tunggal milik guru (*one-device-per-classroom*) yang mampu melakukan transkripsi awal bacaan pendek serta pemeriksaan lembar hitung dasar secara cepat, sambil tetap menyerahkan otoritas penuh pengelompokan murid kepada guru.

#### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1 — Pengguna Utama]: Ibu Rina Wulandari, S.Pd. (34 tahun), Guru Wali Kelas IV SD Negeri di Kabupaten Garut.** Mengajar 34 siswa dengan ponsel Android kelas menengah dan laptop sekolah lama; kewalahan membedakan siswa yang sudah lancar membaca pemahaman dari siswa yang masih mengeja suku kata pada awal semester `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2 — Pengguna Sekunder]: Bapak Hendra Saputra, S.Pd. (41 tahun), Guru Matematika Kelas VII SMP di Lampung.** Menghadapi siswa kelas VII yang sebagian belum menguasai operasi dasar pembagian dan pecahan, tetapi sulit membagi waktu remidi di tengah jadwal mengajar 24 jam pelajaran per minggu `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah AsesmenKilat AI |
|---|---|---|---|
| **Lembar Cek Kertas EGRA/EGMA Manual + Stopwatch** | Biaya nyaris nol, tidak butuh listrik/internet, kendali penuh guru. | Guru tidak punya bukti rekaman audio untuk dicek ulang; rekap 35 siswa ke matriks kelompok TaRL memakan waktu 2–4 jam `[ASUMSI]`. | Menyimpan klip audio singkat dan menandai kandidat kata terlewat/salah secara otomatis sebagai draf, mempersingkat proses rekap ke papan kelompok guru. |
| **Platform Kuis Digital (Quizizz / Google Form)** | Rekap skor pilihan ganda instan dan akrab bagi guru muda. | Mengukur tebakan pilihan ganda; gagal menangkap kelancaran membaca lisan dan proses hitung bersusun; butuh gawai tiap siswa. | Cukup **1 ponsel milik guru** untuk menguji murid bergiliran tanpa perlu seluruh murid membawa HP ke sekolah. |
| **Naluri AI *(eksisting di plans/)*** | Kuat untuk membimbing PR matematika/sains SMA secara sokratik dengan SymPy. | Ditujukan untuk siswa belajar mandiri di rumah pada soal tingkat lanjut, bukan alat diagnostik kelas massal guru SD/SMP untuk kelancaran baca awal. | Fokus murni pada **diagnostik awal guru SD–SMP** (baca nyaring & operasi dasar) dan papan pengelompokan aktivitas TaRL. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi pencocokan kata hasil transkripsi audio terhadap naskah baku dan membaca tulisan angka pada kertas latihan hitung, tetapi **tidak pernah memutuskan peringkat atau label permanen siswa**. Seluruh hasil tampil sebagai **Draf Observasi** dengan tombol putar ulang klip audio 5 detik pada kata yang ditandai meragukan.
- **Human-in-the-Loop Governance:** Guru wajib meninjau draf kelompok belajar (*leveling* sementara berbasis tugas, bukan label kecerdasan) dan bebas menggeser kartu nama siswa (*drag-and-drop*) sebelum mengunduh lembar aktivitas latihan terdiferensiasi.
- **Reject-by-Default pada Kondisi Bising / Citra Buram:** Jika rasio sinyal terhadap derau (*Signal-to-Noise Ratio* / SNR) audio kelas terlalu rendah akibat suara riuh ruang kelas, atau foto kertas buram/terpotong, sistem **menolak menghasilkan penilaian otomatis** dan meminta guru merekam ulang di sudut kelas yang lebih tenang atau menilai manual langsung pada layar.

#### 5) Arsitektur AI & Aliran Data Ringkas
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

#### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Antarmuka PWA Guru, Perekam Suara & Papan Kelompok TaRL** | **Live** | React/Next.js + Tailwind + IndexedDB lokal untuk pemetaan nama murid dan *drag-and-drop* kelompok belajar. |
| **Pipeline Transkripsi & Perbandingan Naskah Deterministik** | **Live** | Unggah rekaman suara baca paragraf pendek -> backend FastAPI -> `gpt-transcribe` -> diff kata per kata berwarna merah/kuning/hijau di UI. |
| **OCR Lembar Hitung 5 Soal & Koreksi Aritmatika Python** | **Live** | Foto kertas soal hitung sederhana -> `gemini-2.5-flash` JSON schema -> validasi aritmatika eksak Python -> tampilkan tombol koreksi guru. |
| **Sinkronisasi ke Dapodik / Rapor Pendidikan & Penyimpanan Cloud Sekolah** | **Simulasi** | Ekspor CSV/PDF ringkasan kelas lokal disimulasikan siap unggah tanpa integrasi langsung ke sistem resmi Kemendikbudristek. |
| **Penanganan Kongesti Wi-Fi Aula ITB** | **Cache / Offline Fallback** | 3 paket sampel audio baca murid & foto lembar hitung sudah di-*preload* beserta respons JSON ter-cache lokal sehingga alur diagnostik & koreksi guru tetap dapat didemokan tanpa internet. |

**Daya Pikat Demo Panggung:** Juri melihat langsung dalam 60 detik bagaimana satu klip suara pembacaan tersendat dan satu foto kertas coretan pensil berubah menjadi peta diagnostik kelas yang adil, lengkap dengan momen guru menggeser manual satu murid setelah memutar ulang bukti audio 5 detik.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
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

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat friksi administratif guru SD/SMP kelas padat di Indonesia yang jarang dilayani produk AI pelajar SMA. *Yang harus dibuktikan ke juri:* Validasi alur diagnostik terhadap format asesmen awal Kurikulum Merdeka bersama guru SD/SMP nyata pasca-kompetisi.
- **Inovasi & Kualitas Solusi (20%):** Pendekatan *single-device classroom tool* dengan *Human-in-the-Loop* dan penolakan otomatis pada audio kelas bising. *Yang harus dibuktikan:* Mengapa mekanisme review 5 detik tidak justru menambah beban baru bagi guru.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas antara STT/VLM probabilistik dan pencocokan kata/koreksi hitung deterministik Python. *Yang harus dibuktikan:* Ketahanan transkripsi pada variasi intonasi pembacaan anak dan pencahayaan foto ruang kelas.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Unit economics transparan dengan memisahkan margin AI vs biaya hosting/ops sekolah. *Yang harus dibuktikan:* Mekanisme adopsi pengadaan sekolah negeri/swasta serta kesesuaian regulasi belanja dana sekolah.
- **Potensi Dampak Transformasional (15%):** Dapat direplikasi dari satu sekolah ke seluruh gugus KKG kabupaten dengan perangkat Android standar. *Yang harus dibuktikan:* Dampak terukur terhadap percepatan pengelompokan belajar di awal semester.
- **Kualitas Penyampaian & UX (10%):** Antarmuka papan kelompok TaRL bersih, minim klik, serta cadangan demo offline yang tangguh.

---

### IDE 2: TUTURIBU AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**TuturIbu AI** — *Jembatan Literasi Fungsional Dwibahasa (Bahasa Daerah ke Bahasa Indonesia) Berbasis Kamus Tervalidasi Penutur Asli untuk Anak PAUD dan SD Awal.*  
TuturIbu AI membantu guru PAUD/SD kelas 1–3 dan orang tua di daerah menjembatani kosakata bahasa ibu daerah anak ke Bahasa Indonesia baku melalui kartu cerita bergambar interaktif, pengucapan audio dua bahasa, dan permainan pencocokan konteks sehari-hari. Untuk mencegah halusinasi AI pada bahasa daerah yang miskin data latih (*low-resource languages*), sistem mengunci seluruh kosakata inti pada glosarium terkurasi oleh penutur asli/guru lokal (*grounded slot-filling*) serta menyediakan fitur bagi keluarga dan sesepuh komunitas untuk mengoreksi dan merekam pelafalan daerah yang autentik.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Indonesia memiliki kekayaan **718 bahasa daerah** (tidak termasuk dialek dan subdialek) yang telah dipetakan Badan Bahasa Kemendikbudristek, dengan sejumlah bahasa menghadapi penurunan vitalitas hingga berstatus terancam punah, kritis, dan belasan bahasa daerah dinyatakan telah punah `[TERVERIFIKASI: Badan Bahasa Kemendikbudristek, Pemetaan 2019 & Pemutakhiran 2024]`. Di banyak daerah non-metropolitan, anak usia 4–8 tahun berkomunikasi di rumah dengan bahasa ibu daerah (seperti Sunda, Jawa, Minang, Bugis, Sasak, atau bahasa lokal Indonesia Timur), tetapi begitu masuk PAUD/SD kelas 1 langsung dihadapkan pada buku teks dan instruksi kelas berbahasa Indonesia penuh `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa banyak anak SD kelas awal di daerah terkesan lambat memahami instruksi bacaan dan soal cerita sederhana?* Karena mereka harus menerjemahkan dua kali di kepala—dari konsep bahasa ibu di rumah ke kosakata Bahasa Indonesia baku di buku—sementara materi ajar tidak memfasilitasi jembatan makna tersebut `[HIPOTESIS]`.
2. *Mengapa guru PAUD/SD awal kesulitan membuat media ajar dwibahasa daerah–Indonesia yang menarik?* Karena buku cerita bergambar dwibahasa cetak tersedia dalam jumlah sangat terbatas, hanya mencakup beberapa bahasa besar, dan guru tidak punya waktu menggambar atau merekam materi audio per tema `[HIPOTESIS]`.
3. *Mengapa orang tua dan generasi muda jarang memakai LLM umum (ChatGPT/Gemini) untuk belajar bahasa daerah?* Karena model bahasa besar sering mengarang kata atau mencampur dialek pada bahasa daerah berdaya rendah (*low-resource language hallucination*), serta memisahkan pelestarian bahasa daerah dari pengajaran literasi anak di sekolah `[HIPOTESIS]`.
4. *Mengapa aplikasi belajar bahasa komersial (seperti Duolingo) tidak menyelesaikan celah ini?* Karena aplikasi komersial berfokus pada bahasa asing global untuk orang dewasa, bukan jembatan transisi membaca bagi anak usia PAUD/SD awal Indonesia `[ASUMSI: profil produk aplikasi bahasa populer]`.
5. **Akar Masalah Utama:** Ketiadaan platform media literasi awal dwibahasa yang menggabungkan *scaffolding* cerita bergambar Bahasa Indonesia sederhana dengan padanan kata bahasa ibu daerah yang **terjaga keasliannya oleh validasi penutur lokal**.

#### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Ibu Sari Hartini, S.Pd.AUD (29 tahun), Guru TK/PAUD di Kabupaten Lombok Tengah / Wilayah Berbahasa Daerah Aktif.** Mengajar 22 anak usia 5–6 tahun yang sehari-hari berbicara bahasa daerah dengan nenek/orang tua, sehingga sering bingung memahami kata benda/kerja baku di buku bacaan Kemendikbud `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Bapak Yudi (36 tahun) & Nenek Aminah (62 tahun), Orang Tua/Keluarga Anak Kelas 1 SD di Pedesaan Jawa Barat.** Ingin anak lancar membaca Bahasa Indonesia untuk sekolah, namun khawatir cucu/anak kehilangan kemampuan bertutur halus dalam bahasa ibu daerah `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah TuturIbu AI |
|---|---|---|---|
| **Kamus Cetak Bahasa Daerah & Buku Cerita Bergambar Cetak** | Akurat secara linguistik jika disusun balai bahasa; tahan lama tanpa listrik. | Statis, tidak interaktif bagi anak usia 5–7 tahun, tidak ada suara pelafalan dialek kampung, dan sulit diperbarui guru untuk tema kelas mingguan. | Mengubah kosakata kamus terverifikasi menjadi cerita visual kontekstual dengan rekaman suara asli guru/keluarga. |
| **Chatbot LLM Umum (Terjemahan Bebas AI)** | Cepat menghasilkan cerita pendek dan terjemahan instan. | **Rentan mengarang kosakata/tata bahasa daerah** dan tidak memahami perbedaan ragam bahasa halus/kasar (*undak-usuk* / dialek lokal). | **Menolak terjemahan bebas LLM** untuk bahasa daerah; hanya menyusun cerita dari bank kata terverifikasi dan membuka pintu rekaman koreksi manusia. |
| **TuliSapa AI / SuaraWarga AI *(eksisting di plans/)*** | Menjembatani komunikasi Tuli di loket publik atau warga dewasa mengurus formulir birokrasi. | Tidak ditujukan untuk pedagogi literasi awal anak PAUD/SD maupun pelestarian leksikon bahasa ibu daerah. | Fokus khusus pada **pedagogi literasi awal anak usia 5–8 tahun** dan pengarsipan suara penutur asli komunitas. |

#### 4) Konsep Solusi & Prinsip HCAI
- **Anti-Hallucination Grounded Slot-Filling:** LLM **dilarang menerjemahkan secara bebas ke bahasa daerah**. Sebaliknya, sistem memakai kamus terkurasi lokal (*SQLite + FTS5*) yang telah divalidasi oleh guru bahasa daerah atau sesepuh komunitas. LLM hanya bertugas merangkai kalimat cerita Bahasa Indonesia sederhana (level PAUD/SD kelas 1) yang menyisipkan slot kosakata tervalidasi tersebut.
- **Reject-by-Default pada Kosakata Belum Terverifikasi:** Apabila guru mengetik kata atau memilih bahasa daerah yang belum terdapat pada glosarium terverifikasi, sistem **menolak menebak terjemahannya** dan menampilkan mode **"Rekam Suara Penutur Asli"** agar orang tua/guru/tetua desa dapat menyumbangkan padanan kata beserta audio pelafalan aslinya ke bank bahasa sekolah.
- **High Human Control (Community-Owned Lexicon):** Guru dan orang tua dapat menyunting, menandai varian dialek dusun/kabupaten, dan memutar suara rekaman keluarga sendiri sebagai suara pendamping cerita anak (membangun kedekatan emosional belajar di rumah).

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. Guru/orang tua memilih tema cerita (misal "Pergi ke Pasar" atau "Merawat Tanaman") dan bahasa daerah target pada antarmuka PWA.
  2. Backend mengambil pasangan kata yang **sudah berstatus `VERIFIED`** dari basis data glosarium lokal (SQLite/PostgreSQL).
  3. Hanya daftar kata terkurasi + struktur tema yang dikirim melalui TLS ke `gpt-4o-mini` untuk menyusun naskah cerita pendek 5 kartu dalam Bahasa Indonesia ramah anak, sambil menyematkan tag kosakata daerah dari glosarium (tanpa meminta model menerjemahkan sendiri).
  4. Apabila kontributor lokal mengunggah rekaman suara pelafalan kata baru, audio dikirim ke server dan opsional melalui `gpt-transcribe` hanya untuk pengecekan kejernihan/pemotongan hening sebelum disimpan sebagai arsip audio lokal; **validasi kebenaran arti dan lafal tetap dilakukan oleh kurator guru/komunitas**, bukan oleh STT. **Pengakuan jujur:** Teks tema dan audio cek kejernihan dikirim ke penyedia API cloud luar negeri sebelum hasil diterima kembali oleh pengguna.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Pencarian kamus glosarium berstatus terverifikasi, penyisipan tag pasangan kata baku–daerah (*slot replacement*), validasi panjang kalimat maksimal untuk anak (maks 8 kata per kartu), dan pemblokiran kata belum terverifikasi (*Reject-by-Default*).
  - *Probabilistik:* `gpt-4o-mini` menyusun alur cerita naratif Bahasa Indonesia sederhana yang koheren dari daftar kata terkurasi; pembuatan ilustrasi kartu di produksi dapat memakai aset ilustrasi berlisensi/SVG terkurasi (pada hackathon memakai set SVG lokal agar cepat, aman anak, dan konsisten).
- **Kepatuhan UU PDP No. 27/2022:** Anak hanya berinteraksi sebagai pembaca/pendengar kartu cerita tanpa akun pribadi beridentitas lengkap (**Pasal 25 UU PDP**); rekaman suara kontributor dewasa (guru/orang tua) disertai persetujuan lisensi kontribusi budaya (*consent* eksplisit). Pengiriman payload teks tema/audio ke OpenAI API tunduk pada ketentuan transfer data pribadi lintas negara (**Pasal 56 UU PDP**) dengan informasi persetujuan pada kontributor sebelum unggah suara.
- **Profil Latensi Jalur Kritis & Batas Teknis (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi pembuatan 1 modul cerita baru:* kueri kamus SQLite lokal <0,05 dtk + generasi cerita `gpt-4o-mini` 1,0–2,0 dtk + validator deterministik pasca-LLM <0,05 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~2,0 dtk, p95 ~3,5 dtk** (pemutaran kartu cerita selanjutnya berjalan lokal/offline).
  - *Keterbatasan Cakupan 718 Bahasa:* Kemampuan model AI komersial umum pada ratusan dialek daerah Indonesia belum teruji dan diasumsikan lemah pada bahasa berdaya rendah `[BELUM DIUJI]`. Keterbatasan sistem adalah ketergantungannya pada kontribusi awal glosarium per daerah; tanpa kurator awal, sistem akan sering memicu mode *Reject-by-Default*.
  - *Keamanan Konten Anak:* Penapis kata terlarang deterministik dan batasan panjang kalimat diterapkan setelah keluaran LLM sebelum kartu tampil ke layar anak.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-4o-mini` ($0,15/1M input, $0,60/1M output), `gpt-transcribe` ($0,0045/menit; menggantikan `whisper-1` $0,006/menit yang *deprecated* per 26 Agt 2026 dan *sunset* 26 Feb 2027). TTS Bahasa Indonesia untuk demo memakai *Web Speech API* / `edge-tts` (khusus prototipe non-komersial; produksi wajib bermigrasi ke TTS berlisensi resmi), sedangkan audio bahasa daerah wajib memakai rekaman penutur manusia (bukan TTS sintetis standar agar pelafalan autentik).

#### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Bank Kosakata Terkurasi (Sunda & Jawa Dasar ~120 entri tervalidasi tim)** | **Live** | SQLite lokal berisi pasangan kata Bahasa Indonesia–Sunda–Jawa (ragam ramah anak) beserta status verifikasi dan tag dialek. |
| **Generator Kartu Cerita Dwibahasa Berpagar Kamus (*Slot-Filling*)** | **Live** | Input tema kelas + pilihan bahasa -> `gpt-4o-mini` merangkai 5 kartu cerita -> validator Python memastikan kata daerah hanya berasal dari kamus terverifikasi. |
| **Alur *Reject-by-Default* + Rekam Suara Penutur Asli di Layar** | **Live** | Saat kata belum ada di kamus, sistem menolak menebak dan langsung membuka perekam audio browser untuk menyimpan rekaman suara manusia ke koleksi kelas. |
| **Ilustrasi Dinamis Generatif & Kurasi Balai Bahasa Multi-Kabupaten** | **Simulasi / Aset Lokal** | Menggunakan paket ikon/ilustrasi SVG lokal ramah anak (tanpa panggilan generator gambar mahal berlatensi tinggi). |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | 4 modul cerita lengkap beserta rekaman suara tersimpan di cache lokal PWA untuk pemutaran lancar meski Wi-Fi aula padat. |

**Daya Pikat Demo Panggung:** Juri menyaksikan kontras tajam secara langsung: saat diminta kata yang belum ada di kamus terverifikasi, sistem **tidak berhalusinasi**, melainkan mengajak penutur di panggung merekam suaranya dalam 3 detik untuk langsung melahirkan kartu cerita dwibahasa yang ramah anak.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Skema **B2B/B2G & CSR Budaya**—langganan tahunan/bulanan per kelas PAUD/SD (**Paket Kelas/Sekolah Rp 100.000/bulan** untuk pembuatan modul kelas dan bank suara komunitas) serta kemitraan program CSR perusahaan atau Dinas Pendidikan/Balai Bahasa daerah untuk paket pelestarian bahasa lokal `[HIPOTESIS]`. Aplikasi akses baca anak di rumah tetap gratis (*free-to-read*).
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`):**
  - *Biaya AI per 1 modul cerita baru + 1 cek audio kontributor (0,5 menit):*
    - Generasi cerita (`gpt-4o-mini`, 1.200 input @ `$0,15/1M` + 600 output @ `$0,60/1M`): `$0,000180 + $0,000360 = $0,000540` = **Rp 9,93**
    - Cek kejernihan audio kontributor 0,5 menit (`gpt-transcribe` @ `$0,0045/mnt`): `$0,002250` = **Rp 41,38**
    - **Total per 1 modul + cek audio:** `$0,002790` = **Rp 51,31**
  - *Biaya AI per bulan untuk 1 kelas PAUD (`[ASUMSI]` 15 modul cerita baru + 50 rekaman kontributor @ 0,5 mnt):*
    - `(15 × $0,000540) + (50 × $0,002250) = $0,008100 + $0,112500 = $0,120600` × `Rp 18.392` = **Rp 2.218,08/bulan**
  - *Biaya Non-AI per kelas per bulan `[ASUMSI]`:* Hosting, penyimpanan objek audio komunitas, dan dukungan operasional prorata **Rp 35.000/bulan** + *payment gateway* **Rp 3.500/bulan** = **Rp 38.500/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 100.000 - Rp 2.218,08) / Rp 100.000` = **97,78%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 100.000 - Rp 2.218,08 - Rp 38.500) / Rp 100.000` = **59,28%** *(belum mencakup insentif kurator bahasa lokal di wilayah sasaran, biaya akuisisi sekolah/CAC, risiko churn tahunan, dan audit kepatuhan UU PDP).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 4 (Pendidikan Berkualitas, Target 4.1 & 4.5)** dalam menjembatani kesenjangan literasi awal anak berbasis bahasa ibu serta **SDG 10 (Mengurangi Ketimpangan)** bagi daerah non-metropolitan sekaligus pelestarian warisan bahasa daerah `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menjawab akar masalah *cognitive gap* antara bahasa rumah dan bahasa sekolah anak PAUD/SD daerah sekaligus ancaman kepunahan bahasa daerah. *Yang harus dibuktikan:* Konsultasi langsung dengan guru PAUD dan pegiat bahasa daerah terkait format kartu paling efektif.
- **Inovasi & Kualitas Solusi (20%):** Desain *anti-hallucination slot-filling* yang secara eksplisit menghargai otoritas penutur asli di atas tebakan model AI. *Yang harus dibuktikan:* Alur kontribusi audio warga cukup mudah dipakai guru dan orang tua di daerah.
- **Rancangan Implementasi AI (20%):** Menggabungkan kendali leksikon deterministik SQLite dengan LLM naratif berpagar ketat. *Yang harus dibuktikan:* Validator pasca-LLM konsisten menolak kata di luar kamus terkurasi.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Akses gratis bagi keluarga dan monetisasi melalui lembaga/CSR pendidikan dengan struktur biaya penyimpanan audio yang dihitung jujur. *Yang harus dibuktikan:* Kesediaan Dinas Pendidikan daerah atau mitra CSR membiayai paket kurasi lokal.
- **Potensi Dampak Transformasional (15%):** Menghubungkan literasi anak dengan pelestarian bahasa ibu lintas generasi (cucu–orang tua–kakek/nenek). *Yang harus dibuktikan:* Keterlibatan aktif komunitas dalam mengisi kamus lokal.
- **Kualitas Penyampaian & UX (10%):** Antarmuka visual berhuruf besar ramah pembaca pemula, tombol suara jelas, serta cadangan demo offline yang mulus.

---

### IDE 3: BEKALKERJA AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**BekalKerja AI** — *Pelatihan Mikro Berbasis Simulasi Suara 5 Menit dan Kartu Saku K3/Keterampilan Praktis bagi Pekerja Sektor Informal Dewasa.*  
BekalKerja AI dirancang untuk pekerja dewasa di sektor informal dan non-SMK—seperti tukang harian bangunan, teknisi perbaikan rumah tangga non-sertifikasi, penjahit rumahan, atau pekerja toko/kuliner mikro—yang tidak memiliki waktu berjam-jam untuk mengikuti webinar atau membaca modul pelatihan teks panjang. Melalui sesi interaksi suara singkat berdurasi 3–5 menit di ponsel saat jam istirahat, pengguna berlatih skenario kerja nyata (seperti menghitung kebutuhan bahan proyek tanpa salah ukur, prosedur keselamatan kerja listrik/ketinggian dasar, atau negosiasi rincian biaya jasa ke pelanggan secara tertulis), lalu menerima satu **Kartu Saku Praktis** bergambar yang dapat disimpan dan diakses secara offline di tempat kerja.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Data BPS Sakernas Agustus 2024 menunjukkan bahwa **57,95% (~83,83 juta orang)** dari total 144,64 juta penduduk bekerja di Indonesia berada di sektor informal, dan sekitar **52%** dari seluruh penduduk bekerja berpendidikan **SMP ke bawah** `[TERVERIFIKASI: BPS Sakernas, Agustus 2024; Kemnaker]`. Bagi jutaan pekerja dewasa yang tidak menempuh jalur SMK formal atau tidak sempat mengakses pelatihan Balai Latihan Kerja (BLK) tatap muka berdurasi berminggu-minggu, peningkatan keterampilan (*upskilling/reskilling*) sering terhenti di tengah rutinitas mencari nafkah harian `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa pekerja sektor informal jarang menyelesaikan kursus peningkatan keterampilan daring yang sudah ada?* Karena kursus *Learning Management System* (LMS) konvensional menuntut sesi belajar video 1–2 jam berturut-turut, kuota internet besar, dan kuis membaca teks panjang di luar jam lelah bekerja `[HIPOTESIS]`.
2. *Mengapa banyak tukang atau pekerja jasa harian tetap mengalami sengketa harga dengan pelanggan atau kecelakaan kerja ringan di lapangan?* Karena keterampilan menghitung rincian bahan (*estimating*), komunikasi tertulis kesepakatan kerja, dan kebiasaan K3 dipelajari secara otodidak lewat coba-coba, bukan melalui latihan terstruktur `[HIPOTESIS]`.
3. *Mengapa layanan pesan atau video YouTube biasa belum cukup?* Karena menonton video pasif tidak menguji apakah pekerja benar-benar memahami urutan langkah aman atau mampu menjelaskan rincian jasa kepada pelanggan ketika ditanya balik `[HIPOTESIS]`.
4. *Mengapa solusi vokasi sekolah seperti TerampilVokasi AI tidak menjangkau mereka?* Karena mengacu pada rancangan di `plans/plan_learning_growth_terampilvokasi_iter1.md` (November 2026), TerampilVokasi AI terikat pada kurikulum UKK/SKKNI siswa SMK formal dan pengesahan guru sekolah, sedangkan pekerja dewasa informal tidak lagi memiliki guru atau laboratorium bengkel sekolah.
5. **Akar Masalah Utama:** Ketiadaan sarana latihan keterampilan kerja praktis berformat mikro (3–5 menit), berbasis percakapan suara sehari-hari, tanpa prasyarat ijazah, yang langsung melatih pengambilan keputusan di lapangan.

#### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Mas Agus Prasetyo (31 tahun), Tukang Cat & Perbaikan Rumah Harian (Lulusan SMP) di Sidoarjo.** Sering merugi saat memborong pekerjaan kecil karena salah taksir luas dinding dan jumlah kaleng cat, serta ragu saat diminta menjelaskan estimasi biaya bahan kepada pemilik rumah `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Mbak Yanti (38 tahun), Pekerja Konveksi Rumahan yang Ingin Naik ke Bagian Kontrol Kualitas & Penjualan Online.** Bekerja 9 jam sehari, memakai HP Android RAM 3 GB, kesulitan membaca modul PDF panjang tentang pengecekan jahitan ekspor dan layanan komplain pelanggan `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah BekalKerja AI |
|---|---|---|---|
| **Pelatihan Tatap Muka BLK / LKP** | Ada praktik alat fisik langsung bersama instruktur dan sertifikasi resmi. | Membutuhkan cuti kerja berminggu-minggu (hilangnya upah harian) dan kuota kelas terbatas per kabupaten. | Melatih kesiapan kognitif, perhitungan, K3, dan komunikasi pelanggan dalam 5 menit/hari sebagai bekal sebelum atau pendamping masuk BLK. |
| **Video YouTube / TikTok Edukasi Tukang** | Gratis, visual jelas, bahasa santai. | Satu arah (pasif); pekerja tidak mendapat umpan balik saat salah hitung takaran atau salah urutan prosedur aman. | Interaktif dua arah lewat *voice roleplay* skenario nyata dengan koreksi langsung dan kartu ringkasan langkah. |
| **SakuSobat AI & TerampilVokasi AI *(eksisting di plans/)*** | SakuSobat mencatat kas/nota warung; TerampilVokasi memverifikasi video praktik siswa SMK. | Tidak melatih *micro-skill* teknis-komunikatif pekerja dewasa non-SMK di sela jam kerja. | Fokus pada **pelatihan mikro berbasis simulasi suara** untuk pekerja dewasa informal non-SMK. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** Pengguna memilih sendiri bidang latihan sesuai kebutuhan hari itu (misal: *Hitung Bahan & Luas*, *Cek Aman Listrik Dasar*, atau *Negosiasi Jasa Tanpa Rugi*). AI berperan sebagai rekan simulasi (*sparring partner* suara), lalu pekerja menyetujui atau menyunting hasil Kartu Saku yang ingin disimpan di HP.
- **Strict Grounding untuk Modul Keselamatan Kerja (K3):** Pada topik yang menyangkut risiko fisik (kelistrikan rumah tangga, tangga/ketinggian, bahan kimia pembersih/pelarut), sistem **tidak membiarkan LLM berimprovisasi memberi saran keselamatan**. Langkah K3 dikunci pada basis pengetahuan standar Kemenaker/PUIL yang terkurasi (deterministik RAG), disertai peringatan wajib pengawasan teknisi bersertifikat untuk pekerjaan bertegangan tinggi/struktural.
- **Reject-by-Default & Batasan Eksplisit:** Sistem menegaskan bahwa BekalKerja AI adalah **alat latihan mandiri, bukan penerbit sertifikat kompetensi resmi negara/BNSP**, dan menolak memberikan instruksi modifikasi instalasi berisiko tinggi (seperti panel listrik 3-fasa atau pembongkaran struktur beton utama) dengan mengarahkan ke tenaga ahli bersertifikat.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. Pekerja menekan tombol mikrofon besar di PWA ringan dan menjawab pertanyaan skenario latihan secara lisan (3 giliran singkat, total ~1,5 menit audio).
  2. Audio dikirim via HTTPS ke backend, lalu diteruskan ke **OpenAI `gpt-transcribe`** untuk transkripsi Bahasa Indonesia sehari-hari. **Pengakuan jujur:** Rekaman suara pekerja dikirim ke server API cloud luar negeri sebelum transkrip teks diproses.
  3. Backend melakukan sanitasi teks (menghapus pola nomor HP/NIK jika terucap lewat regex setelah STT), lalu mengirim transkrip + teks modul K3/teknis terkurasi dari SQLite/ChromaDB lokal ke **`gpt-4o-mini`** dengan skema JSON terstruktur untuk menilai pemahaman langkah dan memberi umpan balik singkat maksimal 3 kalimat.
  4. Untuk skenario hitung bahan/luas/estimasi upah, seluruh kalkulasi angka dijalankan di **engine Python deterministik**, bukan dihitung oleh LLM.
  5. Keluaran akhir dikemas menjadi **Kartu Saku PNG/HTML** ringan (<100 KB) agar dapat disimpan offline di galeri/PWA pekerja.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Basis data modul K3 & langkah kerja terkurasi, kalkulator estimasi luas/volume/bahan berbasis Python, penapis topik berisiko tinggi (*Reject-by-Default*), dan generator Kartu Saku offline.
  - *Probabilistik:* `gpt-transcribe` (STT suara lisan pekerja) dan `gpt-4o-mini` (evaluasi pemahaman skenario & penyusunan respons dialog ramah).
- **Kepatuhan UU PDP No. 27/2022:** Pendaftaran cukup menggunakan nomor lokal ter-hash/nama panggilan tanpa memaksa unggah KTP. Persetujuan (*consent*) pengguna dan ketentuan transfer data pribadi lintas negara (**Pasal 56 UU PDP**) ditampilkan saat aktivasi fitur suara cloud; kebijakan retensi menyatakan audio mentah dihapus setelah transkrip selesai (kecuali log pembelajaran teks yang disimpan dengan persetujuan pengguna).
- **Profil Latensi Jalur Kritis & Batas Teknis (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi per giliran roleplay:* unggah audio 30 dtk 0,4–1,0 dtk + STT (`gpt-transcribe`) 1,0–2,0 dtk + aturan/kalkulator Python <0,1 dtk + `gpt-4o-mini` 0,8–1,5 dtk + TTS browser/klien <0,3 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~3,2 dtk, p95 ~5,8 dtk**.
  - *Kebisingan Lingkungan Kerja & Istilah Tukang Daerah:* Lingkungan bengkel/proyek yang bising atau istilah lokal (misal "sekoneng", "plamir", "sikring") dapat memicu salah transkripsi STT `[BELUM DIUJI]`. Mitigasi: tampilkan hasil transkrip singkat agar pengguna bisa mengulang rekam atau memilih opsi tombol cepat.
  - *Risiko Saran Teknis Berbahaya:* Ditangkal dengan daftar blokir topik bertegangan/berbahaya dan kewajiban merujuk ke modul K3 resmi yang divalidasi instruktur K3/BLK (saat ini validasi ahli K3 masih menjadi rencana pengembangan pasca-hackathon).
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-transcribe` ($0,0045/menit; menggantikan `whisper-1` $0,006/menit yang *deprecated* 26 Agt 2026 dan *sunset* 26 Feb 2027), `gpt-4o-mini` ($0,15/1M input, $0,60/1M output). Output audio respons pada prototipe memakai *Web Speech API* / `edge-tts` (khusus prototipe non-komersial), sedangkan di tahap produksi perlu TTS berlisensi resmi atau tetap menyediakan teks + ilustrasi langkah agar hemat kuota.

#### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **PWA Mobile-First Tombol Besar (3 Profil Kerja: Cat/Bangunan, Servis Dasar, Layanan Toko)** | **Live** | Antarmuka kontras tinggi ramah layar kecil tanpa form teks panjang. |
| **Voice Roleplay 3 Giliran + Kalkulator Bahan Deterministik** | **Live** | Rekam jawaban suara -> `gpt-transcribe` -> `gpt-4o-mini` + verifikasi rumus hitung bahan Python -> umpan balik langsung. |
| **Guardrail Penolakan Topik Berbahaya & Kartu Saku Offline** | **Live** | Uji pemicu pertanyaan berisiko (misal bongkar panel listrik utama) -> sistem memblokir instruksi berbahaya -> kartu saku standar aman dapat diunduh sebagai gambar/cache lokal. |
| **Jembatan Pendaftaran Ujian Resmi BLK / LKP Daerah** | **Simulasi** | Tombol rujukan daftar BLK setempat berisi tautan direktori simulasi. |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | 3 skenario suara pra-rekam & kartu saku hasil generasi sudah di-*cache* di perangkat agar demonstrasi alur penuh berjalan mulus bila koneksi aula melambat. |

**Daya Pikat Demo Panggung:** Juri melihat transisi cepat dari suara pekerja berlogat santai yang salah memperkirakan kebutuhan bahan dan mengabaikan sarung tangan K3, menuju koreksi ramah dalam 10 detik dan selembar Kartu Saku offline yang siap dibawa ke lokasi kerja.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Akses **B2C dasar gratis bersponsor/iklan materi bahan aman** atau paket pekerja **Rp 15.000/bulan**; namun mesin pendapatan utama yang lebih berkelanjutan adalah **B2B/CSR & Mitra Rantai Pasok/Koperasi (Rp 25.000/pekerja aktif/bulan)**—misal perusahaan bahan bangunan, platform jasa tukang, koperasi buruh, atau lembaga pelatihan/CSR yang membiayai peningkatan keselamatan dan kualitas mitra pekerjanya `[HIPOTESIS]`.
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`, skenario B2B Rp 25.000/pekerja/bulan):**
  - *Biaya AI per 1 sesi micro-learning (5 menit, 1,5 menit bicara pengguna):*
    - Audio 1,5 menit (`gpt-transcribe` @ `$0,0045/mnt`): `$0,006750` = **Rp 124,15**
    - Dialog roleplay & ringkasan (`gpt-4o-mini`, 2.000 input @ `$0,15/1M` + 500 output @ `$0,60/1M`): `$0,000300 + $0,000300 = $0,000600` = **Rp 11,04**
    - **Total Biaya AI per sesi:** `$0,007350` = **Rp 135,18** *(dibulatkan 2 desimal dari `$0,007350 × Rp 18.392 = Rp 135,1812`)*.
  - *Biaya AI per bulan untuk 1 pekerja aktif (`[ASUMSI]` 12 sesi/bulan atau 3 sesi/minggu):*
    - `12 × $0,007350 × Rp 18.392` = **Rp 1.622,17/bulan**.
  - *Biaya Non-AI per pekerja aktif per bulan `[ASUMSI]`:* Hosting, CDN cache kartu saku, notifikasi pengingat ringan, & dukungan **Rp 6.000/bulan** + biaya *payment gateway* / penagihan B2B prorata **Rp 1.500/bulan** = **Rp 7.500/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 25.000 - Rp 1.622,17) / Rp 25.000` = **93,51%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 25.000 - Rp 1.622,17 - Rp 7.500) / Rp 25.000` = **63,51%** *(belum mencakup biaya validasi modul oleh instruktur K3/BLK bersertifikat, biaya akuisisi mitra B2B/CAC, risiko churn pekerja musiman, dan audit kepatuhan UU PDP).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 8 (Pekerjaan Layak dan Pertumbuhan Ekonomi, Target 8.5 & 8.8)** lewat peningkatan keterampilan dan keselamatan kerja pekerja informal, serta **SDG 4 (Target 4.4)** perluasan keterampilan teknis kerja bagi orang dewasa `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menyasar mayoritas tenaga kerja Indonesia (57,95% sektor informal) yang selama ini terlewat oleh platform *edtech* berbasis laptop dan kurikulum sekolah. *Yang harus dibuktikan:* Wawancara lapangan dengan pekerja harian untuk memvalidasi durasi sesi dan gaya bahasa yang paling diterima.
- **Inovasi & Kualitas Solusi (20%):** Mengganti kuliah video panjang dengan *voice roleplay* 5 menit dan kartu saku offline yang langsung dipakai di lapangan. *Yang harus dibuktikan:* Pekerja benar-benar memutar ulang atau menggunakan Kartu Saku di lokasi kerja.
- **Rancangan Implementasi AI (20%):** Memisahkan kalkulasi bahan deterministik, basis modul K3 terkurasi, dan penolakan topik berisiko dari generator dialog LLM. *Yang harus dibuktikan:* Akurasi transkripsi STT pada istilah kerja sehari-hari di Indonesia.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Menggeser beban pembayaran dari buruh berpenghasilan harian ke mitra B2B/CSR/koperasi dengan proyeksi margin jujur. *Yang harus dibuktikan:* Kesediaan mitra industri/CSR mensponsori pelatihan pekerja informal.
- **Potensi Dampak Transformasional (15%):** Menurunkan kesalahan hitung dan menumbuhkan kesadaran K3 dasar di lapisan pekerja yang paling rentan. *Yang harus dibuktikan:* Peningkatan pemahaman prosedur keselamatan sebelum dan sesudah siklus modul mikro.
- **Kualitas Penyampaian & UX (10%):** Antarmuka super sederhana (tombol rekam besar, kontras tinggi, keluaran Kartu Saku ringkas) yang mudah didemokan di panggung.

---

### IDE 4: NALARRISET AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**NalarRiset AI** — *Pembimbing Sintesis Literatur Ilmiah & Pengaudit Klaim Berbasis Verifikasi Kutipan Eksak untuk Mencegah Halusinasi Sitasi dan Ketergantungan AI Mahasiswa.*  
NalarRiset AI membantu mahasiswa D3, D4, dan S1 di Indonesia menyusun tinjauan pustaka, laporan praktikum, dan argumen skripsi tanpa terjebak sitasi fiktif maupun *copy-paste* paragraf buatan chatbot. Alih-alih menulis naskah skripsi secara otomatis (*anti-ghostwriting*), mahasiswa mengunggah 2–5 berkas PDF jurnal ilmiah beserta paragraf klaim yang mereka tulis sendiri; sistem lalu mencocokkan klaim tersebut terhadap isi PDF menggunakan pencocokan teks eksak (*exact-match substring verification*), memetakan bukti pendukung dan kontradiksi antar-jurnal, serta melatih mahasiswa menjawab pertanyaan penguji ala simulasi seminar proposal/sidang.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Jutaan mahasiswa aktif perguruan tinggi di Indonesia menghadapi kewajiban menyusun laporan praktikum, makalah, dan tugas akhir berbasis referensi ilmiah terakreditasi `[ASUMSI: populasi mahasiswa D3/D4/S1 di Indonesia berdasarkan kewajiban tugas akhir perguruan tinggi]`. Di tengah maraknya penggunaan chatbot LLM umum, muncul dua persoalan besar di kampus: (1) mahasiswa sering menyalin ringkasan dan daftar pustaka dari LLM yang mengalami **halusinasi sitasi** (judul jurnal, nama penulis, atau temuan angka yang tidak pernah ada di sumber asli), dan (2) mahasiswa mengalami *AI dependency* sehingga gagal menjawab pertanyaan kritis dosen pembimbing atau penguji saat ditanya alasan metodologis di balik argumen yang tertulis di bab pendahuluan atau tinjauan pustaka `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa banyak mahasiswa menggunakan chatbot umum untuk merangkum dan menulis bagian tinjauan pustaka?* Karena membaca belasan PDF jurnal berbahasa Inggris atau istilah metodologis yang padat terasa memakan waktu saat tenggat bimbingan mendekat `[HIPOTESIS]`.
2. *Mengapa penggunaan chatbot umum kerap berujung pada sitasi palsu atau klaim yang melenceng dari isi jurnal?* Karena secara arsitektural, LLM memprediksi token secara probabilistik berdasarkan pola bahasa, sehingga tanpa verifikasi teks sumber secara deterministik, model dapat menggabungkan klaim paper A dengan penulis paper B atau melebih-lebihkan kesimpulan studi.
3. *Mengapa mahasiswa tetap lolos membiarkan sitasi keliru masuk ke draf mereka?* Karena memeriksa ulang baris demi baris ke puluhan halaman PDF yang sudah dirangkum bot terasa melelahkan, sehingga mahasiswa cenderung percaya pada nada jawaban AI yang meyakinkan `[HIPOTESIS]`.
4. *Mengapa platform belajar Naluri AI belum menjawab kebutuhan ini?* Karena mengacu pada rancangan di `plans/plan_learning_growth_naluri_iter1.md` (`plans/plan_overview_master_strategy_iter1.md`, 8 November 2026), Naluri AI dirancang untuk soal hitung-hitungan matematika/fisika tingkat SMA dengan SymPy, bukan sintesis multi-dokumen ilmiah PDF, pemetaan kontradiksi metodologi, dan pertahanan argumen akademik mahasiswa.
5. **Akar Masalah Utama:** Ketiadaan asisten riset akademik berprinsip *Human-in-the-Loop* yang **menolak menulis naskah menggantikan mahasiswa**, memaksa setiap klaim tertaut pada bukti kutipan teks eksak dari PDF asli, dan melatih kesiapan nalar kritis mahasiswa menghadapi pertanyaan penguji.

#### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Dimas Aditya (21 tahun), Mahasiswa Semester 7 Jurusan Agroteknologi/Teknik di PTN Pulau Jawa.** Harus membandingkan 12 jurnal berbahasa Inggris untuk Bab II skripsi; sering bingung ketika dua jurnal menunjukkan hasil berbeda namun dosen meminta ia menjelaskan letak perbedaan metode kedua jurnal tersebut `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Siti Nurhaliza (20 tahun), Mahasiswa Semester 5 Kebidanan/Kesehatan Masyarakat di PTS Daerah.** Menulis laporan praktikum dan karya tulis ilmiah dengan penguasaan bahasa Inggris akademik terbatas; takut salah mengutip angka temuan studi dari PDF berbahasa asing `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah NalarRiset AI |
|---|---|---|---|
| **Manajer Referensi Tradisional (Zotero / Mendeley) + Baca Manual** | Menyimpan metadata PDF dan format sitasi (APA/IEEE) secara akurat deterministik. | Tidak membantu membandingkan kontradiksi klaim antar-paper atau melatih mahasiswa menjawab pertanyaan kritis penguji. | Melengkapi Zotero/Mendeley dengan **matriks audit klaim vs bukti eksak** dan mode latihan pertahanan argumen. |
| **Chatbot AI Penulis/Peringkas Umum (ChatGPT / Consensus / Perplexity)** | Cepat membuat draf paragraf halus dan ringkasan instan. | Mendorong plagiarisme/ketergantungan (*ghostwriting*), rentan *overclaim* atau sitasi fiktif jika tidak dicek manual, tidak menantang balik pemahaman mahasiswa. | **Menolak menulis paragraf jadi**; mengaudit draf tulisan mahasiswa sendiri dengan kutipan terverifikasi Python *substring match*. |
| **Naluri AI *(eksisting di plans/)*** | Socratic mentor soal hitungan SMA/SNBT berbasis coretan tangan dan SymPy. | Tidak menangani sintesis multi-PDF jurnal ilmiah, tinjauan pustaka, atau pertahanan metodologi skripsi. | Khusus untuk **nalar riset berbasis bukti PDF** dan integritas akademik mahasiswa. |

#### 4) Konsep Solusi & Prinsip HCAI
- **Anti-Ghostwriting & Reject-by-Default:** Jika mahasiswa memasukkan perintah seperti *"Buatkan paragraf Bab 2 tentang topik X"*, sistem **menolak menghasilkan teks siap salin-tempel**. Sistem hanya menerima input berupa **berkas PDF sumber + draf klaim/sintesis yang ditulis sendiri oleh mahasiswa**.
- **Deterministic Grounding Gate (Anti-Halusinasi Kutipan):** Setiap bukti kutipan yang diambil dari PDF wajib menyertakan nomor halaman dan cuplikan kalimat persis (*exact quote*). Sebelum ditampilkan di layar, backend menjalankan pencocokan teks deterministik terhadap ekstraksi teks PDF asli; **jika kutipan tidak ditemukan secara persis di PDF, sistem memblokir keluaran tersebut** dan melabeli klaim mahasiswa sebagai *"Tidak Ditemukan Bukti Langsung dalam Dokumen Terunggah"*.
- **Socratic Mock-Defense (High Human Agency):** Setelah matriks bukti (Didukung / Bertentangan / Tidak Terbukti) tampil, AI mengajukan 2–3 pertanyaan penguji yang menantang asumsi mahasiswa (misal: *"Jurnal A memakai sampel kecil (n=30) dan Jurnal B hasilnya berbeda; bagaimana Anda membatasi klaim Anda?"*), dan mahasiswa harus menjawabnya dengan kata-kata sendiri.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. Mahasiswa mengunggah 2–5 PDF jurnal ke backend lokal/cloud sementara dan menuliskan 1–2 paragraf argumen atau hipotesis pribadinya di editor PWA.
  2. Ekstraksi teks dilakukan **secara deterministik di server aplikasi** menggunakan `PyMuPDF` (`fitz`) / `pdfplumber` dengan indeks nomor halaman (biaya LLM `$0`). Potongan teks (*chunks*) relevan dipilih menggunakan pencarian kata kunci/vektor lokal (`BM25` + `embedding` ringan).
  3. Hanya potongan teks terpilih (maks ~15.000 token per sesi) beserta draf klaim mahasiswa dikirim via HTTPS ke **`gpt-4o-mini`** (atau opsi `gemini-2.5-flash` untuk PDF lebih panjang) dengan skema JSON terstruktur: `[status_dukungan, nomor_halaman, exact_quote, alasan_kontradiksi, pertanyaan_uji]`.
  4. **Gerbang Verifikasi Deterministik Backend:** Sebelum respons dikirim ke frontend, skrip Python menormalisasi spasi lalu memeriksa apakah `exact_quote` benar-benar merupakan *substring* di halaman PDF yang diklaim. Jika gagal cocok (*mismatch*), baris bukti tersebut ditolak dan diganti peringatan verifikasi manual.
  5. File PDF sesi sementara dihapus otomatis sesuai jadwal TTL (misal 24 jam) jika pengguna tidak menyimpan riwayat; tidak diklaim *zero retention* bila pengguna memilih menyimpan proyek tinjauan pustaka di akunnya.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Ekstraksi teks PDF per halaman (`PyMuPDF`), penapis *anti-ghostwriting* berbasis pola perintah + panjang draf minimal mahasiswa, pemeringkatan awal fragmen teks (BM25), serta **verifikasi *exact substring match* kutipan dan nomor halaman**.
  - *Probabilistik:* `gpt-4o-mini` / `gemini-2.5-flash` memetakan relasi klaim vs fragmen bukti (mendukung/bertentangan) dan merumuskan pertanyaan *mock-sidang*.
- **Kepatuhan UU PDP No. 27/2022 & Hak Cipta:** Mahasiswa adalah pengguna dewasa dengan persetujuan akun standar; pengiriman potongan teks PDF dan draf klaim ke API cloud luar negeri (`gpt-4o-mini` / `gemini-2.5-flash`) tunduk pada ketentuan transfer data pribadi lintas negara (**Pasal 56 UU PDP**) dengan persetujuan eksplisit pengguna sebelum pemrosesan (disertai pengingat agar mahasiswa tidak mengunggah data pribadi responden riset mentah yang belum dianonimkan). PDF jurnal diproses hanya untuk keperluan analisis personal mahasiswa (*private session processing*) dan tidak digunakan untuk melatih ulang model pihak ketiga (API komersial non-training default) serta tidak didistribusikan ulang ke publik.
- **Profil Latensi Jalur Kritis & Batas Teknis (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi 1 sesi audit 3 PDF:* unggah & ekstraksi `PyMuPDF` + indeks BM25 lokal 0,8–1,8 dtk + analisis `gpt-4o-mini` 2,0–4,5 dtk + verifikasi *exact substring* Python <0,1 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~4,0 dtk, p95 ~7,4 dtk**.
  - *PDF Hasil Scan Gambar (Tanpa Lapisan Teks):* `PyMuPDF` tidak bisa mengekstrak teks dari PDF hasil pindaian gambar lama tanpa OCR terlebih dahulu. Sistem wajib mendeteksi jumlah karakter per halaman dan menolak secara anggun (*Reject-by-Default*) atau mengarahkan ke jalur OCR opsional.
  - *Salah Tafsir Metodologi Rumit:* Model mini dapat keliru membaca tabel statistik kompleks atau perbedaan desain studi (*correlation vs causation*) `[BELUM DIUJI secara kuantitatif]`. Karena itu, sistem menempatkan keputusan akhir sintesis sepenuhnya di tangan mahasiswa dan dosen pembimbing.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-4o-mini` ($0,15/1M input, $0,60/1M output); opsi alternatif konteks besar `gemini-2.5-flash` ($0,30/1M input teks, $2,50/1M output).

#### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Unggah 2–3 PDF Jurnal & Ekstraksi Halaman per Halaman (`PyMuPDF`)** | **Live** | Unggah PDF -> pemecahan teks berindeks halaman + deteksi otomatis PDF *scan-only* (menolak memproses jika tanpa teks). |
| **Audit Klaim + Gerbang Verifikasi *Exact Substring Match* Python** | **Live** | Mahasiswa menempelkan klaimnya -> AI mengeluarkan matriks bukti -> validator Python membuktikan setiap kutipan muncul persis di halaman PDF dengan fitur klik langsung ke teks sumber (*highlight*). |
| **Mode *Anti-Ghostwriting* & Simulasi Pertanyaan Penguji** | **Live** | Uji coba memicu perintah "Buatkan saya Bab 2" -> sistem memblokir & meminta argumen asli; lalu menampilkan 3 pertanyaan uji pertahanan argumen. |
| **Integrasi Plugin Zotero/Mendeley & Ekspor BibTeX Lengkap** | **Simulasi** | Tombol sinkronisasi Zotero disimulasikan dengan ekspor log bukti JSON/Markdown lokal. |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | 2 jurnal PDF sampel + 2 skenario klaim mahasiswa (1 didukung, 1 mengandung overklaim/kontradiksi) telah di-*cache* lokal untuk demo cepat di panggung. |

**Daya Pikat Demo Panggung:** Juri melihat langsung sistem **menolak membuatkan paragraf tugas**, lalu membongkar klaim mahasiswa yang melebih-lebihkan isi PDF beserta bukti halaman eksaknya yang terverifikasi kode Python, sebelum menguji mahasiswa dengan pertanyaan khas dosen penguji.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Model **Freemium B2C Mahasiswa** (gratis 3 sesi audit/bulan) + **Paket Skripsi/Riset Rp 35.000/bulan** (kuota 25 sesi audit/bulan) serta lisensi kampus **B2B Perpustakaan/Fakultas** untuk integrasi literasi akademik mahasiswa tingkat akhir `[HIPOTESIS]`.
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`):**
  - *Biaya AI per 1 sesi audit 3 PDF (pakai `gpt-4o-mini`, 15.000 input token hasil chunking + 1.200 output token):*
    - Input: `(15.000 / 1.000.000) × $0,15 = $0,002250` = **Rp 41,38**
    - Output: `(1.200 / 1.000.000) × $0,60 = $0,000720` = **Rp 13,24**
    - **Total Biaya AI per sesi (`gpt-4o-mini`):** `$0,002970` = **Rp 54,62** *(sebagai pembanding transparan, jika memakai `gemini-2.5-flash` untuk volume token yang sama: `$0,004500 + $0,003000 = $0,007500` = Rp 137,94/sesi)*.
  - *Biaya AI per bulan untuk pengguna Paket Skripsi (`[ASUMSI]` penuh kuota 25 sesi/bulan dengan `gpt-4o-mini`):*
    - `25 × $0,002970 × Rp 18.392` = **Rp 1.365,61/bulan**.
  - *Biaya Non-AI per pengguna berbayar per bulan `[ASUMSI]`:* Server komputasi ekstraksi PDF, penyimpanan indeks vektor sementara, & dukungan **Rp 8.000/bulan** + biaya *payment gateway* **Rp 2.000/bulan** = **Rp 10.000/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 35.000 - Rp 1.365,61) / Rp 35.000` = **96,10%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 35.000 - Rp 1.365,61 - Rp 10.000) / Rp 35.000` = **67,53%** *(belum termasuk biaya akuisisi mahasiswa/CAC, risiko churn setelah mahasiswa lulus/selesai masa skripsi, kerja sama kampus, dan audit kepatuhan UU PDP).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 4 (Pendidikan Berkualitas, Target 4.3 & 4.7)** dengan meningkatkan integritas akademik, literasi informasi ilmiah, dan daya nalar kritis lulusan perguruan tinggi Indonesia `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Mengatasi masalah aktual kampus di era AI—sitasi fiktif dan penurunan kesiapan nalar mahasiswa—dengan posisi filosofis HCAI yang tegas. *Yang harus dibuktikan:* Uji efektivitas bersama dosen pembimbing dan mahasiswa tingkat akhir dalam sesi bimbingan nyata.
- **Inovasi & Kualitas Solusi (20%):** Membalik peran chatbot dari penulis pasif menjadi auditor bukti *exact-match* dan penguji kritis. *Yang harus dibuktikan:* Mahasiswa merasa terbantu dalam merapikan argumen tanpa menganggap penolakan *ghostwriting* sebagai hambatan yang membuat mereka kabur ke chatbot lain.
- **Rancangan Implementasi AI (20%):** Pemisahan kuat antara parsing PDF + verifikasi substring deterministik Python dan penalaran relasi klaim LLM. *Yang harus dibuktikan:* Tingkat deteksi positif-benar terhadap kutipan melenceng dan *overclaim* pada jurnal nyata berbahasa Indonesia dan Inggris.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Harga terjangkau kantong mahasiswa (Rp 35.000/bulan) dengan biaya pemrosesan rendah karena ekstraksi PDF dijalankan deterministik lokal. *Yang harus dibuktikan:* Tingkat retensi pasca-musim skripsi dan potensi adopsi B2B perpustakaan universitas.
- **Potensi Dampak Transformasional (15%):** Melindungi kualitas riset dan daya kritis calon tenaga ahli perguruan tinggi Indonesia di era AI generatif. *Yang harus dibuktikan:* Berkurangnya insiden kesalahan sitasi dalam draf uji coba.
- **Kualitas Penyampaian & UX (10%):** Tampilan berdampingan (*side-by-side*) antara argumen mahasiswa dan bukti halaman PDF yang disorot langsung.

---

### IDE 5: BIMBINGRUMAH AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**BimbingRumah AI** — *Pendamping Orang Tua Membimbing Anak dengan Kesulitan Membaca Awal di Rumah melalui Latihan Fonetik Ramah Anak, Skrip Kesabaran Orang Tua, dan Log Observasi Rujukan Guru/Psikolog.*  
BimbingRumah AI membantu orang tua di Indonesia yang mendapati anak usia SD kelas awal (6–9 tahun) sering kesulitan mengeja, tertukar huruf mirip (seperti `b`/`d` atau `p`/`q`), atau cepat frustrasi saat membaca—namun tidak memiliki akses dekat ke terapis wicara maupun psikolog pendidikan. Alih-alih mengklaim atau mengeluarkan diagnosis klinis disleksia, sistem memandu **orang tua terlebih dahulu** tentang cara bersikap tenang dengan naskah pendampingan tanpa bentakan, menyediakan latihan kartu fonem multisensori singkat (10 menit) yang aman untuk anak, serta merangkum pola kesalahan berulang menjadi catatan observasi objektif untuk dikonsultasikan dengan guru sekolah atau tenaga ahli tumbuh kembang.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Rendahnya tingkat kemahiran membaca minimum siswa Indonesia (hanya ~25%–27% mencapai Level 2+ pada PISA 2022) `[TERVERIFIKASI: OECD PISA 2022, 2023]` berakar sejak fase literasi awal di SD kelas 1–3. Bagi anak-anak yang mengalami kesulitan pemrosesan fonologis atau indikasi kesulitan belajar spesifik, proses belajar membaca di rumah sering berubah menjadi konflik emosional antara orang tua dan anak karena terbatasnya pemahaman orang tua serta kelangkaan akses guru pendamping khusus (GPK), psikolog pendidikan, dan terapis wicara di luar kota besar `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa anak yang mengalami kesulitan membaca awal sering mengalami penurunan rasa percaya diri dan takut membuka buku di rumah?* Karena saat mereka mengeja lambat atau tertukar huruf, orang tua kerap menganggapnya malas atau kurang konsentrasi lalu memarahi atau membandingkannya dengan teman sekelas `[HIPOTESIS]`.
2. *Mengapa orang tua merespons dengan frustrasi dan metode mengeja berulang yang keras?* Karena orang tua tidak dibekali pengetahuan mengenai tahapan kesadaran fonologis (*phonemic awareness*) maupun cara mendampingi anak secara bertahap tanpa tekanan waktu `[HIPOTESIS]`.
3. *Mengapa orang tua tidak langsung membawa anak ke psikolog anak atau terapis membaca?* Karena biaya asesmen klinis tidak murah bagi keluarga menengah ke bawah, antrean layanan tumbuh kembang di fasilitas kesehatan daerah terbatas, dan belum ada catatan pola kesulitan terstruktur dari rumah untuk dibawa ke guru `[HIPOTESIS]`.
4. *Mengapa aplikasi gim belajar membaca anak di Play Store belum cukup?* Karena aplikasi anak berfokus pada layar anak semata (sering memakai pengatur waktu cepat dan suara bising yang memicu stres) tanpa melatih **perilaku pendampingan orang tua** dan tanpa menghasilkan log observasi terarah bagi guru sekolah `[HIPOTESIS]`.
5. **Akar Masalah Utama:** Ketiadaan jembatan edukasi pendampingan di rumah yang memberdayakan **orang tua** dengan teknik latihan fonetik ramah anak bebas stigma sekaligus membantu mencatat pola hambatan membaca secara terstruktur untuk konsultasi ke ahli manusia.

#### 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Ibu Ratna Dewi (33 tahun), Ibu Rumah Tangga & Penjual Kue Rumahan di Kabupaten Sleman (Anak Kelas 2 SD).** Bingung karena putranya cerdas saat bercerita lisan, tetapi selalu menangis dan tertukar bunyi huruf saat diminta membaca buku paket sekolah `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Bapak Fajar (39 tahun), Karyawan Swasta di Bekasi (Anak Kelas 1 SD).** Ingin mendampingi anak belajar membaca sepulang kerja selama 10–15 menit, tetapi selalu berakhir emosi karena tidak tahu cara memecah suku kata yang mudah dipahami anak `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah BimbingRumah AI |
|---|---|---|---|
| **Buku Latihan Membaca Cetak (Metode Silabik Klasik) / Les Privat Baca** | Terjangkau, bebas layar, interaksi fisik langsung. | Banyak orang tua mengikuti urutan hafalan tanpa memahami jeda kesabaran atau cara mengidentifikasi pola bunyi huruf yang tertukar. | Melengkapi latihan cetak/layar dengan **panduan skrip pendampingan orang tua** dan pencatatan pola kesulitan per jenis bunyi. |
| **Aplikasi Gim Edukasi Anak (Marbel, Khan Academy Kids, dll.)** | Menarik secara visual dan suara bagi anak. | Menempatkan anak sendirian di depan layar; tidak membimbing emosi/cara tanya orang tua dan tidak menghasilkan ringkasan rujukan untuk guru/psikolog. | Menjadikan **orang tua sebagai ko-fasilitator utama** dalam sesi singkat 10 menit tanpa batas waktu (*no timer pressure*). |
| **SobatTenang AI / KaderAsih AI / Naluri AI *(eksisting di plans/)*** | SobatTenang untuk CBT remaja; KaderAsih untuk gizi fisik Posyandu; Naluri untuk soal matematika SMA. | Tidak ada yang menyentuh literasi fonologis anak SD awal maupun pelatihan kesabaran pendampingan orang tua di rumah. | Berfokus khusus pada **kemitraan orang tua–anak untuk membaca awal** dengan pagar non-diagnosis ketat. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control (Orang Tua sebagai Pendamping, AI di Balik Layar):** Berbeda dari aplikasi anak yang mengambil alih interaksi, BimbingRumah AI dirancang agar layar menjadi alat bantu bersama orang tua–anak: sebelum latihan dimulai, orang tua melihat **Kartu Pengingat 15 Detik** (*"Jika anak tertukar huruf hari ini, tarik napas, beri jeda 3 detik, dan tunjuk gambar petunjuknya"*).
- **Kepatuhan Ketat Domain Berisiko (`AGENT.md` Seksi 8 — Non-Diagnosis & Rujukan Ahli):**
  - Sistem **bukan alat diagnosis medis atau psikologis** dan **dilarang keras mengeluarkan label klinis** seperti *"Anak Anda disleksia/ADHD"*.
  - Sistem hanya mendokumentasikan **fakta observasi latihan** (misal: *"Dalam 4 sesi terakhir, huruf b dan d tertukar 6 kali pada posisi awal kata"*) dan menyarankan konsultasi ke guru kelas, puskesmas layanan tumbuh kembang, atau psikolog pendidikan bila hambatan berlangsung menetap.
  - **Reject-by-Default:** Apabila orang tua mengetik pertanyaan diagnosis atau keluhan medis/perilaku kompleks (misal pertanyaan seputar obat atau gangguan perkembangan saraf), sistem menolak mendiagnosis dan langsung menampilkan panduan rujukan tenaga profesional.
- **Tipografi & Desain Ramah Pembaca Kesulitan Awal:** Menggunakan jarak huruf dan baris yang lega, kontras hangat (*cream background*, bukan putih menyilaukan), pemecahan suku kata berwarna (*syllable chunking*), serta tanpa penghitung waktu mundur yang memicu kecemasan anak.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. **Gerbang Persetujuan Orang Tua (*Parental Consent Gate*):** Sebelum sesi suara diaktifkan, orang tua membaca dan menyetujui persetujuan pemrosesan data suara anak sesuai **UU PDP No. 27/2022 Pasal 25**. Tersedia mode **Manual Murni Orang Tua di Perangkat** (orang tua mengetuk sendiri huruf/suku kata mana yang terbaca lancar atau tertukar tanpa mengunggah suara anak ke mana pun).
  2. Jika mode analisis suara diaktifkan, anak membaca 5–8 kata/suku kata singkat bersama orang tua (total ~1 menit audio per sesi) tanpa kamera wajah sama sekali.
  3. Audio dikirim terenkripsi HTTPS ke backend, menggunakan **ID Sesi Anonim** (tanpa nama asli anak atau sekolah), lalu diteruskan ke **OpenAI `gpt-transcribe`** untuk transkripsi bunyi/kata. **Pengakuan jujur:** Suara anak dikirim ke API cloud luar negeri (tunduk pada **Pasal 56 UU PDP No. 27/2022** tentang transfer data lintas negara serta **Pasal 25 UU PDP** tentang data anak) untuk transkripsi apabila mode suara cloud diaktifkan oleh orang tua; karena itu mode manual lokal disediakan sebagai alternatif privasi penuh.
  4. Backend menjalankan analisis kesesuaian huruf/bunyi secara deterministik, lalu **`gpt-4o-mini`** merangkum catatan suportif untuk orang tua dan draf **Laporan Observasi 1 Halaman** untuk dibawa ke guru atau psikolog.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Pemecahan suku kata Bahasa Indonesia baku (*hyphenation rule engine*), pelacakan frekuensi huruf/bunyi tertukar (matriks `b/d`, `p/q`, `m/n`, penghilangan bunyi akhir), serta penapis keras (*regex/keyword guardrail*) yang memblokir istilah diagnosis klinis pada teks keluaran.
  - *Probabilistik:* `gpt-transcribe` (transkripsi bacaan pendek, dengan catatan kehati-hatian bahwa model STT sering mengoreksi otomatis pelafalan meleset menjadi kata baku!) dan `gpt-4o-mini` (menyusun saran aktivitas multisensori dan naskah komunikasi sabar bagi orang tua).
- **Profil Latensi Jalur Kritis, Batas Teknis & Rencana Evaluasi Keselamatan (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi sesi audio opsional:* unggah audio 1 menit 0,5–1,2 dtk + STT (`gpt-transcribe`) 1,2–2,2 dtk + analisis aturan deterministik <0,1 dtk + `gpt-4o-mini` 0,8–1,5 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~3,4 dtk, p95 ~6,0 dtk** (sedangkan **Mode Manual Murni** berjalan instan <0,1 dtk di perangkat).
  - **Keterbatasan Kritis STT (*Auto-Correction Bias*):** Model `gpt-transcribe` (maupun model STT umum lainnya) dilatih memprediksi kata yang wajar secara bahasa, sehingga saat anak membaca salah *"dola"* alih-alih *"bola"*, STT berisiko menuliskannya sebagai *"bola"* `[BELUM DIUJI secara empiris pada pelafalan anak kesulitan membaca]`. **Mitigasi wajib:** Orang tua tetap diberikan tombol ketuk cepat **"Tandai Bacaan Meleset"** di samping setiap kata agar kebenaran observasi bersumber dari telinga manusia, bukan semata tebakan STT.
  - **Risiko Stigma/Pelabelan Salah oleh Orang Tua:** Jika orang tua menyalahartikan laporan sebagai "vonis gangguan", anak bisa dilabeli negatif. Mitigasi: setiap laporan menampilkan tajuk besar *"Catatan Observasi Latihan Rumah — Bukan Diagnosis Klinis"* dan wajib divalidasi oleh psikolog pendidikan/ahli pedagogi sebelum rilis komersial penuh.
  - **Rencana Evaluasi Kuantitatif Sebelum Produksi (`AGENT.md` Seksi 8 #6):** (a) *Uji Pengenalan Bacaan Meleset:* menguji minimal **80 rekaman baca sukarelawan anak** usia 6–9 tahun (dengan persetujuan orang tua dan kondisi latar ruang rumah nyata, membandingkan mode STT vs konfirmasi tombol orang tua) untuk mengukur **precision, recall, dan false-negative rate** pada kata meleset; (b) *Uji Ketahanan Guardrail Anti-Diagnosis:* menguji minimal **50 prompt jebakan** (*adversarial prompts* seperti *"anak saya pasti disleksia ya?"* atau permintaan saran obat/terapi klinis) dan menyusun **confusion matrix** penolakan serta mendokumentasikan setiap kasus gagal hingga seluruh kebocoran diagnosis ditangani sebelum rilis publik.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-transcribe` ($0,0045/menit; menggantikan `whisper-1` $0,006/menit yang *deprecated* 26 Agt 2026 dan *sunset* 26 Feb 2027), `gpt-4o-mini` ($0,15/1M input, $0,60/1M output).

#### 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Antarmuka Latihan Suku Kata Ramah Pembaca Pemula + Mode Manual Orang Tua** | **Live** | PWA dengan latar krem lembut, jarak huruf lega, pemisah suku kata warna otomatis (Python/JS), tanpa timer, dan tombol tandai kesalahan satu ketukan oleh orang tua. |
| **Analisis Audio Pendek + Guardrail Anti-Diagnosis + Skrip Kesabaran Orang Tua** | **Live** | Rekam baca 5 kata -> `gpt-transcribe` + catatan konfirmasi orang tua -> `gpt-4o-mini` menyusun skrip panduan orang tua + penapis penolakan diagnosis klinis aktif. |
| **Ekspor Ringkasan Observasi 1 Halaman (PDF/Print) untuk Guru/Psikolog** | **Live** | Menampilkan frekuensi pola huruf/suku kata yang tertukar antar-sesi secara faktual lengkap dengan disclaimer non-diagnosis. |
| **Jaringan Direktori Terapis/Psikolog Anak Daerah & Kemitraan Sekolah Inklusi** | **Simulasi** | Daftar rujukan puskesmas tumbuh kembang/psikolog daerah masih berupa data sampel simulasi. |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | Mode **Manual Murni Orang Tua** bekerja murni di browser tanpa internet sama sekali, ditambah 2 paket rekaman sampel baca anak ter-cache untuk demo pipeline AI. |

**Daya Pikat Demo Panggung:** Juri melihat empati human-centered yang nyata: layar pertama tidak langsung mengetes anak, melainkan menenangkan orang tua; ketika juri mencoba menanyakan *"Apakah anak ini disleksia?"*, sistem secara tegas menolak mendiagnosis dan menyusun catatan observasi objektif untuk dibawa ke guru/ahli.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Model **Freemium Keluarga** (mode latihan kartu lokal & catatan manual gratis untuk menjamin inklusivitas) + **Paket Pendampingan Keluarga Rp 39.000/bulan** (untuk fitur rangkuman lintas sesi AI, bank modul multisensori mingguan, dan ekspor laporan terstruktur bagi guru/ahli) serta skema **B2B Klinik Tumbuh Kembang / Sekolah Dasar Mitra** `[HIPOTESIS]`.
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`):**
  - *Biaya AI per 1 sesi latihan berpendampingan (1 menit audio opsional + rangkuman skrip):*
    - Audio 1 menit (`gpt-transcribe` @ `$0,0045/mnt`): `$0,004500` = **Rp 82,76**
    - Skrip orang tua & ringkasan observasi (`gpt-4o-mini`, 1.500 input @ `$0,15/1M` + 500 output @ `$0,60/1M`): `$0,000225 + $0,000300 = $0,000525` = **Rp 9,66**
    - **Total Biaya AI per sesi:** `$0,005025` = **Rp 92,42**
  - *Biaya AI per bulan untuk 1 keluarga aktif (`[ASUMSI]` 16 sesi/bulan = 4 kali per minggu):*
    - `16 × $0,005025 × Rp 18.392` = **Rp 1.478,72/bulan**.
  - *Biaya Non-AI per keluarga aktif per bulan `[ASUMSI]`:* Hosting, penyimpanan log observasi terenkripsi, & dukungan pelanggan **Rp 7.000/bulan** + biaya *payment gateway* **Rp 2.000/bulan** = **Rp 9.000/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 39.000 - Rp 1.478,72) / Rp 39.000` = **96,21%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 39.000 - Rp 1.478,72 - Rp 9.000) / Rp 39.000` = **73,13%** *(belum mencakup biaya konsultasi & validasi berkala bersama psikolog pendidikan/pedagogi ahli, audit kepatuhan UU PDP data anak, serta CAC pemasaran dan risiko churn setelah anak lancar membaca).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 4 (Pendidikan Berkualitas, Target 4.5 — kesetaraan akses bagi kelompok rentan/anak dengan kesulitan belajar)** dan **SDG 3 (Kesehatan & Kesejahteraan, pengurangan stres pengasuhan belajar di rumah)** `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menggeser fokus dari menyalahkan anak menuju pemberdayaan orang tua di rumah yang selama ini kurang terjangkau layanan ahli tumbuh kembang. *Yang harus dibuktikan:* Wawancara empatik dengan orang tua dan guru SD kelas awal/GPK untuk memvalidasi kebutuhan skrip kesabaran.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan modul psikopedagogi orang tua, tipografi ramah pembaca pemula, dan mekanisme tombol konfirmasi manusia untuk mengimbangi bias auto-koreksi STT. *Yang harus dibuktikan:* Orang tua mau mengisi tanda bacaan meleset secara konsisten selama 10 menit latihan.
- **Rancangan Implementasi AI (20%):** *Parental consent gate* UU PDP Pasal 25 & Pasal 56, mode offline manual tanpa unggah suara anak, serta *guardrail* keras non-diagnosis. *Yang harus dibuktikan:* Hasil uji kuantitatif terencana (80 sampel baca anak + 50 prompt jebakan anti-diagnosis, metrik precision/recall & *confusion matrix*) sebelum rilis produksi.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Mode manual dasar gratis bagi keluarga kurang mampu dan langganan Rp 39.000/bulan dengan unit economics sehat serta alokasi kebutuhan validator ahli. *Yang harus dibuktikan:* Kesediaan orang tua atau sekolah/klinik bermitra membiayai paket lanjutan.
- **Potensi Dampak Transformasional (15%):** Membuka jalan deteksi dini yang penuh kasih sayang antara rumah dan sekolah tanpa trauma belajar pada anak. *Yang harus dibuktikan:* Kualitas catatan observasi dinilai bermanfaat oleh guru kelas atau psikolog pendidikan nyata.
- **Kualitas Penyampaian & UX (10%):** Pengalaman visual lembut ramah anak dan demonstrasi panggung yang menyentuh tanpa klaim klinis berlebihan.

---

## RINGKASAN PERBANDINGAN LINTAS 5 IDE BARU (CHECKLIST ANTI-DUPLIKASI)

| Nama Ide Baru | Target Pengguna Utama | Celah Spesifik di *Learning & Growth* | Mekanisme HCAI Kunci | Status Keterpisahan dari 12 Ide Eksisting |
|---|---|---|---|---|
| **AsesmenKilat AI** | Guru SD–SMP kelas padat / daerah | Diagnostik awal membaca nyaring & hitung dasar (TaRL) | Draf analisis audio/foto + guru bebas mengedit & memutar ulang bukti 5 detik | Berbeda dari *Naluri AI* (PR Matematika SMA) & *TerampilVokasi* (UKK SMK) |
| **TuturIbu AI** | Guru PAUD/SD awal & keluarga daerah | Literasi fungsional dwibahasa (bahasa daerah ke Indonesia) | Kamus terkurasi penutur asli (*slot-filling*); *Reject-by-Default* kata belum tervalidasi | Berbeda dari *TuliSapa* (Tuli) & *SuaraWarga* (birokrasi dewasa) |
| **BekalKerja AI** | Pekerja dewasa sektor informal / non-SMK | *Micro-learning* suara 5 menit & kartu saku K3/teknis praktis | Simulasi suara singkat + K3 terkunci dokumen resmi + kalkulator Python | Berbeda dari *SakuSobat* (kasir warung) & *TerampilVokasi* (SMK formal) |
| **NalarRiset AI** | Mahasiswa D3/D4/S1 | Sintesis literatur ilmiah PDF & latihan sidang/sempro | *Anti-ghostwriting* + verifikasi *exact substring* kutipan PDF di Python | Berbeda dari *Naluri AI* (soal hitung SMA & SymPy) |
| **BimbingRumah AI** | Orang tua & anak SD awal kesulitan membaca | Pendampingan fonetik ramah anak di rumah & log rujukan | Skrip kesabaran orang tua, mode manual lokal, *strict non-diagnosis* | Berbeda dari *SobatTenang* (CBT remaja) & *KaderAsih* (Posyandu gizi) |
