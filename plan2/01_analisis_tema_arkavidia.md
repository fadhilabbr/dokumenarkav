# ANALISIS TEMA, RUBRIK, TAHAPAN KOMPETISI, DAN PETA CELAH (WHITESPACE GAP ANALYSIS)
## Kompetisi Rekayasa Perangkat Lunak Hackvidia 11.0 (Arkavidia ITB)
### Tema Sentral: *"Human-Centered Engineering in the AI Era"*

**Identifikasi Dokumen:** `plan2/01_analisis_tema_arkavidia.md`  
**Peran Dokumen:** Fondasi konseptual, operasional, dan kerangka kepatuhan bagi perumusan portofolio solusi generasi kedua (`plan2/`)  
**Standar Kepatuhan:** `AGENT.md` (13 Seksi & Checklist Seksi 12) dan `ORIGINAL_REQUEST.md`  
**Tanggal Penyusunan & Verifikasi Model/Harga:** `2026-12-01`

---

## DAFTAR ISI
1. [Dekonstruksi Tema: *"Human-Centered Engineering in the AI Era"*](#1-dekonstruksi-tema-human-centered-engineering-in-the-ai-era)
2. [Dekonstruksi 5 Subtema Resmi Hackvidia 11.0](#2-dekonstruksi-5-subtema-resmi-hackvidia-110)
3. [Dekonstruksi 6 Kriteria Penilaian Resmi](#3-dekonstruksi-6-kriteria-penilaian-resmi)
4. [Realitas Tahapan Kompetisi: Preliminary vs Final Offline 24 Jam ITB](#4-realitas-tahapan-kompetisi-preliminary-vs-final-offline-24-jam-itb)
5. [Inventarisasi & Analisis Celah (Whitespace Gap Analysis) 12 Ide Eksisting](#5-inventarisasi--analisis-celah-whitespace-gap-analysis-12-ide-eksisting)
6. [Kerangka Kredibilitas, Etika Data, & Kepatuhan `AGENT.md`](#6-kerangka-kredibilitas-etika-data--kepatuhan-agentmd)

---

## 1. Dekonstruksi Tema: *"Human-Centered Engineering in the AI Era"*

Tema *"Human-Centered Engineering in the AI Era"* menuntut tim peserta membuktikan bahwa rekayasa perangkat lunak dan AI tidak berhenti pada kecanggihan model atau antarmuka percakapan semata, melainkan berangkat dari friksi hidup nyata manusia dan menjaga kedaulatan pengguna atas keputusannya. Di tingkat kompetisi nasional seperti Arkavidia ITB, dewan juri umumnya terdiri atas gabungan akademisi informatika/HCI dan praktisi rekayasa perangkat lunak yang peka terhadap perbedaan antara proyek *"AI untuk pamer fitur"* dan rekayasa *"AI untuk memampukan manusia"* `[ASUMSI: Profil dewan juri mengacu pada plan_overview_master_strategy_iter1.md]`.

### 1.1 Landasan Teori HCAI: Ben Shneiderman & Don Norman

#### A. Kerangka Dua Dimensi HCAI (Ben Shneiderman)
Dalam kerangka *Human-Centered AI* (HCAI), Ben Shneiderman membantah anggapan lama (seperti skala linear Sheridan–Verplank) bahwa menaikkan otomasi mesin berarti harus menurunkan kendali manusia. Shneiderman memisahkan keduanya menjadi dua sumbu independen: **Tingkat Kendali Manusia** (rendah–tinggi) dan **Tingkat Otomasi Komputer** (rendah–tinggi).

```
                     KENDALI MANUSIA TINGGI (High Human Control)
                                        ▲
        [Kuadran Penguasaan Manusia]    │    [TARGET HCAI: "SUPERTOOLS"]
        Alat manual / beban kognitif    │    Otomasi Mesin Tinggi + Kendali Manusia Tinggi
        tinggi (misal pencatatan manual)│    -> Reliable, Safe, and Trustworthy (RST)
                                        │    -> Manusia memegang hak veto & keputusan akhir
  ──────────────────────────────────────┼──────────────────────────────────────────►
        [Kuadran Statis]                │    [BAHAYA: "EXCESSIVE AUTOMATION"]
        Status quo inefisien            │    Otomasi Mesin Tinggi + Kendali Manusia Rendah
                                        │    -> Black-box, tanpa override, risiko fatal
                                        ▼
                     KENDALI MANUSIA RENDAH (Low Human Control)
                                        OTOMASI MESIN TINGGI (High Computer Automation)
```

Implikasi desain untuk seluruh ide `plan2/`:
- **Bangun *"Supertools"*, bukan agen otonom buta:** AI bertugas mereduksi beban kognitif, menyaring kebisingan visual/audio, dan menyusun opsi terstruktur, sementara keputusan berisiko (transaksi uang, tindakan medis, evakuasi, konfirmasi dokumen hukum) tetap berada di bawah kendali sadar manusia (*Human-in-the-Loop* dengan mekanisme konfirmasi, pembatalan, dan *override* yang jelas).
- **Hindari kuadran *Excessive Automation*:** Sistem tidak boleh mengeksekusi tindakan ireversibel secara sepihak hanya karena skor probabilistik model tampak tinggi.

#### B. Don Norman: *Human-Centered Design* (HCD) dan Kritiknya
Don Norman (*The Design of Everyday Things*) menekankan bahwa kesalahan pengguna (*human error*) sering kali merupakan gejala kegagalan desain antarmuka (*bad design*) dalam menyediakan *affordance*, *signifier*, *feedback*, dan *conceptual model* yang sesuai dengan konteks mental pengguna. Namun dalam wacana HCAI modern, HCD tradisional juga menerima kritik penting: pendekatan desain yang hanya memperlakukan kelompok rentan sebagai objek *"simulasi empati sesaat"* berisiko menghasilkan desain paternalistik (*designing for*, bukan *designing with*).

Oleh karena itu, setiap proposal `plan2/` harus memetakan lingkungan fisik nyata pengguna di Indonesia (tangan basah, sinyal seluler putus-nyambung, pencahayaan minim, layar ponsel murah beresolusi rendah, kecemasan terhadap istilah birokrasi/medis) dan merancang rencana pelibatan pengguna nyata tanpa mengklaim uji coba komunitas yang belum dilakukan `[AGENT.md Seksi 10]`.

### 1.2 Empat Anti-Pola Wajib Dihindari di `plan2/`

1. **Anti-Wrapper (*Thin LLM API Wrapper*):**
   Aplikasi yang hanya meneruskan prompt pengguna ke API LLM lalu menampilkan teks mentah tidak memiliki nilai rekayasa yang kuat. Solusi HCAI harus memisahkan tegas:
   - **Tugas probabilistik** (ekstraksi persepsi gambar/audio, penyederhanaan bahasa, *drafting* terstruktur dengan skema ketat seperti Pydantic/Zod).
   - **Tugas deterministik** (aritmatika keuangan, perhitungan dosis/ambang klinis, validasi *checksum* kriptografis, aturan eskalasi krisis, *state machine* status).
2. **Anti-Black-Box:**
   Model probabilistik tidak boleh menampilkan angka keyakinan mentah sebagai kepastian mutlak (misal "99% aman" atau "98% akurat" tanpa kalibrasi) `[AGENT.md Seksi 8]`. Sistem wajib menjelaskan *mengapa* suatu peringatan muncul dalam bahasa awam yang dapat diverifikasi langsung oleh pengguna atau pendamping manusia, serta menyediakan jalur *"Saya Tidak Yakin"* (*Reject-by-Default*).
3. **Anti-*Disability Dongle* (Liz Jackson):**
   Liz Jackson mendefinisikan *"Disability Dongle"* sebagai solusi teknologi yang tampak canggih atau inspiratif di panggung lomba, tetapi tidak berguna bagi penyandang disabilitas karena dibuat tanpa memahami realitas struktural dan pengalaman hidup mereka (misal: aplikasi kamera 2D yang mengklaim mampu menerjemahkan bahasa isyarat BISINDO kontinu secara utuh di lingkungan bising/minim cahaya, padahal secara fisika optik rentan oklusi jari, *motion blur*, dan hilangnya *non-manual markers*). Solusi inklusif di `plan2/` harus jujur terhadap batas sensor fisik dan menyasar hambatan akses riil tanpa gimik.
4. **Anti-Teknosentrisme Tanpa Konteks Regulasi:**
   Rekayasa AI di Indonesia beroperasi di bawah kerangka hukum yang mengikat. Mengabaikan regulasi sama artinya dengan membangun produk yang tidak layak jalan di dunia nyata.

### 1.3 Payung Regulasi Nasional yang Wajib Dipetakan

| Regulasi | Status & Cakupan Inti | Implikasi Rekayasa untuk `plan2/` |
|---|---|---|
| **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** | Disahkan 17 Oktober 2022; berlaku efektif penuh setelah masa transisi 2 tahun pada **17 Oktober 2024** (Pasal 74). Mengatur pengendali & pemroses data sektor publik maupun privat, hak subjek data, persetujuan sah, notifikasi kebocoran paling lambat $3 \times 24$ jam, serta sanksi administratif (denda hingga 2% pendapatan tahunan) hingga pidana. | Wajib memiliki *consent* eksplisit dari subjek data sebenarnya (bukan hanya pendaftar akun untuk data lansia/anak), kebijakan retensi jelas, enkripsi penyimpanan, serta keterbukaan **transfer data lintas negara (Pasal 56)** apabila audio/citra mentah dikirim ke API cloud luar negeri. |
| **POJK No. 22 Tahun 2023 tentang Pelindungan Konsumen dan Masyarakat di Sektor Jasa Keuangan** | Ditetapkan 22 Desember 2023 sebagai pembaruan yang **mencabut POJK No. 6/POJK.07/2022** dalam rangka amanat UU P2SK (UU No. 4/2023). Menetapkan pelindungan aset, privasi, dan data konsumen serta akses layanan inklusif bagi PUJK. | Relevan untuk seluruh solusi finansial, proteksi penipuan, kontrak digital, atau integrasi pembayaran. *(Catatan audit: dokumen `plans/` lama masih merujuk POJK 6/2022; di `plan2/` wajib memperbarui acuan ke **POJK 22/2023**).* |
| **UU No. 8 Tahun 2016 tentang Penyandang Disabilitas** | Mengubah pendekatan dari amal (*charity-based*) menjadi berbasis hak (*human rights-based*), menjamin aksesibilitas fisik/non-fisik, akomodasi yang layak, serta hak prioritas keselamatan/evakuasi dalam bencana (Pasal 20). | Solusi *Inclusive Access* dan *Community Impact* harus berorientasi pada kemandirian dan akomodasi yang layak tanpa merendahkan martabat pengguna (*non-infantilization*). |
| **UU No. 17 Tahun 2023 tentang Kesehatan** | Menggantikan UU No. 36/2009; memayungi transformasi layanan primer, rujukan, ketahanan kefarmasian, serta hak akses layanan kesehatan yang adil termasuk bagi kelompok rentan. | Solusi kesehatan dilarang melakukan klaim diagnosis/resep mandiri; harus diposisikan sebagai pendamping edukasi/triase awal yang merujuk ke fasilitas/tenaga kesehatan resmi. |
| **UU No. 24 Tahun 2007 tentang Penanggulangan Bencana** | Mengatur penyelenggaraan penanggulangan bencana pra-bencana, tanggap darurat, dan pasca-bencana dengan perlindungan prioritas kelompok rentan. | Solusi kebencanaan/komunitas harus menempatkan manusia (pengurus wilayah/relawan/petugas) sebagai pemegang keputusan akhir evakuasi dan alarm publik. |
| **UU No. 24 Tahun 2013 tentang Perubahan UU Adminduk (Pasal 79A)** | Menegaskan pengurusan dan penerbitan dokumen kependudukan (KTP-el, KK, akta) tidak dipungut biaya (gratis). | Relevan bagi solusi pemberdayaan warga dalam menghadapi layanan publik atau mencegah pungutan liar/calo. |

---

## 2. Dekonstruksi 5 Subtema Resmi Hackvidia 11.0

Seluruh ide dalam `plan2/` harus masuk ke salah satu dari 5 subtema resmi berikut, dengan memetakan friksi nyata Indonesia dan menghindari jebakan klise hackathon:

### 2.1 Daily Living
- **Fokus Masalah Indonesia:** Friksi keseharian pekerja sektor informal (**57,95% tenaga kerja Indonesia bekerja di sektor informal** `[TERVERIFIKASI: BPS Sakernas, Agustus 2024]`), pekerja *gig*/lapangan, rumah tangga urban-suburban berpendapatan rentan, pengasuhan lintas generasi (*sandwich generation*), literasi perangkat rumah tangga/utilitas, serta beban administratif harian yang menguras waktu dan biaya.
- **Pendekatan HCAI:** Menghilangkan *logging fatigue* (pengguna malas mengisi form panjang), memanfaatkan kanal yang sudah dikuasai pengguna (suara, foto cepat, antarmuka ringan), dan mencegah kesalahan mahal dalam keputusan harian.
- **Jebakan Klise Wajib Dihindari:**
  - Aplikasi pencatat pengeluaran/to-do list generik dengan chatbot AI.
  - Aplikasi resep kulkas generik berorientasi bahan supermarket Barat yang tidak sesuai pola belanja harian pasar/warung Indonesia.
  - Ketergantungan pada integrasi *smart-home* IoT mahal yang tidak realistis bagi rumah tangga mayoritas atau demo 24 jam.

### 2.2 Health & Wellbeing
- **Fokus Masalah Indonesia:** Beban ganda penyakit menular dan tidak menular, tingginya jurang penyakit kronis yang terlambat terdeteksi (misal prevalensi diabetes objektif **11,7%** vs diagnosis dokter **2,2%** pada penduduk usia $\ge 15$ tahun `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`), kesenjangan akses layanan kesehatan jiwa remaja (**34,9%** atau sekitar 15,5 juta remaja usia 10–17 tahun mengalami masalah emosional/perilaku dalam 12 bulan terakhir `[TERVERIFIKASI: I-NAMHS, 2022]`), beban pengasuh keluarga, keselamatan kerja/lingkungan, serta akses kesehatan primer di daerah non-metropolitan.
- **Pendekatan HCAI:** Pencegahan dini, kepatuhan terapi, edukasi berbasis konteks lokal, triase gejala yang aman (*Reject-by-Default*), dan penekanan tegas bahwa AI bukan dokter/psikolog/apoteker.
- **Jebakan Klise Wajib Dihindari:**
  - *"Dokter AI"* yang mendiagnosis penyakit atau merekomendasikan dosis obat dari keluhan teks bebas.
  - Chatbot curhat kesehatan mental tanpa *circuit breaker* darurat *self-harm*.
  - Aplikasi diet/kalori impor yang tidak mengenali makanan lokal Indonesia maupun keterbatasan biaya rumah tangga.

### 2.3 Inclusive Access
- **Fokus Masalah Indonesia:** Eksklusi penyandang disabilitas (sensorik, motorik, intelektual/kognitif, tuli/tunanetra—terdapat estimasi sekitar **4,2 juta jiwa** penyandang disabilitas netra dengan berbagai tingkatan `[ASUMSI: Estimasi BPS & Kemensos]`), kelompok lansia (**~32,5 juta jiwa atau 11,75% populasi usia 60+ tahun** `[TERVERIFIKASI: BPS Susenas, 2024]`, di mana **16,57% lansia buta huruf** dan meningkat menjadi **28,27% pada lansia disabilitas** `[TERVERIFIKASI: BPS Susenas, 2023]`), pekerja migran/masyarakat 3T, serta warga berliterasi digital/bahasa Indonesia formal rendah yang terhalang akses hukum, keuangan, layanan publik (**10.846 Laporan Masyarakat ke Ombudsman RI pada 2024** `[TERVERIFIKASI: Ombudsman RI, 2024]`), dan lapangan kerja inklusif.
- **Pendekatan HCAI:** *Universal Design*, antarmuka multimodal (audio, haptik terkalibrasi sesuai platform, visual kontras tinggi WCAG), akomodasi bahasa daerah, dan pengembalian agensi mandiri tanpa mempermalukan pengguna.
- **Jebakan Klise Wajib Dihindari:**
  - *Disability Dongle* (penerjemah bahasa isyarat 2D kontinu dari kamera webcam biasa dengan klaim akurasi tinggi).
  - Asumsi seluruh browser mendukung API perangkat keras tertentu (misal Web Vibration API tidak didukung di iOS Safari; wajib menyatakan batasan platform `[AGENT.md Seksi 4]`).
  - Klaim *"divalidasi komunitas disabilitas"* tanpa wawancara/pengujian nyata `[AGENT.md Seksi 10]`.

### 2.4 Learning & Growth
- **Fokus Masalah Indonesia:** Krisis literasi, numerasi, dan nalar kritis pelajar; risiko *cognitive offloading* (siswa menyalin jawaban AI generatif tanpa belajar); ketidaksesuaian keterampilan lulusan vokasi/SMK dengan kebutuhan industri (**TPT lulusan SMK sebesar 9,01%, tertinggi di antara semua jenjang pendidikan** `[TERVERIFIKASI: BPS Sakernas, Agustus 2024]`); kesenjangan pengembangan kapasitas guru/pelatih; serta *reskilling* pekerja dewasa/informal dan pelaku usaha mikro agar mampu naik kelas di era AI.
- **Pendekatan HCAI:** AI sebagai *pedagogical scaffolding* (bimbingan bertahap, simulasi praktik, umpan balik kesalahan spesifik) yang meningkatkan kapabilitas kognitif/kinestetik manusia, bukan menggantikan proses berpikir.
- **Jebakan Klise Wajib Dihindari:**
  - *Homework solver* (foto soal langsung keluar kunci jawaban).
  - Generator kuis/rangkuman PDF generik yang sudah tersedia di fitur standar LLM publik.
  - Platform LMS berat yang membutuhkan koneksi stabil terus-menerus dan biaya lisensi tinggi untuk sekolah/pekerja kecil.

### 2.5 Community Impact
- **Fokus Masalah Indonesia:** Masalah kolektif tingkat komunitas/RT/RW/desa/ekosistem lokal: ketahanan pangan dan susut pangan hortikultura (sayuran **62,8%** dan buah **45,5%** `[TERVERIFIKASI: Bappenas, 2021]` di **14.127–16.200 unit pasar rakyat** `[TERVERIFIKASI: Kemendag RI & BPS, 2023/2024]`), prevalensi stunting balita **21,5%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]` di Posyandu, mitigasi bencana hidrometeorologi (**1.088 kejadian banjir sepanjang 2024** `[TERVERIFIKASI: BNPB, 2024]`), pengelolaan sampah/lingkungan berbasis bank sampah/TPS3R, ekonomi sirkular desa/koperasi/nelayan/petani kecil, hingga keamanan lingkungan dan ruang publik komunal.
- **Pendekatan HCAI:** Memperkuat peran simpul komunitas yang sudah ada (kader Posyandu, pengurus RT/RW, pengelola bank sampah, kelompok tani/nelayan, pengurus koperasi) dengan alat kerja ringan berbasis perangkat yang sudah dimiliki komunitas.
- **Jebakan Klise Wajib Dihindari:**
  - Memaksa warga mengunduh aplikasi baru yang terpisah dari alur komunikasi lokal (WhatsApp/papan informasi/musyawarah).
  - Klaim akurasi pengukuran optik yang melanggar hukum fisika (misal sub-milimeter pada objek bergerak atau material reflektif/gelap tanpa kalibrasi terkendali).
  - Model bisnis yang mengandalkan hibah pemerintah abadi tanpa mekanisme pembiayaan operasional yang jelas.

---

## 3. Dekonstruksi 6 Kriteria Penilaian Resmi

Evaluasi Hackvidia 11.0 membagi 100% bobot penilaian ke dalam 6 kriteria resmi (`20% + 20% + 20% + 15% + 15% + 10% = 100%`). Tabel berikut memetakan hal yang membedakan proposal berdaya saing tinggi dari jebakan yang menggugurkan kredibilitas di mata juri:

| No | Kriteria Resmi | Bobot | Sinyal Kualitas Tinggi (Yang Dicari Juri) | Jebakan Fatal (Yang Menurunkan Kepercayaan Juri) |
|---|---|---|---|---|
| 1 | **Pemahaman Masalah & Relevansi Tema** | **20%** | Akar masalah teridentifikasi tajam (membedakan gejala vs penyebab sistemik); statistik punya sumber resmi + tahun + definisi; membandingkan solusi non-AI/eksisting secara adil; persona dilabeli `[HIPOTESIS]` bila belum diwawancara. | Statistik sensasional tanpa sumber; mencampur definisi populasi/tahun; mengklaim riset lapangan fiktif; solusi tidak relevan dengan agensi manusia (HCAI). |
| 2 | **Inovasi & Kualitas Solusi** | **20%** | Paradigma interaksi baru berfriksi rendah sesuai konteks Indonesia; terbebas dari jebakan wrapper & *Disability Dongle*; pembuktian mengapa AI *benar-benar dibutuhkan* dan di mana logika non-AI lebih unggul. | Chatbot/OCR generik dibungkus ulang; memaksakan CV/AR rapuh pada masalah yang selesai dengan formulir atau tombol sederhana; klaim *"pertama di Indonesia"* tanpa riset kompetitor. |
| 3 | **Rancangan Implementasi AI** | **20%** | Pemisahan tugas deterministik vs probabilistik; *schema enforcement* (misal Pydantic/Zod); **Data Flow Trace** jujur (termasuk data yang keluar ke cloud API sebelum filter lokal); guardrail *Reject-by-Default*; profil latensi lengkap (unggah, STT, VLM, LLM, TTS, jaringan); strategi offline fallback. | Mengklaim *on-device* atau *zero leakage/retention* padahal mengirim audio/foto mentah ke cloud; mengklaim melatih model fondasi dalam 24 jam; menyembunyikan batas optik/audio; mengabaikan biaya latensi ujung-ke-ujung. |
| 4 | **Kelayakan Bisnis & Keberlanjutan** | **15%** | Mekanisme aliran uang jelas (*siapa membayar, mengapa, lewat kanal apa*); memisahkan **AI Inference Cost Margin** dari **Real Operating Gross Margin**; memasukkan seluruh komponen COGS (pesan WA/SMS, *payment gateway*, server, support, CAC/churn, kepatuhan); metodologi TAM/SAM/SOM akuntabel. | Hanya menghitung biaya token AI lalu mengklaim margin >95%; mengklaim bagi hasil dari biaya transaksi pihak ketiga tanpa dasar hukum; mengalikan populasi $\times$ prevalensi sebagai SOM; proyeksi tahun pertama memakai jumlah pengguna akhir tahun $\times 12$. |
| 5 | **Potensi Dampak Transformasional** | **15%** | Dampak langsung terukur bagi kelompok terlayani; kelayakan ekspansi di luar kota besar (bandwith rendah, bahasa lokal); keterkaitan spesifik dengan target SDGs; kejelasan apa yang menjadi tanggung jawab manusia vs sistem. | Klaim dampak absolut ("menurunkan penipuan 95%" ditulis sebagai fakta sebelum uji coba); mengabaikan potensi kerugian bila sistem salah (*failure harm*); melupakan kesiapan ekosistem pengadopsi. |
| 6 | **Kualitas Penyampaian & UX** | **10%** | Proposal patuh batas **maksimal 10 halaman teks**; Lean Canvas 1 halaman padat dan konsisten; 6 Low-Fi Wireframe memetakan jalur gagal/penolakan selain jalur sukses; video pitch $\le 5$ menit terstruktur; demo live 24 jam fokus pada 1 inti yang terbukti tangguh beserta cadangan offline. | Melebihi batas halaman; antarmuka penuh teks kecil/kontras rendah; wireframe hanya menampilkan *happy path*; demo panggung runtuh saat Wi-Fi aula bermasalah atau menyembunyikan respons *cache* sebagai *live*. |

---

## 4. Realitas Tahapan Kompetisi: Preliminary vs Final Offline 24 Jam ITB

Strategi pemilihan ide di `plan2/` wajib mempertimbangkan dua gerbang seleksi dengan tuntutan yang sangat berbeda: **seleksi berkas konseptual (Preliminary)** dan **eksekusi rekayasa 24 jam tatap muka di kampus ITB (Final)**.

```
[TAHAP 1: PRELIMINARY (SELEKSI BERKAS)]               [TAHAP 2: FINAL OFFLINE ITB (10 TIM FINALIS)]
- Lean Canvas 9 Blok (1 Halaman)                 ──►  - 24-Hour Hacking Day (Tatap Muka di ITB)
- Proposal Komprehensif (Maks 10 Halaman Teks)   ──►  - Functional Live MVP (1 Inti Terbukti Kuat)
- Lampiran 6 Low-Fidelity Wireframe              ──►  - Offline / Fallback Strategy (Kongesti Aula)
- Video Pitch Unlisted YouTube (Maks 5 Menit)    ──►  - Video Rekaman Cadangan 1080p + Live Demo
```

### 4.1 Realitas Babak Preliminary
1. **Lean Canvas 9 Blok (1 Halaman):** Seluruh elemen (Problem, Customer Segments, UVP, Solution, Channels, Revenue Streams, Cost Structure, Key Metrics, Unfair Advantage) harus **konsisten angka** dengan proposal 10 halaman. Angka COGS atau segmen yang berbeda antara Lean Canvas dan isi proposal adalah celah pertanyaan pertama juri.
2. **Proposal (Maksimal 10 Halaman Teks):** Ruang halaman sangat ketat. Karena itu, ide yang terlalu kompleks dengan 5–6 modul mikro terpisah akan habis ruang untuk menjelaskan dasar, sedangkan ide dengan **1 arsitektur inti yang tajam, 1 alur *Data Flow Trace* yang bersih, dan 1 model bisnis jujur** akan jauh lebih meyakinkan.
3. **6 Low-Fi Wireframe:** Harus merepresentasikan alur kritis pengguna dari awal hingga akhir, termasuk **layar konfirmasi manusia (*Human-in-the-Loop*)** dan **layar penolakan/ketidakpastian (*Reject-by-Default*)**—bukan 6 layar menu dekoratif.
4. **Video Pitch Maksimal 5 Menit (300 Detik):** Harus langsung membuka dengan friksi manusia nyata di Indonesia, memperlihatkan alur konsep/purwarupa yang jelas, batas sistem, dan dampak tanpa bertele-tele.

### 4.2 Realitas Babak Final Offline 24 Jam di ITB
1. **Batas Waktu 24 Jam Nyata:** Dalam 24 jam (dengan waktu istirahat, *setup* lingkungan, integrasi frontend-backend, dan persiapan presentasi), waktu efektif pengodean tim umumnya hanya berkisar **14–18 jam** `[ASUMSI: Estimasi kapasitas sprint 24 jam]`. Ide yang mensyaratkan pelatihan model dari nol, integrasi perangkat keras kustom yang rumit, atau ketergantungan pada API institusi tertutup (core banking, BPJS produksi, e-PPGBM produksi) tidak dapat dibuktikan secara nyata dalam 24 jam.
2. **Pemisahan Jujur Cakupan MVP (`AGENT.md Seksi 9`):** Setiap ide `plan2/` sejak awal harus memisahkan 4 zona cakupan:
   - **Live Stage Demo:** Pipeline inti yang berjalan nyata di panggung (misal UI responsif + pemanggilan API AI/model lokal + mesin aturan deterministik + output suara/visual).
   - **Simulated Sandbox:** Integrasi pihak ketiga berizin khusus (WhatsApp Business produksi, gateway pembayaran riil, direktori pemerintah/bank) yang disimulasikan secara terbuka.
   - **Cached Golden Path & Offline Fallback:** Di aula hackathon ITB, **kongesti jaringan Wi-Fi dan seluler merupakan risiko operasional nyata**. Aplikasi wajib memiliki *circuit breaker* (timeout singkat terukur) yang jatuh dengan mulus ke *golden dataset* lokal (SQLite/IndexedDB) tanpa membekukan layar, dengan penanda status UI yang jujur apakah respons berasal dari `LIVE` atau `OFFLINE CACHE`.
   - **Video Cadangan 1080p:** Disiapkan menjelang penutupan sprint sebagai jaring pengaman jika terjadi kegagalan proyektor, mikrofon, atau gangguan perangkat keras di panggung.

---

## 5. Inventarisasi & Analisis Celah (*Whitespace Gap Analysis*) 12 Ide Eksisting

Sebagai dasar agar tim `plan2/` menghasilkan ide-ide baru yang **bebas duplikasi**, berikut adalah inventarisasi akurat seluruh **12 ide solusi eksisting** (beserta 2 dokumen master) yang telah terdokumentasi di direktori `plans/`:

### 5.1 Inventarisasi Lengkap Portofolio Eksisting (`plans/`)

| # | Subtema | Nama Solusi & Berkas di `plans/` | Inti Masalah & Mekanisme yang Sudah Diambil (DILARANG DUPLIKASI) |
|---|---|---|---|
| 1 | Daily Living | **SakuSobat AI** (`plan_daily_living_sakusobat_iter1.md`) | Pencatatan pengeluaran pekerja sektor informal & beban *sandwich generation* melalui foto nota/tangkapan layar/suara dengan paradigma *Safe-to-Spend* harian & alokasi *Sandwich Buffer*. |
| 2 | Daily Living | **MedisAsih AI** (`plan_daily_living_medisasih_iter1.md`) | Kepatuhan minum obat polifarmasi lansia BPJS melalui pesan suara WhatsApp berbahasa daerah (*tepa slira*), *onboarding* foto blister oleh keluarga, dan notifikasi status ke anak perantau. |
| 3 | Health & Wellbeing | **SobatTenang AI** (`plan_health_wellbeing_sobattenang_iter1.md`) | Pertolongan pertama psikososial (*Psychological First Aid*) pemuda/remaja berbasis teknik regulasi emosional/CBT ringan, *micro-grounding*, dan eskalasi darurat krisis *self-harm* ke hotline 119. |
| 4 | Health & Wellbeing | **PanduGula AI** (`plan_health_wellbeing_pandugula_iter1.md`) | Pencegahan diabetes melitus tipe 2 untuk pekerja urban berbasis dekonstruksi beban glikemik piring makan warteg/warung lokal & substitusi menu murah. |
| 5 | Inclusive Access | **TuliSapa AI** (`plan_inclusive_access_tulisapa_iter1.md`) | Kios jembatan komunikasi dua arah (*visual scaffolding* & transkripsi/TTS) antara warga Tuli dan petugas di meja layanan publik/faskes. |
| 6 | Inclusive Access | **NetraFin AI** (`plan_inclusive_access_netrafin_iter1.md`, master di `plan_inclusive_access_netrafin_master_iter1.md`) | Otonomi transaksi finansial tunanetra & lansia dengan panduan kamera haptik-suara, deteksi manipulasi stiker QRIS (validasi EMVCo Tag 59/60 + heuristik visual), dan kebijakan nol-PIN suara. |
| 7 | Inclusive Access | **SuaraWarga AI** (`plan_inclusive_access_suarawarga_iter1.md`) | Navigator layanan publik berbasis suara dialek daerah & penyederhana dokumen administratif (*client-masked*) untuk warga lansia/minim literasi guna mencegah pemerasan calo liar. |
| 8 | Learning & Growth | **Naluri AI** (`plan_learning_growth_naluri_iter1.md`) | Tutor belajar sokratik untuk pelajar (matematika/sains) yang membaca coretan soal, mendeteksi miskonsepsi dengan validasi simbolik, dan memberi petunjuk bertahap anti-contek PR. |
| 9 | Learning & Growth | **TerampilVokasi AI** (`plan_learning_growth_terampilvokasi_iter1.md`) | Verifikasi rubrik praktik video kompetensi siswa SMK, penyusunan portofolio tervalidasi guru, dan pencocokan talenta ke UMKM/bengkel/industri hiper-lokal. |
| 10 | Community Impact | **KaderAsih AI** (`plan_community_impact_kaderasih_iter1.md`) | Asistensi kader Posyandu untuk pengukuran panjang badan balita dengan penanda ArUco, kurva pertumbuhan WHO, dan rekomendasi resep MPASI pangan lokal murah untuk pencegahan stunting. |
| 11 | Community Impact | **WargaSiaga AI** (`plan_community_impact_wargasiaga_iter1.md`) | Peringatan dini banjir hiper-lokal tingkat RT/RW melalui pembacaan foto mistar air sungai, triase evakuasi rumah tangga rentan luring, dan penyusunan siaran suara musala berbahasa daerah dengan konfirmasi Ketua RT. |
| 12 | Community Impact | **PasarLokal AI** (`plan_community_impact_pasarlokal_iter1.md`) | Stabilisasi stok dan pencegahan susut pangan (*spoilage*) pedagang pasar tradisional/basah melalui pendataan suara dialek, peringatan kesegaran komoditas, dan *micro-pricing* dinamis. |

*(Catatan arsip: `plans/plan_overview_master_strategy_iter1.md` merupakan dokumen strategi induk untuk 8 solusi awal sebelum penambahan `PanduGula`, `SuaraWarga`, `TerampilVokasi`, dan `PasarLokal`.)*

### 5.2 Analisis Celah (*Whitespace Gap Analysis*) per Subtema untuk `plan2/`

Berdasarkan pemetaan 12 ide di atas, berikut area masalah akar rumput Indonesia yang **masih kosong (belum tersentuh)** dan memiliki potensi rekayasa HCAI serta kelayakan MVP 24 jam yang kuat:

1. **Celah Subtema Daily Living** *(Eksisting baru menyentuh catatan keuangan warung & obat lansia)*:
   - **Manajemen energi, air, dan tagihan utilitas rumah tangga prabayar/menengah-bawah:** Mengaudit lonjakan pemakaian token listrik prabayar PLN, kebocoran/tarif PDAM, atau konsumsi peralatan rumah tangga berdaya tinggi dengan foto kWh meter & edukasi efisiensi riil.
   - **Navigasi kontrak kerja informal, sewa kos/kontrakan, & perlindungan pekerja *gig*/ojol:** Deteksi klausul sepihak/denda tersembunyi pada perjanjian sewa, kontrak kerja lepas, atau skema pinjaman/paylater harian pekerja lapangan sebelum pengguna menandatangani.
   - **Perawatan preventif & logistik alat kerja harian pekerja lapangan:** Deteksi dini kerusakan motor operasional ojol/kurir, mesin jahit, atau alat usaha mikro dari foto/suara gejala mesin agar tidak berhenti mencari nafkah mendadak.
   - **Pengurusan hak administratif/klaim rutin rumah tangga non-obat:** Misal alur klaim asuransi/BPJS Ketenagakerjaan pekerja informal, pengurusan hak konsumen tagihan/denda, atau pengurangan limbah makanan rumah tangga urban-suburban berbasis bahan lokal (bukan tingkat pasar basah seperti PasarLokal).

2. **Celah Subtema Health & Wellbeing** *(Eksisting baru menyentuh PFA kecemasan remaja & beban glikemik diabetes warteg)*:
   - **Kesehatan kerja & ergonomi/paparan bahaya pekerja informal dan buruh:** Misal deteksi risiko ergonomi angkat beban/duduk, paparan panas/polusi/pestisida petani atau pekerja konstruksi/UMKM dengan panduan pencegahan praktis.
   - **Pendampingan pengasuh keluarga (*family caregiver burnout*) & pasien pasca-rawat inap/penyakit kronis non-diabetes:** Misal perawatan luka mandiri di rumah pasca-operasi/kecelakaan, pemantauan tanda bahaya hipertensi/stroke/TBC, atau dukungan praktis *caregiver* lansia/pasien tirah baring selain jadwal minum pil.
   - **Kesehatan ibu hamil/nifas & kesehatan reproduksi di luar pemantauan stunting Posyandu:** Pemantauan tanda bahaya kehamilan (preeklamsia/anemia/gerak janin), persiapan persalinan, atau literasi kesehatan remaja/perempuan bebas stigma.
   - **Kualitas tidur, kelelahan (*fatigue*) pengemudi/pekerja shift malam, & kesehatan pendengaran/penglihatan akibat kerja.**

3. **Celah Subtema Inclusive Access** *(Eksisting baru menyentuh kios komunikasi Tuli, QRIS tunanetra, dan birokrasi/calo warga buta huruf)*:
   - **Aksesibilitas informasi fisik, kemasan, & ruang kota bagi disabilitas non-finansial:** Misal membaca label kadaluwarsa/alergen/bahan berbahaya produk rumah tangga, panduan navigasi fasilitas transportasi umum/kampus/rute aman pejalan kaki bagi pengguna kursi roda atau *low-vision* (berbeda dari transaksi QRIS NetraFin).
   - **Inklusi pekerja disabilitas & neurodivergen (*ADHD, disleksia, spektrum autisme*) di tempat kerja/pelatihan:** Alat bantu eksekusi instruksi kerja bertahap, penyesuaian format bacaan ramah disleksia untuk dokumen kerja, atau jembatan komunikasi tim kerja inklusif.
   - **Akses hukum ketenagakerjaan & pelindungan pekerja rentan (PMI/pekerja rumah tangga/buruh harian):** Pemahaman slip gaji, kontrak penempatan, atau pelaporan pelanggaran hak kerja dengan bahasa daerah/suara sederhana (berbeda dari layanan adminduk kelurahan/agraria pada SuaraWarga).
   - **Akses konten digital/web bagi pengguna dengan gangguan motorik halus (tremor/pasca-stroke)** melalui interaksi berfriksi rendah yang andal pada perangkat standar.

4. **Celah Subtema Learning & Growth** *(Eksisting baru menyentuh PR matematika/sains sekolah & verifikasi rubrik bengkel SMK)*:
   - **Literasi digital, keamanan siber, & verifikasi informasi bagi orang tua/lansia/UMKM:** Latihan interaktif mengenali rekayasa sosial, tautan *phishing* APK palsu, dan misinformasi kesehatan/keuangan melalui simulasi aman (*sandbox*)—bukan alat bantu transaksi kasir.
   - **Pelatihan mikro (*micro-skilling*) & transisi karier pekerja informal/pengusaha mikro dewasa:** Misal pelatihan standar keamanan pangan (PIRT/halal dasar), pembukuan harga pokok produksi (HPP) UMKM kuliner/kerajinan, atau layanan pelanggan & bahasa kerja praktis di luar kurikulum siswa SMK formal.
   - **Pendampingan guru/tutor non-PNS/daerah 3T dalam penyusunan asesmen diagnostik & modul belajar adaptif berbandwidth rendah:** Membantu guru menangani kelas dengan kemampuan siswa yang sangat beragam tanpa menambah jam administrasi malam hari.
   - **Pengembangan kemampuan literasi baca-tulis fungsional orang dewasa atau pelatihan komunikasi/persiapan wawancara kerja pencari kerja pemula non-SMK.**

5. **Celah Subtema Community Impact** *(Eksisting baru menyentuh antropometri stunting Posyandu, peringatan banjir RT, & susut pangan pasar basah)*:
   - **Pengelolaan sampah komunitas, bank sampah, & TPS3R tingkat RW/desa:** Identifikasi pilah sampah bernilai ekonomi/B3 rumah tangga, estimasi poin tabungan sampah warga secara transparan, dan koordinasi jadwal angkut komunal tanpa aplikasi berat.
   - **Ketahanan pangan hulu (petani kecil/nelayan/peternak rakyat) & mitigasi hama/cuaca lokal:** Triase visual gejala hama/penyakit tanaman pangan atau kesehatan ternak skala kecil dengan eskalasi ke penyuluh pertanian (BPP), atau perencanaan waktu melaut/panen berbasis data cuaca publik. *(Berbeda dari PasarLokal yang fokus di hilir lapak pasar basah).*
   - **Infrastruktur lingkungan & air bersih/sanitasi komunal:** Pelaporan dan prioritas perbaikan titik kerusakan jalan desa, drainase tersumbat sebelum musim hujan, pencemaran air sumur warga, atau pemetaan akses air bersih saat kekeringan.
   - **Keamanan & kesiapsiagaan non-banjir atau ekosistem relawan/koperasi desa:** Misal deteksi dini kebakaran hutan/lahan gambut atau titik api pemukiman padat, tata kelola transparan koperasi/BUMDes/arisan barang warga, atau penghubung relawan perbaikan fasilitas umum (sekolah/puskesmas pembantu) berbasis pelaporan visual warga.

---

## 6. Kerangka Kredibilitas, Etika Data, & Kepatuhan `AGENT.md`

Seluruh dokumen pada `plan2/` wajib tunduk penuh pada standar integritas `AGENT.md`. Setiap penulis ide dan auditor wajib menjalankan pemeriksaan berikut sebelum menyatakan dokumen selesai:

### 6.1 Tabel Label Status Epistemik Wajib (`AGENT.md Seksi 2`)
Setiap angka statistik, estimasi biaya, performa teknis, dan skenario pengguna **wajib** diberi salah satu dari 6 label resmi berikut:

| Label | Makna & Syarat Penggunaan | Contoh Penulisan yang Patuh |
|---|---|---|
| **`[TERVERIFIKASI]`** | Memuat **sumber resmi + tahun + definisi populasi/cakupan** yang dapat diperiksa. | "TPT lulusan SMK sebesar 9,01% `[TERVERIFIKASI: BPS Sakernas, Agustus 2024]`." |
| **`[ASUMSI]`** | Perkiraan masuk akal untuk pemodelan, dengan dasar asumsi dituliskan terbuka. | "Kurs konversi Rp 16.000/USD `[ASUMSI: Acuan Q4 2026]`." |
| **`[TARGET]`** | Tujuan perancangan yang ingin dicapai, **bukan hasil ukur**. | "Target latensi total end-to-end $\le 3.500\text{ ms}$ pada jaringan 4G `[TARGET]`." |
| **`[HIPOTESIS]`** | Dugaan perilaku, kesediaan membayar, atau profil pengguna yang belum diuji lapangan. | "Persona Ibu Siti (45 tahun, pemilik warung) `[HIPOTESIS]`." |
| **`[BELUM DIUJI]`** | Kemampuan teknis model/sensor yang belum melewati evaluasi empiris terstandar. | "Akurasi OCR tulisan tangan pada kertas struk pudar `[BELUM DIUJI]`." |
| **`[SIMULASI]`** | Integrasi pihak ketiga yang ditiru dalam demo hackathon. | "Pengiriman notifikasi WhatsApp Business API `[SIMULASI: Mock Web Client]`." |

### 6.2 Daftar Larangan Keras (`AGENT.md Seksi 3`)
1. **Dilarang keras menulis skor juri atau peringkat buatan** (contoh: *"skor proyeksi 96/100"*, *"peringkat #1"*, *"rekomendasi juara umum"*, *"telah diverifikasi memenuhi Guidebook"*).
2. **Dilarang memakai klaim absolut tanpa pembuktian matematis/teknis** (contoh: *"100% akurat"*, *"0% error"*, *"nol halusinasi"*, *"zero leakage"*, *"zero bias"*, *"tanpa risiko"*, *"sempurna"*, *"tak tertandingi"*).
3. **Dilarang mengklaim *"solusi pertama di Indonesia"* atau *"tidak ada kompetitor"* tanpa riset nyata**; wajib menyebut alternatif eksisting termasuk solusi **non-AI yang murah/sederhana** (`AGENT.md Seksi 10`).
4. **Dilarang menyajikan target/hipotesis sebagai hasil terukur** (contoh: *"menurunkan penipuan 95%"*).
5. **Dilarang menyamarkan persona/kutipan fiktif sebagai hasil riset wawancara nyata** atau mengklaim *"telah dikonsultasikan dengan organisasi X"* tanpa bukti nama, tanggal, dan temuan.
6. **Dilarang mengklaim melatih model** jika sekadar memanggil API model pra-latih, dan dilarang mengklaim *"100% patuh UU PDP/POJK"* tanpa audit hukum (gunakan *"dirancang untuk selaras dengan..."* dan sebutkan celah yang belum dipenuhi).

### 6.3 Protokol *Data Flow Trace* & Kejujuran Privasi (`AGENT.md Seksi 7`)
Setiap arsitektur dalam `plan2/` wajib menelusuri perjalanan data nyata dari perangkat pengguna hingga keluarnya respons:
1. **Format data masuk & titik pengiriman pertama:** Jelaskan apakah suara, foto, atau teks mentah meninggalkan perangkat ke server sendiri atau langsung ke API cloud pihak ketiga.
2. **Lokasi penyaringan PII/redaksi:** Regex lokal hanya bekerja pada teks; **regex tidak dapat meredaksi wajah, kartu identitas, atau suara mentah di dalam file gambar/audio sebelum diunggah ke VLM/STT cloud**. Jangan pernah menulis *"data sensitif tidak pernah meninggalkan perangkat"* jika gambar/audio mentah dikirim ke server eksternal.
3. **Label *on-device* vs server & *zero retention*:** Jangan melabeli proses sebagai *on-device* jika inferensi berjalan di server. Jangan mengklaim *zero retention* bila ada riwayat percakapan, log audit, atau *backup* database; sebutkan secara spesifik apa yang disimpan dan berapa lama.
4. **Consent Subjek Data & Transfer Lintas Negara:** Apabila pengguna mengunggah data pihak lain (anak, lansia, warga RT), jelaskan mekanisme persetujuan subjek data sebenarnya serta pengungkapan transfer data lintas negara (UU PDP Pasal 56) bila memakai penyedia API global.

### 6.4 Aturan Khusus Domain Berisiko Tinggi (`AGENT.md Seksi 8`)
Untuk ide di bidang kesehatan, keuangan, hukum/birokrasi, dan keselamatan fisik:
1. **Default-nya menolak (*Reject-by-Default*), bukan menebak:** Ketika gambar buram/gelap, audio bising, atau skor keyakinan rendah, jalur utama sistem adalah menolak interpretasi dan mengarahkan ke verifikasi manusia/ahli.
2. **Jangan tampilkan skor probabilistik model sebagai jaminan kepastian.** Sajikan bukti faktual yang dapat diperiksa ulang oleh pengguna.
3. **Sumber kebenaran harus terverifikasi manusia** pada tahap awal/kritis (keluarga/apoteker/petugas/guru/validator ahli), dan nyatakan secara terbuka apabila validator ahli belum dilibatkan pada tahap proposal.
4. **Identifikasi mode kegagalan berbahaya** (salah dosis, *false negative* penipuan, *false negative* gejala darurat, kesalahan instruksi hukum/evakuasi) beserta pencegahan dan perilaku sistem saat gagal, serta **rencana evaluasi kuantitatif** (jumlah sampel, kondisi uji, metrik *precision/recall* atau *confusion matrix*—membedakan uji kecil 5–10 sampel sebagai *demo*, bukan *validasi*).
5. **Nyatakan batas fungsi sistem secara eksplisit** (bukan alat diagnosis medis, bukan pengganti dokter/psikolog/pengacara/otoritas perbankan).

### 6.5 Catatan Verifikasi Model, Harga, dan Konsistensi Perhitungan (`AGENT.md Seksi 4, 5, 6`)
- **Tanggal Verifikasi Referensi:** `2026-12-01`.
- **Kewajiban Cek Ulang Model & Tarif:** Pada portofolio `plans/` terdahulu (disusun November 2026), banyak dokumen merujuk model seperti Google Gemini 1.5 Flash, OpenAI `gpt-4o-mini`, Whisper-1 STT, serta Microsoft Edge-TTS. Mengingat katalog model dan tarif API OpenAI maupun Google Gemini terus berubah (berdasarkan peninjauan katalog per `2026-12-01`, seri model generasi baru dan struktur tarif tier standar/batch/regional telah berevolusi), setiap dokumen di `plan2/` **wajib memverifikasi nama model aktif, batas kuota, lisensi layanan (termasuk status layanan non-resmi seperti Edge-TTS untuk penggunaan komersial), dan tarif resmi penyedia per `2026-12-01`**—atau menandainya secara jujur sebagai *"perlu diverifikasi terhadap dokumentasi resmi penyedia per 2026-12-01"* beserta kurs acuan yang konsisten.
- **Unit Economics & Konsistensi Hitungan:** Setiap tabel biaya wajib memisahkan **biaya inferensi AI** dari **biaya operasional penuh** (biaya pesan WhatsApp Business API/SMS, gerbang pembayaran, hosting, bandwidth, dukungan operasional, CAC/churn, dan biaya kepatuhan/validasi ahli). Pastikan rumus perkalian, margin `(Pendapatan - COGS) / Pendapatan`, pendapatan tahun pertama bertahap (bukan jumlah pengguna akhir tahun $\times 12$), dan seluruh angka identik di setiap bagian dokumen.
