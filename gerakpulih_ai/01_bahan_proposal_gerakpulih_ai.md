# BAHAN PROPOSAL LENGKAP — GERAKPULIH AI (`HW-03`)
## Pendamping Latihan Fisioterapi Duduk di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose *On-Device* dengan Batas Keamanan Terapis

**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema:** *"Human-Centered Engineering in the AI Era"* · **Subtema:** *Health & Wellbeing*  
**Sumber Tunggal Kebenaran:** [00_master_spec_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/00_master_spec_gerakpulih_ai.md) · **Pendamping Bisnis/BMC:** [02_bmc_dan_unit_economics.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/02_bmc_dan_unit_economics.md)  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) · **Tanggal Sinkronisasi:** `2026-12-02`

> **Panduan Tata Letak (Target Maks. 10 Halaman PDF):** Dokumen ini sudah dibagi mengikuti alokasi **Halaman 1 s.d. Halaman 10** agar tim dapat langsung memindahkannya ke Google Docs/LaTeX/Figma dengan porsi khusus ~2 halaman untuk pagar keselamatan klinis, *Data Flow Trace* UU PDP No. 27/2022, regulasi SaMD, dan batas sistem.

---

## HALAMAN 1 — RINGKASAN EKSEKUTIF & PENYELARASAN TEMA HCAI

### 1.1 Ringkasan Eksekutif
Pemulihan fungsi motorik pasca-stroke dan cedera sendi ekstremitas atas membutuhkan pengulangan latihan terarah selama berbulan-bulan. Di Indonesia, prevalensi stroke nasional mencapai **8,3 per 1.000 penduduk** usia $\ge 15$ tahun `[TERVERIFIKASI: Kemenkes RI SKI, 2023]` dengan beban pembiayaan katastropik JKN mencapai **Rp 5,81 triliun** untuk **3,89 juta kasus** pada 2024 `[TERVERIFIKASI: Public Expose BPJS Kesehatan, 2024]`. Sementara itu, Indonesia baru memiliki sekitar **16.527 fisioterapis terdaftar** `[TERVERIFIKASI: IFI, Juli 2024]`, sehingga banyak pasien kesulitan menjaga kesinambungan latihan setelah fase terapi awal berakhir akibat keterbatasan kuota poli, biaya transportasi, dan ketergantungan pada pendamping keluarga `[HIPOTESIS LAPANGAN]`.

**GerakPulih AI** hadir sebagai **pendamping latihan fisioterapi duduk di rumah berbasis pelacakan pose *on-device*** yang mengunci batas keamanan langsung dari fisioterapis klinik (*Therapist-in-the-Loop*). Alih-alih menjadi *"terapis AI otonom"* yang berisiko mencelakai pasien, GerakPulih AI beroperasi sebagai ***Supertool* HCAI** (otomatisasi mesin tinggi + kendali manusia tinggi dalam kerangka Ben Shneiderman):
- **Terapis memegang kendali klinis penuh:** Fisioterapis melakukan skrining subluksasi bahu, spastisitas (*Modified Ashworth Scale*/MAS), dan keseimbangan duduk, lalu menetapkan resep maksimal **2 gerakan duduk bidang frontal berisiko rendah** dengan batas sudut fleksibel (`45°–85°`) serta mode *active-assisted* atau aktif murni.
- **Privasi tubuh terjaga secara arsitektural:** Pelacakan 33 titik sendi (`MediaPipe Pose Landmarker WASM`) berjalan **lokal di memori peramban pengguna (*on-device*)**—frame video tubuh pasien tidak pernah dikirim ke server dan tidak disimpan ke disk.
- **Keselamatan *Reject-by-Default* & panduan luring:** Sistem memverifikasi gejala henti dan keamanan tempat duduk (termasuk rem kursi roda) sebelum sesi dimulai, memvalidasi keselarasan kamera frontal dengan acuan gravitasi perangkat (`DeviceOrientationEvent`) serta *IoU single-person lock*, memandu tempo *self-paced* lewat **klip audio lokal statis luring**, dan menjeda otomatis (*Auto-Pause*) bila terdeteksi nyeri, orang lain melintas, atau lengan berhenti bergerak.

### 1.2 Pernyataan Batas Fungsi Sistem (*Non-Diagnosis*)
GerakPulih AI **bukan alat diagnosis medis**, **bukan pengganti dokter Sp.KFR maupun fisioterapis ber-STR**, dan **bukan pengganti goniometer klinis**. Angka sudut yang dihitung kamera 2D rumah dilaporkan semata sebagai **tren relatif latihan** untuk membantu kesinambungan sesi di rumah di antara jadwal kontrol resmi.

---

## HALAMAN 2 — LATAR BELAKANG MASALAH, ANALISIS 5-WHYS & PERBANDINGAN KOMPETITOR

### 2.1 Masalah Empiris di Indonesia
1. **Beban Stroke Tinggi & Bersifat Kronis:** Prevalensi stroke **8,3 per 1.000 penduduk** usia $\ge 15$ tahun (tertinggi di DIY `11,4/1.000`, terendah di Papua Pegunungan `0,9/1.000`) `[TERVERIFIKASI: Kemenkes RI SKI, 2023]` dengan **3,89 juta kasus** pembiayaan BPJS Kesehatan senilai **Rp 5,81 triliun** pada 2024 `[TERVERIFIKASI: BPJS Kesehatan, 2024]`.
2. **Ketimpangan Rasio Tenaga & Fasilitas Rehabilitasi:** Sekitar **16.527 fisioterapis terdaftar** `[TERVERIFIKASI: IFI, Juli 2024]` melayani populasi nasional di ekosistem sekitar **3.217–3.327 rumah sakit** `[TERVERIFIKASI: Kemenkes RI / SIRS, 2024]` dan **2.697 Klinik Utama** `[TERVERIFIKASI: Rekapitulasi Faskes Kemenkes RI]`.
3. **Kesenjangan Latihan Mandiri di Rumah:** Ketika pasien berlatih sendiri berbekal lembar fotokopi gambar atau video YouTube umum, pasien rentan berhenti latihan karena bingung/takut cedera, atau justru memaksakan rentang gerak dengan postur kompensatori yang berisiko memicu nyeri bahu hemiplegia (*hemiplegic shoulder pain*) `[ASUMSI KLINIS & HIPOTESIS LAPANGAN]`.

### 2.2 Analisis Akar Masalah (*5-Whys*)
1. **Why 1:** Mengapa banyak pasien pasca-stroke mengalami kemunduran gerak atau nyeri bahu sekunder saat pemulihan di rumah? → Karena latihan mandiri berhenti dini atau dilakukan dengan tempo terlalu cepat, sudut melampaui batas aman, dan postur kompensatori.
2. **Why 2:** Mengapa pasien kesulitan menjaga postur dan tempo latihan di rumah? → Karena tidak ada umpan balik batas sudut dan jeda keamanan yang disesuaikan kondisi hemiparesis masing-masing pasien saat berlatih sendiri.
3. **Why 3:** Mengapa pasien tidak menambah frekuensi kunjungan tatap muka ke poli rehabilitasi medik atau layanan *homecare*? → Karena antrean poli RS, jarak tempuh, biaya transportasi/sesi privat, serta keterbatasan waktu pendamping keluarga yang bekerja `[HIPOTESIS LAPANGAN]`.
4. **Why 4:** Mengapa fisioterapis tidak memantau latihan harian lewat kiriman video pasien di aplikasi pesan instan? → Karena unggah video latihan harian boros kuota, berisiko privasi tinggi (pasien berpakaian rumah), dan menyita waktu tonton manual terapis yang tidak skalabel `[ASUMSI]`.
5. **Why 5 (Akar Sistemik):** Belum tersedia alat bantu pemantauan pose *on-device* berbahasa Indonesia yang mengunci batas aman dari fisioterapis klinik, menjaga video tetap di perangkat pasien, dan hanya mengirim ringkasan tren numerik ringkas ke dasbor terapis.

### 2.3 Persona Pengguna `[PERSONA HIPOTESIS — BELUM DIWAWANCARAI]`
- **Pengguna Akhir (Pasien & Pendamping):** *Bapak Rahmat (58 tahun)*, penyintas stroke ringan 3 bulan lalu di Bekasi dengan kelemahan sisi kiri (*hemiparesis*), didampingi putrinya *Rina (27 tahun)*. Setelah bulan pertama terapi, ia hanya sanggup datang kontrol 1–2 kali sebulan karena ongkos taksi dan jam kerja Rina.
- **Pengguna Klinis & Pembayar B2B2C:** *Mas Bima, S.Ft (30 tahun)*, fisioterapis di klinik fisioterapi swasta/layanan *homecare* Bandung. Banyak pasiennya berhenti total setelah paket sesi bulan pertama berakhir; ia membutuhkan layanan pemantauan lanjutan (*step-down*) yang ringkas tanpa menonton rekaman video panjang.

*(Catatan kejujuran sesuai `AGENT.md` Seksi 10: Kedua persona di atas adalah persona hipotesis sebagai dasar perancangan awal; wawancara nyata dengan minimal 2 fisioterapis klinik swasta/homecare dan 5 pasien/keluarga dijadwalkan pada tahap validasi lapangan).*

### 2.4 Perbandingan Jujur dengan Alternatif Eksisting & Non-AI
| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Keterbatasan di Lapangan | Nilai Tambah Spesifik GerakPulih AI |
|---|---|---|---|
| **Lembar Fotokopi Latihan dari Poli Rehab** | Gratis, tanpa listrik, mudah dibawa | Tidak memberi panduan tempo *self-paced*, tidak mendeteksi kemiringan badan (*trunk lean*), tidak merekam kepatuhan untuk kontrol berikutnya | Panduan suara luring sesuai tempo aktual pasien + catatan tren latihan ringkas bagi terapis |
| **Video YouTube Latihan Stroke Umum** | Visual mudah diakses, gratis | Tempo seragam terlalu cepat (berisiko memicu spastisitas), tidak disesuaikan batas sudut/subluksasi individu, tanpa *safety check-in* | Batas sudut dikunci terapis per individu (`45°–85°`), skrining nyeri/kursi wajib pra-sesi, mode *active-assisted* |
| **Telerehabilitasi *Video Call* Langsung** | Evaluasi klinis autentik & interaktif 2 arah | Biaya per sesi tinggi, butuh sinyal video stabil, jadwal terikat jam praktik terapis | Mengisi hari-hari latihan mandiri di antara sesi tatap muka/kontrol bulanan tanpa biaya *streaming* video |
| **Aplikasi Fisioterapi Impor (misal Kaia / Sword)** | Memiliki studi klinis di negara asalnya | Berbahasa Inggris, model pembiayaan asuransi AS/Eropa yang mahal, sebagian butuh sensor *wearable* khusus | Menggunakan kamera ponsel/laptop standar tanpa sensor tambahan, bahasa Indonesia santun, video tetap *on-device* |

---

## HALAMAN 3–4 — KONSEP SOLUSI HCAI & PROTOKOL KESELAMATAN KLINIS

### 3.1 Kerangka HCAI (*Therapist-in-the-Loop*)
GerakPulih AI menerapkan **4 pagar rekayasa berpusat pada manusia**:
1. **Sumber Kebenaran Terverifikasi Terapis:** Sistem tidak pernah menentukan diagnosis, memilih jenis latihan, atau menaikkan target sudut secara otomatis. Seluruh parameter latihan ditetapkan fisioterapis klinik.
2. **Pembatasan Ketat ke 2 Gerakan Duduk Bidang Frontal (Rilis Awal):** Latihan berdiri ditiadakan sepenuhnya pada rilis awal untuk mencegah risiko jatuh. Dua gerakan yang dikunci pada bidang frontal agar selaras dengan kamera depan tanpa distorsi *2D foreshortening* adalah:
   - **Gerakan 1 — *Seated Shoulder Abduction* Sub-Maksimal:** Mengangkat lengan ke samping sejajar bidang kamera frontal, mendukung mode ***active-assisted*** (lengan sehat menopang lengan lemah) maupun aktif murni, dengan batas sudut atas fleksibel disetel terapis (`45°–85°`, misal `45°–60°` bila terdapat subluksasi bahu).
   - **Gerakan 2 — *Seated Elbow Flexion–Extension*:** Menekuk dan meluruskan siku dalam posisi duduk stabil dengan beban minimal pada sendi bahu.
   - *(Roadmap Fase 2)*: Gerakan bidang sagital (*Seated Shoulder Flexion* dan *Seated Knee Extension*) dipisahkan ke mode kamera samping khusus pasca-validasi goniometer bidang frontal.
3. **Kesesuaian Ergonomi Pasien Hemiparesis (Jarak 1,5–2 m):** Pasien pasca-stroke tidak aman jika harus membungkuk maju untuk menekan layar ponsel saat pusing/nyeri. Oleh karena itu, sistem menanamkan ***Auto-Pause* otomatis** saat lengan turun/diam $>5$ detik atau saat badan miring ekstrem berulang, dilengkapi tombol layar penuh kontras tinggi untuk pendamping dan perintah suara henti lokal opsional (*"berhenti"* / *"sakit"*) pada peramban yang mendukung Web Speech API.
4. ***Graceful Degradation* Anti-Frustrasi (Batas 2× Gagal Kalibrasi):** Jika *Calibration Gate* gagal 2 kali berturut-turut (misal pencahayaan redup atau posisi ponsel miring tanpa tripod), sistem tidak memaksa pasien lansia mengulang terus-menerus, melainkan menawarkan **Mode Panduan Audio Tempo Aman (Tanpa Pelacakan Sudut)** atau opsi jadwalkan ulang bersama pendamping.

### 3.2 Diagram Alur Interaksi 5 Tahap
```mermaid
flowchart TD
    T1["1. Skrining Klinis & Resep Terapis<br/>(Subluksasi, Skala Ashworth/MAS, Sitting Balance, Sudut 45°-85°)"] --> T2
    T2{"2. Accessible Consent (Ps. 26 UU PDP)<br/>& Safety Check-in 2 Bagian<br/>(Gejala Medis + Rem Kursi/Pendamping)"}
    T2 -- "Nyeri dada/sesak/pusing/spasme<br/>atau kursi tidak aman" --> STOP1["REJECT-BY-DEFAULT<br/>Blokir Sesi -> Istirahat / Klinik / IGD 119"]
    T2 -- "Lolos Cek Keselamatan" --> T3
    T3{"3. Calibration Gate Frontal<br/>(Gravitasi DeviceOrientation, Rasio Bahu,<br/>Visibility >= 0.65, IoU Lock numPoses=2)"}
    T3 -- "Gagal <= 1x" --> RETRY["Panduan Audio Posisi Duduk<br/>& Pencahayaan"] --> T3
    T3 -- "Gagal 2x Berturut-turut" --> FALLBACK["Graceful Degradation:<br/>Mode Panduan Audio Tempo Aman<br/>(Tanpa Pelacakan Sudut)"]
    T3 -- "Hijau / Terkunci" --> T4["4. Latihan Duduk On-Device<br/>(atan2 vs Gravitasi + Klip Audio Luring<br/>+ Auto-Pause Diam >5 dtk / Orang Masuk)"]
    T4 -- "Lengan diam >5 dtk / Nyeri /<br/>Orang ke-2 masuk bingkai" --> PAUSE["AUTO-PAUSE AMAN<br/>Tanya Kondisi Tanpa Membungkuk"]
    T4 -- "Set Selesai" --> T5["5. Check-in Nyeri Lokal (Skala 0-10)<br/>+ Opsi Catatan Suara (Default OFF)<br/>-> Sinkron Tren JSON ke Dasbor Terapis"]
```

---

## HALAMAN 5–6 — ARSITEKTUR AI, REKAYASA CV *ON-DEVICE*, UU PDP & REGULASI SaMD

### 4.1 Pemisahan Komponen Probabilistik vs Deterministik (Anti-*Thin Wrapper*)
| Lapisan | Komponen & Teknologi | Peran Spesifik | Status Biaya & Verifikasi |
|---|---|---|---|
| **Persepsi Probabilistik (*On-Device*)** | `MediaPipe Pose Landmarker` (WASM/WebGL) | Ekstraksi 33 *landmarks* 2D tubuh di memori RAM browser (`numPoses = 2`) | Apache 2.0, **`Rp 0`** |
| **Logika Keselamatan & Geometri (Deterministik)** | `DeviceOrientationEvent` + *Calibration Gate* + *IoU Tracker* + Kalkulator `atan2` + FSM Histeresis + *Auto-Pause* | Verifikasi tegak kamera, penguncian 1 subjek persisten, penghitungan tren sudut relatif terhadap sumbu gravitasi, deteksi *trunk lean* | Lokal browser, **`Rp 0`** |
| **Keluaran Suara & Penyimpanan Luring (Deterministik)** | Paket klip audio statis pre-recorded (`.mp3`/`.ogg`) + `IndexedDB` / `OPFS` PWA | Panduan tempo *self-paced* anti-spasme & penyimpanan log luring (**tanpa `Edge-TTS`**) | Lokal PWA, **`Rp 0`** |
| **Catatan Suara Opsional *(Default OFF, Cloud)*** | `gpt-4o-mini-transcribe` + `gpt-4o-mini` | Transkripsi & perapian keluhan pasca-sesi menjadi catatan terstruktur bagi terapis (tidak pernah mengubah resep sudut) | STT `$0,003/mnt` `[TERVERIFIKASI 2026-12-02]`; LLM `$0,15/$0,60` per 1M token `[TERVERIFIKASI 2026-12-01]` |

**Keputusan Rekayasa Geometri CV Kunci:**
1. **Keselarasan Bidang Frontal:** Karena rilis awal dikunci ke *Seated Shoulder Abduction* dan *Seated Elbow Flexion–Extension* pada bidang frontal, pemeriksaan *rasio lebar bahu* di *Calibration Gate* konsisten secara fisik dengan proyeksi *landmarks* 2D tanpa distorsi *foreshortening* bidang sagital.
2. **Penggantian Acuan Vertikal `Telinga–Bahu` ke Gravitasi Perangkat:** Pasien pasca-stroke kerap mengalami *lateral head tilt* (kepala miring), sehingga garis `telinga–bahu` menghasilkan bias sistematis $10^\circ$–$25^\circ$. GerakPulih menggunakan sumbu vertikal gravitasi perangkat (`DeviceOrientationEvent` / akselerometer ponsel, atau sumbu $Y$ citra terkalibrasi *waterpass* di laptop).
3. **Pelacakan *IoU* Persisten (`numPoses = 2`):** Mencegah fokus rangka melompat ke anggota keluarga atau orang lewat; jika orang kedua masuk area aktif, sesi otomatis menjeda (*Auto-Pause*).

### 4.2 *Data Flow Trace* Lengkap (4 Jalur) & Kepatuhan UU PDP No. 27/2022
```mermaid
flowchart LR
    subgraph DEV["Perangkat Pasien (Browser / PWA Lokal)"]
        CAM["Kamera HP/Laptop"] --> MP["MediaPipe Pose WASM<br/>(RAM Saja - Tidak Disimpan)"]
        MP --> DET["Calibration Gate + atan2<br/>+ FSM + Auto-Pause"]
        DET --> IDB["IndexedDB / OPFS<br/>(Log Tren JSON & Skor Nyeri)"]
        AUDIO_LOC["Klip Audio Statis Lokal<br/>(Luring, Rp 0)"] -.-> DET
        MIC["Suara Keluhan Pasca-Sesi<br/>(OPSIONAL - Default OFF)"]
    end

    IDB -- "TLS 1.3 (Hanya JSON Metrik<br/>& ID Pseudonim; NOL Video)" --> SRV["Server Aplikasi & Dasbor Terapis<br/>(Target Hosting Indonesia)"]
    MIC -- "TLS + Consent Terpisah Ps. 56<br/>(Jika Diaktifkan Eksplisit)" --> OAI["OpenAI API (AS)<br/>gpt-4o-mini-transcribe + gpt-4o-mini<br/>(DPA No-Training)"]
    OAI --> SRV
    SRV -- "Opsional: 4 Pesan Netral/Bln<br/>(Tanpa Diagnosis; Ada Mode Nol-WA)" --> WA["WhatsApp Cloud API (Meta)<br/>Transfer Lintas Negara Ps. 56"]
```

- **Kewajiban UU PDP No. 27/2022 yang Dirancang Selaras (Sebelum Pilot Nyata):**
  - **Pasal 4 ayat (2) huruf a:** Data latihan dan keluhan nyeri adalah **Data Pribadi Spesifik**.
  - **Pasal 26 (Penyandang Disabilitas):** *Accessible informed consent* berupa teks kontras tinggi, narasi audio bahasa Indonesia lambat, verifikasi pemahaman 2 langkah, serta verifikasi pendamping/wali sah bagi pasien dengan afasia atau gangguan kognitif pasca-stroke.
  - **Pasal 34 (DPIA), Pasal 46 (Notifikasi 3×24 Jam), & Pasal 53 (DPO):** Penyusunan DPIA wajib sebelum pilot pasien; SOP pelaporan kebocoran data $\le 3 \times 24$ jam; penunjukan DPO saat skala pemrosesan spesifik teratur; pemisahan kontrak **Klinik = Pengendali Data** dan **GerakPulih = Prosesor Data** (DPA tertulis).
  - **Pasal 56 (Transfer Lintas Negara Berjenjang):** Video tidak pernah keluar perangkat. Transfer luar negeri hanya terjadi pada 2 jalur opsional yang memiliki alternatif lokal: (a) audio keluhan opsional ke OpenAI (alternatif default: tombol skala nyeri lokal) dan (b) pengingat netral WhatsApp Meta tanpa diagnosis (alternatif: Mode Nol-WA via dasbor/email klinik).

### 4.3 Kepatuhan Regulasi SaMD (`Kepmenkes No. HK.01.07/MENKES/951/2026`) & `UU No. 17/2023`
Berdasarkan **Kepmenkes No. HK.01.07/MENKES/951/2026** tentang *Pedoman Izin Edar Alat Kesehatan Berbasis Perangkat Lunak* (terbit 7 September 2026) `[TERVERIFIKASI: Kemenkes RI, 2026]`, perangkat lunak dengan tujuan medis (termasuk AI/ML untuk pemantauan atau pendukung terapi) masuk cakupan **SaMD / AI-ML-MD**. GerakPulih AI secara jujur tidak bersembunyi di balik *disclaimer* semata: sebelum komersialisasi pada pasien pasca-stroke nyata, sistem wajib melalui **konsultasi pra-klasifikasi Ditjen Farmalkes Kemenkes (`e-Regalkes`)**, dokumentasi siklus hidup selaras **IEC 62304**, *Instructions for Use* (IFU) Bahasa Indonesia, serta **validasi klinis lokal** dengan izin etik **KEPK/IRB**. *(Status saat ini: `[DIRANCANG SELARAS — BELUM TERDAFTAR / BELUM DIAUDIT]`).*

### 4.4 Profil Latensi Jalur Kritis `[TARGET — BELUM DIUJI]`
| Jalur Proses & Perangkat | Rincian Komponen | p50 | p95 | Keterangan Operasional |
|---|---|---|---|---|
| **Pose *On-Device* (Laptop / Android Snapdragon 7xx, WebGL)** | MediaPipe Pose (`25/50 ms`) + *IoU/Gate* (`2/5 ms`) + `atan2`/FSM (`1/3 ms`) | **28 ms** (`~35,7 FPS`) | **58 ms** (`~17,2 FPS`) | Tambahan `<15 ms` hanya pada frame pemicu klip audio lokal (`43 ms` p50 / `73 ms` p95). |
| **Pose *On-Device* (Android RAM 2–3 GB, CPU WASM XNNPACK)** | MediaPipe CPU (`145/320 ms`) + *IoU/Gate* (`5/10 ms`) + `atan2`/FSM (`2/3 ms`) | **152 ms** (`~6,6 FPS`) | **333 ms** (`~3,0 FPS`) | Memakai *time-window smoothing*; beralih otomatis ke Mode Panduan Audio bila FPS `<3 FPS` berkepanjangan. |
| **Ringkasan Suara Keluhan Opsional *(Cloud — Default OFF)*** | Unggah/jaringan (`400/1.100 ms`) + STT (`600/1.400 ms`) + LLM (`550/1.200 ms`) + simpan (`50/150 ms`) | **1.600 ms** | **3.850 ms** | Fallback default tombol skala nyeri lokal = `~10 ms` (luring). |

---

## HALAMAN 7 — BATAS TEKNIS, MODE KEGAGALAN BERBAHAYA & RENCANA EVALUASI

### 5.1 Pengakuan Jujur atas Batas Teknis Sistem
1. **Elevasi Skapula Halus ($1$–$3\text{ cm}$):** Kamera 2D tunggal di atas pakaian rumah **tidak dapat mendeteksi secara andal elevasi skapula halus $1$–$3\text{ cm}$** pemicu nyeri bahu hemiplegia. Mitigasi: skrining subluksasi wajib oleh terapis, mode *active-assisted*, batas sudut fleksibel (`45°–85°`), serta *check-in* nyeri wajib tiap akhir set.
2. **Pakaian Longgar & Pencahayaan Kamar Indonesia:** Daster, sarung, dan lampu redup dapat menurunkan keyakinan titik sendi (`visibility`). Mitigasi: *Calibration Gate* menolak memulai bila tidak memenuhi ambang, dengan batas maksimal 2× gagal → fallback Mode Panduan Audio Tempo Aman.
3. **Keterbatasan Android Kelas Pemula (RAM 2–3 GB) & Peramban:** Pada perangkat tanpa akselerasi WebGL, performa dapat turun ke `3–7 FPS` (`152–333 ms/frame`), sementara perintah suara *Web Speech API* tidak seragam di seluruh peramban (misal iOS Safari). Oleh karena itu, ***Auto-Pause* deterministik** (diam $>5$ detik) menjadi pengaman utama bebas-membungkuk yang bekerja di semua peramban.

### 5.2 Ringkasan Mode Kegagalan & Mitigasi *Reject-by-Default*
| Mode Kegagalan | Dampak Potensial | Mitigasi Sistem |
|---|---|---|
| Subluksasi bahu nyeri di $60^\circ$–$80^\circ$ | Jepitan tendon *rotator cuff* | Skrining subluksasi terapis + kunci *active-assisted* + batas sudut fleksibel (`45°–60°`) |
| Spastisitas / klonus terpicu ketukan cepat | Spasme otot menyakitkan | Eksklusi MAS $\ge 3$ + audio *self-paced* tanpa metronom cepat + *Auto-Pause* |
| Pasien melorot / kursi roda bergerak | Risiko jatuh dari kursi | Hapus latihan berdiri + wajib cek rem kursi roda, sandaran tangan & pendamping di Layar 0 |
| Fokus melompat ke orang lewat / juri | Sudut & hitungan keliru | `numPoses = 2` + *IoU/centroid lock* + *Auto-Pause* saat orang ke-2 masuk bingkai |
| Pasien pusing 2 m dari HP tak bisa menekan layar | Risiko jatuh saat membungkuk | *Auto-Pause* otomatis saat lengan turun/diam $>5$ dtk + tombol penuh pendamping + suara opsional |

### 5.3 Protokol Evaluasi 2 Tahap `[TARGET — BELUM DIUJI]`
1. **Tahap 1 — Validasi Teknis Pra-Klinis (Tanpa Pasien Stroke):** Uji terhadap **goniometer fisik** pada **30 relawan sehat** melintasi variasi pencahayaan (terang vs redup), pakaian (pas vs longgar/daster), simulasi kompensasi (*trunk lean*, elevasi bahu, siku tertekuk), dan perangkat (**laptop + HP Android RAM 3 GB nyata**). Metrik yang dilaporkan terbuka: *Mean Absolute Error (MAE)* sudut, batas kesesuaian *Bland-Altman*, *precision/recall*, serta *confusion matrix* penolakan *Calibration Gate* (termasuk seluruh kasus gagal).
2. **Tahap 2 — Uji Kelayakan Klinis Terkawal:** Hanya dijalankan pada pasien pasca-stroke setelah Tahap 1 memenuhi ambang galat, ditinjau **1 dokter Sp.KFR + minimal 2 fisioterapis ber-STR**, dokumen DPIA UU PDP selesai, dan memperoleh **persetujuan etik KEPK/IRB** bersama rumah sakit/universitas mitra.

---

## HALAMAN 8 — MODEL BISNIS B2B2C, TAM/SAM/SOM & UNIT ECONOMICS

*(Rincian lengkap 9 blok BMC, rumus perhitungan, dan tabel sensitivitas tersedia pada [02_bmc_dan_unit_economics.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/02_bmc_dan_unit_economics.md).)*

### 6.1 Strategi Anti-Kanibalisasi & Skema Harga Institusi
- **Masalah Ekonomi Klinik Fisioterapi/Homecare:** Klinik swasta dan terapis *homecare* dibayar per kunjungan tatap muka, sehingga mereka akan menolak aplikasi yang mengkanibalisasi jadwal kunjungan fase akut. Sebaliknya, pada poli JKN BPJS, tarif INA-CBGs rawat jalan sempit dan tidak memberi tambahan klaim pemantauan rumah.
- **Solusi Posisi Pasar (*Post-Discharge / Step-Down Hybrid Maintenance*):** GerakPulih AI dijual ke **klinik fisioterapi swasta, unit rehabilitasi RS swasta, dan layanan *homecare*** khusus untuk **pasien fase lanjutan yang biasanya berhenti total (*churn*) setelah bulan pertama**. Klinik membundel paket *hybrid tele-monitoring* ke pasien/keluarga (misal `Rp 100.000/bulan` `[ASUMSI]`), membayar lisensi GerakPulih **`Rp 3.000.000/klinik/bulan`** (kuota hingga **85 pasien aktif**; setara **`Rp 35.294/pasien/bln`** di utilisasi penuh; kelebihan `Rp 35.000/pasien/bln`), dan pada 60 pasien aktif klinik memperoleh **pendapatan berulang baru bersih `Rp 3.000.000/bulan`** (impas klinik cukup 30 pasien).

### 6.2 Ringkasan TAM / SAM / SOM & Unit Economics (Kurs BI `Rp 18.392 / USD`)
- **TAM / SAM / SOM Berbasis Fasilitas Nyata (`[ASUMSI]` berjangkar pada `3.217` RS SIRS 2024 & `2.697` Klinik Utama Kemenkes):**
  - **TAM:** `3.000` fasilitas layanan rehabilitasi/fisioterapi nasional (`~60%` RS + `~25%` Klinik Utama + `~396` klinik fisioterapi/*homecare* mandiri `[ASUMSI]`) $\times \text{Rp } 3.000.000 \times 12\text{ bln} =$ **`Rp 108,0 miliar / tahun`**.
  - **SAM:** `450` klinik swasta, RS swasta kelas B/C, & layanan *homecare* di koridor Jabodetabek–Bandung Raya–Surabaya–DIY (`15%` TAM `[ASUMSI]`) $\times \text{Rp } 3.000.000 \times 12\text{ bln} =$ **`Rp 16,2 miliar / tahun`**.
  - **SOM Tahun 1 (Adopsi Bertahap per Kuartal — Q1 validasi/pilot gratis `0` klinik, Q2 `2` klinik, Q3 `4` klinik, Q4 `6` klinik = `36` klinik-bulan):** **`Rp 108.000.000`** *(Run-rate tahunan akhir Tahun 1 pada 6 klinik = `Rp 216.000.000/tahun`)*.
- **Pemisahan Margin Jujur & Titik Impas Biaya Tetap:**
  - *Biaya Variabel Murni per Pasien/Bulan (`AI Rp 673 + WA + Dukungan Ops Rp 3.000`):* **`Rp 5.257`** (Skenario A: WA IDR `Rp 1.584`) atau **`Rp 5.715`** (Skenario B: WA USD `Rp 2.042`), atau **`Rp 3.673`** (Mode Nol-WA). *Margin Biaya AI Saja:* **`98,1%`**.
  - *Margin Kontribusi Variabel per Klinik (utilisasi 60 pasien aktif/klinik):* **`Rp 2.684.580/bln` (`89,5%`)** Skenario A, atau **`Rp 2.657.100/bln` (`88,6%`)** Skenario B.
  - *Titik Impas Biaya Tetap Operasional (`Rp 5.000.000/bulan` untuk hosting terenkripsi + retainer validator/DPO):* Tercapai pada **2 klinik mitra** (`1,86–1,88` klinik), menutup kelemahan model eceran per-pasien yang merugi `-57,9%` di skala 100 pasien.
  - *COGS Penuh pada Skala ($N \ge 625$ pasien, termasuk alokasi hosting `Rp 2.000` & tata kelola `Rp 6.000`):* **`Rp 13.257`** (Margin Kotor **`62,1%`**, Skenario A) atau **`Rp 13.715`** (Margin Kotor **`60,8%`**, Skenario B).
  - *Pendanaan Validasi Pra-Komersial (Q1):* Studi goniometer 30 relawan dan izin etik KEPK/IRB didanai melalui **hibah riset/inkubasi kolaboratif kampus & RS pendidikan**, bukan dibebankan pada arus kas pelanggan awal.

---

## HALAMAN 9 — KELAYAKAN DEMO 24 JAM ITB, 6 LAYAR WIREFRAME & DAMPAK SDG

### 7.1 Matriks Kejujuran Cakupan MVP 24 Jam ITB
| Komponen | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| *Accessible Consent* (audio + teks besar) & *Safety Check-in* 2 bagian (gejala + rem kursi) | **LIVE (Luring)** | Berjalan lokal di peramban & `IndexedDB` |
| *Calibration Gate* frontal (`DeviceOrientation`/sumbu $Y$ + rasio bahu + *IoU lock* `numPoses=2`) | **LIVE (Luring)** | Berjalan real-time di kamera laptop panggung meski Wi-Fi aula mati |
| Pelacakan 2 gerakan duduk aman (*Shoulder Abduction* & *Elbow Flexion*) + klip audio lokal + *Auto-Pause* | **LIVE (Luring)** | Paket klip audio lokal ter-cache di PWA; nol ketergantungan *Edge-TTS* |
| Momen *Reject-by-Default* (gagal kalibrasi 2× → fallback audio; orang melintas → *Auto-Pause*; gejala nyeri → blokir sesi) | **LIVE (Luring)** | Inti pembuktian HCAI pada demo panggung |
| Ringkasan suara keluhan pasca-sesi (`gpt-4o-mini-transcribe` + `gpt-4o-mini`) | **LIVE (dengan Fallback)** | Memakai API live dengan indikator transparan fallback tombol skala nyeri lokal |
| Pengiriman WhatsApp Utility Meta | **SIMULASI** | Pratinjau *payload* pesan netral non-diagnosis ditampilkan di panel log |
| Integrasi SIMRS/SATUSEHAT, studi goniometer 30 relawan, KEPK/IRB & pra-klasifikasi SaMD | **ROADMAP** | Membutuhkan mitra RS pendidikan, komite etik, dan pengujian lapangan |

### 7.2 Rancangan 6 *Wireframes* Utama (Siap Dibuat di Figma/Excalidraw)
1. **Layar 1 — *Accessible Consent* & Non-Diagnosis (Pasal 26 UU PDP):** Teks ukuran besar kontras tinggi, tombol putar audio narasi lambat, 2 kotak persetujuan terpisah (Pemrosesan Lokal vs Fitur Cloud Opsional), pernyataan tegas *"Bukan Alat Diagnosis / Bukan Pengganti Terapis"*.
2. **Layar 2 — *Safety Check-in* 2 Bagian (Layar 0):** Pertanyaan tombol besar gejala bahaya (*BE-FAST*/nyeri dada/pusing/spasme) + daftar tilik keamanan kursi (rem kursi roda terkunci, sandaran tangan, pendamping).
3. **Layar 3 — *Calibration Gate* Bidang Frontal:** Pratinjau kamera lokal dengan indikator *waterpass* kemiringan perangkat, siluet duduk sejajar, status kunci 1 subjek (*IoU Lock*), dan penghitung percobaan (maksimal 2× → tombol Mode Panduan Audio Aman).
4. **Layar 4 — Sesi Latihan *Live* & *Auto-Pause*:** Panduan visual sudut target terapis (misal `60°`), indikator tren relatif & repetisi, badge *"Video Diproses Lokal di Perangkat"*, status *Auto-Pause* saat diam $>5$ detik, serta tombol henti besar untuk pendamping.
5. **Layar 5 — Layar *Reject-by-Default* & Evaluasi Nyeri Lokal:** (a) Layar blokir merah/kuning saat terdeteksi nyeri/pusing/gejala bahaya dengan tombol panggil klinik / IGD 119; (b) Skala nyeri visual 0–10 lokal pasca-set (dengan sakelar opsional catatan suara).
6. **Layar 6 — Dasbor Ringkas Fisioterapis Klinik:** Form skrining kontraindikasi (subluksasi, MAS, *sitting balance*), pengaturan batas sudut fleksibel (`45°–85°`), grafik tren sudut relatif 30 hari, bendera peringatan nyeri/spasme, dan catatan terstruktur (tanpa video mentah pasien).

### 7.3 Potensi Dampak Sosial (SDGs) `[TARGET]`
- **SDG 3.4 & 3.8:** Mendukung kontinuitas pemulihan motorik dan kualitas hidup penyintas stroke/penyakit tidak menular serta mengurangi beban perjalanan berulang ke RS rujukan.
- **SDG 10.2:** Memperluas akses asistensi rehabilitasi fisik duduk yang terjangkau dan ramah disabilitas pasca-stroke tanpa memerlukan perangkat *wearable* mahal.

---

## HALAMAN 10 — PETA JALAN, PENYELARASAN RUBRIK HACKVIDIA 11.0 & BANK Q&A JURI

### 8.1 Peta Jalan Implementasi 12 Bulan
- **Bulan 1–3 (Q1 — Pra-Komersial & Validasi Riset):** Wawancara 5–10 fisioterapis/pasien; uji goniometer 30 relawan sehat (termasuk pakaian longgar & HP Android RAM 3 GB); tinjauan tertulis dokter Sp.KFR + 2 fisioterapis ber-STR; penyusunan DPIA UU PDP & pengajuan izin etik KEPK/IRB lewat hibah riset kampus/RS pendidikan; konsultasi pra-klasifikasi SaMD ke Ditjen Farmalkes Kemenkes (`e-Regalkes`).
- **Bulan 4–6 (Q2 — Pilot Terkawal & Komersialisasi Awal):** Uji kelayakan klinis terbatas (pasca-KEPK) di 1–2 klinik fisioterapi swasta Bandung/Jabodetabek; peluncuran komersial awal pada **2 klinik mitra** (`Rp 3.000.000/klinik/bln`, mencapai titik impas biaya tetap operasional).
- **Bulan 7–12 (Q3–Q4 — Ekspansi Regional & Fase 2 Sagital):** Pertumbuhan ke **4–6 klinik mitra** (SOM Tahun 1 = `Rp 108 juta`); pengembangan mode kamera samping (sagital) untuk *Seated Shoulder Flexion* & *Seated Knee Extension* setelah validasi bidang frontal selesai; persiapan dokumentasi IEC 62304 & konektor SATUSEHAT.

### 8.2 Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
1. **Pemahaman Masalah & Relevansi Tema (20%):** Berangkat dari beban stroke nasional (8,3/1.000 penduduk, SKI 2023; Rp 5,81 triliun BPJS 2024) dan celah klinis nyata (subluksasi bahu, spastisitas, jatuh dari kursi) dengan menempatkan terapis sebagai pemegang kendali (*Supertool* HCAI).
2. **Inovasi & Kualitas Solusi (20%):** Menyelaraskan geometri CV bidang frontal dengan protokol duduk aman, acuan gravitasi perangkat, *Auto-Pause* bebas membungkuk, serta *graceful degradation* 2× gagal kalibrasi.
3. **Rancangan Implementasi AI (20%):** Memisahkan tegas persepsi probabilistik *on-device* (`MediaPipe Pose WASM`) dari logika keselamatan & sudut deterministik (`atan2` + FSM), jujur atas batas 2D (elevasi skapula 1–3 cm & performa Android 2–3 GB), dan patuh desain UU PDP + SaMD.
4. **Kelayakan Bisnis & Keberlanjutan (15%):** Mengubah model eceran rapuh menjadi *Minimum Facility Fee* `Rp 3 juta/klinik/bln` anti-kanibalisasi (*post-discharge maintenance*) dengan titik impas operasional pada 2 klinik dan pemisahan pendanaan riset KEPK via hibah.
5. **Potensi Dampak Transformasional (15%):** Membuka kontinuitas pemulihan stroke di rumah dengan protokol validasi goniometer + KEPK yang bertanggung jawab.
6. **Kualitas Penyampaian & UX (10%):** Demo panggung tahan mati Wi-Fi aula ITB dengan skrip 4 menit yang menampilkan klimaks *Reject-by-Default* secara nyata.

### 8.3 Bank Jawaban Singkat untuk 5 Pertanyaan Kritis Juri
1. **Q1 (Geometri CV & *2D Foreshortening*):** *"Bukankah kamera depan membuat sudut fleksi bahu meleset karena foreshortening, dan garis telinga–bahu miring pada pasien stroke?"*  
   → **Jawab:** Benar. Karena itu pada rilis awal kami **mengunci 2 gerakan ke bidang frontal** (*Seated Shoulder Abduction* & *Elbow Flexion–Extension*) agar selaras dengan kamera depan, dan mengganti acuan vertikal `telinga–bahu` dengan **sensor gravitasi perangkat (`DeviceOrientationEvent`) / sumbu $Y$ terkalibrasi**.
2. **Q2 (Klinis Subluksasi & Spastisitas):** *"Apakah batas `<90°` sudah aman untuk semua pasien stroke dengan subluksasi bahu atau spastisitas?"*  
   → **Jawab:** Tidak. Kami menghapus anggapan `<90°` universal: terapis wajib melakukan skrining subluksasi dan *Modified Ashworth Scale* (MAS), mengunci mode *active-assisted* dengan batas fleksibel serendah `45°–60°` bila ada subluksasi, mengecualikan MAS $\ge 3$, dan menggunakan tempo audio *self-paced* tanpa metronom cepat.
3. **Q3 (Hukum UU PDP & Regulasi SaMD Kepmenkes 951/2026):** *"Bukankah pemantau rehabilitasi masuk SaMD, dan bagaimana privasi audio/WhatsApp Anda?"*  
   → **Jawab:** Kami mengakui *disclaimer* tidak membebaskan dari evaluasi **SaMD Kepmenkes 951/2026**; karena itu sebelum komersialisasi kami menjadwalkan pra-klasifikasi ke Ditjen Farmalkes (`e-Regalkes`) dan izin etik KEPK/IRB. Untuk UU PDP, hanya **video** yang murni *on-device*; audio keluhan disetel **default OFF** (diganti skala nyeri lokal) dan WA hanya mengirim pengingat netral dengan opsi **Mode Nol-WA**, disertai *accessible consent* Pasal 26, DPIA Pasal 34, dan notifikasi 3×24 jam Pasal 46.
4. **Q4 (Bisnis Kanibalisasi & Biaya Tetap):** *"Mengapa klinik homecare mau membayar jika ini mengurangi kunjungan tatap muka, dan bukankah Anda rugi di 100 pasien?"*  
   → **Jawab:** Kami memosisikan GerakPulih untuk pasien ***step-down / post-discharge*** yang biasanya berhenti total setelah bulan ke-1—klinik menjual paket *hybrid* `Rp 100rb/bln` sehingga memperoleh pendapatan berulang baru tanpa mengkanibalisasi sesi akut. Dengan *Minimum Facility Fee* **`Rp 3 juta/klinik/bln`**, **2 klinik mitra** sudah menutup biaya tetap operasional `Rp 5 juta/bln`, sedangkan studi KEPK didanai hibah riset kampus.
5. **Q5 (Performa Android Murah & Bukti Empiris):** *"Mana hasil uji goniometer dan bagaimana jika HP pasien hanya 3–7 FPS?"*  
   → **Jawab:** Kami jujur menandai seluruh validasi teknis/klinis sebagai `[BELUM DIUJI]`—protokol uji goniometer pada 30 relawan sehat (termasuk daster & HP Android RAM 3 GB nyata) menjadi gerbang Tahap 1 sebelum menyentuh pasien stroke. Bila FPS jatuh di bawah 3 FPS atau kalibrasi gagal 2×, sistem otomatis turun aman ke **Mode Panduan Audio Tempo Aman**.
