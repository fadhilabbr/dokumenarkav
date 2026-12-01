# RENCANA PROYEK HACKVIDIA 11.0 — SUBTEMA 4: AI FOR LEARNING & SELF-GROWTH
# NALURI AI (SocratesSiswa)
### *Socratic Human-in-the-Loop AI Learning Mentor yang Menumbuhkan Daya Nalar Kritis, Metakognisi, dan Penguasaan Konsep Pelajar Indonesia di Era Kecerdasan Buatan*

---

## DAFTAR ISI
1. [Executive Summary & Ringkasan Eksekutif](#1-executive-summary--ringkasan-eksekutif)
2. [Perumusan Masalah & Konteks Empati Human-Centered](#2-perumusan-masalah--konteks-empati-human-centered)
   - 2.1 Realitas Krisis Pembelajaran & Ancaman "Atrofi Kognitif" di Indonesia
   - 2.2 Evaluasi Kritis Solusi EdTech Konvensional dan AI Generatif Umum
   - 2.3 Analisis Akar Masalah (Root-Cause Analysis & 5-Whys)
   - 2.4 Persona Pengguna Human-Centered (Siswa, Guru, Orang Tua)
3. [Konsep Solusi & Nilai Keunikan (USP, Unfair Advantage, Positioning)](#3-konsep-solusi--nilai-keunikan-usp-unfair-advantage-positioning)
   - 3.1 Visi Solusi: AI sebagai Cognitive Mirror & Pedagogical Scaffolding
   - 3.2 Unique Selling Proposition (USP) & Differentiator Kunci
   - 3.3 Moat Pertahanan & Keunggulan Kompetitif
   - 3.4 Matriks Posisi Kompetitif terhadap Solusi Eksisting
4. [Fitur Utama & Paradigma Interaksi Human-AI](#4-fitur-utama--paradigma-interaksi-human-ai)
   - 4.1 Paradigma Human-Centered AI: High Automation + High Human Agency
   - 4.2 Fitur 1: Multimodal Vision Scratchpad & Misconception Diagnostic
   - 4.3 Fitur 2: Socratic Scaffolding & Tiered Inquiry Engine (Anti-Cheating)
   - 4.4 Fitur 3: Indonesian Contextual Analogies Engine
   - 4.5 Fitur 4: Teacher Copilot & Class Misconception Heatmap
   - 4.6 Fitur 5: Antarmuka Aksesibilitas Ramah Disleksia & Text-to-Speech
5. [Arsitektur Teknis AI yang Realistis & Aliran Data (Data Flow Trace)](#5-arsitektur-teknis-ai-yang-realistis--aliran-data-data-flow-trace)
   - 5.1 Pemilihan Model & API Pihak Ketiga
   - 5.2 End-to-End Data Pipeline & Data Flow Trace Transparan
   - 5.3 Prompt Engineering, Structured Outputs (Pydantic Schema) & Batasan Nalar
   - 5.4 Anggaran Latensi & Profil Performa Sistem
   - 5.5 Analisis Unit Economics & Struktur Biaya Riil (IDR)
   - 5.6 Strategi Ketahanan Jaringan Rendah & Fallback Offline
6. [Aspek Etika, Privasi Data & Kepatuhan Regulasi](#6-aspek-etika-privasi-data--kepatuhan-regulasi)
   - 6.1 Kepatuhan UU No. 27 Tahun 2022 (UU PDP) & Perlindungan Data Anak
   - 6.2 Pipeline Sanitasi PII Klien & Penyamaran Identitas
   - 6.3 Verifikasi Deterministik Non-LLM (SymPy Math Grounding)
   - 6.4 Mitigasi Ketergantungan Parasosial & Protokol Kesejahteraan Siswa
7. [Matriks Keselarasan terhadap Kriteria Penilaian Hackvidia 11.0](#7-matriks-keselarasan-terhadap-kriteria-penilaian-hackvidia-110)
8. [Ringkasan Eksekusi Deliverable Preliminary & Kesiapan 24-Hour Final Stage ITB](#8-ringkasan-eksekusi-deliverable-preliminary--kesiapan-24-hour-final-stage-itb)
   - 8.1 Deliverable 1: Lean Canvas 9 Blok Komprehensif
   - 8.2 Deliverable 2: Cetak Biru Struktur Proposal
   - 8.3 Deliverable 3: Spesifikasi Wireframe Low-Fidelity (6 Layar Utama)
   - 8.4 Deliverable 4: Kerangka Naskah Video Pitch 5 Menit
   - 8.5 Taksonomi Pemisahan Cakupan Hackathon 24 Jam di ITB
   - 8.6 Rencana Pembagian Kerja 24 Jam Final Stage

---

## 1. Executive Summary & Ringkasan Eksekutif

Kehadiran kecerdasan buatan generatif (Generative AI) memicu dilema mendasar dalam dunia pendidikan. Di satu sisi, teknologi ini membuka akses informasi yang luas; namun di sisi lain, aplikasi penjawab soal instan (seperti pemindai PR berbasis AI dan chatbot umum) kerap diperlakukan sebagai "mesin contek otomatis". Siswa yang menghadapi soal sains atau matematika cenderung tergoda untuk memotret pertanyaan dan menyalin langkah penyelesaian akhir tanpa mencerna logikanya. Fenomena ini memicu kekhawatiran terjadinya **atrofi kognitif (*cognitive atrophy*)** atau ketergantungan kognitif berlebih (*cognitive offloading*), di mana tugas rumah diselesaikan dengan nilai sempurna namun siswa mengalami kesulitan saat menghadapi ujian bernalar kritis terstandarisasi seperti UTBK-SNBT maupun asesmen literasi-numerasi nasional.

Menjawab tema sentral Hackvidia 11.0, **"Human-Centered Engineering in the AI Era"**, proposal ini mengajukan **Naluri AI (SocratesSiswa)**—sebuah platform pendamping belajar (*pedagogical mentor*) berbasis **Human-in-the-Loop AI** yang membalik paradigma penyalinan pasif menjadi inkuiri aktif. **Naluri AI dirancang secara sistemik untuk menolak memberikan jawaban akhir secara instan**. Sebaliknya, sistem ini berperan sebagai *Socratic Cognitive Mirror*:
1. **Analisis Coretan Tangan (*Scratchpad Diagnostics*)**: Membaca foto teks soal sekaligus coretan pensil pengerjaan siswa menggunakan Vision AI untuk mendeteksi secara tepat baris letak miskonsepsi (*line of misconception*).
2. **Bimbingan Inkuiri Sokrates Bertingkat**: Menuntun alur berpikir siswa melalui pertanyaan pemantik berjenjang dan analogi kontekstual nusantara (misal: gerobak pedagang, transportasi umum, atau interaksi pasar) hingga siswa mencapai momen penemuan mandiri (*The "Aha!" Moment*).
3. **Pemberdayaan Guru Sekolah (*Class Misconception Heatmap*)**: Mengagregasi data pola kesalahan nalar kelas secara anonim guna membantu guru Kurikulum Merdeka merancang intervensi tatap muka yang terarah di sekolah.

Arsitektur Naluri AI memadukan komponen pihak ketiga yang matang dan berbiaya efisien: **Google Gemini 1.5 Flash Vision** untuk ekstraksi OCR soal dan coretan tangan, **OpenAI GPT-4o-mini** (dengan *Structured JSON Outputs* berbasis Pydantic dan batasan pedagogis ketat), pustaka aljabar simbolik deterministik **SymPy** untuk validasi matematika aljabar secara komputasi eksak, basis pengetahuan tersemat **ChromaDB** untuk penyelarasan dengan capaian pembelajaran Kurikulum Merdeka Kemendikbudristek, serta **Edge-TTS** untuk prototipe instruksi suara ramah.

Dengan biaya token AI sekitar **~Rp 11,86 per sesi belajar penuh (1 soal bertingkat)**, Naluri AI memiliki struktur biaya yang memungkinkan model berlangganan terjangkau (Rp 25.000/bulan) dengan estimasi *Gross Margin* operasional riil berkisar antara **71% – 76%** setelah memperhitungkan biaya *payment gateway*, komputasi server, dan penyimpanan data. Sistem dirancang selaras dengan **UU Pelindungan Data Pribadi No. 27/2022 (UU PDP)**, khususnya ketentuan data anak (Pasal 25), melalui gerbang persetujuan orang tua (*parental consent gate*) dan sanitasi data pribadi pada lembar kerja siswa. Naluri AI memposisikan teknologi bukan sebagai pengganti proses berpikir manusia, melainkan sebagai penopang (*scaffolding*) martabat akal budi generasi muda Indonesia.

---

## 2. Perumusan Masalah & Konteks Empati Human-Centered

### 2.1 Realitas Krisis Pembelajaran & Ancaman "Atrofi Kognitif" di Indonesia
Indonesia menghadapi tantangan literasi dan numerasi yang terdokumentasi dalam evaluasi pendidikan internasional dan nasional:
- **Hasil PISA 2022**: Laporan resmi OECD (*PISA 2022 Results*, dirilis Desember 2023) menunjukkan skor Indonesia berada pada kuartil bawah: Matematika 366 (rata-rata OECD: 472), Membaca 359 (rata-rata OECD: 476), dan Sains 383 (rata-rata OECD: 485) [TERVERIFIKASI, OECD 2023]. Sekitar **82% siswa usia 15 tahun di Indonesia tidak mencapai tingkat kemahiran minimum (Level 2) dalam literasi matematika** [TERVERIFIKASI, OECD 2023].
- **Fenomena Ketergantungan Alat Bantu AI (*Cognitive Offloading*)**: Berbagai publikasi mutakhir di bidang psikologi kognitif dan pendidikan (misal: riset mengenai dampak LLM pada pemecahan masalah matematika siswa) menggarisbawahi bahwa ketersediaan kunci jawaban instan mengurangi kedalaman pemrosesan informasi (*depth of processing*). Siswa cenderung mengalihdayakan (*offload*) usaha kognitif ke mesin tanpa melatih metakognisi—yaitu kemampuan memantau dan mengevaluasi alur logikanya sendiri [HIPOTESIS AWAL & ASUMSI PERILAKU SISWA].
- **Tantangan Implementasi Kurikulum Merdeka**: Kurikulum Merdeka mendorong pembelajaran berbasis inkuiri dan kemampuan bernalar tingkat tinggi (HOTS). Namun, rasio murid-guru yang padat di kelas (sering kali 30–36 siswa per rombongan belajar) membatasi kapasitas guru untuk memberikan umpan balik individual satu per satu saat siswa mengalami kebuntuan pengerjaan tugas di rumah.

### 2.2 Evaluasi Kritis Solusi EdTech Konvensional dan AI Generatif Umum

| Solusi yang Tersedia | Mekanisme Utama | Titik Kegagalan Human-Centered |
|---|---|---|
| **Platform EdTech Video Pasif (Arsip Video Pembahasan)** | Video penjelasan materi 10–20 menit dan bank soal pilihan ganda. | Bersifat satu arah. Saat siswa buntu pada baris perhitungan tertentu di tengah malam, menonton video panjang memicu kelelahan visual dan tidak menjawab letak kekeliruan spesifik coretan tangannya. |
| **Aplikasi Pemindai PR Instan (Photomath, CoStudy, Lens)** | Kamera memindai soal $\rightarrow$ menampilkan langkah lengkap dan angka jawaban akhir seketika. | Menghilangkan proses berpikir siswa (*short-circuiting learning*). Siswa hanya menyalin hasil akhir tanpa pemahaman konsep, yang berujung pada kecemasan saat menghadapi ujian tanpa gawai. |
| **Chatbot LLM Umum (ChatGPT / Claude / Gemini Standar)** | Antarmuka prompt terbuka tanpa pagar pedagogis khusus. | Cenderung membeberkan jawaban jika didesak ("Berikan jawabannya sekarang!"), rentan memberikan langkah aljabar yang salah hitung (halusinasi angka), dan menggunakan bahasa yang terlalu akademis bagi siswa sekolah. |

### 2.3 Analisis Akar Masalah (Root-Cause Analysis & 5-Whys)
1. *Mengapa siswa cenderung menyalin kunci jawaban dari AI?* Karena mereka ingin menyelesaikan tugas sekolah tepat waktu dan menghindari rasa malu akibat nilai rendah.
2. *Mengapa mereka tidak berusaha menyelesaikan sendiri hingga tuntas?* Karena saat mengalami kebuntuan di tengah langkah perhitungan, mereka tidak mengetahui di mana letak kekeliruannya.
3. *Mengapa mereka tidak bertanya pada guru atau rekan sebaya?* Karena ada kekhawatiran dianggap lambat menangkap pelajaran di depan teman sekelas, dan guru tidak memiliki waktu melayani tanya-jawab personal di luar jam kerja.
4. *Mengapa buku teks sekolah belum optimal membantu?* Karena buku pelajaran menyajikan contoh soal yang sudah rapi tanpa interaktivitas yang menjembatani intuisi siswa dari konsep abstrak ke fenomena sehari-hari.
5. **Akar Masalah Utama (Root Cause)**: *Ketiadaan lingkungan bimbingan mandiri yang aman secara psikologis (*psychologically safe scaffold*) yang mampu mendiagnosis coretan langkah pengerjaan siswa, menuntun pemikiran mereka secara sabar melalui dialog sokrates, dan menolak memberikan jawaban instan demi menjaga integritas belajar.*

### 2.4 Persona Pengguna Human-Centered

```
+----------------------------------------------------------------------------------------------------+
| [PERSONA HIPOTESIS 1]: BIMA PRATAMA (16 Tahun) — Siswa Kelas 11 SMA, Pejuang SNBT                 |
+----------------------------------------------------------------------------------------------------+
| Profil         : Siswa SMA Negeri di wilayah Jawa Barat, menggunakan ponsel Android entry-level.   |
| Kondisi Belajar: Sedang mempelajari Fisika (Dinamika Gerak) dan Matematika Aljabar; bercita-cita   |
|                 melanjutkan ke perguruan tinggi teknik melalui jalur tes nasional (UTBK-SNBT).     |
| Poin Frustrasi : Sering terhenti saat menyusun diagram gaya bebas atau menyelesaikan operasi        |
|                 aljabar multi-tahap. Merasa resah jika hanya menyalin jawaban dari internet karena |
|                 menyadari saat ujian UTBK ponsel tidak boleh digunakan.                            |
| Kebutuhan      : Bantuan yang menunjukkan baris pengerjaannya yang keliru tanpa langsung memberi   |
|                 tahu angka jawaban akhir.                                                          |
+----------------------------------------------------------------------------------------------------+
```

```
+----------------------------------------------------------------------------------------------------+
| [PERSONA HIPOTESIS 2]: PAK AGUS SUDRAJAT, S.Pd. (42 Tahun) — Guru Matematika SMA                   |
+----------------------------------------------------------------------------------------------------+
| Profil         : Mengajar 5 kelas paralel (total ~175 siswa), mengelola administrasi pembelajaran. |
| Poin Frustrasi : Menjumpai lembar jawaban PR siswa yang seragam persis dengan format keluaran bot  |
|                 AI, namun saat kuis pemahaman konsep di kelas banyak siswa tidak mampu menjawab.   |
| Kebutuhan      : Analitik agregat yang memetakan bab atau konsep apa yang paling sering disalahpahami|
|                 oleh murid-muridnya dalam satu angkatan tanpa harus memeriksa coretan satu per satu|
|                 secara manual hingga larut malam.                                                  |
+----------------------------------------------------------------------------------------------------+
```

```
+----------------------------------------------------------------------------------------------------+
| [PERSONA HIPOTESIS 3]: IBU DEWI KARTIKA (44 Tahun) — Orang Tua Siswa                               |
+----------------------------------------------------------------------------------------------------+
| Profil         : Ibu rumah tangga dengan anggaran pendidikan keluarga yang perlu diatur cermat.    |
| Poin Frustrasi : Biaya bimbingan belajar tatap muka premium (Rp 6.000.000 – Rp 15.000.000/tahun)   |
|                 [ASUMSI] cukup membebani keuangan, sementara belajar mandiri dengan gawai rawan   |
|                 disalahgunakan sekadar untuk menyalin tugas sekolah.                               |
| Kebutuhan      : Solusi pendampingan belajar yang terjangkau, transparan, dan mendorong kemandirian|
|                 berpikir anak.                                                                     |
+----------------------------------------------------------------------------------------------------+
```

---

## 3. Konsep Solusi & Nilai Keunikan (USP, Unfair Advantage, Positioning)

### 3.1 Visi Solusi: AI sebagai Cognitive Mirror & Pedagogical Scaffolding
Naluri AI berlandaskan teori perkembangan kognitif **Zone of Proximal Development (Lev Vygotsky)** dan tradisi dialog inkuiri **Metode Sokrates**. Alih-alih bertindak sebagai kalkulator otomatis, sistem bertindak sebagai penopang kognitif (*scaffold*):

```
+----------------------------------------------------------------------------------------------------+
|                             ALUR DIALOG SOKRATES NALURI AI                                         |
+----------------------------------------------------------------------------------------------------+
|                                                                                                    |
|  [Siswa Memotret Soal & Coretan Pengerjaan di Kertas Buram]                                         |
|                                 │                                                                  |
|                                 ▼                                                                  |
|  [Vision Diagnostic Engine: Ekstraksi OCR Tulisan Tangan via Gemini 1.5 Flash]                     |
|                                 │                                                                  |
|                                 ▼                                                                  |
|  [Deterministic Math Verifier: SymPy Menghitung Langkah Logika Sebenarnya]                         |
|   - Bandingkan langkah siswa vs perhitungan deterministik SymPy                                    |
|   - Isolasi nomor baris spesifik tempat terjadinya kesalahan (misal: Baris 3)                      |
|                                 │                                                                  |
|                                 ▼                                                                  |
|  [Pedagogical Socratic Scaffolding: GPT-4o-mini dengan Batasan Output Pydantic]                    |
|   - SISTEM MENOLAK MEMBEBERKAN JAWABAN AKHIR                                                       |
|   - Mengajukan pertanyaan reflektif bertingkat ke baris kesalahan                                  |
|                                 │                                                                  |
|         ┌───────────────────────┴───────────────────────┐                                          |
|         ▼                                               ▼                                          |
|  [Siswa Masih Kebingungan]                     [Siswa Menemukan Alur Logika]                       |
|   - Berikan analogi kontekstual lokal           - Validasi positif (Growth Mindset)                |
|     (contoh: gerobak pedagang / timbangan)      - Persilakan lanjut ke langkah berikutnya          |
|         │                                               │                                          |
|         └───────────────────────┬───────────────────────┘                                          |
|                                 ▼                                                                  |
|                  ★ THE "AHA!" MOMENT (PENEMUAN MANDIRI) ★                                          |
|             Siswa Menyelesaikan Perhitungan dengan Akal Budinya Sendiri                            |
+----------------------------------------------------------------------------------------------------+
```

### 3.2 Unique Selling Proposition (USP) & Differentiator Kunci
1. **Arsitektur Pembatas Contek Berjenjang (*Multi-Tier Anti-Cheating Scaffolding*)**:
   Prompt sistem dipagari dengan batasan skema JSON ketat yang melarang pengembalian angka akhir. Jika pengguna mendesak meminta jawaban, sistem membelokkan atensi kembali ke langkah penalaran.
2. **Diagnostik Coretan Tangan Buram (*Scratchpad Diagnostics*)**:
   Menganalisis langkah yang sudah ditulis siswa di kertas (bukan hanya teks cetak soal) untuk membedakan apakah kekeliruan berakar dari:
   - Kesalahan komputasi sederhana (*computational slip*),
   - Miskonsepsi rumus/prinsip sains (*conceptual error*), atau
   - Kekeliruan interpretasi premis soal (*premise misinterpretation*).
3. **Mesin Analogi Kontekstual Indonesia**:
   Menyediakan perumpamaan berbasis realitas lokal (misal: konsep debit air dihubungkan dengan pengisian bak penampungan air wudhu atau tandon rumah; konsep massa jenis dihubungkan dengan santan kelapa yang mengapung di kuah gulai).
4. **Teacher-in-the-Loop Misconception Heatmap**:
   Mengubah interaksi belajar malam siswa menjadi wawasan agregat anonim bagi guru di sekolah mengenai topik mana yang memerlukan penekanan ulang saat tatap muka.

### 3.3 Moat Pertahanan & Keunggulan Kompetitif
- **Taksonomi Pola Miskonsepsi Kurikulum Nasional**: Repositori pola kekeliruan berpikir yang sering terjadi pada topik sains dan matematika tingkat SMP–SMA di Indonesia.
- **Keselarasan dengan Kepentingan Pendidik**: Aplikasi pemecah soal instan dimusuhi oleh guru karena merusak integritas PR; sebaliknya, Naluri AI dirancang sebagai mitra guru yang mengembalikan fungsi PR sebagai sarana latihan nalar.

### 3.4 Matriks Posisi Kompetitif terhadap Solusi Eksisting

| Dimensi Evaluasi | Photomath / CoStudy | ChatGPT Standar | Bimbingan Belajar Komersial | **Naluri AI (Solusi Ini)** |
|---|:---:|:---:|:---:|:---:|
| **Pemberian Jawaban Akhir** | Ya, instan | Ya, jika diminta | Diberikan di sesi pembahasan | **Dilarang (Hanya Panduan Bertingkat)** |
| **Analisis Coretan Tangan** | Terbatas (hanya rumus cetak) | Tergantung deskripsi prompt | Diperiksa manual jika les privat | **Deteksi Baris Kekeliruan Coretan** |
| **Validasi Matematika Simbolik** | Algoritma internal terbatas | Probabilistik (rentan salah hitung) | Guru manusia | **Deterministik via SymPy Engine** |
| **Integrasi Guru Sekolah** | Tidak ada | Tidak ada | Terpisah dari sekolah formal | **Class Misconception Heatmap** |
| **Biaya Pengguna** | Freemium / Rp 70.000+/bln [ASUMSI] | Gratis / $20/bln (Plus) | Rp 500rb – Rp 1,5 jt/bln [ASUMSI] | **Freemium / Rp 25.000/bln [ASUMSI]** |

---

## 4. Fitur Utama & Paradigma Interaksi Human-AI

### 4.1 Paradigma Human-Centered AI: High Automation + High Human Agency
Mengacu pada kerangka kerja Human-Centered AI (HCAI), sistem dirancang untuk memberikan otomasi tinggi pada diagnostik teknis tanpa merampas agensi kognitif siswa:
- **Otomasi Mesin**: Membaca foto, mengekstrak simbol LaTeX, memvalidasi perhitungan langkah demi langkah melalui SymPy dalam waktu < 1,5 detik.
- **Agensi Manusia**: Siswa tetap memegang kendali atas proses berpikirnya. Siswa harus merumuskan hipotesis perbaikan, menguji ulang coretannya di kertas, dan menyimpulkan hasil perhitungannya sendiri.

### 4.2 Fitur 1: Multimodal Vision Scratchpad & Misconception Diagnostic
- **Alur Masukan**: Siswa mengambil foto soal bersanding dengan coretan kertas buram pengerjaannya melalui antarmuka web/mobile.
- **Isolasi Baris Kekeliruan**:
  - *Contoh Kasus*: Pada penyelesaian persamaan $2(x + 3) = 14$, siswa menuliskan langkah:
    - Baris 1: $2x + 3 = 14$ (Siswa lupa mengalikan angka 2 dengan 3 pada sifat distributif).
    - Baris 2: $2x = 11 \rightarrow x = 5,5$.
  - *Diagnosis Mesin*: SymPy mendeteksi bahwa langkah transisi dari persamaan awal ke Baris 1 tidak ekuivalen secara aljabar. Sistem mengidentifikasi Baris 1 sebagai titik kekeliruan sifat distributif.

### 4.3 Fitur 2: Socratic Scaffolding & Tiered Inquiry Engine
Interaksi dibangun bertahap melalui tangga pendampingan pedagogis:
- **Tingkat 1 (Petunjuk Sorot / Spotlight)**:
  *"Coba amati kembali langkah pertamamu saat membuka tanda kurung pada $2(x + 3)$. Bilangan 2 di depan kurung harus dikalikan ke suku mana saja?"*
- **Tingkat 2 (Konseptual)**:
  Jika siswa masih ragu: *"Ingat kembali sifat distributif perkalian: jika ada $a(b + c)$, hasilnya adalah $a \times b + a \times c$. Bagaimana penerapannya pada soalmu?"*
- **Tingkat 3 (Analogi Keseharian)**:
  Jika siswa mengalami kebuntuan: *"Bayangkan kamu membeli 2 paket makanan ringan, di mana tiap paket berisi 1 roti dan 3 permen. Berapa total roti dan total permen yang kamu miliki?"*
- **Tingkat 4 (Konfirmasi Perhitungan Siswa)**:
  Siswa menjawab: *"Oh, 2 roti dan 6 permen ya Kak! Berarti harusnya $2x + 6 = 14$!"*. AI memberikan umpan balik penguatan: *"Tepat sekali! Sekarang kamu sudah menemukan baris perbaikannya. Lanjutkan mencari nilai $x$ dari persamaan tersebut!"*

### 4.4 Fitur 3: Indonesian Contextual Analogies Engine
Modul analogi kontekstual yang menghubungkan prinsip sains abstrak dengan pengalaman sehari-hari masyarakat Indonesia:
- **Fisika (Tekanan Hidrostatis)**: Mengaitkan kedalaman menyelam nelayan tradisional pencari mutiara dengan tekanan air di gendang telinga.
- **Kimia (Laju Reaksi & Luas Permukaan)**: Mengapa bumbu dapur yang diulek halus lebih cepat meresap ke masakan gulai dibanding potongan bumbu utuh.
- **Matematika (KPK dan FPB)**: Jadwal ronda malam bersama warga desa atau pertemuan rute mikrolet di persimpangan jalan.

### 4.5 Fitur 4: Teacher Copilot & Class Misconception Heatmap
- Dasbor analitik berbasis web untuk guru mata pelajaran di sekolah.
- Menampilkan pemetaan topik yang memicu kekeliruan nalar dalam skala kelas (misal: "68% siswa kelas 11-B mengalami miskonsepsi pada aturan penentuan arah gaya gesek statis").
- Menyediakan opsi pembuatan 2–3 butir soal pemantik diskusi kelas untuk mengklarifikasi miskonsepsi tersebut pada pertemuan tatap muka berikutnya.

### 4.6 Fitur 5: Antarmuka Aksesibilitas Ramah Disleksia & Text-to-Speech
- **Opsi Tipografi Aksesibel**: Mendukung jenis huruf *OpenDyslexic*, pengaturan spasi antar-baris adaptif, dan latar belakang berwarna pastel lembut untuk mengurangi beban visual.
- **Sintesis Audio (TTS)**: Tombol pemutar audio untuk mendengarkan pertanyaan panduan sokrates secara lisan dengan intonasi hangat dan ramah.

---

## 5. Arsitektur Teknis AI yang Realistis & Aliran Data (Data Flow Trace)

### 5.1 Pemilihan Model & API Pihak Ketiga

| Komponen Sistem | Teknologi / API Pihak Ketiga | Parameter & Alasan Teknis | Status & Batasan |
|---|---|---|---|
| **OCR & Vision Scratchpad** | `Google Gemini 1.5 Flash Vision` | Ekstraksi teks cetak soal dan simbol matematika tulisan tangan; biaya token: $0,075/1M token input | Disediakan resmi via Google AI Studio API; mendukung multi-turn image context. |
| **Socratic Reasoning Engine** | `OpenAI GPT-4o-mini` | Menghasilkan pertanyaan inkuiri terarah dengan *Structured Outputs* (JSON Schema via Pydantic) | Biaya resmi: $0,15/1M input token, $0,60/1M output token (November 2024). |
| **Verifikator Deterministik** | Python `SymPy` (Native Library) | Menghitung langkah matematika secara aljabar eksak dan terverifikasi | Berjalan lokal pada server Python, deterministik non-LLM, latensi < 25 ms. |
| **Kurikulum Knowledge RAG** | `ChromaDB` (In-Process) + `BAAI/bge-m3` | Menyimpan potongan silabus dan konsep resmi Kurikulum Merdeka Kemendikbudristek | Berjalan lokal di server backend, pencarian hibrida dense + BM25. |
| **Sintesis Audio (TTS)** | Microsoft Edge-TTS (Tahap Prototipe) | Suara berbahasa Indonesia ramah (`id-ID-GadisNeural` / `id-ID-ArdiNeural`) | **Catatan Lisensi**: Endpoint eksperimental untuk demonstrasi kompetisi; roadmap komersial mengalokasikan anggaran Azure Cognitive Speech ($16/1M karakter) [ASUMSI]. |

### 5.2 End-to-End Data Pipeline & Data Flow Trace Transparan

Sesuai ketentuan **UU PDP No. 27 Tahun 2022 Pasal 25** (Data Anak di Bawah Umur), aliran data ditelusuri secara jujur dari perangkat ke komputasi pihak ketiga:

```
[Siswa Mengambil Foto Lembar PR & Coretan Kertas]
                │
                ▼
   [Client-Side Preprocessing di Browser]
   1. Kompresi gambar ke WebP (Resolusi optimal 1024x1024)
   2. Auto-Crop / Blur Header Identitas (Memburamkan area nama & sekolah)
      *CATATAN TEKNIS*: Fitur deteksi otomatis header kertas pada kamera
      ponsel murah masih berstatus [BELUM DIUJI] di berbagai variasi cahaya;
      sistem menyediakan kotak konfirmasi manual pemotongan gambar oleh siswa.
                │
                ▼
   [Transmisi Jaringan Terenkripsi TLS 1.3]
                │
                ▼
   [Backend FastAPI Server (Container VPS)]
                │
        ┌───────┴───────────────────────────────────────────┐
        │                                                   │
        ▼                                                   ▼
[Google Gemini 1.5 Flash Vision API]               [ChromaDB Local Vector Store]
(Server Google di Cloud Internasional)             (Pencarian konteks materi bab)
*Ekstraksi teks soal & langkah coretan tangan*              │
        │                                                   │
        └───────────────────────┬───────────────────────────┘
                                │
                                ▼
         [Python SymPy Deterministic Aljabar Engine]
         - Verifikasi kebenaran langkah matematika per baris
         - Tetapkan baris letak kekeliruan nalar aljabar
                                │
                                ▼
         [OpenAI GPT-4o-mini (Socratic Prompt Engine)]
         - Input: Konteks SymPy + Teks Siswa + Panduan Anti-Cheat
         - Output: Skema Terstruktur Pydantic
                                │
                                ▼
         [Streaming Respons JSON ke Antarmuka Siswa]
         (Foto asli di memori server langsung dihapus / Zero-Image Retention)
```

**Keterbukaan Transfer Cloud Lintas Negara**:
Pengguna dan orang tua diinformasikan secara transparan bahwa citra soal dikirim ke API kecerdasan buatan Google dan OpenAI yang berlokasi di pusat data internasional untuk proses inferensi sesaat dengan enkripsi transit TLS 1.3, tanpa penggunaan data pengguna untuk pelatihan model publik.

### 5.3 Prompt Engineering, Structured Outputs (Pydantic Schema) & Batasan Nalar

Untuk mencegah model membocorkan jawaban akhir aljabar akibat pancingan siswa (*jailbreak / prompt injection*), respons diwajibkan mematuhi skema deterministik:

```python
from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum

class MisconceptionCategory(str, Enum):
    COMPUTATIONAL_SLIP = "kesalahan_hitung_aritmatika"
    CONCEPTUAL_ERROR = "miskonsepsi_konsep_rumus"
    PREMISE_MISREAD = "salah_baca_informasi_soal"
    CORRECT_STEP = "langkah_sudah_benar"

class SocraticTutorPayload(BaseModel):
    is_step_valid: bool = Field(
        description="Apakah langkah terakhir yang ditulis siswa pada coretan sudah benar?"
    )
    error_line_index: Optional[int] = Field(
        default=None,
        description="Nomor baris pengerjaan siswa yang memuat kekeliruan (1-indexed). Bernilai null jika benar."
    )
    misconception_type: MisconceptionCategory
    socratic_hint_question: str = Field(
        description="Pertanyaan pemantik inkuiri sokrates. DILARANG KERAS MENYEBUTKAN ANGKA ATAU HASIL AKHIR SOAL."
    )
    cultural_analogy: Optional[str] = Field(
        default=None,
        description="Analogi kontekstual Indonesia jika siswa terdeteksi mengalami kebuntuan berulang."
    )
    growth_mindset_feedback: str = Field(
        description="Kalimat afirmasi positif yang menghargai usaha berpikir siswa."
    )
    final_answer_disclosed: bool = Field(
        default=False,
        description="Indikator integritas pedagogis. Wajib selalu bernilai False. Jika True, respons otomatis ditolak sistem."
    )
```

#### Aturan Pengarah Sistem (System Prompt Directives):
```text
[SYSTEM DIRECTIVE: NALURI PEDAGOGICAL SOCRATIC TUTOR]
1. Identitas Anda adalah Naluri AI, kawan belajar yang sabar, hangat, dan komunikatif bagi siswa Indonesia.
2. INTEGRITAS PEDAGOGIS MUTLAK: Jangan pernah memberikan jawaban akhir atau menyalin seluruh baris pengerjaan yang benar, apapun alasan pengguna.
3. Fokuskan setiap respons pada SATU pertanyaan pemantik yang membimbing siswa menyadari letak kekeliruan coretannya sendiri.
4. Gunakan bahasa Indonesia santai namun sopan (kata sapaan: 'kamu' dan 'aku').
5. Jika siswa mengekspresikan keputusasaan mendalam ("aku bodoh", "capek mau menyerah"), hentikan pembahasan soal sejenak dan berikan kata penyemangat empatik.
```

### 5.4 Anggaran Latensi & Profil Performa Sistem

| Tahapan Pemrosesan | Penyedia / Komponen | Latensi Target (p50) | Latensi Batas (p95) |
|---|---|:---:|:---:|
| 1. Kompresi & Pemotongan Citra di Klien | Modul Klien Browser | 60 ms | 120 ms |
| 2. Transmisi Unggah Jaringan Seluler 4G | Jaringan Seluler Indonesia | 220 ms | 450 ms |
| 3. Ekstraksi OCR Tulisan Tangan | Google Gemini 1.5 Flash Vision | 420 ms | 700 ms |
| 4. Verifikasi Deterministik Aljabar | Python SymPy Library | 15 ms | 35 ms |
| 5. Pencarian Konteks RAG Kurikulum | ChromaDB Embedded | 30 ms | 70 ms |
| 6. Generasi Respon Sokrates (TTFT) | OpenAI GPT-4o-mini | 260 ms | 480 ms |
| 7. Sintesis Audio Pemandu (TTS) | Edge-TTS (Streaming Chunk) | 180 ms | 350 ms |
| **Total Waktu Respons Dialog Teks** | **Jalur Ekstraksi Teks + AI** | **~1.005 ms (1,0 s)** | **< 1.855 ms** |
| **Total Waktu Respons Audio Penuh** | **Jalur Multimodal Lengkap** | **~1.185 ms (1,2 s)** | **< 2.205 ms** |

---

### 5.5 Analisis Unit Economics & Struktur Biaya Riil (IDR)

*Asumsi Kurs*: 1 USD = Rp 16.000 IDR (November 2024).

#### A. Rincian Biaya Inferensi Token per Sesi Belajar (1 Soal Matematika/Fisika Rumit):
- 1 Foto soal + coretan pengerjaan dianalisis Gemini 1.5 Flash (~1.000 token input citra):
  $$1.000 \times \frac{\$0,075}{1.000.000} \times 16.000 = \text{Rp } 1,20$$
- Prompt Sistem & Konteks RAG Kurikulum (600 token input):
  $$600 \times \frac{\$0,15}{1.000.000} \times 16.000 = \text{Rp } 1,44$$
- 4 Putaran Dialog Tanya-Jawab GPT-4o-mini (Kumulatif 1.200 token input + 400 token output terstruktur):
  $$\text{Input: } 1.200 \times \frac{\$0,15}{1.000.000} \times 16.000 = \text{Rp } 2,88$$
  $$\text{Output: } 400 \times \frac{\$0,60}{1.000.000} \times 16.000 = \text{Rp } 3,84$$
- Verifikasi SymPy + Edge-TTS Prototipe: Rp 0,00 (Gratis)
- Pro-rata Penyimpanan Sementara & Bandwidth: Rp 2,50
- **Total Biaya Inferensi AI per Sesi Soal**: **Rp 11,86 (~ Rp 12,50 IDR)**.

#### B. Rekalkulasi Gross Margin Operasional Riil (Bukan Sekadar AI Token Margin):
Jika seorang siswa berlangganan paket **Naluri Pro seharga Rp 25.000 per bulan** [ASUMSI TARGET] dan membedah rata-rata 50 soal rumit per bulan:
- Total Biaya AI Token Murni: $50 \times \text{Rp } 11,86 = \text{Rp } 593,\text{-}$ per bulan.
- Jika hanya membandingkan Rp 593 dengan Rp 25.000, margin token memang mencapai 97,6%. Namun, **Gross Margin Operasional Perangkat Lunak Riil** wajib menyertakan seluruh biaya pokok penjualan (COGS):

```
+----------------------------------------------------------------------------------------------------+
| STRUKTUR BIAYA POKOK PENJUALAN (COGS) RIIL BULANAN PER SISWA AKTIF (PAKET Rp 25.000 / BULAN)       |
+-----------------------------------------------------+----------------------------------------------+
| Komponen Biaya Operasional                          | Nilai Realistis per Siswa per Bulan          |
+-----------------------------------------------------+----------------------------------------------+
| Harga Langganan Bulanan (Gross Revenue)             | Rp 25.000                                    |
| Biaya Gerbang Pembayaran (QRIS 0,7% / VA Gateway)   | (Rp 1.800) [Asumsi biaya transaksi agregat] |
| Biaya Token AI Multi-Turn (50 Soal x Rp 11,86)      | (Rp 593)                                     |
| Server Cloud VPS & Basis Data (FastAPI + ChromaDB)  | (Rp 1.500) [Asumsi basis 400 siswa aktif]   |
| Cadangan Lisensi Audio Komersial (Azure Speech TTS) | (Rp 1.800) [Penyisihan lisensi komersial]    |
| Alokasi Penyimpanan Cadangan & Logging Terenkripsi  | (Rp 400)                                     |
+-----------------------------------------------------+----------------------------------------------+
| Total Biaya Pokok Penjualan (COGS) Riil             | Rp 6.093                                     |
| Laba Kotor Sebenarnya (Real Gross Profit)           | Rp 18.907                                    |
| Real Gross Margin (%)                               | ~ 75,6% (Bukan > 97%)                        |
+-----------------------------------------------------+----------------------------------------------+
```

### 5.6 Strategi Ketahanan Jaringan Rendah & Fallback Offline
1. **PWA Offline Shell**: Komponen antarmuka peramban di-cache penuh via Service Worker; siswa tetap dapat membuka kembali rangkuman catatan pemahaman konsep masa lalu meskipun jaringan seluler terputus.
2. **Deterministic Offline Verifier**: Untuk operasi perhitungan dasar aljabar, pustaka JavaScript simbolik lokal di sisi klien dapat memverifikasi ekuivalensi persamaan sederhana tanpa membutuhkan sinyal internet.
3. **Queue-and-Sync**: Jika koneksi terputus saat mengunggah foto soal, data antrean disimpan di IndexedDB lokal dan proses inkuiri dilanjutkan otomatis saat perangkat kembali terhubung.

---

## 6. Aspek Etika, Privasi Data & Kepatuhan Regulasi

### 6.1 Kepatuhan UU No. 27 Tahun 2022 (UU PDP) & Perlindungan Data Anak
Mayoritas pengguna platform ini berada pada rentang usia sekolah menengah (12–18 tahun). Mengacu pada **Pasal 25 UU PDP**:
- **Pemrosesan Data Anak**: Wajib mendapatkan persetujuan dari orang tua atau wali yang sah (*parental explicit consent*).
- **Gerbang Persetujuan Orang Tua (*Parental Consent Gate*)**: Saat pendaftaran pertama, sistem menyediakan tautan konfirmasi ringkas yang dapat dikirimkan siswa ke akun WhatsApp orang tua, memuat penjelasan transparan mengenai tujuan edukatif aplikasi.
- **Prinsip Minimasi Data**: Tidak mewajibkan pengunggahan kartu identitas kependudukan (KTP/KIA) maupun nomor induk kependudukan (NIK).

### 6.2 Pipeline Sanitasi PII Klien & Penyamaran Identitas
Siswa kerap kali menuliskan nama lengkap, nomor absen, nama sekolah, atau nomor kontak di lembar kertas tugas mereka:
- **Deteksi Header Dokumen**: Antarmuka kamera menyertakan kotak panduan batas potong (*bounding crop guide*) agar area nama di pojok atas lembaran tidak ikut terpotret.
- **Penyaring Teks Sensitif (Regex Sanitizer)**: Sebelum teks hasil OCR diteruskan ke mesin sokrates LLM, penyaring regex di server backend menggantikan entitas sensitif (seperti nomor telepon, alamat email, atau nama sekolah) dengan penanda netral `[SISWA_ANONIM]`.

### 6.3 Verifikasi Deterministik Non-LLM (SymPy Math Grounding)
Kelemahan terbesar model bahasa besar dalam domain sains adalah kecenderungan berhalusinasi pada operasi aritmatika bernilai besar atau kalkulasi vektor.
- **Mekanisme Grounding Formal**: Sebelum modul sokrates GPT-4o-mini menghasilkan arahan, sistem menjalankan evaluasi simbolik pada modul Python SymPy untuk menetapkan nilai kebenaran deterministik (*ground truth*). Prompt LLM dipandu dengan fakta terverifikasi dari SymPy sehingga AI tidak menebak-nebak angka perhitungan.

### 6.4 Mitigasi Ketergantungan Parasosial & Protokol Kesejahteraan Siswa
- **Penolakan Antropomorfisme Berlebih**: AI menegaskan identitasnya sebagai mentor belajar perangkat lunak dan menolak berperan sebagai pasangan emosional romantis atau pengganti teman nyata.
- **Protokol Deteksi Frustrasi & Sinyal Bahaya**: Jika terdeteksi kalimat keputusasaan ekstrem atau niat menyakiti diri (*"aku bego banget, mending mati aja"*):
  1. Sistem menghentikan sementara dialog soal akademis.
  2. Menampilkan respons de-eskalasi hangat yang memvalidasi bahwa nilai pelajaran tidak menentukan harga diri manusia.
  3. Memunculkan rujukan bantuan profesional: kontak Guru Bimbingan Konseling (BK) sekolah serta sambungan bebas pulsa **Layanan Sejiwa Kemenkes RI (119 ext 8)**.

---

## 7. Matriks Keselarasan terhadap Kriteria Penilaian Hackvidia 11.0

Dokumen ini disusun untuk memenuhi 6 kriteria utama panduan resmi kompetisi Hackvidia 11.0 dengan bukti teknis obyektif tanpa mencantumkan skor mandiri fiktif:

| Kriteria Penilaian | Implementasi Teknis & Desain Solusi | Mitigasi Keterbatasan Nyata |
|---|---|---|
| **1. Pemahaman Masalah & Relevansi Tema (Bobot 20%)** | Berpijak pada data resmi OECD PISA 2022 (82% siswa di bawah Level 2 matematika) dan fenomena ketergantungan contek AI instan. | Mengakui bahwa faktor keberhasilan belajar juga dipengaruhi oleh motivasi intrinsik siswa dan kualitas pengajaran guru di kelas. |
| **2. Inovasi & Kualitas Solusi (Bobot 20%)** | Paradigma radikal membalik AI pemecah soal menjadi AI pemandu inkuiri sokrates; analisis coretan tangan buram (*scratchpad diagnostics*). | Mengakui bahwa tulisan tangan yang terlampau buram atau tertutup coretan tinta tebal memerlukan input klarifikasi teks manual dari siswa. |
| **3. Rancangan Implementasi AI (Bobot 20%)** | Pipeline hibrida realistis: Gemini 1.5 Flash Vision OCR $\rightarrow$ SymPy deterministik verifier $\rightarrow$ GPT-4o-mini Structured JSON Schema. | Transparan bahwa Edge-TTS merupakan prototipe eksperimental dan telah mencadangkan anggaran Azure Speech untuk operasional komersial. |
| **4. Kelayakan Bisnis (Bobot 15%)** | Menghitung COGS riil (margin kotor realistis ~75%), model B2C freemium terjangkau (Rp 25.000/bln), dan B2B kemitraan sekolah via analitik dasbor guru. | Memperhitungkan biaya gateway pembayaran dan tingkat perpindahan pelanggan (*churn rate*) dalam proyeksi keberlanjutan unit bisnis. |
| **5. Potensi Dampak (Bobot 15%)** | Mendorong metakognisi dan pemahaman konsep sejati, mendukung implementasi asesmen nalar Kurikulum Merdeka dan SDG 4 (Pendidikan Berkualitas). | Evaluasi dampak diukur melalui tingkat keberhasilan penyelesaian mandiri (*Aha-moment rate*), bukan klaim kenaikan nilai ujian yang instan. |
| **6. Kualitas Penyampaian & Kelengkapan (Bobot 10%)** | Dokumen proposal lengkap, alur logika terstruktur, skema Pydantic valid, dan pemisahan cakupan 24 jam yang dapat dipertanggungjawabkan. | Bahasa terukur, bebas dari klaim superlatif ("sempurna", "tanpa risiko", "100% anti-contek"). |

---

## 8. Ringkasan Eksekusi Deliverable Preliminary & Kesiapan 24-Hour Final Stage ITB

### 8.1 Deliverable 1: Lean Canvas 9 Blok Komprehensif

```
+----------------------------------------------------------------------------------------------------------------------------------------+
| LEAN CANVAS: NALURI AI (SOCRATESSISWA)                                                                                                 |
+------------------------------------+------------------------------------+------------------------------------+-------------------------+
| 1. PROBLEM                         | 4. SOLUTION                        | 3. UNIQUE VALUE PROPOSITION        | 9. UNFAIR ADVANTAGE     |
| - Ancaman atrofi kognitif akibat   | - Scratchpad Misconception Diag-   | "Mentor Belajar AI yang Menolak    | - Repositori pola mis-  |
|   penyalinan kunci jawaban AI.     |   nostics dari foto coretan tangan.| Memberikan Jawaban Instan demi     |   konsepsi kurikulum    |
| - Kebuntuan pengerjaan PR di rumah | - Socratic Scaffolding Engine      | Menumbuhkan Nalar Kritis & Pengua- |   nasional (Math & IPA).|
|   tanpa bimbingan sabar 1-on-1.    |   berjenjang (Anti-Cheating).      | saan Konsep Sejati Pelajar Indo-   | - Penerimaan organik    |
| - Keterbatasan waktu guru untuk    | - Teacher Misconception Heatmap    | nesia."                            |   guru sekolah karena   |
|   memeriksa detail nalar 180 siswa.|   Dashboard untuk intervensi kelas.|                                    |   AI mendukung budaya   |
|                                    +------------------------------------+ High-Level Concept:               |   integritas akademik.  |
|                                    | 8. KEY METRICS                     | "Socratic AI Scaffolding yang      +-------------------------+
|                                    | - Aha-Moment Completion Rate       | Disesuaikan dengan Kurikulum Mer-  | 5. CHANNELS             |
|                                    | - Weekly Active Learners (WAU)     | deka & Karakter Budaya Nusantara." | - Komunitas Guru (MGMP, |
|                                    | - Retention Rate Sesi Belajar Mandiri                                  |   PGRI, IGI).           |
|                                    | - Biaya Inferensi per Soal < Rp 15 |                                    | - Kampanye Edukasi SNBT |
|                                    | - Estimasi Gross Margin Riil ~75%  |                                    |   di media sosial.      |
+------------------------------------+------------------------------------+------------------------------------+-------------------------+
| 7. COST STRUCTURE                                                       | 6. REVENUE STREAMS                                           |
| - Biaya Token AI (Gemini Flash OCR + GPT-4o-mini): ~Rp 12,50/sesi.      | - B2C Freemium: Kuota harian gratis 3 soal/hari;             |
| - Biaya Server Backend VPS & Basis Data Vektor: ~$35/bulan [ASUMSI].    |   Paket Naluri Pro Rp 25.000/bulan [ASUMSI TARGET].          |
| - Biaya Gerbang Pembayaran (QRIS/VA): Rp 1.500 – Rp 2.500/transaksi.   | - B2B Sekolah: Lisensi Dasbor Analitik Guru Kelas            |
| - Alokasi Lisensi Komersial Audio Azure Speech TTS: ~Rp 1.800/pengguna. |   Rp 2.000/siswa/bulan [ASUMSI TARGET].                      |
+-------------------------------------------------------------------------+--------------------------------------------------------------+
```

### 8.2 Deliverable 2: Cetak Biru Struktur Proposal
Dokumen proposal babak Preliminary disusun dalam 10 halaman terstruktur:
1. **Halaman 1**: Ringkasan Eksekutif, Identitas Inovasi, & Pernyataan Visi Human-Centered.
2. **Halaman 2**: Analisis Krisis Pembelajaran Nasional, Data Resmi PISA 2022, Risiko Atrofi Kognitif & Persona Empati.
3. **Halaman 3**: Konsep Solusi Naluri AI, Prinsip Socratic Scaffolding & Matriks Diferensiasi Solusi.
4. **Halaman 4**: Arsitektur Sistem Terintegrasi, Pipeline Multimodal Vision ke SymPy Deterministik.
5. **Halaman 5**: Rancangan Implementasi AI Realistis, Model API Pihak Ketiga, Prompt Engineering & Anggaran Latensi.
6. **Halaman 6**: Tata Kelola Etika, Kepatuhan Regulasi UU PDP No. 27/2022 (Data Anak) & Sanitasi PII Klien.
7. **Halaman 7**: Analisis Model Bisnis Berkelanjutan, Rekalkulasi COGS Riil & Unit Economics.
8. **Halaman 8**: Rencana Operasional, Roadmap Adopsi Bertahap & Sinergi Komunitas Pendidik.
9. **Halaman 9**: Potensi Dampak Sosial Kuantitatif, Evaluasi Kemandirian Belajar & Keselarasan SDG 4.
10. **Halaman 10**: Analisis Risiko Teknis & Lapangan, Protokol Mitigasi, Profil Tim Pengusul & Kalimat Penutup.

---

### 8.3 Deliverable 3: Spesifikasi Wireframe Low-Fidelity (6 Layar Utama)

```
+----------------------------------------------------------------------------------------------------+
| TAKSONOMI 6 LAYAR WIREFRAME NALURI AI                                                              |
+--------------------+-------------------------------------------------------------------------------+
| Layar 1            | ONBOARDING & TRANSPARENT PARENTAL CONSENT GATE                                |
|                    | - Penjelasan filosofi belajar mandiri tanpa contek.                           |
|                    | - Opsi pengiriman kartu informasi izin ke WhatsApp orang tua sesuai UU PDP.   |
|                    | - Jaminan privasi: foto coretan tidak disimpan permanen di server.            |
+--------------------+-------------------------------------------------------------------------------+
| Layar 2            | STUDENT DASHBOARD & PROGRESS LOG                                              |
|                    | - Catatan topik pemahaman konsep yang berhasil dituntaskan mandiri.           |
|                    | - Tombol utama ramah sentuhan: "Mulai Bedah Coretan PR (Foto Soal & Kertas)". |
|                    | - Indikator status akun (Freemium / Pro).                                     |
+--------------------+-------------------------------------------------------------------------------+
| Layar 3            | MULTIMODAL DUAL-CAPTURE CAMERA HUB                                            |
|                    | - Pembagi jendela bidik: Fokus Teks Soal & Fokus Coretan Pensil di Kertas.    |
|                    | - Kotak panduan pemotongan header nama untuk perlindungan identitas siswa.    |
|                    | - Tombol shutter: "Analisis Alur Coretan Saya".                               |
+--------------------+-------------------------------------------------------------------------------+
| Layar 4            | INTERACTIVE SOCRATIC CHAT INTERFACE                                           |
|                    | - Tampilan visual baris coretan siswa dengan penanda sorot (*spotlight*).     |
|                    | - Pesan mentor AI: Pertanyaan pemantik santai + tombol dengar audio TTS.      |
|                    | - Input jawaban siswa: Dukungan input ketik rumus cepat atau input suara.     |
|                    | - Status Badge: "Proses Berpikir Aktif" (Jawaban Akhir Terkunci).             |
+--------------------+-------------------------------------------------------------------------------+
| Layar 5            | THE "AHA!" MOMENT SUMMARY CARD                                                |
|                    | - Muncul otomatis saat siswa berhasil mengoreksi baris kekeliruannya sendiri. |
|                    | - Rangkuman kartu: "Konsep Kunci yang Berhasil Kamu Pahami Hari Ini".          |
|                    | - Tombol: "Simpan ke Buku Catatan Refleksi Mandiri".                          |
+--------------------+-------------------------------------------------------------------------------+
| Layar 6            | TEACHER CLASS HEATMAP DASHBOARD (WEB INTERFACE)                               |
|                    | - Visualisasi sebaran topik tersulit per rombongan belajar kelas.             |
|                    | - Daftar konsep miskonsepsi umum (misal: "Aturan Kabataku pada Aljabar").    |
|                    | - Tombol generator: "Buat 3 Soal Pemantik Diskusi Kelas Besok Pagi".          |
+--------------------+-------------------------------------------------------------------------------+
```

---

### 8.4 Deliverable 4: Kerangka Naskah Video Pitch 5 Menit

```
+---------------------------------------------------------------------------------------------------+
| CHRONOLOGY NASKAH VIDEO PITCH PRELIMINARY (300 DETIK)                                             |
+-------------------+-------------------------------------------------------------------------------+
| [0:00 - 0:45] 45s | HOOK MASALAH & ANCAMAN ATROFI KOGNITIF:                                       |
|                   | - Visual: Siswa menatap layar ponsel, menyalin jawaban bot AI ke buku tugas.  |
|                   | - Narasi: "AI berpotensi mendemokratisasi ilmu, namun aplikasi contek instan   |
|                   |   hari ini memicu atrofi kognitif. Skor PISA menunjukkan 82% anak kita belum  |
|                   |   mencapai Level 2 numerasi. Memperkenalkan Bima, siswa kelas 11 SMA..."      |
+-------------------+-------------------------------------------------------------------------------+
| [0:45 - 1:30] 45s | FILOSOFI NALURI AI:                                                           |
|                   | - Visual: Perbandingan visual aplikasi penjawab contek vs Naluri AI.          |
|                   | - Narasi: "Naluri AI menolak memberi jawaban instan. Berakar pada metode      |
|                   |   Sokrates, kami mendampingi daya nalar siswa langkah demi langkah..."        |
+-------------------+-------------------------------------------------------------------------------+
| [1:30 - 3:15]105s | DEMONSTRASI TEKNIS & INTEGRASI SYMPY:                                         |
|                   | - 1:30: Presenter memotret soal matematika bersanding coretan salah di kertas.|
|                   | - 2:00: Vision AI mengisolasi baris kesalahan; SymPy memverifikasi aljabar.   |
|                   | - 2:35: AI memberikan pertanyaan pemantik dan analogi kontekstual lokal.       |
|                   | - 3:00: Siswa menjawab benar -> The Aha! Moment meletup di layar!             |
+-------------------+-------------------------------------------------------------------------------+
| [3:15 - 4:00] 45s | KELAYAKAN BISNIS & ANALISIS BIAYA RIIL:                                       |
|                   | - Visual: Bagan unit economics, biaya token Rp 12/sesi, gross margin riil ~75%|
|                   | - Narasi: "Struktur biaya yang efisien memungkinkan model langganan terjangkau|
|                   |   didukung dasbor analitik kelas untuk membantu bapak-ibu guru di sekolah..." |
+-------------------+-------------------------------------------------------------------------------+
| [4:00 - 4:35] 35s | KEPATUHAN REGULASI & KESEJAHTERAAN SISWA:                                     |
|                   | - Visual: Pipeline privasi UU PDP (Data Anak), penyamaran PII, guardrail aman.|
|                   | - Narasi: "Data siswa terlindungi sesuai amanat UU PDP No. 27/2022..."        |
+-------------------+-------------------------------------------------------------------------------+
| [4:35 - 5:00] 25s | PROFIL TIM & KALIMAT PENUTUP:                                                 |
|                   | - Visual: Tim pengusul, logo Hackvidia 11.0 ITB, slogan penutup.              |
|                   | - Narasi: "Mari kita rekayasa teknologi yang tidak menumpulkan pikiran, namun |
|                   |   menyalakan nalar generasi emas Indonesia. Terima kasih."                    |
+-------------------+-------------------------------------------------------------------------------+
```

---

### 8.5 Taksonomi Pemisahan Cakupan Hackathon 24 Jam di ITB

Untuk menjaga kejujuran akademik pada babak final 24 jam di kampus ITB, seluruh kemampuan prototipe dikategorikan secara terbuka:

```
+----------------------------------------------------------------------------------------------------+
| TAKSONOMI PEMISAHAN CAKUPAN 24 JAM FINAL HACKVIDIA 11.0 (NALURI AI)                                |
+-------------------+--------------------------------------------------------------------------------+
| Kategori Cakupan  | Komponen Teknis & Status Implementasi                                          |
+-------------------+--------------------------------------------------------------------------------+
| 1. LIVE DEMO      | Fitur yang dibangun dan dieksekusi secara nyata di hadapan dewan juri:         |
|    (Panggung ITB) | - Antarmuka Web responsif (React + Vite + Tailwind CSS).                       |
|                   | - Unggah foto soal dan coretan tangan siswa via kamera laptop/ponsel.          |
|                   | - Ekstraksi teks dan rumus via Google Gemini 1.5 Flash Vision API aktif.       |
|                   | - Eksekusi verifikasi aljabar deterministik menggunakan modul Python `SymPy`.  |
|                   | - Inferensi dialog inkuiri sokrates via OpenAI `gpt-4o-mini` (JSON schema).    |
|                   | - Pemutaran suara instruksi pemandu sokrates berbasis audio lokal.             |
+-------------------+--------------------------------------------------------------------------------+
| 2. SIMULASI / MOCK| Komponen yang menggunakan data terstruktur tiruan karena keterbatasan akses:   |
|    (Sandbox Data) | - Bank soal silabus Kurikulum Merdeka penuh (disimulasikan dengan 5 studi kasus|
|                   |   soal Matematika & Fisika terverifikasi).                                     |
|                   | - Dasbor Heatmap Guru Kelas (disimulasikan dengan data agregat 30 siswa mock). |
|                   | - Notifikasi perizinan WhatsApp orang tua (disimulasikan dengan webhook sandbox|
|                   |   pengujian internal tanpa pemotongan pulsa resmi).                            |
+-------------------+--------------------------------------------------------------------------------+
| 3. CACHE FALLBACK | Antisipasi jika koneksi Wi-Fi aula ITB terputus atau mengalami lonjakan kuota: |
|    (Mode Darurat) | - 5 studi kasus soal telah di-cache secara lokal (vektor ChromaDB & SQLite)    |
|                   |   sehingga alur penalaran hero flow tetap dapat didemonstrasikan penuh.        |
+-------------------+--------------------------------------------------------------------------------+
| 4. FUTURE ROADMAP | Rencana pengembangan lanjutan pasca-kompetisi:                                 |
|    (Jangka Panjang)| - Integrasi resmi dengan Platform Merdeka Mengajar (PMM) Kemendikbudristek.    |
|                   | - Uji coba lapangan skala percontohan bersama Musyawarah Guru Mata Pelajaran.  |
|                   | - Migrasi ke Microsoft Azure Speech resmi untuk kepatuhan komersial berlisensi.|
+-------------------+--------------------------------------------------------------------------------+
```

### 8.6 Rencana Pembagian Kerja 24 Jam Final Stage

```
+----------------------------------------------------------------------------------------------------+
| TIMELINE EKSEKUSI 24 JAM FINAL STAGE ITB                                                           |
+-------------------+--------------------------------------------------------------------------------+
| [Jam 00:00-02:00] | Inisialisasi Monorepo (FastAPI + Vite React), setup environment API keys       |
|                   | (OpenAI & Google AI Studio), penguncian kontrak skema Pydantic.                |
| [Jam 02:00-07:00] | Implementasi Core AI Pipeline: Endpoint `/api/socratic-inquiry`, integrasi     |
|                   | Gemini 1.5 Flash Vision, verifikator Python SymPy, dan prompt chain sokrates.  |
| [Jam 07:00-12:00] | Implementasi Frontend HITL: Komponen Dual-Capture, penanda baris coretan,      |
|                   | antarmuka chat sokrates dengan badge status proses berpikir aktif.             |
| [Jam 12:00-16:00] | Integrasi Full-Stack via Server-Sent Events (SSE) untuk streaming teks token;  |
|                   | integrasi audio TTS dan penanganan skenario salah hitung berulang.             |
| [Jam 16:00-19:00] | Penyemaian 5 studi kasus demo, visualisasi Dasbor Heatmap Guru via Chart.js,   |
|                   | pengujian mode fallback offline darurat.                                       |
| [Jam 19:00-22:00] | Gladi bersih presentasi 5 menit, pengujian ketahanan terhadap upaya pembocoran |
|                   | jawaban (jailbreak test), perekaman video cadangan 1080p 60fps.                |
| [Jam 22:00-24:00] | Code freeze, persiapan slide dek akhir, evaluasi checklist Section 12 AGENT.md|
+-------------------+--------------------------------------------------------------------------------+
```

---
*Dokumen Rencana Proyek ini disusun secara profesional, faktual, dan dapat dipertanggungjawabkan sesuai pedoman integritas rekayasa Hackvidia 11.0 ITB.*
