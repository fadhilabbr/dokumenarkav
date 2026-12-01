# HW-04 — RagaKerja AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/plan2/03_ide_health_wellbeing.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **RagaKerja AI**
- **Tagline:** *Asisten Manajemen Kelelahan, Hidrasi & Ergonomi Kerja untuk Pekerja Shift, Kurir Logistik, dan Pengemudi Daring*
- **Ringkasan:** **RagaKerja AI** adalah pendamping keselamatan dan kesehatan kerja (K3) harian berorientasi pekerja (*worker-first*) yang membantu kurir logistik, pengemudi ojek daring, dan pekerja gudang/pabrik shift mengendalikan risiko kelelahan akut (*fatigue*), *microsleep*, dehidrasi akibat paparan panas, serta nyeri punggung/leher akibat postur kerja statis atau angkat beban. Melalui *check-in* suara singkat 15 detik saat jeda istirahat atau sebelum mulai shift, mesin aturan K3 **deterministik** menghitung indeks utang tidur dan jam kerja kontinu untuk menjadwalkan jeda peregangan audio 3 menit di tempat aman, serta—melalui foto evaluasi postur opsional saat istirahat di gudang—memberikan koreksi ergonomi praktis tanpa menuntut pekerja menatap layar saat berkendara atau bekerja, serta menolak keras memberikan izin kerja lanjut ketika gejala bahaya kelelahan berat dilaporkan.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Badan Pusat Statistik mencatat **57,95% tenaga kerja Indonesia bekerja di sektor informal** `[TERVERIFIKASI: BPS Sakernas, Agustus 2024]`, yang mencakup jutaan pengemudi transportasi daring, kurir paket lepas, serta pekerja harian lapangan/shift tanpa pengawasan dokter perusahaan atau unit K3 aktif.
  - Skema insentif berbasis target harian (bonus poin per pengantaran atau lembur shift malam) mendorong banyak kurir dan pengemudi bekerja 10–14 jam per hari dengan waktu tidur terpotong, yang meningkatkan risiko *microsleep* di jalan raya, *heat exhaustion*, serta gangguan muskuloskeletal (*low back pain* dan nyeri servikal) `[HIPOTESIS LAPANGAN]`.
  - Program penyuluhan K3 konvensional umumnya hanya hadir di perusahaan manufaktur besar dalam bentuk poster statis di dinding gudang, hampir tidak pernah menyentuh pekerja gig dan kurir jalanan dalam ritme kerja menit demi menit.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kecelakaan akibat mengantuk (*microsleep*) dan keluhan nyeri punggung kronis sering dialami kurir, pengemudi daring, dan pekerja shift? → Karena mereka terus bekerja atau mengemudi melewati batas kelelahan fisik dan sering mengangkat/duduk dengan postur keliru berjam-jam.
  2. *Why 2:* Mengapa pekerja tidak berhenti sejenak atau melakukan peregangan? → Karena tekanan kejar target insentif dan ketiadaan sinyal pengingat jeda yang disesuaikan dengan kondisi tidur serta beban shift hari itu.
  3. *Why 3:* Mengapa mereka tidak mengecek kondisi kelelahan secara sadar sebelum lanjut jalan? → Karena kelelahan bersifat kumulatif dan menumpulkan persepsi diri; selain itu aplikasi pelacak kesehatan umum menuntut isi formulir rumit yang mengganggu waktu kerja.
  4. *Why 4:* Mengapa perusahaan/platform enggan memasang kamera pemantau wajah di helm atau dasbor? → Selain mahal secara perangkat keras (*Disability/Surveillance Dongle*), pekerja menolak pengawasan terus-menerus yang datanya bisa dipakai untuk memotong insentif atau sanksi (*penalti akun*).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat K3 ringan yang **dimiliki pekerja** (privat, bukan alat hukuman manajemen), berinteraksi suara cepat hanya saat berhenti aman, dan menerapkan aturan jeda kelelahan berbasis jam tidur serta ergonomi yang praktis.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Mas Agus (34 tahun), kurir pengantar paket di Surabaya yang mulai memuat barang pukul 06.30 WIB (mengangkat puluhan kardus hingga 15 kg) lalu mengendarai motor hingga pukul 18.30 WIB di bawah terik matahari, sering mengeluh pinggang kaku dan kantuk berat pada pukul 14.00–16.00 WIB.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Lina (40 tahun), koordinator K3/HRD di gudang logistik atau pabrik garmen skala menengah dengan 150 pekerja shift malam.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik RagaKerja AI |
|---|---|---|---|
| **Poster K3 di Gudang & Brosur Safety Briefing** | Murah sekali, mudah dipasang | Bersifat pasif, dilupakan begitu pekerja masuk rute jalan atau jam shift pukul 02.00 dini hari | Memberi jeda audio terpandu tepat di jendela kelelahan dan konteks postur spesifik pekerja |
| **Jam Pintar / Wearable Pelacak Tidur & Detak Jantung** | Data fisiologis kontinu | Harga perangkat Rp 500rb–3jt di luar jangkauan kurir/buruh harian; baterai & perawatan merepotkan | Tanpa perangkat keras tambahan (*no extra hardware*), cukup ponsel Android eksisting melalui suara 15 detik |
| **Kamera Pemantau Pengemudi (Driver Monitoring System / DMS)** | Deteksi kelopak mata real-time di kabin truk | Biaya pemasangan tinggi per kendaraan, tidak berlaku untuk sepeda motor kurir, memicu penolakan privasi pekerja | *Opt-in*, berbasis agensi pekerja (data kesehatan individu tidak dikirim ke atasan untuk sanksi), berjalan hanya saat kendaraan berhenti |
| **Kopi Sachet / Minuman Berenergi Instan** | Murah, mudah dibeli di warung | Hanya menutupi rasa kantuk sementara sambil memperparah dehidrasi dan lonjakan gula darah/jantung | Mengedukasi jeda hidrasi air mineral, *power nap* 15 menit yang aman, dan menolak menyarankan stimulan berlebih |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Check-in Pra-Shift 15 Detik (Suara / 3 Ketukan):** Pekerja menyebutkan atau mengetuk: jam tidur semalam, waktu mulai shift, serta keluhan ringan (mata berat, pinggang pegal, pusing).
  2. **Kalkulator Utang Tidur & Kelelahan Deterministik:** Mesin aturan K3 (bukan LLM) menghitung ambang waktu kerja kontinu dan kebutuhan hidrasi sesuai suhu/aktivitas, menjadwalkan notifikasi suara *micro-break* (saat berhenti istirahat, **terkunci tidak boleh dioperasikan saat laju GPS > 5 km/jam** sebagai pengaman keselamatan berkendara!).
  3. **Evaluasi Postur Angkat Beban / Duduk (Opsional di Gudang/Saat Berhenti):** Pekerja atau rekan shift memfoto satu kali postur kerja (misal posisi membungkuk angkat kardus atau posisi setang/jok motor saat diam) untuk mendapatkan umpan balik ergonomi visual sederhana.
  4. **Protokol Reject-by-Default Kelelahan Berat & Gejala Akut:** Jika pekerja melaporkan penglihatan ganda, nyaris tertidur saat jalan (*near-miss microsleep*), nyeri dada, atau kram panas berat, sistem **menolak memberi saran "lanjut kerja dengan peregangan"** dan langsung mengunci mode istirahat wajib (*power nap* / cari tempat teduh / hubungi kontak darurat keluarga atau klinik terdekat).
- **Prinsip HCAI, Etika Kerja & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** Seluruh antarmuka dan panduan suara menyatakan secara terbuka bahwa RagaKerja AI **bukan alat diagnosis medis dan bukan pengganti dokter okupasi, dokter umum, ataupun ahli K3 tersertifikasi**.
  - **Anti-Surveillance Worker Agency:** Data keluhan pribadi dan jam tidur pekerja adalah milik pekerja; perusahaan mitra K3 **hanya** menerima statistik agregat anonim tingkat gudang (misalnya "35% pekerja shift malam melapor nyeri punggung bawah — perlu alat bantu troli/kursi") sehingga sistem tidak dapat disalahgunakan untuk menghukum pekerja individu.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) `gpt-4o-mini-transcribe` untuk transkripsi cepat check-in suara 15 detik dalam bahasa santai/campur istilah lapangan; (b) `Gemini 2.0 Flash` (Vision) untuk menganalisis foto statis postur kerja (saat istirahat) menjadi 2–3 poin koreksi ergonomi terstruktur; (c) `gpt-4o-mini` untuk menyusun skrip panduan audio peregangan 3 menit yang santun dan ringkas.
  - *Deterministik:* (a) Mesin aturan kelelahan & hidrasi K3 (*sleep-debt + continuous shift hours + heat-break scheduler*); (b) Pengunci antarmuka berbasis kecepatan gerak (*motion lock* dari sensor kecepatan GPS browser jika tersedia & diizinkan, ditambah konfirmasi eksplisit "Saya sedang berhenti aman"); (c) Penjaga *red flag* medis darurat yang memutus saran peregangan dan langsung mengarahkan ke istirahat/IGD.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Klip suara 15 detik + (opsional) foto postur di gudang/saat parkir.
  2. *Titik Pertama & Redaksi:* Di perangkat pengguna, sistem memotong/menyarankan framing foto dari samping tanpa wajah (atau menerapkan sensor buram kepala berbasis bounding-box lokal sebelum unggah jika tersedia di peramban), lalu suara dan gambar dikirim via TLS ke backend dan diteruskan ke API cloud (`gpt-4o-mini-transcribe` / `Gemini 2.0 Flash`). *Kejujuran teknis:* jika foto wajah atau atribut identitas seragam perusahaan ikut terpotret saat tidak disensor, gambar tersebut melewati server penyedia API eksternal.
  3. *Consent & Pemisahan Data Perusahaan:* Persetujuan eksplisit berasal dari **pekerja itu sendiri**, dengan pilihan tegas bahwa perusahaan pembayar lisensi hanya melihat metrik agregat anonim (minimal kelompok $\ge 10$ pekerja agar tidak bisa di-reidentifikasi), bukan catatan kesehatan per nama.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Bahaya Pengoperasian Ponsel Saat Mengemudi:* Memicu notifikasi layar saat kurir mengendarai motor justru menciptakan bahaya kecelakaan baru! **Pencegahan:** Sistem memakai notifikasi pasif singkat yang **hanya membuka interaksi setelah pekerja mengonfirmasi sedang berhenti parkir aman** (plus deteksi kecepatan GPS bila izin lokasi diberikan; perlu dicatat bahwa Geolocation API browser di latar belakang terbatas pada iOS Safari, sehingga mekanisme inti bertumpu pada penandaan waktu istirahat yang sudah disepakati sebelum berangkat dan tombol "Sudah Berhenti Aman").
  - *Estimasi Beban Mekanis dari Foto 2D:* Kamera tunggal tidak bisa mengukur berat massa kardus (misalnya 5 kg vs 25 kg) atau riwayat herniasi nukleus pulposus (saraf terjepit) pekerja `[BELUM DIUJI]`. **Pencegahan:** Sistem menolak memberi izin angkat beban berat pada pekerja yang melapor nyeri menjalar ke kaki/kesemutan (*Reject-by-Default*: sarankan berhenti dan periksa ke dokter/fisioterapis), dan umpan balik ergonomi dibatasi pada prinsip postur netral umum (tekuk lutut bukan pinggang, dekatkan beban ke tubuh).
  - *Rencana Evaluasi Keselamatan:* Audit protokol oleh **dokter spesialis kedokteran okupasi (Sp.Ok) atau ahli K3 tersertifikasi** terhadap 50 skenario keluhan kelelahan (termasuk kasus *near-miss microsleep*, dehidrasi panas, dan bahasa slang pengemudi di lingkungan bising sintetis) serta 30 foto postur kerja sintetis untuk mengukur *precision*, *recall*, dan *confusion matrix* pemicuan *stop-work alert* maupun kesesuaian pedoman ergonomi (misal acuan REBA/RULA sederhana), termasuk **analisis kasus gagal (*false negative* kelelahan berat)** `[TARGET]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Check-in Suara Pra-Shift (15 detik):* Unggah audio & jaringan (350 ms p50 / 1.000 ms p95) + STT `gpt-4o-mini-transcribe` (550 ms / 1.300 ms) + aturan kelelahan deterministik (5 ms / 15 ms) + penyusunan panduan & TTS lokal/cloud (600 ms / 1.450 ms) = **Total 1.505 ms p50 (~1,5 detik) / 3.765 ms p95 (~3,8 detik)**.
  - *Jalur Foto Postur Opsional (saat berhenti):* Unggah + jaringan (500 ms p50 / 1.400 ms p95) + VLM `Gemini 2.0 Flash` (1.100 ms / 2.600 ms) + render koreksi ergonomi (150 ms / 350 ms) = **Total 1.750 ms p50 (~1,8 detik) / 4.350 ms p95 (~4,4 detik)**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 2.0 Flash`: ~$0,15 / 1M input, ~$0,60 / 1M output; `gpt-4o-mini`: $0,15 / 1M input, $0,60 / 1M output; `gpt-4o-mini-transcribe`: ~$0,003/menit. Diverifikasi per 2026-12-01.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA *check-in* pra-shift 15 detik (input tombol/suara) + mesin skor kelelahan deterministik | **LIVE** | Kalkulasi aturan jam tidur + durasi kerja berjalan lokal & instan |
| Gerbang pengaman "Sudah Berhenti Aman" + panduan audio peregangan 3 menit | **LIVE** | Audio peregangan lokal/TTS + pemblokir keras saat gejala *microsleep*/nyeri dada |
| Analisis foto postur angkat beban/duduk via `Gemini 2.0 Flash` | **LIVE (dengan Fallback)** | Memanggil API live untuk 1 foto demo; fallback JSON cache lokal bila jaringan aula lambat |
| Dasbor agregat K3 anonim (untuk koordinator gudang/komunitas kurir) | **LIVE (Lokal)** | Menampilkan data agregat simulasi 20 pekerja anonim di SQLite lokal |
| Integrasi notifikasi ke aplikasi mitra logistik/ojol pihak ketiga | **ROADMAP** | Membutuhkan kemitraan API B2B perusahaan logistik pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri menyaksikan perbedaan tegas dari aplikasi kesehatan korporat: seorang penguji memerankan kurir yang hanya tidur 4 jam dan melapor "mata sempat merem sebentar di lampu merah", lalu sistem langsung menolak menyarankan peregangan atau kopi, mengunci mode *Mandatory Rest* dengan panduan cari tempat aman, sementara di sisi dasbor gudang, data pribadi kurir tetap tersembunyi di balik statistik agregat.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2B K3 & ESG SaaS** kepada perusahaan logistik/ekspedisi, pabrik manufaktur shift malam, koperasi pengemudi, atau program perlindungan pekerja informal (misal bundel manfaat kepesertaan/CSR BPJS Ketenagakerjaan/asuransi kecelakaan mikro). Asumsi harga: **Rp 12.000 per pekerja aktif per bulan** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Pekerja Aktif / Bulan, kurs Rp 16.000/USD):**
  - *Biaya Inferensi AI:* 25 hari kerja × 15 detik audio/hari = 6,25 menit (`gpt-4o-mini-transcribe` = $0,01875) + 2 foto evaluasi postur (`Gemini 2.0 Flash`: ~4.000 in, 1.000 out = $0,0012) + 25 ringkasan/panduan harian (`gpt-4o-mini`: ~15.000 in, 4.000 out = $0,00465) = $0,0246 ≈ **Rp 394 / bulan**.
  - *Biaya Kanal Pesan:* **Rp 0 / bulan** karena pengingat jeda menggunakan notifikasi PWA / Web Push / Telegram Bot gratis (tanpa WhatsApp Cloud API berbayar).
  - *Biaya Hosting, Penyimpanan & Bandwidth:* **Rp 1.200 / bulan** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **Rp 1.800 / bulan** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Ahli K3 / Dokter Okupasi:* **Rp 1.500 / bulan** `[ASUMSI]`.
  - **Total COGS Lengkap:** Rp 394 + Rp 0 + Rp 1.200 + Rp 1.800 + Rp 1.500 = **Rp 4.894 / pekerja / bulan**.
  - **Perbandingan Margin:** *AI Inference Cost Margin* = (12.000 − 394) / 12.000 = **96,7%**, sedangkan **Margin Kotor Sebenarnya (*Real Gross Margin*)** = (12.000 − 4.894) / 12.000 = **59,2%**.
  - *Catatan CAC & Churn:* Penjualan B2B per gudang/perusahaan (sekali *closing* mencakup 50–500 pekerja) menjaga CAC per pekerja rendah; risiko *churn* utama adalah pekerja lapangan mematikan notifikasi bila dirasa mengganggu target, yang dimitigasi dengan desain *worker-first* dan jeda singkat 3 menit.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8.8** (melindungi hak keselamatan kerja dan lingkungan kerja yang aman bagi pekerja termasuk pekerja informal/berisiko tinggi) dan **SDG 3.6** (berkontribusi menekan potensi kecelakaan lalu lintas terkait kelelahan kerja).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat kelompok pekerja gig/shift (bagian dari 57,95% tenaga kerja informal Indonesia, BPS 2024) yang nyaris luput dari inovasi kesehatan digital selain urusan keuangan.
- **2. Inovasi & Kualitas Solusi (20%):** Mekanisme *anti-surveillance* (pekerja pegang kendali data pribadi, manajemen hanya terima agregat) plus pengunci keamanan berkendara membedakannya dari *fleet tracking* biasa.
- **3. Rancangan Implementasi AI (20%):** Mesin aturan kelelahan & hidrasi tetap deterministik, sementara multimodal dipakai terukur untuk suara cepat dan evaluasi postur saat istirahat. *Yang harus dibuktikan ke juri:* kepastian sistem menolak menstimulasi pekerja yang mengalami gejala *near-miss microsleep*.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Tanpa beban WhatsApp berbayar, margin kotor riil (59,2%) tetap sehat bahkan setelah memasukkan biaya validasi K3 dan operasional B2B. *Yang harus dibuktikan:* argumen penghematan klaim cedera/absensi bagi perusahaan logistik atau asuransi.
- **5. Potensi Dampak Transformasional (15%):** Mampu menyasar jutaan pekerja lapangan di sektor transportasi, logistik, dan manufaktur. *Yang harus dibuktikan:* uji terima pengguna dengan kurir/pekerja shift nyata pasca-hackathon.
- **6. Kualitas Penyampaian & UX (10%):** Interaksi ultra-singkat 15 detik, ukuran tombol besar untuk dipakai di parkiran, dan demonstrasi audio peregangan yang mudah diikuti audiens.
