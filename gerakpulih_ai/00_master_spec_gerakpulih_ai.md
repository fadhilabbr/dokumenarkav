# MASTER SPESIFIKASI v2 — GERAKPULIH AI (`HW-03`)
## Pendamping Latihan Fisioterapi Duduk di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose *On-Device* dengan Batas Keamanan Terapis

**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema Sentral:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Tanggal Sinkronisasi & Verifikasi:** `2026-12-02` *(acuan kurs tengah BI & tarif API per `2026-12-01` / `2026-12-02`)*  
**Status Dokumen:** **Single Source of Truth (v2 — Pasca-Remediasi Audit 5 Perspektif)**. Seluruh angka, klaim, aliran data, dan spesifikasi teknis pada [01_bahan_proposal_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/01_bahan_proposal_gerakpulih_ai.md) dan [02_bmc_dan_unit_economics.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/02_bmc_dan_unit_economics.md) mengacu pada dokumen ini.

---

## 1. Ringkasan Remediasi dari Audit 5 Perspektif

Versi v2 ini menutup seluruh temuan `[CACAT RESIDUAL PASTI]` pada [hw_03_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md) hasil [Sintesis Audit 5 Perspektif](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/00_sintesis_audit_5_perspektif.md):

| Perspektif Audit | Cacat Residual di Versi v1 | Perbaikan Final di Versi v2 |
|---|---|---|
| **01 Klinis & Keselamatan** | Batas sudut baku `<90°` mengabaikan subluksasi bahu ($60^\circ$–$80^\circ$ sudah nyeri); absen skrining spastisitas (Skala Ashworth); cek duduk lupa rem kursi roda & pendamping; uji 30 relawan sehat tidak memvalidasi kompensasi stroke. | Formulir skrining wajib terapis (subluksasi bahu, *Modified Ashworth Scale*/MAS, *sitting balance*, mode *active-assisted* vs aktif murni); batas sudut fleksibel per pasien (`45°–85°`); *Safety Check-in* mencakup rem kursi roda & pendamping; protokol validasi dibagi 2 tahap jelas (pra-klinis goniometer termasuk simulasi kompensasi + klinis terkawal KEPK/Sp.KFR). |
| **02 Teknis AI & CV** | Kontradiksi *Calibration Gate* rasio lebar bahu (frontal) vs *shoulder flexion* (sagital → *2D foreshortening*); acuan vertikal `telinga–bahu` bias $10^\circ$–$25^\circ$ pada leher miring; `numPoses=1` rawan loncat; ambiguitas SQLite lokal & performa Android 2–3 GB. | Rilis awal dikunci ke **2 gerakan duduk bidang frontal** (*Seated Shoulder Abduction* sub-maksimal & *Seated Elbow Flexion–Extension*) agar selaras dengan kamera frontal; acuan vertikal memakai **gravitasi perangkat (`DeviceOrientationEvent`) / sumbu $Y$ terkalibrasi**; pakai `numPoses=2` + *IoU/centroid lock* + *auto-pause*; penyimpanan luring memakai **`IndexedDB` / `OPFS`**; latensi dipisah tegas antara perangkat acuan vs Android RAM 2–3 GB. |
| **03 Hukum UU PDP & SaMD** | Klaim `"100% on-device"` bentrok dengan audio STT & WA Meta; absen *accessible consent* disabilitas (Pasal 26), DPIA (Pasal 34), notifikasi 3×24 jam (Pasal 46), DPO (Pasal 53), & posisi regulasi **SaMD (Kepmenkes 951/2026)**. | Penegasan jujur: hanya **video kamera** yang murni *on-device*; audio keluhan opsional (default NONAKTIF) dan WA Meta ditelusuri penuh di *Data Flow Trace* + opsi mode Nol-WA; tambah *accessible informed consent* Pasal 26, DPIA, DPO, DPA klinik, serta jalur pra-klasifikasi **SaMD Kepmenkes 951/2026**. |
| **04 Bisnis & Lapangan** | Absen TAM/SAM/SOM; *scale-floor fallacy* (rugi `-57,9%` di $N=100$ pasien); risiko kanibalisasi kunjungan *homecare*; biaya KEPK belum masuk neraca. | TAM/SAM/SOM berbasis fasilitas nyata Kemenkes/SIRS + asumsi eksplisit; model harga digeser ke ***Minimum Facility Fee* `Rp 3.000.000/klinik/bulan`** (kuota 85 pasien → impas kas operasional pada **2 klinik mitra**); posisi produk dikunci ke ***Post-Discharge / Step-Down Maintenance*** anti-kanibalisasi; riset KEPK/goniometer didanai hibah riset kampus/RS pendidikan. |
| **05 HCI, UX & Demo 24 Jam** | Pasien hemiparesis 1,5–2 m dari layar berbahaya jika harus membungkuk menekan tombol henti nyeri; kegagalan *Calibration Gate* berulang membuat lansia frustrasi; risiko *backlight* & orang lewat di panggung ITB. | Tambah ***Auto-Pause* otomatis** saat lengan diam/turun $>5$ detik atau *trunk lean* berulang + dukungan perintah suara lokal (opsional sesuai browser); batas maksimal **2× gagal kalibrasi → fallback mode panduan audio tempo aman**; protokol panggung ITB anti-*backlight* & *IoU lock*. |

---

## 2. Identitas Solusi & Pernyataan Posisi Klinis

- **Nama Solusi:** **GerakPulih AI**
- **Tagline:** *Pendamping Latihan Fisioterapi Duduk di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose On-Device dengan Batas Keamanan Terapis*
- **Ringkasan Eksekutif:** **GerakPulih AI** adalah sistem asistensi rehabilitasi fisik duduk di rumah untuk pasien pasca-stroke fase pemulihan lanjutan (*step-down/maintenance*) dan pasien pasca-cedera muskuloskeletal ekstremitas atas yang kesulitan rutin pulang-pergi ke poli rehabilitasi medik atau layanan fisioterapi. Fisioterapis melakukan skrining klinis dan menetapkan resep gerakan duduk bidang frontal berisiko rendah (*Seated Shoulder Abduction* sub-maksimal dan *Seated Elbow Flexion–Extension*), mode *active-assisted* atau aktif murni, rentang sudut aman individu (`45°–85°`), serta ambang henti nyeri. Di rumah, peramban ponsel atau laptop menjalankan pelacakan rangka tubuh **di memori perangkat (*on-device* via MediaPipe Pose Landmarker WASM)** tanpa mengirimkan frame video ke server, memvalidasi keselarasan kamera melalui *Calibration Gate* berbasis gravitasi perangkat dan *IoU single-person lock*, menghitung tren sudut sendi relatif secara **deterministik (`atan2`)**, memandu tempo *self-paced* lewat **klip audio lokal statis luring**, dan menghentikan sesi otomatis (*Reject-by-Default*) saat terdeteksi tanda bahaya, gangguan stabilitas, atau kualitas pelacakan rendah.
- **Pernyataan Non-Diagnosis & Batas Sistem (`AGENT.md` Seksi 8 #7):**
  - GerakPulih AI **bukan alat diagnosis medis**, **bukan pengganti dokter Sp.KFR maupun fisioterapis ber-STR**, dan **bukan pengganti goniometer klinis**.
  - Angka sudut dari kamera 2D rumah dilaporkan sebagai **tren relatif latihan** (*relative session trend*), bukan pengukuran diagnostik klinis absolut.

---

## 3. Data Masalah Empiris & Analisis Akar Masalah

### 3.1 Fakta Terverifikasi & Kesenjangan Lapangan Indonesia
- **Prevalensi Stroke Nasional:** **8,3 per 1.000 penduduk** pada kelompok usia $\ge 15$ tahun berdasarkan diagnosis dokter (tertinggi di DIY `11,4/1.000`, terendah di Papua Pegunungan `0,9/1.000`) `[TERVERIFIKASI: Kemenkes RI, SKI 2023 dalam Angka]`.
- **Beban Pembiayaan Katastropik BPJS Kesehatan:** Pembiayaan penyakit stroke pada 2025 mencapai **Rp 7,2 triliun** untuk **9,5 juta kasus**—terbesar keempat setelah jantung, gagal ginjal, dan kanker `[TERVERIFIKASI: Public Expose BPJS Kesehatan 2025 via Kompas.com, 2 Juli 2026]`.
- **Keterbatasan Rasio Tenaga & Fasilitas:** Menurut pernyataan Sekretaris Jenderal IFI (Februari 2026), terdapat lebih dari **25.000 fisioterapis** di Indonesia `[TERVERIFIKASI: detikHealth, 11 Feb 2026]`, melayani ekosistem **3.228 rumah sakit** (`2.710` RSU + `518` RSK) dan **3.549 Klinik Utama** (dari total `20.693` klinik teregistrasi per Des 2024) `[TERVERIFIKASI: Profil Kesehatan Indonesia 2024, Kemenkes RI]`.
- **Kesenjangan Rehabilitasi Rumah:** Pemulihan motorik pasca-stroke membutuhkan latihan berulang selama berbulan-bulan, tetapi banyak pasien berhenti latihan atau melakukan kompensasi postur berisiko (*hemiplegic shoulder pain* / nyeri bahu hemiplegia) di rumah karena antrean poli rehab, biaya transportasi/pendamping, serta ketiadaan panduan tempo dan batas sudut saat berlatih hanya berbekal fotokopi gambar atau video YouTube umum `[HIPOTESIS LAPANGAN & ASUMSI KLINIS]`.

### 3.2 Persona Hipotesis `[PERSONA HIPOTESIS — BELUM DIWAWANCARAI]`
1. **Pasien & Pendamping:** Bapak Rahmat (58 tahun), penyintas stroke ringan 3 bulan lalu di Bekasi dengan kelemahan sisi kiri (*hemiparesis*), didampingi putrinya Rina (27 tahun). Setelah bulan pertama terapi intensif, ia hanya sanggup datang kontrol 1–2 kali sebulan karena biaya transportasi dan jadwal kerja Rina.
2. **Fisioterapis / Pengelola Klinik Swasta:** Mas Bima, S.Ft (30 tahun), fisioterapis di klinik fisioterapi swasta/layanan *homecare* Bandung. Banyak pasiennya berhenti total setelah paket bulan pertama habis; ia membutuhkan alat pemantau latihan rumah *step-down* yang ringkas tanpa harus menonton video panjang pasien.

---

## 4. Protokol Klinis, Gerakan Duduk Aman & Prinsip HCAI

### 4.1 Alur Kerja 5 Tahap (*Therapist-in-the-Loop* & *Supertool* HCAI)
1. **Tahap 1 — Skrining Kontraindikasi & Resep Digital di Klinik:**
   - Fisioterapis mengisi formulir skrining wajib sebelum mengaktifkan profil pasien:
     - **Subluksasi Bahu Inferior:** Jika terdeteksi subluksasi bahu, sistem mengunci opsi ke mode ***active-assisted*** (lengan sehat menopang lengan lemah) dan membatasi rentang sudut atas terapis di kisaran lebih rendah (misal $45^\circ$–$60^\circ$).
     - **Spastisitas (*Modified Ashworth Scale* / MAS) & Klonus:** Pasien dengan spastisitas berat (MAS $\ge 3$), klonus tak terkendali, atau nyeri istirahat berat masuk **kriteria eksklusi** (tidak direkomendasikan memakai latihan mandiri kamera).
     - **Keseimbangan Duduk (*Sitting Balance*):** Terapis menandai apakah pasien wajib didampingi pendamping di ruangan selama sesi.
   - Terapis memilih maksimal **2 gerakan duduk bidang frontal** pada rilis awal (latihan berdiri ditiadakan sepenuhnya):
     - **Gerakan A — *Seated Shoulder Abduction* Sub-Maksimal** (*active-assisted* atau aktif murni, rentang aman disetel fleksibel oleh terapis antara $45^\circ$–$85^\circ$).
     - **Gerakan B — *Seated Elbow Flexion–Extension*** (posisi duduk stabil, bidang frontal/sedikit terbuka, target sudut disetel terapis).
   - *(Roadmap Fase 2)*: Gerakan bidang sagital (*Seated Shoulder Flexion* dan *Seated Knee Extension*) dipisahkan ke mode kamera samping khusus setelah validasi goniometer bidang frontal tuntas.
2. **Tahap 2 — *Accessible Consent* (Pasal 26 UU PDP) & *Safety Check-in* 2 Bagian (Layar 0):**
   - **Bagian A (Gejala Medis Henti):** Tombol visual besar + narasi audio lokal lambat menanyakan pusing/berkunang-kunang, nyeri dada, sesak napas, nyeri bahu tajam saat diam, atau kaku/spasme mendadak. Jika **Ya** → **Blokir sesi seketika** (*Reject-by-Default*) dengan instruksi istirahat, hubungi klinik, atau segera ke IGD/119 bila ada nyeri dada, sesak, atau tanda stroke berulang (*BE-FAST*).
   - **Bagian B (Keamanan Tempat Duduk):** Konfirmasi kursi stabil bersandaran tangan (atau **rem kursi roda terkunci**), kaki menapak rata di lantai, serta kehadiran pendamping bila disyaratkan terapis.
3. **Tahap 3 — *Calibration Gate* Bidang Frontal & *IoU Lock*:**
   - Kamera memeriksa: (a) kemiringan perangkat via **`DeviceOrientationEvent`** (atau garis panduan tegak sumbu $Y$ pada laptop); (b) posisi duduk menghadap frontal via rasio lebar bahu & visibilitas sendi target (`visibility >= 0.65`); (c) kecukupan pencahayaan lokal; dan (d) penguncian 1 subjek utama menggunakan `numPoses = 2` dengan pelacakan *IoU/centroid bounding-box*.
   - **Batas Anti-Frustrasi (Maksimal 2× Gagal):** Jika *Calibration Gate* gagal 2 kali berturut-turut (misal cahaya kamar redup atau tanpa *tripod*), sistem tidak memaksa pasien lansia mengulang terus-menerus, melainkan menawarkan **Mode Panduan Audio Tempo Aman (Tanpa Pelacakan Sudut)** atau opsi jadwalkan ulang bersama pendamping.
4. **Tahap 4 — Eksekusi Latihan *On-Device*, Tempo Anti-Spasme & *Auto-Pause*:**
   - Sudut sendi dihitung secara deterministik (`atan2`) terhadap **sumbu vertikal gravitasi perangkat** (bukan garis `telinga–bahu`).
   - Kemiringan batang tubuh kompensatori (*trunk lean* ekstrem ke sisi sehat) dideteksi melalui perbandingan garis bahu terhadap sumbu horizontal gravitasi; bila berulang, klip audio lokal memberi koreksi pelan.
   - **Tempo *Self-Paced* Anti-Spasme:** Klip audio lokal statis memandu perlahan (*"angkat perlahan... tahan sebentar... turunkan pelan"*) mengikuti fase aktual pasien, bukan ketukan cepat yang berisiko memicu *stretch reflex* / spastisitas.
   - **Mekanisme Henti Tanpa Membungkuk:** Karena pasien hemiparesis duduk $\sim 1,5\text{–}2$ m dari kamera, sesi menerapkan: (a) ***Auto-Pause* otomatis** bila lengan diturunkan/diam $>5$ detik atau subjek kedua memasuki bingkai; (b) **tombol layar penuh kontras tinggi** untuk pendamping; serta (c) **perintah suara henti opsional** (*"berhenti"* / *"sakit"*) melalui Web Speech API lokal pada browser yang mendukung (dengan catatan dukungan peramban eksplisit; tidak diandalkan sebagai satu-satunya pengaman).
5. **Tahap 5 — Evaluasi Pasca-Sesi & Ringkasan Dasbor Terapis:**
   - Wajib *check-in* nyeri pasca-set memakai **tombol skala nyeri visual 0–10 + ikon lokal** (default: nol audio keluar perangkat).
   - Opsi catatan suara keluhan pasca-sesi **nonaktif secara default**; jika diaktifkan eksplisit oleh pasien/pendamping, audio ditranskrip & diringkas menjadi catatan terstruktur untuk dasbor terapis (LLM tidak pernah mengubah resep sudut atau dosis latihan).

---

## 5. Arsitektur AI, Aliran Data (UU PDP & SaMD) & Profil Latensi

### 5.1 Pemisahan Komponen Probabilistik vs Deterministik
- **Komponen Probabilistik:**
  1. **`MediaPipe Pose Landmarker`** (WASM/WebGL *on-device*, Apache 2.0, `Rp 0`): mengekstrak 33 titik sendi dari frame kamera lokal (`landmarks` 2D terkalibrasi bidang frontal; `worldLandmarks` 3D tidak dipakai sebagai klaim presisi metrik karena *noise* kedalaman $Z$ monokuler saat pinggul teroklusi).
  2. **`gpt-transcribe`** (`$0,0045 / menit`, `[TERVERIFIKASI per 2026-12-04]`) — **OPSIONAL (default NONAKTIF)** untuk transkripsi catatan keluhan suara pasca-sesi (menggantikan `gpt-4o-mini-transcribe` yang akan dihentikan 26 Feb 2027).
  3. **`gpt-6-luna`** (`$0,10 / 1M input`, `$0,50 / 1M output`, `[TERVERIFIKASI per 2026-12-04]`) — **OPSIONAL (default NONAKTIF)** untuk merapikan transkrip keluhan suara menjadi log ringkas bagi terapis (menggantikan `gpt-4o-mini` yang akan dihentikan 14 Jan 2027; tidak pernah mengubah resep sudut atau dosis latihan).
- **Komponen Deterministik:**
  1. *Safety Check-in* pra-sesi & gerbang eksklusi gejala darurat (*BE-FAST* / nyeri dada / pusing).
  2. *Calibration Gate* (cek kemiringan gravitasi `DeviceOrientationEvent`, rasio lebar bahu frontal, *visibility* $\ge 0,65$, serta *IoU/centroid single-person lock* dengan `numPoses = 2`).
  3. Kalkulator sudut vektor `atan2` terhadap sumbu gravitasi + *state machine* histeresis anti-tremor adaptif + *Auto-Pause* diam $>5$ detik.
  4. **Paket klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA, `Rp 0`, luring; **tidak menggunakan `Edge-TTS`**).
  5. Penyimpanan luring **`IndexedDB` / `OPFS`** di browser dengan antrean sinkronisasi terenkripsi saat daring.

### 5.2 Data Flow Trace Lengkap (4 Jalur) & Kepatuhan UU PDP No. 27/2022
| Jalur Data | Data Masuk | Tujuan Pertama & Lokasi | Penyaringan / Pengamanan | Status Transfer Lintas Negara (Pasal 56 UU PDP) |
|---|---|---|---|---|
| **1. Video Kamera Latihan** | Frame video tubuh pasien | Memori RAM peramban lokal (`MediaPipe Pose WASM`) | Diproses *on-device*; frame langsung dibuang dari RAM, **tidak pernah dikirim ke server** dan tidak direkam ke disk. | **Tidak ada transfer keluar perangkat.** |
| **2. Log Metrik Progres** | JSON repetisi, tren sudut relatif, skor nyeri 0–10, status *Gate* | `IndexedDB` lokal → Server aplikasi (TLS 1.3, enkripsi *at-rest*) | Hanya angka tren & ID pseudonim pasien; tanpa foto/video; retensi sesuai perjanjian klinik. | Server direncanakan di wilayah Indonesia (bila *cloud* regional luar negeri digunakan, wajib patuh Pasal 56). |
| **3. Audio Keluhan Pasca-Sesi *(Opsional — Default OFF)*** | Klip suara keluhan pasien/pendamping | Endpoint API OpenAI (`gpt-transcribe` & `gpt-6-luna`) via TLS | *Consent* terpisah sebelum rekam + peringatan lisan/teks agar tidak menyebut Nama/NIK (mengakui jujur bahwa regex tidak menyaring audio mentah sebelum STT). | **Transfer lintas negara (AS):** wajib memenuhi hierarki **Pasal 56 ayat (2)–(4) UU PDP** (DPA *no-training/zero-retention* + *explicit consent* terpisah). Alternatif nol-transfer: tombol skala nyeri lokal (default). |
| **4. Pengingat WhatsApp Utility *(Opsional)*** | Nomor telepon pasien/pendamping/terapis + teks pengingat | WhatsApp Cloud API (Meta Platforms) | Isi pesan **dibatasi ketat pada pengingat netral** (jadwal kontrol / *"ada ringkasan latihan baru di dasbor"*), **tanpa diagnosis atau skor medis**. | **Transfer lintas negara (Meta):** wajib dicantumkan di *consent* terpisah (Pasal 56). Tersedia **Mode Nol-WA** (notifikasi dasbor/email klinik saja). |

- **Tata Kelola UU PDP No. 27/2022 Tambahan (Wajib Sebelum Pilot Pasien Nyata):**
  - **Pasal 4 ayat (2) huruf a:** Data rehabilitasi & nyeri berstatus **Data Pribadi Spesifik**.
  - **Pasal 26 (Penyandang Disabilitas):** *Accessible informed consent* (huruf besar kontras tinggi, audio bahasa Indonesia perlahan, konfirmasi pemahaman 2 langkah, serta verifikasi pendamping/wali sah jika pasien mengalami afasia/gangguan kognitif).
  - **Pasal 34 (DPIA):** Penilaian Dampak Pelindungan Data Pribadi wajib rampung sebelum pilot klinis.
  - **Pasal 46 (Notifikasi Insiden):** SOP pemberitahuan kegagalan pelindungan data maksimal $3 \times 24$ jam ke subjek data dan lembaga pengawas PDP.
  - **Pasal 53 (DPO) & Peran Pengendali–Prosesor:** Klinik bertindak sebagai **Pengendali Data Pribadi**; GerakPulih sebagai **Prosesor Data Pribadi** di bawah DPA tertulis yang juga memisahkan liabilitas resep klinis (terapis) vs ketersediaan perangkat lunak (pengembang); penunjukan DPO dilakukan saat pemrosesan data spesifik berjalan teratur/skala luas.
- **Posisi Regulasi Alat Kesehatan & Telekesehatan (`Kepmenkes No. HK.01.07/MENKES/951/2026` & `UU No. 17/2023`):**
  - **Kepmenkes No. HK.01.07/MENKES/951/2026** (terbit 7 September 2026) mengatur izin edar **SaMD, SiMD, dan Alat Kesehatan berbasis AI/ML** berdasarkan tujuan medis keluarannya `[TERVERIFIKASI: Kemenkes RI, 2026]`.
  - GerakPulih AI secara terbuka mengakui bahwa menulis *disclaimer* "bukan alat diagnosis" **tidak otomatis membebaskan** sistem pemantau rehabilitasi pasca-stroke dari cakupan SaMD. Oleh karena itu, sebelum komersialisasi pada pasien nyata, GerakPulih wajib menjalani: (1) **konsultasi pra-klasifikasi ke Ditjen Farmalkes Kemenkes (`e-Regalkes`)**; (2) dokumentasi siklus hidup perangkat lunak selaras **IEC 62304** dan *Instructions for Use* (IFU) Bahasa Indonesia; serta (3) **validasi klinis lokal** dengan izin etik **KEPK/IRB** di bawah supervisi dokter Sp.KFR & minimal 2 fisioterapis ber-STR. *(Status saat ini: `[DIRANCANG SELARAS — BELUM TERDAFTAR / BELUM DIAUDIT]`).*

### 5.3 Profil Latensi Jalur Kritis & Keterbatasan Perangkat `[TARGET — BELUM DIUJI]`
| Jalur Proses & Perangkat Acuan | Rincian Komponen | p50 | p95 | Catatan Teknis Jujur |
|---|---|---|---|---|
| **A. Pose *On-Device* — Laptop / HP Kelas Menengah (Snapdragon 7xx, WebGL)** | MediaPipe Pose (`25/50 ms`) + *IoU/Calibration Gate* (`2/5 ms`) + kalkulator `atan2` & FSM (`1/3 ms`) | **28 ms** (`~35,7 FPS`) | **58 ms** (`~17,2 FPS`) | Saat *event* klip audio lokal diputar (`<15 ms`), batas atas menjadi `43 ms` p50 / `73 ms` p95. *Cold-start* unduh model `.task` + WASM (`~10–15 MB`) di-cache PWA saat instalasi awal. |
| **B. Pose *On-Device* — HP Android RAM 2–3 GB (CPU WASM XNNPACK / *Thermal*)** | MediaPipe Pose CPU (`145/320 ms`) + *IoU/Gate* (`5/10 ms`) + `atan2` & FSM (`2/3 ms`) | **152 ms** (`~6,6 FPS`) | **333 ms** (`~3,0 FPS`) | **Wajib diuji nyata sebelum rilis.** Pada 3–7 FPS, *state machine* memakai *time-window smoothing* agar tidak melewatkan puncak gerak lambat, dan beralih otomatis ke Mode Panduan Audio bila FPS turun `<3 FPS` berkepanjangan. |
| **C. Ringkasan Suara Keluhan Opsional *(Cloud — Default OFF)*** | Unggah audio & jaringan (`400/1.100 ms`) + STT `gpt-transcribe` (`600/1.400 ms`) + LLM `gpt-6-luna` (`550/1.200 ms`) + simpan log (`50/150 ms`) | **1.600 ms** | **3.850 ms** | Fallback tombol skala nyeri visual lokal = `~10 ms` (sepenuhnya luring). |

---

## 6. Rencana Evaluasi Keselamatan & Mode Kegagalan Klinis (`AGENT.md` Seksi 8)

### 6.1 Pemetaan Mode Kegagalan Berbahaya
| Mode Kegagalan | Risiko bagi Pasien | Pencegahan & Perilaku Sistem (*Reject-by-Default*) |
|---|---|---|
| **Nyeri bahu hemiplegia / jepitan *rotator cuff* pada subluksasi** | Cedera jaringan lunak walau sudut `<90°` | Skrining subluksasi wajib oleh terapis; kunci mode *active-assisted* dan batas fleksibel `45°–60°`; wajib *check-in* nyeri setiap akhir set. |
| **Pemicuan spastisitas / klonus akibat tempo cepat** | Kaku otot mendadak & nyeri | Eksklusi MAS $\ge 3$; tempo audio *self-paced* tanpa metronom cepat; *Auto-Pause* bila gerak tersentak/berhenti. |
| **Jatuh dari kursi / kursi roda meluncur** | Trauma jatuh fatal pada lansia | Hapus total latihan berdiri; wajib konfirmasi rem kursi roda terkunci, sandaran tangan, dan pendamping di Layar 0. |
| **Bias sudut akibat kamera miring / pakaian longgar (daster/sarung)** | Pembacaan sudut meleset | Kunci rilis awal ke bidang frontal; acuan vertikal pakai `DeviceOrientationEvent` (bukan `telinga–bahu`); batas 2× gagal kalibrasi → fallback panduan audio aman. |
| **Fokus rangka melompat ke orang lewat / juri panggung** | Hitungan & peringatan salah sasaran | `numPoses = 2` + pelacak *IoU/centroid* persisten; bila orang kedua masuk area aktif, sesi otomatis menjeda (*Auto-Pause*). |
| **Pasien pusing/nyeri tidak sanggup membungkuk menekan layar** | Risiko jatuh saat membungkuk 2 m | *Auto-Pause* otomatis saat lengan turun/diam $>5$ detik; dukungan perintah suara henti lokal (sesuai browser) + pendamping. |

### 6.2 Rencana Evaluasi 2 Tahap `[TARGET — BELUM DIUJI]`
1. **Tahap 1 — Validasi Teknis Pra-Klinis (Tanpa Pasien Stroke):**
   - Uji galat sudut 2D (*Mean Absolute Error / MAE*, *Bland-Altman*, *precision/recall*, serta *confusion matrix* penolakan *Calibration Gate*) terhadap **goniometer fisik** pada **30 relawan sehat** dengan skenario: (a) pencahayaan terang vs lampu kamar redup; (b) variasi pakaian ketat vs pakaian rumah longgar (daster/kaus longgar); (c) simulasi kompensasi postur (*trunk lean*, elevasi bahu, siku menekuk); dan (d) pengukuran FPS serta suhu perangkat pada **HP Android RAM 3 GB nyata**.
2. **Tahap 2 — Uji Kelayakan Klinis Terkawal (Pasien Pasca-Stroke):**
   - Dilakukan **hanya setelah** Tahap 1 lolos batas galat yang disepakati, mendapat tinjauan tertulis minimal **1 dokter Sp.KFR + 2 fisioterapis ber-STR**, dokumen DPIA UU PDP rampung, serta memperoleh **persetujuan etik KEPK/IRB** di rumah sakit/institusi pendidikan mitra.

---

## 7. Ringkasan Bisnis, Harga, Unit Economics & Demo 24 Jam

*(Perhitungan rinci, rumus, TAM/SAM/SOM, dan BMC 9 blok tersedia lengkap di [02_bmc_dan_unit_economics.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/02_bmc_dan_unit_economics.md); seluruh angka di bawah telah diverifikasi lewat skrip hitung.)*

- **Model Pendapatan B2B2C Anti-Kanibalisasi:** Menyasar **klinik fisioterapi swasta, unit rehabilitasi RS swasta, dan layanan *homecare*** sebagai paket ***Post-Discharge / Step-Down Hybrid Maintenance*** untuk pasien fase lanjutan (mengubah pasien yang biasa berhenti setelah bulan ke-1 menjadi pendapatan berulang baru klinik).
- **Struktur Harga Institusi `[ASUMSI]`:** **`Rp 3.000.000 / klinik / bulan`** mencakup hingga **85 pasien aktif** (setara efektif **`Rp 35.294 / pasien / bulan`** pada utilisasi penuh; tambahan kuota `Rp 35.000 / pasien / bulan`).
- **Ringkasan Unit Economics (JISDOR BI `Rp 18.392 / USD` per `2026-12-01`):**
  - *Biaya AI Cloud Opsional:* **`Rp 920 / pasien / bulan`** (`$0,0500`: 10 menit STT `gpt-transcribe` + 12 ringkasan `gpt-6-luna`; video pose = `Rp 0`, audio lokal = `Rp 0`).
  - *Biaya WA Utility (4 pesan netral/bln):* **`Rp 1.584`** (Skenario A: Meta IDR Rate Card `Rp 395,88/pesan`) atau **`Rp 2.042`** (Skenario B: USD BSP `Rp 510,38/pesan`), atau **`Rp 0`** (Mode Nol-WA).
  - *Biaya Variabel Murni (`AI + WA + Dukungan Ops Rp 3.000`):* **`Rp 5.504`** (Skenario A) atau **`Rp 5.962`** (Skenario B) per pasien/bulan.
  - *Margin Variabel Kontribusi per Klinik (pada 60 pasien aktif/klinik):* **`Rp 2.669.760 / bulan` (`89,0%`)** untuk Skenario A, atau **`Rp 2.642.280 / bulan` (`88,1%`)** untuk Skenario B.
  - *Titik Impas Biaya Tetap Operasional (`Rp 5.000.000/bulan` untuk hosting terenkripsi + retainer validator/DPO):* Tercapai pada **2 klinik mitra** (`1,87–1,89` klinik pada utilisasi 60 pasien/klinik).
  - *COGS Penuh pada Skala ($N \ge 625$ pasien, termasuk alokasi hosting `Rp 2.000` & tata kelola `Rp 6.000`):* **`Rp 13.504`** (Margin Kotor **`61,4%`**, Skenario A) atau **`Rp 13.962`** (Margin Kotor **`60,1%`**, Skenario B). *Margin Biaya AI Saja:* **`97,4%`**.
- **Pendanaan Riset Pra-Komersial:** Studi goniometer 30 relawan dan izin etik KEPK/IRB didanai melalui **hibah riset/inkubasi kolaboratif kampus & RS pendidikan**, bukan dibebankan ke arus kas pelanggan awal.
- **Kejujuran Status Demo 24 Jam ITB:**
  - **LIVE (Luring):** *Safety Check-in* 2 bagian + *Accessible Consent*, *Calibration Gate* frontal (`DeviceOrientationEvent`/sumbu $Y$ + *IoU lock* `numPoses=2`), 2 gerakan duduk aman (*Seated Shoulder Abduction* & *Seated Elbow Flexion–Extension*), klip audio lokal statis, *Auto-Pause* diam $>5$ detik, *Reject-by-Default* saat nyeri/orang masuk/gagal kalibrasi 2×, dan penyimpanan `IndexedDB` + dasbor ringkas terapis lokal.
  - **LIVE dengan Fallback Luring:** Catatan keluhan suara opsional (`gpt-transcribe` + `gpt-6-luna`) dengan sakelar transparan *Fallback Tombol Skala Nyeri Lokal* jika Wi-Fi aula putus.
  - **SIMULASI / ROADMAP:** Pengiriman WhatsApp Utility Meta (disimulasikan di demo), integrasi SIMRS/SATUSEHAT, sertifikasi SaMD Kepmenkes 951/2026, dan uji klinis KEPK/IRB.
