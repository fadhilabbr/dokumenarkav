# EKSPLORASI IDE BARU HEALTH & WELLBEING (HW-16 s.d. HW-20) — HACKVIDIA 11.0 ITB
## Pertolongan Pertama, Alergen Pangan, Tidur, Cedera Olahraga & Navigasi Faskes

**Dokumen:** `health_wellbeing/eksplorasi_ide/03_ide_keselamatan_dan_faskes.md`  
**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema Sentral:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (Seksi 2–10 & 12), [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md)  
**Tanggal Sinkronisasi & Verifikasi Acuan:** `2026-12-01`  

---

## BAGIAN A: KERANGKA HCAI, STANDAR MODEL/TARIF (`2026-12-01`) & PEMETAAN ANTI-DUPLIKASI

### A.1 Standar Acuan Model, Tarif, dan Kurs Seragam (`2026-12-01`)
Seluruh 5 ide baru (`HW-16` s.d. `HW-20`) memakai satu basis acuan terverifikasi per `2026-12-01` yang identik dengan [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md):
- **Kurs Tengah Bank Indonesia (`2026-12-01`):** **`Rp 18.392 / USD`** `[TERVERIFIKASI per 2026-12-01]`.
- **VLM Aktif:** **`Gemini 3.5 Flash-Lite`** (`$0,30 / 1 juta token input`, `$2,50 / 1 juta token output`) `[TERVERIFIKASI per 2026-12-01]`.
- **LLM Aktif:** **`gpt-4o-mini`** (`$0,15 / 1 juta token input`, `$0,60 / 1 juta token output`) `[TERVERIFIKASI per 2026-12-01]`.
- **STT Aktif:** **`gpt-4o-mini-transcribe`** (`$0,003 / menit audio`) `[TERVERIFIKASI per 2026-12-01]`.
- **Keluaran Audio:** **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA, **`Rp 0`**, berjalan luring tanpa ketergantungan layanan TTS daring).
- **Tarif WhatsApp Cloud API Utility Indonesia (`+62`)** *(hanya digunakan pada solusi yang memang memerlukan pengingat asinkron WA, yakni `HW-19`, dengan dua skenario)*:
  - **Skenario A (Meta IDR Rate Card):** `Rp 356,65 + PPN 11% = Rp 395,88 / pesan`.
  - **Skenario B (Penagihan USD BSP):** `$0,0250 + PPN 11% = $0,02775 × Rp 18.392 = Rp 510,38 / pesan`.

### A.2 Pemetaan Anti-Duplikasi terhadap Portofolio Eksisting
Kelima ide berikut mengisi ruang masalah spesifik yang **tidak tumpang tindih** dengan seluruh ide sebelumnya:
- **Terhadap `HW-01`–`HW-05`:** Tidak mengulang pemantauan kehamilan/nifas (*BundaJaga*), resume pulang RS & lab (*PulihSadar*), fisioterapi duduk pasca-stroke *on-device* (*GerakPulih*), K3 pekerja shift gudang/kurir (*RagaKerja*), maupun inspeksi sarang nyamuk/ISPA rumah (*UdaraRumah*).
- **Terhadap 12 ide `plans/` & 20 ide `plan2/`:** Tidak menyentuh polifarmasi lansia (*MedisAsih*), PFA/CBT mental remaja (*SobatTenang*), indeks glikemik warteg (*PanduGula*), peringatan banjir RT/RW (*WargaSiaga*), penghematan sisa kulkas (*KulkasTepat*), maupun dokumen birokrasi kelurahan (*SuaraWarga*).
- **Terhadap `HW-06`–`HW-15`:** Tidak menyentuh TBC, hemodialisis, asma/PPOK, dekubitus, hipertensi/natrium, imunisasi/KPSP, menstruasi/TTD remaja, kesehatan gigi anak, miopia/mata gawai, maupun *caregiver burnout*.

### A.3 Ringkasan Portofolio `HW-16` s.d. `HW-20`

| Kode & Nama Ide | Fokus Masalah Nyata | Jalur Inti Deterministik vs AI | Harga, COGS & Margin Riil `[ASUMSI]` |
|---|---|---|---|
| **HW-16 — SigapRumah AI** | P3K darurat rumah tangga luring anti-mitos (luka bakar, tersedak, gigitan) + pemicu 119 | Darurat: graf aturan P3K lokal & klip audio luring (0 panggilan cloud); Pra-darurat: audit kotak P3K (`Gemini 3.5 Flash-Lite`) & kuis (`gpt-4o-mini`) | Harga `Rp 10.000/bln` · AI `Rp 256` · WA `Rp 0` · COGS `Rp 4.256` · Margin Riil **`57,4%`** |
| **HW-17 — CekAlergen AI** | Pemeriksa alergen & kontaminasi silang kemasan pangan terdaftar BPOM | VLM baca teks label (`Gemini 3.5 Flash-Lite`) -> kamus sinonim alergen BPOM & *Reject-by-Default* foto buram/jejak tak pasti | Harga `Rp 19.000/bln` · AI `Rp 1.277` · WA `Rp 0` · COGS `Rp 7.277` · Margin Riil **`61,7%`** |
| **HW-18 — JedaMalam AI** | Pendamping higiene tidur & ritme sirkadian non-klinis mahasiswa/pekerja | Kalkulator jendela kafein/jam bangun & *red flag* OSA/krisis deterministik + adaptasi jadwal (`gpt-4o-mini`) + audio relaksasi lokal | Harga `Rp 15.000/bln` · AI `Rp 560` · WA `Rp 0` · COGS `Rp 5.760` · Margin Riil **`61,6%`** |
| **HW-19 — LagaAman AI** | Pencegah cedera olahraga rekreasional amatir (*weekend warriors*) | Kalkulator beban latihan & triase nyeri sendi deterministik + opsional cek aus sol (`Gemini 3.5 Flash-Lite`) + pengingat WA | Harga `Rp 18.000/bln` · AI `Rp 409` · COGS `Rp 7.193` (WA IDR) / `Rp 7.651` (WA USD) · Margin Riil **`57,5%–60,0%`** |
| **HW-20 — RuntutKeluh AI** | Penyusun kronologi gejala terstruktur (*OLDCARTS*) dialek/awam pra-Puskesmas/IGD | Gerbang darurat IGD/119 deterministik + transkripsi suara awam (`gpt-4o-mini-transcribe`) -> kartu *OLDCARTS* verbatim tanpa diagnosis | Harga `Rp 12.000/bln` · AI `Rp 447` · WA `Rp 0` · COGS `Rp 4.647` · Margin Riil **`61,3%`** |

---

## BAGIAN B: 5 IDE SOLUSI BARU (`HW-16` s.d. `HW-20`)

---

# HW-16 — SigapRumah AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **SigapRumah AI**
- **Tagline:** *Panduan Pertolongan Pertama Rumah Tangga Luring Anti-Mitos dan Pemicu Panggilan Darurat 119 Instan*
- **Ringkasan:** **SigapRumah AI** adalah pendamping pertolongan pertama pada kecelakaan (P3K) rumah tangga berbasis PWA *offline-first* yang memisahkan tegas jalur **darurat luring instan** dari jalur **kesiapsiagaan pra-darurat berbantuan AI**. Ketika terjadi insiden rumah tangga seperti tersiram minyak panas/air mendidih, anak atau lansia tersedak, luka sayat berdarah, atau gigitan hewan, keluarga sering panik lalu menerapkan mitos berbahaya (mengoleskan pasta gigi/kecap/mentega pada luka bakar atau mengikat torniket erat pada gigitan ular). Pada saat mode darurat dibuka, sistem bekerja sepenuhnya di perangkat tanpa ketergantungan jaringan internet maupun inferensi LLM (0 byte data keluar perangkat pada jalur darurat), menampilkan langkah visual kontras tinggi yang dipandu **klip audio lokal statis luring**, peringatan langsung anti-mitos, dan tombol pemicu cepat **Call Center 119 (SPGDT)**. Di luar situasi darurat, AI berperan membantu keluarga mengaudit isi kotak P3K rumah lewat foto (`Gemini 3.5 Flash-Lite`) dan melatih kesiapsiagaan anti-mitos secara interaktif (`gpt-4o-mini`).

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Survei Kesehatan Indonesia (**SKI 2023**, Kemenkes RI) melaporkan prevalensi cedera nasional berada pada kisaran sekitar **9,2%–12%** tergantung batasan indikator analisis, dengan lingkungan rumah tangga sebagai salah satu lokasi kejadian cedera yang dominan akibat jatuh, benda tajam, serta insiden domestik lainnya `[TERVERIFIKASI: Kemenkes RI SKI, 2023 — rincian persentase sub-lokasi rumah tangga perlu merujuk langsung buku utama SKI 2023 Dalam Angka]`.
  - Pemerintah Indonesia telah menetapkan **Sistem Penanggulangan Gawat Darurat Terpadu (SPGDT)** berbasis **Call Center 119** dan *Public Safety Center* (PSC) kabupaten/kota `[TERVERIFIKASI: Permenkes No. 19 Tahun 2016 tentang SPGDT]`.
  - Di lapangan, kepanikan saat 3–5 menit pertama insiden domestik kerap memicu penanganan awal keliru berbasis mitos turun-temurun—seperti mengoleskan pasta gigi, minyak goreng dingin, mentega, atau kecap ke luka bakar (yang memerangkap panas dan meningkatkan risiko infeksi), memberi minum paksa saat korban tersedak berat, atau mengisap luka gigitan ular `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa luka bakar ringan rumah tangga atau insiden tersedak sering memburuk sebelum pasien tiba di IGD? -> Karena 5 menit pertama diisi tindakan pertolongan awal keliru atau keterlambatan memanggil bantuan medis.
  2. *Why 2:* Mengapa keluarga masih mengoleskan pasta gigi pada luka bakar atau menunda menghubungi 119? -> Karena saat panik, otak mengandalkan kebiasaan lisan sekitar yang dianggap wajar serta tidak tahu pasti kapan kondisi masuk kategori gawat darurat.
  3. *Why 3:* Mengapa keluarga tidak mencari panduan medis resmi di internet saat kejadian berlangsung? -> Karena mengetik di mesin pencari saat tangan gemetar atau saat sinyal rumah buruk memakan waktu berharga, dan hasil pencarian penuh artikel panjang serta iklan.
  4. *Why 4:* Mengapa buku saku P3K kertas atau kotak P3K jarang membantu saat krisis? -> Karena buku saku sering hilang/tertinggal di lemari, teksnya kecil untuk dibaca di kondisi panik, dan isi kotak P3K rumah sering kedaluwarsa tanpa disadari (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada panduan P3K rumah tangga yang memastikan jalur krisis berjalan deterministik dan luring seketika bersama pemicu 119, sementara AI ditempatkan secara aman di fase pra-darurat untuk audit kotak P3K dan latihan anti-mitos.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Rani (34 tahun), ibu rumah tangga dengan anak usia 4 tahun dan orang tua lansia di Depok, yang sehari-hari mengandalkan asisten rumah tangga (ART) paruh waktu saat bekerja dan ingin memastikan siapa pun di rumah tahu langkah P3K benar bila terjadi cipratan minyak atau tersedak.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bapak Hendro (42 tahun), koordinator UKS / pengelola *daycare* swasta yang membutuhkan alat audit kesiapan kotak P3K berkala dan materi simulasi anti-mitos untuk para pengasuh anak.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik SigapRumah AI |
|---|---|---|---|
| **Buku Saku / Poster P3K PMI & Kemenkes** | Standar medis resmi, gratis/murah, tanpa baterai | Pasif saat panik, tidak bersuara, tidak memeriksa kelengkapan atau kedaluwarsa kotak P3K rumah | Mengubah protokol resmi menjadi panduan langkah tunggal bersuara luring + tombol pemicu 119, sekaligus audit foto kotak P3K pra-insiden |
| **Mengetik di Google / Tanya Chatbot AI Umum Saat Darurat** | Akses informasi luas | Butuh sinyal internet stabil, lambat, berisiko halusinasi dosis atau menyarankan pengobatan rumahan yang tidak terkurasi | Jalur darurat berjalan murni lokal tanpa LLM dan tanpa internet; mencegah saran obat bebas atau mitos |
| **Aplikasi P3K Asing (misal Red Cross First Aid)** | Materi teruji di negara asal | Sebagian besar berbahasa Inggris, nomor darurat bawaan `911`/`999`, tidak membahas mitos spesifik Indonesia (odol/kecap) | Berbahasa Indonesia awam, terhubung ke nomor darurat `119` Indonesia, dan secara aktif mencegat mitos lokal |
| **Menelpon Keluarga/Tetangga Saat Panik** | Dukungan emosional cepat | Kerabat sering ikut panik atau justru menyarankan mitos turun-temurun | Memberi instruksi tenang bersuara lokal sambil tetap menyiapkan panggilan darurat ke 119/IGD |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama (Pemisahan Tegas Fase Darurat Luring vs Fase Kesiapsiagaan AI):**
  1. **Jalur Darurat Luring Seketika (Tanpa LLM, Tanpa Internet):** Pada layar beranda, empat kartu besar darurat (*Luka Bakar/Minyak*, *Tersedak*, *Perdarahan Hebat*, *Gigitan Hewan/Sengatan*) tersimpan di cache lokal Service Worker PWA. Satu ketukan langsung memutar **klip audio lokal statis** berirama tenang langkah-demi-langkah (misalnya: *"Alirkan air keran biasa 20 menit — JANGAN oleskan odol, mentega, atau kecap"*), lengkap dengan penghitung waktu mundur 20 menit di layar.
  2. **Pemicu 119 Instan & Kartu Kondisi Gawat (*Red Flag*):** Tombol merah **`Panggil 119 / IGD`** selalu tersemat di bagian atas layar darurat. Untuk kasus berisiko tinggi (luka bakar wajah/listrik/kimia atau luas melebihi telapak tangan korban, korban tersedak tidak bisa batuk/membiru, gigitan ular berbisa atau anjing curiga rabies, perdarahan tidak berhenti dalam 10 menit), sistem memblokir langkah perawatan rumah dan mengarahkan segera ke panggilan `119` serta IGD terdekat *(catatan platform: tautan `tel:119` langsung memicu dialer pada peramban seluler Android/iOS, sedangkan pada desktop menampilkan nomor 119 dan daftar panduan PSC)* `[TERVERIFIKASI secara perilaku Web API standar]`.
  3. **Jalur Kesiapsiagaan Pra-Darurat Berbantuan AI (Saat Tidak Panik):**
     - **Audit Kotak P3K Rumah (`Gemini 3.5 Flash-Lite`):** Pengguna memotret isi kotak P3K di meja tanpa menyertakan wajah atau identitas pribadi; VLM memeriksa item dasar (kasa steril, cairan NaCl 0,9%, plester, perban, gunting tumpul) serta menandai bila ada salep tak berlabel atau bahan rumahan keliru di dalam kotak. Apabila tanggal kedaluwarsa di kemasan buram/terpotong, sistem **menolak menebak (*Reject-by-Default*)** dan meminta cek manual langsung oleh pengguna.
     - **Latihan Skenario Anti-Mitos (`gpt-4o-mini` + `gpt-4o-mini-transcribe` opsional):** Pengguna atau ART berlatih kuis interaktif 3 menit dengan penjelasan dari basis pengetahuan P3K terkurasi.
- **Prinsip HCAI & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** Setiap layar dan klip suara menyatakan sistem **bukan alat diagnosis medis, tidak menggantikan dokter, paramedis, maupun operator Call Center 119**, dan hanya menyajikan panduan pertolongan pertama sementara sebelum pertolongan profesional.
  - **No Confidence Score:** Tidak ada skor keyakinan seperti *"Luka 98% Ringan"*.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Deterministik (Jalur Darurat Inti):* (a) Graf pohon keputusan P3K Kemenkes/PMI tervalidasi lokal di peramban/Service Worker; (b) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg`, `Rp 0`, berjalan luring penuh tanpa panggilan jaringan setelah aset awal PWA terunduh); (c) *Timer* bilas air 20 menit & *timer* tekan perdarahan 10 menit; (d) Pemicu `tel:119` dan kartu informasi lokasi/PSC.
  - *Probabilistik (Hanya Jalur Kesiapsiagaan Pra-Darurat):* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) untuk inventarisasi isi kotak P3K dari foto; (b) **`gpt-4o-mini-transcribe`** untuk input suara latihan kuis kesiapsiagaan (opsional); (c) **`gpt-4o-mini`** untuk tanya-jawab kuis kesiapsiagaan terkunci pada basis teks terkurasi (tidak pernah aktif di jalur krisis).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Jalur Darurat:* Input ketukan tombol diproses **sepenuhnya di peramban pengguna (0 panggilan jaringan)**; tidak ada foto luka, audio korban, atau identitas yang dikirim ke server mana pun pada jalur darurat.
  2. *Jalur Pra-Darurat (Audit Kotak P3K & Kuis):* Foto kotak P3K (dengan panduan bingkai agar tanpa wajah/identitas keluarga) atau audio tanya-jawab latihan dikirim via HTTPS/TLS ke backend Indonesia lalu ke API `Gemini 3.5 Flash-Lite` / `gpt-4o-mini-transcribe` / `gpt-4o-mini` (transfer lintas negara sesuai Pasal 56 UU PDP). *Kejujuran teknis:* sistem tidak memotret luka korban pada versi awal untuk mencegah kebocoran foto medis sensitif maupun kesalahan estimasi kedalaman luka oleh VLM; foto audit kotak P3K dihapus segera setelah daftar item selesai diekstrak.
  3. *Consent & Retensi:* Persetujuan eksplisit pengguna dewasa/pengelola rumah saat mengaktifkan fitur AI pra-darurat; data yang disimpan hanya checklist inventaris kotak P3K dan skor latihan (bukan *"zero retention"*).
- **Batas Teknis & Mode Kegagalan Berbahaya:**
  - *VLM Salah Membaca Tanggal Kedaluwarsa Kotak P3K atau Mengira Botol Obat Mirip:* **Pencegahan:** *Reject-by-Default* wajib pada angka tanggal kedaluwarsa yang buram/kecil; sistem selalu mewajibkan pengguna mengetuk konfirmasi fisik pada tanggal tertera.
  - *Ketergantungan Layanan 119 di Daerah yang Belum Terintegrasi Penuh:* **Pencegahan:** Menyediakan kolom nomor darurat cadangan yang dapat diisi pengguna saat *onboarding* (nomor IGD RS terdekat dan Puskesmas 24 jam setempat) di sebelah tombol `119`.
  - *Rencana Evaluasi Keselamatan:* Wajib ditinjau oleh **dokter IGD & pelatih P3K bersertifikat PMI** sebelum uji lapangan (`[BELUM DIUJI SECARA KLINIS]`). Evaluasi teknis meliputi: (a) uji luring PWA Service Worker di mode pesawat pada 5 jenis perangkat Android/iOS; (b) uji 40 foto kotak P3K (terang, redup, buram, isi tak standar) untuk mengukur *precision*, *recall*, dan *confusion matrix* penolakan foto buram; (c) uji 30 pertanyaan jebakan mitos pada modul kuis `gpt-4o-mini` `[TARGET, BELUM DIUJI]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Panduan P3K Darurat Luring (Cache Service Worker):* Ketukan kartu lokal (10 ms p50 / 20 ms p95) + mesin graf aturan deterministik (5 ms / 15 ms) + render instruksi & putar klip audio lokal statis + tombol 119 (15 ms / 40 ms) = **Total ~30 ms p50 / ~75 ms p95 (luring, 0 ms cloud)**.
  - *Jalur Audit Foto Kotak P3K (Pra-Darurat):* Masking/crop lokal (40 ms / 80 ms) + unggah & jaringan (500 ms / 1.500 ms) + VLM `Gemini 3.5 Flash-Lite` (1.100 ms / 2.500 ms) + aturan daftar mitos deterministik (15 ms / 35 ms) + render kartu hasil (40 ms / 90 ms) = **Total ~1.695 ms p50 / ~4.205 ms p95**.
  - *Jalur Tanya Kesiapsiagaan Suara Opsional (Pra-Darurat):* Unggah audio & jaringan (400 ms / 1.100 ms) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + LLM `gpt-4o-mini` (650 ms / 1.500 ms) + render & audio lokal (30 ms / 70 ms) = **Total ~1.680 ms p50 / ~4.070 ms p95**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| 4 Alur P3K darurat deterministik (luka bakar, tersedak, perdarahan, gigitan) + klip audio lokal statis + mode luring Service Worker | **LIVE** | Berjalan penuh di browser HP/laptop meski Wi-Fi dimatikan |
| Tombol pemicu `tel:119` & daftar nomor IGD lokal yang bisa disunting | **LIVE / SIMULASI Panggilan** | Tautan `tel:119` aktif di ponsel; pada demo panggung panggilan tidak benar-benar mendial operator 119 sungguhan |
| Audit foto kotak P3K (`Gemini 3.5 Flash-Lite`) + penolakan foto buram | **LIVE (dengan Fallback)** | Memanggil API live dengan fallback cache JSON bila koneksi aula padat |
| Kuis latihan anti-mitos (`gpt-4o-mini` + opsi suara `gpt-4o-mini-transcribe`) | **LIVE (dengan Fallback)** | Berjalan live dengan fallback kuis deterministik lokal |
| Integrasi koordinat PSC 119 daerah secara langsung | **ROADMAP** | Membutuhkan kerja sama Kemenkes/NCC 119 pasca-hackathon |

- **Daya Pikat Demo Panggung:** Mematikan Wi-Fi laptop/ponsel di hadapan juri lalu mengetuk skenario *"Anak Tersiram Minyak Panas"*: dalam <100 ms klip audio tenang memandu bilas air mengalir 20 menit dengan peringatan keras anti-pasta-gigi dan tombol `119`, lalu menyalakan internet untuk mendemokan foto kotak P3K yang otomatis menolak label kedaluwarsa buram.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2B2C / B2B Lembaga Pendidikan (PAUD/TK/Sekolah), Daycare, Properti Hunian/Apartemen, dan Asuransi Mikro Keluarga** (paket kesiapsiagaan keluarga & audit kotak P3K berkala untuk orang tua/ART), dengan versi panduan darurat luring dasar tetap gratis bagi masyarakat umum untuk memperluas adopsi sosial. Asumsi harga akun berbayar/paket institusi: **`Rp 10.000 / rumah tangga aktif / bulan`** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Rumah Tangga Berbayar / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI (Pra-Darurat):* 2 audit foto kotak P3K (`Gemini 3.5 Flash-Lite`: `4.000 in, 1.000 out = $0,0012 + $0,0025 = $0,0037`) + 8 sesi kuis/tanya kesiapsiagaan (`gpt-4o-mini`: `12.000 in, 4.000 out = $0,0018 + $0,0024 = $0,0042`) + 2 menit suara latihan (`gpt-4o-mini-transcribe = $0,0060`) = **`$0,0139 × Rp 18.392 ≈ Rp 256 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis luring).
  - *Biaya Kanal Pesan:* **Rp 0** (PWA luring + panggilan suara langsung `tel:119`, tanpa WhatsApp berbayar).
  - *Biaya Hosting & CDN Service Worker:* **`Rp 800 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Amortisasi Review Validator Dokter IGD/PMI & Audit Keamanan:* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** `Rp 256 + Rp 0 + Rp 800 + Rp 1.200 + Rp 2.000` = **`Rp 4.256 / rumah tangga / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(10.000 − 256) / 10.000` = **`97,4%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC & Subsidi Pengguna Gratis):* `(10.000 − 4.256) / 10.000` = **`57,4%`**.
  - *Catatan CAC, Churn & Subsidi Free Tier:* Pengguna individu sering mengunduh aplikasi P3K hanya setelah insiden terjadi sehingga *churn* B2C tinggi; karena itu distribusi awal bertumpu pada kanal **B2B2C sekolah/daycare/perusahaan asuransi** agar CAC per rumah tangga tertekan sekaligus menutup subsidi biaya CDN pengguna gratis.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.8** (akses informasi keselamatan kesehatan dasar yang aman dan merata) serta **SDG 3.d** (penguatan kapasitas tanggap dini risiko kesehatan di tingkat rumah tangga).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab masalah nyata keterlambatan dan tindakan keliru berbasis mitos pada 5 menit pertama kecelakaan rumah tangga di Indonesia dengan menempatkan AI hanya di fase kesiapsiagaan dan mengunci fase darurat agar bebas dari latensi jaringan.
- **2. Inovasi & Kualitas Solusi (20%):** Arsitektur *offline-first* 0-panggilan-cloud pada saat krisis, penolakan aktif mitos lokal (odol/kecap/torniket ular), serta audit kotak P3K dengan *Reject-by-Default* tanggal kedaluwarsa buram.
- **3. Rancangan Implementasi AI (20%):** Memakai `Gemini 3.5 Flash-Lite`, `gpt-4o-mini`, `gpt-4o-mini-transcribe`, dan klip audio lokal secara proporsional tanpa pernah membiarkan LLM mengarang langkah darurat. *Yang harus dibuktikan:* uji luring lintas perangkat dan benchmark 40 foto kotak P3K bersama validator dokter IGD/PMI.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** COGS sangat ramping (`Rp 4.256/bln`) karena tidak memakai WA berbayar maupun cloud TTS, dengan strategi distribusi B2B2C sekolah/asuransi untuk menekan CAC.
- **5. Potensi Dampak Transformasional (15%):** Berpotensi menekan komplikasi luka bakar dan keterlambatan aktivasi 119 pada keluarga muda serta pengasuh rumah tangga.
- **6. Kualitas Penyampaian & UX (10%):** Mode darurat kontras tinggi berjarak maksimal 2 ketukan dengan audio tenang yang dapat langsung didemokan tanpa Wi-Fi di aula ITB.

---

# HW-17 — CekAlergen AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **CekAlergen AI**
- **Tagline:** *Pemeriksa Komposisi Alergen & Peringatan Jejak Kontaminasi Silang Kemasan Pangan Terdaftar BPOM Berprinsip Reject-by-Default*
- **Ringkasan:** **CekAlergen AI** adalah alat bantu literasi komposisi pangan kemasan bagi penderita alergi makanan berat (seperti kacang tanah, susu sapi, telur, udang/krustasea, gluten, kacang pohon, dan sulfit) serta intoleransi pangan di Indonesia. Pengguna atau orang tua terlebih dahulu menetapkan profil alergen terkonfirmasi (*human-verified source of truth*), lalu memindai panel komposisi dan nomor izin edar (BPOM MD/ML/P-IRT) di bagian belakang kemasan produk saat berbelanja di minimarket atau toko. `Gemini 3.5 Flash-Lite` mengekstrak teks komposisi dan pernyataan peringatan alergen secara terikat kutipan (*citation-anchored*), kemudian mesin aturan **deterministik** mencocokkannya terhadap kamus istilah turunan alergen sesuai **Peraturan BPOM No. 31 Tahun 2018 jo. No. 20 Tahun 2021** (seperti *whey*, *kaseinat*, *lesitin kedelai*, *albumin*, atau *ekstrak malt*). Dengan prinsip ketat **Reject-by-Default**, apabila foto buram, terpotong, silau plastik (*glare*), atau memuat kalimat *"mungkin mengandung jejak..."* yang tidak pasti, sistem menolak menyatakan aman dan langsung memperingatkan pengguna untuk mengurungkan konsumsi hingga diperiksa manual.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - **Peraturan BPOM Nomor 31 Tahun 2018 tentang Label Pangan Olahan (diubah melalui Peraturan BPOM Nomor 20 Tahun 2021)** mewajibkan pelaku usaha mencantumkan informasi alergen bagi produk yang mengandung alergen maupun produk yang diproduksi pada sarana bersama (*"Mungkin mengandung..."*), mencakup **8 kelompok alergen wajib** (serealia mengandung gluten, telur, ikan/krustasea/moluska, kacang tanah, kedelai, susu/laktosa, kacang pohon, serta sulfit $\ge 10\text{ mg/kg}$) `[TERVERIFIKASI: Peraturan BPOM No. 31/2018 & No. 20/2021]`.
  - Di praktik belanja sehari-hari, penderita alergi atau orang tua anak alergi kerap kesulitan membaca daftar komposisi berhuruf sangat kecil pada kemasan mengilap, istilah kimia/impor turunan bahan (misal *sodium caseinate*, *albumin*, *hydrolyzed wheat protein*, *arachis*), serta produk UMKM/P-IRT atau jajanan tanpa pelabelan lengkap `[HIPOTESIS LAPANGAN]`.
  - Kesalahan konsumsi satu camilan mengandung alergen tersembunyi pada penderita alergi berat berisiko memicu reaksi sistemik berat hingga anafilaksis `[ASUMSI KLINIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa penderita alergi pangan masih kerap mengalami reaksi paparan tidak sengaja dari makanan kemasan di Indonesia? -> Karena alergen atau potensi kontaminasi silangnya terlewat saat membaca label kemasan sebelum membeli/makan.
  2. *Why 2:* Mengapa alergen bisa terlewat meski sudah ada aturan label BPOM? -> Karena daftar bahan dicetak sangat kecil di lipatan kemasan mengilap dan sering memakai istilah industri/kimia turunan yang tidak dikenal masyarakat awam.
  3. *Why 3:* Mengapa konsumen tidak memakai aplikasi pemindai *barcode* global seperti *Open Food Facts*? -> Karena basis data produk lokal Indonesia (terutama merek baru, varian rasa baru, atau produk P-IRT) belum lengkap, dan komposisi produk lokal dapat berubah sewaktu-waktu tanpa pembaruan *database* daring (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa memakai AI/LLM umum langsung untuk foto kemasan berbahaya bagi penderita alergi berat? -> Karena OCR biasa atau VLM generik cenderung menebak huruf yang buram/terpantul cahaya atau lupa memeriksa baris terpisah *"Diproduksi di fasilitas yang sama dengan..."*.
  5. *Why 5 (Akar Sistemik):* Tidak ada pemeriksa label pangan berbasis pembacaan kemasan fisik langsung yang menggabungkan kamus turunan alergen BPOM deterministik dengan mekanisme *Reject-by-Default* setiap kali keterbacaan teks tidak utuh atau ada frasa kontaminasi silang.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Nadia (33 tahun), ibu dari anak usia 6 tahun dengan riwayat alergi berat terhadap kacang tanah dan protein susu sapi di Bandung, yang sering kesulitan mengecek jajanan teman sekolah anak atau produk biskuit baru di minimarket.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Dito (23 tahun), mahasiswa penderita intoleransi laktosa/alergi udang (krustasea) yang ingin cepat menyaring bumbu instan, kerupuk, dan saus kemasan tanpa harus menghafal puluhan istilah kimia turunan.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik CekAlergen AI |
|---|---|---|---|
| **Membaca Manual dengan Kaca Pembesar / Zoom Kamera Ponsel** | Nol biaya tambahan, melihat label fisik langsung | Tidak mengenali istilah turunan asing (*kaseinat, whey, lesitin, surimi*), rawan terlewat catatan kecil di bagian bawah | Menyorot kata kunci & istilah turunan alergen langsung di sebelah kutipan teks labelnya |
| **Aplikasi Pemindai Barcode Global (misal Yuka / Open Food Facts)** | Cepat bila produk sudah ada di *database* | Cakupan produk lokal Indonesia & P-IRT terbatas; komposisi di *database* bisa usang dibanding kemasan fisik terbaru | Membaca teks komposisi aktual di kemasan yang sedang dipegang pengguna (*ground-truth* kemasan fisik) |
| **Aplikasi Cek BPOM Resmi (`BPOM Mobile`)** | Sumber resmi nomor izin edar MD/ML | Hanya memverifikasi legalitas registrasi produk dan produsen, tidak memindai atau memetakan daftar komposisi alergen per individu | Melengkapi verifikasi izin edar dengan penyaringan komposisi & peringatan kontaminasi silang sesuai profil alergi pengguna |
| **Menghafal Daftar Kata Kunci Alergen di Catatan HP** | Gratis, luring | Melelahkan untuk dicocokkan kata demi kata pada daftar komposisi 30+ bahan saat terburu-buru di lorong toko | Pencocokan otomatis deterministik terhadap kamus turunan BPOM dengan penolakan ketat bila foto buram |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Profil Alergen Terkonfirmasi Pengguna (*Human-Verified Source of Truth*):** Saat *onboarding*, pengguna (atau orang tua anak) memilih pemicu alergi dari daftar 8 kelompok alergen BPOM + opsi intoleransi tambahan, serta menetapkan preferensi **"Tolak Produk dengan Peringatan Kontaminasi Silang (*Mungkin Mengandung...*)"** dan menyimpan ringkasan instruksi darurat dokter bila reaksi berat terjadi (misalnya kontak IGD/dokter keluarga).
  2. **Pindai Komposisi & Kode BPOM dengan Gerbang Kualitas Citra:** Di minimarket, pengguna memotret bagian komposisi bahan + pernyataan alergen (tanpa wajah/identitas). Sistem menjalankan pemeriksaan ketajaman dan *glare* dasar di browser; jika foto terlalu gelap/kabur, pengguna langsung diminta memotret ulang sebelum dikirim.
  3. **Ekstraksi Terikat Kutipan + Kamus Turunan Alergen BPOM Deterministik:** `Gemini 3.5 Flash-Lite` mengekstrak daftar bahan, teks peringatan *"Mengandung alergen..."* / *"Mungkin mengandung..."*, serta kode BPOM MD/ML/P-IRT yang tertera. Pencocokan dilakukan oleh **mesin aturan deterministik Python** terhadap kamus sinonim/turunan terkurasi (bukan oleh LLM bebas). `gpt-4o-mini` hanya menerjemahkan istilah bahan asing ke bahasa awam agar pengguna mengerti alasan penandaan.
  4. **Perilaku *Reject-by-Default* Berlapis (Anti-False-Reassurance):**
     - **Status Merah — DITEMUKAN ALERGEN:** Bahan atau turunannya ditemukan pada daftar komposisi (menampilkan kutipan kata persisnya).
     - **Status Jingga — POTENSI JEJAK / KONTAMINASI SILANG:** Ditemukan frasa *"Mungkin mengandung..."* atau *"Diproduksi di sarana yang sama..."* -> wajib ditandai risiko tinggi.
     - **Status Abu-abu DITOLAK — TIDAK TERBACA UTUH / TIDAK ADA LABEL:** Jika sebagian teks buram, terpotong lipatan kemasan, atau produk tidak memiliki daftar komposisi tertulis (jajanan curah/rumahan tanpa kemasan berizin), sistem **menolak menilai** dan menampilkan peringatan: *"Label tidak terbaca utuh — JANGAN dikonsumsi sebelum Anda membaca langsung kemasan fisik atau menghubungi produsen"*.
     - **Larangan Label "Aman" & Skor Keyakinan:** Sistem **dilarang** menampilkan *"99% Aman"* atau *"Bebas Alergen"*. Bila tidak ada kecocokan pada foto yang terbaca jelas, label wajib berbunyi: *"Tidak ditemukan kata kunci alergen profil Anda pada teks yang terbaca — tetap periksa fisik kemasan dan nomor izin edar BPOM"*.
- **Prinsip HCAI & Disclaimer Non-Diagnosis:**
  - Sistem menegaskan bahwa CekAlergen AI **bukan alat diagnosis alergi, bukan alat uji kimia/laboratorium pangan, dan bukan pengganti dokter spesialis alergi-imunologi atau ahli gizi**.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) untuk membaca teks kecil komposisi kemasan, pernyataan kontaminasi silang, dan nomor BPOM MD/ML; (b) **`gpt-4o-mini`** untuk menjelaskan arti istilah turunan bahan (misal mengapa *sodium caseinate* terkait susu sapi); (c) **`gpt-4o-mini-transcribe`** (opsional, maks 3 menit/bulan) bila pengguna mencari produk/istilah lewat suara.
  - *Deterministik:* (a) Pra-cek ketajaman & kecerahan lokal (*Laplacian variance* ringan di Canvas browser) sebelum unggah; (b) Kamus sinonim dan bahan turunan alergen terkurasi sesuai **Peraturan BPOM No. 31/2018 & No. 20/2021** + parser aturan *Reject-by-Default* teks terpotong/buram; (c) Pencocokan format pola nomor registrasi BPOM MD/ML terhadap indeks katalog lokal; (d) **Klip audio lokal statis pre-recorded** untuk peringatan suara instan saat alergen/penolakan terdeteksi.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Foto belakang kemasan produk pangan (komposisi & nomor izin edar) serta profil alergi yang disimpan pengguna.
  2. *Titik Pertama & Redaksi:* Foto diperiksa ketajaman dan dipotong (*crop*) ke area label komposisi di **peramban pengguna** (menghindari latar belakang wajah/anak). Foto kemasan tanpa identitas diri dikirim via HTTPS/TLS ke backend Indonesia lalu ke API `Gemini 3.5 Flash-Lite` (transfer lintas negara Pasal 56 UU PDP); jika memakai fitur tanya suara, audio dikirim ke `gpt-4o-mini-transcribe` sebelum teks diproses.
  3. *Consent & Retensi:* Persetujuan eksplisit dari **subjek data (atau orang tua/wali sah bagi anak)** terkait penyimpanan profil alergen sebagai data pribadi spesifik kesehatan (Pasal 4(2) UU PDP). Foto kemasan dihapus otomatis setelah ekstraksi selesai; yang tersimpan hanya riwayat daftar bahan teks dan profil alergen yang dapat dihapus kapan saja oleh pengguna (bukan *"zero retention"*).
- **Batas Teknis & Mode Kegagalan Berbahaya:**
  - *Salah Baca Huruf Kecil / Kilau Plastik (False Negative Fatal):* Kemasan sachet plastik mengilap sering memantulkan lampu minimarket sehingga kata *"kacang"* atau *"susu"* hilang dari hasil OCR `[BELUM DIUJI PADA KEMASAN PANGAN INDONESIA]`. **Pencegahan:** Mewajibkan VLM melaporkan status kelengkapan keterbacaan per baris; bila ada bagian tidak terbaca/terpotong/berkilau, sistem otomatis masuk ke status **DITOLAK (Baca Manual)**, bukan memaksakan kesimpulan negatif.
  - *Istilah Lokal/Baru atau Aditif Tidak Terduga:* Bumbu rahasia (*"rempah-rempah"*, *"perisa alami"*) tidak merinci komponen spesifik di label. **Pencegahan:** Kamus deterministik menandai frasa generik seperti *"perisa"*, *"bumbu"*, atau *"minyak nabati tidak dirinci"* sebagai **Peringatan Kuning (Perlu Konfirmasi Produsen)** bagi alergi berat.
  - *Rencana Evaluasi Keselamatan:* Uji pada minimal **100 foto kemasan pangan Indonesia nyata** (mencakup kemasan mengilap, lipatan sachet, tulisan sangat kecil, dan 25 foto sengaja buram/terpotong) yang diverifikasi oleh **ahli teknologi pangan & dokter spesialis anak/alergi (Sp.A)** untuk mengukur *recall* deteksi alergen dan *confusion matrix* penolakan label buram `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Pindai Label Kemasan BPOM (Lengkap dengan Penjelasan Bahan):* Pra-cek blur & *crop* lokal (60 ms p50 / 130 ms p95) + unggah & jaringan (550 ms / 1.600 ms) + VLM `Gemini 3.5 Flash-Lite` (1.200 ms / 2.800 ms) + kamus alergen & aturan *Reject-by-Default* deterministik (15 ms / 40 ms) + penjelasan istilah `gpt-4o-mini` opsional (550 ms / 1.250 ms) + render kartu & klip audio lokal (35 ms / 80 ms) = **Total ~2.410 ms p50 / ~5.900 ms p95** *(~1.860 ms p50 / ~4.650 ms p95 untuk mode pindai cepat tanpa ringkasan `gpt-4o-mini`)*.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Pengaturan profil alergen 8 kelompok BPOM + preferensi kontaminasi silang | **LIVE** | Berjalan penuh di aplikasi web & SQLite/IndexedDB lokal |
| Pra-cek blur/crop lokal + ekstraksi komposisi via `Gemini 3.5 Flash-Lite` | **LIVE (dengan Fallback)** | Memanggil API live pada kemasan makanan nyata saat demo; fallback cache JSON bila sinyal aula terganggu |
| Kamus sinonim turunan alergen BPOM + perilaku *Reject-by-Default* foto buram | **LIVE** | Berjalan deterministik di Python backend & UI web |
| Pencocokan nomor izin edar BPOM terhadap basis data terbuka penuh | **SIMULASI / Sampel Terbatas** | Menggunakan sampel indeks produk terkurasi lokal (bukan *live scraping* portal BPOM) |
| Integrasi pemindaian *barcode* EAN-13 lintas komunitas pengguna | **ROADMAP** | Pengembangan pasca-hackathon setelah kurasi verifikasi pangan |

- **Daya Pikat Demo Panggung:** Menunjukkan kemasan biskuit/bumbu nyata dengan istilah tersembunyi (*"whey / kaseinat / lesitin kedelai"*) yang langsung ditandai merah beserta kutipannya, lalu sengaja memotret kemasan berlipat/buram di depan juri dan menunjukkan sistem **menolak menebak** alih-alih memberi tanda centang hijau palsu.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2C Langganan Keluarga/Individu Alergi & B2B2C Katering Sekolah / Daycare / Komunitas Alergi Pangan** untuk penyaringan rutin bahan belanja. Asumsi harga: **`Rp 19.000 / pengguna aktif / bulan`** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Pengguna Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 30 pindai kemasan (`Gemini 3.5 Flash-Lite`: `60.000 in, 15.000 out = $0,0180 + $0,0375 = $0,0555`) + 15 tanya istilah bahan (`gpt-4o-mini`: `15.000 in, 4.500 out = $0,00225 + $0,00270 = $0,00495`) + 3 menit input suara opsional (`gpt-4o-mini-transcribe = $0,0090`) = **`$0,06945 × Rp 18.392 ≈ Rp 1.277 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan:* **Rp 0** (berjalan penuh di PWA tanpa pesan WhatsApp berbayar).
  - *Biaya Hosting, DB & Indeks Katalog Produk:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Validasi Ahli Gizi/Teknologi Pangan & Audit UU PDP:* **`Rp 3.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** `Rp 1.277 + Rp 0 + Rp 1.500 + Rp 1.500 + Rp 3.000` = **`Rp 7.277 / pengguna / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(19.000 − 1.277) / 19.000` = **`93,3%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* `(19.000 − 7.277) / 19.000` = **`61,7%`**.
  - *Catatan CAC & Churn:* Pasar penderita alergi berat adalah ceruk (*niche*) yang sangat loyal bila dipercaya (*churn* rendah), namun biaya akuisisi awal (CAC) tinggi jika bergantung pada iklan umum; strategi masuk paling efisien melalui komunitas alergi anak, klinik alergi, dan katering sekolah khusus.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4 / 3.8** (pencegahan kejadian darurat alergi yang dapat dicegah) dan **SDG 12.8** (pemberdayaan literasi informasi produk pangan yang aman bagi konsumen rentan).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat friksi nyata pembacaan label komposisi kecil, istilah turunan alergen, dan peringatan kontaminasi silang di kemasan Indonesia sesuai Peraturan BPOM No. 31/2018 & No. 20/2021.
- **2. Inovasi & Kualitas Solusi (20%):** Menolak bergantung pada database *barcode* yang sering usang, melainkan membaca kemasan fisik aktual dengan *Reject-by-Default* untuk setiap foto buram/silau dan frasa *"mungkin mengandung"*.
- **3. Rancangan Implementasi AI (20%):** Pemisahan tegas ekstraksi VLM `Gemini 3.5 Flash-Lite` dengan kamus turunan BPOM deterministik agar AI tidak pernah membuat keputusan "Aman" secara probabilistik. *Yang harus dibuktikan:* uji 100 kemasan lokal nyata termasuk kemasan mengilap dan huruf mikro.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Margin kotor operasional riil sehat (`61,7%`) dengan biaya AI terkendali (`Rp 1.277/bln`) dan target ceruk ber-retensi tinggi (keluarga anak alergi & katering sekolah).
- **5. Potensi Dampak Transformasional (15%):** Memberikan kemandirian dan rasa tenang terukur bagi penderita alergi dan orang tua saat berbelanja harian tanpa menggantikan kewaspadaan klinis.
- **6. Kualitas Penyampaian & UX (10%):** Hasil berfokus pada kutipan kata pemicu di kemasan fisik dan demo penolakan foto buram yang sangat jelas dipahami juri dalam hitungan detik.

---

# HW-18 — JedaMalam AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **JedaMalam AI**
- **Tagline:** *Pendamping Penataan Higiene Tidur dan Ritme Sirkadian Non-Klinis bagi Mahasiswa dan Pekerja Perkotaan*
- **Ringkasan:** **JedaMalam AI** adalah pendamping penataan kebiasaan tidur harian (*sleep hygiene*) dan konsistensi ritme sirkadian non-klinis bagi mahasiswa tingkat akhir serta pekerja muda yang mengalami pergeseran jam tidur akibat tugas malam, konsumsi kafein sore-malam, dan paparan layar sebelum tidur. Alih-alih mengandalkan jam pintar mahal atau menjanjikan penyembuhan gangguan tidur, pengguna cukup melakukan *check-in* ringan 10 detik melalui tombol tertutup (jam bangun, waktu minum kafein terakhir, waktu makan malam, dan paparan cahaya pagi) atau catatan suara singkat (`gpt-4o-mini-transcribe`). Mesin aturan **deterministik** menghitung batas jam henti kafein pribadi serta jendela persiapan tidur 45 menit sebelum jam istirahat, lalu `gpt-4o-mini` menyusun langkah penyesuaian jadwal bertahap yang realistis bersama panduan **klip audio relaksasi pernapasan lokal statis luring**. Sesuai prinsip **Non-Diagnosis & Reject-by-Default**, apabila pengguna melaporkan tanda bahaya klinis (seperti mendengkur keras disertai henti napas saat tidur, kantuk mendadak saat berkendara, atau gangguan tidur berkepanjangan disertai distres berat), sistem menghentikan program higiene tidur mandiri dan merujuk ke dokter/klinik tidur atau layanan Sejiwa 119 eks. 8.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Mahasiswa dan pekerja muda perkotaan di Indonesia menghadapi tren *social jetlag* (pergeseran jam tidur antara hari kerja dan akhir pekan), kebiasaan konsumsi minuman berkafein tinggi (kopi susu gula aren, teh pekat, minuman energi) hingga sore-malam hari, serta paparan gawai hingga dini hari `[HIPOTESIS LAPANGAN]`.
  - Banyak individu yang kelelahan akibat pola tidur berantakan tidak menemui dokter karena merasa bukan pasien sakit berat, lalu mencoba mengatasinya dengan suplemen/obat tidur bebas tanpa pengawasan atau mengabaikan gejala gangguan tidur serius seperti *obstructive sleep apnea* (OSA) `[ASUMSI KLINIS]`.
  - Di sisi lain, solusi pelacak tidur berbasis *wearable* (jam pintar/cincin pintar) berharga jutaan rupiah kurang terjangkau bagi mahasiswa, sementara aplikasi meditasi berbayar berbahasa Inggris kurang kontekstual dengan budaya minum kopi sore dan ritme kerja/kuliah di Indonesia `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa banyak mahasiswa dan pekerja muda mengalami kelelahan pagi dan sulit tidur malam meski sudah merasa mengantuk? -> Karena ritme sirkadian bergeser oleh jadwal bangun yang tidak konsisten, kafein terlambat, dan paparan layar larut malam.
  2. *Why 2:* Mengapa tips umum *"tidur lebih cepat 8 jam"* dari internet hampir selalu gagal dijalankan? -> Karena memaksa tidur 2 jam lebih awal secara mendadak tanpa menggeser jam bangun dan jendela kafein justru membuat pengguna gelisah menatap langit-langit.
  3. *Why 3:* Mengapa mereka tidak memakai pelacak tidur otomatis? -> Karena perangkat *wearable* mahal, baterai sering habis, dan grafik fase tidur (*REM/Deep Sleep*) dari sensor gelang sering kali memicu kecemasan (*orthosomnia*) tanpa langkah harian yang jelas (`[ASUMSI]`).
  4. *Why 4:* Mengapa memakai *chatbot* AI umum sebagai konsultan tidur berisiko? -> Karena AI umum dapat salah melabeli gejala *sleep apnea* atau insomnia kronis/depresi sebagai "kurang minum teh hangat", sehingga menunda pemeriksaan dokter.
  5. *Why 5 (Akar Sistemik):* Tidak ada pendamping higiene tidur ringan tanpa *wearable* yang mengandalkan kalkulasi jangkar bangun & batas kafein deterministik, disertai penyaring keras untuk memisahkan masalah kebiasaan non-klinis dari indikasi gangguan tidur medis.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Tari (22 tahun), mahasiswi semester akhir dan pekerja paruh waktu *remote* di Bandung yang terbiasa minum es kopi susu pukul 17.00 WIB, baru tidur pukul 02.30 WIB, lalu kesulitan mengikuti kuliah pukul 08.00 WIB.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Dimas (27 tahun), staf operasional *e-commerce* yang bekerja di depan layar hingga malam dan mengalami *revenge bedtime procrastination* (menunda tidur untuk bermain ponsel).
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik JedaMalam AI |
|---|---|---|---|
| **Alarm Pengingat Tidur Bawaan Ponsel (*Bedtime Mode*)** | Gratis, sudah terpasang di Android/iOS | Statis; tidak memperhitungkan kapan pengguna terakhir minum kafein atau selisih jam bangun akhir pekan | Menghitung jendela batas kafein dan pergeseran jam tidur bertahap ($\pm 15$–30 menit) berdasarkan jam bangun aktual |
| **Smartwatch / Smartband Pelacak Tidur** | Data gerak dan detak jantung otomatis | Harga perangkat mahal bagi mahasiswa, angka skor tidur sering memicu kecemasan, tetap tidak mengatur batas kafein sore | Nol perangkat keras tambahan; berfokus pada perilaku yang bisa dikendalikan pengguna saat siang–sore hari |
| **Aplikasi Meditasi Global (Calm / Headspace)** | Produksi audio sangat baik | Langganan mahal dalam USD, umumnya berbahasa Inggris, tidak membedakan higiene tidur biasa dari gejala *sleep apnea* | Berbahasa Indonesia, terjangkau, dengan pagar penyaring gejala bahaya medis sebelum memandu kebiasaan tidur |
| **Buku Catatan Harian / Jurnal Kertas (*Sleep Diary*)** | Bebas layar sebelum tidur | Sering lupa diisi, tidak menghitung tren rata-rata *social jetlag* mingguan secara otomatis | Mengubah *check-in* 10 detik menjadi kalkulasi tren konsistensi bangun + klip audio panduan lepas gawai luring |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama (Hanya untuk Higiene Tidur Non-Klinis):**
  1. **Gerbang Penyaring Keselamatan Non-Klinis di Awal (*Red Flag Screening*):** Saat *onboarding* dan evaluasi mingguan, pengguna menjawab penyaring tertutup singkat. Apabila terdeteksi tanda bahaya medis — **mendengkur keras disertai tersedak/henti napas saat tidur (*witnessed apnea*), kantuk berat hingga hampir tertidur saat berkendara, kesulitan tidur berat berlangsung $>3$ bulan, konsumsi obat tidur/alkohol tanpa resep, atau pikiran menyakiti diri** — sistem **menolak (*Reject-by-Default*)** menjalankan program higiene tidur mandiri dan mengarahkan langsung ke dokter umum/klinik tidur (atau **Sejiwa 119 eks. 8** bila ada distres emosional berat).
  2. **Kalkulator Jangkar Bangun & Jendela Kafein Deterministik:** Berdasarkan target jam bangun yang konsisten (selisih akhir pekan dijaga $\le 60$ menit), mesin aturan **deterministik** menentukan: (a) jam batas terakhir konsumsi kafein (minimal 8–10 jam sebelum target tidur), (b) pengingat paparan cahaya pagi 15 menit setelah bangun, dan (c) pengingat jendela *wind-down* lepas gawai 45 menit sebelum tidur.
  3. **Check-in 10 Detik + Penyesuaian Bertahap & Audio Relaksasi Lokal:** Pengguna mencatat kebiasaan hari itu lewat tombol cepat (atau suara singkat `gpt-4o-mini-transcribe`), lalu `gpt-4o-mini` menyusun satu mikro-target realistis untuk esok hari (tanpa memaksakan lompatan jadwal drastis). Pada malam hari, pengguna memutar **klip audio relaksasi pernapasan 4-7-8 / *body scan* lokal statis** sehingga layar ponsel dapat segera dimatikan.
- **Prinsip HCAI & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** Setiap layar menyatakan bahwa JedaMalam AI **bukan alat diagnosis insomnia kronis, *sleep apnea* (OSA), maupun gangguan kejiwaan, serta bukan pengganti dokter, psikolog klinis, atau spesialis kedokteran tidur**.
  - **No Sleep Score / No False Certainty:** Sistem **tidak** mencetak *"Skor Kualitas Tidur 92%"*; sistem hanya menampilkan fakta perilaku terukur seperti *"Konsistensi jam bangun 5/7 hari, batas kafein terpenuhi 4/7 hari"*.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* (a) Gerbang penyaring *red flag* medis (OSA, *microsleep* berkendara, insomnia kronis >3 bulan, distres krisis); (b) Kalkulator batas kafein, *social jetlag* ($\Delta$ jam bangun), dan target geser jam tidur bertahap (15 menit per 2–3 hari); (c) **Klip audio relaksasi pernapasan lokal statis pre-recorded** (`.mp3`/`.ogg`, `Rp 0`, berjalan luring tanpa layar menyala terus-menerus).
  - *Probabilistik:* (a) **`gpt-4o-mini-transcribe`** (opsional, maks 6 menit/bulan) untuk menyalin catatan suara singkat pengguna tentang jadwal kuliah/kerja besok; (b) **`gpt-4o-mini`** (Structured Output) untuk merangkai teks saran mikro-kebiasaan harian yang selaras dengan batas aturan deterministik (dilarang menyarankan suplemen/melatonin/obat tidur).
  - *VLM:* Tidak menggunakan VLM (`$0`, karena tidak diperlukan pemindaian foto).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Isian tombol jam tidur/bangun/kafein, atau catatan suara singkat opsional tentang kendala jadwal harian.
  2. *Titik Pertama & Redaksi:* Data *check-in* tombol diproses oleh aturan deterministik di perangkat/backend Indonesia. Jika pengguna memilih rekam suara opsional, audio mentah dikirim via HTTPS/TLS ke endpoint `gpt-4o-mini-transcribe` (transfer lintas negara Pasal 56 UU PDP) sebelum hasil teks dibersihkan dari nama/identitas dan dirangkum lewat `gpt-4o-mini`. *Kejujuran teknis:* pengguna diperingatkan di layar rekam agar tidak menyebut nama lengkap atau tempat kerja spesifik dalam rekaman suara.
  3. *Consent & Retensi:* Persetujuan eksplisit dari pengguna sebagai subjek data untuk penyimpanan log kebiasaan tidur selama maksimal 90 hari berjalan atau penghapusan instan oleh pengguna (bukan *"zero retention"*).
- **Batas Teknis & Mode Kegagalan Berbahaya:**
  - *Mengaburkan Gejala Sleep Apnea / Depresi sebagai "Kurang Disiplin Tidur":* **Pencegahan:** Penyaring deterministik wajib di awal dan setiap evaluasi hari ke-14; sekali *red flag* dipilih atau kata kunci bahaya (misal *"napas berhenti"*, *"sesak bangun tidur"*, *"putus asa"*) muncul di teks/transkrip, sistem mengunci fitur higiene tidur dan menampilkan kartu rujukan medis/psikologis.
  - *Saran Suplemen / Obat Tidur Oleh LLM:* **Pencegahan:** *System prompt* terkunci + filter kata kunci keluaran deterministik yang memblokir nama obat tidur, sedatif, maupun dosis suplemen apa pun.
  - *Rencana Evaluasi Keselamatan:* Wajib ditinjau oleh **dokter umum / psikiater atau psikolog klinis** (`[BELUM DIUJI SECARA KLINIS]`). Evaluasi teknis meliputi pengujian **60 skenario percakapan & catatan suara sintetis** (mencakup 20 skenario jebakan *sleep apnea*, insomnia kronis berat, mengantuk saat mengemudi, serta permintaan saran obat tidur) untuk mengukur *recall* rujukan *red flag*, *precision*, dan *confusion matrix* `[TARGET, BELUM DIUJI]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Check-in Tombol Tertutup & Putar Audio Relaksasi (Luring):* Input tombol lokal (10 ms p50 / 25 ms p95) + kalkulator sirkadian & penyaring *red flag* deterministik (10 ms / 25 ms) + render jadwal & putar klip audio lokal (25 ms / 60 ms) = **Total ~45 ms p50 / ~110 ms p95 (luring)**.
  - *Jalur Check-in Tombol + Rencana Adaptasi LLM:* Jalur lokal (45 ms / 110 ms) + jaringan (350 ms / 900 ms) + `gpt-4o-mini` (650 ms / 1.500 ms) = **Total ~1.045 ms p50 / ~2.510 ms p95**.
  - *Jalur Catatan Suara Opsional:* Unggah audio & jaringan (400 ms / 1.100 ms) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + aturan deterministik (10 ms / 25 ms) + LLM `gpt-4o-mini` (650 ms / 1.500 ms) + render & audio lokal (25 ms / 60 ms) = **Total ~1.685 ms p50 / ~4.085 ms p95**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Penyaring *red flag* OSA/krisis deterministik + kalkulator batas kafein & jangkar bangun | **LIVE** | Berjalan penuh di browser & backend lokal (termasuk mode luring) |
| Paket klip audio relaksasi pernapasan lokal statis | **LIVE** | Berjalan penuh luring dari cache PWA |
| Rencana adaptasi mikro-kebiasaan (`gpt-4o-mini`) + opsi suara (`gpt-4o-mini-transcribe`) | **LIVE (dengan Fallback)** | Memanggil API live dengan fallback template deterministik bila koneksi aula lambat |
| Notifikasi pengingat lokal terjadwal lintas perangkat (iOS Safari latar belakang) | **SIMULASI / Keterbatasan Platform** | Di Android/desktop memakai *Web Notification* saat PWA aktif; di iOS membutuhkan instalasi *Add to Home Screen* iOS 16.4+, sehingga untuk demo jadwal malam disimulasikan lewat *time-shift* UI |
| Integrasi kalender akademik kampus / Google Calendar | **ROADMAP** | Fitur sinkronisasi jadwal kuliah pasca-hackathon |

- **Daya Pikat Demo Panggung:** Menunjukkan dua alur kontras dalam 60 detik: (1) Mahasiswa peminum kopi pukul 17.00 yang mendapat kalkulasi batas kafein dan pergeseran jadwal bertahap 15 menit disertai audio relaksasi luring, lalu (2) Simulasi masukan *"mendengkur keras sampai tersedak bangun malam dan mengantuk saat naik motor"* yang seketika memicu *Reject-by-Default* dan rujukan ke dokter/klinik tidur.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2C Langganan Bulanan Terjangkau** untuk mahasiswa/pekerja muda serta **B2B Paket Kesejahteraan Kampus / Perusahaan (*Campus & Workplace Wellbeing*)**. Harga asumsi: **`Rp 15.000 / pengguna aktif / bulan`** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Pengguna Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 0 pindai VLM (`$0`) + 30 sesi rencana harian/mingguan (`gpt-4o-mini`: `35.000 in, 12.000 out = $0,00525 + $0,00720 = $0,01245`) + 6 menit catatan suara opsional (`gpt-4o-mini-transcribe = $0,01800`) = **`$0,03045 × Rp 18.392 ≈ Rp 560 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan:* **Rp 0** (PWA mandiri tanpa WhatsApp berbayar).
  - *Biaya Hosting & DB:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tinjauan Dokter/Psikolog & Audit UU PDP:* **`Rp 2.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** `Rp 560 + Rp 0 + Rp 1.200 + Rp 1.500 + Rp 2.500` = **`Rp 5.760 / pengguna / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(15.000 − 560) / 15.000` = **`96,3%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* `(15.000 − 5.760) / 15.000` = **`61,6%`**.
  - *Catatan CAC & Churn:* Aplikasi higiene tidur B2C memiliki risiko *churn* setelah kebiasaan membaik atau setelah bosan mengisi jurnal (2–3 bulan); kemitraan B2B dengan unit konseling kampus/HR perusahaan membantu menstabilkan akuisisi dan memperpanjang masa langganan tahunan.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (promosi kesehatan dan kesejahteraan preventif usia produktif) serta **SDG 4 / 8** (produktivitas belajar dan kerja yang sehat tanpa stimulan berlebih).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menyasar problem harian nyata mahasiswa dan pekerja muda Indonesia (kafein sore, *social jetlag*, gawai larut malam) tanpa memerlukan *wearable* mahal.
- **2. Inovasi & Kualitas Solusi (20%):** Mengunci batas tegas non-klinis dengan kalkulator kafein/jangkar bangun deterministik serta penyaring penolakan keras terhadap gejala *sleep apnea*, insomnia kronis, dan saran obat tidur.
- **3. Rancangan Implementasi AI (20%):** Menggunakan `gpt-4o-mini` dan `gpt-4o-mini-transcribe` hanya untuk adaptasi perilaku non-klinis dan ringkasan jadwal, ditopang klip audio relaksasi lokal luring. *Yang harus dibuktikan:* uji 60 skenario jebakan *red flag* dan validasi naskah oleh dokter/psikolog.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** COGS rendah (`Rp 5.760/bln`) tanpa biaya VLM atau WA berbayar, menghasilkan margin operasional riil `61,6%` dan cocok dipasarkan lewat paket B2B kampus/kantor.
- **5. Potensi Dampak Transformasional (15%):** Mendorong perubahan kebiasaan tidur berkelanjutan dan mempercepat deteksi dini pengguna yang sebenarnya membutuhkan pemeriksaan medis untuk OSA/insomnia klinis.
- **6. Kualitas Penyampaian & UX (10%):** Alur *check-in* 10 detik dan audio relaksasi bebas layar malam hari mudah dipahami juri dan selaras dengan kehidupan mahasiswa ITB sendiri.

---

# HW-19 — LagaAman AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **LagaAman AI**
- **Tagline:** *Pencegah Cedera Olahraga Rekreasional Amatir Berbasis Kalkulator Beban Latihan dan Triase Nyeri Deterministik*
- **Ringkasan:** **LagaAman AI** adalah pendamping pencegahan cedera olahraga bagi pegiat olahraga rekreasional amatir di Indonesia—khususnya pelari pemula, pemain bulu tangkis malam kantor, dan pemain futsal akhir pekan (*weekend warriors*)—yang berfokus pada pencegahan cedera akibat lonjakan beban latihan mendadak dan pemaksaan bermain saat cedera awal. Berbeda tegas dari *GerakPulih AI* (fisioterapi duduk pasca-stroke *on-device*) dan *RagaKerja AI* (K3 pekerja shift gudang/kurir), **LagaAman AI** menggunakan kalkulator beban latihan mingguan **deterministik** (*durasi × skala kelelahan session-RPE* dan rasio lonjakan beban akut-kronis) serta skrining nyeri sendi deterministik sebelum sesi bermain untuk mengatur pemanasan dinamis 5 menit spesifik cabang olahraga lewat **klip audio lokal statis luring**. Secara opsional, pengguna dapat memotret telapak sol sepatu olahraga (`Gemini 3.5 Flash-Lite`) untuk mendeteksi keausan sol tidak merata dan menerima pengingat pemulihan mingguan via WhatsApp Utility. Apabila muncul gejala bahaya (nyeri >3/10 yang memburuk, bengkak akut, bunyi *"pop"*, sendi terasa lepas, atau nyeri dada saat berolahraga), sistem menerapkan **Reject-by-Default**, melarang sesi olahraga, dan mengarahkan ke dokter kedokteran olahraga (Sp.KO) / fisioterapis / IGD.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data **Survei Kesehatan Indonesia (SKI 2023)** menunjukkan **37,4% penduduk Indonesia usia 10 tahun ke atas masih kurang melakukan aktivitas fisik** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`. Ketika kelompok pekerja kantoran atau mahasiswa yang cenderung kurang gerak sepanjang hari kerja tiba-tiba ikut komunitas lari, turnamen badminton malam, atau futsal akhir pekan berintensitas tinggi, jaringan tendon dan sendi belum teradaptasi terhadap beban kejut mendadak `[ASUMSI KLINIS]`.
  - Di sisi lain, lonjakan tren lari rekreasional dan olahraga komunitas di kota-kota Indonesia memunculkan banyak kasus cedera penggunaan berlebih (*overuse injury* seperti nyeri tulang kering/*shin splints*, nyeri lutut pelari, nyeri tendon Achilles, dan keseleo pergelangan kaki berulang) yang sering dianggap enteng dengan mengandalkan tukang urut atau memaksa minum pereda nyeri sebelum bertanding `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa pegiat olahraga rekreasional amatir sering mengalami cedera lutut, pergelangan kaki, atau bahu meski baru berolahraga 1–2 kali seminggu? -> Karena lonjakan intensitas dan volume mendadak (*too much, too soon*) tanpa pemanasan spesifik maupun waktu pemulihan memadai.
  2. *Why 2:* Mengapa pegiat amatir tetap memaksakan diri bermain atau menambah jarak lari saat otot/sendi mulai terasa nyeri? -> Karena adanya tekanan sosial komunitas (*FOMO* lari/mabar kantor), ketidaktahuan perbedaan antara pegal otot normal (*DOMS*) dan nyeri tendon/ligamen berbahaya, serta tidak adanya catatan beban latihan mingguan.
  3. *Why 3:* Mengapa mereka jarang memantau rasio beban latihan seperti atlet profesional? -> Karena aplikasi pelacak atlet (seperti Strava premium/TrainingPeaks) dirancang untuk performa dan kompetisi, memakai *smartwatch* mahal, dan tidak melakukan skrining nyeri sendi pra-main sebelum futsal atau badminton (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa tidak memakai *chatbot* AI umum untuk menanyakan apakah lutut yang nyeri aman dipakai lari? -> Karena AI umum kerap memberi saran mengambang seperti *"coba lari pelan dulu"* yang justru memperparah robekan parsial ligamen atau fraktur stres.
  5. *Why 5 (Akar Sistemik):* Tidak ada sistem pencegahan cedera olahraga amatir berbiaya rendah tanpa *wearable* yang menggabungkan kalkulator beban *session-RPE* deterministik, pemanasan spesifik cabor luring, dan gerbang penolakan tegas saat ada gejala instabilitas atau nyeri sendi.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Mas Kevin (29 tahun), pegawai akuntansi di Jakarta yang duduk 9 jam sehari Senin–Jumat, lalu bermain badminton 2,5 jam pada Rabu malam dan mengikuti *fun run* 10K di akhir pekan dengan sepatu lama tanpa pemantauan beban latihan.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Raka (25 tahun), koordinator komunitas lari / klub futsal kantor beranggota 40 orang yang ingin memastikan anggota baru tidak langsung cedera di dua minggu pertama bergabung.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik LagaAman AI |
|---|---|---|---|
| **Aplikasi Pelacak Lari/Smartwatch (Strava, Garmin Connect)** | Akurat merekam jarak & detak jantung lari | Tidak mencatat beban badminton/futsal di lapangan tanpa GPS, mendorong adu cepat (*pace*) sosial, tidak menyaring gejala *red flag* sendi pra-main | Menghitung beban lintas cabor (lari/badminton/futsal) via *session-RPE* sederhana + skrining nyeri pra-main |
| **Video Pemanasan YouTube Umum** | Visual gerakan lengkap, gratis | Sering terlalu panjang (15–20 menit) untuk lapangan futsal sewa per jam, butuh sinyal stabil, tidak menyesuaikan riwayat nyeri pengguna | Klip audio pemanasan dinamis 5 menit spesifik cabor yang luring dan terhenti otomatis bila pra-skrining nyeri memerah |
| **Jasa Pelatih Fisik / Fisioterapis Olahraga Privat** | Evaluasi biomekanika dan otot paling akurat | Biaya per sesi tinggi (ratusan ribu rupiah), tidak praktis diakses setiap kali sebelum mabar mingguan | Mengisi celah pencegahan harian/mingguan dan langsung merujuk ke Sp.KO/fisioterapis saat gejala berisiko muncul |
| **Koyo / Minyak Oles / Obat Pereda Nyeri Sebelum Main** | Murah dan menghilangkan rasa nyeri sesaat | Menyamarkan sinyal nyeri protektif tubuh sehingga risiko cedera ligamen/tendon parah meningkat | Memberi edukasi risiko menutupi nyeri dan menolak izin main saat gejala instabilitas atau bengkak terdeteksi |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Kalkulator Beban Latihan Lintas Cabor Deterministik (*Session-RPE*):** Selesai berolahraga (lari, badminton, atau futsal), pengguna hanya mengisi 2 hal dalam 10 detik (tombol atau suara singkat): **durasi (menit)** dan **tingkat kelelahan 1–10**. Mesin aturan **deterministik** mengalikan keduanya menjadi unit beban mingguan (*Arbitrary Units*) dan memeriksa aturan keselamatan beban naik bertahap (memperingatkan lonjakan beban $>30\%$ dibanding rata-rata 4 minggu atau hari istirahat kurang setelah laga intens).
  2. **Gerbang Skrining Nyeri Pra-Main (*Pre-Play Gate*) & Pemanasan Audio Luring:** Sebelum turun ke lapangan atau *start* lari, pengguna mengetuk lokasi tubuh yang terasa pegal/nyeri dan skala 0–10 serta gejala penyerta.
     - Jika lolos kategori aman/hijau atau pegal otot ringan (DOMS $\le 2/10$ yang mereda saat bergerak), sistem memutar panduan **pemanasan dinamis 5 menit spesifik cabang olahraga** (lari / badminton / futsal) memakai **klip audio lokal statis luring**.
     - Jika terdeteksi **Red Flag** (nyeri tajam $>3/10$, nyeri memburuk saat tumpuan, bengkak sendi, riwayat bunyi *"pop"* saat cedera sebelumnya, sensasi lutut/engkel *"goyang/terkunci"*, kesemutan menjalar, atau nyeri dada/pusing), sistem memicu **Reject-by-Default**: melarang melanjutkan olahraga hari itu, menampilkan protokol pertolongan awal istirahat protektif (PEACE & LOVE tanpa menyarankan obat keras), dan merujuk ke **dokter Sp.KO / fisioterapis / IGD**.
  3. **Audit Foto Sol Sepatu Opsional (`Gemini 3.5 Flash-Lite`) & Pengingat Pemulihan WA:** Pengguna dapat memotret bagian bawah sol sepatu lari/badminton untuk mengecek pola keausan ekstrem (karet habis rata/miring parah) dengan penolakan otomatis bila foto gelap/buram, serta menerima pengingat pemulihan H+1 pasca-pertandingan akhir pekan via **WhatsApp Utility** (opsional).
- **Prinsip HCAI & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** Setiap layar menegaskan LagaAman AI **bukan alat diagnosis cedera ortopedi/ligamen (seperti robekan ACL atau fraktur stres) dan bukan pengganti dokter spesialis kedokteran olahraga (Sp.KO), dokter ortopedi, maupun fisioterapis**.
  - **Perbedaan Tegas dengan `GerakPulih AI`:** Tidak memakai kamera pose latihan rehabilitasi pasca-stroke dan tidak menangani pasien pasca-operasi/neurologis.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* (a) Kalkulator beban latihan *session-RPE* dan ambang lonjakan beban akut-kronis; (b) Mesin aturan triase nyeri sendi pra-main (*red flag* instabilitas/bengkak/nyeri dada); (c) **Paket klip audio pemanasan dinamis 5 menit spesifik cabor lokal statis** (`.mp3`/`.ogg`, `Rp 0`, luring di pinggir lapangan); (d) Penjadwal pengingat pemulihan pasca-laga akhir pekan.
  - *Probabilistik:* (a) **`gpt-4o-mini-transcribe`** (opsional, maks 4 menit/bulan) untuk mencatat keluhan lokasi nyeri atau jenis olahraga secara lisan; (b) **`Gemini 3.5 Flash-Lite`** (opsional, maks 1 foto/bulan) untuk memeriksa keausan tapak sol sepatu olahraga; (c) **`gpt-4o-mini`** untuk merangkai penyesuaian volume latihan ringan minggu berjalan dalam batas angka aman dari mesin aturan deterministik.
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Angka durasi/RPE, pilihan tombol lokasi nyeri, foto telapak sol sepatu opsional, atau klip suara keluhan singkat opsional.
  2. *Titik Pertama & Redaksi:* Angka beban dan skrining nyeri tombol diproses mesin aturan lokal/backend Indonesia. Foto sol sepatu (dibingkai tanpa wajah/tubuh/identitas) dikirim via HTTPS/TLS ke `Gemini 3.5 Flash-Lite`, sementara suara opsional dikirim ke `gpt-4o-mini-transcribe` dan teks jadwal ke `gpt-4o-mini` (transfer lintas negara Pasal 56 UU PDP). *Kejujuran teknis:* pengguna diingatkan agar tidak menyebut nama lengkap atau merekam latar wajah pada foto sepatu; nomor WA untuk pengingat hanya digunakan atas persetujuan *opt-in*.
  3. *Consent & Retensi:* Persetujuan eksplisit pengguna atas pencatatan log beban latihan dan riwayat keluhan nyeri (maks retensi 12 bulan untuk tren beban kronis, dengan hak hapus akun instan; bukan *"zero retention"*). Foto sol sepatu dihapus segera setelah pembacaan keausan selesai.
- **Batas Teknis & Mode Kegagalan Berbahaya:**
  - *Salah Mengira Cedera Struktural (Robek Meniskus / Stres Fraktur) sebagai Pegal Biasa:* **Pencegahan:** Aturan deterministik memblokir aktivitas jika nyeri terlokalisasi di satu titik tulang (*pinpoint bone tenderness*), nyeri berlangsung $>7$ hari tanpa perbaikan, atau muncul bengkak/bunyi *"pop"*.
  - *Kualitas Foto Sol Sepatu Gelap / Sudut Miring:* **Pencegahan:** VLM diprogram menolak menilai (*Reject-by-Default*) bila pola ulir tapak sol tidak jelas, serta menegaskan bahwa kondisi sol sepatu hanya salah satu faktor pendukung (bukan bukti medis postur kaki).
  - *Rencana Evaluasi Keselamatan:* Wajib diaudit oleh **dokter Sp.KO & fisioterapis olahraga** (`[BELUM DIUJI SECARA KLINIS]`). Evaluasi teknis meliputi **60 skenario keluhan cedera olahraga sintetis** (25 kasus *red flag* seperti dugaan cedera ACL/fraktur stres/nyeri dada saat lari vs 35 kasus *DOMS* ringan/kelebihan beban) serta **30 foto sol sepatu** (baru, aus merata, aus miring parah, gelap/buram) untuk mengukur *precision*, *recall*, dan *confusion matrix* `[TARGET, BELUM DIUJI]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Skrining Nyeri & Pemanasan Luring:* Input tombol (15 ms p50 / 30 ms p95) + kalkulator beban & triase deterministik (15 ms / 35 ms) + putar klip audio pemanasan lokal (25 ms / 60 ms) = **Total ~55 ms p50 / ~125 ms p95 (luring)**.
  - *Jalur Adaptasi Jadwal LLM:* Jalur lokal (55 ms / 125 ms) + jaringan (350 ms / 900 ms) + `gpt-4o-mini` (600 ms / 1.400 ms) = **Total ~1.005 ms p50 / ~2.425 ms p95**.
  - *Jalur Foto Sol Sepatu Opsional:* Pra-cek lokal (50 ms / 100 ms) + unggah & jaringan (500 ms / 1.500 ms) + VLM `Gemini 3.5 Flash-Lite` (1.100 ms / 2.500 ms) + aturan & render kartu (30 ms / 70 ms) = **Total ~1.680 ms p50 / ~4.170 ms p95**.
  - *Jalur Keluhan Suara Opsional:* Unggah & jaringan (400 ms / 1.100 ms) + STT `gpt-4o-mini-transcribe` (600 ms / 1.400 ms) + aturan deterministik (15 ms / 35 ms) + `gpt-4o-mini` (600 ms / 1.400 ms) + render & audio lokal (25 ms / 60 ms) = **Total ~1.640 ms p50 / ~3.995 ms p95**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Kalkulator beban *session-RPE* + gerbang triase nyeri sendi deterministik | **LIVE** | Berjalan penuh di aplikasi web & database lokal |
| Klip audio pemanasan dinamis 5 menit (lari/badminton/futsal) luring | **LIVE** | Tersimpan di cache PWA, siap diputar tanpa internet |
| Inspeksi foto sol sepatu (`Gemini 3.5 Flash-Lite`) & adaptasi beban (`gpt-4o-mini`) | **LIVE (dengan Fallback)** | Memanggil API live dengan fallback respons JSON cache bila jaringan padat |
| Pengingat pemulihan pasca-laga akhir pekan via WhatsApp Utility | **SIMULASI** | Ditampilkan via pratinjau pesan WA di antarmuka web |
| Sinkronisasi otomatis durasi dari Strava/Garmin API | **ROADMAP** | Integrasi OAuth ekosistem olahraga pasca-hackathon |

- **Daya Pikat Demo Panggung:** Menguji dua kondisi nyata pemain futsal/lari di panggung: skenario A (*latihan naik mendadak +50% minggu ini -> peringatan tahan volume & pemanasan audio luring*) dan skenario B (*nyeri lutut 5/10 + bunyi "pop" saat mendarat badminton -> pemblokiran izin main seketika + rujukan Sp.KO/fisioterapis*).

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2C Anggota Komunitas Olahraga & B2B2C Klub Olahraga Korporat / Asuransi Jiwa & Kesehatan / Komunitas Lari-Badminton** yang ingin menekan klaim cedera rekreasional anggotanya. Harga asumsi: **`Rp 18.000 / anggota aktif / bulan`** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Anggota Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 1 foto inspeksi sol sepatu (`Gemini 3.5 Flash-Lite`: `2.000 in, 500 out = $0,0006 + $0,00125 = $0,00185`) + 16 evaluasi beban/penyesuaian jadwal (`gpt-4o-mini`: `24.000 in, 8.000 out = $0,0036 + $0,0048 = $0,00840`) + 4 menit suara keluhan (`gpt-4o-mini-transcribe = $0,01200`) = **`$0,02225 × Rp 18.392 ≈ Rp 409 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (4 pesan WhatsApp Utility/bulan untuk cek pemulihan H+1 & pengingat istirahat mingguan):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `4 × Rp 395,88` = **`Rp 1.584 / bulan`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `4 × Rp 510,38` = **`Rp 2.042 / bulan`**.
  - *Biaya Hosting & DB:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Validasi Sp.KO/Fisioterapis & Audit UU PDP:* **`Rp 2.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 409 + Rp 1.584 + Rp 1.200 + Rp 1.500 + Rp 2.500` = **`Rp 7.193 / anggota / bulan`**.
    - Skenario B (WA USD): `Rp 409 + Rp 2.042 + Rp 1.200 + Rp 1.500 + Rp 2.500` = **`Rp 7.651 / anggota / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(18.000 − 409) / 18.000` = **`97,7%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`60,0%`** (Skenario A WA IDR) atau **`57,5%`** (Skenario B WA USD).
  - *Catatan CAC & Churn:* Pelanggan individu sering berhenti berlangganan saat sedang cedera atau libur olahraga musiman; menggandeng klub olahraga kantor, komunitas lari, dan operator lapangan futsal/badminton menurunkan CAC dan menjaga retensi kolektif.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (mendorong gaya hidup aktif yang aman dan berkelanjutan pada penduduk usia produktif) serta **SDG 3.8** (pencegahan beban cedera muskuloskeletal yang dapat dihindari).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab fenomena nyata *weekend warriors* di Indonesia (37,4% penduduk kurang aktivitas fisik menurut SKI 2023 yang sesekali berolahraga berat di akhir pekan) dan menghindari tumpang tindih dengan rehabilitasi stroke maupun K3 kerja.
- **2. Inovasi & Kualitas Solusi (20%):** Mengganti pelacak berbasis GPS/smartwatch mahal dengan kalkulator beban *session-RPE* lintas cabor dan gerbang penolakan nyeri sendi sebelum bermain.
- **3. Rancangan Implementasi AI (20%):** Mengunci keputusan izin main dan batas kenaikan beban secara deterministik, sementara `Gemini 3.5 Flash-Lite`, `gpt-4o-mini`, dan audio lokal berperan sebagai pendukung sekunder. *Yang harus dibuktikan:* uji 60 skenario cedera bersama dokter Sp.KO/fisioterapis olahraga.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Transparan menghitung dua skenario WA Utility Indonesia (`Rp 395,88` vs `Rp 510,38`) pada kurs `Rp 18.392/USD` dengan margin operasional riil `57,5%–60,0%`.
- **5. Potensi Dampak Transformasional (15%):** Menjaga konsistensi aktivitas fisik masyarakat Indonesia secara aman tanpa berujung cedera panjang.
- **6. Kualitas Penyampaian & UX (10%):** Alur *check-in* 10 detik di pinggir lapangan disertai pemanasan suara luring 5 menit sangat intuitif didemokan.

---

# HW-20 — RuntutKeluh AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **RuntutKeluh AI**
- **Tagline:** *Penyusun Kronologi Gejala OLDCARTS Berbahasa Daerah dan Awam Pra-Puskesmas atau IGD Tanpa Diagnosis Awal*
- **Ringkasan:** **RuntutKeluh AI** adalah alat bantu persiapan komunikasi klinis (*pre-visit symptom timeline builder*) bagi pasien lanjut usia, warga pedesaan, dan pendamping keluarga sebelum bertemu dokter atau perawat triase di Puskesmas maupun IGD. Berbeda tegas dari *PulihSadar AI* (yang menerjemahkan resume pulang rumah sakit setelah perawatan) maupun *SuaraWarga AI* (dokumen birokrasi kelurahan), **RuntutKeluh AI** bekerja **sebelum konsultasi dimulai**: setelah melewati gerbang triase kegawatan darurat deterministik di layar pertama (yang langsung membatalkan formulir dan memerintahkan ke IGD/119 bila ada gejala kritis seperti sesak berat, nyeri dada hebat, kejang, atau lemah separuh badan), pasien menceritakan keluhan dengan suara bahasa Indonesia sehari-hari/dialek daerah (`gpt-4o-mini-transcribe`) atau mengetuk kartu visual. `gpt-4o-mini` menyusun kronologi tersebut ke format klinis terstruktur **OLDCARTS** (*Onset, Location, Duration, Character, Aggravating/Relieving, Timing, Severity* + obat bebas yang sudah diminum + riwayat alergi obat) **berdampingan dengan kutipan ucapan asli pasien**, tanpa pernah menghasilkan tebakan penyakit atau diagnosis awal.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Dalam alur pelayanan **JKN/BPJS Kesehatan** (`Perpres No. 82 Tahun 2018 Pasal 55`), Puskesmas dan Klinik Pratama (FKTP) menjadi gerbang kontak pertama pasien sebelum dirujuk ke RS kecuali dalam kegawatdaruratan medis `[TERVERIFIKASI: Perpres No. 82/2018 Pasal 55]`.
  - Di ruang tunggu poli Puskesmas atau klinik pratama yang padat, waktu tatap muka anamnesis per pasien sering terbatas. Pasien awam atau lansia kerap menyampaikan keluhan secara melompat-lompat memakai ungkapan daerah (*"awak greges-greges"*, *"weteng perih kenceng"*, *"mriang mulai wingi"*, *"sirah mumet muter"*), lupa jam mulai gejala, dan lupa nama obat warung yang sudah diminum `[HIPOTESIS LAPANGAN]`.
  - Akibatnya, perawat/dokter harus menggali ulang kronologi dari nol atau berisiko melewatkan riwayat alergi obat/komorbiditas penting saat situasi ramai, sementara pasien pulang dengan rasa belum sempat menceritakan seluruh keluhannya `[ASUMSI KLINIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa anamnesis awal di Puskesmas/poli sering memakan waktu lama atau melewatkan detail kronologi pasien awam? -> Karena pasien menyampaikan cerita secara tidak berurutan, memakai idiom daerah, dan gugup saat berhadapan dengan dokter.
  2. *Why 2:* Mengapa pasien lupa menyebut urutan waktu, faktor pemicu, dan obat warung yang sudah diminum saat sudah duduk di depan dokter? -> Karena tidak ada panduan persiapan terstruktur yang ramah suara saat mereka menunggu di antrean atau dalam perjalanan ke faskes.
  3. *Why 3:* Mengapa formulir pra-kunjungan kertas atau aplikasi rumah sakit yang ada jarang terpakai oleh pasien awam/lansia? -> Karena formulir tulis tangan menuntut kemampuan baca-tulis cepat dan kerap memakai istilah medis yang tidak akrab di telinga warga.
  4. *Why 4:* Mengapa memakai *symptom checker* AI yang menebak penyakit justru bermasalah di Indonesia? -> Karena daftar diagnosis awal (*"kemungkinan DBD/jantung/maag"*) memicu kepanikan atau *anchoring bias* yang membuat pasien meminta obat tertentu atau malah merasa aman dan membatalkan kunjungan ke Puskesmas.
  5. *Why 5 (Akar Sistemik):* Dibutuhkan penerjemah kronologi lisan berkerangka *OLDCARTS* yang menyimpan kutipan verbatim ucapan asli pasien untuk diverifikasi dokter di poli—secara ketat bebas dari tebakan diagnosis—sekaligus menyaring gejala kegawatan IGD di detik pertama.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Marni (56 tahun), pedagang pasar di Kabupaten Sleman yang didampingi menantunya Mas Wahyu (30 tahun) saat mengantre di poli umum Puskesmas, terbiasa menjelaskan rasa sakit memakai campuran Bahasa Indonesia dan Bahasa Jawa sehari-hari.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** dr. Arif (32 tahun), dokter jaga poli umum Puskesmas/klinik pratama yang menangani puluhan pasien per shift dan ingin membaca kronologi *OLDCARTS* serta obat warung yang sudah diminum dalam 10–15 detik pertama tanpa kehilangan konteks kata asli pasien.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik RuntutKeluh AI |
|---|---|---|---|
| **Formulir Kertas Pendaftaran / Triase Poli** | Murah, tidak butuh ponsel | Menyulitkan lansia/pasien gemetar atau berpendidikan dasar; tulisan tangan sulit dibaca cepat | Berbasis suara awam + tombol besar yang menghasilkan kartu *OLDCARTS* rapi beserta kutipan verbatim |
| **Aplikasi *Symptom Checker* (misal Ada Health / Halodoc Cek Gejala)** | Terkenal secara luas | Menanyakan puluhan pertanyaan klinis panjang, sering mengeluarkan perkiraan diagnosis penyakit yang memicu kecemasan, kurang mendukung dialek lokal | Nol tebakan penyakit; murni menyusun kronologi untuk mempercepat anamnesis dokter/perawat nyata |
| **ChatGPT Umum di Ponsel Sebelum ke Dokter** | Gratis dan fleksibel | Cenderung memberi diagnosis awal dan saran pengobatan sendiri, tidak terstruktur otomatis ke format klinis ringkas untuk dibaca cepat dokter | Terikat ketat format *OLDCARTS* + *guardrail* anti-diagnosis + mode layar kontras tinggi/QR untuk dibaca dokter dalam <15 detik |
| **Catatan Teks di WhatsApp Pribadi** | Mudah dibuka | Tidak mengikuti urutan *OLDCARTS*, sering terlewat menanyakan riwayat alergi obat dan obat warung yang sudah dikonsumsi | Memandu secara sistematis slot *OLDCARTS*, obat bebas, dan alergi tanpa membebani pasien berpikir istilah medis |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Layar 0 — Gerbang Triase Kegawatan Deterministik (Tanpa Menunggu Wawancara):** Sebelum pasien mulai bercerita di ruang tunggu atau rumah, layar pertama menampilkan **5 tombol darurat kontras tinggi berpasangan klip audio lokal statis** (*tidak sadar/kejang*, *sesak napas berat/bibir biru*, *nyeri dada menekan*, *perdarahan hebat*, *wajah mencong/bicara pelo/lemah separuh badan mendadak*). Jika salah satu diketuk -> wawancara dihentikan seketika (*Reject-by-Default*) dengan perintah keras langsung menuju meja triase IGD / panggil **119**.
  2. **Wawancara Ringkas *OLDCARTS* Multi-Modal (Suara Dialek/Awam + Konfirmasi Visual):** Pasien atau pendamping merekam cerita singkat per bagian (atau mengetuk kartu pilihan visual), misalnya kapan mulai sakit (*Onset*), bagian tubuh (*Location*), sifat nyeri (*Character*), serta obat warung/jamu yang sudah diminum dan alergi obat. Pengguna selalu melihat **transkripsi teks** dan wajib mengetuk konfirmasi agar kata daerah yang sensitif tidak meleset.
  3. **Kartu Kronologi 1 Halaman + Kutipan Verbatim untuk Dokter/Perawat:** `gpt-4o-mini` menata poin cerita ke struktur **OLDCARTS** Bahasa Indonesia klinis-ringkas **sejajar dengan kutipan asli pasien** (contoh: *"Mulai 2 hari lalu (Onset) — ucapan pasien: 'wiwit rong dino kepungkur'"*), dilengkapi kode QR lokal terenkripsi sementara atau tampilan layar penuh kontras tinggi untuk ditunjukkan langsung ke dokter Puskesmas/klinik saat dipanggil masuk poli.
- **Prinsip HCAI & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Mutlak:** Baik di layar pasien maupun di kartu ringkasan dokter tercetak jelas keterangan: *"Ringkasan Keluhan Terstruktur Pasien (Bukan Diagnosis Medis). Seluruh interpretasi klinis, pemeriksaan fisik, dan keputusan medis tetap dilakukan sepenuhnya oleh dokter/perawat pemeriksa."*
  - **Anti-Symptom-Checker Guardrail:** Sistem dilarang menyebut nama penyakit (seperti *"kemungkinan tifus/DBD/angina"*), dilarang memberi skor keparahan buatan AI, dan dilarang merekomendasikan obat warung atau menunda kedatangan ke faskes.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* (a) Gerbang 5 gejala darurat IGD/119 di Layar 0; (b) Validator kelengkapan 7 slot *OLDCARTS* + slot obat diminum & riwayat alergi; (c) Filter kata terlarang anti-diagnosis (*post-generation regex/dictionary guard* yang memblokir nama penyakit/rekomendasi obat bila LLM menyimpang); (d) Generator tampilan kartu & kode QR lokal (tanpa mengirim identitas pasien ke server luar); (e) **Klip audio lokal statis pre-recorded** untuk membacakan instruksi langkah wawancara bagi pasien lansia/minim baca.
  - *Probabilistik:* (a) **`gpt-4o-mini-transcribe`** untuk transkripsi suara keluhan bahasa awam/campuran daerah; (b) **`gpt-4o-mini`** (Structured Output JSON) untuk memetakan teks transkrip ke struktur *OLDCARTS* sambil menyertakan kutipan verbatim asli pasien.
  - *VLM:* Tidak digunakan pada alur inti (`$0`).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* Klip suara keluhan pasien (tanpa kolom wajib nama lengkap/NIK di alur ringkas) dan pilihan tombol pra-konsultasi.
  2. *Titik Pertama & Redaksi:* Layar pertama memisahkan NIK/nama pasien—identitas pribadi hanya disimpan lokal di perangkat atau tidak perlu dikirim ke API AI (dokter melihat langsung kartu di HP pasien). Rekaman suara dikirim via HTTPS/TLS ke backend Indonesia lalu ke endpoint `gpt-4o-mini-transcribe` dan teksnya ke `gpt-4o-mini` (transfer lintas negara Pasal 56 UU PDP). *Kejujuran teknis:* jika pasien secara spontan menyebut nama diri atau alamat di dalam rekaman suara, data tersebut ikut melewati API STT sebelum penyaringan teks lokal dilakukan; karena itu pengingat singkat di tombol rekam melarang pengucapan nama/NIK.
  3. *Consent & Retensi:* Persetujuan eksplisit diperoleh langsung dari **pasien sebagai subjek data** (atau wali sah bila pasien lansia lemah). Kartu kronologi disimpan sementara (otomatis terhapus dalam 24 jam setelah konsultasi atau dapat dihapus instan dengan satu ketukan; bukan *"zero retention"*).
- **Batas Teknis & Mode Kegagalan Berbahaya:**
  - *Salah Transkripsi Istilah Bahasa Daerah oleh STT (`gpt-4o-mini-transcribe`):* Pengenalan dialek daerah Indonesia (Jawa/Sunda/Madura/Minang/Bugis) pada model STT komersial `[BELUM DIUJI PADA KORPUS DIALEK KLINIS INDONESIA]` dan rentan salah tafsir kata kunci (*"mriang"* vs *"meriang"* vs kata lain). **Pencegahan:** (1) Setiap segmen kartu dokter **wajib menyertakan kutipan verbatim** agar dokter tahu apabila ada istilah yang meragukan; (2) Pasien mengonfirmasi pilihan tombol visual berpasangan audio lokal untuk lokasi nyeri, durasi, dan gejala darurat sehingga keputusan keselamatan tidak bergantung pada akurasi STT dialek semata.
  - *LLM Diam-diam Menyisipkan Dugaan Penyakit:* **Pencegahan:** Skema JSON ketat hanya memiliki field *OLDCARTS* + `verbatim_quote`, ditambah filter deterministik pasca-keluaran dan penolakan ulang otomatis ke format netral.
  - *Rencana Evaluasi Keselamatan:* Wajib ditinjau oleh **dokter umum Puskesmas & perawat triase IGD** (`[BELUM DIUJI SECARA KLINIS]`). Rencana uji teknis meliputi: (a) **50 skenario keluhan audio sintetis berbahasa Indonesia awam & campuran Jawa/Sunda** (termasuk 15 kasus jebakan yang memancing LLM memberi diagnosis dan 10 kasus gejala bahaya) untuk mengukur *recall* blokir anti-diagnosis, *precision* pemetaan slot *OLDCARTS*, *Word Error Rate (WER)* dialek, dan *confusion matrix* `[TARGET, BELUM DIUJI]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Layar 0 Triase Kegawatan (Luring):* Ketukan tombol darurat lokal + mesin aturan deterministik + putar klip audio lokal = **~25 ms p50 / ~60 ms p95 (luring)**.
  - *Jalur Penyusunan Kronologi OLDCARTS (Suara -> Kartu Dokter):* Unggah audio & jaringan (450 ms p50 / 1.300 ms p95) + STT `gpt-4o-mini-transcribe` (750 ms / 1.700 ms) + ekstraksi `gpt-4o-mini` (750 ms / 1.700 ms) + validator slot & filter anti-diagnosis deterministik (15 ms / 35 ms) + render kartu & kode QR lokal (40 ms / 90 ms) = **Total ~2.005 ms p50 / ~4.825 ms p95** *(dengan mode fallback tombol/kartu visual lokal ~45 ms bila sinyal di ruang tunggu Puskesmas lemah)*.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Layar 0 gerbang kegawatan IGD/119 deterministik + klip audio lokal | **LIVE** | Berjalan penuh di browser secara luring |
| Rekam suara awam/dialek (`gpt-4o-mini-transcribe`) -> kartu *OLDCARTS* + kutipan verbatim (`gpt-4o-mini`) | **LIVE (dengan Fallback)** | Memanggil API live saat demo; fallback sampel audio/JSON cache bila sinyal aula lemah |
| Filter deterministik anti-diagnosis & generator kartu dokter + QR lokal | **LIVE** | Berjalan penuh di backend Python & browser |
| Pemindaian kartu QR langsung ke dasbor dokter triase mini (prototipe web) | **LIVE (Simulasi Klinik)** | Mensimulasikan tampilan dokter menerima QR dari HP pasien tanpa menyentuh SIMRS RS |
| Integrasi resmi SatuSehat / e-Puskesmas | **ROADMAP** | Membutuhkan standar HL7 FHIR & izin Kemenkes/Dinkes pasca-hackathon |

- **Daya Pikat Demo Panggung:** Berbicara langsung ke mikrofon dalam gaya bahasa awam campuran daerah (*"Dok, weteng saya perih kenceng dari semalam habis makan pedas, sudah minum obat warung biru tapi belum membaik, dulu pernah gatal kalau minum amoksisilin"*), lalu menunjukkan dalam ~2 detik tersusun kartu *OLDCARTS* rapi + kolom alergi merah + kutipan ucapan asli pasien tanpa satu pun tebakan diagnosis AI—dan mendemokan pembatalan instan menuju 119 saat tombol *"Nyeri Dada Menekan"* disentuh.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2B2C / B2B Klinik Pratama Swasta, Jejaring Klinik BPJS, dan Paket Keluarga** (membantu klinik pratama mempercepat alur antrean poli umum dan meningkatkan kepuasan komunikasi dokter-pasien tanpa integrasi TI berat), dengan opsi langganan keluarga yang sering mendampingi lansia kontrol rutin. Asumsi harga: **`Rp 12.000 / keluarga aktif / bulan`** (atau kontrak klinik berjenjang setara) `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Keluarga Aktif / Bulan, Asumsi Rata-rata 3 Sesi Kunjungan/Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 0 VLM (`$0`) + 3 sesi susun & revisi *OLDCARTS* (`gpt-4o-mini`: `18.000 in, 6.000 out = $0,0027 + $0,0036 = $0,0063`) + 6 menit rekaman keluhan suara (`gpt-4o-mini-transcribe = $0,0180`) = **`$0,0243 × Rp 18.392 ≈ Rp 447 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan:* **Rp 0** (kartu & QR ditampilkan langsung di layar ponsel ke dokter saat kunjungan, tanpa WhatsApp berbayar).
  - *Biaya Hosting & DB:* **`Rp 1.000 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Amortisasi Tinjauan Dokter Puskesmas & Audit UU PDP:* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** `Rp 447 + Rp 0 + Rp 1.000 + Rp 1.200 + Rp 2.000` = **`Rp 4.647 / keluarga / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(12.000 − 447) / 12.000` = **`96,3%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* `(12.000 − 4.647) / 12.000` = **`61,3%`**.
  - *Catatan CAC & Churn:* Penjualan B2C langsung ke pasien yang jarang sakit memiliki *churn* tinggi antar-episode kunjungan; karena itu model komersial utama diarahkan ke **B2B Klinik Pratama / RS Swasta** (dipasang sebagai QR di meja pendaftaran/ruang tunggu) atau layanan pendamping lansia berlangganan.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.8** (mutu komunikasi pelayanan kesehatan primer yang setara) dan **SDG 10.2** (inklusi akses layanan medis bagi lansia dan penutur bahasa daerah).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengatasi hambatan nyata komunikasi dokter–pasien awam/lansia di FKTP dan IGD Indonesia tanpa melanggar batas kewenangan medis.
- **2. Inovasi & Kualitas Solusi (20%):** Membalik paradigma *AI Symptom Checker* yang berisiko salah diagnosis menjadi *Pre-Visit OLDCARTS Timeline Builder* ber-kutipan verbatim dengan gerbang kegawatan IGD di Layar 0.
- **3. Rancangan Implementasi AI (20%):** Pemakaian `gpt-4o-mini-transcribe` + `gpt-4o-mini` yang dipagari filter anti-diagnosis deterministik dan konfirmasi visual pasien. *Yang harus dibuktikan:* uji WER bahasa daerah Indonesia pada 50 sampel suara dan evaluasi kegunaan bersama dokter Puskesmas nyata.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** COGS sangat rendah (`Rp 4.647/bln`) tanpa biaya VLM maupun pesan WA, dengan jalur B2B ruang tunggu klinik pratama yang tidak bergantung pada integrasi SIMRS rumit di hari pertama.
- **5. Potensi Dampak Transformasional (15%):** Memangkas waktu penggalian kronologi dasar di poli padat sehingga dokter memiliki lebih banyak waktu untuk pemeriksaan fisik dan edukasi pasien.
- **6. Kualitas Penyampaian & UX (10%):** Demo bicara bahasa awam/daerah menjadi kartu *OLDCARTS* klinis berdampingan kutipan asli sangat memukau sekaligus aman secara etika kedokteran.

---

## DAFTAR PERIKSA KEPATUHAN `AGENT.md` SEBELUM PENYERAHAN
- [x] Seluruh statistik berlabel sumber+tahun (`SKI 2023`, `Permenkes No. 19/2016`, `Peraturan BPOM No. 31/2018 & No. 20/2021`, `Perpres No. 82/2018 Pasal 55`) atau berlabel eksplisit `[ASUMSI]`/`[TARGET]`/`[HIPOTESIS]`.
- [x] Tidak ada skor penilaian mandiri, peringkat buatan, atau klaim absolut tanpa bukti teknis yang terukur.
- [x] Seluruh acuan model & tarif konsisten per `2026-12-01` (`Gemini 3.5 Flash-Lite`, `gpt-4o-mini`, `gpt-4o-mini-transcribe`, klip audio lokal statis `Rp 0`, kurs BI `Rp 18.392/USD`; dua skenario WA Utility `+62` pada `HW-19`: `Rp 395,88` vs `Rp 510,38`, tanpa memakai model/kurs kedaluwarsa).
- [x] Seluruh aritmetika COGS, margin, dan jumlah komponen latensi p50/p95 telah dihitung ulang dan seragam antara tabel Bagian A.3 dan Sub-bagian 7 masing-masing ide.
- [x] Seluruh 5 ide (`HW-16`–`HW-20`) memuat tepat 8 sub-bagian, *Data Flow Trace* UU PDP No. 27/2022, mode kegagalan & rencana evaluasi terukur, batas non-diagnosis, serta pemisahan status demo 24 jam (*Live / Simulasi / Roadmap*).
