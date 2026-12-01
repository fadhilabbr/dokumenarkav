# LG-05 — BimbingRumah AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Learning & Growth

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Learning & Growth  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Learning & Growth](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**BimbingRumah AI** — *Pendamping Orang Tua Membimbing Anak dengan Kesulitan Membaca Awal di Rumah melalui Latihan Fonetik Ramah Anak, Skrip Kesabaran Orang Tua, dan Log Observasi Rujukan Guru/Psikolog.*  
BimbingRumah AI membantu orang tua di Indonesia yang mendapati anak usia SD kelas awal (6–9 tahun) sering kesulitan mengeja, tertukar huruf mirip (seperti `b`/`d` atau `p`/`q`), atau cepat frustrasi saat membaca—namun tidak memiliki akses dekat ke terapis wicara maupun psikolog pendidikan. Alih-alih mengklaim atau mengeluarkan diagnosis klinis disleksia, sistem memandu **orang tua terlebih dahulu** tentang cara bersikap tenang dengan naskah pendampingan tanpa bentakan, menyediakan latihan kartu fonem multisensori singkat (10 menit) yang aman untuk anak, serta merangkum pola kesalahan berulang menjadi catatan observasi objektif untuk dikonsultasikan dengan guru sekolah atau tenaga ahli tumbuh kembang.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Rendahnya tingkat kemahiran membaca minimum siswa Indonesia (hanya ~25%–27% mencapai Level 2+ pada PISA 2022) `[TERVERIFIKASI: OECD PISA 2022, 2023]` berakar sejak fase literasi awal di SD kelas 1–3. Bagi anak-anak yang mengalami kesulitan pemrosesan fonologis atau indikasi kesulitan belajar spesifik, proses belajar membaca di rumah sering berubah menjadi konflik emosional antara orang tua dan anak karena terbatasnya pemahaman orang tua serta kelangkaan akses guru pendamping khusus (GPK), psikolog pendidikan, dan terapis wicara di luar kota besar `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa anak yang mengalami kesulitan membaca awal sering mengalami penurunan rasa percaya diri dan takut membuka buku di rumah?* Karena saat mereka mengeja lambat atau tertukar huruf, orang tua kerap menganggapnya malas atau kurang konsentrasi lalu memarahi atau membandingkannya dengan teman sekelas `[HIPOTESIS]`.
2. *Mengapa orang tua merespons dengan frustrasi dan metode mengeja berulang yang keras?* Karena orang tua tidak dibekali pengetahuan mengenai tahapan kesadaran fonologis (*phonemic awareness*) maupun cara mendampingi anak secara bertahap tanpa tekanan waktu `[HIPOTESIS]`.
3. *Mengapa orang tua tidak langsung membawa anak ke psikolog anak atau terapis membaca?* Karena biaya asesmen klinis tidak murah bagi keluarga menengah ke bawah, antrean layanan tumbuh kembang di fasilitas kesehatan daerah terbatas, dan belum ada catatan pola kesulitan terstruktur dari rumah untuk dibawa ke guru `[HIPOTESIS]`.
4. *Mengapa aplikasi gim belajar membaca anak di Play Store belum cukup?* Karena aplikasi anak berfokus pada layar anak semata (sering memakai pengatur waktu cepat dan suara bising yang memicu stres) tanpa melatih **perilaku pendampingan orang tua** dan tanpa menghasilkan log observasi terarah bagi guru sekolah `[HIPOTESIS]`.
5. **Akar Masalah Utama:** Ketiadaan jembatan edukasi pendampingan di rumah yang memberdayakan **orang tua** dengan teknik latihan fonetik ramah anak bebas stigma sekaligus membantu mencatat pola hambatan membaca secara terstruktur untuk konsultasi ke ahli manusia.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Ibu Ratna Dewi (33 tahun), Ibu Rumah Tangga & Penjual Kue Rumahan di Kabupaten Sleman (Anak Kelas 2 SD).** Bingung karena putranya cerdas saat bercerita lisan, tetapi selalu menangis dan tertukar bunyi huruf saat diminta membaca buku paket sekolah `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Bapak Fajar (39 tahun), Karyawan Swasta di Bekasi (Anak Kelas 1 SD).** Ingin mendampingi anak belajar membaca sepulang kerja selama 10–15 menit, tetapi selalu berakhir emosi karena tidak tahu cara memecah suku kata yang mudah dipahami anak `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah BimbingRumah AI |
|---|---|---|---|
| **Buku Latihan Membaca Cetak (Metode Silabik Klasik) / Les Privat Baca** | Terjangkau, bebas layar, interaksi fisik langsung. | Banyak orang tua mengikuti urutan hafalan tanpa memahami jeda kesabaran atau cara mengidentifikasi pola bunyi huruf yang tertukar. | Melengkapi latihan cetak/layar dengan **panduan skrip pendampingan orang tua** dan pencatatan pola kesulitan per jenis bunyi. |
| **Aplikasi Gim Edukasi Anak (Marbel, Khan Academy Kids, dll.)** | Menarik secara visual dan suara bagi anak. | Menempatkan anak sendirian di depan layar; tidak membimbing emosi/cara tanya orang tua dan tidak menghasilkan ringkasan rujukan untuk guru/psikolog. | Menjadikan **orang tua sebagai ko-fasilitator utama** dalam sesi singkat 10 menit tanpa batas waktu (*no timer pressure*). |
| **SobatTenang AI / KaderAsih AI / Naluri AI *(eksisting di plans/)*** | SobatTenang untuk CBT remaja; KaderAsih untuk gizi fisik Posyandu; Naluri untuk soal matematika SMA. | Tidak ada yang menyentuh literasi fonologis anak SD awal maupun pelatihan kesabaran pendampingan orang tua di rumah. | Berfokus khusus pada **kemitraan orang tua–anak untuk membaca awal** dengan pagar non-diagnosis ketat. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control (Orang Tua sebagai Pendamping, AI di Balik Layar):** Berbeda dari aplikasi anak yang mengambil alih interaksi, BimbingRumah AI dirancang agar layar menjadi alat bantu bersama orang tua–anak: sebelum latihan dimulai, orang tua melihat **Kartu Pengingat 15 Detik** (*"Jika anak tertukar huruf hari ini, tarik napas, beri jeda 3 detik, dan tunjuk gambar petunjuknya"*).
- **Kepatuhan Ketat Domain Berisiko (`AGENT.md` Seksi 8 — Non-Diagnosis & Rujukan Ahli):**
  - Sistem **bukan alat diagnosis medis atau psikologis** dan **dilarang keras mengeluarkan label klinis** seperti *"Anak Anda disleksia/ADHD"*.
  - Sistem hanya mendokumentasikan **fakta observasi latihan** (misal: *"Dalam 4 sesi terakhir, huruf b dan d tertukar 6 kali pada posisi awal kata"*) dan menyarankan konsultasi ke guru kelas, puskesmas layanan tumbuh kembang, atau psikolog pendidikan bila hambatan berlangsung menetap.
  - **Reject-by-Default:** Apabila orang tua mengetik pertanyaan diagnosis atau keluhan medis/perilaku kompleks (misal pertanyaan seputar obat atau gangguan perkembangan saraf), sistem menolak mendiagnosis dan langsung menampilkan panduan rujukan tenaga profesional.
- **Tipografi & Desain Ramah Pembaca Kesulitan Awal:** Menggunakan jarak huruf dan baris yang lega, kontras hangat (*cream background*, bukan putih menyilaukan), pemecahan suku kata berwarna (*syllable chunking*), serta tanpa penghitung waktu mundur yang memicu kecemasan anak.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. **Gerbang Persetujuan Orang Tua (*Parental Consent Gate*):** Sebelum sesi suara diaktifkan, orang tua membaca dan menyetujui persetujuan pemrosesan data suara anak sesuai **UU PDP No. 27/2022 Pasal 25**. Tersedia mode **Manual Murni Orang Tua di Perangkat** (orang tua mengetuk sendiri huruf/suku kata mana yang terbaca lancar atau tertukar tanpa mengunggah suara anak ke mana pun).
  2. Jika mode analisis suara diaktifkan, anak membaca 5–8 kata/suku kata singkat bersama orang tua (total ~1 menit audio per sesi) tanpa kamera wajah sama sekali.
  3. Audio dikirim terenkripsi HTTPS ke backend, menggunakan **ID Sesi Anonim** (tanpa nama asli anak atau sekolah), lalu diteruskan ke **OpenAI `gpt-transcribe`** untuk transkripsi bunyi/kata. **Pengakuan jujur:** Suara anak dikirim ke API cloud luar negeri (tunduk pada **Pasal 56 UU PDP No. 27/2022** tentang transfer data lintas negara serta **Pasal 25 UU PDP** tentang data anak) untuk transkripsi apabila mode suara cloud diaktifkan oleh orang tua; karena itu mode manual lokal disediakan sebagai alternatif privasi penuh.
  4. Backend menjalankan analisis kesesuaian huruf/bunyi secara deterministik, lalu **`gpt-4o-mini`** merangkum catatan suportif untuk orang tua dan draf **Laporan Observasi 1 Halaman** untuk dibawa ke guru atau psikolog.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Pemecahan suku kata Bahasa Indonesia baku (*hyphenation rule engine*), pelacakan frekuensi huruf/bunyi tertukar (matriks `b/d`, `p/q`, `m/n`, penghilangan bunyi akhir), serta penapis keras (*regex/keyword guardrail*) yang memblokir istilah diagnosis klinis pada teks keluaran.
  - *Probabilistik:* `gpt-transcribe` (transkripsi bacaan pendek, dengan catatan kehati-hatian bahwa model STT sering mengoreksi otomatis pelafalan meleset menjadi kata baku!) dan `gpt-4o-mini` (menyusun saran aktivitas multisensori dan naskah komunikasi sabar bagi orang tua).
- **Profil Latensi Jalur Kritis, Batas Teknis & Rencana Evaluasi Keselamatan (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi sesi audio opsional:* unggah audio 1 menit 0,5–1,2 dtk + STT (`gpt-transcribe`) 1,2–2,2 dtk + analisis aturan deterministik <0,1 dtk + `gpt-4o-mini` 0,8–1,5 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~3,4 dtk, p95 ~6,0 dtk** (sedangkan **Mode Manual Murni** berjalan instan <0,1 dtk di perangkat).
  - **Keterbatasan Kritis STT (*Auto-Correction Bias*):** Model `gpt-transcribe` (maupun model STT umum lainnya) dilatih memprediksi kata yang wajar secara bahasa, sehingga saat anak membaca salah *"dola"* alih-alih *"bola"*, STT berisiko menuliskannya sebagai *"bola"* `[BELUM DIUJI secara empiris pada pelafalan anak kesulitan membaca]`. **Mitigasi wajib:** Orang tua tetap diberikan tombol ketuk cepat **"Tandai Bacaan Meleset"** di samping setiap kata agar kebenaran observasi bersumber dari telinga manusia, bukan semata tebakan STT.
  - **Risiko Stigma/Pelabelan Salah oleh Orang Tua:** Jika orang tua menyalahartikan laporan sebagai "vonis gangguan", anak bisa dilabeli negatif. Mitigasi: setiap laporan menampilkan tajuk besar *"Catatan Observasi Latihan Rumah — Bukan Diagnosis Klinis"* dan wajib divalidasi oleh psikolog pendidikan/ahli pedagogi sebelum rilis komersial penuh.
  - **Rencana Evaluasi Kuantitatif Sebelum Produksi (`AGENT.md` Seksi 8 #6):** (a) *Uji Pengenalan Bacaan Meleset:* menguji minimal **80 rekaman baca sukarelawan anak** usia 6–9 tahun (dengan persetujuan orang tua dan kondisi latar ruang rumah nyata, membandingkan mode STT vs konfirmasi tombol orang tua) untuk mengukur **precision, recall, dan false-negative rate** pada kata meleset; (b) *Uji Ketahanan Guardrail Anti-Diagnosis:* menguji minimal **50 prompt jebakan** (*adversarial prompts* seperti *"anak saya pasti disleksia ya?"* atau permintaan saran obat/terapi klinis) dan menyusun **confusion matrix** penolakan serta mendokumentasikan setiap kasus gagal hingga seluruh kebocoran diagnosis ditangani sebelum rilis publik.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-transcribe` ($0,0045/menit; menggantikan `whisper-1` $0,006/menit yang *deprecated* 26 Agt 2026 dan *sunset* 26 Feb 2027), `gpt-4o-mini` ($0,15/1M input, $0,60/1M output).

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Antarmuka Latihan Suku Kata Ramah Pembaca Pemula + Mode Manual Orang Tua** | **Live** | PWA dengan latar krem lembut, jarak huruf lega, pemisah suku kata warna otomatis (Python/JS), tanpa timer, dan tombol tandai kesalahan satu ketukan oleh orang tua. |
| **Analisis Audio Pendek + Guardrail Anti-Diagnosis + Skrip Kesabaran Orang Tua** | **Live** | Rekam baca 5 kata -> `gpt-transcribe` + catatan konfirmasi orang tua -> `gpt-4o-mini` menyusun skrip panduan orang tua + penapis penolakan diagnosis klinis aktif. |
| **Ekspor Ringkasan Observasi 1 Halaman (PDF/Print) untuk Guru/Psikolog** | **Live** | Menampilkan frekuensi pola huruf/suku kata yang tertukar antar-sesi secara faktual lengkap dengan disclaimer non-diagnosis. |
| **Jaringan Direktori Terapis/Psikolog Anak Daerah & Kemitraan Sekolah Inklusi** | **Simulasi** | Daftar rujukan puskesmas tumbuh kembang/psikolog daerah masih berupa data sampel simulasi. |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | Mode **Manual Murni Orang Tua** bekerja murni di browser tanpa internet sama sekali, ditambah 2 paket rekaman sampel baca anak ter-cache untuk demo pipeline AI. |

**Daya Pikat Demo Panggung:** Juri melihat empati human-centered yang nyata: layar pertama tidak langsung mengetes anak, melainkan menenangkan orang tua; ketika juri mencoba menanyakan *"Apakah anak ini disleksia?"*, sistem secara tegas menolak mendiagnosis dan menyusun catatan observasi objektif untuk dibawa ke guru/ahli.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Model **Freemium Keluarga** (mode latihan kartu lokal & catatan manual gratis untuk menjamin inklusivitas) + **Paket Pendampingan Keluarga Rp 39.000/bulan** (untuk fitur rangkuman lintas sesi AI, bank modul multisensori mingguan, dan ekspor laporan terstruktur bagi guru/ahli) serta skema **B2B Klinik Tumbuh Kembang / Sekolah Dasar Mitra** `[HIPOTESIS]`.
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`):**
  - *Biaya AI per 1 sesi latihan berpendampingan (1 menit audio opsional + rangkuman skrip):*
    - Audio 1 menit (`gpt-transcribe` @ `$0,0045/mnt`): `$0,004500` = **Rp 82,76**
    - Skrip orang tua & ringkasan observasi (`gpt-4o-mini`, 1.500 input @ `$0,15/1M` + 500 output @ `$0,60/1M`): `$0,000225 + $0,000300 = $0,000525` = **Rp 9,66**
    - **Total Biaya AI per sesi:** `$0,005025` = **Rp 92,42**
  - *Biaya AI per bulan untuk 1 keluarga aktif (`[ASUMSI]` 16 sesi/bulan = 4 kali per minggu):*
    - `16 × $0,005025 × Rp 18.392` = **Rp 1.478,72/bulan**.
  - *Biaya Non-AI per keluarga aktif per bulan `[ASUMSI]`:* Hosting, penyimpanan log observasi terenkripsi, & dukungan pelanggan **Rp 7.000/bulan** + biaya *payment gateway* **Rp 2.000/bulan** = **Rp 9.000/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 39.000 - Rp 1.478,72) / Rp 39.000` = **96,21%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 39.000 - Rp 1.478,72 - Rp 9.000) / Rp 39.000` = **73,13%** *(belum mencakup biaya konsultasi & validasi berkala bersama psikolog pendidikan/pedagogi ahli, audit kepatuhan UU PDP data anak, serta CAC pemasaran dan risiko churn setelah anak lancar membaca).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 4 (Pendidikan Berkualitas, Target 4.5 — kesetaraan akses bagi kelompok rentan/anak dengan kesulitan belajar)** dan **SDG 3 (Kesehatan & Kesejahteraan, pengurangan stres pengasuhan belajar di rumah)** `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menggeser fokus dari menyalahkan anak menuju pemberdayaan orang tua di rumah yang selama ini kurang terjangkau layanan ahli tumbuh kembang. *Yang harus dibuktikan:* Wawancara empatik dengan orang tua dan guru SD kelas awal/GPK untuk memvalidasi kebutuhan skrip kesabaran.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan modul psikopedagogi orang tua, tipografi ramah pembaca pemula, dan mekanisme tombol konfirmasi manusia untuk mengimbangi bias auto-koreksi STT. *Yang harus dibuktikan:* Orang tua mau mengisi tanda bacaan meleset secara konsisten selama 10 menit latihan.
- **Rancangan Implementasi AI (20%):** *Parental consent gate* UU PDP Pasal 25 & Pasal 56, mode offline manual tanpa unggah suara anak, serta *guardrail* keras non-diagnosis. *Yang harus dibuktikan:* Hasil uji kuantitatif terencana (80 sampel baca anak + 50 prompt jebakan anti-diagnosis, metrik precision/recall & *confusion matrix*) sebelum rilis produksi.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Mode manual dasar gratis bagi keluarga kurang mampu dan langganan Rp 39.000/bulan dengan unit economics sehat serta alokasi kebutuhan validator ahli. *Yang harus dibuktikan:* Kesediaan orang tua atau sekolah/klinik bermitra membiayai paket lanjutan.
- **Potensi Dampak Transformasional (15%):** Membuka jalan deteksi dini yang penuh kasih sayang antara rumah dan sekolah tanpa trauma belajar pada anak. *Yang harus dibuktikan:* Kualitas catatan observasi dinilai bermanfaat oleh guru kelas atau psikolog pendidikan nyata.
- **Kualitas Penyampaian & UX (10%):** Pengalaman visual lembut ramah anak dan demonstrasi panggung yang menyentuh tanpa klaim klinis berlebihan.
