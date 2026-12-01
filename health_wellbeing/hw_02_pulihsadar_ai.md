# HW-02 — PulihSadar AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing (Versi Remediasi)

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Folder:** [Master Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | [Log Audit & Remediasi](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)  
**Status Dokumen:** Diremediasi dari temuan audit `plan2/pengujian/02_uji_health_wellbeing.md` (sinkronisasi `gpt-4o-mini-transcribe` & klip audio lokal di arsitektur/daftar harga, pembaruan status *auto-routing* `Gemini 2.5 Flash` -> `Gemini 3.5 Flash-Lite`, normalisasi kurs BI `Rp 18.392/USD`, pemisahan tegas verifikasi perawat vs draf pasien pada instruksi tulisan tangan kritis, perbaikan *freehand brush* PII, dan pengetatan pesan komparator lab).

---

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **PulihSadar AI**
- **Tagline:** *Penerjemah Resume Pulang Rawat Inap, Daftar Tilik Persiapan Pra-Operasi & Pemantau Tanda Bahaya Luka Berbasis Verifikasi Perawat*
- **Ringkasan:** **PulihSadar AI** adalah pendamping literasi perawatan transisi (*transitional care literacy*) bagi pasien dan keluarga di Indonesia saat menghadapi jadwal pra-operasi elektif atau baru keluar dari rawat inap rumah sakit. Sistem menerima foto **Resume Medis Pulang**, lembar instruksi pra-operasi cetak, hasil laboratorium dasar, atau surat rujukan berjenjang FKTP–FKRTL (setelah pengguna menyensor nama, NIK, dan diagnosis sensitif di badan teks memakai *freehand brush* HTML5 Canvas di perangkatnya), lalu menerjemahkan singkatan klinis rumit menjadi daftar tilik harian berbahasa Indonesia awam secara *citation-anchored* (berdampingan dengan kutipan sumber aslinya). Untuk mencegah *rubber-stamping* berbahaya oleh pasien awam, sistem membedakan tegas status **"Terverifikasi Perawat/Poli"** dari **"Draf Bacaan Mandiri"**, serta **menolak otomatis (*Reject-by-Default*)** tulisan tangan dokter pada instruksi kritis (jam puasa pra-operasi atau henti antikoagulan) hingga dikonfirmasi perawat. Komparator lab hanya menandai angka terhadap rentang tercetak tanpa pernah melabeli kondisi pasien "aman".

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Dalam alur pelayanan Jaminan Kesehatan Nasional (JKN/BPJS Kesehatan) di Indonesia, pasien menjalani pelayanan rujukan berjenjang dari Fasilitas Kesehatan Tingkat Pertama (FKTP/Puskesmas/Klinik) ke Fasilitas Kesehatan Rujukan Tingkat Lanjutan (FKRTL/RSUD/RS Swasta), kecuali dalam kondisi kegawatdaruratan medis `[TERVERIFIKASI: Perpres No. 82 Tahun 2018 Pasal 55 tentang Jaminan Kesehatan]`.
  - Saat pasien dipulangkan dari rawat inap atau dijadwalkan operasi elektif, keluarga menerima kertas resume medis atau lembar instruksi yang dipenuhi istilah medis berbahasa Inggris/Latin dan singkatan (*post-op, NPO, Hb, leukosit, drain, stop antikoagulan H-3, rujukan berlaku 90 hari*) dengan penjelasan lisan singkat dari petugas yang diburu waktu `[HIPOTESIS LAPANGAN]`.
  - Kesalahpahaman instruksi di rumah memicu pembatalan operasi mendadak (misalnya pasien tetap sarapan karena tidak memahami instruksi puasa cair/padat), infeksi luka operasi (*surgical site infection*) yang terlambat ditangani, atau keterlambatan perpanjangan rujukan FKTP `[ASUMSI KLINIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa pasien sering mengalami komplikasi pasca-rawat inap atau pembatalan operasi elektif? -> Karena instruksi persiapan pra-operasi, perawatan luka, dan jadwal kontrol tidak dijalankan secara tepat di rumah.
  2. *Why 2:* Mengapa instruksi rumah sakit tidak dijalankan secara tepat? -> Karena pasien dan keluarga lupa penjelasan lisan saat pulang yang penuh kecemasan, dan tidak memahami singkatan medis pada resume cetak/instruksi.
  3. *Why 3:* Mengapa resume pulang tetap sulit dipahami masyarakat awam? -> Karena dokumen medis dirancang sebagai komunikasi antar-tenaga medis, bukan materi edukasi berpusat pada pasien.
  4. *Why 4:* Mengapa perawat atau dokter poli tidak sempat menjelaskan ulang berkali-kali setelah pasien pulang? -> Karena tingginya rasio pasien di ruang perawatan dan poli RS membuat waktu edukasi sangat sempit (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak tersedia jembatan literasi perawatan transisi yang mengikat terjemahan awam pada kutipan asli dokumen RS sekaligus memisahkan tegas mana instruksi kritis yang wajib disahkan perawat/poli.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bapak Hendra (48 tahun), pekerja bengkel di Cimahi, yang merawat istrinya pasca-operasi kista/laparotomi dan harus mengurus jadwal kontrol poli serta perawatan luka di rumah sambil tetap bekerja.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ners Maya (31 tahun), perawat poli pra-anestesi / kamar bedah elektif RS swasta yang ingin memastikan pasien memahami poin puasa pra-operasi melalui verifikasi cepat *1-click template* (<20 detik) agar slot kamar operasi tidak terbuang sia-sia.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik PulihSadar AI |
|---|---|---|---|
| **Kertas Resume Medis & Brosur Cetakan RS** | Legal, resmi dari dokter penanggung jawab pelayanan (DPJP) | Istilah medis padat singkatan, kertas mudah hilang/kusut, tidak memberi pengingat H-1 puasa atau masa berlaku rujukan | Mengubah teks resume cetak menjadi daftar tilik bertahap bahasa awam lengkap dengan kutipan poin sumber aslinya |
| **Mencari Istilah Medis / Hasil Lab di Mesin Pencari atau ChatGPT Umum** | Instan dan gratis | Memicu kepanikan (*cyberchondria*), tidak terikat pada konteks dokumen pasien, rentan mengarang saran dosis/obat | Terikat kaku pada dokumen yang diunggah (*citation-anchored*), menolak memberi diagnosis atau mengubah terapi dokter |
| **Aplikasi Mobile JKN** | Resmi untuk antrean & cek kepesertaan/rujukan dasar | Berfungsi administratif, tidak menerjemahkan isi instruksi klinis pasca-rawat inap atau daftar tilik persiapan operasi | Melengkapi alur administratif dengan panduan literasi perawatan transisi harian di rumah |
| **Buku Catatan Tulis Tangan Keluarga** | Murah, fleksibel | Bergantung pada daya ingat dan pemahaman awal keluarga saat mendengarkan penjelasan perawat yang cepat | Mengurangi kesalahan catat awal dengan verifikasi silang dokumen fisik dan pengingat H-3/H-1 terstruktur |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Sensor Privasi *Freehand Brush* di Sisi Klien:** Sebelum foto diunggah, pasien/keluarga menutup seluruh area identitas dan informasi sensitif (kepala surat, *header/footer*, No. RM, maupun nama/diagnosis sensitif yang tertulis di awal paragraf badan resume) memakai kuas sensor hitam bebas (*freehand redaction brush*) pada HTML5 Canvas di perangkat pengguna, dibantu deteksi pola lokal ringan (regex/OCR kata kunci) sebagai pengingat area yang mungkin terlewat.
  2. **Penerjemahan *Citation-Anchored* & Pemisahan Status Verifikasi:** Setiap baris penjelasan awam tampil berdampingan dengan kutipan teks asli dokumen. Sistem **tidak lagi menyamakan** klik pasien dengan verifikasi perawat:
     - **Jalur Terverifikasi Nakes (Utama di Poli Pra-Anestesi / Klinik Bedah):** Perawat mengonfirmasi atau mengaktifkan daftar tilik pra-operasi dari template RS dalam <20 detik.
     - **Jalur Draf Mandiri Pasien (Berbatas Ketat):** Untuk dokumen pulang yang diunggah sendiri oleh pasien di rumah, setiap instruksi berisiko tinggi (jam puasa pra-operasi, penghentian pengencer darah/antikoagulan, aturan dosis obat) yang berupa **tulisan tangan** atau berkeyakinan rendah **ditolak otomatis (*Reject-by-Default*)** dan wajib dikonfirmasi langsung ke perawat/apoteker.
  3. **Komparator Lab Non-Diagnosis + Penafian Ketat:** Sistem membandingkan angka lab **hanya** terhadap rentang rujukan yang tercetak pada lembar lab yang sama. Sistem **dilarang keras** menampilkan label "Normal/Aman" (mengingat sepsis awal atau penurunan Hb pasca-operasi bisa tetap berada di dalam rentang rujukan umum); label resmi selalu berbunyi: *"Sesuai rentang tercetak kertas lab — tetap wajib ditafsirkan oleh DPJP bersama kondisi fisik Anda"*. Untuk tanda infeksi/bahaya pasca-pulang (demam $\ge 38^\circ\text{C}$, luka berbau/nanah, perdarahan merembes, sesak napas), sistem membunyikan *Reject-by-Default* segera ke IGD/poli asal.
- **Prinsip HCAI & Disclaimer Non-Diagnosis:** Setiap layar dan ringkasan menyatakan secara eksplisit bahwa sistem **bukan alat diagnosis medis dan bukan pengganti dokter DPJP, perawat ruang perawatan, ataupun apoteker**.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** *(tujuan aktif auto-routing Google per `2026-12-01` bagi seri `Gemini 2.5 Flash` yang telah deprecated)* untuk pembacaan Vision + Structured Output tabel lab dan teks resume medis cetak; (b) **`gpt-4o-mini`** untuk penyederhanaan istilah medis ke Bahasa Indonesia awam dengan skema JSON *citation-anchored*; (c) **`gpt-4o-mini-transcribe`** (opsional, maks 5 menit/siklus) untuk transkripsi pertanyaan suara pasien terhadap poin daftar tilik yang sudah terkonfirmasi.
  - *Deterministik:* (a) Validator angka dan satuan lab terhadap rentang rujukan tercetak (komparasi numerik Python murni tanpa LLM); (b) Kalkulator mundur jadwal persiapan pra-operasi (H-3, H-1, jam puasa) dan tenggat rujukan 90 hari; (c) Mesin aturan *red flag* pasca-pulang (demam, nanah, sesak, nyeri dada); (d) **Klip audio lokal statis pre-recorded** untuk membaca pengingat/peringatan darurat secara luring tanpa TTS cloud.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input:* Foto kertas resume medis/hasil lab dari kamera ponsel pasien/keluarga (dan klip audio pertanyaan opsional).
  2. *Titik Pertama & Redaksi:* Modul **HTML5 Canvas *freehand redaction brush*** di **perangkat pengguna** menyensor area kepala surat, *footer*, maupun nama/diagnosis sensitif di tengah paragraf sebelum gambar diunggah. Gambar tersensor dikirim via HTTPS/TLS ke backend Indonesia lalu ke API `Gemini 3.5 Flash-Lite` (transfer lintas negara Pasal 56 UU PDP), sedangkan audio pertanyaan opsional dikirim ke `gpt-4o-mini-transcribe`. *Kejujuran teknis:* regex teks tidak bekerja pada piksel mentah jika pengguna melewatkan teks di badan surat; pada adopsi B2B klinik bedah, alur paling aman adalah input teks terstruktur anonim langsung oleh perawat poli.
  3. *Consent & Retensi:* Persetujuan eksplisit dari **pasien sebagai subjek data** (atau wali sah bila pasien lemah pasca-operasi). Foto asli dihapus dari server segera setelah ekstraksi terstruktur selesai dikonfirmasi; yang tersimpan hanya teks daftar tilik tanpa foto mentah selama siklus pemulihan 30 hari (bukan *"zero retention"*).
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Tulisan Tangan Dokter Tidak Terbaca:* Tulisan sambung manual berisiko salah baca angka (`500` vs `800`, `jam 02.00` vs `08.00`) `[BELUM DIUJI PADA KORPUS RESUME INDONESIA]`. **Pencegahan:** Sistem menolak (*Reject-by-Default*) menerbitkan daftar tilik instruksi kritis (puasa, henti antikoagulan, dosis obat) dari tulisan tangan tanpa konfirmasi eksplisit perawat/apoteker.
  - *False Reassurance Nilai Lab Dalam Rentang Tercetak:* Hb turun drastis namun masih di batas bawah atau leukosit awal infeksi ditangani sebagai "aman". **Pencegahan:** Melarang kata "Aman/Normal" dan selalu menyandingkan pengingat tanda bahaya klinis fisik (demam, lemas, pucat, nyeri luka bertambah).
  - *Rencana Evaluasi Keselamatan:* Uji pada minimal 80 dokumen resume/lab anonim sintetis (cetakan ketik, tulisan tangan, dan foto miring) yang dinilai oleh validator ahli (dokter umum & perawat bedah RS) untuk mengukur *precision*, *recall*, dan *confusion matrix* pada penolakan tulisan tangan kritis, penolakan dokumen tanpa rentang rujukan, serta akurasi *citation-anchoring* `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Analisis Foto Resume/Lab:* Masking *freehand* klien lokal (50 ms p50 / 100 ms p95) + unggah & jaringan (600 ms / 1.800 ms) + VLM `Gemini 3.5 Flash-Lite` & penyederhanaan `gpt-4o-mini` (1.600 ms / 3.800 ms) + komparator lab deterministik (10 ms / 30 ms) + render daftar tilik & klip audio lokal (50 ms / 120 ms) = **Total ~2.310 ms p50 / ~5.850 ms p95**.
  - *Jalur Tanya Suara Opsional:* + unggah audio & `gpt-4o-mini-transcribe` (+600 ms p50 / +1.400 ms p95) -> **Total ~2.910 ms p50 / ~7.250 ms p95** (dengan fallback tombol FAQ lokal).
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - **`Gemini 3.5 Flash-Lite`:** `$0,30 / 1 juta input`, `$2,50 / 1 juta output` *(tujuan auto-routing aktif bagi `gemini-2.5-flash` yang berstatus deprecated per 1 Des 2026)* `[TERVERIFIKASI per 2026-12-01]`.
  - **`gpt-4o-mini`:** `$0,15 / 1 juta input`, `$0,60 / 1 juta output`; **`gpt-4o-mini-transcribe`:** `$0,003 / menit` `[TERVERIFIKASI per 2026-12-01]`.
  - **Audio Keluaran:** Klip audio lokal statis (`Rp 0`).
  - **Kurs Acuan:** Kurs tengah BI per `2026-12-01` = **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Kanvas HTML5 *freehand black-box brush* sebelum unggah | **LIVE** | Berjalan penuh di browser pengguna |
| Ekstraksi contoh resume cetak/pra-operasi + komparator lab Python | **LIVE (dengan Fallback)** | Memanggil **`Gemini 3.5 Flash-Lite`** + komparator deterministik; fallback JSON cache lokal bila Wi-Fi aula mati |
| Pemisahan status "Draf Pasien" vs "Terverifikasi Perawat" + penolakan tulisan tangan kritis | **LIVE** | Berjalan di backend SQLite lokal dengan tampilan peran pasien & perawat |
| Pengingat WhatsApp H-1 puasa / kontrol & tanya suara opsional | **SIMULASI / LIVE Opsional** | Pratinjau WhatsApp disimulasikan di layar; suara opsional punya fallback tombol teks lokal |
| Integrasi langsung SIMRS / SatuSehat | **ROADMAP** | Membutuhkan standar FHIR Kemenkes & izin RS pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri menutup bagian nama dan diagnosis di badan surat memakai kuas hitam bebas pada layar, melihat terjemahan *citation-anchored* berdampingan dengan kutipan asli dan angka lab yang menolak memberi vonis "aman", lalu menyaksikan sistem secara otomatis memblokir (*Reject-by-Default*) lembar instruksi puasa tulisan tangan cakar ayam hingga disahkan perawat poli.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2B SaaS per episode pra-operasi elektif / rawat inap** yang menyasar **Klinik Bedah Utama & RS Swasta** terlebih dahulu (ROI langsung: mencegah pembatalan mendadak slot kamar operasi bernilai jutaan rupiah akibat pasien salah puasa), lalu berkembang ke RSUD BLUD. Harga asumsi: **`Rp 25.000 / pasien / siklus pemulihan 30 hari`** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Pasien / Siklus 30 Hari, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 4 ekstraksi foto dokumen/lab (`Gemini 3.5 Flash-Lite`: `~8.000 in, 2.000 out = $0,0074`) + 20 sesi tanya-jawab *citation-anchored* (`gpt-4o-mini`: `~30.000 in, 8.000 out = $0,0093`) + 5 menit input suara (`gpt-4o-mini-transcribe` = `$0,015`) = **`$0,0317 × Rp 18.392 ≈ Rp 583 / siklus`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (6 pesan WhatsApp Utility kritis H-1 puasa, H+3 cek luka, rujukan):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `6 × Rp 395,88` = **`Rp 2.375 / siklus`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `6 × Rp 510,38` = **`Rp 3.062 / siklus`**.
  - *Biaya Hosting & Penyimpanan Terenkripsi:* **`Rp 1.500 / siklus`** `[ASUMSI]`.
  - *Biaya Operasional & Integrasi Layanan:* **`Rp 2.500 / siklus`** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Klinis & Audit Keamanan:* **`Rp 4.000 / siklus`** `[ASUMSI]`.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 583 + Rp 2.375 + Rp 1.500 + Rp 2.500 + Rp 4.000` = **`Rp 10.958 / siklus`**.
    - Skenario B (WA USD): `Rp 583 + Rp 3.062 + Rp 1.500 + Rp 2.500 + Rp 4.000` = **`Rp 11.645 / siklus`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(25.000 − 583) / 25.000` = **`97,7%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`56,2%`** (Skenario A WA IDR) atau **`53,4%`** (Skenario B WA USD).
  - *Catatan CAC & Churn:* Penjualan B2B ke RS/klinik bedah membutuhkan siklus adopsi 4–8 bulan (lebih cepat di RS/klinik bedah swasta dibanding RSUD), namun kontrak institusional tahunan menstabilkan pendapatan di luar *churn* episode 30 hari pasien.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.8** (kualitas layanan kesehatan yang aman dalam cakupan JKN) serta **SDG 10.2** (inklusi literasi medis pasien non-akademik).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menyasar *transitional care gap* pasca-pulang RS & pra-operasi elektif yang berujung pembatalan tindakan dan infeksi luka, berbeda tegas dari pengingat pil maupun birokrasi kelurahan.
- **2. Inovasi & Kualitas Solusi (20%):** Terjemahan *citation-anchored*, pemisahan tegas status terverifikasi perawat vs draf pasien, serta penolakan tulisan tangan instruksi kritis menjawab risiko halusinasi LLM klinis.
- **3. Rancangan Implementasi AI (20%):** Komparator lab deterministik hanya pada rentang tercetak + *freehand redaction brush* klien sebelum data dikirim ke `Gemini 3.5 Flash-Lite`. *Yang harus dibuktikan ke juri:* akurasi penolakan dokumen tulisan tangan buram dan uji 80 sampel resume sintetis.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Proposisi ROI tajam bagi klinik bedah/RS swasta (Rp 25.000/siklus vs kerugian jutaan rupiah per batal kamar operasi), dengan margin riil sehat (`53,4%–56,2%`) pada kurs aktual BI. *Yang harus dibuktikan:* kesediaan perawat poli pra-anestesi melakukan verifikasi <20 detik via template.
- **5. Potensi Dampak Transformasional (15%):** Menurunkan pembatalan operasi dan keterlambatan deteksi infeksi luka. *Yang harus dibuktikan:* uji keterbacaan bersama perawat dan pasien awam.
- **6. Kualitas Penyampaian & UX (10%):** Tampilan berdampingan kutipan asli $\leftrightarrow$ bahasa awam $\leftrightarrow$ daftar tilik yang langsung dapat dipahami juri dalam 60 detik.
