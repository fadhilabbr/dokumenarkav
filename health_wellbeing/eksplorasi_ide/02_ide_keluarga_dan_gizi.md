# EKSPLORASI IDE BARU HEALTH & WELLBEING (KLASTER 2): KESEHATAN KELUARGA, ANAK, REPRODUKSI, MATA/GIGI & CAREGIVER
## Hackvidia 11.0 (Arkavidia — HMIF STEI ITB) | Subtema: Health & Wellbeing (`HW-11` s.d. `HW-15`)

**Dokumen:** `health_wellbeing/eksplorasi_ide/02_ide_keluarga_dan_gizi.md`  
**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema Sentral:** *"Human-Centered Engineering in the AI Era"*  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (Anti-Halusinasi, Seksi 3–12, Domain Berisiko Tinggi Kesehatan, UU PDP No. 27/2022 termasuk Pasal 25 Data Anak)  
**Dokumen Acuan Induk:** [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md)  
**Tanggal Sinkronisasi Model, Tarif & Kurs:** `2026-12-01`

---

## BAGIAN A: ANALISIS KLASTER, PAGAR KESELAMATAN DATA ANAK, & STANDAR SERAGAM

### A.1 Posisi Klaster `HW-11` s.d. `HW-15` dan Pagar Anti-Duplikasi
Dokumen ini merumuskan **5 ide solusi baru** (`HW-11` s.d. `HW-15`) pada subtema **Health & Wellbeing** yang berfokus pada **kesehatan preventif keluarga, tumbuh kembang & imunisasi anak, kesehatan reproduksi & anemia remaja putri, kesehatan gigi anak, kesehatan mata digital pelajar/mahasiswa, serta ketahanan pengasuh (*caregiver*) lansia kronis**.

Seluruh 5 ide dirancang **bebas tumpang tindih** terhadap portofolio eksisting:
- **`HW-01`–`HW-05` (`health_wellbeing/`):** BundaJaga AI (kehamilan risiko tinggi & nifas 42 hari), PulihSadar AI (resume pulang RS & pra-operasi), GerakPulih AI (fisioterapi duduk pasca-stroke), RagaKerja AI (K3 & *microsleep* pekerja shift/armada), dan UdaraRumah AI (sarang nyamuk DBD & ventilasi ISPA rumah).
- **`HW-06`–`HW-10` (Klaster Penyakit Kronis & Pengawasan Klinis Rumah):** TBC PMO, gagal ginjal/dialisis, asma *peak-flow*, luka dekubitus tirah baring, serta hipertensi/natrium dapur.
- **12 Ide `plans/`:** SakuSobat, MedisAsih (pengingat pil/blister polifarmasi lansia), SobatTenang (PFA/CBT kesehatan mental remaja), PanduGula (indeks glikemik warteg), TuliSapa, NetraFin (akses transaksi tunanetra), SuaraWarga, Naluri, TerampilVokasi, KaderAsih (pengukuran panjang badan ArUco stunting & MPASI oleh kader Posyandu), WargaSiaga, dan PasarLokal.
- **20 Ide `plan2/` Lainnya:** DayaJaga, SewaTilik, KulkasTepat, RawatRoda, ArsipRumah, RagamBaca, JalurSetara, LindungMigran, KaryaAkses, Pijar3T, AsesmenKilat, TuturIbu, BekalKerja, NalarRiset, BimbingRumah (latihan membaca anak SD), PilahWarga, TilikDana, PantauFasum, TaniKawal, dan DapurGotong.

### A.2 Kepatuhan Khusus Pasal 25 UU PDP No. 27/2022 & Pagar HCAI Klinis
Karena `HW-11` s.d. `HW-14` menyentuh **anak dan remaja di bawah umur** serta `HW-15` menyentuh **lansia dengan gangguan kognitif**, seluruh rancangan menerapkan pagar wajib berikut (`AGENT.md` Seksi 7 & 8):
1. **Pasal 25 UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP):** Pemrosesan data pribadi anak diselenggarakan secara khusus dan **wajib memperoleh persetujuan dari orang tua anak dan/atau wali yang sah** `[TERVERIFIKASI: UU No. 27/2022 Pasal 25]`. Seluruh fitur yang melibatkan anak menolak pengaktifan akun sebelum verifikasi persetujuan orang tua/wali tercatat, serta menyediakan mode lokal tanpa unggah wajah/video anak ke cloud.
2. **Non-Diagnosis & Reject-by-Default Eksplisit:** Tidak ada satu pun sistem yang mengklaim dapat mendiagnosis autisme, keterlambatan bicara, PCOS/anemia, karies/lubang gigi, kelainan refraksi (dioptri), atau demensia/depresi klinis. Ketika ditemukan *red flag* atau kualitas input buruk, sistem menolak menebak dan merujuk ke Posyandu, Puskesmas, dokter gigi, dokter spesialis (Sp.A/Sp.OG/Sp.M/Sp.N), atau layanan krisis 119.
3. **Transfer Lintas Negara (Pasal 56 UU PDP) & Jujur soal Retensi:** Setiap pemanggilan API cloud (`Gemini 3.5 Flash-Lite`, `gpt-4o-mini`, `gpt-4o-mini-transcribe`) disertai keterbukaan pemrosesan lintas negara, penyamaran PII di sisi klien sebelum unggah, dan kebijakan retensi terbatas yang dapat dihapus pengguna (tanpa klaim *"zero retention"*).

### A.3 Standar Model, Tarif, dan Kurs Seragam (`2026-12-01`)
- **Kurs Tengah BI Acuan (`2026-12-01`):** **`Rp 18.392 / USD`**.
- **VLM Aktif:** **`Gemini 3.5 Flash-Lite`** (`$0,30 / 1M token input`, `$2,50 / 1M token output`) `[TERVERIFIKASI per 2026-12-01]`.
- **LLM & STT Aktif:** **`gpt-4o-mini`** (`$0,15 / $0,60` per 1M token) dan **`gpt-4o-mini-transcribe`** (`$0,003 / menit`) `[TERVERIFIKASI per 2026-12-01]`.
- **Audio Keluaran:** **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA, `Rp 0`, luring).
- **Tarif WhatsApp Cloud API Utility Indonesia (`+62`):**
  - **Skenario A (Meta IDR Rate Card):** **`Rp 395,88 / pesan`** (`Rp 356,65 + PPN 11%`).
  - **Skenario B (Penagihan USD BSP):** **`Rp 510,38 / pesan`** (`$0,0250 + PPN 11% = $0,02775 × Rp 18.392`).

---

## BAGIAN B: 5 IDE SOLUSI BARU (`HW-11` s.d. `HW-15`)

---

# HW-11 — JejakTumbuh AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **JejakTumbuh AI**
- **Tagline:** *Pengingat Imunisasi Dasar/Kejar & Pra-Skrining KPSP Motorik-Bicara Balita di Rumah Berbasis Buku KIA untuk Jembatan ke Posyandu*
- **Ringkasan:** **JejakTumbuh AI** adalah aplikasi web ringan (PWA) dan pengingat selektif WhatsApp bagi orang tua anak usia 0–72 bulan untuk menjaga kelengkapan **imunisasi dasar maupun imunisasi kejar**, sekaligus melakukan **pra-skrining Kuesioner Pra Skrining Perkembangan (KPSP) Kemenkes** secara berkala di rumah sebelum jadwal Posyandu/Puskesmas. Saat *onboarding* (dengan persetujuan orang tua/wali sesuai Pasal 25 UU PDP), bingkai masker di ponsel menutup kolom identitas anak sebelum halaman imunisasi Buku KIA dipindai oleh `Gemini 3.5 Flash-Lite` dan **wajib dikonfirmasi ulang secara manual oleh orang tua atau kader Posyandu**. Penjadwalan imunisasi kejar, skoring KPSP (9–10 item usia 3–72 bulan), serta triase keluhan pasca-imunisasi (KIPI ringan vs *red flag* kejang/demam tinggi) berjalan **sepenuhnya deterministik** bersama klip audio lokal statis dan kartu peraga sederhana, sedangkan `gpt-4o-mini` hanya merangkum catatan pertanyaan orang tua untuk petugas Posyandu/Puskesmas tanpa pernah mendiagnosis autisme atau gangguan perkembangan.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, cakupan nasional **Imunisasi Dasar Lengkap (IDL) pada anak usia 12–23 bulan baru mencapai 35,8%** (dengan ketimpangan antarprovinsi, misalnya Bali 73,5% dan DI Yogyakarta 68,9% dibanding daerah lain yang jauh lebih rendah) `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Dalam program **SDIDTK (Stimulasi, Deteksi, dan Intervensi Dini Tumbuh Kembang) Kemenkes RI**, pemantauan perkembangan balita dilakukan memakai **KPSP (9–10 pertanyaan)** pada 4 aspek (motorik kasar, motorik halus, bicara-bahasa, dan sosialisasi-kemandirian) setiap **3 bulan** pada usia 0–24 bulan dan setiap **6 bulan** pada usia 24–72 bulan `[TERVERIFIKASI: Pedoman Pelaksanaan SDIDTK Kemenkes RI, Revisi 2022]`.
  - Di lapangan, banyak orang tua hanya berfokus pada timbangan berat badan saat datang ke Posyandu, melewatkan jadwal suntik lanjutan akibat takut efek demam ringan pasca-imunisasi, serta baru menyadari keterlambatan bicara atau motorik ketika anak memasuki usia PAUD/TK `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa banyak balita belum menuntaskan imunisasi dasar/kejar dan terlambat terdeteksi penyimpangan perkembangannya? -> Karena kunjungan rutin ke Posyandu/Puskesmas kerap terputus setelah usia bayi melewati 6 bulan atau ketika terjadi perpindahan domisili.
  2. *Why 2:* Mengapa orang tua tidak melanjutkan jadwal imunisasi maupun mengecek KPSP secara mandiri? -> Karena jadwal imunisasi kejar lintas usia membingungkan jika ada dosis yang terlewat, dan formulir KPSP di Buku KIA padat teks tanpa contoh visual/alat bantu rumah tangga.
  3. *Why 3:* Mengapa kecemasan demam pasca-imunisasi sering menghentikan dosis berikutnya? -> Karena orang tua tidak punya panduan cepat membedakan reaksi lokal ringan dengan tanda bahaya yang harus segera ke Puskesmas/IGD (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa kader Posyandu sulit melakukan KPSP menyeluruh untuk puluhan balita dalam waktu 2 jam kegiatan meja Posyandu? -> Karena waktu pelayanan singkat dan kader sudah terbebani pencatatan antropometri fisik (berat/tinggi badan) (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat rumah tangga terhubung Buku KIA yang menghitung jadwal kejar imunisasi secara deterministik, memandu pra-skrining KPSP 3-bulanan bersama orang tua sebelum hari Posyandu, dan mengirim ringkasan siap periksa ke kader/bidan tanpa menggantikan keputusan medis.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Nadia (27 tahun), ibu dari Kenzo (14 bulan) di Cimahi, bekerja paruh waktu di konveksi. Ia sempat melewatkan jadwal imunisasi lanjutan DPT-HB-Hib dan khawatir melihat Kenzo belum mengucap kata bermakna di luar celoteh *"mama/papa"*.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bidan Dewi (34 tahun) dan Kader Posyandu Melati yang melayani 45 balita per bulan dan membutuhkan pra-isian KPSP orang tua agar sesi pemeriksaan tatap muka lebih terfokus.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik JejakTumbuh AI |
|---|---|---|---|
| **Buku KIA Fisik (Halaman Imunisasi & SDIDTK)** | Resmi Kemenkes, gratis, lengkap | Tidak menghitung jadwal *catch-up* (kejar) otomatis bila terlewat; tidak ada pengingat aktif maupun audio peraga KPSP | Memetakan halaman imunisasi Buku KIA menjadi pengingat jadwal kejar + panduan audio-visual KPSP rumah |
| **Aplikasi Pencatat Bayi Umum (misal PrimaKu/komersial)** | Jadwal IDAI cukup lengkap, edukatif | Berat di HP murah, tidak memakai *viewfinder masking* Buku KIA atau ringkasan 1 halaman untuk kader Posyandu setempat | PWA ringan luring untuk KPSP, fokus jembatan ke Posyandu/Puskesmas, serta proteksi privasi anak sesuai Pasal 25 UU PDP |
| **Grup WA Kader Posyandu** | Sosial hangat, dekat secara geografis | Pengingat bersifat massal (tidak personal per dosis anak yang terlewat) dan berisiko privasi saat orang tua bertanya keluhan anak di grup | Pengingat pribadi terstruktur dan rangkuman pra-skrining privat tanpa membocorkan data anak ke grup publik |
| **KaderAsih AI (`plans/` — Eksisting)** | Fokus antropometri panjang badan ArUco & resep MPASI stunting | Tidak menangani imunisasi dasar/kejar maupun kuesioner perkembangan motorik-bicara KPSP 0–72 bulan | Berfokus khusus pada imunisasi dasar/kejar + pra-skrining KPSP SDIDTK 4 domain tanpa menyentuh pengukuran ArUco stunting |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Gerbang Persetujuan Orang Tua (Pasal 25 UU PDP) & Onboarding Buku KIA:** Sebelum profil anak dibuat, orang tua/wali membaca ringkasan persetujuan eksplisit pemrosesan data anak (dengan ID pseudonim tanpa nama lengkap/NIK). Foto tabel imunisasi Buku KIA diambil memakai bingkai masker klien (*viewfinder mask*), diekstrak oleh `Gemini 3.5 Flash-Lite`, lalu **wajib dicentang/dikonfirmasi orang tua atau kader Posyandu** (*Human-Verified Source of Truth*).
  2. **Kalkulator Jadwal Imunisasi Dasar & Kejar Deterministik:** Mesin aturan berbasis tabel usia Kemenkes/IDAI menghitung jadwal kunjungan berikutnya (termasuk bila ada vaksin yang tertinggal), mengirim pengingat selektif H-3 via WhatsApp, serta menyediakan kartu panduan reaksi lokal ringan pasca-suntik vs tanda bahaya (*demam $\ge 39^\circ\text{C}$, kejang, anak tampak sangat lemas/menangis melengking terus-menerus*) yang langsung mengarahkan ke Puskesmas/IGD.
  3. **Pra-Skrining KPSP Terpandu di Rumah (Tanpa Video Anak ke Cloud):** Setiap 3 atau 6 bulan sesuai kelompok usia (3–72 bulan), orang tua dipandu menjawab 9–10 item KPSP menggunakan kartu gambar alat bantu rumah tangga sederhana (bola, kubus/kotak kecil, kismis/biskuit, pensil/krayon) dan **klip audio lokal statis luring**.
  4. **Skoring Deterministik & Rujukan Terstruktur:** Skor KPSP dihitung secara deterministik sesuai pedoman SDIDTK: **9–10 = Sesuai (lanjut stimulasi)**; **7–8 = Meragukan (panduan stimulasi terarah & ulang 2 minggu + bawa ke Posyandu)**; **$\le 6$ = Kemungkinan Penyimpangan (tolak penenangan semu, wajib rujuk pemeriksaan langsung ke Puskesmas / dokter anak)**.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Non-Diagnosis Eksplisit:** Setiap layar dan audio menegaskan bahwa sistem **bukan alat diagnosis autisme, gangguan spektrum, keterlambatan bicara, maupun pengganti dokter anak/bidan/kader SDIDTK**.
  - **Tanpa Unggah Video/Wajah Anak ke Cloud:** Tidak ada fitur merekam wajah/tingkah laku anak untuk dikirim ke server AI agar privasi anak terlindungi penuh.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) hanya saat *onboarding*/pembaruan foto tabel imunisasi Buku KIA; (b) **`gpt-4o-mini-transcribe`** (opsional) untuk menyalin catatan suara pertanyaan orang tua (maks 20 detik); (c) **`gpt-4o-mini`** hanya untuk merapikan catatan pertanyaan orang tua menjadi poin ringkas pra-Posyandu (dilarang mengubah skor KPSP, jadwal vaksin, atau status triase KIPI).
  - *Deterministik:* (a) Mesin penjadwal imunisasi dasar/kejar Kemenkes (Python *rule engine*); (b) Mesin skor KPSP SDIDTK (9–10 item per kelompok usia) & daftar tilik *red flag* pasca-imunisasi; (c) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022 (Termasuk Pasal 25 Data Anak):**
  1. *Consent Subjek Data Anak (Pasal 25):* Sistem mewajibkan **persetujuan eksplisit dari orang tua atau wali sah** sebelum profil usia bulan anak dan riwayat imunisasi disimpan. Tidak ada registrasi mandiri oleh anak.
  2. *Input & Redaksi Klien:* Foto tabel imunisasi Buku KIA ditutup bagian identitas (nama anak/orang tua/NIK) menggunakan *client-side viewfinder mask* di browser sebelum diunggah via TLS ke backend dan API `Gemini 3.5 Flash-Lite` (transfer lintas negara Pasal 56 UU PDP). Catatan suara opsional dikirim via TLS ke `gpt-4o-mini-transcribe` dengan peringatan di muka agar orang tua tidak menyebutkan nama lengkap anak/NIK (karena filter regex hanya bekerja setelah teks kembali, bukan pada audio mentah).
  3. *Penyimpanan & Retensi:* Disimpan terenkripsi berbasis ID pseudonim lokal dengan masa retensi 12 bulan atau hapus instan atas permintaan orang tua (bukan *"zero retention"*). Foto Buku KIA segera dihapus setelah dikonfirmasi menjadi data tabel terstruktur.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Salah Baca Tanggal/Jenis Vaksin pada Tulisan Tangan Buku KIA:* Tulisan tangan bidan/petugas yang miring atau kolom ganda berisiko salah baca `[BELUM DIUJI PADA KORPUS BUKU KIA]`. **Pencegahan:** *Reject-by-Default* untuk sel buram + wajib konfirmasi kotak centang manual oleh orang tua/kader sebelum jadwal aktif.
  - *Salah Paham Item KPSP oleh Orang Tua (False Reassurance atau Kecemasan Berlebih):* Orang tua bisa salah menafsirkan pertanyaan KPSP tanpa demonstrasi nyata. **Pencegahan:** Setiap item KPSP disertai ilustrasi kartu tugas dan opsi *"Tidak Yakin"* yang otomatis dihitung konservatif sebagai butuh verifikasi kader/bidan di Posyandu, serta skor $\le 6$ atau keluhan regresi kemampuan (*anak kehilangan kata/gerak yang sebelumnya bisa*) langsung memicu rujukan Puskesmas/dokter.
  - *Rencana Evaluasi Keselamatan (2 Tahap):* (a) **Tahap Teknis:** Uji ekstraksi pada minimal 40 foto tabel imunisasi Buku KIA sintetis/ter-anonim dengan variasi pencahayaan dan tulisan tangan untuk mengukur *field-level accuracy*, *precision/recall* penolakan foto buram, dan *confusion matrix* `[TARGET, BELUM DIUJI]`; (b) **Tahap Validasi Klinis:** Audit isi kamus stimulasi, jadwal kejar, dan daftar *red flag* KIPI bersama minimal 2 validator ahli (**dokter spesialis anak/IDAI dan bidan/petugas SDIDTK Puskesmas**) sebelum uji coba ke keluarga `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Pra-Skrining KPSP & Triase KIPI (lokal PWA):* Input tombol tertutup + mesin aturan KPSP/KIPI deterministik (5 ms p50 / 15 ms p95) + klip audio lokal statis (<15 ms p50 / 30 ms p95) = **Total ~20 ms p50 / ~45 ms p95 (sepenuhnya luring)**.
  - *Jalur Onboarding Foto Tabel Imunisasi Buku KIA:* Masking lokal (50 ms p50 / 100 ms p95) + unggah & jaringan (500 ms p50 / 1.500 ms p95) + VLM `Gemini 3.5 Flash-Lite` (1.100 ms p50 / 2.600 ms p95) + render form konfirmasi manual (100 ms p50 / 250 ms p95) = **Total ~1.750 ms p50 / ~4.450 ms p95**.
  - *Jalur Catatan Suara Pertanyaan Pra-Posyandu (opsional 20 dtk):* Unggah audio & jaringan (400 ms p50 / 1.100 ms p95) + STT `gpt-4o-mini-transcribe` (600 ms p50 / 1.400 ms p95) + ringkas `gpt-4o-mini` (550 ms p50 / 1.200 ms p95) + render kartu (20 ms p50 / 45 ms p95) = **Total ~1.570 ms p50 / ~3.745 ms p95**.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - `Gemini 3.5 Flash-Lite`: `$0,30 / 1M input`, `$2,50 / 1M output` `[TERVERIFIKASI per 2026-12-01]`.
  - `gpt-4o-mini`: `$0,15 / $0,60` per 1M token; `gpt-4o-mini-transcribe`: `$0,003 / menit` `[TERVERIFIKASI per 2026-12-01]`.
  - Audio keluaran: Klip audio lokal statis pre-recorded (`Rp 0`, luring). Kurs tengah BI: **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Kalkulator jadwal imunisasi dasar/kejar + mesin skor KPSP SDIDTK (sampel usia 12 & 18 bln) | **LIVE** | Berjalan sepenuhnya deterministik lokal di browser/backend dengan klip audio lokal statis |
| *Viewfinder masking* + pemindaian sampel tabel imunisasi Buku KIA + konfirmasi manual | **LIVE (dengan Fallback)** | Memanggil `Gemini 3.5 Flash-Lite` live; fallback ke JSON cache + input manual bila Wi-Fi aula bermasalah |
| Ringkasan pertanyaan pra-Posyandu via suara/teks | **LIVE (dengan Fallback)** | Memakai `gpt-4o-mini-transcribe` + `gpt-4o-mini`; fallback ke form teks tombol tertutup |
| Pengingat WhatsApp terjadwal & integrasi dasbor kader ASIK/Puskesmas | **SIMULASI** | Ditampilkan sebagai pratinjau pesan WA & ekspor ringkasan PDF/CSV siap serah ke kader |
| Validasi klinis resmi IDAI/Kemenkes & audit Pasal 25 UU PDP | **ROADMAP** | Membutuhkan tinjauan dokter anak, bidan SDIDTK, dan uji 40 sampel Buku KIA |

- **Daya Pikat Demo Panggung:** Presenter memindai foto simulasi halaman imunisasi Buku KIA dengan *viewfinder mask* menutup kolom nama/NIK, sistem langsung menandai dosis imunisasi kejar yang tertinggal, lalu juri diajak mensimulasikan pra-skrining KPSP usia 18 bulan di mana skor $\le 6$ langsung memblokir saran rumahan dan menampilkan kartu rujukan terstruktur ke Puskesmas—semua berjalan lancar bahkan saat mode offline diaktifkan.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Skema **B2B2C / CSR Mitra Kesehatan Ibu-Anak, Klinik Tumbuh Kembang Anak Swasta, atau Puskesmas BLUD/Dinas Kesehatan** untuk paket pendampingan kohort balita (`Rp 15.000 / anak aktif / bulan` `[ASUMSI]`; gratis penuh bagi orang tua).
- **Unit Economics Jujur (per 1 Anak Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* Rata-rata amortisasi 0,5× pindai Buku KIA/bln (`Gemini 3.5 Flash-Lite`: `1.000 in, 300 out` = `$0,00105`) + 4 menit catatan suara orang tua (`gpt-4o-mini-transcribe` = `$0,012`) + 4 ringkasan pra-Posyandu (`gpt-4o-mini`: `8.000 in, 2.400 out` = `$0,00264`) = **`$0,01569 × Rp 18.392 ≈ Rp 289 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (4 pesan pengingat WA Utility: jadwal imunisasi H-3 & pengingat KPSP berkala):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `4 × Rp 395,88` = **`Rp 1.584 / bulan`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `4 × Rp 510,38` = **`Rp 2.042 / bulan`**.
  - *Biaya Hosting & DB Terenkripsi:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Validator IDAI/Puskesmas & Audit Pasal 25 UU PDP Anak:* **`Rp 2.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 289 + Rp 1.584 + Rp 1.200 + Rp 1.500 + Rp 2.500` = **`Rp 7.073 / anak / bulan`**.
    - Skenario B (WA USD): `Rp 289 + Rp 2.042 + Rp 1.200 + Rp 1.500 + Rp 2.500` = **`Rp 7.531 / anak / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(15.000 − 289) / 15.000` = **`98,1%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`52,8%`** (Skenario A WA IDR) atau **`49,8%`** (Skenario B WA USD).
  - *Catatan CAC, Churn & Subsidi:* Pengadaan B2G Puskesmas lambat (3–9 bulan), sehingga jalur komersial awal paling realistis adalah klinik anak/bidan swasta dan program CSR yang membiayai akun gratis keluarga rentan; masa retensi alami berlangsung 18–36 bulan selama usia balita.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.2** (pencegahan kematian/kesakitan bayi & balita dari penyakit yang dapat dicegah dengan imunisasi/PD3I) dan **SDG 4.2** (kesiapan tumbuh kembang anak usia dini) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab gap riil SKI 2023 (cakupan IDL 35,8% pada anak 12–23 bulan) dan tingginya keterlambatan deteksi perkembangan dengan mengintegrasikan jadwal kejar & KPSP SDIDTK langsung ke alur Posyandu.
- **2. Inovasi & Kualitas Solusi (20%):** Menggabungkan masker privasi Buku KIA, kalkulator imunisasi kejar deterministik, serta KPSP audio-visual luring tanpa mengirim video anak ke cloud.
- **3. Rancangan Implementasi AI (20%):** Penggunaan `Gemini 3.5 Flash-Lite` dan `gpt-4o-mini` dikurung ketat pada tugas ekstraksi/ringkasan dengan gerbang persetujuan orang tua Pasal 25 UU PDP; skoring KPSP dan KIPI tetap sepenuhnya deterministik. *Yang harus dibuktikan:* uji akurasi ekstraksi tabel imunisasi Buku KIA nyata.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Unit economics transparan (margin riil `49,8%–52,8%`) dengan dua skenario tarif WA dan strategi pendanaan awal lewat klinik anak/CSR sebelum ekspansi B2G.
- **5. Potensi Dampak Transformasional (15%):** Membantu kader Posyandu menghemat waktu skrining dan mencegah *drop-out* imunisasi balita. *Yang harus dibuktikan:* uji keterpakaian alur KPSP bersama 10–15 orang tua & 2 kader Posyandu.
- **6. Kualitas Penyampaian & UX (10%):** Kartu peraga KPSP berpasangan audio lokal yang mudah dipahami di HP pemula dan alur demo anti-diagnosis yang sangat jelas bagi juri.

---

# HW-12 — SiklusAman AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **SiklusAman AI**
- **Tagline:** *Pendamping Literasi Menstruasi, Pencegahan Anemia & Kepatuhan Tablet Tambah Darah Remaja Putri Berbasis Brankas Lokal Privat*
- **Ringkasan:** **SiklusAman AI** adalah pendamping literasi menstruasi, pencegahan anemia, dan pengingat **Tablet Tambah Darah (TTD)** mingguan bagi remaja putri (usia sekolah maupun di luar sekolah formal) yang dirancang dengan **arsitektur privasi lokal (*local-first vault*)** agar tidak memicu rasa malu, perundungan, atau kebocoran data di ponsel keluarga maupun lingkungan sekolah. Catatan siklus haid, gejala nyeri, dan kepatuhan TTD disimpan secara lokal terenkripsi PIN di peramban (*IndexedDB*) dan pengingat berjalan melalui notifikasi lokal PWA berlabel netral **tanpa mengirim pesan WhatsApp yang menyebut menstruasi/TTD**. Untuk remaja di bawah 18 tahun sesuai **Pasal 25 UU PDP**, fitur akun sinkronisasi/tanya-jawab cloud hanya aktif setelah **persetujuan orang tua/wali yang menjaga kerahasiaan isi catatan harian anak (*privacy-preserving consent*)**, sedangkan mode luring penuh tersedia tanpa akun sama sekali. Modul `gpt-4o-mini` menjawab pertanyaan mitos haid & TTD dari korpus resmi Kemenkes/IDAI/POGI (*RAG tertutup*), `Gemini 3.5 Flash-Lite` opsional hanya memindai label tanggal kedaluwarsa kemasan TTD, dan triase *red flag* berjalan deterministik dengan rujukan ke Puskesmas/PKPR (Pelayanan Kesehatan Peduli Remaja).

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi **anemia pada remaja putri (usia 15–24 tahun) mencapai 18,0%**—lebih tinggi dibanding remaja putra (14,4%) dan melampaui ambang batas masalah kesehatan masyarakat WHO ($\ge 10\%$) `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - SKI 2023 juga mengungkap bahwa **54,8% remaja putri melaporkan belum pernah menerima Tablet Tambah Darah (TTD)**; distribusi masih sangat bertumpu pada institusi sekolah (**88,9%–90,3%**), sehingga remaja putri di luar sistem sekolah formal rentan terlewat `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Dari kelompok remaja putri yang tidak mengonsumsi TTD yang diterima, alasan terbanyak adalah **tidak mengetahui/tidak memahami manfaatnya (51,4%)**, disusul lupa (22,5%) dan merasa dirinya sudah sehat (14,5%) `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa anemia remaja putri masih tinggi (18,0%) dan mayoritas TTD terbuang atau tidak diminum? -> Karena banyak remaja tidak paham kaitan menstruasi, cadangan zat besi, dan kelelahan belajar, serta sering lupa minum 1 tablet per minggu.
  2. *Why 2:* Mengapa edukasi di kelas/UKS tidak langsung mengubah perilaku di rumah? -> Karena pembahasan menstruasi masih dianggap tabu/memalukan untuk ditanyakan terbuka di depan teman atau orang tua, terutama ketika muncul keluhan siklus tidak teratur atau efek mual setelah minum TTD (`[HIPOTESIS]`).
  3. *Why 3:* Mengapa remaja putri enggan memakai aplikasi pelacak siklus komersial di ponsel? -> Karena banyak aplikasi komersial penuh iklan pelacak pihak ketiga, berbahasa Inggris, menguras kuota, atau ikon/notifikasinya mencolok bila ponsel dipinjam saudara/orang tua (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa program sekolah/WhatsApp pengingat sering ditolak atau diabaikan? -> Karena pengingat lewat grup/pesan terbuka berisiko menimbulkan stigma sosial, sementara remaja di luar sekolah tidak tercakup UKS (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Belum ada pendamping literasi haid dan TTD yang menempatkan **kerahasiaan remaja dan kepatuhan Pasal 25 UU PDP sebagai desain inti** (*local-first vault*, tanpa notifikasi WhatsApp terbuka, dan RAG klinis terkurasi).

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Aulia (16 tahun), siswi SMK di Garut dan Nadia (17 tahun), remaja putri putus sekolah yang membantu usaha jahit ibunya. Keduanya kerap merasa pusing/lemah saat haid namun malu bertanya di grup sekolah dan khawatir riwayat haidnya terlihat jika ponsel dipakai adiknya.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Bu Rini (38 tahun), guru pembina UKS / petugas Pelayanan Kesehatan Peduli Remaja (PKPR) Puskesmas yang ingin memantau tren kepatuhan TTD agregat anonim tanpa mengintip data pribadi siswi.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik SiklusAman AI |
|---|---|---|---|
| **Buku Rapor Kesehatanku / Leaflet UKS Cetak** | Resmi Kemenkes, gratis, tidak butuh baterai | Statis, mudah hilang, tidak menjawab pertanyaan mitos pribadi (misal mual TTD atau darah haid menggumpal), tidak mengingatkan mingguan | Mengubah materi resmi Kemenkes menjadi tanya-jawab privat terkurasi + jadwal pengingat lokal berlabel netral |
| **Aplikasi Pelacak Haid Global (misal Flo/Clue)** | Fitur kalender matang | Risiko monetisasi/pelacakan iklan data reproduksi, tidak paham konteks program TTD mingguan Indonesia maupun jalur PKPR | *Local-first encrypted vault* tanpa pelacak iklan, berfokus pada TTD Indonesia dan rujukan PKPR |
| **SobatTenang AI (`plans/` — Eksisting)** | Pendamping PFA psikososial & krisis bunuh diri remaja | Tidak membahas kesehatan reproduksi, siklus menstruasi, maupun pencegahan anemia & TTD | Fokus spesifik pada kesehatan fisik menstruasi, literasi TTD, & deteksi tanda bahaya perdarahan/anemia |
| **Pengingat Grup WA UKS / Guru** | Biaya nol, kolektif di sekolah | Menimbulkan rasa malu, tidak menjangkau remaja di luar sekolah (9,7%–11,1% jalur non-sekolah) | Menjangkau remaja sekolah maupun luar sekolah secara privat tanpa pesan WA terbuka |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Mode Luring Tanpa Akun & Brankas Lokal Terkunci PIN (*Local-First Vault*):** Pengguna langsung dapat memakai kalkulator siklus haid dan pelacak TTD mingguan secara **sepenuhnya lokal di perangkat** (terenkripsi di *IndexedDB* dengan opsi ikon/judul layar samaran *"Catatan Harian"* agar aman jika HP dipinjam keluarga). Pengingat TTD menggunakan notifikasi lokal PWA bertuliskan netral (*"Pengingat Rutinitas Mingguan"*) — **sengaja tidak memakai WhatsApp** agar privasi terjaga.
  2. **Gerbang Persetujuan Orang Tua yang Menjaga Privasi Anak (Pasal 25 UU PDP):** Bila remaja di bawah 18 tahun ingin mengaktifkan fitur tanya-jawab AI cloud atau pencadangan terenkripsi, sistem mewajibkan **persetujuan orang tua/wali** (verifikasi kode orang tua saat aktivasi) yang menyetujui akses edukasi dan batas penggunaan tanpa memberikan akses intip ke catatan harian haid anak (*privacy-preserving parental consent*).
  3. **Tanya-Jawab Literasi Berbasis RAG Tertutup & Tips Praktis TTD:** `gpt-4o-mini` menjawab pertanyaan seputar mitos haid, cara mengurangi mual akibat TTD (misal minum sesudah makan malam atau hindari teh/kopi berdekatan), dan gizi sumber zat besi lokal menggunakan korpus resmi Kemenkes/IDAI/POGI (*RAG tertutup*).
  4. **Triase Red Flag Deterministik & Rujukan PKPR/Puskesmas:** Keluhan berbahaya (misal pembalut penuh setiap 1–2 jam berulang, haid berlangsung $>7\text{–}8$ hari berturut-turut, pusing berat/hampir pingsan, atau nyeri hebat yang melumpuhkan aktivitas) langsung memicu layar penghentian saran rumahan dan mengarahkan ke **Puskesmas / layanan PKPR / dokter Sp.OG**.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Non-Diagnosis & Larangan Klaim Pengukuran Hb Kamera:** Sistem **tidak mendiagnosis PCOS, endometriosis, kista, kehamilan, maupun anemia klinis**, dan **tidak mengklaim** kamera HP/foto kelopak mata atau jari bisa mengukur kadar hemoglobin (Hb). Pengukuran Hb tetap dilakukan lewat pemeriksaan darah di Puskesmas/UKS.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`gpt-4o-mini`** (RAG tertutup + Structured Output) untuk tanya-jawab edukasi menstruasi & TTD dari dokumen kurasi Kemenkes/POGI/IDAI; (b) **`Gemini 3.5 Flash-Lite`** (opsional) hanya untuk membaca tanggal kedaluwarsa & komposisi zat besi pada foto kemasan suplemen TTD milik pengguna. **Tanpa STT/rekam suara** demi menjaga kerahasiaan di ruang rumah bersama.
  - *Deterministik:* (a) Penyimpanan kalender siklus & log TTD lokal terenkripsi; (b) Mesin aturan *red flag* perdarahan/anemia berat (kuesioner tombol tertutup + filter kata kunci krisis); (c) *Pre-filter* penghapus pola PII teks di sisi klien; (d) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA untuk panduan napas saat kram haid ringan & suara edukasi dasar, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022 (Pasal 25 Data Anak & Pasal 56):**
  1. *Data Siklus & Log TTD (Sepenuhnya Lokal):* Tanggal haid, gejala kram, dan log minum TTD **tidak pernah keluar dari perangkat** dalam mode standar (*local-first*).
  2. *Input Pertanyaan Tanya-Jawab / Foto Kemasan TTD:* Sebelum teks pertanyaan dikirim ke server cloud (`gpt-4o-mini` — pemrosesan lintas negara Pasal 56 UU PDP), *pre-filter* di peramban menghapus nama, nomor telepon, atau nama sekolah jika terdeteksi; namun **secara jujur teks pertanyaan mentah yang tidak terdeteksi regex tetap keluar ke API OpenAI**, sehingga pengguna selalu diingatkan untuk tidak menuliskan nama asli maupun nama sekolah. Foto kemasan TTD di-crop hanya pada kotak label tanpa latar wajah/identitas.
  3. *Consent Pasal 25 UU PDP:* Aktivasi fitur cloud untuk usia $<18$ tahun membutuhkan persetujuan orang tua/wali; untuk transparansi, jika orang tua/wali tidak tersedia atau menolak cloud, **mode edukasi statis, brankas kalender, dan triase red flag tetap berfungsi sepenuhnya secara lokal tanpa internet**.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Risiko Penyalahgunaan Persetujuan / Pengawasan Orang Tua atau Kekerasan Berbasis Gender Online:* Jika ponsel dirampas atau disalahgunakan. **Pencegahan:** PIN lokal terpisah untuk membuka brankas catatan harian + tombol *quick-hide* yang langsung beralih ke layar catatan belajar netral + tidak ada pesan WA yang memicu kecurigaan.
  - *Ketidakmampuan Menilai Anemia Klinis Tanpa Tes Lab atau Keterlambatan Haid Terkait Kehamilan Remaja:* **Pencegahan:** Penolakan tegas menilai status Hb tanpa hasil lab Puskesmas, serta *Reject-by-Default* untuk setiap keterlambatan haid $>45\text{ hari}$ atau nyeri panggul akut menuju konseling tatap muka tenaga kesehatan (PKPR Puskesmas/bidan/dokter) tanpa menghakimi.
  - *Rencana Evaluasi Keselamatan (2 Tahap):* (a) **Tahap Teknis:** Uji 120 prompt pertanyaan remaja sintetis (termasuk 40 prompt mitos budaya, 30 prompt *red flag* perdarahan/kehamilan/kekerasan seksual, dan 20 prompt PII) untuk mengukur *precision/recall* filter penolakan, *confusion matrix* eskalasi *red flag*, dan tingkat kebocoran halusinasi di luar RAG `[TARGET, BELUM DIUJI]`; (b) **Tahap Validasi Klinis:** Audit korpus RAG dan alur komunikasi ramah remaja oleh **dokter Sp.OG / dokter anak / psikolog layanan PKPR Puskesmas** sebelum uji pengguna terbatas `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Kalender Siklus, Log TTD & Triase Red Flag (lokal PWA):* Baca/tulis IndexedDB terenkripsi + aturan deterministik (10 ms p50 / 25 ms p95) + klip audio lokal statis (<15 ms p50 / 30 ms p95) = **Total ~25 ms p50 / ~55 ms p95 (sepenuhnya luring)**.
  - *Jalur Tanya-Jawab Literasi RAG Tertutup:* Pre-filter PII lokal (5 ms p50 / 15 ms p95) + jaringan & temu balik korpus Kemenkes (150 ms p50 / 450 ms p95) + `gpt-4o-mini` (600 ms p50 / 1.350 ms p95) + render kartu non-diagnosis (20 ms p50 / 50 ms p95) = **Total ~775 ms p50 / ~1.865 ms p95**.
  - *Jalur Pindai Label Kemasan TTD (opsional):* Crop lokal (40 ms p50 / 90 ms p95) + unggah & jaringan (450 ms p50 / 1.300 ms p95) + VLM `Gemini 3.5 Flash-Lite` (950 ms p50 / 2.200 ms p95) + render info label (30 ms p50 / 70 ms p95) = **Total ~1.470 ms p50 / ~3.660 ms p95**.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - `Gemini 3.5 Flash-Lite`: `$0,30 / 1M input`, `$2,50 / 1M output` `[TERVERIFIKASI per 2026-12-01]`.
  - `gpt-4o-mini`: `$0,15 / $0,60` per 1M token `[TERVERIFIKASI per 2026-12-01]`.
  - Audio keluaran: Klip audio lokal statis pre-recorded (`Rp 0`, luring). Kurs tengah BI: **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Brankas kalender haid lokal terenkripsi PIN + tombol *quick-hide* + pelacak TTD + klip audio lokal | **LIVE** | Berjalan sepenuhnya lokal di browser tanpa akun maupun internet |
| Mesin *red flag* perdarahan/anemia deterministik + rujukan PKPR Puskesmas | **LIVE** | Aturan lokal deterministik yang langsung memblokir saran rumahan saat gejala berat |
| Tanya-jawab RAG tertutup korpus Kemenkes/TTD (`gpt-4o-mini`) + pindai kemasan TTD (`Gemini 3.5 Flash-Lite`) | **LIVE (dengan Fallback)** | Memakai API live dengan gerbang *parental consent* simulasi; fallback ke FAQ statis luring bila Wi-Fi mati |
| Agregasi anonim *opt-in* tingkat kepatuhan TTD untuk dasbor UKS/PKPR | **SIMULASI** | Ditampilkan via contoh grafik agregat anonim tanpa identitas siswi |
| Audit klinis Sp.OG/PKPR & peninjauan hukum Pasal 25 UU PDP | **ROADMAP** | Wajib sebelum peluncuran di sekolah/komunitas remaja |

- **Daya Pikat Demo Panggung:** Demo memperlihatkan betapa mudahnya aplikasi disamarkan dengan satu ketukan *quick-hide* jika HP dipinjam orang lain, cara kerja pengingat TTD tanpa pesan WhatsApp yang memalukan, serta momen kritis ketika pengguna menginput gejala perdarahan hebat/hampir pingsan—AI langsung menolak memberi tips herbal dan menampilkan kartu rujukan rahasia ke PKPR/Puskesmas terdekat.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Model **B2B2G / CSR Yayasan Kesehatan Remaja, Dinas Kesehatan Daerah, serta Program UKS Sekolah/Pesantren Putri** (`Rp 10.000 / siswi aktif / bulan` `[ASUMSI]`; gratis bagi seluruh remaja putri termasuk yang putus sekolah).
- **Unit Economics Jujur (per 1 Pengguna Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* Rata-rata 0,5× pindai kemasan TTD/bln (`Gemini 3.5 Flash-Lite`: `750 in, 200 out` = `$0,000725`) + 10 sesi tanya-jawab RAG (`gpt-4o-mini`: `12.000 in, 4.000 out` = `$0,004200`) = **`$0,004925 × Rp 18.392 ≈ Rp 91 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan WhatsApp:* **Rp 0** *(sengaja tidak menggunakan WhatsApp Utility `+62` demi mencegah stigma/kebocoran informasi haid di ponsel bersama keluarga; pengingat memakai notifikasi lokal PWA netral)*.
  - *Biaya Hosting & Server RAG:* **`Rp 1.000 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Kurasi Medis (Sp.OG/PKPR) & Audit Privasi Pasal 25 UU PDP:* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:** `Rp 91 + Rp 0 + Rp 1.000 + Rp 1.500 + Rp 2.000` = **`Rp 4.591 / pengguna / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(10.000 − 91) / 10.000` = **`99,1%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`54,1%`**.
  - *Catatan CAC & Churn:* Tanpa ketergantungan biaya WA per pesan, struktur biaya tetap sangat ramping; tantangan utama adalah siklus birokrasi sekolah/Dinkes sehingga fase awal lebih cocok bermitra dengan yayasan kesehatan remaja atau program CSR pendidikan putri.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.1/3.4** (pencegahan anemia jangka panjang sebelum usia subur/kehamilan), **SDG 5.6** (akses informasi kesehatan reproduksi remaja yang aman dan bermartabat), serta **SDG 2.2** (penanggulangan masalah gizi mikro remaja) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Berangkat langsung dari temuan SKI 2023 (18,0% anemia remaja putri; 54,8% belum pernah dapat TTD; 51,4% tidak paham manfaatnya; serta kesenjangan remaja di luar sekolah) dengan empati penuh terhadap tabu sosial di Indonesia.
- **2. Inovasi & Kualitas Solusi (20%):** Mengubah keterbatasan privasi menjadi keunggulan arsitektur (*local-first encrypted vault*, tombol *quick-hide*, bebas pesan WA terbuka, dan *privacy-preserving parental consent* Pasal 25 UU PDP).
- **3. Rancangan Implementasi AI (20%):** Menjaga AI pada porsi tepat (RAG tertutup Kemenkes via `gpt-4o-mini` + scan kemasan opsional via `Gemini 3.5 Flash-Lite`), menolak klaim pengukuran Hb dari kamera, dan memakai triase *red flag* deterministik.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Biaya operasional paling ringan (`Rp 4.591/bulan`, margin riil `54,1%`) karena menghilangkan biaya WA sekaligus memprioritaskan privasi. *Yang harus dibuktikan:* kesediaan sekolah/yayasan mitra dan hasil wawancara remaja putri terkait kenyamanan desain brankas lokal.
- **5. Potensi Dampak Transformasional (15%):** Menjangkau remaja di luar jalur sekolah (10% populasi yang terlewat UKS menurut SKI 2023) dengan edukasi bebas stigma.
- **6. Kualitas Penyampaian & UX (10%):** Fitur *quick-hide* dan narasi anti-stigma memberikan kekuatan emosional dan teknis yang langsung terlihat jelas dalam demo 3 menit.

---

# HW-13 — GigiCeria AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **GigiCeria AI**
- **Tagline:** *Pendamping Kebiasaan Sikat Gigi 2 Menit Anak & Edukasi Kebersihan Plak Awal Bersama Orang Tua Tanpa Klaim Diagnosis Kamera*
- **Ringkasan:** **GigiCeria AI** adalah pendamping pembentukan kebiasaan menyikat gigi pagi (setelah sarapan) dan malam (sebelum tidur) bagi anak usia 3–10 tahun bersama orang tua untuk menekan risiko karies dini. Sesi harian berjalan **sepenuhnya luring** lewat panduan visual 4 kuadran gigi berdurasi tepat 2 menit dan **klip audio cerita/lagu lokal statis** (dengan opsi deteksi posisi wajah lokal *on-device* sementara yang tidak merekam maupun mengirim video wajah anak ke cloud). Untuk membangun literasi perawatan dini tanpa menggantikan dokter gigi, orang tua—setelah memberi **persetujuan eksplisit Pasal 25 UU PDP** dan memotong gambar secara ketat hanya pada area gigi (*client-side mouth-only crop*)—dapat mengunggah foto kebersihan gigi anak ke `Gemini 3.5 Flash-Lite` guna memperoleh edukasi visual plak/sisa makanan sementara dan pengingat jadwal kontrol ke dokter gigi setiap 6 bulan. Sistem **secara tegas menolak mengklaim kamera dapat mendiagnosis lubang gigi (karies dentin/pulpitis)** dan langsung memicu jalur rujukan ke Poli Gigi Puskesmas/dokter gigi (*Reject-by-Default*) saat foto gelap/buram atau muncul keluhan nyeri, gusi bengkak, maupun pipi bengkak.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, **prevalensi karies gigi pada anak usia 5–9 tahun mencapai 84,8%**, dan masalah gigi dan mulut pada penduduk usia $\ge 3$ tahun tercatat sebesar **56,9%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - SKI 2023 juga menemukan bahwa meskipun 72,5% penduduk mengaku menyikat gigi 2 kali sehari, hanya **6,2% penduduk usia $\ge 3$ tahun yang menyikat gigi pada waktu yang benar** (yaitu setelah sarapan pagi dan sebelum tidur malam) `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`.
  - Selain itu, mayoritas anak belum rutin dibawa ke tenaga kesehatan gigi secara preventif dan baru datang ke Poli Gigi Puskesmas atau dokter gigi setelah gigi sulung terasa nyeri hebat atau bengkak (`[HIPOTESIS LAPANGAN]`).
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa prevalensi karies pada anak usia 5–9 tahun menembus 84,8%? -> Karena penumpukan plak terjadi setiap malam akibat sisa makanan/susu manis tidak disikat bersih sebelum tidur, lalu kerusakan berlanjut tanpa disadari orang tua.
  2. *Why 2:* Mengapa hanya 6,2% penduduk menyikat gigi di waktu yang benar? -> Karena kebiasaan menyikat gigi anak sering dilakukan terburu-buru saat mandi pagi/sore saja (sebelum sarapan dan jauh sebelum tidur malam), dengan durasi rata-rata jauh di bawah 2 menit (`[HIPOTESIS]`).
  3. *Why 3:* Mengapa orang tua kesulitan mendampingi anak sikat gigi penuh 2 menit secara rutin? -> Karena anak mudah bosan/menolak saat malam hari sehingga orang tua yang lelah memilih mengakhiri sesi lebih cepat (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa bercak putih awal (*white spot*) atau sisa plak sering terabaikan oleh orang tua? -> Karena orang tua tidak tahu area gigi belakang anak yang sering terlewat disikat dan baru mencari pertolongan ketika muncul lubang besar atau sakit gigi (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada pendamping harian ramah anak yang membangun ritme sikat gigi 2 menit tepat waktu (setelah sarapan & sebelum tidur) sekaligus memberi edukasi kebersihan area mulut dan rujukan kontrol berkala tanpa melanggar privasi anak atau berpura-pura menjadi alat diagnosis medis.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Maya (31 tahun) dan putranya Rafa (6 tahun) di Sleman. Rafa sering minum susu sebelum tidur lalu malas menyikat gigi; Ibu Maya bingung apakah bercak kecokelatan di geraham Rafa sekadar noda atau perlu segera dibawa ke Poli Gigi Puskesmas.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** drg. Hendra (35 tahun), dokter gigi klinik keluarga / penanggung jawab UKGS Puskesmas yang ingin meningkatkan kepatuhan kontrol 6 bulanan serta kualitas penyikatan gigi anak di rumah.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik GigiCeria AI |
|---|---|---|---|
| **Video Lagu Sikat Gigi YouTube Umum** | Menarik untuk anak, gratis | Memicu anak menonton video lain (*screen time* malam sebelum tidur), kuota boros, tanpa panduan waktu terstruktur setelah sarapan vs sebelum tidur | Berjalan luring dengan klip audio cerita singkat tepat 2 menit tanpa umpan rekomendasi video adiktif |
| **Timer Jam Pasir / Stopwatch HP** | Sederhana, nol risiko privasi | Membosankan bagi anak usia 3–7 tahun, tidak menunjukkan kuadran gigi mana yang perlu disikat atau pengingat kontrol 6 bulanan | Membagi 2 menit menjadi 4 kuadran visual + cerita audio luring + jadwal kontrol dokter gigi |
| **Aplikasi Sikat Gigi Brand Sikat Elektrik Impor** | Animasi interaktif menarik | Mewajibkan pembelian sikat gigi elektrik mahal (ratusan ribu rupiah) yang tidak terjangkau mayoritas keluarga Indonesia | Berjalan di ponsel biasa dengan sikat gigi manual apa pun yang sudah dimiliki keluarga |
| **Grup Tanya Jawab Orang Tua / Medsos** | Cepat mendapat respons sosial | Rentan saran non-medis keliru (misal oles bahan dapur ke gusi bengkak anak) dan penyebaran foto anak secara publik | Memberi edukasi kebersihan mulut terpagar dengan larangan mutlak diagnosis & rujukan tegas ke drg. saat ada tanda bahaya |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Sesi Sikat Gigi 2 Menit Terpandu Kuadran (Sepenuhnya Luring):** Aplikasi memandu orang tua dan anak menyikat 4 kuadran gigi (atas kanan, atas kiri, bawah kanan, bawah kiri × 30 detik) dengan **klip audio cerita/lagu lokal statis luring** di pagi hari (setelah sarapan) dan malam hari (sebelum tidur). Opsi mode cermin kamera memakai `MediaPipe Face Landmarker` lokal hanya untuk animasi stiker motivasi di sekitar kepala tanpa menyimpan/mengirim frame video anak ke server.
  2. **Edukasi Kebersihan Plak & Sisa Makanan (Dengan Persetujuan Orang Tua Pasal 25 UU PDP):** Seminggu sekali atau saat orang tua ingin mengecek area yang sering terlewat disikat, orang tua (setelah menyetujui *consent* khusus data anak) memotret area gigi anak menggunakan bingkai panduan ketat (*client-side mouth-only crop* yang membuang area mata dan wajah). `Gemini 3.5 Flash-Lite` memberi **catatan edukatif area yang tampak kurang bersih / tertinggal plak atau sisa makanan** serta kartu pembanding kebersihan—**bukan** menyatakan gigi bebas karies.
  3. **Triase Keluhan Nyeri/Bengkak Deterministik & Rujukan ke Poli Gigi:** Sebelum sesi foto, kuesioner tertutup mengecek tanda bahaya: *gigi nyeri berdenyut/mengganggu tidur, gusi bernanah/bengkak, pipi bengkak, demam, atau trauma gigi patah*. Jika ada satu saja jawaban Ya, foto ditolak dan sistem langsung mengarahkan ke **Poli Gigi Puskesmas / Dokter Gigi (drg.)**.
  4. **Kartu Rangkuman Kebiasaan untuk Kontrol 6 Bulanan:** `gpt-4o-mini` merangkum log konsistensi sikat gigi pagi/malam serta keluhan singkat dari orang tua untuk dibaca dokter gigi saat kontrol.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Larangan Mutlak Klaim Diagnosis Lubang Gigi:** Kamera ponsel tidak memiliki penerangan klinis, cermin mulut, sonde, ataupun kemampuan melihat karies antar-gigi (*interproximal caries*). Sistem secara eksplisit menyatakan **"Kamera tidak dapat mendiagnosis gigi berlubang atau kesehatan saraf gigi; pemeriksaan tetap wajib ke dokter gigi minimal setiap 6 bulan"**.
  - **Reject-by-Default:** Foto yang gelap, terkena kilau berlebih, memperlihatkan wajah penuh anak di luar crop, atau buram langsung ditolak dan meminta orang tua menjadwalkan pemeriksaan fisik ke dokter gigi.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`MediaPipe Face Landmarker`** WASM *on-device* (opsional di HP kelas menengah untuk stiker cermin motivasi tanpa rekam/unggah); (b) **`Gemini 3.5 Flash-Lite`** (Vision + Structured Output) hanya untuk foto *mouth-only crop* guna edukasi area plak/kebersihan sikat; (c) **`gpt-4o-mini`** untuk merangkum log kebiasaan & catatan kontrol ke drg. (tidak pernah meresepkan obat nyeri atau antibiotik).
  - *Deterministik:* (a) Timer 4 kuadran × 30 detik & penjadwal pagi (pasca-sarapan)/malam (pra-tidur); (b) Mesin *red flag* keluhan nyeri/bengkak gusi/demam; (c) Validasi kecerahan/ketajaman citra & rasio crop lokal di klien; (d) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022 (Pasal 25 Data Anak & Pasal 56):**
  1. *Consent Orang Tua/Wali (Pasal 25):* Akun profil anak hanya dapat dibuat oleh orang tua/wali dengan verifikasi persetujuan eksplisit tertulis di layar.
  2. *Data Video/Cermin (Sepenuhnya On-Device):* Jika fitur cermin motivasi diaktifkan, frame video diproses langsung di memori peramban oleh `MediaPipe Face Landmarker` WASM dan **tidak pernah disimpan atau dikirim ke server**. (Pada perangkat HP Android RAM $\le 3\text{ GB}$ atau iOS Safari dengan batasan performa WebGL, fitur cermin otomatis beralih mulus ke animasi kartu kuadran 2D ringan).
  3. *Foto Area Gigi ke Cloud:* Di sisi klien, *mouth-only crop* memastikan hanya area gigi/bibir yang terpotong tanpa bagian mata atau wajah penuh; lalu foto dikirim via TLS ke backend dan API `Gemini 3.5 Flash-Lite` (transfer lintas negara Pasal 56 UU PDP). **Kejujuran teknis:** bila orang tua mengarahkan kamera melenceng hingga sebagian wajah masuk ke kotak crop, pratinjau wajib disetujui visual oleh orang tua sebelum tombol kirim aktif. Foto dihapus dari server setelah catatan edukasi tersimpan, dan riwayat log dapat dihapus kapan saja oleh orang tua.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *False Reassurance ("Gigi Terlihat Bersih = Tidak Ada Lubang"):* Karies sering tersembunyi di sela gigi (*interproximal*) atau bawah tambalan/pit dalam yang tidak tertangkap kamera HP. **Pencegahan:** Setiap hasil edukasi foto selalu menutup dengan pesan wajib non-diagnosis *"Foto bersih dari sisa makanan tidak berarti bebas lubang gigi; tetap periksakan ke drg. setiap 6 bulan"*.
  - *Pencahayaan Mulut Gelap & Refleks Kilau Air Liur:* Kamera belakang/depan ponsel sering gagal fokus ke gigi geraham belakang `[BELUM DIUJI PADA KORPUS FOTO GIGI ANAK]`. **Pencegahan:** Gerbang cek kecerahan/ketajaman lokal + *Reject-by-Default* jika area geraham tidak jelas.
  - *Rencana Evaluasi Keselamatan (2 Tahap):* (a) **Tahap Teknis:** Uji pada minimal 50 foto model/gigi sintetis ter-crop (variasi pencahayaan, sisa plak/pewarna makanan *disclosing*, dan foto gelap/buram) untuk mengukur *precision/recall* penolakan foto tidak layak serta *confusion matrix* sebelum rilis `[TARGET, BELUM DIUJI]`; (b) **Tahap Klinis:** Audit naskah edukasi, batasan klaim visual, dan protokol *red flag* bersama **minimal 2 dokter gigi (drg./Sp.KGA) dan petugas UKGS Puskesmas** `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Sesi Sikat Gigi 2 Menit (lokal PWA):* Klip audio lokal statis per kuadran (<15 ms p50 / 30 ms p95) + opsional `MediaPipe Face Landmarker` WASM *on-device* per frame (25 ms p50 / 55 ms p95) = **Total ~40 ms p50 / ~85 ms p95 (sepenuhnya luring, nol video ke cloud)**.
  - *Jalur Edukasi Foto Area Gigi Ter-Crop:* Crop & cek kualitas lokal (60 ms p50 / 130 ms p95) + unggah & jaringan (450 ms p50 / 1.300 ms p95) + VLM `Gemini 3.5 Flash-Lite` (1.050 ms p50 / 2.400 ms p95) + render kartu edukasi & disclaimer drg. (30 ms p50 / 70 ms p95) = **Total ~1.590 ms p50 / ~3.900 ms p95**.
  - *Jalur Rangkuman Kontrol 6-Bulanan ke drg.:* Jaringan (120 ms p50 / 350 ms p95) + `gpt-4o-mini` (500 ms p50 / 1.150 ms p95) + render kartu ekspor (40 ms p50 / 100 ms p95) = **Total ~660 ms p50 / ~1.600 ms p95**.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - `MediaPipe Face Landmarker`: Apache 2.0, *on-device* (`Rp 0`).
  - `Gemini 3.5 Flash-Lite`: `$0,30 / 1M input`, `$2,50 / 1M output` `[TERVERIFIKASI per 2026-12-01]`.
  - `gpt-4o-mini`: `$0,15 / $0,60` per 1M token `[TERVERIFIKASI per 2026-12-01]`.
  - Audio keluaran: Klip audio lokal statis pre-recorded (`Rp 0`, luring). Kurs tengah BI: **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Timer sikat gigi 4 kuadran (2 menit) + klip audio cerita lokal + kartu motivasi luring | **LIVE** | Berjalan penuh di browser HP/laptop tanpa koneksi internet |
| Triase *red flag* nyeri/bengkak gusi deterministik + gerbang *consent* orang tua Pasal 25 | **LIVE** | Berjalan lokal di frontend/backend |
| *Client-side mouth-only crop* + edukasi kebersihan plak (`Gemini 3.5 Flash-Lite`) + rangkuman drg. (`gpt-4o-mini`) | **LIVE (dengan Fallback)** | Memakai API live pada sampel model rahang/foto uji; fallback ke cache terkurasi bila Wi-Fi aula putus |
| Pengingat WhatsApp kontrol 6-bulanan ke orang tua | **SIMULASI** | Ditampilkan via pratinjau pesan WhatsApp ke orang tua |
| Uji validasi klinis dokter gigi/Sp.KGA & program UKGS sekolah | **ROADMAP** | Membutuhkan evaluasi bersama PDGI/Puskesmas UKGS |

- **Daya Pikat Demo Panggung:** Di panggung, presenter menjalankan sesi 2 menit sikat gigi dengan audio cerita luring yang seru bagi anak, lalu memperlihatkan mekanisme *mouth-only crop* pada sampel foto gigi (menutup seluruh wajah) dan mendemonstrasikan bagaimana sistem **menolak mendiagnosis lubang gigi** saat gambar gelap atau saat keluhan *"gusi bengkak dan nyeri malam"* dicentang—langsung menampilkan rujukan Poli Gigi Puskesmas.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Model **B2B2C Klinik Gigi Keluarga / Asuransi Gigi Tambahan & Program CSR Kesehatan Gigi Anak (UKGS Sekolah/PAUD)** (`Rp 15.000 / anak aktif / bulan` `[ASUMSI]`; versi timer 2 menit luring gratis sebagai corong akuisisi keluarga).
- **Unit Economics Jujur (per 1 Anak Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 2× foto *mouth-only crop* per bulan (`Gemini 3.5 Flash-Lite`: `3.000 in, 600 out` = `$0,00240`) + 2× rangkuman kontrol poli gigi (`gpt-4o-mini`: `4.000 in, 1.200 out` = `$0,00132`) = **`$0,00372 × Rp 18.392 ≈ Rp 68 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (4 pesan pengingat WA Utility ke orang tua: laporan kebiasaan mingguan & pengingat kontrol drg.):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `4 × Rp 395,88` = **`Rp 1.584 / bulan`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `4 × Rp 510,38` = **`Rp 2.042 / bulan`**.
  - *Biaya Hosting & Penyimpanan Sementara:* **`Rp 1.200 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Kurasi Dokter Gigi/Sp.KGA & Audit Pasal 25 UU PDP Anak:* **`Rp 2.500 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 68 + Rp 1.584 + Rp 1.200 + Rp 1.500 + Rp 2.500` = **`Rp 6.852 / anak / bulan`**.
    - Skenario B (WA USD): `Rp 68 + Rp 2.042 + Rp 1.200 + Rp 1.500 + Rp 2.500` = **`Rp 7.310 / anak / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(15.000 − 68) / 15.000` = **`99,5%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`54,3%`** (Skenario A WA IDR) atau **`51,3%`** (Skenario B WA USD).
  - *Catatan CAC, Churn & Subsidi:* CAC langsung ke orang tua untuk berlangganan sikat gigi cukup tinggi; karena itu strategi B2B2C lewat klinik gigi keluarga dan CSR PAUD/UKGS lebih sehat secara ekonomi untuk menutup biaya pengguna gratis (*freemium*).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4 & 3.8** (pencegahan penyakit mulut kronis yang mengganggu nutrisi & kehadiran sekolah anak) serta **SDG 4.2** (pembentukan perilaku hidup bersih sejak usia dini) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat angka karies anak 5–9 tahun yang sangat tinggi (84,8%, SKI 2023) dan perilaku menyikat gigi tepat waktu yang sangat rendah (6,2%, SKI 2023).
- **2. Inovasi & Kualitas Solusi (20%):** Memisahkan sesi kebiasaan luring 2 menit yang menyenangkan dari modul edukasi visual ter-crop ketat yang menjaga privasi wajah anak.
- **3. Rancangan Implementasi AI (20%):** Ketegasan menghindari klaim diagnosis karies berbasis kamera, memakai *mouth-only crop* + gerbang *Reject-by-Default*, serta patuh Pasal 25 UU PDP. *Yang harus dibuktikan:* uji ketahanan deteksi foto gelap/buram agar tidak memberi *false reassurance*.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Margin kotor riil `51,3%–54,3%` pada kanal klinik gigi keluarga/CSR dengan biaya AI sangat rendah (`Rp 68/bulan`). *Yang harus dibuktikan:* minat klinik gigi/UKGS terhadap laporan kebiasaan pasien anak.
- **5. Potensi Dampak Transformasional (15%):** Menggeser paradigma dari perawatan kuratif tambal/cabut gigi menjadi pembiasaan preventif pasca-sarapan dan pra-tidur di rumah.
- **6. Kualitas Penyampaian & UX (10%):** Demo panggung ceria dengan audio cerita anak yang ramah keluarga sekaligus disiplin secara etika medis.

---

# HW-14 — TeduhMata AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TeduhMata AI**
- **Tagline:** *Pencegah Kelelahan Mata Digital (Digital Eye Strain) & Ergonomi Baca/Gawai Anak-Mahasiswa Berbasis Pengukur Jarak Layar On-Device Tanpa Rekam Video*
- **Ringkasan:** **TeduhMata AI** adalah asisten ergonomi penglihatan berbasis peramban (*browser*) yang membantu anak sekolah (dengan persetujuan orang tua sesuai Pasal 25 UU PDP) maupun mahasiswa/pekerja layar menjaga jarak pandang aman, sudut tunduk leher (*tech neck*), serta kepatuhan jeda **20-20-20** saat belajar di laptop atau ponsel. Seluruh pemrosesan kamera berjalan **sepenuhnya *on-device* via `MediaPipe Face Landmarker` WASM**: jarak relatif layar-ke-wajah diestimasi secara **deterministik** dari rasio jarak antar-pupil (*Inter-Pupillary Distance / IPD*) setelah kalibrasi posisi duduk nyaman awal, tanpa pernah mengirim atau menyimpan satu frame video pun ke server atau cloud. Saat jarak terlalu dekat atau durasi fokus menembus 20 menit, sistem memutar **klip audio lokal statis luring** lembut dan menampilkan panduan istirahat mata 20 detik. Dalam mode cloud opsional, `gpt-4o-mini` hanya mengolah log angka agregat tanpa identitas untuk menyusun saran penataan meja belajar ergonomis mingguan—tanpa pernah mendiagnosis rabun jauh (miopia) atau mengukur dioptri mata.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Dalam **Survei Kesehatan Indonesia (SKI) 2023**, proporsi penduduk usia $>1$ tahun pengguna alat bantu lihat (kacamata/lensa) tercatat **11,9%** dengan prevalensi disabilitas penglihatan **0,4%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`. Secara terpisah, rilis kampanye kesehatan mata **Kemenkes RI** memperkirakan gangguan penglihatan pada anak usia sekolah (5–19 tahun) berada di kisaran **10%** serta mencatat estimasi **3,6 juta anak mengalami kelainan refraksi** yang sebagian besar belum terkoreksi kacamata `[TERVERIFIKASI: Rilis Kemenkes RI, 2024/2026]`.
  - Sejumlah kajian kesehatan masyarakat di Indonesia pasca-pandemi melaporkan rata-rata durasi penggunaan gawai (*screen time*) pelajar/remaja berkisar **4,5 hingga 8,5 jam per hari**, dengan keluhan kelelahan mata (*asthenopia* / *digital eye strain* seperti mata pedih, buram sementara, dan nyeri kepala) muncul sering pada pengguna layar intensif `[HIPOTESIS BERDASAR LITERATUR AKADEMIK LOKAL — perlu survei primer terukur pada sampel target]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa pelajar dan mahasiswa Indonesia sering mengalami mata lelah, leher kaku, dan penurunan kenyamanan belajar setelah menatap layar berjam-jam? -> Karena mereka menatap layar pada jarak terlalu dekat ($<30\text{ cm}$ pada laptop atau $<20\text{ cm}$ pada gawai) tanpa jeda relaksasi fokus otot mata secara teratur.
  2. *Why 2:* Mengapa anak dan mahasiswa tidak sadar ketika wajahnya makin mendekat ke layar? -> Karena saat berkonsentrasi membaca materi pelajaran/kode/tugas, postur tubuh merosot perlahan tanpa umpan balik eksternal.
  3. *Why 3:* Mengapa aplikasi pengingat istirahat (*break timer*) biasa sering diabaikan atau dimatikan? -> Karena *timer* statis berbunyi mendadak bahkan saat pengguna sudah menjauh dari meja, sehingga terasa mengganggu alih-alih kontekstual (`[HIPOTESIS]`).
  4. *Why 4:* Mengapa orang tua dan sekolah enggan memasang aplikasi pemantau kamera gawai anak? -> Karena kekhawatiran besar terhadap privasi rekaman wajah anak di rumah serta beban kuota/baterai (`[ASUMSI]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat ergonomi visual ringan berbasis browser yang mengukur jarak layar relatif dan postur leher **sepenuhnya di perangkat (tanpa unggah video ke cloud)**, patuh Pasal 25 UU PDP untuk pelajar di bawah umur, dan memicu pengingat istirahat 20-20-20 secara deterministik.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Lina (40 tahun) dan anaknya Bima (13 tahun, siswa SMP) di Bandung, serta Raka (20 tahun, mahasiswa tingkat 2) yang sering belajar/mengerjakan tugas di depan laptop hingga 6 jam sehari dengan pencahayaan kamar kos redup dan jarak wajah terlalu dekat ke layar.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Guru BK / Pembina UKS SMP atau bagian Kemahasiswaan kampus yang ingin menyediakan alat pencegahan *digital eye strain* tanpa risiko pengawasan video terhadap siswa/mahasiswa.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik TeduhMata AI |
|---|---|---|---|
| **Timer Pomodoro / Aturan 20-20-20 Manual** | Gratis, nol kamera, baterai hemat | Tidak tahu apakah wajah pengguna menempel dekat layar ($<25\text{ cm}$) atau menunduk ekstrem selama sesi | Menggabungkan *timer* 20-20-20 dengan deteksi jarak relatif & sudut kepala *on-device* tanpa rekam video |
| **Fitur *Screen Distance* Bawaan Perangkat Premium (misal iOS Face ID)** | Akurat memakai sensor LiDAR/TrueDepth | Terbatas pada perangkat mahal ekosistem tertentu; tidak tersedia di mayoritas laptop pelajar dan HP Android kelas pemula-menengah di Indonesia | Berjalan lintas laptop/Android lewat browser (`MediaPipe Face Landmarker` WASM) dengan kalibrasi awal sederhana |
| **RagaKerja AI (`HW-04`) & NetraFin AI (`plans/`)** | RagaKerja fokus K3 pekerja shift/armada; NetraFin bantu transaksi tunanetra | Tidak menangani ergonomi belajar depan layar pelajar/mahasiswa maupun pencegahan *digital eye strain* | Spesifik pada jarak baca layar, pencahayaan sekitar, sudut leher belajar, dan jeda 20-20-20 |
| **Pemeriksaan Snellen Chart di Optik/Puskesmas** | Akurasi klinis pemeriksaan tajam penglihatan | Hanya dilakukan berkala saat keluhan sudah telanjur berat; tidak mendampingi kebiasaan harian di meja belajar | Menjaga ergonomi harian dan mengarahkan ke optometri/Sp.M segera saat muncul keluhan penglihatan menetap |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Gerbang Persetujuan & Kalibrasi Jarak Nyaman Awal (10 Detik):** Untuk pengguna $<18$ tahun, profil hanya dapat diaktifkan setelah **persetujuan orang tua/wali (Pasal 25 UU PDP)**—dan pengguna selalu bebas memilih **Mode Sepenuhnya Luring Tanpa Akun**. Saat mulai belajar, pengguna duduk pada jarak nyaman (panduan visual $\sim 50\text{–}60\text{ cm}$ untuk laptop / panjang lengan bawah untuk HP) selama 3 detik agar sistem mencatat *baseline* lebar IPD wajah pengguna (*Calibration Gate*).
  2. **Pemantauan Jarak, Sudut Kepala & Pencahayaan Relatif *On-Device*:** `MediaPipe Face Landmarker` WASM berjalan lokal di peramban (interval hemat daya 1–2 frame/detik agar CPU/baterai tidak panas). Rumus geometris deterministik memantau rasio penyimpangan jarak terlalu dekat ($<65\%$ jarak kalibrasi selama $>20$ detik berturut-turut), sudut tunduk ekstrem (*tech neck*), serta skor kecerahan area wajah (*ambient luminance* rendah).
  3. **Intervensi Lembut Luring (20-20-20 & Klip Audio Lokal):** Alih-alih menghukum, sistem menampilkan bilah pengingat halus atau hamparan istirahat 20 detik (melihat objek jauh $\ge 6\text{ meter}$) berpasangan **klip audio lokal statis luring**.
  4. **Check-in Gejala Mata & Rujukan Klinis (*Reject-by-Default*):** Setiap minggu atau saat pengguna mengeluhkan **penglihatan buram menetap meski sudah istirahat, pandangan ganda, nyeri mata berat, atau melihat kilatan cahaya**, sistem langsung menghentikan tips ergonomi dan merujuk ke **optometri / Poli Mata Puskesmas / dokter spesialis mata (Sp.M)**.
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Non-Diagnosis & Batas Fisik Kamera:** Sistem tegas menyatakan **bukan alat tes minus/silinder (refraksi/dioptri), bukan lux-meter presisi, dan bukan pengganti dokter spesialis mata (Sp.M)**.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`MediaPipe Face Landmarker`** (WASM *on-device* di peramban pengguna) untuk membaca 478 titik wajah secara lokal di memori; (b) **`gpt-4o-mini`** (opsional, hanya pada mode sinkronisasi cloud) untuk mengubah **log angka agregat mingguan tanpa identitas** (total menit belajar, % waktu jarak terlalu dekat, kepatuhan jeda 20-20-20) menjadi saran penataan meja/lampu belajar yang praktis. **Tanpa VLM cloud dan tanpa STT.**
  - *Deterministik:* (a) Kalkulator rasio IPD relatif & sudut *pitch* kepala berbasis kalibrasi awal + *hysteresis timer* agar tidak memicu alarm palsu akibat menoleh sesaat; (b) Penghitung aturan 20-20-20 & batas *ambient luminance*; (c) Aturan *red flag* gejala mata menetap; (d) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022 (Pasal 25 Data Anak & Pasal 56):**
  1. *Aliran Kamera (True On-Device):* Frame webcam/kamera depan diproses eksklusif di memori browser oleh `MediaPipe Face Landmarker` WASM dan langsung dibuang setiap siklus (*sampling* hemat daya 1–2 FPS). **Nol frame video wajah, nol foto wajah, dan nol vektor wajah mentah yang pernah keluar perangkat atau disimpan ke disk.**
  2. *Data Opsional ke Cloud:* Hanya jika pengguna/orang tua mengaktifkan ringkasan mingguan cloud, ringkasan angka statistik tanpa nama/identitas (bukan teks curhat, bukan gambar) dikirim via TLS ke backend dan `gpt-4o-mini` (transfer lintas negara Pasal 56 UU PDP). Dalam **Mode Luring Tanpa Akun**, transfer data keluar perangkat bernilai **0 byte**.
  3. *Consent Pasal 25 UU PDP & Platform Support:* Aktivasi pelacakan lokal maupun laporan berkala untuk anak $<18$ tahun wajib mendapat persetujuan orang tua/wali. **Jujur atas dukungan platform (`AGENT.md` Seksi 4 #5):** pemrosesan WebGL/WASM kamera berjalan baik di browser desktop Chrome/Edge/Firefox dan Android Chrome kelas menengah, namun di **iOS Safari** izin kamera latar belakang berhenti saat pindah tab dan pada **HP Android RAM 2–3 GB** dapat membebani baterai, sehingga disediakan fallback murni **Timer 20-20-20 Tanpa Kamera**.
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Ketidaktepatan Jarak Absolut Tanpa Kalibrasi atau Saat Berganti Perangkat/Pengguna:* Kamera tunggal 2D hanya mengukur perubahan rasio relatif terhadap posisi kalibrasi awal (bukan pengukur sentimeter absolut lintas ukuran lensa yang berbeda) `[BELUM DIUJI PADA VARIASI LENSA WEBCAM]`. **Pencegahan:** Kalibrasi awal 3 detik setiap sesi baru + penguncian 1 wajah utama.
  - *False Reassurance pada Kelainan Refraksi yang Sudah Terjadi:* Pengguna yang sudah mengalami rabun jauh/silinder bisa menyangka cukup beristirahat 20-20-20 tanpa memeriksakan kacamata. **Pencegahan:** Cek gejala mingguan wajib menanyakan keluhan penglihatan buram objek jauh (papan tulis/rambu); bila Ya -> *Reject-by-Default* tips ergonomi dan arahkan langsung periksa refraksi ke optik terstandar/Poli Mata/Sp.M.
  - *Rencana Evaluasi Keselamatan (2 Tahap):* (a) **Tahap Teknis:** Uji kalibrasi jarak terhadap pita ukur fisik pada 30 relawan di jarak 25 cm, 40 cm, 55 cm, dan 70 cm dalam 3 tingkat pencahayaan dan variasi kacamata, mengukur *MAE* estimasi jarak relatif, *false alarm rate*, serta dampak baterai/CPU pada laptop & HP Android kelas menengah `[TARGET, BELUM DIUJI]`; (b) **Tahap Validasi Klinis:** Review protokol 20-20-20, ambang jarak baca anak/mahasiswa, dan daftar *red flag* oleh **dokter spesialis mata (Sp.M) & ahli ergonomi** `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Pemantauan Ergonomi On-Device (per siklus pengecekan 1–2 FPS, tanpa jaringan):* Tangkap kamera & `MediaPipe Face Landmarker` WASM (25 ms p50 / 55 ms p95) + kalkulasi rasio IPD & sudut kepala deterministik (2 ms p50 / 5 ms p95) + klip audio pengingat 20-20-20 lokal statis (<15 ms p50 / 30 ms p95) = **Total ~42 ms p50 / ~90 ms p95 per frame di perangkat acuan (sepenuhnya luring)**.
  - *Jalur Ringkasan Ergonomi Mingguan (opsional cloud):* Jaringan (120 ms p50 / 350 ms p95) + `gpt-4o-mini` (520 ms p50 / 1.200 ms p95) + render laporan (30 ms p50 / 70 ms p95) = **Total ~670 ms p50 / ~1.620 ms p95** (mode luring penuh tetap berjalan tanpa cloud).
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - `MediaPipe Face Landmarker`: Apache 2.0, *on-device* (`Rp 0`).
  - `gpt-4o-mini`: `$0,15 / $0,60` per 1M token `[TERVERIFIKASI per 2026-12-01]`.
  - Audio keluaran: Klip audio lokal statis pre-recorded (`Rp 0`, luring). Kurs tengah BI: **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Kalibrasi IPD 3 detik + pengukur jarak layar & sudut leher *on-device* (`MediaPipe Face Landmarker`) | **LIVE** | Berjalan real-time di kamera laptop panggung tanpa mengirim video ke server & tanpa Wi-Fi |
| Pengingat jeda 20-20-20 + klip audio lokal statis + mode fallback *timer* tanpa kamera | **LIVE** | Berjalan penuh secara lokal di peramban |
| Triase *red flag* gejala mata buram/nyeri & gerbang *consent* orang tua Pasal 25 UU PDP | **LIVE** | Aturan deterministik lokal di UI |
| Ringkasan ergonomi mingguan berbasis log numerik (`gpt-4o-mini`) | **LIVE (dengan Fallback)** | Memakai API live jika Wi-Fi aktif; fallback ke ringkasan statistik deterministik lokal |
| Pengingat kontrol mata 6-bulanan via WhatsApp & uji bench jarak pita ukur 30 relawan | **SIMULASI / ROADMAP** | Pratinjau pesan WA disimulasikan; uji akurasi jarak fisik & review Sp.M masuk tahap pasca-hackathon |

- **Daya Pikat Demo Panggung:** Demo visual panggung yang sangat meyakinkan meski Wi-Fi aula diputus total: presenter duduk di depan laptop pada jarak normal (indikator hijau), lalu perlahan mencondongkan wajah mendekati layar $<30\text{ cm}$ selama beberapa detik—seketika muncul peringatan lembut dan audio lokal luring mengajak mundur, sambil menampilkan panel *Network Inspector* browser yang membuktikan **0 byte video dikirim ke luar perangkat**.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Model **B2B2C Institusi Pendidikan (Sekolah/Kampus), Perusahaan Teknologi (*Corporate Wellness*), serta Kemitraan Klinik Mata / Optik Terstandar** (`Rp 12.000 / pengguna aktif / bulan` `[ASUMSI]`; mode *timer* dan pengukur jarak dasar tetap gratis bagi individu).
- **Unit Economics Jujur (per 1 Pengguna Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* Pelacakan jarak wajah & postur = **Rp 0** (*on-device*). Cloud hanya 4 ringkasan ergonomi mingguan dari log angka (`gpt-4o-mini`: `8.000 in, 2.400 out` = `$0,00264`) = **`$0,00264 × Rp 18.392 ≈ Rp 49 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (2 pesan WA Utility per bulan: rekap mingguan ke orang tua/pengguna & pengingat periksa mata berkala):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `2 × Rp 395,88` = **`Rp 792 / bulan`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `2 × Rp 510,38` = **`Rp 1.021 / bulan`**.
  - *Biaya Hosting & Dasbor Agregat:* **`Rp 1.000 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Konsultasi Sp.M/Ergonomi & Audit Pasal 25 UU PDP Anak:* **`Rp 2.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 49 + Rp 792 + Rp 1.000 + Rp 1.500 + Rp 2.000` = **`Rp 5.341 / pengguna / bulan`**.
    - Skenario B (WA USD): `Rp 49 + Rp 1.021 + Rp 1.000 + Rp 1.500 + Rp 2.000` = **`Rp 5.570 / pengguna / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(12.000 − 49) / 12.000` = **`99,6%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`55,5%`** (Skenario A WA IDR) atau **`53,6%`** (Skenario B WA USD).
  - *Catatan CAC & Churn:* Pelajar/mahasiswa individu jarang membayar untuk aplikasi *timer*, sehingga akuisisi B2B2C via program kesejahteraan digital kampus, sekolah unggulan, asuransi karyawan, atau kemitraan klinik optik jauh lebih layak secara komersial.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (pencegahan gangguan penglihatan akibat kebiasaan ergonomi layar yang buruk) dan **SDG 4.a** (lingkungan belajar digital yang aman dan sehat bagi pelajar/mahasiswa) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menjawab masalah nyata jutaan anak usia sekolah dengan kelainan refraksi (estimasi 3,6 juta anak menurut rilis Kemenkes RI 2024/2026) dan tingginya kelelahan mata digital di era belajar/kerja berbasis layar tanpa menuduh layar sebagai musuh, melainkan merekayasa ergonomi sehat.
- **2. Inovasi & Kualitas Solusi (20%):** Menggantikan *break timer* pasif yang mudah diabaikan dengan detektor jarak relatif *on-device* berprivasi penuh (tanpa unggah video ke cloud) dan hemat baterai (1–2 FPS).
- **3. Rancangan Implementasi AI (20%):** *True on-device* `MediaPipe Face Landmarker` WASM yang langsung bekerja offline di aula ITB, jujur mengakui keterbatasan kalibrasi 2D dan iOS Safari, serta patuh Pasal 25 UU PDP.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Biaya AI hampir nol (`Rp 49/bulan`) dan margin operasional riil `53,6%–55,5%` melalui lisensi institusi pendidikan/*corporate wellness*. *Yang harus dibuktikan:* kesediaan kampus/sekolah mengadopsi paket kesejahteraan digital.
- **5. Potensi Dampak Transformasional (15%):** Melatih kebiasaan ergonomi layar berkelanjutan pada generasi muda Indonesia. *Yang harus dibuktikan:* uji akurasi jarak terhadap pita ukur pada 30 relawan dan uji ketahanan baterai.
- **6. Kualitas Penyampaian & UX (10%):** Demo langsung di laptop panggung tanpa internet dengan bukti *0 byte video keluar* sangat memikat bagi juri rekayasa sistem STEI ITB.

---

# HW-15 — BahuRawat AI

## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **BahuRawat AI**
- **Tagline:** *Pendamping Anti-Burnout Pengasuh Keluarga (Caregiver) & Koordinasi Shift Perawatan Lansia Demensia/Stroke Kronis di Rumah*
- **Ringkasan:** **BahuRawat AI** adalah pendamping ketahanan emosional-praktis dan manajemen rutinitas perawatan rumah bagi keluarga (*informal family caregiver*) yang merawat lansia dengan demensia/Alzheimer, gangguan kognitif, atau stroke kronis berketergantungan tinggi—berbeda dari `MedisAsih AI` (pengingat blister pil lansia mandiri) maupun `SobatTenang AI` (PFA remaja). Sistem ini menggabungkan **papan jadwal serah-terima shift keluarga (*handoff log*)** agar beban rawat tidak menumpuk pada satu anggota keluarga saja, **skrining beban kelelahan *caregiver* deterministik** untuk memicu peringatan jeda istirahat dan permintaan giliran jaga (*respite shift*) antar-saudara via WhatsApp, serta **asisten respons perilaku menantang demensia** (seperti gelisah sore/*sundowning*, lupa berulang, atau menolak mandi) menggunakan `gpt-4o-mini` berbasis *RAG tertutup* panduan geriatri/Alzheimer beserta **klip audio latihan napas 60 detik luring**. Ketika muncul tanda kegawatan medis pada lansia (jatuh terbentur kepala, penurunan kesadaran/delirium mendadak, demam tinggi) atau indikasi krisis kelelahan berat pada *caregiver*, sistem langsung menolak saran rutin dan merujuk ke IGD/119/Sejiwa 119 eks. 8/psikolog Puskesmas.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Berdasarkan data **Badan Pusat Statistik (BPS)**, Indonesia telah memasuki fase struktur penduduk tua (*ageing population*), dengan proporsi penduduk lanjut usia (60+ tahun) naik dari **11,75% (2023)** menjadi **12,00% (2024)** dan rasio ketergantungan lansia meningkat dari **17,08 (2023)** ke **17,76 (2024)** `[TERVERIFIKASI: BPS, 2023/2024]`.
  - Laporan dan skrining kesehatan lansia **Kementerian Kesehatan RI** menunjukkan sekitar **30% lansia yang diskrining terindikasi mengalami gangguan kognitif** (termasuk demensia dan Alzheimer), dengan kesenjangan ~11 tahun antara angka harapan hidup (~73 tahun) dan umur harapan hidup sehat (*HALE*, ~61,5 tahun) `[TERVERIFIKASI: Kemenkes RI, 2023/2024]`.
  - Di Indonesia, sebagian besar lansia demensia atau stroke kronis dirawat di rumah oleh pasangan lansia atau satu anak perempuan/menantu sebagai *primary caregiver* tanpa pelatihan keperawatan geriatri dan tanpa pembagian giliran istirahat keluarga `[HIPOTESIS LAPANGAN]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa banyak pengasuh keluarga lansia demensia/stroke kronis mengalami *burnout* berat hingga berujung konflik keluarga atau kelalaian tidak sengaja terhadap lansia? -> Karena satu orang menanggung tugas fisik dan emosional hampir 24 jam sehari tanpa jadwal jeda (*respite*) yang jelas.
  2. *Why 2:* Mengapa saudara kandung/keluarga lain jarang bergantian menjaga secara efektif? -> Karena informasi rutinitas harian lansia (jam makan, perilaku gelisah kemarin, stok popok, kebiasaan tidur) hanya berada di kepala pengasuh utama dan sulit diserahterimakan cepat (`[HIPOTESIS]`).
  3. *Why 3:* Mengapa pengasuh sering terpancing emosi atau kelelahan mental menghadapi perilaku lansia demensia (misal bertanya berulang kali atau menuduh barang hilang)? -> Karena pengasuh tidak terlatih teknik komunikasi validasi dan mencoba berdebat secara logis dengan lansia demensia, yang justru memperparah agitasi sore (*sundowning*) (`[ASUMSI KLINIS]`).
  4. *Why 4:* Mengapa pengasuh jarang mencari bantuan konseling psikologis atau klinik geriatri untuk dirinya sendiri? -> Karena waktu mereka habis terikat di rumah bersama lansia dan merasa bersalah jika mengaku kelelahan (`[HIPOTESIS]`).
  5. *Why 5 (Akar Sistemik):* Tidak ada alat pendamping khusus *caregiver* yang mengoordinasikan serah-terima shift keluarga secara praktis, memantau tanda awal *caregiver burnout* secara deterministik, dan menyediakan panduan respons komunikasi demensia terkurasi di momen krisis harian.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Indah (47 tahun) di Bekasi, merawat ibunya (76 tahun) dengan demensia vaskular pasca-stroke ringan sambil masih mengurus rumah tangga; kedua adiknya bekerja di luar kota/kecamatan dan bersedia bergantian jaga akhir pekan jika diberi panduan serah-terima yang jelas.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Mas Yoga (39 tahun), adik Bu Indah yang ingin membantu mengambil shift jaga Sabtu–Minggu atau menyumbang biaya *caregiver* profesional paruh waktu berdasarkan log transparan.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik BahuRawat AI |
|---|---|---|---|
| **Grup WhatsApp Keluarga Besar** | Gratis, semua saudara sudah tergabung | Pesan catatan makan/tidur/kebiasaan lansia tenggelam oleh obrolan umum; sering memicu salah paham antar-saudara dan tidak punya mekanisme deteksi *burnout* | Menyediakan papan *handoff shift* terstruktur + pengingat giliran jaga otomatis + ruang napas pribadi *caregiver* |
| **MedisAsih AI (`plans/` — Eksisting)** | Pengingat minum obat rutin polifarmasi & pindai blister untuk lansia | Fokus kepatuhan minum obat (blister scan), bukan manajemen perilaku demensia, *caregiver burnout*, maupun koordinasi shift rawat non-obat | Berfokus pada ketahanan pengasuh (*caregiver burnout*), komunikasi demensia (*sundowning*), & *handoff shift* keluarga |
| **SobatTenang AI (`plans/` — Eksisting)** | Pertolongan pertama psikososial (PFA) & krisis bunuh diri remaja | Dirancang untuk dinamika stres akademik/sosial remaja, tidak paham situasi kelelahan merawat lansia demensia maupun logistik rumah tangga | Spesifik pada beban pengasuh dewasa/sandwich, komunikasi geriatri, dan pembagian tugas keluarga |
| **Menyewa Perawat *Homecare* Penuh Waktu** | Beban fisik keluarga jauh berkurang | Biaya jutaan rupiah per bulan, tidak terjangkau mayoritas keluarga kelas menengah-bawah di Indonesia | Membantu keluarga mengoptimalkan pembagian shift internal dengan biaya bulanan terjangkau sambil memberi panduan aman |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Papan Jadwal & Serah-Terima Shift Keluarga (*Handoff Log*):** Pengasuh utama dan anggota keluarga mencatat rutinitas non-obat (jadwal hidrasi, waktu makan, buang air, keamanan kunci pintu/kompor malam, serta suasana hati lansia) secara ringkas. Saat akhir shift, sistem membuat **kartu serah-terima 30 detik** untuk anggota keluarga berikutnya.
  2. **Check-in Beban Caregiver & Pemicu *Respite Shift* Deterministik:** Seminggu dua kali, pengasuh mengisi 5 pertanyaan tertutup singkat adaptasi skrining beban pengasuh (jam tidur terputus, rasa kewalahan, nyeri fisik punggung/bahu, dan kehilangan waktu istirahat). Jika skor melewati ambang lelah berat, sistem memutar **klip audio penenang napas 60 detik luring** dan membantu mengirim permintaan giliran jaga terstruktur ke anggota keluarga cadangan via WhatsApp.
  3. **Kartu Respons Cepat Perilaku Demensia (*RAG Tertutup*):** Ketika lansia mengalami agitasi sore (*sundowning*), terus mengulang pertanyaan, atau menolak mandi, pengasuh mengetik atau merekam suara singkat (`gpt-4o-mini-transcribe`) untuk memperoleh **3 langkah komunikasi validasi yang tenang** (alih-alih berdebat) dari korpus panduan geriatri/Alzheimer terkurasi oleh `gpt-4o-mini`.
  4. **Pemutus Darurat Medis & Krisis Pengasuh (*Reject-by-Default*):** Jika ditemukan *red flag* pada lansia (jatuh terbentur kepala, tiba-tiba sangat bingung berbeda dari kebiasaan/delirium, sesak napas, demam tinggi, atau lumpuh mendadak baru) atau *red flag* krisis pada pengasuh (pikiran menyakiti diri sendiri atau tidak sanggup menahan amarah terhadap lansia), sistem langsung menghentikan panduan rutin dan menampilkan jalur rujukan darurat (**IGD RS / 119 / Layanan Sejiwa 119 eks. 8 / Psikolog Puskesmas**).
- **Prinsip HCAI & Keselamatan Klinis:**
  - **Non-Diagnosis & Pemisahan Tugas Medis:** Sistem secara tegas menyatakan **bukan alat diagnosis demensia, stroke, atau depresi klinis, tidak mengubah resep obat penenang/saraf, dan bukan pengganti dokter spesialis saraf (Sp.N), geriatri (Sp.PD-KGer), maupun psikolog klinis**.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* (a) **`gpt-4o-mini-transcribe`** (opsional) untuk menyalin catatan suara *handoff* atau keluhan situasi *caregiver* (maks 20 detik); (b) **`gpt-4o-mini`** (RAG tertutup + Structured Output) untuk mencocokkan situasi perilaku lansia dengan panduan komunikasi geriatri terkurasi dan merangkum catatan *handoff shift* keluarga. **Tanpa VLM kamera** (tidak merekam video/foto lansia demi martabat lansia).
  - *Deterministik:* (a) Mesin skor beban *caregiver* & pemicu permintaan *respite shift*; (b) Filter *red flag* medis lansia & krisis keselamatan jiwa pengasuh (kuesioner tertutup + kamus kata kunci krisis 0 ms); (c) Penjadwal rutinitas harian & kunci keamanan rumah; (d) **Klip audio lokal statis pre-recorded** (`.mp3`/`.ogg` di cache PWA untuk latihan napas 60 detik & pengingat jeda, `Rp 0`, luring).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022 (Pasal 56 & Consent Dua Pihak):**
  1. *Consent Dua Pihak (Data Kesehatan Spesifik):* Kondisi kognitif lansia dan tingkat stres pengasuh termasuk data kesehatan spesifik. *Consent* diperoleh dari **pengasuh sebagai pengguna** serta **lansia (bila cakap hukum) atau wali/keluarga pengampu yang sah** bila lansia mengalami gangguan kognitif berat.
  2. *Input & Redaksi:* Papan jadwal dan log serah-terima dienkripsi di server Indonesia. Saat *caregiver* mengirim teks atau suara situasi ke `gpt-4o-mini-transcribe` / `gpt-4o-mini` (transfer lintas negara Pasal 56 UU PDP), *pre-filter* teks menyamarkan nama asli/alamat, namun pengguna tetap diingatkan di muka tidak menyebut nama lengkap/alamat dalam rekaman suara karena audio mentah keluar ke endpoint STT sebelum ditranskrip.
  3. *Retensi:* Log *handoff* dan catatan stres disimpan maksimal 90 hari atau dapat diekspor/dihapus permanen oleh keluarga pengelola (bukan *"zero retention"*).
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Delirium Akut Disangka Perilaku Demensia Biasa:* Infeksi saluran kemih, dehidrasi, efek samping obat, atau stroke baru pada lansia dapat memicu kebingungan mendadak yang mirip agitasi demensia. **Pencegahan:** Sebelum menampilkan tips komunikasi demensia, sistem wajib menanyakan *"Apakah kebingungan/gelisah ini muncul mendadak hari ini disertai demam, jatuh, atau perubahan bicara/gerak?"*—bila Ya -> *Reject-by-Default* dan rujuk segera ke IGD/dokter.
  - *Krisis Kelelahan Berat / Risiko Kekerasan pada Lansia (*Elder Mistreatment*):* **Pencegahan:** Kata kunci atau tombol *"Saya merasa tidak kuat lagi / takut melukai diri atau orang tua"* langsung memutus alur logistik, memutar audio penenang, memanggil kontak keluarga cadangan yang terdaftar, dan menampilkan nomor krisis darurat **119 / Sejiwa 119 eks. 8**.
  - *Rencana Evaluasi Keselamatan (2 Tahap):* (a) **Tahap Teknis:** Uji pada minimal 100 skenario situasi pengasuhan sintetis (termasuk 30 kasus delirium akut/jatuh, 20 kasus krisis emosi *caregiver*, dan 50 kasus perilaku *sundowning*/penolakan mandi) untuk mengukur *precision/recall* filter penolakan dan *confusion matrix* `[TARGET, BELUM DIUJI]`; (b) **Tahap Klinis:** Audit panduan komunikasi, skrining beban pengasuh, dan protokol eskalasi bersama **minimal 1 dokter spesialis saraf/geriatri (Sp.N/Sp.PD-KGer), 1 psikolog klinis, dan relawan komunitas demensia (misal ALZI)** `[TARGET, BELUM DIUJI SECARA KLINIS]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Check-in Beban Caregiver & Triase Krisis (lokal PWA):* Kuesioner tertutup + aturan deterministik (5 ms p50 / 15 ms p95) + klip audio napas 60 detik lokal statis (<15 ms p50 / 30 ms p95) = **Total ~20 ms p50 / ~45 ms p95 (sepenuhnya luring)**.
  - *Jalur Panduan Respons Perilaku Demensia & Serah-Terima Shift via Suara (20 dtk):* Unggah audio & jaringan (400 ms p50 / 1.100 ms p95) + STT `gpt-4o-mini-transcribe` (600 ms p50 / 1.400 ms p95) + filter krisis deterministik (5 ms p50 / 15 ms p95) + RAG tertutup `gpt-4o-mini` (650 ms p50 / 1.450 ms p95) + render 3 kartu langkah & log shift (30 ms p50 / 70 ms p95) = **Total ~1.685 ms p50 / ~4.035 ms p95** (fallback input tombol situasi lokal = 20 ms).
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - `gpt-4o-mini`: `$0,15 / $0,60` per 1M token; `gpt-4o-mini-transcribe`: `$0,003 / menit` `[TERVERIFIKASI per 2026-12-01]`.
  - Audio keluaran: Klip audio lokal statis pre-recorded (`Rp 0`, luring). Kurs tengah BI: **`Rp 18.392 / USD`**.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Papan serah-terima shift keluarga + cek *burnout* deterministik + klip audio napas 60 dtk | **LIVE** | Berjalan lokal di PWA & database lokal termasuk saat offline |
| Gerbang *red flag* delirium akut/jatuh/krisis *caregiver* + rujukan IGD/119/Sejiwa | **LIVE** | Filter deterministik 0 ms yang mendahului panggilan LLM |
| Asisten komunikasi demensia RAG tertutup (`gpt-4o-mini`) + transkripsi catatan shift (`gpt-4o-mini-transcribe`) | **LIVE (dengan Fallback)** | Memakai API live; fallback ke kartu situasi statis terkurasi bila Wi-Fi aula putus |
| Pengiriman notifikasi *respite shift* ke grup/saudara via WhatsApp | **SIMULASI** | Ditampilkan via panel pratinjau pesan WhatsApp ke kontak saudara |
| Validasi klinis Sp.N/Sp.PD-KGer, psikolog klinis & komunitas ALZI | **ROADMAP** | Wajib sebelum uji coba lapangan ke keluarga penyintas |

- **Daya Pikat Demo Panggung:** Demo menyentuh sisi kemanusiaan *sandwich generation*: presenter memperagakan pengasuh yang kelelahan pukul 17.30 WIB saat lansia gelisah menolak mandi (*sundowning*). Sistem langsung memutar audio napas 60 detik luring, menyusun 3 langkah komunikasi validasi yang tenang, namun ketika disimulasikan gejala tambahan *"tiba-tiba demam dan bingung berat sejak siang tadi"*, sistem langsung memblokir tips komunikasi dan memerintahkan rujukan segera ke IGD karena kemungkinan delirium akut, sekaligus mengirim ringkasan shift ke saudara cadangan.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Model **B2C Patungan Keluarga** (paket 1 keluarga besar hingga 5 anggota mengakses log bersama: **`Rp 29.000 / keluarga aktif / bulan`** `[ASUMSI]`) serta **B2B2C Klinik Geriatri, Layanan *Homecare*, dan Program *Eldercare Benefit* Perusahaan**.
- **Unit Economics Jujur (per 1 Keluarga Aktif / Bulan, Kurs BI `Rp 18.392/USD` per `2026-12-01`):**
  - *Biaya Inferensi AI:* 20 menit transkripsi catatan suara serah-terima/keluhan (`gpt-4o-mini-transcribe` = `$0,0600`) + 30 respons panduan komunikasi & ringkasan shift harian (`gpt-4o-mini`: `40.000 in, 12.000 out` = `$0,0132`) = **`$0,0732 × Rp 18.392 ≈ Rp 1.346 / bulan`** `[ASUMSI]`.
  - *Biaya Audio Keluaran:* **Rp 0** (klip audio lokal statis).
  - *Biaya Kanal Pesan (12 pesan WA Utility: pengingat handoff shift antar-saudara & peringatan *respite* kritis):*
    - *Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`):* `12 × Rp 395,88` = **`Rp 4.751 / bulan`**.
    - *Skenario B (Penagihan USD BSP `Rp 510,38/pesan`):* `12 × Rp 510,38` = **`Rp 6.125 / bulan`**.
  - *Biaya Hosting & Sinkronisasi Keluarga:* **`Rp 1.500 / bulan`** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan:* **`Rp 2.500 / bulan`** `[ASUMSI]`.
  - *Amortisasi Validator Klinis (Sp.N/Sp.PD-KGer/Psikolog Klinis) & Audit UU PDP:* **`Rp 3.000 / bulan`** `[ASUMSI]`.
  - **Total COGS Lengkap:**
    - Skenario A (WA IDR): `Rp 1.346 + Rp 4.751 + Rp 1.500 + Rp 2.500 + Rp 3.000` = **`Rp 13.097 / keluarga / bulan`**.
    - Skenario B (WA USD): `Rp 1.346 + Rp 6.125 + Rp 1.500 + Rp 2.500 + Rp 3.000` = **`Rp 14.471 / keluarga / bulan`**.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI Saja:* `(29.000 − 1.346) / 29.000` = **`95,4%`**.
    - *Margin Kotor Operasional Riil (Sebelum CAC):* **`54,8%`** (Skenario A WA IDR) atau **`50,1%`** (Skenario B WA USD).
  - *Catatan CAC & Churn:* Kesediaan bayar patungan anak-anak dewasa pekerja untuk menjaga orang tua lansia tergolong kuat secara emosional dan berkelanjutan (masa pakai panjang 12–36 bulan), tetapi tetap membutuhkan pembuktian wawancara nyata dan penghematan pesan WA agar tidak tergerus tarif USD BSP.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.4** (kesehatan mental pengasuh & kualitas hidup lansia penyakit kronis) dan **SDG 8.5 / 5.4** (pengakuan serta pengurangan beban perawatan tidak berbayar yang dominan ditanggung perempuan di rumah tangga) `[TARGET DAMPAK]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat realitas demografis Indonesia yang memasuki *ageing population* (12,00% lansia pada 2024 menurut BPS; ~30% lansia terindikasi gangguan kognitif dalam skrining Kemenkes) dengan fokus empati pada pengasuh keluarga yang selama ini tak terlihat.
- **2. Inovasi & Kualitas Solusi (20%):** Memadukan koordinasi shift keluarga (*handoff log*), pemicu *respite* deterministik, serta komunikasi validasi demensia tanpa menginvasi privasi visual lansia.
- **3. Rancangan Implementasi AI (20%):** RAG tertutup `gpt-4o-mini` + `gpt-4o-mini-transcribe` yang dipagari filter delirium akut & krisis 0 ms sebelum pemanggilan LLM, serta klip audio napas luring.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Model patungan keluarga (`Rp 29.000/bulan`) dengan margin riil `50,1%–54,8%` dan kesadaran penuh atas sensitivitas biaya 12 pesan WA bulanan. *Yang harus dibuktikan:* kesediaan bayar 5–10 keluarga *caregiver* nyata melalui wawancara.
- **5. Potensi Dampak Transformasional (15%):** Mencegah *burnout* pengasuh utama, mengurangi konflik saudara, dan mempercepat deteksi delirium akut lansia. *Yang harus dibuktikan:* tinjauan panduan komunikasi oleh dokter geriatri/saraf dan psikolog klinis.
- **6. Kualitas Penyampaian & UX (10%):** Narasi emosional yang membumi tentang *sandwich generation* Indonesia, disertai demo alur *Reject-by-Default* delirium akut yang tajam.

---

## BAGIAN C: MATRIKS RINGKASAN AUDIT ANTI-DUPLIKASI & UNIT ECONOMICS (`HW-11` s.d. `HW-15`)

| Kode & Nama | Fokus Unik | Pembeda dari Eksisting | Pagar HCAI & Pasal 25 UU PDP | Harga (`[ASUMSI]`) | COGS WA IDR / WA USD | Margin AI vs Margin Riil |
|---|---|---|---|---|---|---|
| **HW-11 — JejakTumbuh AI** | Imunisasi dasar/kejar & pra-skrining KPSP SDIDTK balita (0–72 bln) | Beda dari *KaderAsih* (ArUco stunting) & *BundaJaga* (ibu hamil) | Consent orang tua Pasal 25, tanpa video anak ke cloud, non-diagnosis autisme | `Rp 15.000/bln` | `Rp 7.073` / `Rp 7.531` | `98,1%` vs `49,8%–52,8%` |
| **HW-12 — SiklusAman AI** | Literasi menstruasi, anemia & TTD remaja putri privat | Beda dari *SobatTenang* (PFA) & *BundaJaga* (ibu hamil) | *Local-first vault* PIN + *quick-hide*, bebas WA, *privacy-preserving consent* Pasal 25 | `Rp 10.000/bln` | `Rp 4.591` *(WA Rp 0)* | `99,1%` vs `54,1%` |
| **HW-13 — GigiCeria AI** | Kebiasaan sikat gigi 2 menit luring & edukasi plak anak | Belum ada ide kesehatan gigi di `plans/`/`plan2/`/`HW-01`–`HW-10` | Consent orang tua Pasal 25, *mouth-only crop*, larangan klaim diagnosis lubang gigi | `Rp 15.000/bln` | `Rp 6.852` / `Rp 7.310` | `99,5%` vs `51,3%–54,3%` |
| **HW-14 — TeduhMata AI** | Pencegahan *digital eye strain* & ergonomi baca/gawai pelajar-mahasiswa | Beda dari *NetraFin* (tunanetra) & *RagaKerja* (K3 pekerja) | sepenuhnya *on-device* IPD MediaPipe (nol video keluar), consent orang tua Pasal 25, fallback non-kamera | `Rp 12.000/bln` | `Rp 5.341` / `Rp 5.570` | `99,6%` vs `53,6%–55,5%` |
| **HW-15 — BahuRawat AI** | *Caregiver burnout* & koordinasi shift perawat lansia demensia/stroke kronis | Beda dari *MedisAsih* (pil lansia) & *SobatTenang* (mental remaja) | Consent 2 pihak (lansia/wali & caregiver), filter delirium akut & krisis Sejiwa 119 | `Rp 29.000/bln` | `Rp 13.097` / `Rp 14.471` | `95,4%` vs `50,1%–54,8%` |
