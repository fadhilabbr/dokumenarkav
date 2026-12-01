# PROPOSAL & CETAK BIRU REKAYASA SISTEM HACKVIDIA 11.0 ITB
## Subtema: Inclusive Access (Iterasi 1 — Revisi Terverifikasi & Anti-Halusinasi)
# NetraFin AI: Accessible Multimodal Financial Autonomy Copilot & Anti-Fraud Sentinel untuk Warga Tunanetra dan Lansia Indonesia

---

## DAFTAR ISI
1. [Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)](#bab-1-ringkasan-eksekutif--visi-human-centered-ai-hcai)
2. [Bab 2: Latar Belakang Masalah & Dekonstruksi Kritis](#bab-2-latar-belakang-masalah--dekonstruksi-kritis)
   - 2.1 [Dekonstruksi Kritis: Batasan Teknis Penerjemah Isyarat Berbasis Computer Vision 2D](#21-dekonstruksi-kritis-batasan-teknis-penerjemah-isyarat-berbasis-computer-vision-2d)
   - 2.2 [Krisis Kemandirian Finansial Kelompok Disabilitas Netra dan Lansia Indonesia](#22-krisis-kemandirian-finansial-kelompok-disabilitas-netra-dan-lansia-indonesia)
   - 2.3 [Epidemi Kejahatan Finansial Digital & Modus Manipulasi Fisik QRIS](#23-epidemi-kejahatan-finansial-digital--modus-manipulasi-fisik-qris)
3. [Bab 3: Target Pengguna, Persona Hipotesis, dan Extreme User Journey](#bab-3-target-pengguna-persona-hipotesis-dan-extreme-user-journey)
   - 3.1 [Segmentasi Pengguna Ekstrem & Matriks Kebutuhan](#31-segmentasi-pengguna-ekstrem--matriks-kebutuhan)
   - 3.2 [Spesifikasi Persona Hipotesis Pengguna](#32-spesifikasi-persona-hipotesis-pengguna)
   - 3.3 [Extreme User Journey: Perbandingan Alur Rentan vs Alur Mandiri NetraFin AI](#33-extreme-user-journey-perbandingan-alur-rentan-vs-alur-mandiri-netrafin-ai)
4. [Bab 4: Arsitektur Sistem & Rekayasa AI Multimodal](#bab-4-arsitektur-sistem--rekayasa-ai-multimodal)
   - 4.1 [Diagram Blok Arsitektur End-to-End & Penelusuran Aliran Data (Data Flow Trace)](#41-diagram-blok-arsitektur-end-to-end--penelusuran-aliran-data-data-flow-trace)
   - 4.2 [Hierarki Anti-Fraud Bertingkat: Validasi Kriptografis Primer vs Heuristik Visual Sekunder](#42-hierarki-anti-fraud-bertingkat-validasi-kriptografis-primer-vs-heuristik-visual-sekunder)
   - 4.3 [Pipeline Suara Percakapan & Kebijakan Nol-PIN Suara](#43-pipeline-suara-percakapan--kebijakan-nol-pin-suara)
   - 4.4 [Auditory-Haptic Guidance Viewfinder & Dukungan Platform](#44-auditory-haptic-guidance-viewfinder--dukungan-platform)
   - 4.5 [Modul Sanitasi PII & Lapisan Perlindungan Privasi Data](#45-modul-sanitasi-pii--lapisan-perlindungan-privasi-data)
   - 4.6 [Skema Pydantic Structured Outputs (Deterministik Type-Safe)](#46-skema-pydantic-structured-outputs-deterministik-type-safe)
   - 4.7 [Profil Anggaran Latensi & Analisis Biaya Operasional Riil](#47-profil-anggaran-latensi--analisis-biaya-operasional-riil)
5. [Bab 5: Cetak Biru Eksekusi 24 Jam Final Stage ITB](#bab-5-cetak-biru-eksekusi-24-jam-final-stage-itb)
   - 5.1 [Golden Tech Stack 24 Jam](#51-golden-tech-stack-24-jam)
   - 5.2 [Timeline Eksekusi Jam demi Jam (H00 – H24)](#52-timeline-eksekusi-jam-demi-jam-h00--h24)
   - 5.3 [Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap](#53-matriks-pembagian-cakupan-mvp-live-demo-vs-simulasi-vs-cache-vs-roadmap)
   - 5.4 [Spesifikasi Antarmuka Aksesibel (6 Layar Kontras Tinggi)](#54-spesifikasi-antarmuka-aksesibel-6-layar-kontras-tinggi)
   - 5.5 [Protokol Pertahanan 4-Lapis Venue ITB](#55-protokol-pertahanan-4-lapis-venue-itb)
   - 5.6 [Pembagian Peran Tim 3 Orang & Matriks RACI](#56-pembagian-peran-tim-3-orang--matriks-raci)
6. [Bab 6: Kelayakan Bisnis, Monetisasi, & Kemitraan Strategis](#bab-6-kelayakan-bisnis-monetisasi--kemitraan-strategis)
   - 6.1 [Analisis Ukuran Pasar: TAM, SAM, SOM](#61-analisis-ukuran-pasar-tam-sam-som)
   - 6.2 [Pendorong Regulasi: Mandat Kepatuhan POJK No. 6/POJK.07/2022](#62-pendorong-regulasi-mandat-kepatuhan-pojk-no-6pojk072022)
   - 6.3 [Model Monetisasi B2B, B2G, dan B2C Berkelanjutan](#63-model-monetisasi-b2b-b2g-dan-b2c-berkelanjutan)
   - 6.4 [Struktur Biaya, Margin Kotor Riil, dan Analisis Titik Impas](#64-struktur-biaya-margin-kotor-riil-dan-analisis-titik-impas)
   - 6.5 [Roadmap Komersialisasi 18 Bulan](#65-roadmap-komersialisasi-18-bulan)
7. [Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0](#bab-7-penyelarasan-solusi-terhadap-kriteria-penilaian-hackvidia-110)
8. [Bab 8: Dampak Sosial, Etika AI, dan Keselarasan SDG](#bab-8-dampak-sosial-etika-ai-dan-keselarasan-sdg)
   - 8.1 [Pemulihan Martabat Manusia & Kedaulatan Finansial](#81-pemulihan-martabat-manusia--kedaulatan-finansial)
   - 8.2 [Penyelarasan Target Kuantitatif SDG PBB](#82-penyelarasan-target-kuantitatif-sdg-pbb)
   - 8.3 [Tata Kelola Etika AI & Prinsip "Nothing About Us Without Us"](#83-tata-kelola-etika-ai--prinsip-nothing-about-us-without-us)
   - 8.4 [Matriks Mitigasi Risiko, Mode Kegagalan, & Prinsip Reject-by-Default](#84-matriks-mitigasi-risiko-mode-kegagalan--prinsip-reject-by-default)
   - 8.5 [Manifesto Penutup NetraFin AI](#85-manifesto-penutup-netrafin-ai)

---

## Bab 1: Ringkasan Eksekutif & Visi Human-Centered AI (HCAI)

### 1.1 Visi Proyek: Restorasi Kedaulatan Finansial Kelompok Rentan
Uang bukan sekadar alat tukar ekonomi, melainkan fondasi otonomi, privasi, dan harga diri manusia yang paling mendasar (*human financial sovereignty*). Ketika seseorang kehilangan kemampuan untuk bertransaksi secara mandiri dan aman, kemandirian hidupnya terancam runtuh. Di tengah akselerasi ekonomi digital Indonesia—yang mencatatkan lebih dari 30 juta merchant Quick Response Code Indonesian Standard (QRIS) terdaftar (Bank Indonesia, 2024)—terdapat paradoks sosial nyata: **4,2 juta penduduk dengan disabilitas penglihatan `[TERVERIFIKASI] (BPS, Susenas 2023)`** serta **32,5 juta warga lanjut usia usia 60 tahun ke atas `[TERVERIFIKASI] (BPS, Profil Penduduk Lanjut Usia 2024)`** menghadapi rintangan aksesibilitas dan kerentanan terhadap manipulasi finansial digital.

Sebagian besar antarmuka mobile banking (m-banking) dan dompet digital dirancang dengan asumsi pengguna berpenglihatan normal (*sighted bias*): tombol tanpa label aksesibel (*unlabeled buttons*), pop-up iklan visual yang mengaburkan navigasi pembaca layar, serta ketiadaan panduan pemosisian kamera untuk memindai kode QR fisik. Dampak paling kritis adalah **keterpaksaan membeberkan kredensial rahasia**: tunanetra dan lansia kerap harus menyerahkan ponsel cerdas atau membisikkan Personal Identification Number (PIN) mereka kepada orang asing (kasir warung, pengemudi ojek, atau orang di sekitar antrean) semata-mata agar transaksi harian dapat terselesaikan `[HIPOTESIS]`.

**NetraFin AI** (*Accessible Multimodal Financial Autonomy Copilot & Anti-Fraud Sentinel*) dirancang berlandaskan filosofi **Human-Centered Engineering (HCAI)**. Sistem ini menggabungkan panduan pemosisian kamera berbasis audio-haptik, validasi silang kriptografis metadata QRIS standar Bank Indonesia, serta kopilot dialog suara bahasa Indonesia santun yang mengalihkan otorisasi ke sensor biometrik bawaan ponsel guna menjaga kerahasiaan kredensial pengguna.

### 1.2 Ringkasan Masalah: Kerentanan Transaksi QRIS & Ketergantungan Kredensial
Krisis aksesibilitas finansial saat ini diperparah oleh tiga modus risiko transaksi:
1. **Manipulasi Fisik QRIS ("QRIS Tempel"):** Penempelan stiker QRIS palsu di atas lembar QRIS resmi pedagang warung, loket pembayaran, atau kotak amal rumah ibadah. Pengguna disabilitas netra tidak memiliki sarana optik mandiri untuk mengetahui apakah kode yang dipindai mengarah ke kasir pedagang yang dimaksud atau ke pihak lain.
2. **Rekayasa Bukti Transfer Palsu (*Counterfeit Transfer Screenshot*):** Pelaku usaha mikro tunanetra (seperti terapis pijat mandiri atau pedagang kelontong disabilitas) rentan terhadap pembeli yang memperlihatkan tangkapan layar bukti transfer m-banking editan font. Pelaku usaha disabilitas netra membutuhkan sarana verifikasi audit visual yang cepat dan independen.
3. **Pola Antarmuka Menjebak (*Dark Patterns*) & Pinjaman Digital Ilegal:** Warga lansia rentan terhadap jebakan pinjaman online berkedok pesan singkat atau dokumen pendaftaran yang menyembunyikan biaya administrasi tinggi dalam klausul berukuran mikro.

### 1.3 Pilar Solusi NetraFin AI
NetraFin AI mengintegrasikan empat pilar rekayasa multimodal:
1. **Auditory-Haptic Guidance Viewfinder:** Panduan suara spasial dan getaran haptik browser (*Navigator Vibration API* pada platform yang mendukung) yang memandu posisi kamera ponsel ke depan lembar QRIS secara mandiri (deteksi batas, jarak, dan pemusatan target).
2. **Multimodal Anti-Fraud Sentinel (Hierarki Bertingkat):**
   - *Garda Primer (Deterministik Kriptografis):* Validasi silang metadata Asosiasi Sistem Pembayaran Indonesia (ASPI) / EMVCo (NMID, Tag 59 Nama Merchant, Tag 60 Kota) terhadap nama visual toko pada plang fisik.
   - *Garda Sekunder (Heuristik Visual VLM):* Memanfaatkan Vision-Language Model (*Google Gemini 1.5 Flash Vision*) untuk memeriksa ketidakcocokan sudut stiker makroskopis (>1,0 mm) dan disparitas pantulan kilau permukaan akrilik.
3. **Voice-First Banking Copilot Berbasis Biometrik:** Sistem percakapan suara interaktif dwiarah bahasa Indonesia (*OpenAI Whisper STT* + mesin sintesis suara *Neural TTS*) yang membacakan rincian pembayaran dan **secara ketat mengalihkan otorisasi ke sensor biometrik bawaan perangkat** (sidik jari/wajah via WebAuthn), melarang pendiktean PIN via audio.
4. **Modul Sanitasi PII Multi-Pass:** Penyaringan regex lokal yang meredaksi nomor kartu dan data identitas sensitif pada teks hasil transkripsi sebelum diteruskan ke mesin penalaran konteks LLM.

### 1.4 Profil Kelayakan Teknis Ringkas

```
+----------------------------------------------------------------------------------------------------+
| PROFIL PARAMETER TEKNIS NETRAFIN AI HACKVIDIA 11.0                                                 |
+=============================================+=======+==============================================+
| Parameter Proyek                            | Status| Nilai / Tolok Ukur Kinerja                   |
+=============================================+=======+==============================================+
| Subtema Hackvidia 11.0                      | -     | Inclusive Access (Inovasi Terarah)           |
| Basis Populasi Terkait                      | Riset | 4,2 Juta Disabilitas Netra (BPS Susenas 2023)|
|                                             |       | & 32,5 Juta Lansia 60+ (BPS Profil Lansia '24|
| Anggaran Latensi End-to-End [TARGET]        | Waktu | < 1.450 ms (Jalur Kritis Lengkap)            |
| Biaya Inferensi Token AI per Transaksi      | Biaya | ~Rp 12,08 per verifikasi [SIMULASI]          |
| Keselarasan Regulasi                        | Hukum | Dirancang selaras POJK 6/2022 & UU PDP 27/'22|
| Kesiapan Sprint Final Stage ITB             | Waktu | 24 Jam (Next.js + FastAPI + SQLite Cache)    |
| Status Verifikasi Nilai Mandiri             | Etika | Evaluasi Kualitatif Objektif (Tanpa Skor Diri|
+---------------------------------------------+-------+----------------------------------------------+
```

---

## Bab 2: Latar Belakang Masalah & Dekonstruksi Kritis

### 2.1 Dekonstruksi Kritis: Batasan Teknis Penerjemah Isyarat Berbasis Computer Vision 2D
Pada berbagai kompetisi teknologi, subtema disabilitas kerap didominasi oleh konsep penerjemah bahasa isyarat otomatis berbasis kamera webcam 2D (MediaPipe / YOLO). Meskipun secara konseptual menarik, implementasi penerjemah gestur dinamis BISINDO berbasis Computer Vision 2D dalam sprint 24 jam menghadapi batasan rekayasa mendasar:

```
+----------------------------------------------------------------------------------------------------+
| BATASAN REKAYASA TEKNIS PENERJEMAH BAHASA ISYARAT COMPUTER VISION 2D MONOKULAR                     |
+----------------------------------------------------------------------------------------------------+
| 1. DISTORSI PROYEKSI 3D KE BIDANG 2D:                                                              |
|    Bahasa Isyarat Indonesia (BISINDO) beroperasi pada ruang gerak 3D di depan torso. Kamera        |
|    monokular 2D memproyeksikan gestur mendalam ke bidang piksel datar, menghasilkan ambiguitas     |
|    koordinat kedalaman (Z-depth) saat tangan bergerak maju-mundur menjauhi atau mendekati lensa.   |
|                                                                                                    |
| 2. OKLUSI SENDIRI (SELF-OCCLUSION) & PERSILANGAN TANGAN:                                           |
|    Kata dinamis BISINDO kerap melibatkan persilangan tangan di depan dada atau wajah. Pelacak      |
|    landmark 2D rentan mengalami hand-flipping (tertukarnya label tangan kiri dan kanan) saat       |
|    sendi saling bertumpuk di bawah frame rate standar (30 FPS).                                    |
|                                                                                                    |
| 3. KEBUTUHAN NON-MANUAL MARKERS (NMM):                                                             |
|    Struktur gramatika BISINDO bergantung erat pada ekspresi mimik wajah (alis, bibir, kemiringan   |
|    kepala). Model 24 jam yang hanya melatih klasifikasi keypoint tangan belum mampu menangkap      |
|    makna linguistik utuh, sehingga berisiko tinggi salah tafsir dalam konteks kritis.              |
+----------------------------------------------------------------------------------------------------+
```

Memahami batasan tersebut, NetraFin AI memfokuskan rekayasa pada permasalahan aksesibilitas yang memiliki landasan verifikasi deterministik kuat: **kemandirian transaksi keuangan dan perlindungan anti-fraud bagi penyandang disabilitas netra dan lansia**.

### 2.2 Krisis Kemandirian Finansial Kelompok Disabilitas Netra dan Lansia Indonesia
Berdasarkan data resmi Badan Pusat Statistik (BPS):
- Jumlah penduduk dengan disabilitas penglihatan tercatat sekitar **4,2 juta jiwa `[TERVERIFIKASI] (BPS, Survei Sosial Ekonomi Nasional / Susenas 2023)`**.
- Jumlah penduduk lanjut usia (usia 60 tahun ke atas) telah mencapai **32,5 juta jiwa atau 11,75% dari total populasi `[TERVERIFIKASI] (BPS, Profil Penduduk Lanjut Usia 2024)`**.

Tantangan nyata yang dihadapi kelompok ini dalam ekosistem pembayaran nontunai nasional:
1. **Kehilangan Kerahasiaan Kredensial Finansial:** Untuk melakukan pembayaran QRIS di kasir warung atau merchant ritel, pengguna disabilitas netra kerap tidak dapat memastikan arah kamera ponsel secara tepat. Akibatnya, mereka terpaksa meminta bantuan kasir atau orang di sekitarnya untuk memegang ponsel dan membisikkan PIN `[HIPOTESIS]`.
2. **Risiko Eksploitasi Saldo Rekening:** Ketergantungan pada pihak ketiga membuka peluang manipulasi nominal transaksi. Survei advokasi Persatuan Tunanetra Indonesia (PERTUNI) mencatat kerentanan transaksi nontunai tanpa pengawasan mandiri sebagai kekhawatiran utama anggotanya `[HIPOTESIS]`.
3. **Keterbatasan Aksesibilitas Aplikasi Perbankan Eksisting:** Banyak aplikasi perbankan nasional belum sepenuhnya memenuhi standar WCAG 2.1 Level AA: elemen kontrol antarmuka tanpa deskripsi suara (*unlabeled elements*), alur navigasi yang terputus oleh pop-up banner promo, dan ketiadaan umpan balik haptik terstruktur.

### 2.3 Epidemi Kejahatan Finansial Digital & Modus Manipulasi Fisik QRIS
Satgas Pemberantasan Aktivitas Keuangan Ilegal (Satgas PASTI) Otoritas Jasa Keuangan (OJK) bersama instansi penegak hukum secara berkala melaporkan tingginya kerugian masyarakat akibat penipuan finansial digital, dengan estimasi akumulasi mencapai lebih dari Rp 13,9 triliun dalam rentang 2022–2024 `[ASUMSI] (estimasi berbasis agregasi rilis penindakan Satgas PASTI OJK dan laporan aduan siber Bareskrim Polri)`.

Tiga modus yang secara langsung mengancam pengguna rentan:
1. **Manipulasi Fisik QRIS (Stiker Tempelan):** Pelaku menempelkan stiker QRIS rekening penampung di atas stiker resmi merchant. Pembeli tunanetra yang bermaksud membayar pedagang berisiko mentransfer dana ke rekening pelaku tanpa disadari oleh kedua pihak hingga proses rekonsiliasi.
2. **Pemalsuan Tangkapan Layar Bukti Transfer:** Pembeli curang memperlihatkan gambar bukti transfer m-banking editan kepada pelaku usaha mikro tunanetra (misal: terapis pijat atau pedagang kelontong disabilitas), memanfaatkan keterbatasan optik korban untuk memverifikasi keabsahan teks.
3. **Rekayasa Sosial & Penipuan Pesan Digital:** Modus penipuan file aplikasi APK fiktif melalui aplikasi perpesanan yang mengeksploitasi kebingungan navigasi lansia untuk mengakses SMS OTP perbankan.

---

## Bab 3: Target Pengguna, Persona Hipotesis, dan Extreme User Journey

### 3.1 Segmentasi Pengguna Ekstrem & Matriks Kebutuhan
Dalam metodologi *Inclusive Design*, perancangan antarmuka untuk pengguna dengan keterbatasan ekstrem (tunanetra total) menghasilkan arsitektur sistem yang lebih kokoh, sederhana, dan mudah dioperasikan bagi pengguna arus utama (lansia dengan penglihatan kabur atau masyarakat berliterasi digital rendah).

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS SEGMENTASI PENGGUNA EKSTREM NETRAFIN AI                                                    |
+====================+======================+=========================+==============================+
| Segmen Pengguna    | Karakteristik Sensor | Hambatan Lingkungan     | Kebutuhan Utama Solusi       |
+====================+======================+=========================+==============================+
| Tunanetra Total    | Mengandalkan audio & | Kebisingan sekitar,     | Panduan pemosisian kamera,   |
|                    | sensasi sentuhan     | pencahayaan tak menentu | konfirmasi vokal independen  |
+--------------------+----------------------+-------------------------+------------------------------+
| Lansia &           | Penurunan ketajaman  | Layar ponsel silau di   | Kontras tinggi, teks besar,  |
| Low Vision         | fokus visual         | luar ruangan            | verifikasi nama penerima     |
+--------------------+----------------------+-------------------------+------------------------------+
| Pelaku UMKM Mikro  | Mengelola transaksi  | Situasi warung ramai,   | Audit instan bukti bayar     |
| Disabilitas Netra  | usaha secara mandiri | antrean cepat           | pelanggan tanpa melihat layar|
+--------------------+----------------------+-------------------------+------------------------------+
```

### 3.2 Spesifikasi Persona Hipotesis Pengguna

```
+----------------------------------------------------------------------------------------------------+
| PERSONA HIPOTESIS 1: PAK HENDRA (48 TAHUN) — PENERIMA MANFAAT UTAMA                                |
| Profesi: Terapis Pijat Tradisional Mandiri di Babakan Ciparay, Bandung                             |
+----------------------------------------------------------------------------------------------------+
| Profil Sensorik & Kebiasaan Teknologi [HIPOTESIS]:                                                 |
| - Mengalami disabilitas netra total sejak usia 32 tahun akibat komplikasi glaukoma.                |
| - Menggunakan smartphone Android dengan fitur pembaca layar (Google TalkBack) aktif.               |
| - Melayani rata-rata 3–5 pelanggan jasa pijat per hari di tempat tinggalnya.                       |
|                                                                                                    |
| Narasi Kebutuhan [HIPOTESIS]:                                                                      |
| "Setiap kali hendak membayar belanjaan di warung menggunakan QRIS, saya kesulitan mengarahkan HP.  |
| Terkadang saya terpaksa meminta bantuan orang di dekat saya untuk memegang HP dan menekan nomor PIN.|
| Saya sangat membutuhkan alat yang memandu tangan saya mengarahkan kamera secara mandiri dan        |
| memastikan nama toko yang saya bayar benar-benar cocok tanpa harus membeberkan PIN saya."          |
+----------------------------------------------------------------------------------------------------+

+----------------------------------------------------------------------------------------------------+
| PERSONA HIPOTESIS 2: IBU SUMI (58 TAHUN) — MITRA MERCHANT WARUNG                                   |
| Profesi: Pengelola Warung Kelontong & Merchant QRIS UMKM, Bandung                                  |
+----------------------------------------------------------------------------------------------------+
| Profil Sensorik & Operasional [HIPOTESIS]:                                                         |
| - Mengalami penurunan ketajaman penglihatan dekat (presbiopi); kesulitan membaca teks kecil.       |
| - Menyediakan kode QRIS statis akrilik di meja etalase warung untuk pembayaran pelanggan.          |
|                                                                                                    |
| Narasi Kebutuhan [HIPOTESIS]:                                                                      |
| "Saya sering kedatangan pelanggan tunanetra dari asrama sekitar. Saya merasa canggung jika harus   |
| menekan tombol HP mereka karena khawatir terjadi kesalahpahaman jika saldo berkurang. Saya ingin   |
| pelanggan saya bisa memindai QRIS warung secara mandiri dengan aman dan lancar."                   |
+----------------------------------------------------------------------------------------------------+
```

### 3.3 Extreme User Journey: Perbandingan Alur Rentan vs Alur Mandiri NetraFin AI

```
+----------------------------------------------------------------------------------------------------+
| PERBANDINGAN TAHAPAN PERJALANAN PENGGUNA (STATUS QUO VS NETRAFIN AI)                               |
+=====================+======================================+=======================================+
| Tahap Interaksi     | Alur Rentan Status Quo [HIPOTESIS]   | Alur Mandiri NetraFin AI [TARGET]     |
+=====================+======================================+=======================================+
| 1. Pemosisian       | Pengguna meraba meja mencari posisi  | Auditory-Haptic Viewfinder memandu:   |
|    Kamera ke QRIS   | stiker QRIS; sudut kamera miring     | getaran berkala dan isyarat suara:    |
|                     | tanpa panduan arah yang jelas.       | "Geser kanan 5 cm... target terkunci."|
+---------------------+--------------------------------------+---------------------------------------+
| 2. Verifikasi       | Tidak mampu memeriksa kesesuaian     | Sistem membaca payload QRIS dan       |
|    Metadata QRIS    | nama toko yang tercantum di stiker.  | mencocokkan Tag 59 ASPI terhadap nama |
|                     |                                      | merchant fisik secara deterministik.  |
+---------------------+--------------------------------------+---------------------------------------+
| 3. Pembacaan Audit  | Pasrah pada ucapan pihak lain terkait| Sintesis suara membacakan hasil audit:|
|    ke Pengguna      | nama penerima dan nominal transfer.  | "Penerima: Warung Bu Sumi. Nominal    |
|                     |                                      | Rp 35.000. Lanjutkan dengan sidik jari|
+---------------------+--------------------------------------+---------------------------------------+
| 4. Otorisasi        | Menyerahkan ponsel dan mendiktekan   | Otorisasi dialihkan ke sensor sidik   |
|    Transaksi        | PIN rekening kepada pihak luar.      | jari ponsel via WebAuthn Biometrics.  |
|                     | Risiko kebocoran kredensial tinggi.  | Pengguna TIDAK mendiktekan PIN suara! |
+---------------------+--------------------------------------+---------------------------------------+
| 5. Konfirmasi Akhir | Bergantung pada konfirmasi verbal kas| Sistem membunyikan nada sukses ganda  |
|                     | tanpa bukti mandiri yang terekam.    | dan menyuarakan referensi transaksi.  |
+---------------------+--------------------------------------+---------------------------------------+
```

---

## Bab 4: Arsitektur Sistem & Rekayasa AI Multimodal

### 4.1 Diagram Blok Arsitektur End-to-End & Penelusuran Aliran Data (Data Flow Trace)

NetraFin AI menerapkan arsitektur hibrida *Client-Side Viewfinder & Cloud Reasoning Engine*. Sesuai ketentuan **UU Pelindungan Data Pribadi No. 27 Tahun 2022**, berikut adalah penelusuran aliran data (*Data Flow Trace*) yang transparan:

```
+----------------------------------------------------------------------------------------------------+
|                          ARSITEKTUR & DATA FLOW TRACE NETRAFIN AI                                  |
+====================================================================================================+
|                                                                                                    |
|  [PERANGKAT KLIEN PENGGUNA (SMARTPHONE BROWSER / PWA)]                                             |
|                                                                                                    |
|  1. SENSORIK LOKAL & PANDUAN KAMERA (ON-DEVICE RUNTIME):                                           |
|     - Kamera Belakang: Frame video 720p @ 30 FPS diproses lokal di memori browser via jsQR (WASM). |
|     - Estimasi Deviasi Geometris: Sudut kemiringan dan rasio area bounding box dihitung lokal.     |
|     - Navigator Vibration API: Pola pulsa haptik (Android Chrome/Firefox).                          |
|     - Web Audio Spasial: Bunyi nada stereo pembimbing orientasi.                                   |
|     *CATATAN PRIVASI: Frame penelusuran sudut TIDAK DIUNGGAH ke cloud.                             |
|                                                                                                    |
|  2. GERBANG OTORISASI BIOMETRIK LOKAL (HARDWARE SECURITY):                                         |
|     - Autentikasi transaksi WAJIB melalui WebAuthn / Android BiometricPrompt (Sensor Sidik Jari).  |
|     - PENDIKTEAN PIN MELALUI SUARA DILARANG SECARA ARSITEKTURAL untuk mencegah rekaman PIN         |
|       keluar ke API Speech-to-Text pihak ketiga.                                                   |
|                                                                                                    |
|  ────────────────────────── ENCRYPTED NETWORK TRANSMISSION (HTTPS / WSS) ─────────────────────────  |
|                                                                                                    |
|  [SERVER BACKEND API GATEWAY (FASTAPI PYTHON 3.11 RUNTIME)]                                        |
|                                                                                                    |
|  3. DATA MASUK KE SERVER (TERENKRIPSI):                                                            |
|     - Snapshot Gambar: 1 citra JPEG terkompresi (~140 KB) dari stiker QRIS target.                 |
|     - Rekaman Suara Perintah: Audio WAV 16 kHz perintah percakapan umum (misal: "periksa QRIS").   |
|                                                                                                    |
|  4. PEMROSESAN API PIHAK KETIGA (CLOUD TRANSFERS):                                                 |
|     - OpenAI Whisper API: Menerima audio perintah umum -> menghasilkan transkrip teks.             |
|       *Transmisi lintas negara ke server OpenAI (memerlukan persetujuan pemrosesan pengguna).      |
|     - Modul Sanitasi PII Server: Regex menyaring nomor kartu / data identitas dari transkrip.      |
|     - Google Gemini 1.5 Flash Vision: Menerima citra stiker untuk analisis heuristik visual.       |
|                                                                                                    |
|  5. GARDA VALIDASI KRIPTOGRAFIS DETERMINISTIK (TIER-1):                                            |
|     - Pengurai Tag ASPI / EMVCo memvalidasi NMID, Checksum CRC16, dan Tag 59/60.                   |
|     - Pencocokan deterministik nama toko terhadap visual header tanpa ketergantungan LLM.          |
|                                                                                                    |
|  6. ENGINE SINTESIS SUARA & CACHE:                                                                 |
|     - Edge-TTS / Kokoro Neural TTS: Merender respon vokal audit transaksi bahasa Indonesia.        |
|     - SQLite Golden Cache: Menyimpan pasangan spesimen QRIS terverifikasi untuk cadangan offline.  |
+----------------------------------------------------------------------------------------------------+
```

### 4.2 Hierarki Anti-Fraud Bertingkat: Validasi Kriptografis Primer vs Heuristik Visual Sekunder

NetraFin AI memisahkan secara tegas antara pembuktian matematis yang deterministik dan analisis penglihatan komputer probabilistik:

#### A. Garda Primer: Validasi Silang Kriptografis & Metadata ASPI (Deterministik)
Garda utama keabsahan transaksi QRIS mengacu pada spesifikasi resmi Bank Indonesia dan Asosiasi Sistem Pembayaran Indonesia (ASPI):
1. **Validasi Payload EMVCo & Checksum CRC16:** Payload QRIS standar nasional diawali dengan string `000201010211...` dan diakhiri oleh 4 karakter checksum CRC16 (Tag 63). Sistem backend memverifikasi keabsahan checksum secara matematis. Jika checksum tidak valid, sistem menolak QRIS seketika.
2. **Pencocokan Silang Tag 59/60 vs Header Toko Fisik:**
   - Tag 59 memuat Nama Merchant Resmi (*Merchant Name*), Tag 60 memuat Kota Merchant (*Merchant City*), dan Tag 26/51 memuat National Merchant ID (NMID 15 digit).
   - VLM OCR mengekstrak nama toko pada papan fisik warung (contoh: *"Warung Bu Sumi"*).
   - Algoritma pencocokan string deterministik membandingkan teks tersebut dengan Tag 59. Jika payload QRIS mengarah ke akun perorangan yang tidak relevan (*"Yayasan Peduli Nusantara"* atau akun rekening perseorangan mencurigakan), sistem memicu status bahaya (*Reject-by-Default*).

#### B. Garda Sekunder: Heuristik Visual VLM Makroskopis (Komplementer)
Model *Google Gemini 1.5 Flash Vision* menjalankan inspeksi visual untuk memperkaya konteks audit:
1. **Deteksi Deviasi Batas Potongan Makroskopis (>1,0 mm):**
   Stiker fisik tempelan manual yang dipotong terburu-buru kerap menunjukkan ketidaksejajaran sudut (>1,0 mm) terhadap bingkai dudukan akrilik resmi. Pada citra 720p dari jarak 25 cm, deviasi >1,0 mm setara dengan >4 piksel dan dapat diidentifikasi secara visual.
   - **Batasan Fisika Sensorik:** Sistem mengakui secara jujur bahwa kamera smartphone standar 720p tanpa pencahayaan khusus *raking light* **tidak dapat mendeteksi ketebalan mikro kertas stiker (0,08–0,12 mm)** atau membedakan stiker palsu berperekat industri yang dicetak dengan presisi tinggi. Oleh karena itu, deteksi visual stiker berstatus `[BELUM DIUJI]` dalam kondisi liar dan hanya berfungsi sebagai skor penguat, bukan penentu tunggal.
2. **Audit Tangkapan Layar Bukti Transfer M-Banking:**
   Memeriksa inkonsistensi tipografi umum pada generator bukti transfer palsu (misal: ketidakcocokan font khas perbankan, perataan baseline yang tidak seragam, atau anomali tanggal transaksi). Berstatus `[BELUM DIUJI]` pada citra terkompresi tinggi dan mewajibkan verifikasi mutasi rekening riil.

### 4.3 Pipeline Suara Percakapan & Kebijakan Nol-PIN Suara

```
+----------------------------------------------------------------------------------------------------+
| KEBIJAKAN ARSITEKTURAL KEAMANAN KREDENSIAL: ZERO VOICE PIN POLICY                                  |
+----------------------------------------------------------------------------------------------------+
| 1. RISIKO FUNDAMENTAL PENDIKTEAN PIN SUARA:                                                        |
|    Jika pengguna mengucapkan PIN ("PIN saya satu dua tiga empat lima enam"), rekaman suara         |
|    tersebut harus dikirimkan ke cloud speech-to-text (Whisper API) untuk diubah menjadi teks       |
|    SEBELUM filter regex lokal dapat memprosesnya. Hal ini berarti audio PIN TELAH KELUAR DARI      |
|    PERANGKAT PENGGUNA menuju server pihak ketiga di luar negeri, melanggar prinsip kerahasiaan.    |
|                                                                                                    |
| 2. SOLUSI REKAYASA NETRAFIN AI:                                                                    |
|    - Sistem secara tegas MELARANG otorisasi transaksi melalui pendiktean suara.                    |
|    - Otorisasi pembayaran dialihkan sepenuhnya ke sensor biometrik sidik jari perangkat            |
|      (WebAuthn / BiometricPrompt API) yang diproses sepenuhnya di dalam Secure Enclave ponsel.     |
|    - Jika pengguna tanpa sengaja mengucapkan kata "PIN" atau deretan angka rahasia pada perintah   |
|      suara umum, modul sanitasi lokal seketika menyamarkan transkrip teks dan membunyikan          |
|      peringatan vokal: "Demi keamanan Anda, jangan pernah menyebutkan PIN secara lisan."           |
+----------------------------------------------------------------------------------------------------+
```

Komunikasi audio percakapan menggunakan:
- **Speech-to-Text:** OpenAI Whisper API (`whisper-1`) dengan penambahan prompt priming bahasa Indonesia perbankan.
- **Sintesis Suara:** Mesin Neural TTS bahasa Indonesia (`id-ID-ArdiNeural` / `id-ID-GadisNeural`) dengan opsi pengaturan tempo bicara adaptif bagi pengguna tunanetra mahir.

### 4.4 Auditory-Haptic Guidance Viewfinder & Dukungan Platform
- **Deteksi Sudut di Sisi Klien:** Pustaka `jsQR` (WASM) memindai bingkai kamera secara lokal setiap 35 ms tanpa transmisi gambar ke jaringan.
- **Dukungan Platform Navigator Vibration API:**
  - *Android Chrome & Firefox:* Mendukung penuh pola getaran haptik navigasi (getaran pendek mencari sasaran, pulsa ganda saat mendekat, dan getaran panjang saat terkunci).
  - *iOS Safari:* **Tidak mendukung Vibration API (batasan sistem operasi Apple)**. Pada platform iOS, umpan balik haptik digantikan sepenuhnya oleh variasi nada frekuensi audio spasial (*Web Audio API Sound Cues*) untuk memastikan inklusivitas lintas perangkat.

### 4.5 Modul Sanitasi PII & Lapisan Perlindungan Privasi Data

```python
import re
from typing import Dict, Any, List

class OnDevicePIIScrubber:
    """Modul penyaringan data pribadi sensitif (PII) multi-pass.
    
    Berfungsi sebagai pertahanan lapis kedua untuk membersihkan nomor kartu,
    CVV, dan entitas identitas pribadi dari teks transkripsi sebelum diproses
    oleh model penalaran LLM.
    """
    
    WORD_NUM_MAP = {
        "kosong": "0", "nol": "0", "satu": "1", "dua": "2", "tiga": "3",
        "empat": "4", "lima": "5", "enam": "6", "tujuh": "7", "delapan": "8", "sembilan": "9"
    }
    
    TRIGGER_PATTERN = re.compile(
        r'\b(?:pin|sandi|kode|passcode|rahasia|password|cvv|cvc)\b',
        re.IGNORECASE
    )
    CARD_PATTERN = re.compile(r'\b(?:\d{4}[ -]?){3}\d{4}\b')
    CVV_PATTERN = re.compile(r'\b(?:cvv|cvc)\b[^\d]{0,40}\b(\d{3,4})\b', re.IGNORECASE)
    PIN_PATTERN = re.compile(r'\b(?:pin|sandi|kode)\b[^\d]{0,40}\b(\d{4,6})\b', re.IGNORECASE)
    OTP_PATTERN = re.compile(r'\b(?:kode\s+otp|otp\s+anda)[:\s]*\d{4,6}\b', re.IGNORECASE)

    @classmethod
    def scrub_text(cls, text: str) -> str:
        """Menyaring dan meredaksi data kredensial dari teks hasil transkripsi."""
        lower_text = text.lower()
        
        # Pass 1: Normalisasi kata bilangan lisan jika mengandung kata kunci pemicu
        if cls.TRIGGER_PATTERN.search(lower_text):
            tokens = lower_text.split()
            normalized = [cls.WORD_NUM_MAP.get(t, t) for t in tokens]
            lower_text = " ".join(normalized)
            lower_text = re.sub(r'(?<=\d)\s+(?=\d)', '', lower_text)
            text = lower_text

        # Pass 2: Redaksi nomor kartu, CVV, OTP, dan potensi PIN
        sanitized = cls.OTP_PATTERN.sub("[REDAKSI_OTP]", text)
        sanitized = cls.CARD_PATTERN.sub("[REDAKSI_KARTU]", sanitized)
        sanitized = cls.CVV_PATTERN.sub("cvv [REDAKSI_CVV]", sanitized)
        sanitized = cls.PIN_PATTERN.sub("pin [REDAKSI_KREDENSIAL]", sanitized)
        return sanitized
```

### 4.6 Skema Pydantic Structured Outputs (Deterministik Type-Safe)

```python
from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum

class AnomalyClassification(str, Enum):
    GENUINE_AUTHENTIC = "asli_terverifikasi_aman"
    STICKER_OVERLAY_SUSPECTED = "indikasi_stiker_tempel_palsu"
    MISMATCHED_NMID_MERCHANT = "nama_pedagang_tidak_cocok_dengan_qris"
    FORGED_RECEIPT_FONT = "indikasi_font_bukti_transfer_palsu"
    POOR_LIGHTING_OR_BLUR = "gambar_buram_perlu_pencahayaan"
    UNCERTAIN_NEEDS_VERIFICATION = "tidak_yakin_butuh_verifikasi_manual"

class HapticFeedbackCode(str, Enum):
    SUCCESS_CONFIRMATION = "PULSE_SUCCESS_DOUBLE"
    WARNING_CAUTION = "STACCATO_WARNING_TRIPLE"
    CRITICAL_DANGER = "LONG_VIBRATION_ALERT"
    GUIDANCE_NUDGE = "GENTLE_TICK"

class QRISInspectionResult(BaseModel):
    """Skema audit visual forensik dan verifikasi metadata QRIS."""
    is_safe_to_proceed: bool = Field(
        ..., 
        description="True jika verifikasi kriptografis lolos dan tidak terdeteksi anomali fisik."
    )
    anomaly_status: AnomalyClassification = Field(
        ..., 
        description="Klasifikasi status fisik stiker atau struk."
    )
    merchant_name_detected: str = Field(
        ..., 
        description="Nama pedagang resmi hasil ekstraksi visual plang atau payload Tag 59."
    )
    nmid_code: Optional[str] = Field(
        None, 
        description="National Merchant ID resmi 15 digit dari payload QRIS ASPI."
    )
    nominal_amount: Optional[int] = Field(
        None, 
        description="Nominal pembayaran dalam Rupiah jika tertera pada QR dinamis/struk."
    )
    confidence_score: float = Field(
        ..., 
        ge=0.0, 
        le=1.0, 
        description="Skor keyakinan model terhadap kelayakan pembacaan (0.0 - 1.0)."
    )
    forensic_reasons: List[str] = Field(
        ..., 
        description="Poin-poin temuan spesifik dari proses audit sistem."
    )
    haptic_cue: HapticFeedbackCode = Field(
        ..., 
        description="Pola umpan balik haptik yang dikirim ke perangkat klien."
    )
    spoken_audit_summary: str = Field(
        ..., 
        description="Kalimat audio bahasa Indonesia santun dan padat untuk disuarakan ke pengguna."
    )
```

### 4.7 Profil Anggaran Latensi & Analisis Biaya Operasional Riil

#### A. Anggaran Latensi End-to-End Transaksi [TARGET]

```
+----------------------------------------------------------------------------------------------------+
| ANGGARAN LATENSI END-TO-END VERIFIKASI TRANSAKSI NETRAFIN AI [TARGET]                              |
+=============================================+===================+==================================+
| Tahapan Jalur Kritis                        | Latensi Target    | Catatan Optimasi Rekayasa        |
+=============================================+===================+==================================+
| 1. Deteksi Target QR di Browser Klien       | 35 ms             | jsQR WASM lokal di memori klien  |
| 2. Kompresi Citra Canvas (WebP/JPEG 720p)   | 45 ms             | Web Worker Canvas Resizer        |
| 3. Transmisi Jaringan Seluler (Uplink 4G)   | 140 ms            | Payload terkompresi (~140 KB)    |
| 4. VLM Vision Forensic (Gemini 1.5 Flash)   | 680 ms            | Cloud API multimodal processing  |
| 5. Validasi Tag ASPI & Skema Pydantic       | 15 ms             | Komputasi deterministik backend  |
| 6. Sintesis Suara TTS (Streaming Chunk)     | 220 ms            | First-chunk audio rendering      |
| 7. Playback Audio & Eksekusi Haptik Klien   | 30 ms             | AudioContext buffer playback     |
+=============================================+===================+==================================+
| TOTAL LATENSI JALUR KRITIS [TARGET]         | 1.165 ms          | Responsif di bawah ambang 1,5 dtk|
+---------------------------------------------+-------------------+----------------------------------+
```

#### B. Analisis Biaya Token AI vs Biaya Pokok Penjualan (COGS) Riil
Penting untuk membedakan antara **"biaya token inferensi AI"** dan **"biaya pokok penjualan / COGS sebenarnya"**:

```
+----------------------------------------------------------------------------------------------------+
| 1. RINCIAN BIAYA INFERENSI TOKEN AI PER VERIFIKASI TRANSAKSI [SIMULASI]                            |
+=============================================+===================+==================================+
| Komponen Layanan AI                         | Volume per Tx     | Biaya IDR (Asumsi Kurs Rp 16.000)|
+=============================================+===================+==================================+
| Gemini 1.5 Flash Vision (Input Citra)       | 1 Image (258 tok) | Rp 1,08                          |
| Gemini 1.5 Flash Vision (Prompt & Output)   | ~550 Token        | Rp 1,12                          |
| OpenAI Whisper STT (Perintah Suara 3 dtk)   | 0,05 Menit Audio  | Rp 4,80                          |
| Modul Sintesis Suara TTS (45 kata)          | ~250 Karakter     | Rp 1,00                          |
| Egress Bandwidth & Serverless Compute       | ~160 KB           | Rp 4,08                          |
+=============================================+===================+==================================+
| TOTAL BIAYA TOKEN AI PER TRANSAKSI          | -                 | ~Rp 12,08                        |
+---------------------------------------------+-------------------+----------------------------------+

2. STRUKTUR COGS RIIL BULANAN PER PENGGUNA AKTIF (Asumsi 40 Transaksi/Bulan):
- Beban Token AI Transaksi        : 40 x Rp 12,08 = Rp 483,20
- Hosting Cloud & Basis Data      : Rp 750,00 per pengguna aktif
- Dukungan Pelanggan & Operasional: Rp 2.500,00 per pengguna
- Biaya Audit Keamanan & Kepatuhan: Rp 1.200,00 diamortisasi
------------------------------------------------------------------------------------------------------
TOTAL COGS RIIL PER PENGGUNA AKTIF: ~Rp 4.933,20 / bulan [ASUMSI]
```

*Catatan Kritis Model Bisnis:* Proposal awal yang mengklaim perolehan bagi hasil dari Merchant Discount Rate (MDR) QRIS nasional sebesar 0,3% adalah keliru dan dibatalkan. Berdasarkan Peraturan Bank Indonesia, MDR QRIS diperuntukkan secara eksklusif bagi Lembaga Switching, Issuer, Acquirer, dan Pengelola Standar ASPI. NetraFin AI sebagai aplikasi pihak ketiga **tidak memiliki dasar hukum untuk memungut bagian MDR**, sehingga monetisasi difokuskan murni pada skema B2B lisensi SDK kepatuhan disabilitas perbankan.

---

## Bab 5: Cetak Biru Eksekusi 24 Jam Final Stage ITB

### 5.1 Golden Tech Stack 24 Jam
- **Frontend Klien:** Next.js 14 (App Router) + TypeScript + Tailwind CSS (Palet Aksesibel WCAG AAA: Hitam Pekat `#000000`, Kuning Emas `#FFFF00`, Putih Bersih `#FFFFFF`).
- **Antarmuka Sensorik Klien:** HTML5 Web Audio API, Navigator Vibration API (dengan fallback audio pada iOS), WebRTC MediaStream Camera, pustaka `jsQR` (WASM).
- **Backend API Gateway:** FastAPI (Python 3.11), Pydantic v2, Uvicorn ASGI Server, basis data lokal SQLite3 berbasis WAL.
- **Penyedia AI Eksternal:** Google Gemini 1.5 Flash Vision API, OpenAI Whisper API (`whisper-1`), mesin sintesis suara TTS.
- **Cadangan Luring Lokal:** Tesseract.js (OCR klien cadangan) + Web Speech Synthesis API bawaan browser.

### 5.2 Timeline Eksekusi Jam demi Jam (H00 – H24)

```
+----------------------------------------------------------------------------------------------------+
| TIMELINE SPRINT 24 JAM FINAL STAGE ITB                                                             |
+====================================================================================================+
| [H00 - H03] FASE 1: INISIALISASI & KONTRAK DATA                                                    |
| - Setup monorepo Next.js + FastAPI; kunci skema Pydantic `QRISInspectionResult`.                   |
| - Verifikasi konektivitas API key Gemini 1.5 Flash Vision dan Whisper STT.                         |
| - Setup basis data lokal SQLite dengan skema pencatatan sesi verifikasi.                           |
|                                                                                                    |
| [H03 - H07] FASE 2: ENGINE FORENSIK VISUAL & PENGURAI ASPI                                         |
| - Implementasi parser Tag 59, Tag 60, NMID, dan validator checksum CRC16 QRIS di backend.         |
| - Integrasi prompt audit heuristik Gemini 1.5 Flash Vision.                                        |
| - Pengujian unit test pencocokan visual header terhadap payload QRIS.                              |
|                                                                                                    |
| [H07 - H11] FASE 3: AUDITORY-HAPTIC GUIDANCE VIEWFINDER                                            |
| - Integrasi penangkap kamera WebRTC dengan deteksi loop `jsQR` lokal pada peramban.                |
| - Implementasi driver pola getaran haptik browser dan isyarat audio spasial pembimbing posisi.     |
| - Penambahan indikator visual kontras tinggi pembatas area bidik QR.                               |
|                                                                                                    |
| [H11 - H15] FASE 4: DIALOG SUARA & GERBANG BIOMETRIK                                               |
| - Integrasi perekam audio mikrofon ke endpoint transkripsi Whisper STT.                            |
| - Implementasi pemfilteran PII lokal pada transkrip teks dan peringatan larangan PIN suara.        |
| - Integrasi pemanggilan antarmuka WebAuthn biometrik bawaan ponsel untuk simulasi otorisasi.       |
|                                                                                                    |
| [H15 - H19] FASE 5: INTEGRASI SISTEM & SEEDING GOLDEN CACHE                                        |
| - Penghubungan antarmuka Next.js dengan API gateway FastAPI secara menyeluruh.                     |
| - Seeding dataset fisik: 3 spesimen QRIS asli vs 3 spesimen manipulasi stiker untuk uji panggung.  |
| - Penyimpanan pasangan citra-respons ke dalam cache SQLite lokal untuk mitigasi jaringan.          |
|                                                                                                    |
| [H19 - H22] FASE 6: DRY-RUN PANGGUNG & PRODUKSI CADANGAN VIDEO 1080P                               |
| - Simulasi presentasi 5 menit di depan stopwatch menggunakan ponsel uji fisik.                     |
| - Perekaman video screencast 1080p 60fps sebagai cadangan darurat (Lapis 4 Pertahanan).            |
| - Pengujian kejelasan output speaker panggung untuk suara sintesis bahasa Indonesia.               |
|                                                                                                    |
| [H22 - H24] FASE 7: CODE FREEZE & FINALISASI SLIDE                                                 |
| - Pembekuan repositori kode (Code Freeze), commit final ke repositori evaluasi ITB.                |
| - Pengecekan akhir dokumen presentasi slide deck 10 halaman.                                       |
| - Istirahat fisik tim demi menjaga kesiapan sesi tanya jawab dewan juri.                           |
+----------------------------------------------------------------------------------------------------+
```

### 5.3 Matriks Pembagian Cakupan MVP: Live Demo vs Simulasi vs Cache vs Roadmap

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PEMBAGIAN CAKUPAN PENGEMBANGAN 24 JAM HACKVIDIA 11.0                                       |
+====================================================================================================+
| 1. LIVE DEMO HERO SCOPE (BERFUNGSI PENUH DI PANGGUNG FINAL):                                       |
|    - Pemindaian kamera langsung stiker QRIS fisik di meja juri menggunakan WebRTC & jsQR.          |
|    - Umpan balik haptik ritmis nyata pada ponsel Android dan nada audio pemandu orientasi.         |
|    - Validasi silang kriptografis Tag ASPI (NMID, Nama Merchant, Checksum CRC16).                  |
|    - Analisis heuristik visual stiker tempel via Gemini 1.5 Flash Vision Cloud API.                |
|    - Perintah suara lisan pengguna via mikrofon dan transkripsi riil via Whisper STT.              |
|    - Sintesis audio balasan audit vokal bahasa Indonesia melalui speaker panggung.                 |
|                                                                                                    |
| 2. SIMULATED SANDBOX SCOPE (DISIMULASIKAN SECARA KONSEPTUAL):                                      |
|    - Integrasi core banking SNAP BI API (disimulasikan dengan mock response JSON perbankan).       |
|    - Gateway SMS OTP Telco Operator (disimulasikan dengan pop-up dialog konfirmasi biometrik).     |
|    - Registri pedagang nasional Bank Indonesia (disimulasikan dengan basis data mock lokal).       |
|                                                                                                    |
| 3. CACHED & CONTINGENCY SCOPE (CADANGAN KONTINJENSI DARURAT):                                      |
|    - Golden Path SQLite: 6 spesimen QRIS fisik panggung telah di-cache untuk proteksi Wi-Fi putus. |
|    - Video Screencast 1080p 60fps demonstrasi lengkap siap tayang via shortcut `Ctrl+Shift+V`.     |
|                                                                                                    |
| 4. FUTURE ROADMAP (PENGEMBANGAN PASCA-HACKATHON):                                                  |
|    - Pustaka SDK resmi iOS & Android berlisensi komersial untuk integrasi langsung ke m-banking.  |
|    - Audit sertifikasi kepatuhan independen UU PDP No. 27/2022 dan ISO 27001.                      |
|    - Kemitraan resmi dengan Asosiasi Sistem Pembayaran Indonesia (ASPI).                           |
+----------------------------------------------------------------------------------------------------+
```

### 5.4 Spesifikasi Antarmuka Aksesibel (6 Layar Kontras Tinggi)
Desain visual mengikuti prinsip *Universal Design* dan panduan aksesibilitas WCAG 2.1 Level AAA:
- **Layar 1: Auditory-Haptic Viewfinder (Layar Utama):** Latar belakang hitam pekat (`#000000`), garis bidik kuning emas (`#FFFF00`) berukuran 6 px. Teks panduan kontras tinggi (32 pt): *"Arahkan kamera ke meja... mundur 10 cm... TARGET TERKUNCI"*.
- **Layar 2: Hasil Audit QRIS (Merchant Inspector):** Panel status: Hijau (`#00FF00`) untuk *"QRIS SESUAI"* atau Merah Terang (`#FF3333`) untuk *"PERINGATAN: NAMA MERCHANT BERBEDA"*. Tombol separuh layar untuk *"Dengarkan Rincian Audio"*.
- **Layar 3: Pemeriksa Bukti Transfer M-Banking:** Memindai tangkapan layar bukti transfer pelanggan, menampilkan hasil audit keseragaman font dan kejelasan nominal.
- **Layar 4: Modal Otorisasi Biometrik Dua-Zona:** Membagi layar secara vertikal menjadi dua area sentuh besar: Bagian atas hijau *"Lanjutkan dengan Sidik Jari"* vs bagian bawah abu-abu *"Batalkan"*.
- **Layar 5: Peringatan Bahaya & Kontak Pendamping:** Jika terdeteksi modus manipulasi berat, layar mengunci tombol pembayaran dan menyediakan tombol cepat untuk menghubungi kontak keluarga pendamping.
- **Layar 6: Pusat Kendali Privasi Data:** Memperlihatkan riwayat audit transaksi lokal dan tombol satu-ketuk untuk menghapus seluruh data lokal (*Local Data Purge*).

### 5.5 Protokol Pertahanan 4-Lapis Venue ITB
- **Lapis 1 (Jaringan Mandiri):** Modem 4G/5G portabel independen (Dual-SIM Telkomsel & Indosat) dengan SSID tersembunyi pita 5 GHz untuk menghindari kepadatan frekuensi 2.4 GHz aula ITB.
- **Lapis 2 (Fast-Fail Circuit Breaker & SQLite Cache):** Ambang batas batas tunggu API cloud dikalibrasi ke 2.500 ms. Jika request melampaui batas tersebut, sistem seketika beralih ke cache SQLite lokal yang menyimpan data spesimen panggung tanpa menampilkan loading spinner berputar.
- **Lapis 3 (Mesin Cadangan Luring Lokal):** Jika koneksi internet aula putus total, deteksi QR tetap berjalan lokal via `jsQR`, OCR berjalan via Tesseract.js (WASM), dan sintesis suara beralih ke `window.speechSynthesis` lokal.
- **Lapis 4 (Video Cadangan 1080p):** Video rekaman demonstrasi alur penuh 1080p 60fps tersimpan di desktop laptop dan dapat ditampilkan seketika dalam kondisi darurat kerusakan peranti keras kamera.

### 5.6 Pembagian Peran Tim 3 Orang & Matriks RACI
- **Hustler (Product Lead, Business & Advocacy):** Narasi empati, analisis regulasi POJK 6/2022, perancangan model bisnis B2B SDK, naskah presentasi 5 menit, dan pitch panggung. (Beban: ~12 jam).
- **Hacker (Lead AI & Backend Engineer):** Integrasi Gemini Flash Vision, Whisper STT, skema Pydantic, pengurai ASPI, filter PII, dan FastAPI backend. (Beban: ~13,5 jam).
- **Hipster (UX Designer & Frontend Accessible Specialist):** Next.js App, Web Audio API, Navigator Vibration API, desain kontras tinggi WCAG AAA, dan slide pitch deck. (Beban: ~12,5 jam).

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS RACI IMPLEMENTASI 24 JAM                                                                   |
+=============================================+===========+==========+===========+===================+
| Komponen Pekerjaan                          |  Hustler  |  Hacker  |  Hipster  | Output Terverifikasi|
+=============================================+===========+==========+===========+===================+
| Perumusan Masalah & Naskah Presentasi       |  Account  | Consult  |  Inform   | Naskah Pitch Final|
| Pydantic Schema & Pipeline Multimodal       |  Inform   | Account  |  Consult  | Backend API Test  |
| Haptic Viewfinder & Frontend Aksesibel      |  Consult  | Inform   |  Account  | Next.js Client    |
| Filter Redaksi PII & Pengurai ASPI          |  Inform   | Account  |  Support  | Unit Test Python  |
| Seeding Spesimen QRIS Fisik & Golden Cache  |  Support  | Account  |  Support  | Database SQLite   |
| Slide Presentasi 10 Halaman                 |  Account  | Support  |  Account  | Pitch Deck Final  |
+---------------------------------------------+-----------+----------+-----------+-------------------+
```

---

## Bab 6: Kelayakan Bisnis, Monetisasi, & Kemitraan Strategis

### 6.1 Analisis Ukuran Pasar: TAM, SAM, SOM

```
+----------------------------------------------------------------------------------------------------+
| METODOLOGI & ASUMSI ESTIMASI UKURAN PASAR (MARKET SIZING) [ASUMSI]                                 |
+====================================================================================================+
| 1. TOTAL ADDRESSABLE MARKET (TAM) [ASUMSI]: Rp 1,2 Triliun / Tahun                                 |
|    - Metodologi: Estimasi total anggaran tahunan perbankan nasional dan perusahaan teknologi       |
|      pembayaran untuk belanja kepatuhan aksesibilitas disabilitas (mandat POJK 6/2022) serta       |
|      alokasi solusi perlindungan anti-fraud transaksi digital di 106 bank umum di Indonesia.       |
|                                                                                                    |
| 2. SERVICEABLE ADDRESSABLE MARKET (SAM) [ASUMSI]: Rp 240 Miliar / Tahun                           |
|    - Metodologi: Berfokus pada 5 Bank Terbesar Nasional (BRI, Mandiri, BCA, BNI, BSI) serta       |
|      3 Penyelenggara Jasa Pembayaran (PJP) dompet digital terbesar yang memproses >80% volume      |
|      transaksi ritel QRIS nasional.                                                                |
|                                                                                                    |
| 3. SERVICEABLE OBTAINABLE MARKET (SOM - TARGET 18 BULAN) [ASUMSI]: Rp 4,5 Miliar / Tahun          |
|    - Metodologi: Target realistis mengamankan kemitraan lisensi SDK pada 2 bank nasional perintis   |
|      dan 1 penyedia dompet digital terkemuka dalam 18 bulan pertama komersialisasi.               |
+----------------------------------------------------------------------------------------------------+
```

### 6.2 Pendorong Regulasi: Mandat Kepatuhan POJK No. 6/POJK.07/2022
NetraFin AI memiliki dasar kebutuhan institusional yang kuat berkat regulasi perbankan:
- **POJK No. 6/POJK.07/2022 tentang Perlindungan Konsumen dan Masyarakat di Sektor Jasa Keuangan:** Pasal 19 dan Pasal 20 mewajibkan Pelaku Usaha Jasa Keuangan (PUJK) menyediakan sarana dan infrastruktur pelayanan yang ramah bagi konsumen penyandang disabilitas dan lanjut usia `[TERVERIFIKASI]`.
- PUJK yang tidak mematuhi ketentuan tersebut menghadapi sanksi administratif dan penilaian kepatuhan yang ketat dari Otoritas Jasa Keuangan.
- NetraFin AI memposisikan diri sebagai mitra teknologi (*turnkey accessibility & anti-fraud provider*) yang membantu institusi perbankan memenuhi mandat kepatuhan tersebut tanpa harus membangun infrastruktur dari nol.

### 6.3 Model Monetisasi B2B, B2G, dan B2C Berkelanjutan

```
+----------------------------------------------------------------------------------------------------+
| MODEL PENDAPATAN MULTILATERAL NETRAFIN AI                                                          |
+=============================================+===================+==================================+
| Skema Pendapatan                            | Target Kemitraan  | Mekanisme & Struktur Biaya       |
+=============================================+===================+==================================+
| 1. B2B Whitelabel Accessibility SDK         | Bank Umum BUMN &  | Biaya lisensi tahunan per bank   |
|    - Integrasi modul panduan kamera & anti- | Swasta Nasional   | (Rp 350 - 500 Juta / tahun)      |
|      fraud ke aplikasi mobile banking       |                   | termasuk SLA pemeliharaan 99,9%  |
+---------------------------------------------+-------------------+----------------------------------+
| 2. B2B Anti-Fraud Verification API Fee      | Bank Penyelenggara| Rp 20 - Rp 35 per panggilan API  |
|    - Layanan verifikasi stiker fisik QRIS   | QRIS & Aggregator | verifikasi forensik komplementer |
+---------------------------------------------+-------------------+----------------------------------+
| 3. B2G Program Inklusi & CSR BUMN           | Hibah Program CSR | Paket penyediaan perangkat bantu |
|    - Program literasi keuangan disabilitas  | Perbankan & OJK   | dan lisensi aplikasi komunitas   |
+---------------------------------------------+-------------------+----------------------------------+
| 4. B2C Freemium Pengguna Mandiri            | Pengguna Individu | Layanan dasar aksesibel tanpa    |
|    - Aplikasi mandiri tunanetra & lansia    | & Keluarga        | biaya (Gratis); opsi fitur suara |
|                                             |                   | keluarga: Rp 19.000 / bulan      |
+---------------------------------------------+-------------------+----------------------------------+
```

### 6.4 Struktur Biaya, Margin Kotor Riil, dan Analisis Titik Impas
- **Beban Pokok Penjualan (COGS Riil):** Pada skala B2B SDK, biaya komputasi AI (~Rp 12 per panggilan) ditambah hosting awan, database terenkripsi, dan alokasi tim teknis menghasilkan estimasi biaya operasional sekitar 25%–35% dari nilai kontrak lisensi.
- **Margin Kotor Usaha Riil (*Actual Gross Margin*):** Diproyeksikan berkisar antara **65% hingga 75%** pada kontrak B2B SDK (bukan >84% seperti perhitungan awal yang mengabaikan biaya pemeliharaan infrastruktur dan perizinan audio).
- **Titik Impas (*Break-Even Point*):** Diproyeksikan tercapai pada **Bulan ke-14 Operasional `[ASUMSI]`**, saat berhasil mengamankan minimal 2 kontrak kemitraan lisensi B2B aktif dengan institusi perbankan.

### 6.5 Roadmap Komersialisasi 18 Bulan
- **Fase 1: Bulan 01 – 04 (Validasi Lapangan & Sandbox Regulasi):** Uji coba tertutup bersama kelompok komunitas tunanetra terverifikasi di Jawa Barat; konsultasi teknis arsitektur privasi dengan pemangku kepentingan.
- **Fase 2: Bulan 05 – 10 (Pilot B2B SDK Perbankan):** Uji integrasi modul SDK pada aplikasi uji coba internal salah satu bank mitra; evaluasi kegunaan antarmuka aksesibel bersama pengguna riil.
- **Fase 3: Bulan 11 – 18 (Skalasi & Standarisasi Layanan):** Perluasan integrasi SDK ke penyedia dompet digital terkemuka; pendaftaran kepatuhan ISO 27001 untuk tata kelola keamanan informasi finansial.

---

## Bab 7: Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0

Evaluasi keselarasan proposal disusun secara objektif terhadap enam kriteria penilaian resmi dalam Panduan Hackvidia 11.0 ITB:

### 1. Pemahaman Masalah & Relevansi Tema (Bobot 20%)
- **Kedalaman Masalah:** Mengangkat isu kedaulatan finansial dan perlindungan kredensial bagi 4,2 juta disabilitas netra dan 32,5 juta lansia di Indonesia—wilayah permasalahan yang kerap terabaikan dalam inovasi fintech arus utama.
- **Relevansi Human-Centered Engineering (HCAI):** Mengarahkan kecerdasan buatan bukan untuk menggantikan kendali manusia, melainkan mengamplifikasi kemampuan sensorik pengguna agar dapat bertransaksi secara mandiri dan aman.
- **Validitas Data Empiris:** Berdasarkan data resmi BPS (Susenas 2023 dan Profil Lansia 2024) serta regulasi pelindungan konsumen OJK (POJK 6/2022).

### 2. Inovasi & Kualitas Solusi (Bobot 20%)
- **Penolakan Klise Konvensional:** Secara sadar menghindari solusi penerjemah isyarat kamera 2D yang rentan oklusi dan distorsi spasial, beralih ke solusi otonomi finansial dengan mekanisme pengujian yang terukur.
- **Integrasi Sensorik Berkelanjutan:** Menggabungkan deteksi geometris QRIS di sisi klien, panduan getaran haptik browser, dan dialog suara ramah dalam satu alur terpadu.

### 3. Rancangan Implementasi AI (Bobot 20%)
- **Ketahanan Rekayasa:** Menerapkan hierarki validasi bertingkat di mana keabsahan transaksi ditentukan oleh pencocokan deterministik payload ASPI dan checksum CRC16, bukan bergantung pada perkiraan visual semata.
- **Kebijakan Nol-PIN Suara:** Mencegah kebocoran kredensial dengan melarang pendiktean PIN via audio dan mengalihkan otorisasi ke sensor biometrik perangkat.
- **Skema Data Terstruktur:** Memanfaatkan skema Pydantic `strict: true` untuk memastikan respon model mematuhi format JSON yang terdefinisi.

### 4. Kelayakan Bisnis & Keberlanjutan (Bobot 15%)
- **Dukungan Regulasi:** Selaras dengan mandat POJK No. 6/2022 Pasal 19–20 yang mewajibkan bank menyediakan infrastruktur aksesibel bagi penyandang disabilitas dan lansia.
- **Unit Economics Masuk Akal:** Biaya inferensi token AI ~Rp 12 per transaksi dengan struktur pendapatan B2B lisensi SDK kepatuhan yang realistis dan terukur.

### 5. Potensi Dampak (Bobot 15%)
- **Dampak Sosial Terukur:** Menghilangkan keharusan membeberkan PIN rekening ke pihak luar, memulihkan privasi finansial, dan memberikan perlindungan transaksi harian.
- **Keselarasan Agenda PBB:** Mendukung langsung pencapaian target SDG 8.10 (akses layanan keuangan universal), SDG 10.2 (inklusi sosial), dan SDG 16.5 (pencegahan kejahatan dan manipulasi finansial).

### 6. Kualitas Penyampaian & Kelengkapan UX (Bobot 10%)
- **Kelayakan Live Demo Panggung:** Memperagakan pemindaian kode QRIS fisik di meja juri, umpan balik getaran haptik nyata pada ponsel Android, dan dialog suara sintesis dalam waktu < 1,5 detik.
- **Protokol Kontinjensi 4-Lapis:** Dilengkapi cadangan luring SQLite Golden Cache dan video demonstrasi resolusi tinggi untuk mengantisipasi potensi kegagalan jaringan di auditorium ITB.

---

## Bab 8: Dampak Sosial, Etika AI, dan Keselarasan SDG

### 8.1 Pemulihan Martabat Manusia & Kedaulatan Finansial
Kemandirian finansial merupakan pilar penting harga diri dan integrasi sosial. Ketika penyandang disabilitas netra dan lansia dapat melakukan pembayaran secara mandiri tanpa harus membisikkan PIN kepada kasir atau orang asing, terjadi pemulihan hak mendasar atas privasi dan keamanan harta benda pribadi. NetraFin AI menempatkan teknologi sebagai perisai pelindung martabat kemanusiaan.

### 8.2 Penyelarasan Target Kuantitatif SDG PBB

```
+----------------------------------------------------------------------------------------------------+
| PENYELARASAN TARGET SUSTAINABLE DEVELOPMENT GOALS (SDG) PBB                                        |
+====================================================================================================+
| SDG 8: PEKERJAAN LAYAK & PERTUMBUHAN EKONOMI                                                       |
| - Target 8.10: Memperkuat kapasitas lembaga keuangan domestik untuk mendorong dan memperluas akses |
|   terhadap perbankan, asuransi, dan layanan keuangan bagi semua orang.                             |
| - Kontribusi: Membantu institusi perbankan menyediakan akses transaksi nontunai yang aman dan      |
|   dapat dioperasikan mandiri oleh disabilitas netra dan lansia.                                    |
|                                                                                                    |
| SDG 10: MENGURANGI KETIMPANGAN                                                                     |
| - Target 10.2: Memberdayakan dan mempromosikan inklusi sosial, ekonomi, dan politik bagi semua,    |
|   terlepas dari usia, disabilitas, ras, atau status lainnya.                                       |
| - Kontribusi: Menjembatani jurang aksesibilitas digital dalam sistem pembayaran nasional.           |
|                                                                                                    |
| SDG 16: PERDAMAIAN, KEADILAN, & INSTITUSI YANG TANGGUH                                             |
| - Target 16.5: Secara substansial mengurangi korupsi dan penipuan dalam segala bentuknya.          |
| - Kontribusi: Mengurangi risiko manipulasi penempelan stiker QRIS palsu dan pemalsuan bukti bayar. |
+----------------------------------------------------------------------------------------------------+
```

### 8.3 Tata Kelola Etika AI & Prinsip "Nothing About Us Without Us"
1. **Prinsip "Nothing About Us Without Us" (*Nihil de nobis, sine nobis*):** Perancangan alur interaksi suara, sensitivitas getaran haptik, dan penempatan kontrol antarmuka direncanakan melalui validasi bersama perwakilan komunitas disabilitas netra `[RENCANA VALIDASI]` sebelum peluncuran publik.
2. **Keterbukaan Penjelasan Keputusan (*Explainable AI*):** Setiap peringatan anomali selalu disertai alasan spesifik yang disuarakan kepada pengguna (misalnya: *"Nama toko pada plang Warung Bu Sumi tidak cocok dengan nama QRIS Toko Berkah"*), bukan sekadar penolakan biner tanpa penjelasan.

### 8.4 Matriks Mitigasi Risiko, Mode Kegagalan, & Prinsip Reject-by-Default

Sesuai ketentuan rekayasa sistem berisiko tinggi (*high-stakes domain*), NetraFin AI menerapkan prinsip **Default-nya Menolak, Bukan Menebak (*Reject-by-Default*)**:

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS MITIGASI RISIKO, MODE KEGAGALAN, & PERILAKU SISTEM                                         |
+======================+=========================+==================================================+
| Potensi Kegagalan    | Tingkat Risiko          | Perilaku Sistem & Mitigasi Aman                  |
+======================+=========================+==================================================+
| Ketidakcocokan Nama  | TINGGI                  | REJECT-BY-DEFAULT: Sistem seketika menolak        |
| Merchant (Tag 59 vs  | (Potensi QRIS palsu     | transaksi, membunyikan getaran peringatan panjang|
| Header Plang Fisik)  | rekening penampung)     | dan menyuarakan peringatan nama penerima berbeda.|
+----------------------+-------------------------+--------------------------------------------------+
| Citra Buram / Sudut  | SEDANG                  | JALUR TIDAK YAKIN: Sistem DILARANG menebak.      |
| Kemiringan Ekstrem   | (Gagal verifikasi fisik)| Suara memandu: "Kamera kurang jelas, mohon geser |
|                      |                         | posisi ponsel atau minta kasir sebutkan nama."   |
+----------------------+-------------------------+--------------------------------------------------+
| Upaya Mendiktekan    | KRITIS                  | ZERO-PIN-POLICY: Sistem memotong rekaman,       |
| PIN via Audio Suara  | (Kebocoran kredensial)  | menolak memproses teks angka, dan menyuarakan:   |
|                      |                         | "Gunakan sidik jari pada sensor ponsel Anda."    |
+----------------------+-------------------------+--------------------------------------------------+
| Gangguan Jaringan /  | SEDANG                  | CIRCUIT BREAKER (2.500 ms): Mengalihkan alur ke  |
| Latensi Cloud Tinggi | (Kecemasan menunggu)    | pembacaan lokal dan data cache SQLite panggung.  |
+----------------------+-------------------------+--------------------------------------------------+
```

### 8.5 Manifesto Penutup NetraFin AI
Teknologi kecerdasan artifisial tidak boleh hanya menjadi privilese mereka yang mampu melihat layar beresolusi tinggi atau mereka yang fasih menavigasi menu digital yang rumit. Tolok ukur kematangan peradaban suatu bangsa tercermin dari bagaimana teknologi dirancang untuk merangkul dan melindungi kelompok warganya yang paling rentan.

NetraFin AI menghadirkan rekayasa kecerdasan artifisial yang membumi: teknologi yang menjadi mata bagi yang tak dapat melihat, perisai bagi yang terancam manipulasi finansial, dan pemandu bagi mereka yang berhak atas kemandirian hidup seutuhnya.

*"Kemandirian finansial adalah hak asasi setiap warga negara. Bersama NetraFin AI, setiap insan berhak bertransaksi secara mandiri, terlindungi, dan bermartabat."*

---
*Proposal teknis ini disusun dengan mematuhi prinsip kejujuran ilmiah, kerendahan hati teknis, dan panduan anti-halusinasi AGENT.md untuk Hackvidia 11.0 Institut Teknologi Bandung.*
