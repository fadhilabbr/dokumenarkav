# EKSPLORASI SUBTEMA 2: HEALTH & WELLBEING — HACKVIDIA 11.0 ITB
## Analisis Celah Eksisting, Standar Keselamatan Klinis HCAI, dan 5 Ide Solusi Baru yang Orisinal & Membumi di Indonesia

**Dokumen:** `plan2/03_ide_health_wellbeing.md`  
**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema Sentral:** *"Human-Centered Engineering in the AI Era"*  
**Standar Kepatuhan:** `AGENT.md` (Khususnya Seksi 2, 4, 5, 6, 7, 8, 9, 10, dan Checklist Seksi 12)  
**Tanggal Verifikasi Model, Harga & Data:** 2026-12-01  
**Kurs Acuan Konservatif:** USD 1 = Rp 16.000 `[ASUMSI: perlu pengecekan kurs BI aktual saat implementasi]`

---

## BAGIAN A: ANALISIS SUBTEMA HEALTH & WELLBEING DALAM KONTEKS HCAI HACKVIDIA 11.0

### A.1 Posisi Strategis Health & Wellbeing dalam Tema *"Human-Centered Engineering in the AI Era"*
Subtema **Health & Wellbeing** merupakan salah satu arena paling bernilai empati sekaligus paling berisiko tinggi dalam Hackvidia 11.0 ITB. Di Indonesia, tantangan kesehatan tidak semata-mata kekurangan dokter atau peralatan canggih di rumah sakit rujukan tersier, melainkan **kesenjangan literasi, keterlambatan deteksi tanda bahaya di rumah, jarak geografis ke fasilitas kesehatan tingkat pertama (FKTP), serta beban ekonomi biaya tidak langsung** bagi keluarga pekerja informal.

Dalam kerangka **Human-Centered Artificial Intelligence (HCAI)** (Shneiderman & Norman), rekayasa sistem kesehatan harus berdiri di kuadran **Otomasi Mesin Terarah Tinggi + Kendali Manusia Tinggi (*High Machine Automation + High Human Control*)**. AI dilarang keras mengambil peran sebagai "dokter otonom" atau *black-box diagnostician*. Sebaliknya, AI bertugas menurunkan beban kognitif (merangkum catatan medis rumit, memantau pola keluhan harian, memandu gerakan rehabilitasi, atau menandai anomali lingkungan fisik yang tampak) sambil menjaga **keputusan klinis, otorisasi medis, dan intervensi darurat tetap di tangan tenaga kesehatan (nakes) atau pengguna yang teredukasi**.

### A.2 Batas Etis, Hukum, dan Keselamatan Klinis Wajib (`AGENT.md` Seksi 8)
Berbeda dengan aplikasi produktivitas biasa, kegagalan pada domain kesehatan (*false negative* yang menunda pasien ke IGD, atau *false positive* yang memicu saran pengobatan keliru) dapat berakibat kecacatan permanen atau kematian. Oleh karena itu, seluruh ide dalam dokumen ini terikat pada 7 pagar rekayasa wajib dari `AGENT.md` Seksi 8:
1. **Non-Diagnosis Eksplisit:** Setiap sistem wajib menyatakan secara terbuka di antarmuka dan alur suara bahwa sistem **bukan alat diagnosis medis, bukan pengganti dokter/bidan/fisioterapis, dan tidak berwenang meresepkan atau mengubah dosis obat**.
2. **Reject-by-Default (Menolak dan Merujuk sebagai Jalur Utama):** Saat citra buram, input bertentangan, atau muncul gejala bahaya (*red flag*), sistem tidak menebak atau menenangkan pengguna secara semu, melainkan menolak menyimpulkan dan langsung menampilkan jalur rujukan ke tenaga kesehatan/fasilitas darurat terdekat.
3. **Larangan Menampilkan Skor Keyakinan Model sebagai Kepastian:** Sistem tidak boleh mencetak label seperti "99% aman" atau "95% sehat" karena skor probabilistik LLM/VLM tidak terkalibrasi secara klinis.
4. **Sumber Kebenaran Terverifikasi Manusia (*Human-Verified Source of Truth*):** Data dasar pasien (rencana perawatan, jadwal kontrol, rentang gerak aman, atau riwayat kehamilan dari Buku KIA) dikonfirmasi oleh nakes atau pendamping manusia saat *onboarding*, bukan semata-mata mengandalkan OCR mentah berulang kali.
5. **Kebutuhan Validator Klinis Ahli:** Aturan triase, protokol tanda bahaya, dan daftar tilik klinis wajib ditinjau oleh validator ahli (dokter, bidan, perawat, fisioterapis, atau ahli K3) sebelum uji lapangan. Selama belum diaudit klinis, statusnya ditulis jujur sebagai `[BELUM DIUJI SECARA KLINIS]` dan rencana validasi.
6. **Penanganan Mode Kegagalan Berbahaya:** Setiap ide memetakan mode kegagalan spesifik (misalnya *false reassurance* pada preeklamsia, salah baca angka lab, cedera gerak pasca-stroke, *microsleep* kurir, atau salah kira jentik DBD) lengkap dengan mekanisme pencegahannya.
7. **Kepatuhan Data Pribadi Kesehatan (UU PDP No. 27 Tahun 2022):** Data kesehatan tergolong **data pribadi spesifik** berdasarkan UU PDP No. 27/2022 yang menuntut persetujuan eksplisit (*explicit consent*) dari subjek data (termasuk ibu, lansia, atau pasien yang didampingi keluarganya), minimisasi data, serta transparansi pemrosesan pihak ketiga lintas negara (*Data Flow Trace* jujur).

### A.3 Pemetaan Portofolio Eksisting & Analisis Celah (*Whitespace Gap Analysis*)
Untuk memastikan tidak ada duplikasi atau tumpang tindih dengan **12 ide eksisting di `plans/`**, berikut pemetaan batas cakupan portofolio yang sudah ada beserta celah nyata Health & Wellbeing yang masih kosong:

| Ide Eksisting di `plans/` | Subtema | Fokus Spesifik Eksisting (DILARANG DITIRU) | Celah Kesehatan & Kesejahteraan yang Masih Kosong |
|---|---|---|---|
| **SobatTenang AI** | Health & Wellbeing | Pertolongan pertama psikososial, CBT ringan remaja/mahasiswa, deteksi krisis bunuh diri | Kesehatan fisik maternal/nifas, literasi medis pasca-rawat inap, rehabilitasi fisik, K3 pekerja, kesehatan lingkungan rumah |
| **PanduGula AI** | Health & Wellbeing | Dekonstruksi glikemik foto piring warteg & substitusi makanan untuk pencegahan diabetes | Intervensi non-nutrisi: keselamatan kehamilan/nifas, pemahaman resume medis & pra-operasi, fisioterapi, K3, vektor penyakit |
| **MedisAsih AI** | Daily Living | Kepatuhan minum obat rutin (polifarmasi tablet/blister) lansia via voice note WA & keluarga perantau | Pemahaman instruksi pulang rawat inap non-obat (perawatan luka, puasa pra-operasi, masa berlaku rujukan), fisioterapi aktif |
| **KaderAsih AI** | Community Impact | Pengukuran panjang badan balita (ArUco) & resep MPASI oleh kader Posyandu untuk stunting | Pemantauan tanda bahaya ibu hamil risiko tinggi & nifas 42 hari di rumah, serta inspeksi sarang nyamuk DBD & pemicu ISPA di rumah |
| **SuaraWarga AI** | Inclusive Access | Penerjemah dokumen birokrasi publik (IKD, bansos, kelurahan) & anti-calo bagi warga minim literasi | Penerjemahan resume pulang rumah sakit, hasil lab klinis, dan instruksi persiapan pra-operasi berbasis validasi perawat |
| **TuliSapa AI** | Inclusive Access | Kios komunikasi kartu visual/isyarat bagi warga Tuli di loket layanan publik | Pemanduan pose gerak rehabilitasi pasien pasca-stroke/cedera muskuloskeletal oleh fisioterapis |
| **WargaSiaga AI** | Community Impact | Peringatan dini banjir RT/RW (foto mistar air sungai) & triase evakuasi rumah rentan | Pencegahan penyakit lingkungan dalam rumah tangga sehari-hari (ISPA balita & vektor DBD) |
| **SakuSobat, NetraFin, Naluri, TerampilVokasi, PasarLokal** | Daily Living, Inclusive, Learning, Community | Arus kas warung, transaksi tunanetra QRIS, PR sokratik siswa, video kompetensi SMK, harga/stok pasar basah | Keselamatan kerja fisik (K3), pencegahan kelelahan/*microsleep*, dan ergonomi kurir/pengemudi/buruh shift |

Dari celah kosong tersebut, dirumuskan **5 ide solusi baru** yang berdiri di ruang masalah berbeda satu sama lain, tidak bersinggungan dengan 12 ide eksisting, dan layak dibangun sebagai inti prototipe pada sprint 24 jam Hackvidia 11.0:
1. **BundaJaga AI** — Pendamping pemantauan tanda bahaya kehamilan risiko tinggi & masa nifas 42 hari berbasis Buku KIA.
2. **PulihSadar AI** — Penerjemah resume pulang rawat inap, daftar tilik persiapan pra-operasi, dan pemantau luka/rujukan klinis pasca-perawatan.
3. **GerakPulih AI** — Pendamping latihan fisioterapi mandiri di rumah pasca-stroke dan cedera sendi berbasis pelacakan pose *on-device* dengan batas keamanan terapis.
4. **RagaKerja AI** — Asisten pencegahan kelelahan berbahaya (*fatigue*), hidrasi, dan ergonomi kerja untuk pekerja shift, kurir logistik, dan pengemudi daring.
5. **UdaraRumah AI** — Inspektor risiko lingkungan rumah tangga (ventilasi, paparan asap, kelembapan, dan penampungan air) untuk pencegahan ISPA balita dan DBD.

---

## BAGIAN B: 5 IDE SOLUSI BARU SUBTEMA HEALTH & WELLBEING

---

### IDE 1: BundaJaga AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **BundaJaga AI**
- **Tagline:** *Pendamping Pemantauan Tanda Bahaya Kehamilan Risiko Tinggi & Masa Nifas 42 Hari Berbasis Buku KIA untuk Ibu dan Bidan Desa*
- **Ringkasan:** **BundaJaga AI** adalah sistem pendamping keselamatan maternal berbasis web ringan dan pengingat selektif WhatsApp yang membantu ibu hamil risiko tinggi, ibu pasca-persalinan (masa nifas 42 hari), serta suami/keluarga memantau tanda bahaya kebidanan secara terstruktur berdasarkan catatan Buku KIA (Buku Pink) yang telah dikonfirmasi bidan saat kunjungan awal. Alih-alih memberikan nasihat medis otonom, sistem memadukan ekstraksi catatan kunjungan ANC (Antenatal Care) dari foto Buku KIA dengan mesin aturan klinis **deterministik** standar Kemenkes untuk menyaring keluhan harian (seperti nyeri ulu hati, pandangan kabur, bengkak mendadak, demam nifas, atau perdarahan berlebih), membunyikan peringatan dini untuk kepatuhan konsumsi Tablet Tambah Darah (TTD), dan secara otomatis memicu eskalasi rujukan satu-ketukan ke bidan desa atau Puskesmas PONED ketika muncul indikasi bahaya.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data program Kesehatan Keluarga Kementerian Kesehatan RI mencatat jumlah kematian ibu di Indonesia mencapai **4.482 kasus pada tahun 2023** dan **4.151 kasus pada tahun 2024** `[TERVERIFIKASI: Kemenkes RI, 2023/2024]`, dengan **perdarahan obstetrik (955 kasus pada 2024)** dan **hipertensi dalam kehamilan/preeklamsia** sebagai penyebab dominan `[TERVERIFIKASI: Kemenkes RI, 2024]`.
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, sebesar **27,7% ibu hamil mengalami anemia**, sekitar **17% berisiko Kurang Energi Kronik (KEK)**, dan kepatuhan konsumsi Tablet Tambah Darah (TTD) sesuai rekomendasi baru mencapai **44,2%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Sebagian besar kehamilan dan pemulihan pasca-persalinan berlangsung di rumah di antara jadwal kontrol bulanan. Banyak keluarga tidak mengenali perbedaan antara keluhan kehamilan normal (misalnya kaki pegal ringan) dan gejala darurat preeklamsia atau komplikasi nifas (misalnya sakit kepala hebat disertai pandangan kabur atau lokia berbau/perdarahan banyak) `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kasus komplikasi preeklamsia dan perdarahan nifas masih sering terlambat ditangani di IGD/PONED? → Karena ibu dan keluarga baru berangkat ke fasilitas kesehatan setelah kondisi memburuk atau kejang/syok terjadi.
  2. *Why 2:* Mengapa keluarga terlambat mengenali perburukan kondisi di rumah? → Karena informasi tanda bahaya di Buku KIA tertulis padat dalam bentuk teks statis yang jarang dibaca ulang saat gejala muncul malam hari.
  3. *Why 3:* Mengapa keluarga tidak langsung menghubungi bidan saat ragu di rumah? → Karena takut dianggap merepotkan untuk keluhan "sepele", atau sebaliknya mengandalkan saran grup pesan/orang tua agar ditunggu sampai pagi (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa bidan desa sulit memantau puluhan ibu hamil risiko tinggi secara proaktif di antara jadwal ANC? → Karena pencatatan kohort masih terfragmentasi di buku fisik dan tidak ada kanal penyaringan keluhan harian berisiko rendah-tinggi secara terstruktur (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada jembatan harian antara catatan medis Buku KIA yang sudah dipegang ibu dengan mesin penyaringan tanda bahaya berambang ketat yang menghubungkan keputusan keluarga di rumah kepada bidan/PONED secara cepat.

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Sari (29 tahun), hamil anak kedua usia kandungan 31 minggu di Kabupaten Bandung Barat, tercatat memiliki riwayat tekanan darah perbatasan pada kunjungan Puskesmas terakhir. Suaminya, Pak Dani (32 tahun), bekerja sebagai buruh harian lepas hingga sore. Ibu Sari memiliki ponsel Android kelas pemula dan Buku KIA fisik.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bidan Ratna (36 tahun), bidan koordinator desa yang membawahi 1 wilayah kerja dengan beban puluhan ibu hamil aktif dan pencatatan kohort rutin.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik BundaJaga AI |
|---|---|---|---|
| **Buku KIA Fisik (Buku Pink Kemenkes)** | Gratis, standar resmi nasional, memuat grafik & tanda bahaya lengkap | Bersifat pasif; tidak mengingatkan minum TTD, tidak menyaring keluhan interaktif saat malam hari, tulisan kecil | Mengubah data kunjungan Buku KIA menjadi pengingat aktif harian dan penyaring gejala terpandu satu-ketukan |
| **Grup WhatsApp Ibu Hamil / Kelas Ibu Hamil Puskesmas** | Hangat, berbasis komunitas nyata, gratis | Pesan keluhan tenggelam dalam obrolan umum; berisiko saran keliru dari sesama anggota non-nakes | Memberi jalur privat terstruktur berstandar aturan Buku KIA dan langsung mengarahkan ke bidan saat ada *red flag* |
| **Aplikasi Kehamilan Komersial (misal HaloBumil/Teman Bumil)** | Konten artikel lengkap, kalender janin visual | Umumnya berfokus pada artikel umum kelas menengah urban, berisiko membebani paket data/memori HP, minim alur rujukan ke bidan desa lokal | Berjalan sebagai PWA ringan tanpa unduh aplikasi besar, terikat pada profil risiko spesifik pengguna dari Buku KIA |
| **Catatan Kertas + Alarm Ponsel Biasa** | Sederhana, tidak butuh koneksi | Hanya pengingat waktu statis, tidak paham konteks usia kehamilan/nifas maupun eskalasi tanda bahaya | Menggabungkan jadwal pengingat dengan penyaring tanda bahaya deterministik dan ringkasan untuk bidan |

#### 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Onboarding Terverifikasi Bidan (*Human-Verified Source of Truth*):** Saat kunjungan ANC atau *discharge* persalinan, bidan atau ibu memfoto halaman ringkasan Buku KIA (usia kehamilan/tanggal persalinan, faktor risiko, jadwal TTD, jadwal kontrol berikutnya). Sistem mengekstraksi data ke format terstruktur, lalu **wajib dikonfirmasi secara eksplisit oleh bidan/pengguna** sebelum diaktifkan.
  2. **Check-in Gejala & Kepatuhan TTD Berfrekuensi Ringan:** Ibu memilih keluhan melalui tombol visual besar/input suara singkat (misal: "Minum TTD hari ini", "Pusing/pandangan kabur", "Bengkak kaki/wajah", "Gerakan janin berkurang", atau pada masa nifas: "Perdarahan ganti pembalut <1 jam", "Demam/luka jahitan nyeri").
  3. **Mesin Aturan Klinis Deterministik (*Tanpa Tebakan LLM* untuk Triase):** Evaluasi merah/kuning/hijau dijalankan oleh tabel keputusan deterministik berbasis pedoman Buku KIA Kemenkes, bukan oleh kreativitas LLM.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **High Automation + High Human Control:** AI membantu membaca teks Buku KIA dan mentranskrip suara keluhan menjadi daftar terstruktur; pengguna melihat ringkasan dan memilih konfirmasi, sedangkan keputusan berangkat ke faskes dan tindakan klinis tetap berada pada ibu/suami/bidan.
  - **Reject-by-Default & Disclaimer Non-Diagnosis:** Setiap layar menampilkan keterangan *"Bukan diagnosis medis dan bukan pengganti bidan/dokter"*. Jika pengguna menyebut gejala darurat atau keluhan ambigu yang tidak jelas intensitasnya, sistem **menolak menyatakan aman** dan menampilkan tombol panggil Bidan Desa / Puskesmas PONED / 119.
  - **Batasan Pengukuran Fisik:** BundaJaga AI **tidak** mengklaim dapat mengukur tekanan darah atau kadar hemoglobin dari kamera ponsel. Angka tekanan darah hanya dicatat jika diukur dengan tensimeter fisik terkalibrasi (di rumah atau di bidan/apotek).

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) `Gemini 2.0 Flash` (Vision) untuk mengekstrak kolom teks cetak/tulisan pada foto halaman Buku KIA saat *onboarding*; (b) `gpt-4o-mini-transcribe` untuk mengubah catatan suara keluhan ibu (maks 20 detik) menjadi teks Bahasa Indonesia; (c) `gpt-4o-mini` (Structured Output / Pydantic) untuk merangkum keluhan bebas ke kategori gejala baku **hanya sebagai usulan yang dikonfirmasi pengguna**.
  - *Deterministik:* (a) Mesin triase tanda bahaya berbasis aturan (Python *rule engine*) yang memetakan kombinasi gejala dan usia gestasi/hari nifas ke tingkat rujukan Hijau/Kuning/Merah; (b) Penjadwal pengingat TTD & kontrol ANC; (c) Generator kartu ringkasan SBAR singkat untuk bidan.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto halaman Buku KIA (berisi nama, riwayat ANC, dan berpotensi NIK) atau pesan suara keluhan dari perangkat ibu.
  2. *Titik Pertama & Redaksi:* Foto Buku KIA masuk ke backend server aplikasi di Indonesia (atau gateway API terenkripsi TLS). **Penyaringan teks regex tidak dapat meredaksi nama/NIK yang masih berada di dalam piksel gambar mentah sebelum dikirim ke VLM cloud**; oleh karena itu, sistem wajib menyediakan **alat potong/tutup kotak hitam (*client-side crop/mask*) di browser pengguna** sebelum unggah sehingga kolom identitas (Nama/NIK) tertutup di perangkat ibu sebelum gambar dikirim ke `Gemini 2.0 Flash` (server luar negeri).
  3. *Audio Suara:* Pesan suara dikirim melalui TLS ke endpoint transkripsi eksternal (`gpt-4o-mini-transcribe`), lalu teks hasil transkripsi disaring secara lokal. Klaim privasi dinyatakan jujur: audio mentah melewati server penyedia STT sebelum redaksi teks lokal berjalan.
  4. *Consent & Penyimpanan:* Persetujuan eksplisit diperoleh dari **ibu sebagai subjek data** (bukan hanya suami/keluarga yang mendaftarkan). Riwayat log gejala disimpan di basis data terenkripsi dengan masa retensi terbatas (misal hingga 90 hari pasca-nifas atau dapat dihapus instan oleh ibu). Tidak ada klaim *"zero retention"* selama log disimpan untuk pantauan bidan.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Tulisan Tangan Bidan Tidak Terbaca:* Pada foto Buku KIA tulisan tangan miring/pudar, OCR VLM rentan salah angka usia kehamilan atau tensi `[BELUM DIUJI PADA KORPUS BUKU KIA]`. **Pencegahan:** Wajib verifikasi manual setiap angka kunci saat *onboarding*; jika keyakinan ekstraksi rendah/terpotong, tolak otomatis (*Reject-by-Default*) dan minta input angka manual oleh bidan/ibu.
  - *False Reassurance (Kegagalan Paling Berbahaya):* Pengguna mengetik "cuma pusing dikit dari semalam" padahal punya riwayat tensi tinggi. **Pencegahan:** Sistem melarang output LLM bebas untuk menilai keluhan; aturan deterministik langsung menaikkan status ke eskalasi pemeriksaan tensi bila riwayat hipertensi tercatat + sakit kepala muncul.
  - *Rencana Evaluasi Keselamatan:* Uji wajib pasca-hackathon terhadap minimal 100 skenario keluhan kebidanan sintetis (termasuk 30 kasus *red flag* preeklamsia/perdarahan/sepsis nifas, kondisi teks ambigu, dan variasi dialek) yang divalidasi oleh **bidan/dokter obgyn validator ahli**, mengukur *precision*, *recall*, dan *confusion matrix* termasuk **analisis kasus gagal (*false negative* dan *false positive*)** sebelum uji coba terbatas pada pengguna nyata `[TARGET]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Check-in Suara & Triase Harian:* Unggah audio + jaringan (400 ms p50 / 1.100 ms p95) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + parser gejala `gpt-4o-mini` (550 ms / 1.200 ms) + mesin aturan deterministik (5 ms / 15 ms) + render kartu & TTS lokal (150 ms / 385 ms) = **Total 1.705 ms p50 (~1,7 detik) / 4.100 ms p95 (~4,1 detik)**.
  - *Jalur Onboarding Foto Buku KIA:* Unggah + jaringan (500 ms p50 / 1.500 ms p95) + VLM `Gemini 2.0 Flash` (1.200 ms / 2.800 ms) + render verifikasi manusia (200 ms / 400 ms) = **Total 1.900 ms p50 (~1,9 detik) / 4.700 ms p95 (~4,7 detik)**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 2.0 Flash`: ~$0,15 / 1 juta token input teks, ~$0,60 / 1 juta token output teks; `gpt-4o-mini`: $0,15 / 1 juta input, $0,60 / 1 juta output; `gpt-4o-mini-transcribe`: ~$0,003/menit (menggantikan `whisper-1` yang berstatus *deprecated* sejak pertengahan 2026 dengan jadwal *sunset* awal 2027). Harga ini diverifikasi dari dokumentasi/ringkasan penyedia per 2026-12-01 dan dapat berubah sesuai kebijakan penyedia.

#### 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Antarmuka PWA check-in gejala & tombol eskalasi darurat | **LIVE** | Berjalan penuh di browser HP/laptop lokal dengan desain kontras jelas |
| Alat masking kotak hitam di sisi klien + ekstraksi sampel Buku KIA | **LIVE (dengan Fallback)** | Menggunakan `Gemini 2.0 Flash` live; beralih ke respons cache JSON lokal jika Wi-Fi aula kongesti |
| Mesin triase tanda bahaya deterministik Kemenkes | **LIVE** | Berjalan sepenuhnya lokal di backend Python tanpa ketergantungan internet |
| Notifikasi pengingat ke WhatsApp | **SIMULASI** | Ditampilkan via antarmuka mock WhatsApp & log webhook karena aktivasi WABA produksi resmi butuh verifikasi bisnis Meta |
| Validasi klinis resmi Kemenkes / POGI / IBI | **ROADMAP** | Menggunakan draf buku panduan Buku KIA publik sebagai acuan prototipe; wajib audit validator klinis sebelum rilis publik |

- **Daya Pikat Demo Panggung:** Juri melihat secara langsung alur *client-side masking* Buku KIA (bukti nyata perlindungan UU PDP), lalu simulasi ibu hamil menekan gejala "pandangan kabur + nyeri ulu hati" pada pukul 22.00 WIB yang seketika memicu layar merah non-diagnosis + ringkasan SBAR siap kirim ke bidan desa, bahkan saat Wi-Fi dimatikan (*offline deterministic fallback*).

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Skema **B2G / B2B2C** kepada Dinas Kesehatan Daerah, Puskesmas BLUD, atau Klinik Pratama/Bidan Praktik Mandiri (paket manajemen kohort ibu hamil risiko tinggi: asumsi harga Rp 15.000 per ibu aktif per bulan `[ASUMSI]`), bukan memungut biaya dari ibu keluarga prasejahtera. Skema sekunder CSR perusahaan/asuransi mikro kesehatan ibu-anak.
- **Unit Economics Jujur (per 1 Ibu Aktif / Bulan, kurs Rp 16.000/USD):**
  - *Biaya Inferensi AI:* 2 ekstraksi Buku KIA/lab (~2.000 token input, 600 token output `Gemini 2.0 Flash`) + 15 menit total audio check-in (`gpt-4o-mini-transcribe`) + 30 ringkasan check-in (`gpt-4o-mini`, ~30.000 in, 9.000 out) = $0,0556 ≈ **Rp 889 / bulan**.
  - *Biaya Kanal Pesan:* 8 pesan pengingat/eskalasi kritis WhatsApp Cloud API Utility Indonesia (~Rp 357 + PPN 11% ≈ Rp 396/pesan, pasca-perubahan tarif per-pesan 2025/2026) = 8 × Rp 396 ≈ **Rp 3.168 / bulan** (check-in harian memakai PWA/Web Push gratis).
  - *Biaya Hosting, Penyimpanan & Bandwidth:* **Rp 1.200 / bulan** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **Rp 1.500 / bulan** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis & Audit Kepatuhan:* **Rp 2.000 / bulan** `[ASUMSI]`.
  - **Total COGS Lengkap:** Rp 889 + Rp 3.168 + Rp 1.200 + Rp 1.500 + Rp 2.000 = **Rp 8.757 / ibu / bulan**.
  - **Perbandingan Margin:** *AI Inference Cost Margin* = (15.000 − 889) / 15.000 = **94,1%**, sedangkan **Margin Kotor Sebenarnya (*Real Gross Margin*)** = (15.000 − 8.757) / 15.000 = **41,6%**.
  - *Catatan CAC & Churn:* Penjualan B2G/Puskesmas memiliki siklus pengadaan panjang (3–9 bulan, CAC per institusi tinggi yang diamortisasi ke ratusan ibu), sedangkan *churn* alamiah per pengguna adalah siklus ~9 bulan kehamilan + 42 hari nifas (~10,5 bulan), sehingga akuisisi di level fasilitas kesehatan jauh lebih efisien daripada B2C ritel.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.1** (menurunkan angka kematian ibu global menuju <70 per 100.000 kelahiran hidup) dan **SDG 3.2** (mencegah kematian neonatal akibat komplikasi kehamilan tidak terdeteksi) `[TARGET DAMPAK]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Kuat pada pengungkapan kesenjangan pemantauan antara jadwal ANC bulanan di Puskesmas dan krisis mendadak di rumah, berbasis data SKI 2023 dan laporan kematian ibu Kemenkes 2023–2024.
- **2. Inovasi & Kualitas Solusi (20%):** Menghindari jebakan "chatbot dokter ibu hamil" dengan memadukan ekstraksi Buku KIA terverifikasi bidan dan mesin aturan deterministik non-diagnosis.
- **3. Rancangan Implementasi AI (20%):** Pemisahan tegas antara VLM/STT (persepsi) dan *rule engine* (keputusan keselamatan), ditambah masking citra di sisi klien. *Yang harus dibuktikan ke juri:* akurasi parsing contoh Buku KIA nyata dan kecepatan *offline fallback* triase merah.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Model B2G/Puskesmas menghindarkan hambatan bayar bagi ibu miskin, dengan perhitungan jujur biaya per-pesan WhatsApp Cloud API Indonesia yang memangkas margin AI dari 94,1% menjadi margin kotor riil 41,6%. *Yang harus dibuktikan ke juri:* jalur adopsi di tingkat Puskesmas/klinik tanpa menambah beban kerja administratif bidan.
- **5. Potensi Dampak Transformasional (15%):** Berpotensi menjembatani rujukan tepat waktu di wilayah dengan keterbatasan akses dokter kandungan. *Yang harus dibuktikan:* kesiapan kemitraan validator klinis (IBI/POGI/Puskesmas) pasca-hackathon.
- **6. Kualitas Penyampaian & UX (10%):** Antarmuka sederhana tombol besar berorientasi ibu dengan literasi digital terbatas, plus demonstrasi alur masking privasi yang jelas.

---

### IDE 2: PulihSadar AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **PulihSadar AI**
- **Tagline:** *Penerjemah Resume Pulang Rawat Inap, Daftar Tilik Persiapan Pra-Operasi & Pemantau Tanda Bahaya Luka Berbasis Konfirmasi Perawat*
- **Ringkasan:** **PulihSadar AI** adalah pendamping literasi perawatan transisi (*transitional care literacy*) bagi pasien dan keluarga di Indonesia saat menghadapi jadwal pra-operasi atau baru keluar dari rawat inap rumah sakit. Sistem menerima foto **Resume Medis Pulang**, lembar instruksi persiapan tindakan/operasi, hasil laboratorium dasar, atau surat rujukan berjenjang FKTP–FKRTL (setelah proses sensor nama/NIK di sisi klien), lalu menerjemahkan singkatan klinis rumit (seperti *NPO/puasa*, *mobilisasi bertahap*, *ganti verban steril*, atau tenggat masa berlaku rujukan) menjadi daftar tilik harian berbahasa Indonesia awam yang **wajib dikonfirmasi oleh perawat saat pemulangan (*discharge*) atau oleh pasien bersama ringkasan sumber aslinya**. Untuk pemantauan luka atau gejala pasca-perawatan, sistem bekerja dengan prinsip *Reject-by-Default*: menolak menebak kesembuhan luka atau menafsirkan ulang diagnosis lab secara mandiri, dan langsung mengarahkan ke poli asal atau IGD jika muncul tanda infeksi atau kegawatan.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Dalam alur pelayanan Jaminan Kesehatan Nasional (JKN/BPJS Kesehatan) di Indonesia, pasien menjalani pelayanan rujukan berjenjang dari Fasilitas Kesehatan Tingkat Pertama (FKTP/Puskesmas/Klinik) ke Fasilitas Kesehatan Rujukan Tingkat Lanjutan (FKRTL/RSUD/RS Swasta), kecuali dalam kondisi kegawatdaruratan medis `[TERVERIFIKASI: Perpres No. 82 Tahun 2018 Pasal 55 tentang Jaminan Kesehatan]`.
  - Saat pasien dipulangkan dari rawat inap atau dijadwalkan operasi elektif, keluarga menerima kertas resume medis atau lembar instruksi yang dipenuhi istilah medis berbahasa Inggris/Latin dan singkatan (*post-op, Hb, leukosit, drain, stop antikoagulan H-3, rujukan berlaku 90 hari*) dengan penjelasan lisan singkat dari petugas ruang perawatan yang diburu waktu `[HIPOTESIS LAPANGAN]`.
  - Kesalahpahaman instruksi di rumah memicu pembatalan operasi mendadak (misalnya pasien tetap sarapan karena tidak mengerti instruksi puasa cairan/makanan), infeksi luka operasi (*surgical site infection*) yang terlambat ditangani, atau keterlambatan perpanjangan rujukan FKTP yang memaksa pasien mengulang antrean berhari-hari `[ASUMSI KLINIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa pasien sering mengalami komplikasi pasca-rawat inap atau gagal menjalani operasi tepat waktu? → Karena instruksi persiapan pra-operasi, perawatan luka, dan jadwal kontrol tidak dijalankan secara tepat di rumah.
  2. *Why 2:* Mengapa instruksi rumah sakit tidak dijalankan secara tepat? → Karena pasien dan keluarga lupa penjelasan lisan saat pulang yang penuh kecemasan, dan tidak memahami teks singkatan medis pada resume pulang.
  3. *Why 3:* Mengapa resume pulang tetap sulit dipahami masyarakat awam? → Karena dokumen medis dirancang sebagai komunikasi antar-tenaga medis (dokter ke dokter FKTP), bukan materi edukasi berpusat pada pasien.
  4. *Why 4:* Mengapa perawat atau dokter tidak sempat menjelaskan ulang satu per satu kepada keluarga di rumah? → Karena beban rasio pasien di ruang rawat inap dan poli RSUD sangat tinggi sehingga waktu edukasi *discharge* sangat sempit (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak tersedia penerjemah terstruktur antara dokumen klinis RS dan rutinitas harian keluarga di rumah yang tetap menaruh verifikasi manusia sebagai penjaga kebenaran (*source of truth*).

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bapak Hendra (48 tahun), pekerja bengkel di Cimahi, yang merawat istrinya pasca-operasi kista/laparotomi dan harus mengurus jadwal kontrol poli serta perawatan balutan luka di rumah sambil tetap bekerja.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ners Maya (31 tahun), perawat ruang bedah RSUD yang ingin memastikan pasien memahami poin puasa pra-operasi dan jadwal kontrol tanpa harus ditelepon pribadi di luar jam dinas untuk hal-hal prosedural sederhana.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik PulihSadar AI |
|---|---|---|---|
| **Kertas Resume Medis & Brosur Cetakan RS** | Legal, resmi dari dokter penanggung jawab pelayanan (DPJP) | Istilah medis padat singkatan, kertas mudah hilang/kusut, tidak memberi pengingat H-1 puasa atau masa berlaku rujukan | Mengubah teks resume menjadi daftar tilik bertahap bahasa awam lengkap dengan kutipan poin sumber aslinya |
| **Mencari Istilah Medis / Hasil Lab di Mesin Pencari atau ChatGPT Umum** | Instan dan gratis | Memicu kepanikan (*cyberchondria*), tidak terikat pada konteks spesifik resume pasien, rentan mengarang saran dosis/obat | Terikat kaku pada dokumen yang diunggah (*grounded*), menolak memberi diagnosis atau mengubah terapi dokter |
| **Aplikasi Mobile JKN** | Resmi untuk antrean & cek kepesertaan/rujukan dasar | Berfungsi administratif, tidak menerjemahkan isi instruksi klinis pasca-rawat inap atau daftar tilik persiapan operasi | Melengkapi alur administratif dengan panduan literasi perawatan transisi harian di rumah |
| **Buku Catatan Tulis Tangan Keluarga** | Murah, fleksibel | Bergantung pada daya ingat dan pemahaman awal keluarga saat mendengarkan penjelasan perawat yang cepat | Mengurangi kesalahan catat awal dengan verifikasi silang dokumen fisik dan pengingat H-3/H-1 otomatis |

#### 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Sensor Privasi + Ekstraksi Terpandu:** Pengguna menutup bagian identitas (Nama, NIK, Nomor Rekam Medis, Alamat) menggunakan kotak sensor di layar sebelum mengunggah foto resume medis, instruksi pra-operasi, atau tabel lab.
  2. **Penerjemahan Bahasa Awam dengan Rujukan Kutipan (*Evidence-Grounded Translation*):** Setiap baris penjelasan awam harus berdampingan dengan kutipan teks asli dari dokumen sehingga pasien/perawat dapat memeriksa ulang kesesuaiannya.
  3. **Gerbang Konfirmasi Perawat/Pasien (*Human-in-the-Loop*):** Sebelum daftar tilik pengingat aktif (misal H-1 jam 22.00 mulai puasa, H+3 jadwal ganti verban di FKTP, H+7 kontrol poli), pengguna atau perawat ruang *discharge* menekan tombol konfirmasi pada setiap poin kritis.
  4. **Pemantau Gejala Bahaya Luka & Lab Non-Diagnosis:** Untuk hasil lab, sistem **hanya** menandai nilai yang berada di luar rentang rujukan *yang tercetak pada kertas lab itu sendiri* (tanpa menginterpretasikan penyakit), sedangkan untuk keluhan pasca-pulang (demam $\ge 38^\circ\text{C}$, luka berbau/nanah, perdarahan merembes, sesak napas), sistem membunyikan peringatan **Reject-by-Default** agar segera ke IGD/poli asal.
- **Prinsip HCAI & Disclaimer Non-Diagnosis:** Setiap layar dan ringkasan menyatakan secara eksplisit bahwa sistem **bukan alat diagnosis medis dan bukan pengganti dokter DPJP, perawat ruang perawatan, ataupun apoteker**. Sistem menempatkan dokter/perawat sebagai otoritas tunggal (*DPJP-first*), menghindari ilusi "dokter saku", dan mencegah kesalahan fatal akibat salah membaca tulisan tangan dokter dengan memaksa penolakan apabila kejelasan teks di bawah ambang batas.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* `Gemini 2.5 Flash` (Vision + Structured Output) untuk pembacaan tabel lab kompleks dan teks medis padat pada resume pulang/lembar instruksi; `gpt-4o-mini` untuk penyederhanaan istilah medis ke Bahasa Indonesia awam dengan batasan skema JSON ketat (*citation-anchored*).
  - *Deterministik:* (a) Validator angka dan satuan lab terhadap rentang rujukan tercetak (komparasi numerik Python murni tanpa LLM); (b) Kalkulator mundur jadwal persiapan pra-operasi (H-3, H-1, jam puasa) dan penghitung tenggat rujukan 90 hari; (c) Mesin aturan *red flag* pasca-pulang (demam, nanah, sesak, nyeri dada).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input:* Foto kertas resume medis/hasil lab dari kamera ponsel pasien/keluarga.
  2. *Titik Pertama & Redaksi:* Modul kanvas HTML5 di **perangkat pengguna** memaksa langkah awal *crop & black-box masking* pada area kepala surat (Nama, NIK, No. RM, RS). Gambar yang sudah disensor dikirim melalui TLS ke server aplikasi, lalu diteruskan ke API `Gemini 2.5 Flash` (lintas negara). *Kejujuran teknis:* regex teks tidak bekerja pada piksel gambar mentah; jika nama pasien tertulis di tengah paragraf badan teks dan lupa ditutup pengguna, informasi tersebut ikut terkirim ke API VLM. Sistem menampilkan pengingat visual eksplisit untuk memeriksa seluruh area teks sebelum unggah.
  3. *Consent & Retensi:* Persetujuan eksplisit dari **pasien sebagai subjek data** (atau wali sah bila pasien lemah pasca-operasi). Gambar asli dihapus dari server segera setelah ekstraksi terstruktur selesai dikonfirmasi (target penyimpanan hanya ringkasan teks terstruktur untuk daftar tilik, bukan arsip foto dokumen mentah jangka panjang — namun tetap bukan "zero retention" karena teks jadwal dan log tersimpan di basis data selama siklus pemulihan 30 hari).
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Tulisan Tangan Resep/Resume Tidak Terbaca:* Tulisan sambung dokter pada lembar kertas manual sangat rentan salah baca VLM (misal `500 mg` terbaca `800 mg` atau `2x1` terbaca `3x1`) `[BELUM DIUJI]`. **Pencegahan:** Sistem melarang menerbitkan jadwal obat baru secara otonom (fokus pada instruksi tindakan/kontrol/persiapan, bukan pengganti resep apoteker) dan melakukan **Reject-by-Default** pada teks tulisan tangan berkeyakinan rendah dengan pesan: *"Tulisan pada bagian ini kurang jelas, mohon konfirmasi langsung ke perawat/apoteker sebelum pulang"*.
  - *Salah Konteks Nilai Lab:* Nilai lab normal berbeda antar-usia/jenis kelamin/metode alat laboratorium. **Pencegahan:** Sistem dilarang memakai tabel rentang normal generik dari memori LLM; komparasi deterministik **hanya boleh** memakai rentang rujukan yang tercetak di sebelah angka pada lembar lab tersebut, dan jika tidak tercetak, sistem menolak memberi label tinggi/rendah.
  - *Rencana Evaluasi Keselamatan:* Uji pada minimal 80 dokumen resume/lab anonim sintetis (kondisi cetakan ketik, tulisan tangan, dan foto miring/kurang cahaya) yang dinilai oleh validator ahli (dokter umum & perawat RS) untuk mengukur *precision*, *recall*, dan *confusion matrix* pada penolakan dokumen buram serta ekstraksi tanda bahaya, disertai **analisis kasus gagal (*misread* satuan/angka dan *false negative* gejala infeksi luka)** `[TARGET]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Analisis Foto Resume/Lab:* Masking kanvas lokal (50 ms p50 / 100 ms p95) + unggah & jaringan (600 ms / 1.800 ms) + ekstraksi `Gemini 2.5 Flash` & penyederhanaan `gpt-4o-mini` (1.600 ms / 3.800 ms) + komparator lab & aturan deterministik (10 ms / 30 ms) + render daftar tilik/TTS lokal (190 ms / 470 ms) = **Total 2.450 ms p50 (~2,5 detik) / 6.200 ms p95 (~6,2 detik)** (jika memakai input tanya suara via STT `gpt-4o-mini-transcribe` +600 ms p50 / +1.400 ms p95 → **3.050 ms p50 / 7.600 ms p95**).
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 2.5 Flash`: ~$0,30 / 1 juta input token, ~$2,50 / 1 juta output token (dengan catatan pengembang harus memantau jadwal transisi/lifecycle seri 2.5 ke model Flash penerus di platform Google AI Studio/Vertex AI); `gpt-4o-mini`: $0,15 / 1 juta input, $0,60 / 1 juta output. Diverifikasi per 2026-12-01.

#### 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Kanvas *client-side masking* (tutup NIK/Nama sebelum kirim) | **LIVE** | Berjalan penuh di browser menggunakan HTML5 Canvas |
| Ekstraksi foto contoh resume pulang & jadwal pra-operasi sintetis | **LIVE (dengan Fallback)** | Memanggil `Gemini 2.5 Flash` + komparator numerik Python; fallback JSON cache bila koneksi aula putus |
| Generator daftar tilik H-3/H-1 + tombol verifikasi perawat | **LIVE** | Berjalan penuh dengan penyimpanan SQLite lokal |
| Pengingat WhatsApp H-1 puasa / perpanjangan rujukan | **SIMULASI** | Antarmuka pratinjau pesan WhatsApp & jadwal di web |
| Integrasi langsung SIMRS (Sistem Informasi Manajemen RS) / SatuSehat | **ROADMAP** | Membutuhkan perizinan & standar FHIR Kemenkes pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri memotret/memilih contoh lembar resume pulang penuh singkatan medis ("Post-op hari ke-3, NPO jam 24.00, kontrol poli H+7, rujukan FKTP habis tgl X"), menutup bagian nama pasien dengan jari di layar, dan dalam hitungan detik muncul daftar tilik terjemahan awam berdampingan dengan kutipan teks sumber serta penolakan tegas ketika tulisan tangan sengaja dibuat buram.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2B SaaS per episode rawat inap / pra-operasi** untuk Rumah Sakit Swasta, RSUD BLUD, atau Klinik Bedah Utama (untuk menurunkan angka pembatalan operasi akibat salah puasa dan menekan *readmission* akibat infeksi luka terlambat lapor). Harga asumsi: **Rp 25.000 per pasien per siklus pemulihan 30 hari** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Pasien / Siklus 30 Hari, kurs Rp 16.000/USD):**
  - *Biaya Inferensi AI:* 4 ekstraksi foto dokumen/lab (`Gemini 2.5 Flash`: ~8.000 in, 2.000 out = $0,0074) + 20 sesi tanya-jawab berbasis dokumen (`gpt-4o-mini`: ~30.000 in, 8.000 out = $0,0093) + 5 menit input suara (`gpt-4o-mini-transcribe` = $0,015) = $0,0317 ≈ **Rp 507 / siklus**.
  - *Biaya Kanal Pesan:* 6 pesan WhatsApp Utility kritis (H-1 puasa, H+3 cek luka, pengingat rujukan) = 6 × Rp 396 ≈ **Rp 2.376 / siklus**.
  - *Biaya Hosting & Penyimpanan Terenkripsi:* **Rp 1.500 / siklus** `[ASUMSI]`.
  - *Biaya Operasional & Integrasi Layanan:* **Rp 2.500 / siklus** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis & Audit Keamanan:* **Rp 4.000 / siklus** `[ASUMSI]`.
  - **Total COGS Lengkap:** Rp 507 + Rp 2.376 + Rp 1.500 + Rp 2.500 + Rp 4.000 = **Rp 10.883 / siklus**.
  - **Perbandingan Margin:** *AI Inference Cost Margin* = (25.000 − 507) / 25.000 = **98,0%**, sedangkan **Margin Kotor Sebenarnya (*Real Gross Margin*)** = (25.000 − 10.883) / 25.000 = **56,5%**.
  - *Catatan CAC & Churn:* Penjualan B2B ke komite mutu/keperawatan RS memiliki CAC institusional tinggi dengan siklus adopsi panjang (4–8 bulan), namun retensi kontrak RS tahunan menstabilkan pendapatan dibanding mengejar pasien satu per satu (*high natural episode churn*).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.8** (kualitas layanan kesehatan yang aman dan bermakna dalam cakupan JKN) serta **SDG 10.2** (mengurangi kesenjangan pemahaman medis pasien non-akademik/daerah).

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menyasar momen rawan yang sering terlewat (*transitional care gap* pasca-pulang & pra-operasi), sangat berbeda dengan pengingat pil rutin maupun birokrasi kelurahan.
- **2. Inovasi & Kualitas Solusi (20%):** Terjemahan *citation-anchored* + konfirmasi perawat saat pemulangan menjawab kekhawatiran klinis atas risiko halusinasi LLM generik.
- **3. Rancangan Implementasi AI (20%):** Komparasi lab dilakukan secara deterministik hanya terhadap rentang tercetak, bukan tebakan model. *Yang harus dibuktikan ke juri:* pengujian skenario dokumen buram dan penolakan angka lab tanpa rentang rujukan.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Proposisi ROI langsung bagi RS (mencegah slot kamar operasi terbuang karena pasien lupa puasa). *Yang harus dibuktikan:* kesediaan tim keperawatan/mutu RS menambahkan 30 detik verifikasi saat pasien pulang.
- **5. Potensi Dampak Transformasional (15%):** Mengurangi pembatalan tindakan dan *unplanned readmission*. *Yang harus dibuktikan:* uji keterbacaan pada pasien/keluarga berpendidikan dasar-menengah oleh validator keperawatan.
- **6. Kualitas Penyampaian & UX (10%):** Tampilan berdampingan "Kutipan Dokumen Asli ↔ Arti Bahasa Awam ↔ Daftar Tilik Harian" mudah dicerna juri dalam 60 detik.

---

### IDE 3: GerakPulih AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **GerakPulih AI**
- **Tagline:** *Pendamping Latihan Fisioterapi Mandiri di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose On-Device dengan Batas Keamanan Terapis*
- **Ringkasan:** **GerakPulih AI** adalah sistem asistensi rehabilitasi fisik di rumah untuk pasien pasca-stroke fase pemulihan dan pasien pasca-cedera muskuloskeletal (seperti bahu kaku atau pasca-operasi lutut) yang kesulitan rutin pulang-pergi ke poli rehabilitasi medik rumah sakit. Berbeda dengan aplikasi video senam satu arah, fisioterapis menetapkan resep gerakan, target sudut rentang gerak (*Range of Motion / ROM*), dan batas nyeri aman pada saat kontrol di klinik; kemudian di rumah, kamera ponsel atau laptop menjalankan pelacakan rangka tubuh **sepenuhnya di perangkat (*on-device* via MediaPipe Pose WASM)** untuk menghitung sudut sendi secara **deterministik**, memandu tempo gerakan dengan suara santun yang tidak memaksa, dan melakukan *Reject-by-Default* (menghentikan latihan seketika) bila terdeteksi kompensasi postur berisiko atau pasien melaporkan keluhan pusing/nyeri tajam.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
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

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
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

#### 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Kalibrasi Batas Aman oleh Terapis (*Therapist-in-the-Loop*):** Fisioterapis memilih 3–5 gerakan terstandar (misalnya fleksi bahu duduk, ekstensi lutut duduk, atau bangun-duduk bersandar meja aman) serta menetapkan **batas sudut aman individu** (misalnya target $90^\circ$, bukan dipaksa $180^\circ$) dan batas skala nyeri henti (*Pain Stop Threshold*).
  2. **Check-in Keselamatan Pra-Sesi (Wajib):** Sebelum kamera aktif, sistem menanyakan apakah pasien merasa pusing berputar, sesak napas, nyeri dada, atau sedang sendirian tanpa kursi penyangga untuk latihan berdiri. Bila ya, latihan berdiri **ditolak otomatis (*Reject-by-Default*)**.
  3. **Pelacakan Pose *On-Device* + Hitungan Geometris Deterministik:** MediaPipe Pose berjalan di peramban perangkat pasien. Sudut sendi (bahu-siku-pinggul) dan kemiringan bahu/batang tubuh dihitung dengan rumus trigonometri vektor deterministik (`atan2`), bukan oleh LLM.
  4. **Ringkasan Harian untuk Kontrol Terapis:** Setelah latihan, hanya angka ringkas (jumlah repetisi selesai, sudut maksimum tercapai, keluhan nyeri pasca-sesi) yang dikirim ke dasbor terapis; video tubuh pasien tidak diunggah.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Non-Diagnosis & Bukan Pengganti Terapis:** Sistem tidak membuat program terapi sendiri; ia hanya mengeksekusi batas gerakan yang sudah ditetapkan terapis manusia dan langsung menyarankan konsultasi ulang jika skor nyeri naik.

#### 5) Arsitektur AI & Aliran Data Ringkas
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

#### 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Pelacakan pose *on-device* MediaPipe + kalkulator sudut fleksi bahu/lutut duduk | **LIVE** | Berjalan real-time di kamera laptop panggung tanpa perlu internet sama sekali |
| *Safety check-in* pra-sesi + tombol henti nyeri + panduan suara lokal | **LIVE** | Menggunakan Web Speech / audio terunduh lokal untuk stabilitas panggung |
| Ringkasan catatan suara keluhan via `gpt-4o-mini-transcribe` + `gpt-4o-mini` | **LIVE (dengan Fallback)** | Menggunakan API live; fallback ke tombol skala nyeri & preset teks lokal jika internet mati |
| Dasbor fisioterapis untuk atur batas sudut aman + terima log progres | **LIVE (Lokal)** | Berjalan di backend lokal SQLite |
| Integrasi rekam medis fisioterapi RS & klaim BPJS | **ROADMAP** | Membutuhkan validasi uji klinis dan kemitraan RS/klinik |

- **Daya Pikat Demo Panggung:** Demo panggung yang sangat visual tanpa berisiko mati lampu jaringan: satu anggota tim duduk di kursi panggung, kamera laptop menangkap rangka sendi secara langsung (tidak dikirim ke cloud), melakukan gerakan angkat lengan dengan postur miring yang langsung dikoreksi lembut oleh sistem, lalu saat menekan "Pusing", seluruh sesi langsung terkunci aman dengan instruksi berhenti beristirahat.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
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

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab kesenjangan nyata pemulihan stroke (8,3 per 1.000 penduduk, SKI 2023) di ruang antara kunjungan poli RS dan rumah, di mana kertas fotokopi gagal mencegah kompensasi gerak.
- **2. Inovasi & Kualitas Solusi (20%):** Membalik penggunaan *computer vision*: alih-alih menjadi pengganti terapis, kamera dipakai sebagai perpanjangan batas aman yang dikunci fisioterapis.
- **3. Rancangan Implementasi AI (20%):** *On-device MediaPipe Pose* meniadakan biaya/latensi streaming video cloud dan melindungi privasi tubuh pasien, dipadukan kalkulasi vektor deterministik dan histeresis anti-tremor. *Yang harus dibuktikan ke juri:* kestabilan pembacaan sudut dalam pencahayaan aula dan ketiadaan video keluar dari browser.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Biaya AI sangat kecil karena pemrosesan pose berada di perangkat pengguna, namun biaya amortisasi validasi klinis tetap dihitung jujur. *Yang harus dibuktikan:* kesediaan klinik fisioterapi menggunakan dasbor ringkasan 1 halaman.
- **5. Potensi Dampak Transformasional (15%):** Membuka kontinuitas rehabilitasi bagi ribuan pasien daerah tanpa menambah jadwal tatap muka terapis secara linear. *Yang harus dibuktikan:* protokol uji validasi goniometer bersama fisioterapis.
- **6. Kualitas Penyampaian & UX (10%):** Demo langsung di atas kursi panggung dengan skeleton overlay real-time, teks besar ramah lansia, dan tombol henti darurat yang jelas.

---

### IDE 4: RagaKerja AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **RagaKerja AI**
- **Tagline:** *Asisten Manajemen Kelelahan, Hidrasi & Ergonomi Kerja untuk Pekerja Shift, Kurir Logistik, dan Pengemudi Daring*
- **Ringkasan:** **RagaKerja AI** adalah pendamping keselamatan dan kesehatan kerja (K3) harian berorientasi pekerja (*worker-first*) yang membantu kurir logistik, pengemudi ojek daring, dan pekerja gudang/pabrik shift mengendalikan risiko kelelahan akut (*fatigue*), *microsleep*, dehidrasi akibat paparan panas, serta nyeri punggung/leher akibat postur kerja statis atau angkat beban. Melalui *check-in* suara singkat 15 detik saat jeda istirahat atau sebelum mulai shift, mesin aturan K3 **deterministik** menghitung indeks utang tidur dan jam kerja kontinu untuk menjadwalkan jeda peregangan audio 3 menit di tempat aman, serta—melalui foto evaluasi postur opsional saat istirahat di gudang—memberikan koreksi ergonomi praktis tanpa menuntut pekerja menatap layar saat berkendara atau bekerja, serta menolak keras memberikan izin kerja lanjut ketika gejala bahaya kelelahan berat dilaporkan.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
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

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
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

#### 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Check-in Pra-Shift 15 Detik (Suara / 3 Ketukan):** Pekerja menyebutkan atau mengetuk: jam tidur semalam, waktu mulai shift, serta keluhan ringan (mata berat, pinggang pegal, pusing).
  2. **Kalkulator Utang Tidur & Kelelahan Deterministik:** Mesin aturan K3 (bukan LLM) menghitung ambang waktu kerja kontinu dan kebutuhan hidrasi sesuai suhu/aktivitas, menjadwalkan notifikasi suara *micro-break* (saat berhenti istirahat, **terkunci tidak boleh dioperasikan saat laju GPS > 5 km/jam** sebagai pengaman keselamatan berkendara!).
  3. **Evaluasi Postur Angkat Beban / Duduk (Opsional di Gudang/Saat Berhenti):** Pekerja atau rekan shift memfoto satu kali postur kerja (misal posisi membungkuk angkat kardus atau posisi setang/jok motor saat diam) untuk mendapatkan umpan balik ergonomi visual sederhana.
  4. **Protokol Reject-by-Default Kelelahan Berat & Gejala Akut:** Jika pekerja melaporkan penglihatan ganda, nyaris tertidur saat jalan (*near-miss microsleep*), nyeri dada, atau kram panas berat, sistem **menolak memberi saran "lanjut kerja dengan peregangan"** dan langsung mengunci mode istirahat wajib (*power nap* / cari tempat teduh / hubungi kontak darurat keluarga atau klinik terdekat).
- **Prinsip HCAI, Etika Kerja & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** Seluruh antarmuka dan panduan suara menyatakan secara terbuka bahwa RagaKerja AI **bukan alat diagnosis medis dan bukan pengganti dokter okupasi, dokter umum, ataupun ahli K3 tersertifikasi**.
  - **Anti-Surveillance Worker Agency:** Data keluhan pribadi dan jam tidur pekerja adalah milik pekerja; perusahaan mitra K3 **hanya** menerima statistik agregat anonim tingkat gudang (misalnya "35% pekerja shift malam melapor nyeri punggung bawah — perlu alat bantu troli/kursi") sehingga sistem tidak dapat disalahgunakan untuk menghukum pekerja individu.

#### 5) Arsitektur AI & Aliran Data Ringkas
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

#### 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| PWA *check-in* pra-shift 15 detik (input tombol/suara) + mesin skor kelelahan deterministik | **LIVE** | Kalkulasi aturan jam tidur + durasi kerja berjalan lokal & instan |
| Gerbang pengaman "Sudah Berhenti Aman" + panduan audio peregangan 3 menit | **LIVE** | Audio peregangan lokal/TTS + pemblokir keras saat gejala *microsleep*/nyeri dada |
| Analisis foto postur angkat beban/duduk via `Gemini 2.0 Flash` | **LIVE (dengan Fallback)** | Memanggil API live untuk 1 foto demo; fallback JSON cache lokal bila jaringan aula lambat |
| Dasbor agregat K3 anonim (untuk koordinator gudang/komunitas kurir) | **LIVE (Lokal)** | Menampilkan data agregat simulasi 20 pekerja anonim di SQLite lokal |
| Integrasi notifikasi ke aplikasi mitra logistik/ojol pihak ketiga | **ROADMAP** | Membutuhkan kemitraan API B2B perusahaan logistik pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri menyaksikan perbedaan tegas dari aplikasi kesehatan korporat: seorang penguji memerankan kurir yang hanya tidur 4 jam dan melapor "mata sempat merem sebentar di lampu merah", lalu sistem langsung menolak menyarankan peregangan atau kopi, mengunci mode *Mandatory Rest* dengan panduan cari tempat aman, sementara di sisi dasbor gudang, data pribadi kurir tetap tersembunyi di balik statistik agregat.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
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

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat kelompok pekerja gig/shift (bagian dari 57,95% tenaga kerja informal Indonesia, BPS 2024) yang nyaris luput dari inovasi kesehatan digital selain urusan keuangan.
- **2. Inovasi & Kualitas Solusi (20%):** Mekanisme *anti-surveillance* (pekerja pegang kendali data pribadi, manajemen hanya terima agregat) plus pengunci keamanan berkendara membedakannya dari *fleet tracking* biasa.
- **3. Rancangan Implementasi AI (20%):** Mesin aturan kelelahan & hidrasi tetap deterministik, sementara multimodal dipakai terukur untuk suara cepat dan evaluasi postur saat istirahat. *Yang harus dibuktikan ke juri:* kepastian sistem menolak menstimulasi pekerja yang mengalami gejala *near-miss microsleep*.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Tanpa beban WhatsApp berbayar, margin kotor riil (59,2%) tetap sehat bahkan setelah memasukkan biaya validasi K3 dan operasional B2B. *Yang harus dibuktikan:* argumen penghematan klaim cedera/absensi bagi perusahaan logistik atau asuransi.
- **5. Potensi Dampak Transformasional (15%):** Mampu menyasar jutaan pekerja lapangan di sektor transportasi, logistik, dan manufaktur. *Yang harus dibuktikan:* uji terima pengguna dengan kurir/pekerja shift nyata pasca-hackathon.
- **6. Kualitas Penyampaian & UX (10%):** Interaksi ultra-singkat 15 detik, ukuran tombol besar untuk dipakai di parkiran, dan demonstrasi audio peregangan yang mudah diikuti audiens.

---

### IDE 5: UdaraRumah AI

#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **UdaraRumah AI**
- **Tagline:** *Inspektor Risiko Lingkungan Rumah Tangga Berbasis Foto untuk Pencegahan ISPA Balita dan Pemberantasan Sarang Nyamuk DBD*
- **Ringkasan:** **UdaraRumah AI** adalah pendamping kesehatan lingkungan rumah tangga yang membantu keluarga di permukiman padat serta kader **1 Rumah 1 Jumantik** melakukan inspeksi visual cepat terhadap kondisi fisik dalam dan sekitar rumah untuk menekan dua ancaman utama keluarga Indonesia: **Demam Berdarah Dengue (DBD)** dan **Infeksi Saluran Pernapasan Akut (ISPA) pada balita**. Pengguna memotret 3–4 titik rumah (area penampungan air/tatakan pot/talang, jendela/ventilasi ruang tidur balita, area dapur/asap, serta dinding lembap/berjamur) dan menjawab 4 pertanyaan singkat deterministik; sistem kemudian memetakan risiko yang **tampak secara makroskopis**, menyusun daftar aksi perbaikan murah tanpa beli alat mahal (jadwal kuras 3M Plus, zona bebas asap rokok rumah, perbaikan sirkulasi udara alami), dan secara tegas melakukan *Reject-by-Default* merujuk ke Puskesmas/MTBS apabila pengguna melaporkan tanda bahaya klinis pada penghuni rumah (demam tinggi mendadak, sesak napas, atau tarikan dinding dada balita).

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data Kementerian Kesehatan RI hingga minggu ke-43 (Oktober) tahun **2024 mencatat 210.644 kasus DBD dengan 1.239 kematian** di Indonesia, menjadikan Indonesia penyumbang kasus dengue tertinggi di ASEAN `[TERVERIFIKASI: Kemenkes RI, 2024]`.
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi ISPA nasional pada semua kelompok umur tercatat sebesar **23,5%** dan khususnya pada kelompok **balita mencapai 34,2%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`. Melalui pedoman **Manajemen Terpadu Balita Sakit (MTBS)**, Kemenkes RI menggarisbawahi bahwa faktor risiko rumah tangga utama kerentanan ISPA balita meliputi **paparan asap rokok di dalam rumah, ventilasi kurang, kepadatan hunian, status gizi, dan kelengkapan imunisasi** `[TERVERIFIKASI: Kemenkes RI, Pedoman MTBS]`.
  - Program **1 Rumah 1 Jumantik (Juru Pemantau Jentik)** serta edukasi Perilaku Hidup Bersih dan Sehat (PHBS) sering melemah di tingkat rumah tangga urban/semi-urban karena penghuni tidak menyadari titik-titik genangan kecil tersembunyi (tatakan dispenser, talang air, barang bekas di teras) maupun bahaya akumulasi asap dapur/rokok dan spora jamur dinding di kamar tidur sempit (`[HIPOTESIS LAPANGAN]`).
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kasus DBD dan episode berulang ISPA balita tetap tinggi meski penyuluhan PHBS/3M sudah sering dilakukan? → Karena titik sarang nyamuk tersembunyi dan sumber polusi udara dalam ruang (*indoor air hazards*) di rumah terus bertahan tidak tertangani.
  2. *Why 2:* Mengapa penghuni rumah tidak membersihkan titik risiko tersebut sebelum ada anggota keluarga yang sakit? → Karena pemeriksaan lingkungan rumah terasa abstrak dan tidak terstruktur, sementara penyuluhan umum tidak menunjukkan titik spesifik di rumah mereka sendiri.
  3. *Why 3:* Mengapa kader Jumantik atau Puskesmas tidak bisa menginspeksi seluruh rumah tiap pekan? → Karena keterbatasan jumlah kader aktif, keengganan warga menerima pemeriksaan ruang privat, dan pencatatan kertas yang lambat ditindaklanjuti (`[ASUMSI]`).
  4. *Why 4:* Mengapa warga tidak membeli sensor kualitas udara PM2.5 atau jasa *fogging* berkala? → Sensor udara elektronik terlalu mahal untuk rumah tangga berpenghasilan menengah ke bawah, dan *fogging* hanya membunuh nyamuk dewasa sementara jentik di genangan air tetap menetas.
  5. *Why 5 (Akar Sistemik):* Tidak ada panduan inspeksi mandiri berbasis foto rumah yang jujur akan batas fisika optiknya, langsung menerjemahkan kondisi ruangan menjadi tindakan pencegahan murah (0–10 ribu rupiah), dan memisahkan edukasi lingkungan dari diagnosis penyakit.

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Wati (31 tahun), ibu rumah tangga dengan anak balita usia 2 tahun tinggal di rumah kontrakan padat di gang sempit Kota Bandung dengan satu jendela kamar yang jarang dibuka dan bak mandi semen terbuka; tetangganya baru dirawat karena DBD minggu lalu.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Pak Dedi (45 tahun), koordinator kader Jumantik tingkat RW yang harus merekap kepatuhan bebas jentik puluhan rumah setiap bulan tanpa alat bantu digital yang ringkas.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik UdaraRumah AI |
|---|---|---|---|
| **Kartu Centang Kertas 1 Rumah 1 Jumantik** | Murah, sudah dikenal kader | Mudah hilang/basah, warga sering mengisi asal "bebas jentik" tanpa panduan inspeksi titik tersembunyi | Membantu warga mengecek titik spesifik lewat foto ruang nyata dan membuat pengingat jadwal kuras mingguan |
| **Fogging Nyamuk Massal RT/RW** | Membunuh nyamuk dewasa sementara | Biaya solar/insektisida berulang, memicu resistensi nyamuk, tidak membasmi jentik di wadah air rumah | Menyerang akar masalah melalui pemberantasan sarang nyamuk (PSN 3M Plus) harian tanpa insektisida berlebih |
| **Air Purifier & Sensor PM2.5 Rumah Tangga** | Mengukur partikulat halus akurat dan menyaring udara | Harga perangkat & filter pengganti mahal (ratusan ribu hingga jutaan rupiah), boros listrik bagi rumah tangga kontrakan | Memberikan solusi non-alat (pengaturan ventilasi silang, pindah kompor/asap, bebas rokok ruang tidur, tutup wadah air) |
| **Brosur PHBS Puskesmas** | Resmi dan akurat secara medis | Umum (*one-size-fits-all*), tidak menunjuk masalah nyata pada tata ruang rumah pengguna sendiri | Mengontekstualisasikan rekomendasi PHBS ke sudut kamar, dapur, atau teras yang dipotret pengguna |

#### 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Triase Klinis Awal (Wajib Sebelum Inspeksi Lingkungan):** Sistem bertanya apakah ada anggota keluarga/balita yang saat ini sedang demam tinggi, sesak napas, atau batuk berat. Jika **Ya**, sistem **menolak melanjutkan inspeksi lingkungan sebagai prioritas** (*Reject-by-Default*) dan menampilkan instruksi segera ke Puskesmas (alur MTBS balita) atau IGD, karena inspeksi rumah tidak mengobati infeksi akut yang sedang berlangsung!
  2. **Tur Inspeksi 4 Titik Rumah:** Pengguna memotret: (a) Kamar mandi / wadah penampung air, (b) Area luar/teras (pot, ban, ember, talang), (c) Kamar tidur balita / ventilasi, dan (d) Area masak / sumber asap.
  3. **Deteksi Fitur Lingkungan Makroskopis + Daftar Aksi Murah:** VLM hanya mendeskripsikan ciri visual makroskopis yang terlihat (misal: "Bak air terbuka tanpa tutup", "Tatakan pot berisi genangan", "Tidak terlihat jendela terbuka / ventilasi terhalang lemari", "Bercak gelap lembap di sudut tembok"), lalu mesin aturan **deterministik** mengeluarkan rencana aksi 3M Plus & perbaikan sirkulasi udara berbiaya rendah beserta jadwal pengingat kuras 7 hari.
- **Prinsip HCAI, Kejujuran Batas Fisika & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** UdaraRumah AI menyatakan tegas di layar utama bahwa sistem **bukan alat diagnosis medis dan bukan pengganti dokter, tenaga kesehatan Puskesmas (alur MTBS), ataupun petugas surveilans kesehatan lingkungan**.
  - **Anti-Pseudoscience Hardware/Vision:** UdaraRumah AI secara eksplisit menyatakan kepada pengguna bahwa **kamera ponsel tidak bisa mendeteksi jentik nyamuk mikroskopis di air gelap maupun mengukur partikel polusi PM2.5/CO di udara**. Kamera hanya mengenali *objek dan kondisi wadah/ruang makroskopis* yang berpotensi menjadi sarang nyamuk atau memerangkap polusi udara; pengecekan jentik tetap dilakukan oleh mata manusia (dengan senter) dan dipandu langkah demi langkah oleh sistem!

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* `Gemini 2.0 Flash` (Vision + Structured Output) untuk mengekstrak daftar objek lingkungan makroskopis dari 3–4 foto ruangan (wadah air terbuka/tertutup, kondisi jendela/ventilasi, tanda kelembapan/jamur permukaan, benda penampung air hujan di teras).
  - *Deterministik:* (a) Pohon keputusan klinis awal (penolakan/rujukan cepat bila ada gejala demam/sesak/napas cepat balita); (b) Mesin skor risiko lingkungan & generator daftar aksi deterministik (memetakan kombinasi jawaban kuesioner—misal "ada perokok dalam rumah + ventilasi tertutup"—dan temuan objek foto menjadi prioritas aksi 7 hari); (c) Penjadwal siklus hidup nyamuk 7 hari (mengingatkan kuras sikat bak setiap pekan).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* 3–4 foto sudut interior/eksterior rumah + jawaban 4 pertanyaan singkat.
  2. *Titik Pertama & Redaksi:* Di perangkat pengguna, pengguna diminta memastikan **tidak ada anggota keluarga (khususnya anak/balita) atau foto dokumen pribadi/pelat kendaraan yang masuk dalam bingkai foto** sebelum menekan tombol unggah (didukung deteksi *face-blur* lokal opsional di peramban bila wajah tidak sengaja tertangkap `[TARGET IMPLEMENTASI]`). Foto ruangan dikirim melalui TLS ke server aplikasi lalu ke API `Gemini 2.0 Flash` (lintas negara). *Kejujuran teknis:* bagian interior rumah tangga tetap keluar menuju penyedia VLM agar analisis objek berjalan.
  3. *Consent & Retensi:* Persetujuan eksplisit kepala rumah tangga/pengguna; foto ruangan dihapus segera setelah daftar tilik perbaikan dibuat (hanya checklist aksi dan tanggal inspeksi yang disimpan selama siklus pemantauan; jika dibagikan ke kader Jumantik RW, harus atas *opt-in* terpisah dari warga agar tidak menjadi pengawasan paksa).
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Ilusi Deteksi Jentik & Polusi Tak Kasatmata:* Pengguna mengira bila foto bak mandi dinyatakan "risiko rendah" atau kamera tidak menyebut jentik, maka rumah aman sepenuhnya dari DBD/ISPA. **Pencegahan:** Sistem melarang frasa "bebas jentik" atau "udara bersih" dari kamera; hasil selalu berbunyi *"Titik yang perlu dicek manual dengan senter"* dan *"Kamera tidak dapat melihat kualitas udara mikroskopis"*, disertai daftar periksa mata manusia (pakai senter di bak/tatakan kulkas).
  - *Kegagalan Memicu Rujukan Infeksi Akut:* Orang tua memakai fitur foto rumah saat anaknya sudah demam hari ke-3 (fase kritis DBD potensial) atau napas cepat (indikasi pneumonia balita). **Pencegahan:** Layar pembuka wajib menampilkan penyaring gejala akut terlebih dahulu sebelum tombol kamera terbuka (*Reject-by-Default*).
  - *Rencana Evaluasi Keselamatan:* Validasi daftar tilik dan alur rujukan oleh **ahli kesehatan lingkungan / dokter Puskesmas (penanggung jawab program DBD & MTBS)** terhadap 60 foto ruangan sintetis (kondisi terang, gelap, kamar sempit) untuk mengukur *precision*, *recall*, dan *confusion matrix* pengenalan wadah air dan ventilasi, serta mengevaluasi sensitivitas (*recall*) pada skenario simulasi gejala demam/sesak agar seluruh kasus darurat terdeteksi masuk jalur rujukan, lengkap dengan **analisis kasus gagal (misal wadah gelap terlewat kamera atau *false positive* bayangan tembok)** `[TARGET]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Triase Gejala Awal (lokal):* Aturan deterministik (<5 ms p50 / 15 ms p95) — tanpa STT/VLM pada penyaringan awal gejala akut.
  - *Jalur Inspeksi 4 Foto Rumah:* Unggah 4 foto terkompresi + jaringan (800 ms p50 / 2.200 ms p95) + ekstraksi fitur lingkungan `Gemini 2.0 Flash` (1.500 ms / 3.400 ms) + mesin skor risiko & rencana aksi deterministik (10 ms / 30 ms) + render kartu aksi/TTS ringkas (190 ms / 470 ms) = **Total 2.500 ms p50 (~2,5 detik) / 6.100 ms p95 (~6,1 detik)**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 2.0 Flash`: ~$0,15 / 1 juta token input teks/multimodal standar, ~$0,60 / 1 juta token output; `gpt-4o-mini`: $0,15 / 1M input, $0,60 / 1M output. Diverifikasi per 2026-12-01.

#### 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Gerbang triase gejala akut awal (penolakan jika demam/sesak) | **LIVE** | Mesin aturan deterministik lokal Python/JS |
| Pengunggah 3–4 foto sudut rumah + ekstraksi fitur lingkungan `Gemini 2.0 Flash` | **LIVE (dengan Fallback)** | Berjalan live untuk foto uji ruangan/wadah air; fallback ke cache JSON bila Wi-Fi bermasalah |
| Generator rencana aksi murah 7 hari + penjadwal kuras 3M Plus | **LIVE** | Tersimpan di SQLite lokal |
| Rekap laporan Jumantik tingkat RT/RW + kirim ringkasan via WhatsApp | **SIMULASI** | Ditampilkan melalui dasbor web mock RT/RW & pratinjau pesan WhatsApp |
| Pelaporan otomatis ke sistem surveilans Dinkes / Kemenkes | **ROADMAP** | Membutuhkan perizinan & integrasi Dinkes daerah pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri langsung melihat pembedaan jujur yang jarang ada di hackathon: di awal demo, saat disimulasikan anak sedang demam 2 hari, sistem **menolak melakukan inspeksi rumah** dan langsung mengarahkan ke Puskesmas/MTBS; setelah disimulasikan rumah sehat untuk pencegahan, juri melihat foto bak air terbuka dan barang bekas menghasilkan kartu aksi konkret 3M Plus beserta peringatan jujur bahwa pemeriksaan jentik tetap memakai senter oleh penghuni.

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2G / B2B2C Komunitas** melalui kontrak program pencegahan DBD/ISPA Dinas Kesehatan Kota/Kabupaten, dana desa/kelurahan untuk kader Jumantik, atau program CSR/asuransi kesehatan mikro (paket pengawasan kesehatan lingkungan rumah tangga). Asumsi harga: **Rp 10.000 per rumah tangga per bulan** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Rumah Tangga / Bulan, kurs Rp 16.000/USD):**
  - *Biaya Inferensi AI:* 1 inspeksi lengkap 4 foto/bulan (`Gemini 2.0 Flash`: ~6.000 in, 1.200 out = $0,00162) + 2 tindak lanjut evaluasi ringan (~6.000 in, 2.000 out = $0,0021) = $0,00372 ≈ **Rp 60 / rumah tangga / bulan**.
  - *Biaya Kanal Pesan:* 3 pengingat mingguan kuras bak/cek tatakan via WhatsApp Utility Indonesia = 3 × Rp 396 ≈ **Rp 1.188 / bulan**.
  - *Biaya Hosting & Penyimpanan:* **Rp 1.000 / bulan** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan Kader:* **Rp 1.200 / bulan** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Ahli Kesling & Edukasi:* **Rp 1.000 / bulan** `[ASUMSI]`.
  - **Total COGS Lengkap:** Rp 60 + Rp 1.188 + Rp 1.000 + Rp 1.200 + Rp 1.000 = **Rp 4.448 / rumah tangga / bulan**.
  - **Perbandingan Margin:** *AI Inference Cost Margin* = (10.000 − 60) / 10.000 = **99,4%**, sedangkan **Margin Kotor Sebenarnya (*Real Gross Margin*)** = (10.000 − 4.448) / 10.000 = **55,5%**.
  - *Catatan CAC & Churn:* Penjualan melalui kelurahan/Puskesmas/CSR memangkas CAC per rumah tangga dibanding pemasaran B2C mandiri; tantangan *churn* warga adalah kelelahan inspeksi setelah bulan ke-2, sehingga frekuensi inspeksi foto dibatasi cukup 1 kali per bulan dengan pengingat mingguan super ringkas.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.3** (memerangi penyakit menular tropis seperti dengue) dan **SDG 11.1** (meningkatkan ketahanan kualitas lingkungan permukiman sehat bagi keluarga berpenghasilan rendah).

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menggandengkan dua penyakit musiman-endemik paling membebani rumah tangga Indonesia (210.644 kasus DBD hingga Okt 2024 dan ISPA balita) dengan intervensi preventif rumah tangga yang sering terabaikan oleh aplikasi medis kuratif.
- **2. Inovasi & Kualitas Solusi (20%):** Mengubah tugas inspeksi 3M Plus dan kualitas udara ruang yang abstrak menjadi panduan visual kontekstual tanpa memaksa keluarga membeli perangkat sensor mahal.
- **3. Rancangan Implementasi AI (20%):** Kerendahan hati teknis yang kuat—tidak memaksakan VLM melakukan hal mustahil secara optik (mendeteksi jentik mikroskopis atau PM2.5), melainkan berkolaborasi dengan mata manusia dan *rule engine* deterministik. *Yang harus dibuktikan ke juri:* akurasi pengenalan wadah penampung air terbuka pada foto kamar mandi/teras nyata.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Biaya AI per rumah tangga sangat rendah (Rp 60/bulan), sehingga pengeluaran dominan justru pada kanal pesan (Rp 1.188/bulan) dan dukungan kader yang sudah dihitung transparan. *Yang harus dibuktikan:* kesediaan kelurahan/CSR membiayai paket pencegahan musiman menjelang musim hujan.
- **5. Potensi Dampak Transformasional (15%):** Potensi penguatan kader 1 Rumah 1 Jumantik secara masif di kawasan padat penduduk. *Yang harus dibuktikan:* validasi ahli kesehatan lingkungan dan uji coba lapangan kecil bersama kader Jumantik nyata.
- **6. Kualitas Penyampaian & UX (10%):** Alur jelas dari *screening* gejala akut → 4 foto sudut rumah → kartu aksi murah 3M Plus & sirkulasi udara.

---

## RINGKASAN PERBANDINGAN 5 IDE BARU (CEK CEPAT ANTI-TUMPANG TINDIH & KEPATUHAN `AGENT.md`)

| Nama Ide | Domain Masalah Unik | Pembeda dari 12 Ide Eksisting | Perilaku *Reject-by-Default* & Non-Diagnosis | Validator Klinis yang Dibutuhkan (Rencana) | Margin AI vs Margin Kotor Riil |
|---|---|---|---|---|---|
| **BundaJaga AI** | Ibu hamil risiko tinggi & nifas 42 hari (Buku KIA) | Beda dari *KaderAsih* (balita stunting) & *MedisAsih* (pil lansia) | Menolak menenangkan gejala bahaya kebidanan; langsung rujuk Bidan/PONED/119 | Bidan koordinator / Dokter Sp.OG | 94,1% vs 41,6% |
| **PulihSadar AI** | Literasi resume pulang rawat inap, pra-operasi & hasil lab | Beda dari *SuaraWarga* (birokrasi) & *MedisAsih* (polifarmasi rutin) | Menolak tulisan buram, menolak tafsir lab tanpa rentang tercetak, rujuk IGD bila luka infeksi | Perawat *discharge* / Dokter umum RS | 98,0% vs 56,5% |
| **GerakPulih AI** | Fisioterapi mandiri pasca-stroke & sendi (*pose on-device*) | Beda dari *TuliSapa* (isyarat Tuli) & *KaderAsih* (ArUco balita) | Henti sesi instan bila pusing/nyeri; tolak latih jika visibilitas kamera <0,65 | Fisioterapis ber-STR / Dokter Sp.KFR | 98,3% vs 62,4% |
| **RagaKerja AI** | K3 fisik, *fatigue/microsleep* & ergonomi pekerja shift/kurir | Beda dari *SakuSobat* (keuangan) & *SobatTenang* (mental remaja) | Mengunci mode istirahat wajib saat gejala *near-miss microsleep* / nyeri dada; tidak aktif saat mengemudi | Dokter Spesialis Okupasi (Sp.Ok) / Ahli K3 | 96,7% vs 59,2% |
| **UdaraRumah AI** | Risiko lingkungan rumah terhadap ISPA balita & sarang DBD | Beda dari *WargaSiaga* (banjir RT) & *KaderAsih* (gizi balita) | Menolak inspeksi rumah jika balita sedang demam/sesak akut (rujuk MTBS/Puskesmas terlebih dahulu) | Ahli Kesehatan Lingkungan / Dokter Puskesmas | 99,4% vs 55,5% |
