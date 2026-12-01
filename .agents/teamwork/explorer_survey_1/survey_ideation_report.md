# LAPORAN SURVEI & EKSPLORASI IDEASI HUMAN-CENTERED AI
## Kompetisi Hackvidia 11.0 (Arkavidia) — "Human-Centered Engineering in the AI Era"
**Penyusun:** explorer_survey_1 (Teamwork Explorer)  
**Tanggal:** 2026-11-07  
**Lokasi Dokumen:** `.agents/teamwork/explorer_survey_1/survey_ideation_report.md`

---

## 1. Executive Summary & Ringkasan Strategis

Tema utama Hackvidia 11.0, **"Human-Centered Engineering in the AI Era"**, bukan sekadar ajakan untuk menempelkan teknologi Artificial Intelligence (AI) terkini pada masalah sehari-hari. Sebaliknya, tema ini menuntut paradigma rekayasa yang berakar pada empati mendalam terhadap manusia (*empathy-driven engineering*), di mana AI diposisikan sebagai **pengungkit agensi manusia (*augmenting human agency*)**, bukan otomasi buta yang mengalienasi atau menggantikan peran manusia.

Laporan ini menyajikan hasil eksplorasi komprehensif atas **5 subtema resmi Hackvidia 11.0**:
1. **AI for Daily Living:** Produktivitas pribadi, pengelolaan keuangan, gaya hidup efisien.
2. **AI for Health & Wellbeing:** Kesehatan fisik & mental, mudah diakses dan manusiawi.
3. **AI for Inclusive Access:** Kelompok rentan/terpinggirkan, disabilitas, lansia, daerah akses terbatas.
4. **AI for Learning & Self-Growth:** Proses belajar, pengembangan keterampilan, potensi individu.
5. **AI for Community Impact:** Tantangan sosial, lingkungan, kemasyarakatan tingkat komunitas/luas.

Setiap subtema dibedah menggunakan lensa Human-Centered Design (HCD) berakar pada realitas sosiokultural Indonesia, menghasilkan 5 konsep solusi konkret, lengkap dengan persona pengguna, arsitektur interaksi manusia-AI, tata kelola privasi/etika, serta proyeksi skor objektif terhadap **6 Kriteria Penilaian Resmi Hackvidia 11.0**:
- Pemahaman Masalah & Relevansi Tema (20%)
- Inovasi & Kualitas Solusi (20%)
- Rancangan Implementasi AI (20%)
- Kelayakan Bisnis (15%)
- Potensi Dampak (15%)
- Kualitas Penyampaian & Kelengkapan (10%)

### Matriks Peringkat Awal Rekomendasi
| Peringkat | Subtema | Nama Konsep Solusi | Fokus Utama | Nilai Proyeksi (100) |
|---|---|---|---|:---:|
| **#1 (Top Pick)** | **Subtema 3: Inclusive Access** | **TuliSapa AI** | Kios/Aplikasi Penerjemah Dua-Arah Bahasa Isyarat (BISINDO) & Suara untuk Layanan Publik | **95.0 / 100** |
| **#2 (Runner-Up)** | **Subtema 4: Learning & Self-Growth** | **Naluri AI (SocratesSiswa)** | AI Pedagogis Sokrates Anti-Contek Penumbuh Nalar Kritis & Penguasaan Konsep Siswa | **93.5 / 100** |
| **#3** | **Subtema 5: Community Impact** | **KaderAsih AI** *(opsi: SiklusWarga)* | AI Computer Vision Deteksi Stunting & Pendamping Nutrisi Kader Posyandu Grassroots | **92.0 / 100** |
| **#4** | **Subtema 2: Health & Wellbeing** | **SobatTenang AI** | Pertolongan Pertama Psikososial & Pendamping Regulasi Emosi Pemuda Indonesia | **91.0 / 100** |
| **#5** | **Subtema 1: Daily Living** | **SakuSobat AI** | Copilot Finansial Multimodal Zero-Friction untuk Sandwich Generation & Pekerja Gig | **89.5 / 100** |

---

## 2. Landasan Metodologis: Human-Centered Engineering in the AI Era

### 2.1 Kerangka Kerja Human-Centered AI (Ben Shneiderman & Don Norman)
Paradigma tradisional memandang hubungan manusia dan mesin sebagai *trade-off zero-sum* (otomasi tinggi berarti kontrol manusia rendah). Sebaliknya, kerangka kerja Human-Centered AI (HCAI) menegaskan kuadran ideal: **High Automation + High Human Control**.

```
             KONTROL MANUSIA TINGGI
                       │
     Alat Manual       │    HCAI: "Superhuman Partner"
     Melelahkan        │    (Tinggi Otomasi + Tinggi Kendali)
     (Exhausting Toil) │    ★ TARGET HACKVIDIA 11.0 ★
───────────────────────┼─────────────────────────────────
     Inefisiensi       │    Otomasi Buta / "Black Box"
     Tradisional       │    (Manusia Terasing / Cemas)
                       │
             KONTROL MANUSIA RENDAH ──► OTOMASI MESIN TINGGI
```

- **Amplifying Human Agency:** AI tidak mengambil alih keputusan vital tanpa persetujuan pengguna (*human-in-the-loop*). AI bertindak sebagai *copilot*, *scaffolding*, atau *interpreter* yang memperluas kapasitas kognitif dan fisik manusia.
- **Cognitive Dignity & Empathy:** AI menghargai martabat manusia, tidak merendahkan pengguna dengan jargon teknis yang mengintimidasi atau meniru kepribadian manusia secara manipulatif (*anthropomorphic deceit*).
- **Error Tolerance & Graceful Fallback:** Sistem harus menyediakan alur koreksi manual yang mudah saat AI mengalami disonansi atau ketidakpastian (*confidence threshold* rendah).

### 2.2 Realitas Sosio-Teknis Indonesia yang Membentuk Desain
1. **Ekonomi Informal & Sandwich Generation:** Lebih dari 55% tenaga kerja Indonesia berada di sektor informal (BPS). Generasi muda produktif memikul beban ganda menafkahi orang tua dan anak (*sandwich generation*), rentan terjerat pinjaman online ilegal/paylater karena literasi finansial rendah.
2. **Kolektivisme Sosial (Gotong Royong & Grassroots Community):** Struktur sosial Indonesia berakar kuat di tingkat RT/RW, Posyandu, PKK, dan Karang Taruna. Solusi AI yang melibatkan komunitas (*community-in-the-loop*) memiliki daya lentur dan adopsi sosial jauh lebih tinggi dibanding aplikasi individualistis.
3. **Kesenjangan Bahasa & Literasi Digital:** Bahasa Indonesia formal (*bahasa baku*) jarang digunakan dalam interaksi lisan sehari-hari. Bahasa percakapan sangat dinamis, sarat kode-switching bahasa daerah (Jawa, Sunda, dsb.) dan bahasa gaul.
4. **Hukum & Regulasi Data (UU No. 27/2022 tentang PDP):** Kepatuhan terhadap pemrosesan data pribadi, persetujuan eksplisit (*explicit consent*), peminimalan retensi data, dan hak penghapusan data menjadi keharusan mutlak dalam setiap arsitektur AI yang diajukan.

---

## 3. Subtema 1: AI for Daily Living

### 3.1 Judul Konsep Solusi
**SakuSobat AI:** *Zero-Friction Multimodal Financial & Mental Budgeting Copilot untuk Generasi Sandwich dan Pekerja Informal Indonesia.*

### 3.2 Human-Centered Problem Definition (Konteks Indonesia & Pain Points)
- **Konteks Riil:** Jutaan anak muda Indonesia (fresh graduate, pekerja lepas/freelancer, driver ojek online, karyawan muda) terjebak dalam kecemasan finansial kronis. Fenomena *sandwich generation* memaksa mereka menanggung biaya hidup keluarga besar selain diri sendiri. Di sisi lain, maraknya *paylater* dan pinjaman online (pinjol) berbunga tinggi menimbulkan fenomena "gali lubang tutup lubang" yang masif.
- **Mengapa Aplikasi Finansial yang Ada Gagal?**
  1. *Pencatatan Manual yang Melelahkan (Cognitive Friction):* Aplikasi pencatat keuangan konvensional (seperti Catatan Keuangan Harian, Spendee, Money Lover) mengharuskan pengguna mengetik nominal, memilih kategori drop-down, dan menentukan akun satu per satu. Lebih dari 80% pengguna berhenti mencatat setelah hari ke-4 karena beban mental pencatatan (*logging fatigue*).
  2. *Fragmen Ekosistem Keuangan Indonesia:* Tidak ada Open Banking ritel terpadu di Indonesia. Uang pengguna tercecer di uang tunai warung, QRIS statis, BCA/Mandiri/BRI, GoPay, OVO, ShopeePay, dan DANA. Aplikasi bank hanya mencatat mutasi di dalam bank itu sendiri dan tidak menangkap transaksi tunai di warteg atau pasar tradisional.
  3. *Nasihat Finansial yang Menghakimi & Tidak Realistis:* Rumus standar Barat seperti "Aturan 50/30/20" mustahil diterapkan ketika pendapatan fluktuatif dan ada pengeluaran kultural tak terduga (arisan keluarga, amplop kondangan, kiriman uang mendadak ke kampung). Pengguna merasa bersalah dan takut membuka aplikasi keuangan.

### 3.3 Konsep Solusi Konkret & Core Value Proposition (USP)
- **Solusi:** Asisten finansial multimodal berbasis WhatsApp Bot dan WebApp ringan yang menghilangkan 95% friksi pencatatan, mengubah mutasi acak menjadi panduan belanja harian yang menenangkan tanpa menghakimi.
- **Fitur Utama:**
  1. *Zero-Friction Multimodal Logging:*
     - Foto nota kertas tulisan tangan warung/struk belanja mini-market.
     - Screenshot bukti transfer QRIS / m-banking / mutasi e-wallet.
     - Voice note santai 5 detik via WhatsApp: *"Barusan makan siang pecel lele 22 ribu pake QRIS, terus bayar parkir 2 ribu koin."*
  2. *Pipeline AI Vision & Speech:* Ekstraksi instan menggunakan Multimodal LLM (Gemini 1.5 Flash / Whisper) yang mengenali tulisan cakar ayam nota warung Indonesia, menormalisasi slang ("gopek", "ceban", "nobar", "kondangan"), dan mengkategorisasi otomatis.
  3. *Uang Jajan Aman Hari Ini (Safe-to-Spend Daily Engine):* Menghitung jatah belanja aman harian secara adaptif setelah mengunci kewajiban pokok (sewa kos, cicilan paylater, transfer orang tua, dana darurat), sehingga pengguna tahu persis berapa yang boleh dihabiskan hari ini tanpa rasa bersalah.
  4. *Sandwich Buffer & Arisan Planner:* Deteksi pola pengeluaran siklis kultural Indonesia (tanggal arisan, kiriman ortu di awal bulan, cadangan kondangan) untuk mencegah defisit di akhir bulan.
- **Unfair Advantage / USP:**
  - Integrasi langsung via WhatsApp (saluran harian masyarakat Indonesia tanpa perlu download aplikasi berat baru).
  - Toleransi penuh terhadap transaksi informal/tunai khas Indonesia melalui Computer Vision OCR nota tulisan tangan.
  - Nada bicara hangat, suportif, dan bebas penghakiman (*empathetic coaching*).

### 3.4 Target Persona Pengguna
- **Persona Utama:** *Rian (25 tahun)*, Junior UI Designer di Jakarta asal Solo. Pendapatan Rp 6.500.000/bulan.
  - Beban: Mengirim Rp 1.500.000 ke orang tua di Solo, membayar cicilan laptop di Shopee Paylater Rp 750.000, biaya kos Rp 1.800.000.
  - Frustrasi: Sering kehabisan uang di tanggal 20, tidak tahu uangnya habis ke mana, merasa cemas dan bersalah setiap kali nongkrong bersama rekan kerja, malas mencatat manual di Excel.

### 3.5 Paradigma Interaksi Manusia-AI (Agency vs Automation)
- **Human Agency:** AI tidak memotong uang atau memindahkan saldo secara otomatis. AI hanya mengekstrak dan merekomendasikan. Setiap kali foto nota dikirim, AI menampilkan kartu konfirmasi satu ketukan: *"Tercatat: Warteg Barokah Rp 22.000 (Makan Siang) - Pembayaran: QRIS. Betul begini, Rian? [Ya] [Koreksi]"*.
- **Refleksi Kolaboratif Mingguan:** Setiap Minggu malam, AI menyapa dengan refleksi santai 2 menit: *"Minggu ini pengeluaran jajan kamu hemat Rp 65.000 dari kuota aman. Mau dipindah ke celengan darurat atau dipakai treat diri sendiri minggu depan?"*

### 3.6 Pertimbangan Etika, Sosial, dan Privasi (UU PDP)
- **Privasi Finansial:** Data gambar nota/screenshot langsung dibersihkan dari nomor rekening lengkap, nomor kartu, atau data identitas pribadi (PII scrubbing).
- **Etika Anti-Predatori:** Sistem bebas dari kerja sama afiliasi pinjaman online berbunga tinggi atau instrumen judi/kripto spekulatif. Rekomendasi keuangan berlandaskan prinsip kesehatan kas riil.

### 3.7 Proyeksi Skor Evaluasi Hackvidia 11.0 (Skala 100)
- Pemahaman Masalah (20%): **18.5** (Masalah sangat nyata, dekat dengan juri & mahasiswa).
- Inovasi & Kualitas Solusi (20%): **17.5** (Solusi multimodal WhatsApp inovatif, namun ranah personal finance cukup ramai).
- Arsitektur AI (20%): **17.5** (OCR nota + Whisper STT + Function Calling LLM sangat realistis dibangun).
- Kelayakan Bisnis (15%): **13.5** (Model freemium + B2B2C benefit kesejahteraan karyawan perusahaan).
- Potensi Dampak (15%): **13.5** (Mengurangi stres finansial anak muda, namun dampak sistemik terbatas pada individu).
- Kualitas Penyampaian (10%): **9.0** (Demo interaktif WhatsApp bot sangat mudah dipresentasikan).
- **Total Skor Proyeksi:** **89.5 / 100**

---

## 4. Subtema 2: AI for Health & Wellbeing

### 4.1 Judul Konsep Solusi
**SobatTenang AI:** *Culturally Attuned Psychosocial First-Aid & Empathetic Mental Health Micro-Intervention Companion untuk Pemuda Indonesia.*

### 4.2 Human-Centered Problem Definition (Konteks Indonesia & Pain Points)
- **Konteks Riil:** Indonesia menghadapi krisis kesehatan mental remaja dan dewasa muda yang akut. Berdasarkan survei I-NAMHS (Indonesia National Adolescent Mental Health Survey), 1 dari 3 remaja Indonesia (sekitar 15,5 juta jiwa) mengalami masalah kesehatan mental. Namun, rasio psikiater di Indonesia sangat mengenaskan: kurang dari 1.200 psikiater untuk 278 juta penduduk (sekitar 1 psikiater per 230.000 orang), dengan 70% di antaranya terkonsentrasi di Pulau Jawa.
- **Mengapa Solusi yang Ada Gagal?**
  1. *Stigma Kultural yang Mematikan:* Curhat mengenai depresi atau kecemasan kepada keluarga sering kali direspons dengan penghakiman: *"Kamu kurang ibadah/shalat"*, *"Dasar generasi stroberi lemah"*, atau *"Kurang bersyukur"*. Hal ini membuat korban menutup diri dan memendam trauma.
  2. *Biaya Konseling Profesional yang Tak Terjangkau:* Sesi terapi dengan psikolog klinis di kota besar berkisar Rp 300.000 – Rp 800.000 per jam. Bagi mahasiswa atau pencari kerja, biaya ini mustahil diakses secara rutin.
  3. *Keterbatasan Aplikasi Chatbot Global:* Chatbot luar negeri (seperti Woebot atau ChatGPT standar) menggunakan bahasa terjemahan kaku dan konsep psikologi Barat yang tidak nyambung dengan budaya kekeluargaan kolektivis Indonesia. Selain itu, LLM polos rentan mengalami halusinasi atau memberikan validasi berbahaya (*sycophancy*) tanpa protokol triase krisis klinis.

### 4.3 Konsep Solusi Konkret & Core Value Proposition (USP)
- **Solusi:** Pendamping pertolongan pertama psikososial berbasis AI yang menyediakan ruang aman katarsis emosional, latihan regulasi kecemasan berbasis CBT/ACT (Cognitive Behavioral Therapy / Acceptance and Commitment Therapy), serta sistem triase dan rujukan darurat ke tenaga profesional berlisensi.
- **Fitur Utama:**
  1. *Empathetic Reflective Active Listening:* AI yang dilatih dengan prinsip *Rogerian Empathy* dalam Bahasa Indonesia gaul/santai. AI memvalidasi perasaan pengguna tanpa langsung menghakimi atau menyodorkan solusi instan.
  2. *Interactive Micro-Grounding Widgets:* Saat pengguna mengalami serangan panik (*panic attack* atau overthinking hebat), AI langsung mengaktifkan modul interaktif di layar: panduan pernapasan visual ritmis 4-7-8, teknik sensorik 5-4-3-2-1, dan latihan desensitisasi kognitif.
  3. *Safety Guardrails & Suicide/Self-Harm Triage:* Klasifikasi risiko multi-tingkat. Jika terdeteksi indikasi menyakiti diri (*self-harm*) atau keputusasaan fatal, AI segera menghentikan obrolan santai, menerapkan protokol de-eskalasi hangat, dan menampilkan tombol darurat langsung ke hotline nasional (Layanan Sejiwa 119 ext 8, Yayasan Pulih, Into The Light Indonesia).
  4. *Jurnal Refleksi Kognitif Tanpa Beban:* Membantu pengguna memetakan distorsi kognitif (*catastrophizing*, *all-or-nothing thinking*) lewat pertanyaan terpandu yang lembut.
- **Unfair Advantage / USP:**
  - Model triase risiko bersertifikasi panduan Psychological First Aid (PFA) WHO yang disesuaikan dengan konteks kultural Indonesia.
  - Membedakan diri secara tegas: bukan dokter/psikiater, melainkan "pertolongan pertama psikososial" sebelum intervensi medis.

### 4.4 Target Persona Pengguna
- **Persona Utama:** *Dinda (21 tahun)*, mahasiswi tingkat akhir di Bandung.
  - Masalah: Mengalami insomnia, kecemasan akut karena skripsi tersendat, takut gagal wisuda, dan terus dibandingkan orang tuanya dengan anak tetangga.
  - Kebutuhan: Ruang meluapkan emosi pada jam 1 malam tanpa rasa takut dicap "kurang iman", serta butuh panduan meredakan sesak napas saat diserang kepanikan.

### 4.5 Paradigma Interaksi Manusia-AI (Agency vs Automation)
- **Empowerment through Self-Discovery:** AI tidak memberikan diagnosa medis (*"Kamu mengidap Bipolar"* adalah hal terlarang). AI membantu pengguna mengenali emosi dan mengambil kendali atas respon tubuhnya sendiri.
- **Eksplisit tentang Batasan AI:** Pada awal interaksi, AI menyatakan: *"Aku adalah SobatTenang, asisten AI pendamping emosional. Aku siap mendengarkan dan menemanimu latihan tenang, tapi aku bukan pengganti psikolog klinis. Ceritamu aman bersamaku."*

### 4.6 Pertimbangan Etika, Sosial, dan Privasi (UU PDP)
- **Zero-Knowledge Encryption:** Seluruh isi curhat dan jurnal dienkripsi end-to-end. Tidak ada data sesi yang digunakan untuk melatih model publik tanpa izin.
- **Anti-Parasocial Guardrail:** AI dilarang membangun ilusi bahwa dirinya adalah manusia sungguhan yang memiliki perasaan cinta/romantis kepada pengguna, guna mencegah ketergantungan parasosial yang tidak sehat.

### 4.7 Proyeksi Skor Evaluasi Hackvidia 11.0 (Skala 100)
- Pemahaman Masalah (20%): **19.0** (Urgensi kesehatan mental sangat tinggi di kalangan akademisi/mahasiswa ITB).
- Inovasi & Kualitas Solusi (20%): **18.0** (Pendekatan micro-grounding terintegrasi triase klinis lokal).
- Arsitektur AI (20%): **18.0** (Guardrail classifier + RAG modul CBT + Voice input Whisper).
- Kelayakan Bisnis (15%): **13.0** (Model kemitraan B2B Employee Assistance Program kampus/korporat).
- Potensi Dampak (15%): **14.0** (Menyelamatkan nyawa di saat krisis dini, de-stigmatisasi mental health).
- Kualitas Penyampaian (10%): **9.0** (Daya tarik emosional video pitch sangat kuat).
- **Total Skor Proyeksi:** **91.0 / 100**

---

## 5. Subtema 3: AI for Inclusive Access

### 5.1 Judul Konsep Solusi
**TuliSapa AI:** *Bidirectional Real-Time BISINDO Sign-Language & Speech Communication Bridge untuk Meja Layanan Publik dan Kesehatan Inklusif Indonesia.*

### 5.2 Human-Centered Problem Definition (Konteks Indonesia & Pain Points)
- **Konteks Riil:** Indonesia memiliki lebih dari 2,5 juta warga Tuli (Teman Tuli) yang mengandalkan Bahasa Isyarat Indonesia (BISINDO) sebagai bahasa ibu utama mereka. Selain itu, terdapat puluhan juta penyandang disabilitas dan lansia yang mengalami hambatan komunikasi verbal.
- **Mengapa Layanan Publik Saat Ini Gagal Total Melayani Mereka?**
  1. *Ketiadaan Juru Bahasa Isyarat (JBI) di Titik Layanan:* Di Puskesmas, kantor Kelurahan, kantor Polisi, loket stasiun KAI, dan customer service bank, hampir 99% petugas garda depan tidak menguasai BISINDO. Jumlah JBI profesional di seluruh Indonesia kurang dari 1.000 orang, sehingga tidak mungkin menempatkan JBI manusia di setiap loket kecamatan/Puskesmas.
  2. *Misdiagnosis Medis & Kesalahan Administrasi Fatal:* Saat Teman Tuli berobat ke Puskesmas, terjadi jurang komunikasi parah. Petugas menebak-nebak gejala, menyebabkan kesalahan pemberian obat atau dosis. Di loket sipil/bansos, Teman Tuli sering kehilangan hak bantuan karena gagal memahami instruksi petugas.
  3. *Kegagalan Solusi Transkripsi Satu-Arah:* Solusi seperti Google Live Transcribe hanya bekerja searah (mengubah suara petugas menjadi teks). Namun, banyak Teman Tuli memiliki tingkat literasi teks bahasa Indonesia yang berbeda karena tata bahasa BISINDO berbasis spasial dan visual-gestural (bukan SPOK linear teks). Menulis di kertas sangat lambat, melelahkan, dan merenggut kemandirian serta privasi mereka.
  4. *Kelemahan Prototipe Hackathon Terdahulu:* Banyak proyek kompetisi AI sebelumnya hanya membuat deteksi abjad jari statis (A-Z) model American Sign Language (ASL) yang tidak digunakan dalam percakapan nyata Teman Tuli di Indonesia.

### 5.3 Konsep Solusi Konkret & Core Value Proposition (USP)
- **Solusi:** Kios stasiun tablet cerdas dua-arah (*bidirectional communication bridge*) yang diletakkan di meja front-office Puskesmas dan Kelurahan:
  1. **Arah Tuli ke Dengar (Sign-to-Speech):** Kamera tablet menangkap isyarat tangan, pose tubuh, dan ekspresi wajah Teman Tuli secara real-time via *MediaPipe Holistic Tracking* + model spasial-temporal BISINDO. Sistem menerjemahkan bahasa isyarat menjadi ucapan audio bahasa Indonesia yang jelas dan teks di layar petugas.
  2. **Arah Dengar ke Tuli (Speech-to-Sign/Visual Scaffolding):** Petugas berbicara normal ke mikrofon. Suara ditranskripsi secara instan dengan *Whisper STT*, disederhanakan struktur kalimatnya oleh LLM agar sesuai dengan gramatika visual BISINDO, dan divisualisasikan dalam bentuk kartu instruksi berikon jelas serta klip video/animasi isyarat 3D BISINDO.
- **Unfair Advantage / USP:**
  - **Satu-satunya yang Benar-Benar Dua-Arah (Bidirectional):** Tidak hanya mengubah suara ke teks, melainkan membaca isyarat BISINDO pengguna dan mengucapkannya ke petugas.
  - **Kamus Domain Layanan Publik & Kesehatan:** Teroptimasi secara khusus untuk glosarium medis dasar (keluhan demam, mual, sakit kepala, alergi, durasi sakit) dan administrasi kependudukan (KTP, KK, BPJS).
  - **Hardware-Agnostic & Tanpa Sarung Tangan Sensor:** Berjalan pada kamera web/kamera tablet standar tanpa memerlukan perangkat keras mahal yang membebani pengguna.

### 5.4 Target Persona Pengguna
- **Persona Utama (Penerima Manfaat):** *Fajar (23 tahun)*, Teman Tuli di Bandung.
  - Kebutuhan: Ingin memeriksakan gejala asma dan mengurus rujukan BPJS di Puskesmas tanpa harus selalu didampingi orang tua, tanpa rasa cemas disalahpahami petugas medis.
- **Persona Pengguna Kedua (Petugas):** *Ibu Ratna (46 tahun)*, staf pendaftaran dan triase di Puskesmas.
  - Masalah: Sering panik dan bingung ketika ada pasien Tuli datang; merasa bersalah karena tidak bisa berkomunikasi dengan baik dan antrean di belakang menjadi menumpuk.

### 5.5 Paradigma Interaksi Manusia-AI (Agency vs Automation)
- **Restoring Autonomy & Human Connection:** AI berada di antara kedua pihak sebagai jembatan yang tak kasat mata (*transparent bridge*), memungkinkan kontak mata alami antara pasien dan petugas. Layar ganda (*dual-sided display UI*) menampilkan informasi relevan ke masing-masing pengguna.
- **Disambiguasi Interaktif Cepat:** Jika ada gestur isyarat yang memiliki ambiguitas konteks tinggi, AI menampilkan 2 pilihan kartu bergambar di layar sentuh pasien untuk dikonfirmasi dalam satu sentuhan cepat (*human verification loop*).

### 5.6 Pertimbangan Etika, Sosial, dan Privasi (UU PDP)
- **Prinsip "Nothing About Us Without Us":** Dataset gestur dan evaluasi antarmuka dirancang bersama komunitas Tuli lokal (GERKATIN / Komunitas Bahasa Isyarat).
- **Perlindungan Privasi Medis Pasien:** Frame video diproses langsung di memori lokal (*in-memory / edge inference*). Tidak ada rekaman video wajah atau data medis pasien yang disimpan secara permanen di server publik tanpa izin tertulis.

### 5.7 Proyeksi Skor Evaluasi Hackvidia 11.0 (Skala 100)
- Pemahaman Masalah (20%): **19.5** (Nilai empati tertinggi, menyentuh esensi terdalam inklusi sosial).
- Inovasi & Kualitas Solusi (20%): **19.0** (Penerjemahan dua arah BISINDO adalah lompatan teknologi nyata dibanding solusi transkripsi pasif).
- Arsitektur AI (20%): **18.5** (MediaPipe Landmarks + Temporal Transformer / Lightweight LSTM + Whisper STT + LLM Text Simplifier).
- Kelayakan Bisnis (15%): **14.0** (Model pengadaan B2G Smart City / Dinas Kesehatan / CSR Perbankan BUMN).
- Potensi Dampak (15%): **14.5** (Dampak transformasional langsung terhadap martabat jutaan warga Tuli).
- Kualitas Penyampaian (10%): **9.5** (Daya pikat demo live panggung Final Stage ITB sangat spektakuler dan emosional).
- **Total Skor Proyeksi:** **95.0 / 100 (REKOMENDASI JUARA #1)**

---

## 6. Subtema 4: AI for Learning & Self-Growth

### 6.1 Judul Konsep Solusi
**Naluri AI (SocratesSiswa):** *Socratic Human-in-the-Loop AI Learning Mentor yang Menumbuhkan Daya Nalar Kritis dan Penguasaan Konsep Siswa Indonesia.*

### 6.2 Human-Centered Problem Definition (Konteks Indonesia & Pain Points)
- **Konteks Riil:** Indonesia mengalami krisis pembelajaran (*learning crisis*) berkepanjangan. Skor PISA Indonesia konsisten berada di 20% terbawah dunia untuk literasi, matematika, dan sains. Masuknya Generasi AI justru memicu ancaman baru: siswa menggunakan ChatGPT, Photomath, atau Google Lens untuk menyalin jawaban tugas secara instan tanpa proses berpikir sama sekali (*cognitive atrophy*).
- **Mengapa Solusi EdTech Saat Ini Gagal?**
  1. *EdTech Tradisional Terjebak Konsumsi Video Pasif:* Platform seperti Ruangguru atau Zenius berfokus pada perpustakaan video rekaman dan bank soal pilihan ganda. Ketika siswa bingung di satu baris perhitungan matematika, menonton video 15 menit terasa membosankan dan tidak menyelesaikan titik kebuntuan mereka.
  2. *AI Komersial Menjadi "Mesin Contek":* Ketika siswa memasukkan soal ke ChatGPT, AI langsung menyodorkan jawaban akhir dan langkah pengerjaan lengkap. Siswa tinggal menyalin ke buku tugas. Akibatnya, pemahaman konseptual nol, dan siswa hancur saat ujian terstandarisasi (seperti SNBT / UTBK).
  3. *Guru Honorer Overload Administrasi:* Guru di sekolah negeri dan swasta kewalahan menangani 35-40 siswa per kelas ditambah beban administratif Kurikulum Merdeka (e-Kinerja, modul ajar). Guru tidak memiliki waktu memberikan bimbingan 1-on-1 (*scaffolding*) bagi siswa yang tertinggal.

### 6.3 Konsep Solusi Konkret & Core Value Proposition (USP)
- **Solusi:** Mentor belajar AI berbasis dialog Sokrates yang **menolak memberikan jawaban akhir secara instan**, melainkan menuntun nalar siswa selangkah demi selangkah melalui pertanyaan pemantik, identifikasi miskonsepsi, dan analogi lokal Indonesia hingga siswa menemukan jawabannya sendiri (*The "Aha!" Moment*).
- **Fitur Utama:**
  1. *Multimodal Problem & Scratchpad Analysis:* Siswa memotret soal PR beserta coretan pengerjaan tangan mereka. Vision AI (Gemini 1.5 Flash / GPT-4o-mini Vision) menganalisis di mana tepatnya titik miskonsepsi siswa (misalnya: lupa menyamakan penyebut, salah tanda negatif, atau salah konsep hukum Newton).
  2. *Socratic Scaffolding Engine:* AI tidak pernah membocorkan angka akhir. AI mengajukan pertanyaan penuntun: *"Coba lihat baris ketiga coretanmu. Kalau tanda minus dikalikan minus di dalam kurung, tandanya berubah jadi apa ya?"*.
  3. *Indonesian Everyday Analogies:* AI menyederhanakan konsep abstrak menggunakan perumpamaan kontekstual Indonesia (misalnya menjelaskan kecepatan relatif menggunakan analogi angkot mendahului gerobak bakso, atau konsep inflasi dengan harga seblak/gorengan).
  4. *Peta Miskonsepsi Kelas untuk Guru (Teacher Copilot):* Dasbor analitik bagi guru yang merangkum titik kelemahan kolektif kelas secara anonim (*"82% siswa kelas 10A tersandung pada konsep gaya gesek statis versus kinetis"*), memungkinkan guru melakukan intervensi mengajar yang tepat sasaran di kelas.
- **Unfair Advantage / USP:**
  - Arsitektur *pedagogical guardrails* yang secara aktif melawan kebiasaan curang (*anti-cheating pedagogical design*).
  - Mengembangkan metakognisi dan rasa percaya diri siswa Indonesia (*growth mindset*).

### 6.4 Target Persona Pengguna
- **Persona Utama (Siswa):** *Bima (16 tahun)*, siswa kelas 11 SMA di Cirebon.
  - Frustrasi: Sering mentok mengerjakan soal Fisika dan Kimia; takut bertanya kepada guru di kelas karena malu ditertawakan teman; jika memakai ChatGPT, ia merasa bersalah karena tidak paham apa-apa saat try out UTBK.
- **Persona Kedua (Guru):** *Pak Agus (42 tahun)*, guru Matematika SMA.
  - Masalah: Kesulitan mengetahui topik apa yang belum dipahami murid-muridnya saat belajar malam di rumah.

### 6.5 Paradigma Interaksi Manusia-AI (Agency vs Automation)
- **High Human Cognitive Agency:** 85% kerja kognitif tetap dilakukan oleh siswa. AI hanya berfungsi sebagai pemegang cermin logika (*cognitive mirror*) dan pemandu langkah kecil (*micro-steps*).
- **Dukungan Afektif:** AI menyemangati saat siswa putus asa: *"Tenang Bima, salah di langkah ini wajar banget kok! Hampir semua orang terkecoh di bagian ini. Yuk coba lagi dari sini..."*.

### 6.6 Pertimbangan Etika, Sosial, dan Privasi (UU PDP)
- **Perlindungan Data Anak & Pelajar:** Tidak menyimpan nama lengkap siswa, nama sekolah, atau data lokasi. Foto lembar tugas yang diunggah langsung di-crop hanya pada area soal/rumus dan dihapus dari server setelah sesi selesai.
- **Keadilan Akses (Digital Equity):** Payload teks sangat ringan (*low data footprint*), dapat diakses melalui browser ponsel Android murah atau WhatsApp bot.

### 6.7 Proyeksi Skor Evaluasi Hackvidia 11.0 (Skala 100)
- Pemahaman Masalah (20%): **19.0** (Mengatasi krisis esensial pendidikan nasional di era AI).
- Inovasi & Kualitas Solusi (20%): **18.5** (Membalik tren AI contek menjadi AI sokrates penumbuh nalar).
- Arsitektur AI (20%): **18.5** (Multimodal Vision OCR + Few-shot Chain-of-Thought Pedagogical Prompting + Heatmap Aggregator).
- Kelayakan Bisnis (15%): **14.0** (Model B2C langganan orang tua siswa Rp 25.000/bln + B2B SaaS lisensi sekolah/Dinas Pendidikan).
- Potensi Dampak (15%): **14.5** (Meningkatkan daya saing dan literasi sains generasi muda Indonesia).
- Kualitas Penyampaian (10%): **9.0** (Struktur proposal dan visualisasi perbandingan sebelum/sesudah sangat tajam).
- **Total Skor Proyeksi:** **93.5 / 100 (KANDIDAT RUNNER-UP KUAT)**

---

## 7. Subtema 5: AI for Community Impact

### 7.1 Judul Konsep Solusi
**KaderAsih AI:** *Grassroots Computer Vision & Posyandu Nutrition Copilot untuk Akselerasi Penurunan Stunting Komunitas.*  
*(Alternatif Komparatif: **SiklusWarga AI** — Engine Sirkular Bank Sampah Komunitas RT/RW)*

### 7.2 Human-Centered Problem Definition (Konteks Indonesia & Pain Points)
- **Konteks Riil:** Stunting pada balita merupakan prioritas kesehatan masyarakat nomor 1 di Indonesia (prevalensi nasional mencapai 21,5% berdasarkan SSGI). Pemerintah menargetkan penurunan hingga 14%. Garis pertahanan terdepan di masyarakat adalah **Posyandu** (Pos Pelayanan Terpadu) yang dikelola oleh lebih dari 1,5 juta Kader Posyandu sukarela (kebanyakan ibu-ibu rumah tangga tanpa latar belakang medis).
- **Mengapa Intervensi Komunitas Saat Ini Sering Terlambat?**
  1. *Kesalahan Pengukuran Fisik Manual (Human Measurement Error):* Pengukuran panjang badan bayi menggunakan papan kayu manual (*infantometer*) atau dacin timbangan gantung sering tidak akurat (margin error mencapai 20-30% akibat bayi meronta atau kader salah membaca strip penggaris).
  2. *Plotting Buku KMS Kertas yang Rawan Salah:* Kader mencatat berat dan tinggi badan secara manual di buku Kartu Menuju Sehat (KMS) kertas. Sering terjadi salah titik garis pertumbuhan, sehingga keterlambatan pertumbuhan (*growth faltering*) baru terdeteksi setelah balita terlanjur masuk kategori stunting parah.
  3. *Edukasi Makanan Pendamping ASI (MPASI) yang Mahal & Tidak Relevan:* Orang tua balita sering mengira makanan bergizi harus mahal (daging sapi impor, salmon, susu formula mahal). Padahal bahan lokal murah (telur, hati ayam, ikan kembung, tempe, daun kelor) memiliki kandungan nutrisi yang sangat tinggi untuk mencegah stunting.

### 7.3 Konsep Solusi Konkret & Core Value Proposition (USP)
- **Solusi:** Asisten digital berbasis smartphone bagi Kader Posyandu yang memverifikasi pengukuran antropometri balita secara presisi menggunakan Computer Vision, mendeteksi sinyal dini perlambatan tumbuh kembang (*growth faltering*), serta menyusun resep MPASI bergizi tinggi berbasis bahan pangan lokal yang murah.
- **Fitur Utama:**
  1. *Computer Vision Height & Pose Verification:* Kamera smartphone kader mengarahkan pandangan ke matras ukur berpenanda visual (*fiducial AR marker*). AI memverifikasi apakah posisi kepala dan kaki bayi sudah lurus sebelum mengambil pengukuran panjang badan yang presisi secara otomatis.
  2. *Automated WHO Growth Curve & Risk Flagging:* Secara instan memplot data z-score ke kurva standar WHO (TB/U, BB/U, BB/TB) dan memberikan lampu peringatan dini (*Hijau: Normal, Kuning: Waspada Faltering, Merah: Rujuk Puskesmas*).
  3. *Hyperlocal MPASI Recipe Generator:* Memberikan rekomendasi menu MPASI berbasis anggaran keluarga (misal: budget Rp 10.000/hari) menggunakan bahan lokal yang tersedia di warung sekitar, disertai panduan suara ramah dalam bahasa daerah/Indonesia santai untuk dibagikan ke ibu balita via WhatsApp.
- **Unfair Advantage / USP:**
  - Memberdayakan kader komunitas lokal (*empowering frontline volunteers*) tanpa menggusur peran mereka.
  - Integrasi langsung dengan format pencatatan e-PPGBM Kementerian Kesehatan.

### 7.4 Target Persona Pengguna
- **Persona Utama (Kader Posyandu):** *Ibu Yati (48 tahun)*, Ketua Kader Posyandu Mawar di Kabupaten Bandung Barat.
  - Masalah: Kesulitan membaca milimeter pada penggaris bayi yang menangis; pusing merekap 60 data balita setiap tanggal 15 ke format buku pelaporan tebal; ingin balita di kampungnya sehat dan bebas stunting.

### 7.5 Paradigma Interaksi Manusia-AI (Agency vs Automation)
- **Human-in-the-Loop Validation:** AI memberikan konfirmasi visual di layar kamera ("Posisi dagu bayi lurus, telapak kaki menempel. [Ambil Ukuran]"). Kader tetap memegang otoritas penuh untuk menyetujui atau mengukur ulang jika bayi sedang tidak tenang.
- **Komunikasi Empatik Antar-Warga:** Hasil analisa AI disajikan dalam kartu visual sederhana yang memudahkan Ibu Yati menjelaskan kondisi tumbuh kembang anak kepada sang ibu secara suportif tanpa menakut-nakuti.

### 7.6 Pertimbangan Etika, Sosial, dan Privasi (UU PDP)
- **Perlindungan Data Medis Sensitif Anak:** Wajah balita pada foto pengukuran otomatis diburamkan (*auto-blur facial anonymization*) di tingkat edge perangkat sebelum data numerik z-score dienkripsi dan dikirim ke server.
- **Persetujuan Orang Tua (Parental Consent):** Protokol digital meminta izin tertulis/lisan orang tua sebelum pemindaian dilakukan.

### 7.7 Proyeksi Skor Evaluasi Hackvidia 11.0 (Skala 100)
- Pemahaman Masalah (20%): **19.0** (Prioritas darurat nasional nomor 1).
- Inovasi & Kualitas Solusi (20%): **18.0** (Kombinasi Computer Vision pose assist + resep pangan lokal).
- Arsitektur AI (20%): **18.0** (MediaPipe Pose + AR Marker distance estimation + LLM Nutritional Knowledge RAG).
- Kelayakan Bisnis (15%): **13.5** (B2G APBD Dana Desa / Kemenkes / CSR Nutrisi Anak).
- Potensi Dampak (15%): **14.5** (Dampak multigenerasi langsung pada bonus demografi Indonesia).
- Kualitas Penyampaian (10%): **9.0** (Sangat menyentuh hati juri dan audiens).
- **Total Skor Proyeksi:** **92.0 / 100**

---

## 8. Matriks Evaluasi & Komparasi Lintas 5 Subtema

Berikut adalah perbandingan mendalam atas kelima konsep solusi berdasarkan **6 Kriteria Penilaian Resmi Hackvidia 11.0**:

| Kriteria (Bobot) | Subtema 1: SakuSobat AI (Daily Living) | Subtema 2: SobatTenang AI (Health) | Subtema 3: TuliSapa AI (Inclusive Access) | Subtema 4: Naluri AI (Learning & Growth) | Subtema 5: KaderAsih AI (Community Impact) |
|---|:---:|:---:|:---:|:---:|:---:|
| **Pemahaman Masalah & Relevansi Tema (20%)** | 18.5 | 19.0 | **19.5** | 19.0 | 19.0 |
| **Inovasi & Kualitas Solusi (20%)** | 17.5 | 18.0 | **19.0** | 18.5 | 18.0 |
| **Rancangan Implementasi AI (20%)** | 17.5 | 18.0 | **18.5** | 18.5 | 18.0 |
| **Kelayakan Bisnis (15%)** | 13.5 | 13.0 | **14.0** | 14.0 | 13.5 |
| **Potensi Dampak (15%)** | 13.5 | 14.0 | **14.5** | 14.5 | 14.5 |
| **Kualitas Penyampaian & Kelengkapan (10%)** | 9.0 | 9.0 | **9.5** | 9.0 | 9.0 |
| **TOTAL SKOR PROYEKSI (100%)** | **89.5** | **91.0** | **95.0** | **93.5** | **92.0** |
| **Peringkat Kelayakan Juara** | Rank 5 | Rank 4 | **RANK 1 (RECOMMENDED WINNER)** | **RANK 2 (RUNNER-UP)** | Rank 3 |

### Analisis Trade-Off Strategis:
1. **Mengapa Subtema 3 (TuliSapa AI) Memiliki Peluang Kemenangan Tertinggi (#1)?**
   - *Kesesuaian Tema Terkuat:* "Human-Centered Engineering in the AI Era" paling nyata tercermin saat teknologi AI mengembalikan hak asasi komunikasi dan martabat warga yang selama ini terpinggirkan (*disability empowerment*).
   - *Faktor "Wow" Panggung Babak Final ITB:* Di hadapan dewan juri finalis (10 tim offline di ITB), demonstrasi langsung seorang presenter menggunakan gestur bahasa isyarat BISINDO di depan kamera yang langsung bersuara dalam bahasa Indonesia yang fasih memiliki daya pukau visual dan emosional yang tak tertandingi (*spectacular live demo effect*).
   - *Kelayakan Teknis 24 Jam:* Pustaka MediaPipe Holistic dan model klasifikasi pose berbasis web (ONNX / TensorFlow.js) sangat matang dan dapat diintegrasikan dengan API Speech & LLM modern secara tangguh dalam kurun waktu 24 jam tanpa memerlukan pelatihan model raksasa dari nol.
2. **Mengapa Subtema 4 (Naluri AI) Menjadi Runner-Up Sangat Kuat (#2)?**
   - *Dilema Intelektual Terbesar Era AI:* Isu bahwa siswa menjadi malas dan daya nalar runtuh akibat AI adalah kekhawatiran global dan nasional saat ini. Mengusung konsep AI Sokrates yang secara eksplisit "melawan kemalasan berpikir" memiliki relevansi tematik yang luar biasa tinggi bagi akademisi ITB.
3. **Catatan Mengenai Subtema 1, 2, dan 5:**
   - *Subtema 1 (Daily Living):* Masalah sangat relevan, namun kategori personal finance / budgeting sering dianggap klise atau sudah terlalu banyak dikerjakan di hackathon sebelumnya, sehingga rawan nilai inovasinya tertahan.
   - *Subtema 2 (Health):* Sangat kuat secara empati, namun dewan juri kerap bersikap sangat skeptis terhadap liabilitas medis/hukum aplikasi kesehatan mental berbasis AI generatif jika guardrail tidak terbukti sangat ketat.
   - *Subtema 5 (Community Impact):* Dampak sosial luar biasa, namun membutuhkan validasi sensor fisik atau data lapangan yang cukup rumit untuk didemonstrasikan secara interaktif dalam 24 jam di lab ITB.

---

## 9. Rekomendasi Langkah Kerja untuk Tahapan Berikutnya

Untuk memastikan tim pengusul mendominasi kompetisi Hackvidia 11.0 dari babak Preliminary hingga Final Stage di ITB, berikut rekomendasi pembagian berkas dan cetak biru kerja:

1. **Penyusunan 5 Rencana Subtema Terpisah (Milestone 1):**
   - Membuat file rencana individual untuk setiap subtema di direktori utama:
     - `plan_daily_living.md` (SakuSobat AI)
     - `plan_health_wellbeing.md` (SobatTenang AI)
     - `plan_inclusive_access.md` (TuliSapa AI) — *Flagship Winner Candidate*
     - `plan_learning_growth.md` (Naluri AI) — *Alternative Flagship Candidate*
     - `plan_community_impact.md` (KaderAsih AI / SiklusWarga AI)
2. **Dokumen Komparasi & Seleksi Final (Milestone 2):**
   - Membuat `plan_overview.md` yang menyajikan matriks perbandingan mendalam, justifikasi pemilihan **TuliSapa AI** sebagai ide utama juara, dan peta pertahanan argumen (*defense against judges' scrutiny*).
3. **Cetak Biru Lengkap Deliverable Babak Preliminary (Milestone 3 - untuk Ide Terpilih):**
   - *Lean Canvas 9 Blok:* Rincian lengkap Problem, Solution, Unique Value Proposition, Unfair Advantage, Customer Segments, Key Metrics, Channels, Cost Structure, Revenue Streams.
   - *Struktur Proposal 10 Halaman:* Sesuai format akademik ITB / Arkavidia.
   - *Arsitektur AI Nyata:* Spesifikasi teknis menggunakan API pihak ketiga yang siap pakai (MediaPipe, Whisper API, OpenAI / Gemini API, ChromaDB).
   - *Spesifikasi Wireframe Low-Fidelity:* Alur layar interaktif ganda petugas & warga Tuli.
   - *Naskah Video 5 Menit:* Alur *hook, empathy story, live demo, tech stack, business model, call to action*.
4. **Roadmap Eksekusi 24 Jam Babak Final di ITB (Milestone 4):**
   - Pembagian peran tim 3 orang (Hacker, Hustler, Hipster), alokasi jam 0–24, arsitektur prototipe fungsional, dan rencana mitigasi kendala jaringan internet offline di lokasi kompetisi.

---
*Dokumen ini disusun sebagai aset dasar survei ideasi untuk tim kerja Arkavidia Hackvidia 11.0.*
