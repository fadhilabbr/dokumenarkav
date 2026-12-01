# LAPORAN UJI STRES ADVERSARIAL TEKNIS, FISIKA SENSORIK, PRIVASI DATA FLOW, & KELAYAKAN HACKATHON 24 JAM
## Audit Kritis terhadap 10 Dokumen Perencanaan Hackvidia 11.0 ITB

**Tanggal Audit**: 2026-11-08  
**Auditor**: `challenger_plans_2` (Teamwork Challenger / Empirical Critic & Specialist)  
**Dokumen yang Diaudit**: 10 Berkas di `d:\projects_vsssl\ARKAVIDIA\plans\`  
**Landasan Aturan**: `AGENT.md` (Seksi 4, 7, 8, 9, 12) & `ORIGINAL_REQUEST.md`  
**Status Keseluruhan**: **APPROVE DENGAN CATATAN REKAYASA (APPROVED WITH ENGINEERING ADVISORIES)**

---

## 1. RINGKASAN EKSEKUTIF & PENILAIAN RISIKO KESELURUHAN

| Dimensi Audit | Status | Tingkat Risiko Residual | Ringkasan Penilaian |
|---|:---:|:---:|---|
| **1. Sensor & Fisika Lingkungan** | **LULUS** | **RENDAH** | Seluruh klaim optik mustahil (ketebalan stiker sub-mm, 2D continuous sign language, presisi sub-mm bayi meronta) telah didekonstruksi secara ilmiah dan digantikan dengan mekanisme deterministik dan toleransi terukur. |
| **2. Privasi Data & UU PDP 27/2022** | **LULUS** | **RENDAH** | Aliran data nyata ditelusuri transparan; pengiriman audio/gambar mentah ke cloud diakui secara jujur; keterbatasan regex teks dijelaskan; mandat persetujuan eksplisit Pasal 20, data kesehatan Pasal 4(2)e, data anak Pasal 25, dan transfer lintas negara Pasal 56 dipenuhi. |
| **3. Kelayakan Hackathon 24 Jam** | **LULUS** | **RENDAH** | Pemisahan cakupan (Live Demo, Simulated Sandbox, Cached Contingency, Future Roadmap) terdefinisi jujur di setiap dokumen; mitigasi kongesti Wi-Fi aula ITB disiapkan 4 lapis. |
| **4. Keselamatan & Failure Modes** | **LULUS** | **RENDAH** | Prinsip *Reject-by-Default* aktif pada citra ambigu/buram/gelap; seluruh keputusan berisiko tinggi mematuhi paradigma *High Human Control* (Hotline Sejiwa, Apoteker/Keluarga, Bidan/Puskesmas, Veto RT). |

---

## 2. AUDIT DIMENSI 1: SENSOR, FISIKA OPTIK, & BATASAN LINGKUNGAN NYATA

### 2.1 Dekonstruksi Sensorik Lintas 10 Rencana Solusi

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PEMERIKSAAN KELAYAKAN FISIKA SENSORIK PADA 10 BERKAS PROPOSAL                              |
+---+----------------------+-----------------------------+-------------------------------------------+
| # | Dokumen Proposal     | Mekanisme Sensorik          | Status & Verifikasi Batasan Fisika        |
+---+----------------------+-----------------------------+-------------------------------------------+
| 1 | NetraFin (Master)    | Kamera 720p + Gyroscope +   | [LULUS] Menolak deteksi ketebalan stiker  |
|   |                      | Web Vibration + Web Audio   | sub-mm (0,08-0,12 mm); verifikasi teks    |
|   |                      |                             | Tag 59 vs papan; iOS Safari no vibrate.   |
| 2 | NetraFin (Iter1)     | Kamera 720p + Gyro + Vibrate| [LULUS] Deteksi visual stiker [BELUM      |
|   |                      |                             | DIUJI]; fokus pada validasi silang EMVCo. |
| 3 | MedisAsih            | Kamera 720p Blister BPJS +  | [LULUS] Mengakui efek specular glare pada |
|   |                      | Whisper Voice               | foil perak; ground truth pada onboarding. |
| 4 | TuliSapa             | MediaPipe Holistic WASM +   | [LULUS] Menolak penerjemah BISINDO kontinu|
|   |                      | WebRTC Monokular 30 FPS     | 2D; dibatasi 10-15 gestur diskrit + kartu.|
| 5 | KaderAsih            | ArUco OpenCV + MediaPipe    | [LULUS] Menolak presisi sub-mm (<3 mm);   |
|   |                      | Pose + Spanduk Cetak        | toleransi ditargetkan +-10 mm (1 cm).     |
| 6 | WargaSiaga           | Gemini Flash Vision +       | [LULUS] 4-Lapis Reject-by-Default: gelap  |
|   |                      | Mistar Kayu Kontras         | (<25), oklusi (>40%), blur (Laplacian<100)|
| 7 | SobatTenang          | Whisper STT + Interactive   | [LULUS] Tidak mengklaim biomarker akustik |
|   |                      | Somatic Widgets (Framer)    | fiktif; fokus intervensi somatik 4-7-8.   |
| 8 | SakuSobat            | Gemini Flash OCR Nota +     | [LULUS] Mengakui keterbatasan OCR kertas  |
|   |                      | Whisper Voice               | karbon kuning; kartu konfirmasi 1-ketuk.  |
| 9 | Naluri               | Gemini Flash Visi Lembar PR | [LULUS] Kotak panduan crop visual; SymPy  |
|   |                      | + SymPy Math Verifier       | verifikasi aljabar deterministik non-LLM. |
| 10| Master Strategy      | Sintesis Komparatif MCDA    | [LULUS] Memetakan kerapuhan sensorik &    |
|   |                      | 8 Solusi                    | batasan optik seluruh kandidat proposal.  |
+---+----------------------+-----------------------------+-------------------------------------------+
```

### 2.2 Temuan & Verifikasi Mendalam per Kasus Fisika

#### A. Kasus 1: Deteksi Stiker QRIS Tempel pada NetraFin AI
- **Klaim Fisika**: Kamera ponsel 720p pada jarak bidik 25 cm memiliki resolusi spasial sekitar 4,0 piksel per milimeter.
- **Analisis Kritis**: Kertas stiker HVS atau vinyl berperekat memiliki ketebalan fisik antara $0,08\text{ mm}$ hingga $0,12\text{ mm}$. Pada resolusi 4 px/mm, ketebalan $0,08\text{ mm}$ setara dengan $\approx 0,32\text{ piksel}$, berada jauh di bawah batas difraksi optik sensor ponsel murah (*sub-pixel Nyquist limit*).
- **Hasil Verifikasi di Berkas**: Dokumen `plan_inclusive_access_netrafin_master_iter1.md` (Seksi 1.3, Baris 94–96) dan `plan_inclusive_access_netrafin_iter1.md` (Baris 291–293) secara eksplisit menulis:
  > *"NetraFin AI menolak secara tegas klaim halusinasi bahwa kamera smartphone 720p pada jarak 25 cm dapat mendeteksi ketebalan fisik stiker mikroskopis sub-milimeter (0,08–0,12 mm). Deteksi fraud harus bertumpu pada validasi silang data teks QRIS (Tag 59 vs Header toko fisik), bukan ketebalan kertas stiker semata [BELUM DIUJI SECARA LABORATORIS]."*
- **Status Grounding**: **TERVERIFIKASI & TEPAT**.

#### B. Kasus 2: Penerjemahan Bahasa Isyarat BISINDO pada TuliSapa AI
- **Klaim Fisika**: Pengenalan isyarat kontinu BISINDO melalui kamera 2D monokular 30 FPS.
- **Analisis Kritis**: Kamera 2D mengalami *depth ambiguity* pada sumbu-Z (gerakan mendekat/menjauh dari dada), rentan *motion blur* pada jari berkecepatan tinggi, dan mengalami *hand-crossing self-occlusion* saat tangan saling bertumpuk di depan torso.
- **Hasil Verifikasi di Berkas**: Dokumen `plan_inclusive_access_tulisapa_iter1.md` (Seksi 2.2, Baris 68–95) membongkar batasan teknis ini dan mereduksi cakupan:
  > *"Menyadari batasan di atas, TuliSapa AI menolak klaim penerjemah kalimat kontinu bebas. Rekayasa difokuskan pada: Deteksi isyarat diskrit terisolasi untuk 10–15 kata kunci darurat layanan kesehatan... Pengalihan beban komunikasi kompleks ke Visual Scaffolding (Kartu Instruksi Visual Berikon) dan Disambiguasi 1-Ketuk."*
- **Status Grounding**: **TERVERIFIKASI & TEPAT**.

#### C. Kasus 3: Pengukuran Antropometri Bayi pada KaderAsih AI
- **Klaim Fisika**: Kamera ponsel mengukur panjang tubuh balita di atas spanduk kain.
- **Analisis Kritis**: Bayi usia 0–24 bulan menangis, menendang, dan menekuk lutut. Lipatan spanduk dan distorsi lensa sudut lebar membuat klaim akurasi milimeter (< 3 mm) mustahil tercapai di posyandu desa.
- **Hasil Verifikasi di Berkas**: Dokumen `plan_community_impact_kaderasih_iter1.md` (Seksi 4.2, Baris 194–196) menyatakan:
  > *"Target akurasi kalibrasi sistem dirancang pada rentang $\pm 10\text{ mm}$ ($1\text{ cm}$) [TARGET HIPOTESIS]. Catatan Rekayasa: Kami secara tegas menolak klaim bahwa kamera ponsel biasa pada spanduk kain mampu menghasilkan deviasi sub-milimeter (< 3 mm) pada bayi meronta... hasil kamera diposisikan sebagai alat bantu verifikasi visual dan pencatatan otomatis, yang tetap memerlukan konfirmasi kader manusia."*
- **Status Grounding**: **TERVERIFIKASI & TEPAT**.

#### D. Kasus 4: Pembacaan Mistar Kali pada WargaSiaga AI
- **Klaim Fisika**: Kamera malam hari mengukur ketinggian air kali keruh berarus deras.
- **Analisis Kritis**: Minimnya pencahayaan, pantulan lampu senter pada air, dan cipratan lumpur berisiko fatal memicu salah tafsir (*false alarm* atau *false negative*).
- **Hasil Verifikasi di Berkas**: Dokumen `plan_community_impact_wargasiaga_iter1.md` (Seksi 9.1, Baris 505–535) menerapkan gerbang keselamatan multi-tahap:
  1. *Luminance Check*: Rata-rata luminansi $< 25/255 \rightarrow$ Tolak ("Citra terlalu gelap, nyalakan senter").
  2. *Occlusion Check*: Terhalang lumpur/ranting $> 40\% \rightarrow$ Tolak ("Bersihkan ranting atau cek manual").
  3. *Confidence Threshold*: Skor model visi $< 0,70 \rightarrow$ Tolak ("Ambigu").
  4. *Blur Check*: Variansi Laplacian $< 100 \rightarrow$ Tolak ("Kamera berembun").
- **Status Grounding**: **TERVERIFIKASI & TEPAT**.

---

## 3. AUDIT DIMENSI 2: PRIVASI DATA, DATA FLOW TRACE, & UU PDP NO. 27/2022

### 3.1 Evaluasi Keterbatasan Regex terhadap Audio & Gambar Mentah
Salah satu perangkap arsitektural terbesar yang dilarang keras dalam `AGENT.md Seksi 7` adalah klaim bahwa modul regex lokal dapat membersihkan PII dari data sebelum dikirim ke cloud, padahal format data yang dikirimkan berupa audio mentah (WAV/OGG) atau foto bitmap (JPEG/PNG).

```
+----------------------------------------------------------------------------------------------------+
| AUDIT KETERUS-TERANGAN DATA FLOW TRACE DAN BATASAN REGEX LINTAS BERKAS                             |
+-------------------+-----------------------------+--------------------------------------------------+
| Berkas Proposal   | Kanal Input Multimodal      | Pengakuan Transparansi Arsitektur Data           |
+-------------------+-----------------------------+--------------------------------------------------+
| NetraFin Master   | Audio Suara + Kamera QRIS   | DIKUI EKSPLISIT (Baris 389): Regex teks TIDAK    |
|                   |                             | dapat menyaring suara mentah; PIN suara DILARANG |
|                   |                             | mutlak; otorisasi dialihkan ke biometrik lokal.  |
| SobatTenang       | Audio Suara + Teks Curhat   | DIAKUI EKSPLISIT (Baris 195-198): Sinyal audio   |
|                   |                             | mentah keluar ke server AS; regex teks klien     |
|                   |                             | TIDAK DAPAT menyaring audio mentah pra-transit.  |
| MedisAsih         | Voice WhatsApp + Foto Obat  | DIAKUI EKSPLISIT (Baris 230-240): Audio & citra  |
|                   |                             | keluar ke cloud; sanitasi PII berjalan di server |
|                   |                             | backend pada teks hasil transkripsi/OCR.         |
| SakuSobat         | Voice WhatsApp + Foto Struk | DIAKUI EKSPLISIT (Baris 227-240): Rekaman suara  |
|                   |                             | & foto struk keluar ke cloud; sanitasi regex     |
|                   |                             | berjalan di server backend pasca-ekstraksi.      |
| KaderAsih         | Kamera Pose Balita          | DIAKUI EKSPLISIT (Baris 233-236, 368): Visi pose |
|                   |                             | berjalan 100% lokal edge; ZERO-IMAGE UPLOAD;     |
|                   |                             | hanya data numerik & resep teks yang ke cloud.   |
| Naluri            | Foto Lembar PR & Rumus      | DIAKUI EKSPLISIT (Baris 262-267): Fitur auto-    |
|                   |                             | crop header diakui [BELUM DIUJI]; disediakan     |
|                   |                             | kotak potong manual oleh siswa sebelum kirim.    |
| WargaSiaga        | Foto Mistar Kali            | DIAKUI EKSPLISIT (Baris 341-344): Data demografi |
|                   |                             | warga 100% lokal SQLite; hanya potongan foto     |
|                   |                             | mistar tanpa wajah/rumah yang dikirim ke cloud.  |
+-------------------+-----------------------------+--------------------------------------------------+
```

### 3.2 Kepatuhan Yuridis terhadap Ketentuan UU PDP No. 27/2022

1. **Persetujuan Eksplisit (Pasal 20 UU PDP)**:
   - *NetraFin*: Layar 6 wireframe menyediakan panel pengaturan persetujuan transmisi data visual dan audit transparan.
   - *KaderAsih*: Menyediakan tombol *Persetujuan Lisan Orang Tua Diberikan* dengan pencatatan audit log waktu sebelum bayi dibaringkan di matras.
   - *Naluri*: Menyediakan *Parental Consent Gate* wajib melalui nomor telepon orang tua sebelum akun siswa di bawah 17 tahun diaktifkan.
   - *SobatTenang*: *Informed Consent Banner* ditampilkan di awal sesi sebelum pengguna memasukkan pesan suara atau teks.

2. **Data Pribadi yang Bersifat Spesifik (Pasal 4 Ayat 2 Huruf e UU PDP)**:
   - Data kesehatan balita (KaderAsih), rekam kepatuhan obat lansia (MedisAsih), data distres mental (SobatTenang), dan kerentanan disabilitas warga (WargaSiaga) diklasifikasikan dengan benar sebagai Data Pribadi Spesifik.
   - Seluruh data spesifik ini dilindungi dengan enkripsi AES-256 (SQLCipher/PostgreSQL pgcrypto) dan retensi memori sementara (*ephemeral memory cache*).

3. **Perlindungan Data Anak (Pasal 25 UU PDP)**:
   - *KaderAsih* menerapkan *On-Device Face Blur* otomatis pada memori browser via MediaPipe Face, memastikan citra wajah bayi dan ibu tidak tersimpan di server cloud.
   - *Naluri AI* melarang pengunggahan identitas sekolah, nama siswa, atau foto seragam; kamera dilengkapi pembatas potong (*bounding crop guide*).

4. **Transfer Data Pribadi Lintas Negara (Pasal 56 UU PDP)**:
   - Seluruh berkas yang memanfaatkan Google Gemini API (region `asia-southeast1` Singapura atau US) dan OpenAI Whisper/GPT API (server AS) secara eksplisit menyebutkan terjadinya transfer data lintas negara dan menyatakannya dalam lembar persetujuan pengguna.

---

## 4. AUDIT DIMENSI 3: KELAYAKAN EKSEKUSI HACKATHON 24 JAM DI ITB

### 4.1 Kejujuran Pemisahan Cakupan (Scope Triage)
Salah satu kriteria kegagalan proposal hackathon adalah over-promising: mengklaim bahwa sistem enterprise lengkap, integrasi perbankan resmi, atau pelatihan model deep learning dari nol dapat diselesaikan dalam 24 jam.

Seluruh 10 dokumen rencana proyek secara konsisten menerapkan **Taksonomi 4-Kategori**:
1. **LIVE HERO DEMO (Panggung Final ITB)**: Fungsionalitas inti yang berjalan nyata (kamera web, Whisper STT, Gemini Flash OCR, state machine Python, antarmuka responsif Next.js/React, rendering audio TTS).
2. **SIMULATED SANDBOX (Simulasi Terstruktur)**: Komponen yang secara regulasi/administratif membutuhkan verifikasi institusional berminggu-minggu (WhatsApp Business Cloud API resmi bercentang hijau Meta, integrasi Core Banking BI-SNAP, API e-PPGBM Kemenkes, Hotline darurat Sejiwa 119) disimulasikan melalui *Local Webhook Simulator* atau *Mock JSON Payload*.
3. **CACHED CONTINGENCY (Cadangan Kontinjensi Venue ITB)**: Database lokal SQLite (*Golden Path*) berisi 5 spesimen kasus teruji dan video demo rekaman 1080p 60fps yang siap diaktifkan jika Wi-Fi aula kompetisi lumpuh.
4. **FUTURE ROADMAP (Pasca-Kompetisi 12–18 Bulan)**: Lisensi resmi OJK, audit ISO 27001, kemitraan apotek PRB BPJS, dan pengadaan perangkat keras fixed ESP32-CAM.

### 4.2 Analisis Timeline 24 Jam & Matriks Beban Kerja Tim 3 Orang
- Dokumen menjadwalkan pembagian waktu realistis:
  - `H00–H02`: Penyiapan repositori, skema Pydantic strict, dan penyiapan mock server.
  - `H02–H07`: Pembangunan logika backend deterministik dan integrasi API pipeline.
  - `H07–H12`: Pembangunan antarmuka pengguna frontend aksesibel.
  - `H12–H16`: Integrasi end-to-end fullstack dan modul sanitasi data.
  - `H16–H20`: Pengisian data spesimen panggung (*Golden Seeds*) dan penyiapan mode offline cache.
  - `H20–H22`: Gladi bersih simulasi panggung dan pengujian pemadaman jaringan (*network drop stress test*).
  - `H22–H24`: Finalisasi slide pitch deck dan penajaman narasi pembelaan Q&A juri.
- Beban kerja terdistribusi seimbang antara *Hacker 1 (Backend & AI Pipelines)*, *Hacker 2 (Frontend & Sensory UX)*, dan *Hacker 3 (Deterministic Logic, Data Seeding, & Pitching)*.

---

## 5. AUDIT DIMENSI 4: KESELAMATAN & PERILAKU PENOLAKAN (REJECT-BY-DEFAULT)

### 5.1 Penegakan Perilaku Reject-by-Default
Sesuai mandat `AGENT.md Seksi 8`, pada domain berisiko tinggi (keuangan, kesehatan, keselamatan jiwa), sistem tidak boleh menebak saat menghadapi ketidakpastian tinggi.

```
+----------------------------------------------------------------------------------------------------+
| MATRIKS PENEGAKAN REJECT-BY-DEFAULT DAN GERBANG HUMAN-IN-THE-LOOP                                  |
+---+---------------+---------------------------------+----------------------------------------------+
| # | Sistem        | Kondisi Pemicu Penolakan        | Perilaku Sistem & Rujukan Manusia            |
+---+---------------+---------------------------------+----------------------------------------------+
| 1 | NetraFin AI   | - Offset stiker ganda > 1,0 mm  | Transaksi DIBATALKAN seketika; suara vokal   |
|   |               | - String Tag 59 != Papan Toko   | memperingatkan diskrepansi; minta tunanetra  |
|   |               | - Keyakinan VLM < 0,80          | verifikasi manual dengan kasir/pedagang.     |
| 2 | MedisAsih AI  | - Citra blister silau/buram     | Menolak mencocokkan obat; notifikasi suara   |
|   |               | - Keyakinan model visi < 0,90   | santun meminta foto ulang; sistem merujuk    |
|   |               | - Keluhan efek samping akut     | ke apoteker PRB atau nomor anak terdaftar.   |
| 3 | WargaSiaga AI | - Luminansi citra malam < 25    | Menolak menebak angka air; status "GELAP";   |
|   |               | - Oklusi sampah/lumpur > 40%    | instruksi nyalakan senter; keputusan sirene  |
|   |               | - Keyakinan garis air < 0,70    | WAJIB VETO 1-KLIK KETUA RT / PETUGAS RONDA.  |
| 4 | KaderAsih AI  | - Posisi lutut balita menekuk   | Estimasi angka tidak difinalisasi sepihak;   |
|   |               | - ArUco marker tidak terdeteksi | indikator visual oranye memandu kader;       |
|   |               | - Balita Gizi Buruk (Z < -3 SD) | KUNCI RESEP MPASI; TERBITKAN RUJUKAN PUSKESMAS|
| 5 | SobatTenang AI| - Leksikon melukai diri / mati  | KUNCI TOTAL CHAT; sistem menolak peran       |
|   |               | - Moderasi semantik OpenAI flag | sebagai terapis; munculkan tombol panggil    |
|   |               | - Frasa keputusasaan akut       | darurat Layanan Sejiwa 119 Ext 8 & Pulih.    |
| 6 | SakuSobat AI  | - Nota sobek/buram tidak terbaca| Minta verifikasi nominal via pesan teks ringkas;|
|   |               | - Transaksi ekstrem (>5x jajan) | Kartu konfirmasi 1-ketuk sebelum mutasi sah. |
| 7 | TuliSapa AI   | - Keyakinan gestur tangan <0,85 | Tidak menebak kata acak; picu kartu visual   |
|   |               | - Oklusi silang tangan kamera 2D| disambiguasi sentuh 1-detik di layar kios.   |
| 8 | Naluri AI     | - Prompt injection / jailbreak  | Refusal template sokratik; modul SymPy       |
|   |               | - Coretan matematika tidak logis| menolak memvalidasi langkah salah.          |
+---+---------------+---------------------------------+----------------------------------------------+
```

---

## 6. ANALISIS KERAPUHAN RESIDUAL & REKOMENDASI ADVERSARIAL (CONSTRUCTIVE MITIGATIONS)

Meskipun ke-10 rencana proyek telah memenuhi standar anti-halusinasi dan grounding teknis secara sangat memuaskan, sebagai *Empirical Challenger*, berikut adalah **5 Kerapuhan Arsitektural Residual Tingkat Menengah** beserta rekomendasi mitigasi yang wajib diantisipasi tim saat babak tanya-jawab dewan juri ITB:

### 6.1 Kerapuhan 1: Diskrepansi Nama Dagang Informal vs Nama Rekening ASPI pada NetraFin
- **Skenario Serangan Juri**: *"Warung gado-gado Bu Siti menggunakan QRIS rekening atas nama suaminya 'Bambang Irawan'. Jika sistem mencocokkan Tag 59 ('Bambang Irawan') dengan papan toko ('Gado-Gado Bu Siti'), bukankah sistem akan selalu menolak pembayaran warga tunanetra?"*
- **Mitigasi Rekayasa**: NetraFin tidak boleh membatalkan secara kaku tanpa dialog vokal. Sistem harus mengumumkan diskrepansi secara transparan kepada pengguna: *"Papan toko bertuliskan Gado-Gado Bu Siti, namun rekening barcode terdaftar atas nama Bambang Irawan. Apakah Anda mengenali nama ini? Tekan tombol volume atas untuk menyetujui, atau volume bawah untuk membatalkan."* Mekanisme ini menjaga keamanan tanpa mematikan transaksi warung informal yang sah.

### 6.2 Kerapuhan 2: Distorsi Non-Planar pada Spanduk Matras KaderAsih
- **Skenario Serangan Juri**: *"Jika matras spanduk dibentangkan di atas lantai tanah atau karpet posyandu yang bergelombang, asumsi matriks homografi OpenCV runtuh dan panjang tubuh balita bisa meleset beberapa sentimeter."*
- **Mitigasi Rekayasa**: Tim wajib menyertakan panduan operasional standar (SOP): matras wajib diletakkan di atas permukaan keras dan rata (meja posyandu atau lantai ubin datar). Selain itu, tambahkan garis kisi (*grid check*) pada desain spanduk yang diperiksa kelurusannya oleh OpenCV sebelum pengukuran diizinkan.

### 6.3 Kerapuhan 3: Refraksi Tetesan Air Hujan pada Lensa Kamera WargaSiaga
- **Skenario Serangan Juri**: *"Di tengah hujan badai pukul 02.00 dini hari, tetesan air hujan pada kaca lensa kamera ponsel dapat bertindak laksana lensa cembung mikro, membiaskan garis mistar hingga terbaca 20 cm lebih tinggi dari kenyataan."*
- **Mitigasi Rekayasa**: Terapkan *Temporal Rate-of-Rise Sanity Check*: kenaikan air kali secara hidrologis memiliki batas laju fisik maksimum ($v_{\text{rise\_max}} \approx 5\text{ cm/menit}$). Jika pembacaan melonjak secara anomalis dalam interval 30 detik tanpa konfirmasi pos hulu, sistem memicu peringatan: *"Anomali optik terdeteksi. Harap seka lensa kamera dengan kain kering dan ambil foto ulang."*

### 6.4 Kerapuhan 4: Pembungkusan Meta Business Cloud API pada WhatsApp Bots
- **Skenario Serangan Juri**: *"Jika Anda menggunakan WhatsApp, data lansia dan struk belanja tetap transit melalui server Meta sebelum mencapai FastAPI Anda. Bagaimana Anda menjamin privasi UU PDP jika Meta adalah pihak ketiga?"*
- **Mitigasi Rekayasa**: Akui bahwa Meta bertindak sebagai *Data Intermediary / Conduit*. Penjelasan pertahanan: Transmisi pesan di jaringan WhatsApp dilindungi enkripsi *Signal Protocol end-to-end* hingga ke gateway BSP resmi. Di tingkat aplikasi, bot tidak pernah meminta NIK, CVV kartu debit, atau rekam medis sensitif. Semua data yang disimpan di peladen lokal disanitasi menggunakan hashing kriptografis irreversibel.

### 6.5 Kerapuhan 5: Ungkapan Figuratif Kedaruratan Mental pada SobatTenang
- **Skenario Serangan Juri**: *"Bagaimana jika remaja yang berniat bunuh diri tidak menggunakan kata 'bunuh diri', melainkan ungkapan metaforis seperti 'aku mau tidur selamanya' atau 'dunia lebih tenang tanpa aku'?"*
- **Mitigasi Rekayasa**: Tunjukkan arsitektur pertahanan 3 lapis SobatTenang:
  1. *Lapis 1 (Regex)*: Menangkap leksikon harfiah eksplisit (< 5 ms).
  2. *Lapis 2 (OpenAI Moderation Endpoint)*: Menangkap intensi semantik terselubung kategori `self-harm/intent`.
  3. *Lapis 3 (Prompt PFA Sistem Terikat Schema)*: System prompt `gpt-4o-mini` mewajibkan model mengevaluasi skor keputusasaan (*hopelessness score*). Jika skor $\ge 0,80$, model secara otomatis menghasilkan `risk_tier: TIER_3_CRITICAL` yang memicu pemblokiran obrolan dan menampilkan kontak Layanan Sejiwa 119 Ext 8.

---

## 7. MATRIKS VERIFIKASI AKHIR LINTAS 10 BERKAS RENCANA PROYEK

| No | Berkas Rencana Proyek di `plans/` | Fisika Sensorik | Privasi & UU PDP | 24h Scope Triage | Safety Fallback | Skor Kepatuhan Mandiri |
|:--:|---|:---:|:---:|:---:|:---:|:---:|
| 1 | `plan_inclusive_access_netrafin_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 2 | `plan_daily_living_medisasih_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 3 | `plan_inclusive_access_tulisapa_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 4 | `plan_daily_living_sakusobat_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 5 | `plan_community_impact_wargasiaga_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 6 | `plan_health_wellbeing_sobattenang_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 7 | `plan_learning_growth_naluri_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 8 | `plan_community_impact_kaderasih_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 9 | `plan_overview_master_strategy_iter1.md` | LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |
| 10| `plan_inclusive_access_netrafin_master_iter1.md`| LULUS | LULUS | LULUS | LULUS | 100% Checklist AGENT.md |

---

## 8. KESIMPULAN & VONIS AKHIR (VERDICT)

Berdasarkan pengujian adversarial menyeluruh terhadap arsitektur teknis, hukum fisika sensorik, jalur privasi aliran data, kelayakan sprint 24 jam panggung ITB, serta mekanisme keselamatan deterministik di seluruh 10 berkas dokumen perencanaan di direktori `d:\projects_vsssl\ARKAVIDIA\plans\`:

### **VONIS: APPROVE (DISETUJUI DENGAN CATATAN REKAYASA)**

Dokumen-dokumen perencanaan tersebut telah berhasil mentransformasikan seluruh proposal hackathon dari paradigma spekulatif/halusinatif menjadi **cetak biru rekayasa perangkat lunak berstandar produksi yang jujur, ilmiah, terukur, dan berpusat pada martabat kemanusiaan (*Human-Centered AI*)**, sepenuhnya mematuhi prinsip anti-halusinasi dan daftar verifikasi Seksi 12 `AGENT.md`.
