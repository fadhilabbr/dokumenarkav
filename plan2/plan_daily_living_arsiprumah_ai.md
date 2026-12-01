# DL-05 — ArsipRumah AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Daily Living

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Daily Living  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Daily Living](file:///d:/projects_vsssl/ARKAVIDIA/plan2/02_ide_daily_living.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**ArsipRumah AI** — *"Brankas Cerdas Masa Berlaku STNK, Pajak Aset, Garansi Elektronik, dan Administrasi Keluarga Sebelum Denda atau Penghapusan Data."*

**Ringkasan:** ArsipRumah AI adalah pengelola dokumen penting, masa berlaku aset, dan kewajiban administrasi rutin rumah tangga lintas generasi berbasis PWA dengan penyamaran privasi di sisi perangkat bagi keluarga sibuk dan generasi sandwich di Indonesia. Berbeda dari pencatat pengeluaran harian maupun asisten kepatuhan obat atau penerjemah dialek loket birokrasi, ArsipRumah AI memindai foto surat aset keluarga (STNK, PBB, SIM, paspor, kartu BPJS keluarga, dan struk garansi peralatan rumah tangga) setelah pengguna menutup NIK/nomor rekening di kanvas lokal, mengekstrak tanggal jatuh tempo serta syarat berkas ke mesin pengingat kalender deterministik (H-30, H-7, H-1), dan menyusun *checklist* dokumen fisik sebelum anggota keluarga berangkat mengurus perpanjangan agar tidak terkena denda keterlambatan maupun sanksi penghapusan data kendaraan.

---

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Laporan Tim Pembina Samsat Nasional (Korlantas Polri, PT Jasa Raharja, dan Kemendagri) mencatat bahwa tingkat kepatuhan masyarakat Indonesia dalam melakukan registrasi ulang / pembayaran Pajak Kendaraan Bermotor (PKB) dan pengesahan STNK baru berada di kisaran **52% hingga 54%**—artinya sekitar **46% hingga 48% pemilik kendaraan tercatat menunggak atau belum daftar ulang**, dengan sisa potensi PKB yang tidak terbayar mencapai **Rp 54,92 triliun pada tahun 2024** (Rp 52,48 triliun pada 2023; Rp 36,14 triliun periode Januari–Agustus 2025) `[TERVERIFIKASI: Jasa Raharja / Tim Pembina Samsat Nasional, 2024–2025 via ddtc.co.id & kabarbisnis.com]`. Di sisi lain, **Pasal 74 UU No. 22 Tahun 2009 tentang Lalu Lintas dan Angkutan Jalan (LLAJ)** menetapkan bahwa data registrasi kendaraan yang tidak melakukan registrasi ulang sekurang-kurangnya 2 tahun setelah masa berlaku STNK 5 tahunan habis dapat **dihapus secara permanen** (tidak dapat diregistrasi kembali) `[TERVERIFIKASI: UU No. 22/2009 Pasal 74]`.
- **Friksi Harian Nyata:** Di dalam satu rumah tangga Indonesia (apalagi yang ikut mengurus aset orang tua lansia), dokumen penting tersebar di laci meja, map plastik, hingga tertimbun ratusan foto di grup WhatsApp keluarga: STNK motor ayah, jatuh tempo PBB rumah, masa berlaku SIM/paspor, iuran BPJS non-PBI anggota keluarga, serta struk garansi mesin cuci atau kulkas yang tinta termalnya cepat pudar. Akibatnya, keluarga baru sadar STNK mati saat terkena razia atau kena denda, lupa mengklaim garansi barang elektronik rusak padahal masih berlaku, dan harus bolak-balik ke Samsat atau kantor layanan karena kurang fotokopi KTP/BPKB asli.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa keluarga Indonesia sering terkena denda keterlambatan pajak aset, gagal klaim garansi, atau bolak-balik mengurus perpanjangan dokumen?* Karena tanggal jatuh tempo berbagai aset keluarga tidak terpantau terpadu dan syarat berkas baru dicari di hari-H.
  2. *Mengapa tanggal jatuh tempo dan foto dokumen di galeri/grup WhatsApp keluarga tidak membantu?* Karena foto menumpuk tanpa indeks tanggal kedaluwarsa, tanpa pengingat mundur, dan tinta struk garansi memudar dalam beberapa bulan.
  3. *Mengapa aplikasi penyimpanan cloud umum (Google Drive) atau kalender ponsel tidak menyelesaikan masalah?* Karena pengguna malas mengetik manual tanggal jatuh tempo setiap dokumen baru ke kalender dan menamai ratusan berkas di folder Drive.
  4. *Mengapa orang tua atau anggota keluarga lain tidak saling mengingatkan?* Karena dokumen fisik sering dipegang satu orang di rumah, sementara anak perantau atau pasangan tidak punya akses salinan terindeks.
  5. *Akar Masalah Sistemik:* Ketiadaan indeks dokumen rumah tangga lintas-anggota yang otomatis mengekstrak tanggal tenggat administratif, menjaga privasi identitas di sisi klien, dan menerjemahkannya menjadi pengingat & *checklist* persiapan fisik `[HIPOTESIS]`.

---

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Mas Adi (35 tahun, Karyawan di Tangerang & Pengurus Administrasi Orang Tua di Solo) `[HIPOTESIS]`:** Mengelola 2 STNK motor (satu di rumah orang tua), 1 PBB rumah, SIM, dan garansi beberapa perabot rumah tangga. Tahun lalu sempat telat bayar STNK motor orang tua 4 bulan karena STNK terselip di map rumah Solo.
- **Persona Hipotesis 2 — Mbak Lita (30 tahun, Ibu Bekerja di Jakarta) `[HIPOTESIS]`:** Sering kesulitan mencari struk garansi kulkas/AC saat barang rusak sebelum 1 tahun dan pernah harus pulang dari kantor Samsat karena lupa membawa fotokopi KTP pemilik kendaraan yang tertera di STNK.

| Aspek Perbandingan | Alternatif Non-AI: Map Dokumen Fisik + Kalender Dinding / Google Calendar | Alternatif Eksisting: Google Drive / Aplikasi Pengingat Tunggal (SIGNAL) | **ArsipRumah AI** |
|---|---|---|---|
| **Cakupan Lintas Jenis Dokumen Rumah Tangga** | Semua ada di map, namun harus dicek manual satu-satu untuk tahu mana yang akan mati | SIGNAL khusus kendaraan bermotor; Google Drive hanya menyimpan file pasif | Satu indeks terpadu: STNK, SIM, PBB, Paspor, Garansi Elektronik, Iuran BPJS/Asuransi Keluarga |
| **Otomatisasi Tanggal Jatuh Tempo & Syarat Fisik** | Harus tulis manual ke kalender | Harus cek manual tiap layanan | Foto dokumen -> ekstrak tanggal jatuh tempo -> jadwal otomatis H-30/H-7/H-1 + *checklist* berkas fisik |
| **Kontrol Privasi NIK/Identitas** | Aman di rumah selama tidak hilang, namun sulit diakses anggota keluarga lain | Cloud menyimpan dokumen mentah utuh tanpa redaksi NIK | Alat redaksi/buram (*client-side blur*) di browser sebelum gambar dikirim ke AI cloud |
| **Kelebihan Alternatif vs ArsipRumah** | Tidak bergantung internet maupun server cloud (meski tetap rentan hilang/rusak fisik) | Aplikasi resmi pemerintah (SIGNAL/IKD) terhubung langsung ke basis data negara | ArsipRumah AI **bukan** portal pembayaran pajak resmi; ia asisten penata pengingat & persiapan |

---

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Foto & Tutup Data Sensitif di Perangkat (*Client-Side Privacy Blur*):** Pengguna memotret STNK, PBB, atau struk garansi (sebelum tinta termal pudar). Browser PWA otomatis menyarankan bingkai buram atau memberi kuas tutup cepat agar **NIK, nomor rangka/mesin penuh, atau nomor rekening tidak dikirim ke API eksternal**—yang disisakan hanya jenis dokumen, nama panggilan aset (misal *"Motor Ibu di Solo"*), dan bagian tanggal berlaku/jatuh tempo.
  2. **Ekstraksi Tenggat & Konfirmasi 1-Ketuk:** AI membaca tanggal jatuh tempo (misal masa berlaku STNK 1 tahunan vs 5 tahunan ganti kaleng) dan meminta konfirmasi pengguna.
  3. **Kalender Tenggat Lintas Generasi & *Checklist* Berangkat:** Mesin deterministik menjadwalkan pengingat H-30, H-7, H-1 ke pemilik dan/atau anggota keluarga yang ditunjuk. Saat H-7 tiba, aplikasi menampilkan *checklist* dokumen yang harus dibawa (misal untuk pajak 5 tahunan: KTP asli sesuai STNK, STNK asli, BPKB asli + cek fisik) berdasarkan aturan baku terkurasi.
- **Prinsip HCAI:**
  - *Bukan Payment Aggregator & Bukan Portal Pemerintah Resmi:* ArsipRumah AI tidak memungut uang pajak/tagihan dan tidak mengakses data Dukcapil/Samsat secara ilegal; untuk pembayaran daring, sistem hanya mengarahkan pengguna ke kanal resmi pemerintah/perbankan (*deep-link* informasi).
  - *Reject-by-Default & Verifikasi Manusia:* Jika tanggal cetak pada struk garansi atau STNK buram/terpotong, sistem menolak mengisi tanggal jatuh tempo secara otomatis dan meminta input tanggal manual dari pengguna.

---

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik (Vision AI):** `Google Gemini 2.5 Flash-Lite` membaca bagian gambar yang telah di-*masking* untuk mengekstrak `document_type`, `expiry_or_due_date` (ISO date), `five_year_plate_due_date` (khusus STNK), `warranty_duration_months`, dan `merchant_or_issuer` ke skema **Pydantic v2 Strict**.
  - **Deterministik (Murni Non-LLM):**
    - **Deadline & Escalation Engine:** Menghitung jadwal H-30, H-7, H-1 termasuk membedakan siklus pajak STNK 1 tahunan vs 5 tahunan (serta peringatan awal risiko Pasal 74 UU LLAJ jika terdeteksi dokumen telah lewat >1 tahun dari masa berlaku STNK 5 tahunan).
    - **Document Checklist Lookup:** Mengambil daftar syarat dokumen standar (Samsat 1 tahunan vs 5 tahunan, perpanjangan SIM, klaim garansi umum) dari tabel referensi statis yang dikurasi manusia—bukan digenerasi bebas oleh LLM.
- **Data Flow Trace (UU PDP No. 27/2022) — Sangat Ketat untuk Dokumen Keluarga:**
  1. **Di Perangkat Pengguna (Klien):** Foto dokumen masuk ke kanvas HTML5 lokal di browser. **Penting secara jujur:** penyaringan teks berbasis *regex* tidak dapat bekerja pada piksel gambar mentah; oleh karena itu perlindungan sebelum kirim bergantung pada **kuas redaksi manual (*Client-Side Blur/Crop*) oleh pengguna** (atau pemrosesan OCR ringan lokal opsional di masa depan) sebelum gambar dikirim ke cloud.
  2. **Transmisi ke Server & AI Cloud:** Potongan gambar yang sudah disamarkan dikirim melalui HTTPS ke backend FastAPI, lalu ke API **Google Gemini 2.5 Flash-Lite** (transfer lintas negara ke server Google; memerlukan persetujuan eksplisit pemilik dokumen/anggota keluarga sebagai subjek data sesuai UU PDP No. 27/2022).
  3. **Penyimpanan & Retensi:** Gambar yang telah disamarkan (atau arsip garansi bebas PII) disimpan terenkripsi (*at-rest*) di penyimpanan objek jika pengguna memilih fitur brankas struk; untuk dokumen identitas/STNK, sistem menyediakan mode **"Simpan Metadata Tanggal Saja"** di mana foto langsung dihapus segera setelah tanggal jatuh tempo dikonfirmasi.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Masking lokal di browser (~2–4 detik interaksi user di perangkat) -> Unggah potongan gambar di jaringan seluler (300–550 ms) + Ekstraksi Gemini 2.5 Flash-Lite (700–1.200 ms) + Penjadwalan kalender deterministik & render kartu UI (50 ms; tanpa tahap STT/TTS) = **~1.050 – 1.800 ms pemrosesan jaringan & server (p50 ~1.350 ms; p95 ~1.780 ms)** `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Pengguna lupa memburamkan NIK sebelum upload:* Jika VLM secara tidak sengaja melihat pola 16 digit angka pada gambar, backend menandai peringatan privasi, segera membuang gambar dari cache sementara, dan tidak menyimpan teks NIK ke database.
  - *Perbedaan aturan daerah:* Pajak kendaraan/PBB dan kebijakan pemutihan pajak berbeda per provinsi/pemda (`Bapenda`). Sistem harus mencantumkan bahwa *checklist* bersifat umum nasional dan menyarankan cek aplikasi resmi Samsat/Pemda daerah setempat sebelum berangkat.

---

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Client-Side Privacy Blur/Crop Sebelum Upload** | **Live** | Kanvas HTML5 bekerja langsung di browser sebelum permintaan HTTP keluar (dapat dibuktikan di tab Network DevTools di hadapan juri!). |
| **Ekstraksi Tanggal Jatuh Tempo STNK / PBB / Struk Garansi** | **Live** | Memanggil `Gemini 2.5 Flash-Lite` pada sampel struk garansi dan spesimen STNK yang sudah disamarkan. |
| **Mesin Kalender Tenggat H-30/H-7/H-1 & Checklist Syarat** | **Live** | Logika Python deterministik + tabel syarat pengurusan terkurasi + ekspor file `.ics` (kalender standar). |
| **Pengingat WhatsApp Lintas Anggota Keluarga** | **Simulasi** | Notifikasi WhatsApp H-7 ditampilkan melalui simulator antarmuka di layar dashboard keluarga. |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Fitur Privacy Blur, penyimpanan metadata lokal (`IndexedDB`), ekspor `.ics`, dan daftar *checklist* syarat bekerja sepenuhnya tanpa internet; mode demo *cache* disiapkan untuk ekstraksi AI. |

- **Daya Pikat Demo Panggung:** Tim membuka Chrome DevTools tab *Network* secara langsung di depan juri untuk membuktikan bahwa ketika pengguna memburamkan NIK/nomor polisi pada foto spesimen STNK di browser, **gambar yang benar-benar terkirim ke API cloud sudah terburamkan**, lalu sistem tetap berhasil membaca tanggal jatuh tempo STNK 1-tahunan & 5-tahunan dan langsung menghasilkan file kalender `.ics` serta *checklist* berkas Samsat.

---

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium:* Gratis hingga 5 dokumen aktif dan pengingat `.ics`/email lokal.
  - *Langganan B2C Paket Keluarga (**Rp 25.000/bulan** untuk hingga 4 anggota keluarga):* Brankas garansi terenkripsi, pengingat WhatsApp lintas generasi (anak dan orang tua), dan pemindaian dokumen tanpa batas.
  - *B2B2C Kemitraan Toko Elektronik / Peritel Perabot:* Pembeli kulkas/AC/mesin cuci mendapat QR "Simpan Garansi ke ArsipRumah" gratis 6 bulan pertama yang dibiayai mitra ritel untuk mengurangi komplain kehilangan struk garansi.
- **Unit Economics Jujur (Paket Keluarga Rp 25.000/bulan, 15 sesi scan/bulan + 3 pengingat WA Utility/bulan, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:* 15 sesi (`Gemini 2.5 Flash-Lite`, ~2.200 input + 500 output token): per sesi `(0,0022 × $0,10 + 0,0005 × $0,40) × Rp 18.400` = **Rp 7,73/sesi** × 15 = **Rp 115,95/keluarga/bulan** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(25.000 - 115,95) / 25.000` = **99,5%**.
  - *Biaya Kanal WhatsApp Resmi:* 3 pesan template *Utility* (pengingat H-7 ke anak & orang tua) × **Rp 510,60** = **Rp 1.531,80/keluarga/bulan** `[TERVERIFIKASI acuan tarif Meta +62 per 2026-12-01]`.
  - *Biaya Hosting, Penyimpanan Terenkripsi, Payment & Kepatuhan:* Penyimpanan & DB terenkripsi **Rp 3.500** + *fee payment gateway* (2%) **Rp 500** + dukungan operasional & audit kepatuhan UU PDP berkala **Rp 2.000** = **Rp 6.000/keluarga/bulan** `[ASUMSI]`.
  - *Total Biaya Non-AI:* `Rp 1.531,80 + Rp 6.000` = **Rp 7.531,80/bulan**.
  - *Total COGS Sebelum CAC:* `Rp 115,95 + Rp 7.531,80` = **Rp 7.647,75/keluarga/bulan**.
  - *Margin Kotor Riil Sebelum CAC:* `(25.000 - 7.647,75) / 25.000` = **69,4%** `[ASUMSI]`. *(Catatan jujur: produk pengelolaan aset keluarga harus menanggung risiko churn pasca-perpanjangan pajak tahunan apabila pengguna tidak melihat nilai guna bulanan, biaya CAC ritel jika tidak melalui kanal B2B2C toko elektronik, subsidi pengguna gratis, serta biaya audit keamanan informasi dan kepatuhan UU PDP No. 27/2022 yang lebih tinggi dibanding aplikasi kasual).*
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 16** (kepatuhan administrasi dan pencegahan hilangnya status legalitas kendaraan/aset warga) serta **SDG 11 & 12** (perlindungan masa garansi perbaikan elektronik agar barang rusak diperbaiki alih-alih langsung menjadi limbah elektronik).

---

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengaitkan masalah nyata keluarga lintas generasi dengan data nasional tunggakan PKB (~46–48% wajib pajak menunggak, Rp 54,92 triliun pada 2024) dan ancaman Pasal 74 UU LLAJ serta pudarnya struk garansi kertas. *Yang harus dibuktikan ke juri:* Survei cepat bahwa hambatan utama bukan ketidakinginan membayar, melainkan lupa tanggal dan hilangnya berkas/struk.
- **Inovasi & Kualitas Solusi (20%):** Memadukan *Client-Side Privacy Masking* yang dapat diverifikasi langsung oleh mata pengguna dengan penjadwalan deterministik & *checklist* berkas fisik tanpa mengambil alih fungsi pembayaran negara. *Yang harus dibuktikan:* Mengapa pengguna mau memburamkan dokumen sebelum unggah secara cepat (<5 detik).
- **Rancangan Implementasi AI (20%):** Jujur tentang batas regex terhadap gambar mentah sehingga solusi penyamaran dilakukan pada level piksel di perangkat sebelum inferensi cloud, plus mode penyimpanan tanpa retensi foto. *Yang harus dibuktikan:* Ketahanan ekstraksi tanggal format Indonesia (`DD-MM-YYYY`, singkatan bulan lokal) pada struk pudar.
- **Kelayakan Bisnis (15%):** Harga paket keluarga Rp 25.000/bulan + saluran akuisisi murah B2B2C lewat QR kartu garansi toko elektronik. *Yang harus dibuktikan:* Perhitungan biaya keamanan penyimpanan dan mengapa pengguna tetap berlangganan setelah satu tahun pertama.
- **Potensi Dampak (15%):** Mencegah denda pajak berlipat, kendaraan berstatus ilegal akibat penghapusan data STNK, dan memperpanjang usia pakai alat rumah tangga melalui klaim garansi tepat waktu. *Yang harus dibuktikan:* Rencana uji coba bersama komunitas keluarga/RT atau peritel elektronik lokal.
- **Penyampaian & UX (10%):** Bukti langsung di panggung bahwa data NIK tidak pernah keluar perangkat dan antarmuka kalender keluarga yang bersih. *Yang harus dibuktikan:* Kesederhanaan alur bagi anggota keluarga berusia lanjut maupun muda.
