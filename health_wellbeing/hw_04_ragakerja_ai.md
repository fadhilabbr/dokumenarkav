# HW-04 — RagaKerja AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing (Versi Remediasi)

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Folder:** [Master Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | [Log Audit & Remediasi](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)  
**Status Dokumen:** Diremediasi dari temuan audit `plan2/pengujian/02_uji_health_wellbeing.md` (migrasi `Gemini 2.0 Flash` mati -> **`Gemini 3.5 Flash-Lite`**, normalisasi kurs BI `Rp 18.392/USD`, penghapusan Telegram Bot & *background GPS lock* diganti **PWA *pull-based check-in* aman di area istirahat**, penambahan sumber suhu BMKG/Open-Meteo & audio peregangan lokal statis, serta penyelarasan segmen B2B awal ke pekerja shift gudang/pabrik berjeda K3 berbayar).

---

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **RagaKerja AI**
- **Tagline:** *Asisten Manajemen Kelelahan, Hidrasi & Ergonomi Kerja Berbasis Worker-First untuk Pekerja Shift Gudang, Pabrik, dan Armada Logistik*
- **Ringkasan:** **RagaKerja AI** adalah pendamping keselamatan dan kesehatan kerja (K3) harian berorientasi pekerja (*worker-first*) yang membantu pekerja shift malam gudang/pabrik dan pengemudi armada logistik berkaryawan tetap—serta sebagai *safety nudge* privat bagi kurir—untuk mengendalikan risiko kelelahan akut (*fatigue*), *microsleep*, dehidrasi panas, dan nyeri punggung/leher. Melalui *check-in* suara singkat 15 detik secara *pull-based* sebelum shift atau saat pekerja mengetuk sesi di titik istirahat aman (tanpa notifikasi *pop-up* pengganggu saat berkendara), mesin aturan K3 **deterministik** menggabungkan utang tidur, durasi shift, dan data suhu kerja dari **API cuaca BMKG / pilihan kondisi panas lokal** untuk memutar panduan peregangan **audio lokal statis 3 menit** serta evaluasi postur statis saat berhenti di gudang; apabila muncul gejala bahaya berat, sistem menolak memberi saran lanjut kerja dan memicu protokol istirahat/rotasi tugas aman sementara perusahaan hanya melihat statistik agregat anonim kelompok $\ge 10$ pekerja.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Badan Pusat Statistik mencatat **57,95% tenaga kerja Indonesia bekerja di sektor informal** `[TERVERIFIKASI: BPS Sakernas, Agustus 2024]`, di samping jutaan pekerja shift malam di gudang logistik, pabrik manufaktur, dan armada pengiriman dengan rasio pengawasan dokter okupasi atau ahli K3 lapangan yang terbatas.
  - Jam kerja panjang (10–14 jam per hari), beban kerja shift malam, dan paparan panas gudang/jalan meningkatkan risiko *microsleep*, dehidrasi panas (*heat exhaustion*), dan gangguan muskuloskeletal (*low back pain* dan nyeri servikal) `[HIPOTESIS LAPANGAN]`.
  - Program K3 konvensional berupa poster dinding di gudang bersifat pasif, sedangkan sistem kamera pemantau pengemudi (*Driver Monitoring System* / DMS) mahal dan memicu penolakan pekerja karena dianggap alat pengawasan (*surveillance*) yang menghukum pekerja secara individu `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kecelakaan akibat mengantuk dan cedera punggung kronis sering terjadi pada pekerja shift dan armada pengiriman? -> Karena pekerja terus beroperasi melewati ambang kelelahan fisik dan sering mengangkat atau duduk dalam postur statis keliru berjam-jam.
  2. *Why 2:* Mengapa pekerja tidak berhenti sejenak untuk peregangan atau hidrasi teratur? -> Karena ritme kerja padat, ketiadaan panduan jeda berbasis utang tidur/panas hari itu, dan kekhawatiran pekerja bahwa melapor lelah akan berujung pemotongan insentif.
  3. *Why 3:* Mengapa pekerja ragu memakai sistem pelacak K3 milik perusahaan? -> Karena mereka takut data kelelahan pribadi dipakai manajemen untuk menilai kinerja individu atau menjatuhkan sanksi (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa kurir jalanan tidak aman memakai aplikasi K3 interaktif di perjalanan? -> Karena notifikasi layar saat berkendara di Android/iOS justru menciptakan distraksi lalu lintas baru, sementara browser tidak andal mengunci GPS di latar belakang.
  5. *Why 5 (Akar Sistemik):* Dibutuhkan alat K3 yang memisahkan privasi pekerja dari dasbor manajemen (hanya agregat anonim $\ge 10$ pekerja), berjalan *pull-based* hanya di area istirahat aman, dan selaras dengan SOP jeda K3 berbayar/rotasi tugas di gudang maupun *safety nudge* privat bagi pengemudi.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Mas Agus (32 tahun), operator gudang logistik dan kurir armada tetap shift malam di Surabaya yang memuat paket sejak pukul 21.00 WIB hingga pagi, kerap mengalami pegal pinggang bawah dan kantuk berat pada pukul 02.00–04.00 WIB.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Lina (40 tahun), koordinator K3/HRD di gudang logistik/pabrik berkapasitas 150 pekerja shift malam yang memiliki SOP jeda istirahat K3 berbayar serta rotasi tugas non-mengemudi bila pekerja melapor kelelahan berat.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik RagaKerja AI |
|---|---|---|---|
| **Poster K3 di Gudang & Brosur Safety Briefing** | Murah sekali, mudah dipasang | Bersifat pasif, tidak memperhitungkan jam tidur aktual pekerja atau suhu kerja hari itu | Memberi panduan jeda audio lokal terpersonalisasi saat pekerja *check-in* di titik istirahat |
| **Jam Pintar / Wearable Pelacak Tidur** | Data fisiologis kontinu | Harga Rp 500rb–3jt per pekerja sulit dijangkau secara massal; isu perawatan & baterai | Tanpa perangkat keras tambahan; cukup PWA ringan di ponsel Android eksisting |
| **Kamera DMS di Kabin Kendaraan** | Deteksi kelopak mata real-time di truk besar | Mahal per kendaraan, tidak cocok untuk pekerja gudang/motor, memicu penolakan privasi | *Worker-first*, anonim ke manajemen (agregat $\ge 10$ pekerja), hanya aktif saat berhenti aman |
| **Kopi Sachet / Minuman Berenergi Instan** | Murah, mudah dibeli | Hanya menutupi kantuk sesaat sambil memicu dehidrasi dan lonjakan detak jantung | Menjadwalkan hidrasi air, peregangan, dan *power nap* 15 menit saat aman |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama (Bebas Distraksi Berkendara & Menghormati Insentif Pekerja):**
  1. **Check-in *Pull-Based* 15 Detik di Parkiran / Area Istirahat (Tanpa Telegram & Tanpa Pop-Up Jalan Raya):** Aplikasi **dilarang mengirim notifikasi *push* berkala saat jam berkendara**. Sesi hanya dimulai secara *pull-based* sebelum shift di parkiran/ruang istirahat atau saat pekerja mengetuk **"Mulai Jeda Istirahat Aman"** di tempat parkir/warung/gudang.
  2. **Kalkulator Utang Tidur & Hidrasi Deterministik (dengan Data Suhu BMKG/Lokal):** Mesin aturan K3 (bukan LLM) menggabungkan jam tidur semalam, durasi kerja kontinu, dan suhu lingkungan (dari **API cuaca terbuka BMKG / Open-Meteo** dengan fallback pilihan kondisi panas kerja: *Ruang Ber-AC / Gudang Panas / Terik Luar Ruang*) untuk menghitung kebutuhan hidrasi dan jeda peregangan audio 3 menit menggunakan **klip audio lokal statis**.
  3. **Evaluasi Postur Statis Opsional Saat Istirahat:** Di gudang atau saat berhenti, pekerja dapat memotret postur statis netral (*neutral spine* saat berdiri/duduk/angkat beban kosong) untuk mendapatkan 2–3 poin koreksi postur dasar—dengan pengakuan jujur bahwa foto 2D tidak mengukur berat beban (kg) maupun kelainan tulang belakang.
  4. **Protokol Reject-by-Default & Penyelarasan Insentif Kerja:** Jika pekerja melapor penglihatan ganda, *near-miss microsleep*, atau nyeri dada/menjalar ke kaki, sistem **menolak saran lanjut kerja** dan merekomendasikan penghentian kerja (*power nap* / cari klinik terdekat). Untuk mencegah pekerja berbohong demi mengejar bonus: pada segmen B2B gudang/armada tetap, perusahaan menerapkan **SOP rotasi tugas non-mengemudi atau jeda K3 berbayar tanpa potong insentif**; sedangkan bagi kurir lepas, fitur istirahat bersifat *safety nudge* privat tanpa pemblokiran akun atau laporan individu ke platform.
- **Prinsip HCAI, Etika Kerja & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** Seluruh antarmuka menegaskan bahwa RagaKerja AI **bukan alat diagnosis medis dan bukan pengganti dokter spesialis okupasi (Sp.Ok), dokter umum, ataupun ahli K3 tersertifikasi**.
  - **Anti-Surveillance Worker Agency:** Data keluhan harian tetap berada pada kendali pekerja; dasbor perusahaan **hanya** menampilkan statistik agregat anonim jika ukuran kelompok $\ge 10$ pekerja agar tidak bisa direidentifikasi ke individu.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`gpt-4o-mini-transcribe`** untuk transkripsi cepat *check-in* suara 15 detik dalam bahasa santai/istilah lapangan; (b) **`Gemini 3.5 Flash-Lite`** *(menggantikan seri 2.0 Flash yang dimatikan Google per 1 Juni 2026)* untuk evaluasi foto statis postur kerja (saat istirahat) ke JSON terstruktur; (c) **`gpt-4o-mini`** untuk merangkum saran jeda singkat berbasis template terkurasi K3 (tidak pernah memproses atau mereduksi *red flag* medis).
  - *Deterministik:* (a) Mesin aturan kelelahan & hidrasi K3 (*sleep-debt + continuous hours + suhu dari API BMKG/Open-Meteo atau pilihan manual*); (b) **Paket klip audio peregangan lokal statis pre-recorded** (`.mp3`/`.ogg` luring di PWA, *tanpa TTS cloud harian*); (c) Penjaga *red flag* darurat dan gerbang agregasi anonim ($\ge 10$ pekerja).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Klip suara 15 detik + (opsional) foto postur statis saat berhenti di gudang/parkiran.
  2. *Titik Pertama & Redaksi:* Di browser pengguna, panduan bingkai kamera mengarahkan foto postur dari samping tanpa wajah/badge nama perusahaan (disertai *masking* kotak/blur lokal opsional sebelum unggah). Suara dan foto yang lolos pratinjau dikirim via HTTPS/TLS ke backend Indonesia, lalu ke API `gpt-4o-mini-transcribe` / `Gemini 3.5 Flash-Lite` (transfer lintas negara Pasal 56 UU PDP). *Kejujuran teknis:* atribut identitas yang ikut terucap di suara atau tidak tertutup di foto tetap melewati penyedia API eksternal, sehingga pengguna diberi pengingat untuk tidak menyebut nama/NIK.
  3. *Consent & Pemisahan Data Perusahaan:* Persetujuan eksplisit dari pekerja sebagai subjek data, menjamin perusahaan hanya menerima agregat kelompok $\ge 10$ pekerja.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Bahaya Distraksi Saat Berkendara:* **Pencegahan:** Sistem menghapus saluran Telegram Bot dan tidak mengandalkan *background GPS lock* browser (yang rapuh di Android/iOS); aplikasi **tidak mengirim notifikasi *pop-up* saat jam perjalanan** dan hanya diaktifkan secara sadar saat pekerja berhenti di area aman.
  - *Estimasi Beban Mekanis dari Foto 2D:* Kamera 2D tidak bisa mengukur berat beban (5 kg vs 25 kg) atau riwayat saraf terjepit (`HNP`) `[BELUM DIUJI]`. **Pencegahan:** Nyeri menjalar ke kaki/kesemutan langsung memicu *Reject-by-Default* (hentikan angkat beban & periksa ke dokter/fisioterapis), dan umpan balik foto dibatasi hanya pada keselarasan postur netral dasar saat diam.
  - *Rencana Evaluasi Keselamatan:* Audit oleh **dokter Sp.Ok atau ahli K3 tersertifikasi** terhadap 50 skenario keluhan kelelahan (termasuk kasus *near-miss microsleep*, dehidrasi panas, dan bahasa slang pekerja di lingkungan gudang bising) serta 30 foto postur sintetis untuk mengukur *precision*, *recall*, dan *confusion matrix* pemicuan *stop-work alert* serta keselarasan postur REBA/RULA sederhana `[TARGET, BELUM DIUJI]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Check-in Suara Pra-Shift (15 detik):* Unggah audio & jaringan (350 ms p50 / 1.000 ms p95) + STT `gpt-4o-mini-transcribe` (550 ms / 1.300 ms) + ambil cache cuaca BMKG & aturan K3 deterministik (15 ms / 40 ms) + putar klip audio peregangan lokal statis (<20 ms) = **Total ~935 ms p50 / ~2.360 ms p95** *(fallback check-in 3 ketuk lokal = <50 ms)*.
  - *Jalur Foto Postur Opsional (saat berhenti):* Masking lokal (40 ms / 90 ms) + unggah & jaringan (500 ms / 1.400 ms) + VLM **`Gemini 3.5 Flash-Lite`** (1.100 ms / 2.600 ms) + render koreksi postur (150 ms / 350 ms) = **Total ~1.790 ms p50 / ~4.440 ms p95**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - **`Gemini 3.5 Flash-Lite`:** `$0,30 / 1 juta token input`, `$2,50 / 1 juta token output` *(pengganti aktif seri `2.0 Flash` yang dimatikan Google per 1 Juni 2026)* `[TERVERIFIKASI per 2026-12-01]`.
  - **`gpt-4o-mini`:** `$0,15 / 1 juta input`, `$0,60 / 1 juta output`; **`gpt-4o-mini-transcribe`:** `$0,003 / menit` `[TERVERIFIKASI per 2026-12-01]`.
  - **Audio Keluaran & Cuaca:** Klip audio peregangan statis lokal (`Rp 0`, luring) + API cuaca terbuka BMKG/Open-Meteo (`Rp 0` dengan fallback pilihan kondisi panas lokal).
  - **Kurs Acuan:** Kurs tengah BI per `2026-12-01` = **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA *pull-based check-in* 15 detik + kalkulator utang tidur & suhu lokal | **LIVE** | Berjalan penuh di browser HP/laptop tanpa notifikasi pengganggu jalan |
| Klip audio peregangan 3 menit lokal + pemblokir keras *near-miss microsleep* | **LIVE** | Audio statis luring + *rule engine* deterministik |
| Analisis foto postur statis saat istirahat via **`Gemini 3.5 Flash-Lite`** | **LIVE (dengan Fallback)** | Memanggil API live untuk 1 foto demo; fallback JSON cache lokal bila Wi-Fi aula putus |
| Dasbor agregat K3 anonim ($\ge 10$ pekerja) di SQLite | **LIVE (Lokal)** | Menampilkan data agregat simulasi 20 pekerja anonim tanpa identitas individu |
| Integrasi notifikasi/SOP rotasi tugas ke sistem HR/logistik mitra | **ROADMAP** | Membutuhkan kemitraan B2B gudang/armada pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri melihat bagaimana pekerja shift malam gudang melapor *"baru tidur 4 jam dan mata sempat merem"* lewat *check-in* aman di area istirahat -> sistem seketika menolak saran peregangan, merekomendasikan rotasi tugas/istirahat aman, sementara di layar dasbor manajer K3, nama pekerja tidak pernah muncul (hanya metrik agregat gudang).

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2B K3 & ESG SaaS** yang disasar **pertama kali ke perusahaan logistik armada tetap, gudang e-commerce, dan pabrik manufaktur shift malam** yang memiliki SOP jeda K3 berbayar/rotasi tugas (harga asumsi: **`Rp 12.000 / pekerja aktif / bulan`** `[ASUMSI]`), sebelum merambah koperasi pengemudi atau program CSR perlindungan pekerja informal.
- **Unit Economics Jujur (per 1 Pekerja Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 25 hari kerja × 15 detik audio/hari = 6,25 menit (`gpt-4o-mini-transcribe` = `$0,01875`) + 2 foto evaluasi postur (`Gemini 3.5 Flash-Lite`: `~4.000 in, 1.000 out` = `$0,00370`) + 25 ringkasan panduan (`gpt-4o-mini`: `~15.000 in, 4.000 out` = `$0,00465`) = **`$0,0271 × Rp 18.392 ≈ Rp 498 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan:* **Rp 0 / bulan** (PWA Web Push & *pull-based check-in*; tidak memakai WhatsApp berbayar maupun Telegram Bot).
  - *Biaya Hosting, DB & Bandwidth:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.800 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Ahli K3 / Dokter Okupasi:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** `Rp 498 + Rp 0 + Rp 1.200 + Rp 1.800 + Rp 1.500` = **`Rp 4.998 / pekerja / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(12.000 − 498) / 12.000` = **`95,9%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* `(12.000 − 4.998) / 12.000` = **`58,4%`** `[ASUMSI]`.
  - *Catatan CAC & Churn:* Penjualan B2B per gudang/pabrik (50–500 pekerja sekali *closing*) menjaga CAC per pekerja rendah; kunci menekan *churn* adalah merancang insentif di tempat kerja agar pelaporan lelah tidak memotong gaji/bonus pekerja.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8.8** (keselamatan dan lingkungan kerja yang aman) dan **SDG 3.6** (pencegahan kecelakaan lalu lintas terkait kelelahan kerja).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat K3 fisik pekerja shift & armada logistik (mengacu konteks 57,95% pekerja informal BPS 2024 & risiko shift malam), termasuk memahami paradoks insentif ekonomi yang membuat pekerja enggan memakai DMS pengawas.
- **2. Inovasi & Kualitas Solusi (20%):** Desain *anti-surveillance* (agregat $\ge 10$ pekerja) dipadukan alur *pull-based* bebas distraksi berkendara serta audio peregangan lokal luring.
- **3. Rancangan Implementasi AI (20%):** Menggunakan model aktif `Gemini 3.5 Flash-Lite`, data suhu BMKG/lokal, dan mesin aturan kelelahan deterministik dengan batasan jujur terhadap foto beban 2D. *Yang harus dibuktikan ke juri:* pengujian protokol *stop-work* pada 50 skenario slang kelelahan oleh Sp.Ok/ahli K3.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Tanpa beban biaya WhatsApp berbayar, mempertahankan margin riil **`58,4%`** pada kurs BI aktual, dengan penyesuaian GTM ke gudang/pabrik formal yang memiliki SOP jeda K3 berbayar. *Yang harus dibuktikan:* wawancara 5–10 pekerja shift/kurir tentang kesediaan melapor jujur serta minat koordinator K3 gudang.
- **5. Potensi Dampak Transformasional (15%):** Menekan risiko *microsleep* dan cedera muskuloskeletal tanpa membeli sensor *wearable* mahal.
- **6. Kualitas Penyampaian & UX (10%):** Interaksi singkat 15 detik, tombol besar untuk area parkir/gudang, dan pemisahan jelas antara privasi pekerja dengan dasbor agregat manajemen.
