<!--
PETUNJUK EKSPOR PDF (Sesuai Guidebook Hackvidia 11.0 Hal. 10-11):
1. Hapus blok komentar ini sebelum konversi ke PDF.
2. Pengaturan dokumen: Kertas A4, Font Times New Roman 12pt, Line Spacing 1.5, Margin 1 inci (2,54 cm) di seluruh sisi.
3. Ganti placeholder [Nama Tim], [Nama Anggota], [Asal Perguruan Tinggi], dan [Link Video YouTube Unlisted].
4. Batas panjang: Maksimal 10 halaman teks (Bab 1 s.d. Bab 7 + Daftar Pustaka), DI LUAR Halaman Sampul (Cover) dan Lampiran Wireframe Low-Fidelity.
5. Nama berkas pengumpulan: <Nama Tim>_Proposal.pdf (Batas akhir: 6 Desember 2026, 23.59 WIB) .
-->

# HALAMAN SAMPUL (COVER)

**PROPOSAL INOVASI TEKNOLOGI AI — HACKVIDIA 11.0**  
**ARKAVIDIA 11.0 — HIMPUNAN MAHASISWA INFORMATIKA (HMIF) ITB**

---

### **GERAKPULIH AI**
**Pendamping Latihan Fisioterapi Duduk di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pelacakan Pose *On-Device* dengan Batas Keamanan Terapis**

---

- **Tema Kompetisi:** *Human-Centered Engineering in the AI Era*
- **Subtema Pilihan:** *AI for Health & Wellbeing*
- **Nama Tim:** `[Isi Nama Tim]`
- **Institusi:** `[Isi Nama Perguruan Tinggi]`
- **Anggota Tim:**
  1. `[Nama Ketua Tim]` — `[NIM / Program Studi]` *(Ketua)*
  2. `[Nama Anggota 2]` — `[NIM / Program Studi]`
  3. `[Nama Anggota 3]` — `[NIM / Program Studi]` *(opsional, maks. 4 anggota)*
- **Tautan Video Penjelasan (*Unlisted*):** `[Isi Tautan YouTube: <Nama Tim> - GerakPulih AI - Hackvidia 11.0]`

Bandung, Desember 2026

---
\newpage

# BAB 1 — RINGKASAN EKSEKUTIF

Pemulihan motorik pasca-stroke dan cedera sendi ekstremitas atas menuntut pengulangan latihan terarah berbulan-bulan. Di Indonesia, prevalensi stroke mencapai **8,3 per 1.000 penduduk** usia $\ge 15$ tahun `[TERVERIFIKASI: Kemenkes RI SKI, 2023]` dengan pembiayaan katastropik BPJS Kesehatan sebesar **Rp 5,81 triliun** untuk **3,89 juta kasus** pada 2024 `[TERVERIFIKASI: BPJS Kesehatan, 2024]`, sementara baru tersedia sekitar **16.527 fisioterapis terdaftar** `[TERVERIFIKASI: IFI, Juli 2024]`. Akibat keterbatasan kuota poli, biaya transportasi, dan ketergantungan pada pendamping, banyak pasien menghentikan latihan setelah fase awal berakhir atau berlatih mandiri bermodal kertas fotokopi dan video umum tanpa batas keamanan `[HIPOTESIS LAPANGAN]`.

**GerakPulih AI** adalah **pendamping latihan fisioterapi duduk di rumah berbasis pelacakan pose *on-device*** yang menempatkan fisioterapis manusia sebagai pemegang kendali klinis (*Therapist-in-the-Loop*). Mengusung kerangka ***Supertool* HCAI** (otomatisasi tinggi dengan kendali manusia tinggi), sistem ini memiliki tiga pilar utama:
1. **Kendali Klinis Terapis:** Fisioterapis melakukan skrining subluksasi bahu, spastisitas (*Modified Ashworth Scale*/MAS), dan keseimbangan duduk, lalu mengunci resep maksimal **2 gerakan duduk bidang frontal berisiko rendah** dengan rentang sudut fleksibel (`45°–85°`) serta mode *active-assisted*.
2. **Privasi Video *On-Device*:** Ekstraksi 33 titik sendi (`MediaPipe Pose Landmarker WASM`) berjalan **di memori peramban perangkat pasien**—frame video tidak pernah dikirim ke server dan tidak disimpan ke disk.
3. **Keselamatan *Reject-by-Default* & Panduan Luring:** Sistem memverifikasi gejala bahaya dan rem kursi roda sebelum sesi, menyelaraskan kamera via sensor gravitasi (`DeviceOrientationEvent`) serta *IoU single-person lock*, memandu tempo *self-paced* lewat **klip audio lokal statis luring**, dan menjeda otomatis (*Auto-Pause*) bila lengan diam $>5$ detik atau subjek kedua melintas.

Secara bisnis, GerakPulih AI menggunakan skema B2B2C ***Minimum Facility Fee*** **`Rp 3.000.000 / klinik / bulan`** (kuota hingga 85 pasien aktif `[ASUMSI]`) sebagai layanan *Post-Discharge / Step-Down Hybrid Maintenance* bagi klinik fisioterapi swasta dan *homecare* agar tidak mengkanibalisasi sesi akut. Sistem menyatakan tegas **bukan alat diagnosis medis**, **bukan pengganti dokter Sp.KFR/fisioterapis**, dan **bukan pengganti goniometer klinis**, serta dirancang selaras dengan UU PDP No. 27/2022 dan Kepmenkes No. HK.01.07/MENKES/951/2026 tentang SaMD.

---

# BAB 2 — LATAR BELAKANG DAN ANALISIS MASALAH

## 2.1 Fakta Empiris di Indonesia
1. **Beban Stroke Nasional:** Berdasarkan Survei Kesehatan Indonesia (SKI) 2023, prevalensi stroke nasional mencapai **8,3 per 1.000 penduduk** usia $\ge 15$ tahun (tertinggi di DIY `11,4/1.000`, terendah di Papua Pegunungan `0,9/1.000`) `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
2. **Tekanan Pembiayaan JKN:** Laporan *Public Expose* BPJS Kesehatan 2024 mencatat pembiayaan stroke mencapai **Rp 5,81 triliun** atas **3.899.305 kasus**—peringkat ketiga tertinggi setelah jantung (`Rp 19,25 triliun`) dan kanker (`Rp 6,48 triliun`) `[TERVERIFIKASI: BPJS Kesehatan, 2024]`.
3. **Keterbatasan Tenaga & Fasilitas:** Sebanyak **~16.527 fisioterapis terdaftar** `[TERVERIFIKASI: IFI, Juli 2024]` melayani ekosistem sekitar **3.217–3.327 rumah sakit** `[TERVERIFIKASI: SIRS Kemenkes, 2024]` dan **2.697 Klinik Utama** (sekitar 88%–90% swasta) `[TERVERIFIKASI: Kemenkes RI]`. Akibatnya, setelah bulan pertama, pasien rumah sering berlatih tanpa pengawasan dan rentan mengalami kompensasi postur pemicu nyeri bahu hemiplegia (*hemiplegic shoulder pain*) `[ASUMSI KLINIS]`.

## 2.2 Analisis Akar Masalah (*5-Whys*)
- **Why 1:** Mengapa pasien pasca-stroke mengalami kemunduran gerak atau nyeri bahu sekunder di rumah? → Karena latihan berhenti dini atau dilakukan melampaui sudut nyaman dengan tempo terlalu cepat dan postur kompensatori.
- **Why 2:** Mengapa pasien keliru dalam sudut dan tempo? → Karena kertas fotokopi dan video YouTube umum bersifat satu arah, tidak menyesuaikan kondisi subluksasi/spastisitas individu, dan tanpa penghenti darurat.
- **Why 3:** Mengapa pasien tidak menambah kunjungan tatap muka? → Karena antrean poli, biaya transportasi, jadwal pendamping kerja, dan tarif *homecare* privat yang berat untuk 3–6 bulan `[HIPOTESIS LAPANGAN]`.
- **Why 4:** Mengapa evaluasi tidak dilakukan via kiriman video di aplikasi chat? → Karena boros kuota, melanggar privasi pasien berpakaian rumah, dan menyita waktu tonton manual terapis `[ASUMSI]`.
- **Why 5 (Akar Sistemik):** Belum tersedia pendamping pose *on-device* berbahasa Indonesia yang mengunci batas aman dari fisioterapis klinik dan hanya mengirim metrik tren ringkas ke dasbor klinik.

## 2.3 Sasaran Pengguna (`[PERSONA HIPOTESIS — BELUM DIWAWANCARAI]`)
- **Pasien & Pendamping:** *Bapak Rahmat (58 tahun)*, penyintas stroke ringan 3 bulan lalu dengan *hemiparesis* kiri, didampingi putrinya *Rina (27 tahun)*; hanya mampu kontrol 1–2 kali sebulan selepas bulan pertama.
- **Pembayar B2B2C:** *Mas Bima, S.Ft (30 tahun)*, fisioterapis klinik swasta/*homecare* di Bandung yang membutuhkan pemantauan fase lanjutan (*step-down*) tanpa menonton video panjang. *(Validasi wawancara nyata dijadwalkan pada fase Q1 sesuai `AGENT.md` Seksi 10).*

---

# BAB 3 — DESKRIPSI SOLUSI

## 3.1 Alur Kerja 5 Tahap (*Therapist-in-the-Loop*)
GerakPulih AI beroperasi sebagai ***Supertool* HCAI** dengan lima tahap terkawal:
1. **Skrining Klinis & Resep Digital Terapis:** Terapis menilai tiga prasyarat wajib: (a) **Subluksasi Bahu** (bila ada, sistem mengunci mode *active-assisted*—lengan sehat menopang lengan lemah—dan menurunkan batas sudut aman ke kisaran `45°–60°`); (b) **Spastisitas (*Modified Ashworth Scale*/MAS)** (pasien MAS $\ge 3$ atau klonus berat dieksklusi dari latihan kamera mandiri); dan (c) **Keseimbangan Duduk** (menetapkan wajib pendamping di ruangan). Latihan berdiri ditiadakan sepenuhnya. Rilis awal dikunci ke **2 gerakan duduk bidang frontal**: ***Seated Shoulder Abduction* Sub-Maksimal (`45°–85°`)** dan ***Seated Elbow Flexion–Extension***. *(Gerakan bidang sagital seperti shoulder flexion & knee extension ditempatkan pada Fase 2).*
2. ***Accessible Consent* (Pasal 26 UU PDP) & *Safety Check-in* 2 Bagian:** Antarmuka memakai huruf besar kontras tinggi dan narasi audio lambat. Layar 0 memeriksa (a) **Gejala Medis Henti** (pusing, nyeri dada, sesak, nyeri bahu tajam saat diam, spasme mendadak → jika Ya, **blokir sesi seketika** dan arahkan ke klinik/IGD 119); serta (b) **Keamanan Duduk** (kursi stabil bersandaran tangan, **rem kursi roda terkunci**, kaki menapak rata, dan kehadiran pendamping).
3. ***Calibration Gate* Bidang Frontal & *IoU Lock*:** Kamera memvalidasi tegak perangkat (`DeviceOrientationEvent`/sumbu $Y$), keselarasan frontal via rasio lebar bahu, kecukupan cahaya (`visibility >= 0.65`), serta penguncian 1 subjek (`numPoses = 2` + *IoU/centroid*). Jika gagal **2× berturut-turut**, sistem menawarkan **Mode Panduan Audio Tempo Aman (Tanpa Kamera)** agar lansia tidak frustrasi.
4. **Latihan *On-Device*, Tempo Anti-Spasme & *Auto-Pause*:** Sudut dihitung deterministik (`atan2`) terhadap sumbu gravitasi perangkat, dipandu klip audio lokal *self-paced* agar tidak memicu *stretch reflex*. Untuk mencegah pasien membungkuk dari jarak $1,5\text{–}2$ m saat lelah/pusing, sesi otomatis masuk ***Auto-Pause*** bila lengan diam $>5$ detik atau orang kedua masuk bingkai, disertai tombol layar penuh pendamping dan perintah suara henti lokal opsional pada peramban yang mendukung.
5. **Evaluasi Nyeri Lokal & Dasbor Terapis:** Akhir set ditutup **tombol skala nyeri visual 0–10 lokal**. Opsi catatan suara **nonaktif secara default**; hanya metrik tren relatif (bukan diagnosis dan bukan video) yang dikirim ke dasbor terapis.

## 3.2 Perbandingan Jujur dengan Alternatif Eksisting
| Alternatif Eksisting | Kelebihan | Keterbatasan di Lapangan | Nilai Tambah GerakPulih AI |
|---|---|---|---|
| **Lembar Fotokopi Poli** | Gratis, tanpa listrik | Tanpa panduan tempo, tak deteksi *trunk lean*, tanpa log | Panduan audio luring *self-paced* + ringkasan tren untuk kontrol |
| **Video YouTube Umum** | Visual jelas, gratis | Tempo terlalu cepat, abaikan subluksasi/batas sudut individu | Batas sudut dikunci terapis (`45°–85°`), cek kursi/nyeri, *active-assisted* |
| **Tele-konsultasi *Video Call*** | Evaluasi klinis 2 arah | Biaya tinggi, butuh sinyal stabil, terikat jadwal praktik | Mengisi latihan mandiri harian tanpa beban *streaming* video |
| **Aplikasi Impor (Kaia/Sword)** | Studi klinis luar negeri | Bahasa Inggris, model asuransi mahal, sebagian butuh *wearable* | Kamera ponsel/laptop standar tanpa *wearable*, bahasa Indonesia, *on-device* |

---

# BAB 4 — IMPLEMENTASI AI

## 4.1 Domain AI dan Pemisahan Probabilistik vs Deterministik
GerakPulih AI memisahkan persepsi probabilistik dari aturan keselamatan dan kalkulasi biomekanik deterministik:

| Lapisan | Teknologi & Domain | Alasan Pemilihan & Peran | Biaya (`2026-12-01`) |
|---|---|---|---|
| **Persepsi Pose *(Computer Vision On-Device)*** | `MediaPipe Pose Landmarker` (WASM/WebGL) | Ekstraksi 33 *landmarks* 2D *real-time* di RAM peramban (`numPoses = 2`) tanpa unggah video, lisensi Apache 2.0. | **`Rp 0`** (Lokal) |
| **Geometri & Pengaman *(Deterministik)*** | `DeviceOrientationEvent` + *Calibration Gate* + *IoU Tracker* + `atan2` + FSM + *Auto-Pause* | Menghilangkan bias *foreshortening* dan kemiringan leher melalui acuan gravitasi, mengunci subjek tunggal, dan mendeteksi *trunk lean*. | **`Rp 0`** (Lokal) |
| **Audio & Cache *(Deterministik)*** | Klip audio statis (`.mp3`/`.ogg`) + `IndexedDB`/`OPFS` | Panduan tempo sepenuhnya luring tanpa ketergantungan layanan TTS online (menghapus `Edge-TTS`). | **`Rp 0`** (Lokal PWA) |
| **Catatan Keluhan *(NLP/Speech — Opsional, Default OFF)*** | `gpt-4o-mini-transcribe` + `gpt-4o-mini` | Jika diaktifkan eksplisit, menyalin suara keluhan menjadi log ringkas bagi terapis (tidak pernah mengubah dosis/sudut). | STT `$0,003/mnt`; LLM `$0,15/$0,60` per 1M token `[TERVERIFIKASI]` |

## 4.2 Rekayasa Geometri CV & Batas Teknis (`AGENT.md` Seksi 8)
1. **Keselarasan Bidang Frontal:** Mengunci rilis awal ke *Shoulder Abduction* dan *Elbow Flexion–Extension* agar selaras dengan pemeriksaan *rasio lebar bahu* kamera depan tanpa distorsi *2D foreshortening* bidang sagital. Kalkulasi memakai *landmarks* 2D terkalibrasi, bukan *worldLandmarks* 3D yang rentan *noise* kedalaman-$Z$ saat pinggul tertutup kursi.
2. **Penggantian Acuan `Telinga–Bahu` ke Gravitasi Perangkat:** Karena pasien stroke kerap mengalami kemiringan kepala (*lateral head tilt*) yang menimbulkan bias $10^\circ\text{–}25^\circ$, sumbu vertikal diambil dari sensor gravitasi `DeviceOrientationEvent` (atau sumbu $Y$ citra terkalibrasi).
3. **Batas Teknis yang Diakui Jujur:** (a) Kamera 2D di atas pakaian longgar (daster/sarung) **tidak dapat mendeteksi secara andal elevasi skapula halus $1\text{–}3\text{ cm}$**—dimitigasi lewat skrining subluksasi, *active-assisted*, dan *check-in* nyeri; (b) Pada Android RAM 2–3 GB tanpa WebGL, laju frame dapat turun ke `3–7 FPS` (`152–333 ms`) sehingga *state machine* memakai *time-window smoothing* dan beralih otomatis ke Mode Panduan Audio bila $<3$ FPS; (c) Angka sudut kamera dilaporkan sebagai **tren relatif**, bukan pengganti goniometer klinis (`[BELUM DIUJI]`).

---

# BAB 5 — DESAIN UX DAN WIREFRAME

Desain UX berpegang pada aksesibilitas lansia/disabilitas (*tipografi besar, kontras tinggi, tombol tunggal lebar*), **interaksi bebas membungkuk** (*Auto-Pause* diam $>5$ detik + tombol penuh pendamping + perintah suara lokal opsional sesuai peramban), serta **batas 2× gagal kalibrasi** sebelum beralih ke Mode Panduan Audio Aman.

Enam layar utama (*sketsa lengkap tersedia pada **Lampiran Wireframe** di luar batas 10 halaman*):
1. **Layar 1 (*Accessible Consent* & Non-Diagnosis):** Audio narasi lambat + persetujuan terpisah lokal vs cloud opsional.
2. **Layar 2 (*Safety Check-in* 2 Bagian):** Gejala bahaya medis + konfirmasi rem kursi roda & pendamping.
3. **Layar 3 (*Calibration Gate* Frontal):** *Waterpass* gravitasi, siluet duduk, kunci 1 subjek (*IoU*), dan batas 2× gagal.
4. **Layar 4 (Sesi *Live* & *Auto-Pause*):** Busur target terapis, badge *"Video Diproses Lokal"*, dan jeda otomatis $>5$ detik.
5. **Layar 5 (*Reject-by-Default* & Skala Nyeri):** Layar blokir darurat (klinik/IGD 119) serta skala nyeri visual 0–10 lokal.
6. **Layar 6 (Dasbor Ringkas Terapis):** Skrining subluksasi/MAS, batas sudut (`45°–85°`), tren 14–30 hari, & alarm nyeri.

---

# BAB 6 — RENCANA DATA

## 6.1 Sumber Data Model AI & Rencana Evaluasi 2 Tahap (`[TARGET — BELUM DIUJI]`)
GerakPulih AI **tidak melatih model AI dari awal pada data pasien**; sistem memanfaatkan `MediaPipe Pose Landmarker` pra-latih dan API terkelola opsional. Pengumpulan data uji dilakukan bertahap:
- **Tahap 1 — Validasi Pra-Klinis (Tanpa Pasien Stroke):** Uji perbandingan sudut kamera 2D terhadap **goniometer fisik** pada **30 relawan sehat** melintasi variasi pencahayaan, pakaian longgar (daster), simulasi kompensasi (*trunk lean*, elevasi bahu), serta uji FPS dan suhu pada **HP Android RAM 3 GB nyata**. Metrik yang dilaporkan: *MAE*, *Bland-Altman*, *precision/recall*, dan *confusion matrix* penolakan *Calibration Gate*.
- **Tahap 2 — Uji Kelayakan Klinis Terkawal:** Dijalankan pada pasien stroke hanya setelah Tahap 1 lolos ambang galat, ditinjau **1 dokter Sp.KFR + 2 fisioterapis ber-STR**, dan mendapat **izin etik KEPK/IRB**.

## 6.2 *Data Flow Trace* & Kepatuhan UU PDP No. 27/2022
Data rehabilitasi berstatus **Data Pribadi Spesifik (Pasal 4 ayat (2) huruf a UU PDP)**. Aliran data empat jalur dirancang sebagai berikut:

| Jalur Data | Tujuan Pertama & Lokasi | Pengamanan & Retensi | Transfer Lintas Negara (Pasal 56) |
|---|---|---|---|
| **1. Video Kamera** | RAM peramban lokal (`MediaPipe WASM`) | Diproses *in-memory*, langsung dibuang; nol unggah & nol simpan disk. | **Tidak ada transfer keluar perangkat.** |
| **2. Log Metrik JSON** | `IndexedDB` lokal → Server aplikasi (TLS 1.3) | Hanya angka tren sudut, skor nyeri, & ID pseudonim (tanpa video). | Target server di wilayah Indonesia. |
| **3. Audio Keluhan *(Default OFF)*** | OpenAI API (`gpt-4o-mini-transcribe` + `gpt-4o-mini`) | *Consent* terpisah + peringatan jangan sebut Nama/NIK (regex tak menyaring audio mentah). | Transfer ke AS: wajib DPA *no-training* + *consent* terpisah. **Alternatif default:** skala nyeri lokal. |
| **4. Pengingat WA *(Opsional)*** | WhatsApp Cloud API (Meta) | Terbatas pada 4 pesan pengingat netral/bln (**tanpa diagnosis/skor**). | Transfer Meta: *consent* terpisah. **Alternatif:** Mode Nol-WA (dasbor/email). |

Tata kelola sebelum pilot pasien nyata meliputi: **Pasal 26** (*accessible informed consent* disabilitas + verifikasi pendamping/wali sah), **Pasal 34** (DPIA), **Pasal 46** (SOP notifikasi kebocoran data $\le 3 \times 24$ jam), **Pasal 53** (penunjukan DPO saat skala luas), dan DPA **Klinik = Pengendali Data** vs **GerakPulih = Prosesor Data**.

---

# BAB 7 — RANCANGAN IMPLEMENTASI, DAMPAK, DAN KEBERLANJUTAN

## 7.1 *Tech Stack*, Arsitektur, & Kesiapan *Hacking Day 24 Jam*
- ***Tech Stack*:** PWA **React/TypeScript + Vite**, `@mediapipe/tasks-vision` (WASM/WebGL), Web Audio API, `DeviceOrientationEvent`, `IndexedDB`/`OPFS`; Backend **Node.js/Fastify + PostgreSQL** terenkripsi; serta modul opsional **OpenAI API** ber-fallback luring.
- **Aturan *Hacking Day* ITB:** Sesuai Guidebook, seluruh kode fungsional MVP—termasuk *Safety Check-in*, *Calibration Gate* frontal, 2 gerakan duduk *on-device*, klip audio luring, *Auto-Pause*, dasbor terapis, dan demo *Reject-by-Default*—akan dibangun langsung selama sesi *Hacking Day* 24 jam di ITB dan dikomit pada 4 *checkpoint* tiap 6 jam.

```mermaid
flowchart LR
    subgraph CLIENT["Perangkat Pasien (PWA On-Device)"]
        A["Kamera + DeviceOrientation"] --> B["MediaPipe Pose WASM (RAM Saja)"]
        B --> C["Calibration Gate + IoU Lock + atan2 + Auto-Pause"]
        C --> D["Klip Audio Luring (Rp 0)"]
        C --> E["IndexedDB / OPFS"]
        F["Skala Nyeri Lokal (Default) / Suara (Default OFF)"] --> E
    end
    E -- "TLS 1.3 (JSON Pseudonim)" --> G["Backend API & PostgreSQL"]
    F -. "Opsional + Consent Ps. 56" .-> H["OpenAI STT & LLM (Fallback Lokal)"]
    H -.-> G
    G --> I["Dasbor Terapis"]
    G -. "Opsional: 4 WA Netral (Mode Nol-WA Ada)" .-> J["WhatsApp Cloud API"]
```

## 7.2 *Roadmap*, Regulasi SaMD, & Kelayakan Bisnis (Sinkron *Lean Canvas*)
- **Roadmap 12 Bulan:** **Q1 (Pra-Komersial via Hibah Riset):** Wawancara 5–10 fisioterapis/pasien, uji goniometer 30 relawan & Android RAM 3 GB, tinjauan Sp.KFR + 2 fisioterapis, DPIA & izin etik KEPK/IRB, serta konsultasi pra-klasifikasi **SaMD (`Kepmenkes No. HK.01.07/MENKES/951/2026`, terbit 7 Sept 2026)** ke Ditjen Farmalkes (`e-Regalkes`) dan dokumentasi selaras **IEC 62304** + IFU Bahasa Indonesia. **Q2:** Pilot klinis terkawal & komersialisasi awal pada **2 klinik mitra**. **Q3–Q4:** Ekspansi bertahap ke **4–6 klinik mitra** + pengembangan mode kamera sagital Fase 2.
- **Model Bisnis Anti-Kanibalisasi & TAM/SAM/SOM (`Rp 18.392 / USD` per `2026-12-01`):**  
  Klinik swasta/*homecare* menjual paket ***Post-Discharge Hybrid Maintenance*** (misal `Rp 100.000/pasien/bln` `[ASUMSI]`) kepada pasien fase lanjutan yang biasanya berhenti setelah bulan pertama, dan berlangganan **Minimum Facility Fee `Rp 3.000.000 / klinik / bulan`** (kuota hingga **85 pasien aktif**, kelebihan `Rp 35.000/pasien/bln` `[ASUMSI]`). Pada 60 pasien aktif, klinik memperoleh pendapatan berulang bersih `Rp 3.000.000/bln`.
  - **TAM:** `3.000` fasilitas rehab nasional (`~60%` RS + `~25%` Klinik Utama + `~396` klinik fisioterapi/*homecare* `[ASUMSI]`) $\times \text{Rp } 36\text{ jt/thn} =$ **`Rp 108,0 miliar / tahun`**.
  - **SAM:** `450` fasilitas swasta di koridor Jabodetabek–Bandung–Surabaya–DIY (`15%` TAM `[ASUMSI]`) $=$ **`Rp 16,2 miliar / tahun`**.
  - **SOM Tahun 1 (Bertahap per Kuartal):** Q1 (`0` klinik), Q2 (`2` klinik), Q3 (`4` klinik), Q4 (`6` klinik) $= 36\text{ klinik-bulan} =$ **`Rp 108.000.000`** *(run-rate akhir Tahun 1 = `Rp 216.000.000/thn`)*.
- **Unit Economics & Titik Impas:** Biaya variabel murni per pasien = **`Rp 5.257`** (Skenario A: AI `Rp 673` + WA IDR `Rp 1.584` + Ops `Rp 3.000`) atau **`Rp 5.715`** (Skenario B: WA USD `Rp 2.042`). Margin biaya AI saja = `98,1%`; margin kontribusi variabel per klinik pada 60 pasien = **`Rp 2.684.580/bln` (`89,5%`)** Skenario A / **`Rp 2.657.100/bln` (`88,6%`)** Skenario B; COGS skala penuh ($N \ge 625$) = **`Rp 13.257`** (`62,1%`) / **`Rp 13.715`** (`60,8%`). Beban tetap operasional **`Rp 5.000.000/bln`** **impas pada 2 klinik mitra** (`1,86–1,88` klinik), menutup kerugian `-57,9%` yang terjadi jika memakai model eceran pada 100 pasien.

## 7.3 Profil Latensi (`[TARGET — BELUM DIUJI]`) & Dampak Sosial
- **Laptop / Android Snapdragon 7xx (WebGL):** `28 ms` p50 (`~35,7 FPS`) / `58 ms` p95 (`~17,2 FPS`); tambahan `<15 ms` saat klip audio diputar.
- **Android RAM 2–3 GB (CPU WASM):** `152 ms` p50 (`~6,6 FPS`) / `333 ms` p95 (`~3,0 FPS`) dengan fallback otomatis ke Mode Panduan Audio bila `<3 FPS`.
- **Catatan Suara Opsional (Cloud):** `1.600 ms` p50 / `3.850 ms` p95 (fallback skala nyeri lokal `~10 ms`).
- **Kesesuaian Tema & SDGs `[TARGET]`:** Memprioritaskan keselamatan klinis, privasi tubuh, dan aksesibilitas pasien stroke guna mendukung **SDG 3.4 & 3.8** (kontinuitas pemulihan kualitas hidup) dan **SDG 10.2** (inklusi rehabilitasi rumah tanpa *wearable* mahal).

---

# DAFTAR PUSTAKA

1. Kemenkes RI. (2023). *Survei Kesehatan Indonesia (SKI) 2023*. Jakarta: BKPK Kemenkes RI.
2. BPJS Kesehatan. (2024). *Public Expose Pengelolaan Program dan Keuangan Tahun 2024*. Jakarta: BPJS Kesehatan.
3. Ikatan Fisioterapis Indonesia (IFI). (2024). *Data Keanggotaan Fisioterapis Terdaftar Indonesia (Juli 2024)*. Jakarta: PP IFI.
4. Kemenkes RI. (2024). *SIRS & Rekapitulasi Fasilitas Pelayanan Kesehatan (RS dan Klinik Utama)*. Jakarta: Ditjen Yankes.
5. Kemenkes RI. (2026). *Kepmenkes No. HK.01.07/MENKES/951/2026 tentang Pedoman Izin Edar Alat Kesehatan Berbasis Perangkat Lunak*.
6. Republik Indonesia. (2022). *UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi* & (2023). *UU No. 17 Tahun 2023 tentang Kesehatan*.
7. Shneiderman, B. (2022). *Human-Centered AI*. Oxford: Oxford University Press.

---
\newpage

# LAMPIRAN — WIREFRAME LOW-FIDELITY (DI LUAR BATAS 10 HALAMAN TEKS)

*Enam layar wireframe low-fidelity berikut menggambarkan alur utama pasien/pendamping (Layar 1–5) dan fisioterapis klinik (Layar 6).*

## Layar 1: *Accessible Consent* (Pasal 26 UU PDP) & Penegasan Non-Diagnosis
```text
+-------------------------------------------------------------------+
|  [Logo] GERAKPULIH AI                    [🔊 Putar Audio Narasi]  |
|-------------------------------------------------------------------|
|  PERSETUJUAN & BATAS LAYANAN                                      |
|  [!] PENTING: Aplikasi ini BUKAN alat diagnosis medis dan BUKAN   |
|      pengganti dokter Sp.KFR atau fisioterapis Anda.              |
|                                                                   |
|  [✓] 1. Pemrosesan Video Lokal di Perangkat (WAJIB)               |
|         Video tubuh hanya di RAM perangkat; TIDAK dikirim/simpan. |
|  [ ] 2. Fitur Opsional Catatan Suara & Pengingat WA (TIDAK WAJIB) |
|         Ringkasan teks dikirim aman ke klinik mitra.              |
|  [✓] Didampingi oleh: Rina (Keluarga)                             |
|               [  LANJUT KE CEK KESELAMATAN  ]                     |
+-------------------------------------------------------------------+
```

## Layar 2: *Safety Check-in* 2 Bagian (Layar 0)
```text
+-------------------------------------------------------------------+
|  CEK KESELAMATAN SEBELUM LATIHAN               [🔊 Dengarkan]     |
|-------------------------------------------------------------------|
|  BAGIAN A — KONDISI TUBUH SAAT INI                                |
|  Apakah Anda pusing, nyeri dada, sesak napas, nyeri bahu tajam    |
|  saat diam, atau lengan terasa kaku/kejang mendadak?              |
|     [  YA, ADA KELUHAN  ]          [  TIDAK, SAYA MERASA BAIK ]   |
|-------------------------------------------------------------------|
|  BAGIAN B — KEAMANAN TEMPAT DUDUK                                 |
|  [✓] Kursi stabil bersandaran tangan / REM KURSI RODA TERKUNCI    |
|  [✓] Telapak kaki menapak rata di lantai                          |
|  [✓] Pendamping berada di ruangan (sesuai catatan terapis)        |
|                 [  MULAI KALIBRASI KAMERA  ]                      |
+-------------------------------------------------------------------+
```

## Layar 3: *Calibration Gate* Bidang Frontal & *IoU Lock*
```text
+-------------------------------------------------------------------+
|  KALIBRASI KAMERA DUDUK (Percobaan 1 dari 2)                      |
|-------------------------------------------------------------------|
|  +-------------------------------------------------------------+  |
|  |  [Waterpass Perangkat: TEGAK 0° ✓]   [Kunci 1 Subjek: ✓]    |  |
|  |                  (  Siluet Duduk Frontal  )                 |  |
|  |                    o---[Bahu Sejajar]---o                   |  |
|  |                    |    Bahu & Siku     |                   |  |
|  |  [✓] Cahaya Cukup   [✓] Menghadap Depan   [✓] Jarak ~1,5 m  |  |
|  +-------------------------------------------------------------+  |
|  Jika gagal 2x berturut-turut:                                    |
|  [  Pakai Mode Panduan Audio Aman (Tanpa Kamera)  ]               |
+-------------------------------------------------------------------+
```

## Layar 4: Sesi Latihan Duduk *On-Device* & *Auto-Pause*
```text
+-------------------------------------------------------------------+
|  LATIHAN 1: ABDUKSI BAHU DUDUK (Mode: Active-Assisted)            |
|  [🔒 Video Diproses Lokal di Perangkat]     Batas Terapis: 60°    |
|-------------------------------------------------------------------|
|  +-------------------------------------+  +--------------------+  |
|  |        (o)  <-- Rangka Lokal        |  | REPETISI   : 3 / 8 |  |
|  |       / | \     Busur Target 60°    |  | SUDUT REL. : 54°   |  |
|  |   [✓] Badan Tegak (No Trunk Lean)   |  | STATUS     : AKTIF |  |
|  |   [🔊 "Angkat pelan... tahan..."]   |  +--------------------+  |
|  +-------------------------------------+                          |
|  *Auto-Pause otomatis aktif jika lengan diam >5 dtk / orang masuk.|
|  [       BERHENTI / NYERI (TOMBOL BESAR PENDAMPING)        ]      |
+-------------------------------------------------------------------+
```

## Layar 5: Layar *Reject-by-Default* & Evaluasi Nyeri Lokal
```text
+-------------------------------+  +--------------------------------+
|  [A] LAYAR BLOKIR KESELAMATAN |  | [B] CEK NYERI AKHIR SET (LOKAL)|
|-------------------------------|  |--------------------------------|
|  [!] SESI DIHENTIKAN AMAN     |  |  Rasa bahu setelah set ini?    |
|  Terdeteksi keluhan/gangguan  |  |  [0-2] Nyaman                  |
|  keamanan duduk. Jangan lanjut|  |  [3-5] Pegal Ringan            |
|  [ HUBUNGI IGD / 119 ]        |  |  [6-10] NYERI -> STOP SESI     |
|  [ HUBUNGI KLINIK ]           |  |  [ ] Suara (Opsional-OFF)      |
|                               |  |  [ SIMPAN KE LOG LOKAL ]       |
+-------------------------------+  +--------------------------------+
```

## Layar 6: Dasbor Ringkas Fisioterapis Klinik
```text
+-------------------------------------------------------------------+
|  DASBOR TERAPIS — KLINIK FISIOTERAPI MITRA                        |
|-------------------------------------------------------------------|
|  Pasien ID: #GP-0142 (Pseudonim) | Status: Step-Down Maintenance  |
|  SKRINING: Subluksasi [Ya->Active-Assisted] | MAS [1+] | Pendamping|
|  RESEP   : Abduksi Bahu [Maks 60°] | Fleksi Siku [Maks 80°]       |
|  ---------------------------------------------------------------  |
|  RINGKASAN 14 HARI (NOL VIDEO MENTAH):                            |
|  - Kepatuhan: 10/12 sesi  |  Tren Sudut Relatif: 45° -> 56°       |
|  - Auto-Pause / Nyeri: 1x (skor 6 pada 30 Nov -> sesi berhenti)   |
|  [ Ekspor Ringkasan Kontrol ]          [ Ubah Resep Latihan ]     |
+-------------------------------------------------------------------+
```
