# HW-02 — PulihSadar AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/plan2/03_ide_health_wellbeing.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **PulihSadar AI**
- **Tagline:** *Penerjemah Resume Pulang Rawat Inap, Daftar Tilik Persiapan Pra-Operasi & Pemantau Tanda Bahaya Luka Berbasis Konfirmasi Perawat*
- **Ringkasan:** **PulihSadar AI** adalah pendamping literasi perawatan transisi (*transitional care literacy*) bagi pasien dan keluarga di Indonesia saat menghadapi jadwal pra-operasi atau baru keluar dari rawat inap rumah sakit. Sistem menerima foto **Resume Medis Pulang**, lembar instruksi persiapan tindakan/operasi, hasil laboratorium dasar, atau surat rujukan berjenjang FKTP–FKRTL (setelah proses sensor nama/NIK di sisi klien), lalu menerjemahkan singkatan klinis rumit (seperti *NPO/puasa*, *mobilisasi bertahap*, *ganti verban steril*, atau tenggat masa berlaku rujukan) menjadi daftar tilik harian berbahasa Indonesia awam yang **wajib dikonfirmasi oleh perawat saat pemulangan (*discharge*) atau oleh pasien bersama ringkasan sumber aslinya**. Untuk pemantauan luka atau gejala pasca-perawatan, sistem bekerja dengan prinsip *Reject-by-Default*: menolak menebak kesembuhan luka atau menafsirkan ulang diagnosis lab secara mandiri, dan langsung mengarahkan ke poli asal atau IGD jika muncul tanda infeksi atau kegawatan.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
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

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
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

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Sensor Privasi + Ekstraksi Terpandu:** Pengguna menutup bagian identitas (Nama, NIK, Nomor Rekam Medis, Alamat) menggunakan kotak sensor di layar sebelum mengunggah foto resume medis, instruksi pra-operasi, atau tabel lab.
  2. **Penerjemahan Bahasa Awam dengan Rujukan Kutipan (*Evidence-Grounded Translation*):** Setiap baris penjelasan awam harus berdampingan dengan kutipan teks asli dari dokumen sehingga pasien/perawat dapat memeriksa ulang kesesuaiannya.
  3. **Gerbang Konfirmasi Perawat/Pasien (*Human-in-the-Loop*):** Sebelum daftar tilik pengingat aktif (misal H-1 jam 22.00 mulai puasa, H+3 jadwal ganti verban di FKTP, H+7 kontrol poli), pengguna atau perawat ruang *discharge* menekan tombol konfirmasi pada setiap poin kritis.
  4. **Pemantau Gejala Bahaya Luka & Lab Non-Diagnosis:** Untuk hasil lab, sistem **hanya** menandai nilai yang berada di luar rentang rujukan *yang tercetak pada kertas lab itu sendiri* (tanpa menginterpretasikan penyakit), sedangkan untuk keluhan pasca-pulang (demam $\ge 38^\circ\text{C}$, luka berbau/nanah, perdarahan merembes, sesak napas), sistem membunyikan peringatan **Reject-by-Default** agar segera ke IGD/poli asal.
- **Prinsip HCAI & Disclaimer Non-Diagnosis:** Setiap layar dan ringkasan menyatakan secara eksplisit bahwa sistem **bukan alat diagnosis medis dan bukan pengganti dokter DPJP, perawat ruang perawatan, ataupun apoteker**. Sistem menempatkan dokter/perawat sebagai otoritas tunggal (*DPJP-first*), menghindari ilusi "dokter saku", dan mencegah kesalahan fatal akibat salah membaca tulisan tangan dokter dengan memaksa penolakan apabila kejelasan teks di bawah ambang batas.

## 5) Arsitektur AI & Aliran Data Ringkas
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

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Kanvas *client-side masking* (tutup NIK/Nama sebelum kirim) | **LIVE** | Berjalan penuh di browser menggunakan HTML5 Canvas |
| Ekstraksi foto contoh resume pulang & jadwal pra-operasi sintetis | **LIVE (dengan Fallback)** | Memanggil `Gemini 2.5 Flash` + komparator numerik Python; fallback JSON cache bila koneksi aula putus |
| Generator daftar tilik H-3/H-1 + tombol verifikasi perawat | **LIVE** | Berjalan penuh dengan penyimpanan SQLite lokal |
| Pengingat WhatsApp H-1 puasa / perpanjangan rujukan | **SIMULASI** | Antarmuka pratinjau pesan WhatsApp & jadwal di web |
| Integrasi langsung SIMRS (Sistem Informasi Manajemen RS) / SatuSehat | **ROADMAP** | Membutuhkan perizinan & standar FHIR Kemenkes pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri memotret/memilih contoh lembar resume pulang penuh singkatan medis ("Post-op hari ke-3, NPO jam 24.00, kontrol poli H+7, rujukan FKTP habis tgl X"), menutup bagian nama pasien dengan jari di layar, dan dalam hitungan detik muncul daftar tilik terjemahan awam berdampingan dengan kutipan teks sumber serta penolakan tegas ketika tulisan tangan sengaja dibuat buram.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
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

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menyasar momen rawan yang sering terlewat (*transitional care gap* pasca-pulang & pra-operasi), sangat berbeda dengan pengingat pil rutin maupun birokrasi kelurahan.
- **2. Inovasi & Kualitas Solusi (20%):** Terjemahan *citation-anchored* + konfirmasi perawat saat pemulangan menjawab kekhawatiran klinis atas risiko halusinasi LLM generik.
- **3. Rancangan Implementasi AI (20%):** Komparasi lab dilakukan secara deterministik hanya terhadap rentang tercetak, bukan tebakan model. *Yang harus dibuktikan ke juri:* pengujian skenario dokumen buram dan penolakan angka lab tanpa rentang rujukan.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Proposisi ROI langsung bagi RS (mencegah slot kamar operasi terbuang karena pasien lupa puasa). *Yang harus dibuktikan:* kesediaan tim keperawatan/mutu RS menambahkan 30 detik verifikasi saat pasien pulang.
- **5. Potensi Dampak Transformasional (15%):** Mengurangi pembatalan tindakan dan *unplanned readmission*. *Yang harus dibuktikan:* uji keterbacaan pada pasien/keluarga berpendidikan dasar-menengah oleh validator keperawatan.
- **6. Kualitas Penyampaian & UX (10%):** Tampilan berdampingan "Kutipan Dokumen Asli ↔ Arti Bahasa Awam ↔ Daftar Tilik Harian" mudah dicerna juri dalam 60 detik.
