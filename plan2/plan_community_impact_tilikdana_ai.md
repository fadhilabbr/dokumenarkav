# CI-02 — TilikDana AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Community Impact

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Community Impact  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Community Impact](file:///d:/projects_vsssl/ARKAVIDIA/plan2/06_ide_community_impact.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TilikDana AI**
- **Tagline:** *Kopilot Audit Partisipatif Nota Belanja & Kesesuaian RAB untuk Badan Permusyawaratan Desa (BPD), BUMDes, dan Koperasi Non-Teknis*
- **Ringkasan:** **TilikDana AI** adalah asisten verifikasi administrasi keuangan kolektif yang membantu pengurus desa non-akuntansi, anggota Badan Permusyawaratan Desa (BPD), serta pengawas koperasi/BUMDes memeriksa kesesuaian tumpukan nota belanja tulisan tangan, foto bukti fisik pekerjaan, dan tabel Rencana Anggaran Biaya (RAB)/APBDes. Pengguna memotret nota belanja proyek atau kuitansi operasional lalu mengunggah file RAB; VLM mengekstrak pos item, kuantitas, harga satuan, tanggal, dan nomor nota ke format terstruktur, lalu mesin aturan deterministik memeriksa anomali aritmetika, duplikasi nomor/foto nota, serta deviasi harga satuan terhadap standar harga lokal yang diinput pengurus. Berpegang pada prinsip *Human-in-the-Loop* dan asas praduga tak bersalah (*presumption of good faith*), AI **tidak pernah menuduh korupsi atau menjatuhkan vonis**: sistem hanya menandai item *"Perlu Klarifikasi Fisik Pengawas"* yang wajib ditindaklanjuti dan dikonfirmasi dua perwakilan pengawas sebelum diterbitkan menjadi ringkasan infografis papan transparansi warga yang telah disanitasi datanya.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Pengelolaan keuangan di puluhan ribu pemerintahan desa, BUMDes, dan koperasi desa di Indonesia melibatkan perputaran dana publik dan dana anggota yang besar, sementara banyak anggota BPD (lembaga pengawas resmi tingkat desa) serta pengawas koperasi berasal dari tokoh masyarakat, petani, atau guru dengan latar belakang non-akuntansi `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa laporan pertanggungjawaban (LPJ) keuangan desa atau BUMDes sering terlambat diperiksa atau baru ketahuan bermasalah setelah bermasalah hukum?* Karena fungsi pengawasan internal oleh BPD/pengawas koperasi tidak berjalan secara rutin di tingkat transaksi bulanan.
  2. *Mengapa pengawas desa/koperasi jarang melakukan pemeriksaan detail tiap bulan?* Karena mereka kewalahan menghadapi ratusan lembar nota tulis tangan toko bangunan, bon BBM, serta lampiran tabel RAB PDF yang rumit dan berlembar-lembar.
  3. *Mengapa pencocokan nota dengan RAB begitu berat dilakukan secara manual?* Karena tidak ada pemetaan cepat antara nama barang informal di nota toko (misal *"semen 50 zak @65rb"*) dengan kode akun RAB formal (*"Belanja Bahan Material Perkerasan Jalan Gang"*), serta sulit mendeteksi apakah satu nota difotokopi dan diklaim ulang di dua kegiatan berbeda.
  4. *Mengapa perangkat lunak akuntansi korporat atau aplikasi resmi pemerintah (seperti Siskeudes) belum menyelesaikan pengawasan partisipatif?* Karena sistem tersebut dioperasikan oleh operator teknis/sekretaris desa untuk pelaporan ke atas (pemda/kemenkeu), bukan dirancang sebagai alat baca-periksa cepat bagi pengawas non-teknis maupun warga desa.
  5. *Akar Masalah Sistemik:* Asimetri literasi akuntansi antara pelaksana anggaran dan pengawas komunitas lokal, ditambah ketiadaan alat bantu verifikasi pra-audit berbiaya rendah yang menjaga etika musyawarah desa `[HIPOTESIS]`.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Pengawas Komunitas):** *Bapak Darmawan (52 tahun, Ketua BPD sekaligus mantan penyuluh lapangan — Persona Hipotesis)*, bertanggung jawab mengawasi proyek pembangunan jalan rabat beton dan kas BUMDes, tidak mahir Excel kompleks, dan hanya punya waktu malam hari untuk memeriksa tumpukan map bon belanja.
- **Persona Hipotesis 2 (Bendahara Koperasi/BUMDes):** *Siti Aminah (31 tahun, Bendahara BUMDes/Koperasi Desa — Persona Hipotesis)*, sering direpotkan kesalahan hitung manual di kuitansi warung/toko material dan ingin laporan keuangan siap tampil rapi di papan informasi balai desa.

| Dimensi Evaluasi | Pemeriksaan Map Kertas & Kalkulator (*Status Quo* Non-AI) | Spreadsheet Excel / Google Sheets Manual | Software Akuntansi UKM Komersial | **TilikDana AI** (Kopilot Pengawasan Komunitas) |
|---|---|---|---|---|
| **Pembacaan Nota Tulisan Tangan** | Baca mata satu per satu; sangat lambat dan rentan terlewat `[HIPOTESIS]`. | Harus diketik ulang manual baris demi baris. | Umumnya menuntut input manual atau OCR struk ritel modern (gagal di bon tulis tangan toko bangunan). | VLM mengekstrak bon tulis tangan toko lokal ke tabel terstruktur untuk dicek ulang pengguna `[TARGET]`. |
| **Deteksi Selisih Hitung & Duplikasi** | Hanya ketahuan jika dicek ulang manual satu-satu. | Bergantung rumus buatan pengguna (rawan salah ketik rumus). | Mendeteksi duplikasi nomor faktur internal jika sudah diinput rapi. | Pemeriksaan aritmetika (`qty × harga = total`) & hash/kemiripan nota secara deterministik otomatis `[TARGET]`. |
| **Kesesuaian untuk Pengawas Non-Teknis** | Tinggi secara sosial, tetapi melelahkan secara kognitif. | Rendah; menu dan istilah akuntansi membingungkan. | Rendah; memakai jargon debit/kredit PSAK. | Antarmuka tanya-jawab bahasa awam ("Apakah harga semen Rp 85.000/sak wajar dibanding patokan Rp 65.000?") `[TARGET]`. |
| **Etika Sosial Desa** | Mengandalkan rapat klarifikasi tatap muka. | Hanya berupa file angka kaku. | Tidak memiliki alur persetujuan kolektif BPD/pengawas. | Wajib konfirmasi 2 pengawas + kolom klarifikasi sebelum rilis ringkasan papan transparansi `[TARGET]`. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi pembacaan nota fisik, perhitungan ulang angka di nota, dan pemetaan awal ke baris RAB, sedangkan **pengawas komunitas tetap memegang kendali interpretasi, klarifikasi lapangan, dan penerbitan ringkasan publik**.
- **Human-in-the-Loop & Presumption of Good Faith (Anti-Vonis):**
  - Jika ditemukan perbedaan harga atau foto buram, sistem **tidak melabeli "Korupsi/Mark-up"**, melainkan menampilkan status netral: *"Deviasi Harga (+23% dari patokan kecamatan) — Butuh Klarifikasi: apakah sudah termasuk ongkos kirim ke dusun terpencil atau salah baca angka?"*.
  - Setiap temuan baru sah masuk ke laporan evaluasi internal setelah **dua pengawas berbeda (misal Ketua + Anggota BPD)** meninjau citra asli nota berdampingan dengan hasil ekstraksi dan menekan konfirmasi verifikasi.
- **Reject-by-Default pada Nota Tidak Terbaca:** Jika tulisan tangan di nota pudar, terpotong, atau tidak mencantumkan tanggal/nama toko, sistem menolak memasukkan angka ke rekap otomatis dan menandai **"Wajib Verifikasi Fisik / Foto Ulang"**.
- **Bukan Pengganti Inspektorat atau Auditor Resmi:** Sistem secara eksplisit menyatakan bukan alat audit forensik hukum maupun pengganti Siskeudes/BPK/Inspektorat daerah, melainkan alat bantu tata kelola internal dan transparansi komunitas.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat:** Pengawas/bendahara memotret nota fisik & mengunggah tabel RAB (PDF/CSV).
  2. **Titik Pemrosesan Pertama:** Gambar dikompresi di klien lalu dikirim via TLS ke **backend server sendiri**. Di klien tidak dilakukan OCR lokal karena tulisan tangan nota tradisional sangat beragam.
  3. **Penyaringan PII Sebelum API Eksternal:** Sebelum gambar atau teks diteruskan ke API VLM/LLM pihak ketiga, backend menyediakan **alat masking kotak manual cepat** di layar unggah (pengawas diminta menutup bagian tanda tangan/NIK pekerja bila tertera pada daftar upah) dan pada data teks RAB/CSV dilakukan sanitasi regex (menghapus pola NIK 16 digit / nomor rekening pribadi). **Kejujuran Teknis:** Untuk gambar nota mentah tanpa masking manual dari pengguna, teks tulisan tangan seperti nama pemilik toko atau nomor HP pada kop nota **tetap keluar dari perangkat/server menuju API VLM cloud pihak ketiga**; regex teks tidak dapat menyaring tulisan di dalam piksel gambar mentah sebelum VLM membacanya.
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (VLM + LLM):* Mengekstrak teks nota tulis tangan menjadi skema JSON ketat (Pydantic/Zod) dan menyarankan pemetaan kategori ke pos RAB serta menyusun ringkasan bahasa populer untuk warga.
  - *Deterministik (Python/SQL Engine):* Menghitung ulang `qty × harga_satuan` vs `subtotal_tertera`, memeriksa selisih total RAB vs realisasi, mendeteksi nomor nota/hash citra identik, dan membandingkan harga satuan terhadap tabel Referensi Harga Setempat (SHS/HPS daerah) yang disimpan lokal.
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: data identitas pribadi penerima upah harian/warga (NIK, alamat lengkap, nomor rekening) **tidak perlu** dipublikasikan pada papan transparansi warga (cukup agregat *"Upah 10 Hari Orang Kerja — Proyek Drainase Dusun II"*). Diperlukan persetujuan pemrosesan dari lembaga pengelola (BPD/pengurus koperasi) dan pemberitahuan kepada pihak yang tercantum dalam dokumen transaksi, serta penanganan perjanjian transfer data lintas negara Pasal 56 UU PDP bila API LLM berlokasi di luar negeri. Retensi dokumen audit mengikuti kebutuhan siklus tahun anggaran dengan penyimpanan terenkripsi (bukan *zero retention*).
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Baca Angka Tulisan Tangan (misal "3" terbaca "8"):* Bisa memicu tuduhan selisih palsu -> Mitigasi: Tampilan *side-by-side* wajib (citra asli di kiri, angka ekstrak di kanan) dengan sorotan kuning pada angka yang diperiksa sehingga manusia langsung mengoreksi sebelum disimpan.
  - *Mode Kegagalan 2 — Referensi Harga Lokal Usang/Tidak Kontekstual:* Harga semen di pegunungan Papua atau pulau terluar berbeda jauh dari kota kabupaten -> Mitigasi: Referensi harga diisi/dikalibrasi sendiri oleh musyawarah desa (per kecamatan), bukan daftar harga tunggal nasional yang kaku.
  - *Rencana Evaluasi:* Uji akurasi *Character/Field Error Rate* ekstraksi pada minimal 150 foto nota toko bangunan/warung tulisan tangan asli di Indonesia (dengan kondisi kertas lecek/karbon) sebelum uji lapangan terbatas.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark memakai VLM kelas ringan untuk ekstraksi nota + LLM teks terstruktur untuk pencocokan pos RAB (**nama model spesifik dan tarif resmi API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**).

## 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Ekstraksi Nota Tulisan Tangan & Cek Aritmetika Deterministik** | **LIVE** | Unggah foto nota fisik nyata (disiapkan 3–4 nota toko material tulisan tangan + 1 nota dengan kesalahan hitung disengaja & 1 nota duplikat); VLM mengekstrak JSON lalu mesin Python memverifikasi perkalian, duplikasi, dan selisih harga terhadap tabel RAB. |
| **Tampilan Verifikasi Side-by-Side (HITL) & Generator Papan Transparansi** | **LIVE** | Antarmuka web responsif menampilkan foto asli di kiri, hasil ekstrak + bendera "Perlu Klarifikasi" di kanan, tombol verifikasi 2 pengawas, lalu menghasilkan poster/infografis ringkasan APBDes yang aman PII. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Paket dataset lokal 5 skenario nota (termasuk kasus salah jumlah, duplikat, dan harga melonjak) dengan respons VLM ter-cache agar verifikasi deterministik dan alur HITL tetap berjalan secara lokal di server laptop demo saat Wi-Fi aula bermasalah. |
| **Sinkronisasi Langsung ke Database Siskeudes Pemerintah** | **SIMULASI (Ekspor CSV/PDF Standar)** | Tidak mengakses API internal Kemendagri/Siskeudes yang tertutup; pembuktian difokuskan pada ekspor format tabel standar yang mudah ditempel ke pelaporan desa. |
| **Daya Pikat Demo Panggung** | Sangat Konkret | Juri melihat secara langsung bagaimana nota tulisan tangan "acak-acakan" dibaca, kesalahan hitung Rp 150.000 terdeteksi instan oleh mesin deterministik, lalu pengawas mengetuk klarifikasi (bukan vonis) dan papan transparansi warga langsung terbentuk. |

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2G / B2B Kelembagaan** melalui alokasi anggaran pembinaan/tata kelola BPD pada APBDes, biaya administrasi BUMDes/Koperasi, atau kemitraan program pendampingan desa dari pemerintah daerah/kementerian terkait. Harga berlangganan per entitas desa/koperasi: **`Rp 150.000 / entitas / bulan`** (`Rp 1.800.000 / tahun`) `[HIPOTESIS]`.
- **Unit Economics Jujur (Skala 1 Entitas Desa/BUMDes = 120 foto nota/dokumen per bulan + 20 analisis agregat RAB/bulan `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* Ekstraksi nota VLM `Rp 3,52 / foto`; penalaran agregat RAB (4.000 input token @ `$0,10/1M` = `$0,00040`, 800 output token @ `$0,40/1M` = `$0,00032` -> `$0,00072 × Rp 16.000 = Rp 11,52 / analisis`); WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI:** `(120 × Rp 3,52) + (20 × Rp 11,52)` = `Rp 422,40 + Rp 230,40` = **`Rp 653 / entitas / bulan`** `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (Notifikasi Mingguan ke 10 Pengawas/BPD):** `10 orang × 4 minggu = 40 pesan Utility × Rp 320` = **`Rp 12.800 / entitas / bulan`** `[ASUMSI]`.
  - **3. Biaya Hosting, Penyimpanan Terenkripsi & Log Audit:** **`Rp 25.000 / entitas / bulan`** `[ASUMSI]`.
  - **4. Biaya Operasional, Dukungan & Pembaruan Tabel Harga Referensi:** **`Rp 50.000 / entitas / bulan`** `[ASUMSI]`.
  - **Total COGS Operasional:** `Rp 653 + Rp 12.800 + Rp 25.000 + Rp 50.000` = **`Rp 88.453 / entitas / bulan`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(150.000 - 653) / 150.000` = **`99,56%`** *(hanya biaya token, mengabaikan infra audit & support)*.
    - *Margin Kotor Operasional Sebenarnya:* `(150.000 - 88.453) / 150.000` = `61.547 / 150.000` = **`41,03%`** `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 16 (Perdamaian, Keadilan & Kelembagaan yang Tangguh):** Mendorong tata kelola dana publik dan koperasi tingkat akar rumput yang transparan dan partisipatif melalui penguatan kapasitas pengawas lokal `[TARGET]`.
  - **SDG 8 (Pekerjaan Layak & Pertumbuhan Ekonomi):** Mengurangi kebocoran administrasi dan salah catat di BUMDes/koperasi desa sehingga modal usaha lokal tetap sehat (target uji coba awal pada 5–10 desa/koperasi mitra di tahun pertama) `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menyentuh titik sakit spesifik pengawas non-teknis (BPD/pengawas koperasi) menghadapi nota fisik toko tradisional dan RAB tebal, berbeda dari aplikasi akuntansi ritel atau pelaporan satu arah Siskeudes. *Yang harus dibuktikan ke juri:* Bukti pola nota riil desa/koperasi dan kendala baca pengawas non-akuntansi.
- **Inovasi & Kualitas Solusi (20%):** Mengubah paradigma AI dari "hakim pendeteksi fraud" yang merusak harmoni sosial menjadi "asisten persiapan klarifikasi dua-pihak" (*anti-black-box*). *Yang harus dibuktikan ke juri:* Mekanisme verifikasi ganda berjalan mulus tanpa terasa birokratis.
- **Rancangan Implementasi AI (20%):** Kombinasi terstruktur VLM ekstraksi ke Pydantic + perhitungan aritmetika, deteksi duplikasi hash, dan cek harga lokal secara murni deterministik. *Yang harus dibuktikan ke juri:* Tingkat kesalahan pembacaan angka pada tulisan tangan asli serta mekanisme koreksi cepat.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Skema pembiayaan realistis melalui tata kelola kelembagaan desa/BUMDes dengan memperhitungkan biaya penyimpanan audit terenkripsi dan pendampingan. *Yang harus dibuktikan ke juri:* Kesiapan regulasi/prosedur pengadaan jasa digital skala desa (APBDes/kas BUMDes).
- **Potensi Dampak Transformasional (15%):** Berdampak langsung pada akuntabilitas dana kolektif warga dan pencegahan salah catat sebelum membesar menjadi sengketa hukum. *Yang harus dibuktikan ke juri:* Rencana indikator pilot (misal persentase penurunan waktu rekap pemeriksaan LPJ bulanan oleh BPD).
- **Kualitas Penyampaian & UX (10%):** Tampilan *side-by-side* foto nota vs tabel ekstrak sangat jelas dibaca juri, ditutup dengan output poster transparansi warga yang ramah baca. *Yang harus dibuktikan ke juri:* Aksesibilitas bahasa dan tampilan bagi pengguna berusia 45–60 tahun.
