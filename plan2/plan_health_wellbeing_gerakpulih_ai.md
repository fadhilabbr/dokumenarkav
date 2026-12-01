# HW-03 — GerakPulih AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/plan2/03_ide_health_wellbeing.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **GerakPulih AI**
- **Tagline:** *Pendamping Latihan Fisioterapi Mandiri di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose On-Device dengan Batas Keamanan Terapis*
- **Ringkasan:** **GerakPulih AI** adalah sistem asistensi rehabilitasi fisik di rumah untuk pasien pasca-stroke fase pemulihan dan pasien pasca-cedera muskuloskeletal (seperti bahu kaku atau pasca-operasi lutut) yang kesulitan rutin pulang-pergi ke poli rehabilitasi medik rumah sakit. Berbeda dengan aplikasi video senam satu arah, fisioterapis menetapkan resep gerakan, target sudut rentang gerak (*Range of Motion / ROM*), dan batas nyeri aman pada saat kontrol di klinik; kemudian di rumah, kamera ponsel atau laptop menjalankan pelacakan rangka tubuh **sepenuhnya di perangkat (*on-device* via MediaPipe Pose WASM)** untuk menghitung sudut sendi secara **deterministik**, memandu tempo gerakan dengan suara santun yang tidak memaksa, dan melakukan *Reject-by-Default* (menghentikan latihan seketika) bila terdeteksi kompensasi postur berisiko atau pasien melaporkan keluhan pusing/nyeri tajam.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi **stroke nasional mencapai 8,3 per 1.000 penduduk** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Pemulihan fungsi motorik pasca-stroke dan cedera sendi membutuhkan pengulangan latihan terarah berbulan-bulan, sementara layanan poli rehabilitasi medik di rumah sakit rujukan menghadapi keterbatasan kuota kunjungan, biaya transportasi keluarga/ambulans, serta ketergantungan pasien pada pendamping kerja (`[HIPOTESIS LAPANGAN]`).
  - Ketika berlatih sendiri di rumah berbekal selembar kertas fotokopi gambar gerakan atau video YouTube umum, pasien rentan melakukan gerakan kompensasi (misalnya mengangkat seluruh bahu/miringkan batang tubuh saat lengan lemah) yang justru memicu nyeri bahu hemiplegia (*hemiplegic shoulder pain*) atau risiko jatuh `[ASUMSI KLINIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa banyak pasien pasca-stroke mengalami kemunduran atau nyeri sendi sekunder selama pemulihan di rumah? → Karena latihan mandiri di rumah berhenti lebih awal atau dilakukan dengan postur kompensatori yang keliru.
  2. *Why 2:* Mengapa pasien melakukan latihan dengan postur keliru atau berhenti? → Karena tidak ada umpan balik korektif saat berlatih sendiri dan mereka takut salah gerak sehingga menyakiti sendi.
  3. *Why 3:* Mengapa mereka tidak menambah jadwal latihan langsung dengan fisioterapis? → Karena keterbatasan kuota poli rehab medik RS, jarak tempuh, dan biaya transportasi/pendamping.
  4. *Why 4:* Mengapa fisioterapis tidak bisa mengevaluasi latihan harian di rumah lewat video call atau pengiriman video mentah via chat? → Karena mengirim video latihan harian mahal kuota, berisiko privasi tinggi (pasien berpakaian rumah), dan menuntut waktu tonton manual terapis yang tidak skalabel (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat pemantau pose *on-device* berbiaya nol-bandwidth yang dikalibrasi oleh batas aman fisioterapis klinik dan hanya mengirimkan metrik sudut ringkas (bukan video wajah/tubuh mentah) kepada terapis saat evaluasi kontrol.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bapak Rahmat (58 tahun), penyintas stroke ringan 3 bulan lalu di Bekasi dengan kelemahan sisi tubuh kiri (*hemiparesis*), didampingi putrinya Rina (27 tahun). Ia hanya sanggup datang ke poli rehab medik RS dua kali sebulan karena antrean dan ongkos taksi/ojek.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Mas Bima, S.Ft (30 tahun), fisioterapis klinik/RS yang ingin memantau kepatuhan serta sudut elevasi bahu/lutut pasien di antara dua jadwal kontrol tanpa harus menonton puluhan video panjang.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik GerakPulih AI |
|---|---|---|---|
| **Lembar Kertas Latihan Fotokopi dari Poli Rehab** | Gratis, tahan lama, tanpa listrik | Tidak menghitung repetisi, tidak mendeteksi gerakan kompensasi miring/bahu terangkat, tidak merespons keluhan nyeri | Memberi umpan balik tempo & postur secara langsung sesuai batas sudut aman yang disetel terapis |
| **Video Latihan YouTube Umum** | Visual jelas, gratis | Tempo terlalu cepat untuk pasien pasca-stroke, tidak disesuaikan dengan sisi tubuh lemah/batas nyeri individu | Tempo adaptif mengikuti kecepatan gerak pasien dan wajib *check-in* nyeri/pusing sebelum memulai |
| **Telerehabilitasi Video Call Langsung dengan Terapis** | Evaluasi klinis autentik dan interaktif | Biaya sesi privat tinggi, butuh koneksi video stabil, jadwal terikat | Mengisi hari-hari latihan mandiri di antara sesi tatap muka/tele-konsultasi resmi |
| **Aplikasi Fisioterapi Impor (misal Kaia / Sword)** | Tervalidasi secara klinis di luar negeri | Berbahasa Inggris, mahal/model asuransi AS-Eropa, sering memakai sensor tambahan khusus (*wearable*) | Memakai kamera browser/HP biasa tanpa alat sensor tambahan, berbahasa Indonesia santun, privat *on-device* |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Kalibrasi Batas Aman oleh Terapis (*Therapist-in-the-Loop*):** Fisioterapis memilih 3–5 gerakan terstandar (misalnya fleksi bahu duduk, ekstensi lutut duduk, atau bangun-duduk bersandar meja aman) serta menetapkan **batas sudut aman individu** (misalnya target $90^\circ$, bukan dipaksa $180^\circ$) dan batas skala nyeri henti (*Pain Stop Threshold*).
  2. **Check-in Keselamatan Pra-Sesi (Wajib):** Sebelum kamera aktif, sistem menanyakan apakah pasien merasa pusing berputar, sesak napas, nyeri dada, atau sedang sendirian tanpa kursi penyangga untuk latihan berdiri. Bila ya, latihan berdiri **ditolak otomatis (*Reject-by-Default*)**.
  3. **Pelacakan Pose *On-Device* + Hitungan Geometris Deterministik:** MediaPipe Pose berjalan di peramban perangkat pasien. Sudut sendi (bahu-siku-pinggul) dan kemiringan bahu/batang tubuh dihitung dengan rumus trigonometri vektor deterministik (`atan2`), bukan oleh LLM.
  4. **Ringkasan Harian untuk Kontrol Terapis:** Setelah latihan, hanya angka ringkas (jumlah repetisi selesai, sudut maksimum tercapai, keluhan nyeri pasca-sesi) yang dikirim ke dasbor terapis; video tubuh pasien tidak diunggah.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Non-Diagnosis & Bukan Pengganti Terapis:** Sistem tidak membuat program terapi sendiri; ia hanya mengeksekusi batas gerakan yang sudah ditetapkan terapis manusia dan langsung menyarankan konsultasi ulang jika skor nyeri naik.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) `MediaPipe Pose Landmarker` (WASM/WebGL *on-device* di peramban pengguna) untuk ekstraksi 33 titik sendi 2D/3D relatif; (b) `gpt-4o-mini-transcribe` untuk catatan suara keluhan pasca-latihan opsional; (c) `gpt-4o-mini` untuk merangkum catatan keluhan suara menjadi log terstruktur bagi fisioterapis (tidak pernah mengubah target sudut atau dosis latihan).
  - *Deterministik:* (a) Kalkulator sudut sendi berbasis aljabar vektor Python/JS (`arccos`/`atan2`) + penghitung repetisi berbasis *state machine* (histeresis sudut agar getaran/tremor tidak dihitung sebagai repetisi palsu); (b) Filter keamanan pra-sesi dan pemutus sesi darurat saat nyeri/pusing dilaporkan.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Kamera:* Aliran frame video dari kamera HP/laptop **diproses secara lokal di memori peramban (*true on-device*)** oleh MediaPipe Pose WASM. **Frame video mentah tidak pernah dikirim ke server sendiri maupun API luar negeri**, dan tidak direkam ke penyimpanan.
  2. *Data yang Keluar dari Perangkat:* Hanya koordinat numerik sudut ringkas/skor repetisi (JSON anonim berbasis ID sesi) yang dikirim ke server aplikasi, serta klip audio opsional (jika pasien memilih rekam keluhan suara alih-alih menekan tombol skala nyeri) yang dikirim via TLS ke `gpt-4o-mini-transcribe`.
  3. *Consent:* Persetujuan eksplisit pasien saat sesi pertama tentang pencatatan log progres latihan untuk dibagikan kepada fisioterapis yang ditunjuk.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Batas Optik Kamera 2D & Pencahayaan:* Kamera 2D tunggal kesulitan membaca rotasi sendi dalam sumbu kedalaman (*Z-axis*) serta kehilangan akurasi bila pasien memakai pakaian sangat longgar (sarung/daster lebar) atau membelakangi cahaya jendela `[BELUM DIUJI PADA POPULASI PASIEN STROKE]`. **Pencegahan:** Sistem membatasi daftar gerakan hanya pada **gerakan bidang planar (depan/samping kamera)** dalam posisi duduk stabil di kursi berlengan; apabila skor visibilitas *landmark* MediaPipe di bawah ambang batas (misal <0,65), sistem berhenti menghitung dan meminta pengguna memperbaiki posisi/cahaya (*Reject-by-Default*), bukan menebak repetisi.
  - *Risiko Jatuh atau Subluksasi Bahu Akibat Memaksa Target:* Pasien memaksakan angkat lengan melewati nyeri demi "memenuhi target aplikasi". **Pencegahan:** Desain antarmuka tidak memakai gamifikasi kompetitif agresif/poin hukuman; setiap repetisi yang berhenti lebih awal tetap dihargai, dan tombol **"Berhenti Karena Nyeri"** berukuran besar selalu tampil mencolok di layar.
  - *Rencana Evaluasi Keselamatan:* Wajib diuji dengan minimal 2 fisioterapis ber-STR sebagai validator klinis pada 30 relawan sehat (kondisi pencahayaan ruangan normal vs redup serta variasi pakaian) + uji kelayakan terbatas terkawal (dengan kehadiran langsung terapis) pada pasien pasca-cedera/stroke untuk mengukur galat sudut terhadap goniometer fisik, *precision/recall* serta *confusion matrix* deteksi postur kompensasi dan kondisi henti visibilitas rendah, lengkap dengan **analisis kasus gagal (oklusi sendi & *false repetition*)** `[TARGET]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Pose Real-Time On-Device (per frame, tanpa jaringan):* Tangkap kamera & inferensi `MediaPipe Pose` WASM (25 ms p50 / 50 ms p95) + kalkulator sudut vektor deterministik (1 ms / 3 ms) + umpan balik audio Web Speech/cache lokal (20 ms / 45 ms) = **Total 46 ms p50 / 98 ms p95 per frame** (~10–20 FPS efektif).
  - *Jalur Ringkasan Suara Keluhan Pasca-Sesi (opsional cloud):* Unggah audio & jaringan (400 ms p50 / 1.100 ms p95) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + ringkas `gpt-4o-mini` (550 ms / 1.200 ms) + simpan log deterministik (50 ms / 150 ms) = **Total 1.600 ms p50 (~1,6 detik) / 3.850 ms p95 (~3,9 detik)**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `MediaPipe Pose` (Apache 2.0, *on-device* gratis tanpa biaya token); `gpt-4o-mini`: $0,15 / 1M input, $0,60 / 1M output; `gpt-4o-mini-transcribe`: ~$0,003/menit; `Edge-TTS` (prototipe non-SLA) / Azure Neural TTS (produksi). Diverifikasi per 2026-12-01.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Pelacakan pose *on-device* MediaPipe + kalkulator sudut fleksi bahu/lutut duduk | **LIVE** | Berjalan real-time di kamera laptop panggung tanpa perlu internet sama sekali |
| *Safety check-in* pra-sesi + tombol henti nyeri + panduan suara lokal | **LIVE** | Menggunakan Web Speech / audio terunduh lokal untuk stabilitas panggung |
| Ringkasan catatan suara keluhan via `gpt-4o-mini-transcribe` + `gpt-4o-mini` | **LIVE (dengan Fallback)** | Menggunakan API live; fallback ke tombol skala nyeri & preset teks lokal jika internet mati |
| Dasbor fisioterapis untuk atur batas sudut aman + terima log progres | **LIVE (Lokal)** | Berjalan di backend lokal SQLite |
| Integrasi rekam medis fisioterapi RS & klaim BPJS | **ROADMAP** | Membutuhkan validasi uji klinis dan kemitraan RS/klinik |

- **Daya Pikat Demo Panggung:** Demo panggung yang sangat visual tanpa berisiko mati lampu jaringan: satu anggota tim duduk di kursi panggung, kamera laptop menangkap rangka sendi secara langsung (tidak dikirim ke cloud), melakukan gerakan angkat lengan dengan postur miring yang langsung dikoreksi lembut oleh sistem, lalu saat menekan "Pusing", seluruh sesi langsung terkunci aman dengan instruksi berhenti beristirahat.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Model **B2B2C Klinik Fisioterapi / RS Rehabilitasi / Homecare** (klinik berlangganan dasbor pasien pasca-kontrol atau membundelnya dalam paket terapi bulanan pasien). Asumsi tarif layanan per pasien aktif per bulan: **Rp 35.000 / pasien / bulan** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Pasien Aktif / Bulan, kurs Rp 16.000/USD):**
  - *Biaya Inferensi AI:* Pelacakan pose = **Rp 0** (*on-device*). Biaya cloud hanya untuk 10 menit transkripsi catatan keluhan suara (`gpt-4o-mini-transcribe` = $0,03) + 12 ringkasan sesi untuk terapis (`gpt-4o-mini`: ~20.000 in, 6.000 out = $0,0066) = $0,0366 ≈ **Rp 586 / bulan**.
  - *Biaya Kanal Pesan:* 4 pesan pengingat jadwal kontrol/alert nyeri ke terapis atau keluarga via WhatsApp Utility = 4 × Rp 396 ≈ **Rp 1.584 / bulan**.
  - *Biaya Hosting & Dasbor Klinik:* **Rp 2.000 / bulan** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **Rp 3.000 / bulan** `[ASUMSI]`.
  - *Amortisasi Uji Klinis & Konsultasi Validator Fisioterapis:* **Rp 6.000 / bulan** `[ASUMSI]`.
  - **Total COGS Lengkap:** Rp 586 + Rp 1.584 + Rp 2.000 + Rp 3.000 + Rp 6.000 = **Rp 13.170 / pasien / bulan**.
  - **Perbandingan Margin:** *AI Inference Cost Margin* = (35.000 − 586) / 35.000 = **98,3%**, sedangkan **Margin Kotor Sebenarnya (*Real Gross Margin*)** = (35.000 − 13.170) / 35.000 = **62,4%**.
  - *Catatan CAC & Churn:* Penjualan lewat klinik/fisioterapis menurunkan CAC per pasien dibanding iklan B2C langsung; rata-rata durasi pemakaian per pasien diperkirakan 3–6 bulan masa pemulihan intensif (*churn* alami setelah pulih).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (meningkatkan pemulihan dan kualitas hidup penyintas penyakit tidak menular seperti stroke) dan **SDG 10.2** (inklusi akses rehabilitasi bagi pasien dengan keterbatasan mobilitas/jarak).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab kesenjangan nyata pemulihan stroke (8,3 per 1.000 penduduk, SKI 2023) di ruang antara kunjungan poli RS dan rumah, di mana kertas fotokopi gagal mencegah kompensasi gerak.
- **2. Inovasi & Kualitas Solusi (20%):** Membalik penggunaan *computer vision*: alih-alih menjadi pengganti terapis, kamera dipakai sebagai perpanjangan batas aman yang dikunci fisioterapis.
- **3. Rancangan Implementasi AI (20%):** *On-device MediaPipe Pose* meniadakan biaya/latensi streaming video cloud dan melindungi privasi tubuh pasien, dipadukan kalkulasi vektor deterministik dan histeresis anti-tremor. *Yang harus dibuktikan ke juri:* kestabilan pembacaan sudut dalam pencahayaan aula dan ketiadaan video keluar dari browser.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Biaya AI sangat kecil karena pemrosesan pose berada di perangkat pengguna, namun biaya amortisasi validasi klinis tetap dihitung jujur. *Yang harus dibuktikan:* kesediaan klinik fisioterapi menggunakan dasbor ringkasan 1 halaman.
- **5. Potensi Dampak Transformasional (15%):** Membuka kontinuitas rehabilitasi bagi ribuan pasien daerah tanpa menambah jadwal tatap muka terapis secara linear. *Yang harus dibuktikan:* protokol uji validasi goniometer bersama fisioterapis.
- **6. Kualitas Penyampaian & UX (10%):** Demo langsung di atas kursi panggung dengan skeleton overlay real-time, teks besar ramah lansia, dan tombol henti darurat yang jelas.
