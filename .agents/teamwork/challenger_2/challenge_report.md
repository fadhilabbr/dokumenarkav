# LAPORAN STRESS-TEST & ADVERSARIAL CHALLENGE TEKNIS
## Proyek: TuliSapa AI — Hackvidia 11.0 (Arkavidia ITB)
### Penantang Empiris: `challenger_2` (Teamwork Critic & Technical Specialist)
**Tanggal Pengujian:** 2026-11-07  
**Fokus Evaluasi:** Ketahanan Eksekusi Teknis, Mitigasi Kegagalan Panggung ITB, Kegagalan Computer Vision di Dunia Nyata, Latensi & Responsivitas Antarmuka, serta Kelayakan Beban Kerja Tim 3 Orang dalam 24 Jam.

---

## 1. Executive Summary & Penilaian Risiko Keseluruhan

**Overall Risk Assessment: HIGH (Memerlukan Penyesuaian Arsitektural / REQUEST_CHANGES)**

Meskipun cetak biru `plan.md`, `plan_overview.md`, dan `plan_inclusive_access.md` memiliki narasi filosofis *Human-Centered AI* yang sangat kuat, proposisi nilai kompetitif yang unggul, dan justifikasi bisnis B2G yang komprehensif, investigasi empiris kami menggunakan simulasi berbasis kode (*executable stress harnesses*) menemukan **5 Cacat Kritis (*Critical Defects*)** pada lapisan eksekusi teknis dan ketahanan panggung (*stage survivability*):

1. **Cacat Dependensi Offline Edge-TTS:** `plan.md` (§3.3 & §4.4) mengklaim mode offline 100% (*Lapis 3*), namun mengandalkan *Microsoft Edge-TTS*. Secara teknis, Edge-TTS membutuhkan koneksi aktif WebSocket ke peladen Bing (`wss://speech.platform.bing.com`). Jika internet aula ITB padam total, modul suara sintesis akan mengalami *socket connection failure*.
2. **Ketiadaan Circuit Breaker & Timeout Request Agresif:** Panggilan ke cloud API (Whisper dan OpenAI GPT-4o-mini) tidak memiliki spesifikasi batas waktu (*timeout threshold*). Pada saat jaringan Wi-Fi aula mengalami *packet loss* atau *dead socket*, fetch standar akan menggantung selama 30–60 detik, menghabiskan 10–20% dari total 5 menit demo panggung (*stage freeze*).
3. **Ketidakstabilan Tensor Visi saat Terjadi Oklusi Tangan:** Saat Teman Tuli melakukan isyarat satu-tangan atau salah satu tangan tertutup tubuh/meja, MediaPipe mengembalikan 21 titik koordinat (bukan 42 titik). Skema tensor tanpa padding eksplisit akan memicu *tensor shape mismatch runtime error*. Selain itu, zona keyakinan rendah (< 0.60) tidak memiliki aturan supresi kebisingan (*noise rejection*).
4. **Beban Kognitif Latensi Speech-to-Sign Tanpa Streaming:** Simulasi empiris 1.000 iterasi membuktikan bahwa pasien Tuli harus menunggu rata-rata **7.023 ms (P95: 8.374 ms)** dalam keadaan layar hening membisu (*blind silent wait*) sebelum kartu visual pertama muncul. Ketiadaan *streaming tokens*, *interim transcription*, dan *listening waveform* melanggar prinsip *Human-Centered responsiveness*.
5. **Kelebihan Beban Hacker 64% & Jebakan Pelatihan Model dari Nol:** Total beban kerja Hacker mencapai **23,0 jam kerja murni** dibandingkan kapasitas efektif **14,0 jam**. Mengasumsikan pelatihan BiLSTM untuk 25 gestur BISINDO dari nol dalam 5 jam (H02–H07) adalah ilusi teknis berisiko tinggi.

---

## 2. Investigasi Mendalam Berdasarkan 4 Pilar Pengujian

### 2.1 Pilar 1: ITB Venue Failure Modes & Ketahanan Mode Offline

#### Hipotesis yang Diuji:
> *Apakah arsitektur offline fallback (Ollama Qwen 2.5 3B, Faster-Whisper, MediaPipe WASM) terdokumentasi penuh dan dapat dieksekusi secara nyata dalam 24 jam di aula ITB?*

#### Temuan Empiris & Bukti:
1. **Edge-TTS Membutuhkan Internet (Cloud-Bound Engine):**
   - Di dalam `plan.md` baris 230–234 dan 778–781, dinyatakan bahwa sistem dapat beralih ke *Lapis 3: Mode Offline Penuh 100%*.
   - **Bukti Kegagalan:** Pustaka `edge-tts` (Python/Node) melakukan *handshake* TLS dan koneksi WebSocket ke *endpoint* publik Microsoft Azure/Bing. Pustaka ini **TIDAK memiliki binary neural inference lokal**.
   - **Dampak:** Jika kabel LAN dan hotspot mati saat demo, sistem gagal membunyikan suara ke petugas secara dinamis.
   - **Mitigasi:** Pada mode offline, sistem wajib memiliki fallback ke *Web Speech API bawaan peramban* (`window.speechSynthesis` dengan voice lokal OS) atau *Piper TTS ONNX lokal*, dipadukan dengan failover ke koleksi file audio pre-rendered `.wav` untuk 25 frasa hero.

2. **Ketiadaan Timeout & Circuit Breaker pada Cloud Gateway:**
   - Standar HTTP client pada Python (`requests`, `httpx`) maupun Node.js (`fetch`, `axios`) memiliki nilai timeout default yang sangat longgar (bahkan tak terbatas pada socket read hang).
   - Melalui simulasi `stress_test_engine.js`:
     - Default OS TCP hang: **30,0 detik panggung membeku**.
     - Persentase waktu demo 5 menit (300 detik) yang hang: **10,0%**.
   - **Mitigasi:** Wajib menetapkan *Fast-Fail Circuit Breaker* dengan timeout maksimal **1.500 ms**. Jika API cloud tidak merespons dalam 1,5 detik, sistem seketika memotong koneksi dan beralih ke cache lokal / local model.

3. **Ketergantungan CDN Eksternal pada MediaPipe WASM:**
   - Implementasi tutorial umum `@mediapipe/tasks-vision` memuat berkas WASM dan model `.task` secara dinamis dari URL CDN (`https://cdn.jsdelivr.net/...`).
   - Jika peramban di-refresh saat koneksi aula putus, inisialisasi modul penglihatan komputer akan gagal total (*uncaught fetch error*).
   - **Mitigasi:** `plan.md` harus secara eksplisit mewajibkan pengunduhan berkas binary `vision_wasm_internal.wasm`, `hand_landmarker.task`, dan `pose_landmarker.task` ke dalam direktori `public/assets/` lokal proyek sebelum H02.

4. **Ketiadaan Jadwal Setup Ollama Qwen 2.5 3B di Timeline 24 Jam:**
   - Di `plan.md` baris 248, `Local Ollama Qwen 2.5 3B` disebut sebagai fallback. Namun, di jadwal per jam (§4.1), pengunduhan model Ollama (~2,0 GB) tidak dialokasikan.
   - Mengunduh 2 GB di jaringan Wi-Fi ITB saat ratusan peserta berebut bandwidth adalah resep kegagalan. Model ini wajib di-*pre-pull* di laptop sebelum kompetisi dimulai (*Pre-Competition Environment Lock*).

---

### 2.2 Pilar 2: Real-World Computer Vision Failure Modes & Ketahanan Landmark

#### Hipotesis yang Diuji:
> *Bagaimana sistem menangani pencahayaan panggung yang buruk, motion blur gerakan cepat, oklusi tangan, dan gestur di luar bingkai kamera? Apakah antarmuka memiliki confidence badges, user override, dan smart disambiguation modal yang aman?*

#### Temuan Empiris & Bukti:
1. **Oklusi Tangan & Variasi Dimensi Tensor:**
   - Dalam BISINDO, gerakan tangan sering kali bertumpuk, atau hanya menggunakan satu tangan aktif (misal isyarat *SAYA* atau *DEMAM*). Tangan non-aktif berada di bawah meja atau di luar jangkauan sensor.
   - MediaPipe mengembalikan array 21 sendi jika hanya 1 tangan terdeteksi, dan array kosong jika tangan tersembunyi.
   - Jika modul klasifikasi ONNX mengasumsikan input tetap 75 titik $[(33 \text{ pose} + 42 \text{ hand}) \times 3 = 225 \text{ nilai}]$, pemipaan data tanpa modul *Zero-Padding & Hand Presence Mask* akan melempar *ValueError* dimensi tensor.
   - **Mitigasi:** Buat modul normalisasi yang menyisipkan array $0.0$ untuk tangan yang tidak terdeteksi dan sertakan kanal biner *presence mask* $[1, 0]$ (tangan kiri aktif, tangan kanan tidak aktif).

2. **Zona Mati Skor Keyakinan (< 0.60) & False Positive Triggering:**
   - Di `plan.md` baris 220–223 dan 468, tercantum:
     - $\text{Confidence} \ge 0.85 \implies$ Jalankan konversi kalimat natural.
     - $0.60 \le \text{Confidence} < 0.85 \implies$ Tampilkan Modal Disambiguasi 1-Sentuhan.
   - **Cacat:** Bagaimana jika $\text{Confidence} < 0.60$ (misalnya saat pengguna menggaruk hidung, mengibaskan tangan, atau sedang diam)?
   - Jika sistem tidak mendefinisikan *ambang batas supresi* (*Noise Suppression Floor*), maka gerakan acak akan terus-menerus memicu modal klarifikasi yang mengganggu alur layanan!
   - **Mitigasi:** Tetapkan aturan tegas: jika $\text{Confidence} < 0.60$, sistem menganggapnya sebagai *NON_GESTURE / IDLE NOISE* dan mengabaikannya tanpa memunculkan modal.

3. **Kalkulasi Iluminasi Dinamis (Lighting Quality Calculation):**
   - Wireframe Layar 2 menampilkan teks statis: `Pencahayaan: Optimal (98%)`.
   - Di aula ITB, pencahayaan sering redup atau terganggu lampu sorot panggung (*backlight*).
   - **Mitigasi:** Tambahkan algoritma sederhana pada canvas JavaScript: hitung rata-rata nilai luma ($Y = 0.299R + 0.587G + 0.114B$) setiap 10 frame. Jika rata-rata luma $< 45$, tampilkan peringatan visual: *"Pencahayaan Redup: Mohon Hadap ke Arah Cahaya"*.

---

### 2.3 Pilar 3: Speech-to-Sign Latency Pipeline & Responsivitas UI

#### Hipotesis yang Diuji:
> *Apakah rantai Whisper STT + LLM syntactic parsing + avatar animation melampaui batas rentang perhatian pengguna? Apakah streaming tokens dan progressive rendering sudah terdefinisi?*

#### Temuan Empiris Berdasarkan Simulasi 1.000 Iterasi:
Berikut adalah hasil uji benchmarking latensi dari `stress_test_engine.js`:

```
+----------------------------------------------------------------------------------------------------+
| HASIL BENCHMARK LATENSI SPEECH-TO-SIGN (1.000 TRIALS SIMULASI)                                     |
+-------------------------------------------------------+-----------+-----------+-----------+--------+
| Parameter Metrik Latensi                              | Mean      | P50       | P90       | P95    |
+-------------------------------------------------------+-----------+-----------+-----------+--------+
| 1. Durasi Ujaran Petugas                              | 5.000 ms  | 5.000 ms  | 6.200 ms  | 6.350 ms|
| 2. Post-Speech Silent Blind Wait (VAD + Whisper + LLM)| 1.965 ms  | 1.960 ms  | 2.167 ms  | 2.201 ms|
| 3. Time-to-First-Visual (Tanpa Progressive Rendering) | 7.023 ms  | 7.038 ms  | 8.215 ms  | 8.374 ms|
| 4. Durasi Putar Animasi Avatar (3-5 Isyarat)          | 3.400 ms  | 3.400 ms  | 4.250 ms  | 4.250 ms|
| 5. Total Turnaround Time Lengkap Per Sesi Percakapan  | 10.430 ms | 10.434 ms | 11.931 ms | 12.320 ms|
+-------------------------------------------------------+-----------+-----------+-----------+--------+
```

#### Analisis Kegagalan Interaksi Kognitif:
- **Jeda Hening 7–8 Detik (*Cognitive Blackout*):**
  Dalam model *batch* saat ini, warga Tuli harus menunggu lebih dari 7 detik dari saat petugas mulai membuka mulut hingga elemen visual pertama muncul di layar. Bagi penyandang disabilitas sensorik yang tidak mendengar suara petugas, keheningan 7 detik di layar tablet menciptakan kebingungan akut (*"Apakah sistemnya mogok? Apakah suara petugas tidak masuk?"*).
- **Ketiadaan Definisi Streaming:**
  Pencarian kata kunci pada `plan.md` membuktikan bahwa istilah *Streaming*, *Server-Sent Events (SSE)*, dan *Progressive Rendering* **SAMA SEKALI TIDAK DITEMUKAN** pada deskripsi pemrosesan Speech-to-Sign.
- **Solusi Rancang Bangun Wajib (Progressive Visual Pipeline):**
  1. **Detik 0 – Saat Petugas Mulai Berbicara:** Tampilkan *Pulsing Audio Waveform / "Mendengarkan Petugas..."* pada layar pasien dalam tempo < 50 ms.
  2. **Detik 1 – 4:** Jalankan *Interim Streaming Transkripsi* di layar petugas, sehingga petugas tahu suaranya tertangkap dengan benar.
  3. **Detik 5 – Segera Setelah Suara Berhenti:** Tampilkan *Skeleton Card Loading State* (wadah kartu abu-abu berkedip halus).
  4. **Detik 6 – Token Streaming LLM:** Munculkan judul tindakan utama secara seketika via *Server-Sent Events (SSE)* dari `gpt-4o-mini`, disusul ikon piktogram, sebelum klip animasi isyarat 3D mulai diputar.

---

### 2.4 Pilar 4: Kelayakan Beban Kerja 24 Jam & Pembagian Tim 3 Orang

#### Hipotesis yang Diuji:
> *Dapatkah tim 3 orang (Hustler, Hacker, Hipster) secara realistis membangun "Live Hero Flow" dalam 24 jam? Apakah fitur non-esensial telah disimulasikan dengan benar?*

#### Temuan Empiris & Analisis Beban Kerja:
Kapasitas waktu kerja efektif per anggota tim dalam kompetisi 24 jam dihitung sebagai berikut:
$$\text{Total Waktu: } 24\text{ jam} - 2\text{h (Opening/Setup)} - 2\text{h (Makan/Istirahat)} - 2\text{h (Deck/Pitch)} - 2\text{h (Freeze/Submit)} - 2\text{h (Buffer)} = \mathbf{14\text{ Jam Coding Efektif}}.$$

#### Audit Tugas Hacker (AI Engineer & Backend Architect):
```
+----------------------------------------------------------------------------------------------------+
| AUDIT ALOKASI WAKTU HACKER (TARGET BEBAN vs KAPASITAS REALISTIS)                                    |
+----+---------------------------------------------------------------+--------------+----------------+
| #  | Modul Pekerjaan Hacker Sesuai Rencana                         | Estimasi Jam | Status Risiko  |
+----+---------------------------------------------------------------+--------------+----------------+
| 1  | Boilerplate FastAPI & Validasi Skema Pydantic                 |   1.5 Jam    | Aman           |
| 2  | Integrasi MediaPipe Tasks-Vision WASM di Canvas               |   3.0 Jam    | Tinggi         |
| 3  | Pengumpulan Data & Normalisasi 25 Isyarat BISINDO             |   3.5 Jam    | KRITIS         |
| 4  | Pelatihan / Ekspor Model Spatial-Temporal ONNX                |   2.5 Jam    | KRITIS         |
| 5  | Integrasi OpenAI Whisper STT + Faster-Whisper Fallback        |   2.5 Jam    | Sedang         |
| 6  | Integrasi GPT-4o-mini Structured Outputs Pydantic             |   1.5 Jam    | Aman           |
| 7  | Pemasangan & Konfigurasi Ollama Qwen 2.5 3B Lokal            |   2.5 Jam    | Tinggi         |
| 8  | Integrasi Pipa Audio Edge-TTS / Fallback                      |   1.5 Jam    | Sedang         |
| 9  | Middleware Caching SQLite & Logika Saklar Failover            |   1.5 Jam    | Sedang         |
| 10 | Debugging & Pengujian Integrasi End-to-End                     |   3.0 Jam    | Wajib          |
+----+---------------------------------------------------------------+--------------+----------------+
|    | TOTAL KEBUTUHAN WAKTU KERJA HACKER                            |  23.0 JAM    | DEFISIT 9.0 H  |
|    | KAPASITAS MAKSIMAL TERSEDIA                                   |  14.0 JAM    | OVERLOAD 64%!  |
+----+---------------------------------------------------------------+--------------+----------------+
```

#### Jebakan Fatal: Melatih Model Deep Learning dari Nol (*De Novo Training Trap*)
- Pada `plan.md` baris 659 dan 753, tertulis tugas: *"Pelatihan Bobot ONNX 25 Kosakata Hero Medis"*.
- Untuk melatih model BiLSTM/Transformer dengan 25 kelas dan akurasi >92% (klaim Lean Canvas baris 100):
  - Diperlukan minimal 25–30 sampel video per gestur $= 25 \times 30 = \mathbf{750\text{ rekaman video}}$.
  - Merekam 750 video, memotong frame, melakukan ekstraksi landmark, melatih bobot model, mengonversi ke format ONNX, dan menyetel hyperparameter membutuhkan minimal 12–16 jam kerja tersendiri!
  - Menugaskan Hacker untuk melatih model dari nol pada hari kompetisi adalah penyebab utama kegagalan (*hackathon graveyard trap*).
- **Koreksi Wajib:** Tim **DILARANG KERAS** melatih model dari nol selama 24 jam hacking day. Tim wajib menggunakan **Pre-Calibrated Feature Anchor Matching (Dynamic Time Warping / Cosine Trajectory Matching)** atau membawa bobot checkpoint model yang telah di-pretrained sebelum lomba, sehingga waktu hacking hanya digunakan untuk kalibrasi batas sensitivitas ambang koordinat!

---

## 3. Matriks Rekomendasi Perubahan (Defect & Actionable Fixes)

Berikut adalah daftar perubahan spesifik yang wajib diakomodasi ke dalam `plan.md`, `plan_overview.md`, dan `plan_inclusive_access.md`:

```
+---------------------------------------------------------------------------------------------------------------------------------------+
| MATRIKS PERBAIKAN ARSITEKTUR TULISAPA AI (CHALLENGER_2 ACTION PLAN)                                                                  |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
| # | Kategori Cacat             | Lokasi File / Baris                   | Tindakan Korektif yang Diwajibkan                            |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
| 1 | Dependensi Edge-TTS Offline| plan.md:230, plan.md:778              | Tambahkan fallback lokal: Web Speech API browser atau local  |
|   |                            |                                       | pre-rendered WAV bundle untuk 25 frasa hero medis offline.   |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
| 2 | Timeout & Circuit Breaker  | plan.md:244, plan.md:774              | Tetapkan Fast-Fail Circuit Breaker dengan batas timeout      |
|   |                            |                                       | 1.500 ms untuk semua panggilan cloud API sebelum fallback.   |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
| 3 | MediaPipe WASM Local Bundle| plan.md:205, plan.md:658              | Wajibkan penyimpanan lokal binary WASM & .task files di     |
|   |                            |                                       | direktori public/assets/ (bebas dependensi CDN internet).    |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
| 4 | Oklusi & Deadzone Visi     | plan.md:214, plan.md:468              | Definisikan modul Zero-Padding tensor saat 1 tangan occluded |
|   |                            |                                       | dan supresi threshold (confidence < 0.60 diabaikan).         |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
| 5 | Streaming Speech-to-Sign   | plan.md:248, plan.md:340              | Dokumentasikan alur Progressive UI: Audio Waveform (0 ms),   |
|   |                            |                                       | Skeleton Cards (0 ms pasca-suara), dan SSE token streaming.  |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
| 6 | Dekopling Model Training   | plan.md:659, plan.md:753              | Hapus klaim training dari nol; ganti dengan Pre-Calibrated   |
|   |                            |                                       | Template Matching / Checkpoint Pre-Trained untuk 25 frasa.   |
+---+----------------------------+---------------------------------------+--------------------------------------------------------------+
```

---

## 4. Evaluasi Bagian yang Tidak Ditantang (*Unchallenged Areas*)

Bagian-bagian berikut telah diperiksa dan dinilai **sangat kokoh, realistis, dan berdaya saing juara**:
- **Pemilihan Masalah & Relevansi Tema (Subtema 3):** Resonansi terhadap tema "Human-Centered Engineering" sangat tinggi; memulihkan kemandirian 2,5 juta warga Tuli memiliki dampak moral dan sosial yang jauh mengungguli 4 subtema lainnya.
- **Kepatuhan Privasi Data (UU PDP No. 27/2022):** Prinsip *Zero-Knowledge In-Memory Landmark Processing* di mana frame video mentah langsung dibuang dari memori peramban adalah solusi rekayasa kelas industri yang sangat elegan untuk mematuhi Pasal 4 dan Pasal 35 UU PDP.
- **Strategi Simulasi Komponen Non-Esensial (MVP Boundary):** Mensimulasikan form login, gateway pembayaran perbankan, dan pengiriman SMS/WhatsApp adalah keputusan arsitektur yang sangat tepat dan pragmatis untuk kompetisi 24 jam.
- **Lean Canvas & Struktur Proposal 10 Halaman:** Proporsi naratif dan matriks 9-blok Lean Canvas terbukti valid, berorientasi B2G yang berkelanjutan, dan memiliki unit economics yang menguntungkan (>90% gross margin).

---

## 5. Kesimpulan & Rekomendasi Putusan

**VERDIK: REQUEST_CHANGES**

Cetak biru TuliSapa AI adalah konsep pemenang kelas atas, namun membutuhkan revisi teknis presisi pada 6 butir perbaikan di atas agar tidak menjadi korban kegagalan sistem pada saat babak Final 24 jam di kampus ITB. Setelah 6 butir perbaikan ini diintegrasikan ke dalam `plan.md`, arsitektur TuliSapa AI akan mencapai derajat kesiapan kompetisi yang sempurna (*bulletproof and stage-ready*).
