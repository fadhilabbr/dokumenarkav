# IA-04 — KaryaAkses AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Inclusive Access

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Inclusive Access  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Inclusive Access](file:///d:/projects_vsssl/ARKAVIDIA/plan2/04_ide_inclusive_access.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**KaryaAkses AI** — *Studio Toko Daring Aksesibel Berbasis Kontrol Adaptif & Kopilot Pemenuhan Pesanan untuk Perajin dan Kreator Penyandang Disabilitas*  
KaryaAkses AI adalah lapisan kerja (*accessible seller workspace*) yang dirancang khusus bagi pelaku UMKM dan kreator kreatif penyandang disabilitas motorik, *cerebral palsy*, *low-vision*, maupun disleksia agar mampu memotret produk, memperbarui stok, membalas pertanyaan pembeli dengan cepat, dan menyiapkan resi pengiriman secara mandiri tanpa terhambat antarmuka *marketplace* konvensional yang padat tombol kecil dan menuntut kecepatan ketik tinggi. Sistem menggabungkan kontrol adaptif ramah aksesibilitas (tombol target ekstra besar WCAG AAA, pemindaian *single-switch* / papan ketik tab, dan perintah suara dengan verifikasi ulang) bersama draf balasan chat AI yang **tidak pernah terkirim tanpa ketukan persetujuan penjual** dan perhitungan harga/ongkir yang sepenuhnya deterministik.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Dari sekitar **17 juta penyandang disabilitas usia produktif di Indonesia**, tingkat partisipasi kerja baru berada pada kisaran **23%–45%**, dengan sebagian besar bertumpu pada sektor informal atau wirausaha mandiri `[TERVERIFIKASI: Analisis data BPS Sakernas/Susenas, 2023–2024]`. Banyak perajin dan pekerja kreatif disabilitas menghasilkan produk berkualitas (batik, anyaman, aksesori, desain grafis, kue kering), tetapi penjualan daring mereka sering terhambat oleh antarmuka aplikasi penjual modern: tabel stok kecil, formulir variasi produk yang panjang, serta tuntutan membalas chat calon pembeli dalam hitungan menit agar performa toko tidak turun `[HIPOTESIS]`. Akibatnya, sebagian penjual disabilitas bergantung pada perantara atau anggota keluarga untuk mengoperasikan akun toko mereka, yang mengurangi otonomi ekonomi mereka `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa banyak perajin penyandang disabilitas motorik, disleksia, atau low-vision kesulitan mengelola toko daring secara mandiri?* Karena proses mengunggah produk, membaca/menjawab chat pembeli cepat, dan menghitung varian pesanan menimbulkan beban fisik dan kognitif tinggi `[HIPOTESIS]`.
  2. *Mengapa tugas-tugas operasional toko daring tersebut berat bagi mereka?* Karena platform *e-commerce* dan media sosial merancang dasbor penjual dengan asumsi penglihatan normal, kontrol jari presisi pada target kecil, dan kecepatan mengetik tinggi `[ASUMSI]`.
  3. *Mengapa fitur aksesibilitas bawaan ponsel (seperti TalkBack atau Voice Access) belum sepenuhnya menuntaskan masalah ini?* Karena halaman penjual *marketplace* penuh elemen dinamis tak berlabel rapi, dan perintah suara masih rentan salah dengar pada pengguna dengan hambatan artikulasi bicara (*disartria*) atau kebisingan bengkel kerja `[HIPOTESIS]`.
  4. *Mengapa penjual tidak langsung menyerahkan seluruh balasan chat ke bot otomatis sepenuhnya?* Karena bot otonom tanpa pengawasan kerap mengarang diskon, menjanjikan stok warna yang sudah habis, atau memberi estimasi kirim keliru yang merugikan penjual `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Ekonomi digital Indonesia belum menyediakan ruang kerja penjual *accessibility-first* yang menggabungkan antarmuka kontrol adaptif dengan otomasi draf operasional berpagar aritmatika deterministik dan hak veto penjual.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Penjual Utama:* Perajin atau pelaku usaha kreatif usia 22–45 tahun dengan disabilitas motorik tangan (*fine-motor impairment*), tremor ringan, *low-vision*, atau disleksia yang memproduksi barang kerajinan/makanan rumahan di Jawa/Bali/kota lain dan ingin mengelola pesanan WhatsApp/katalog web secara mandiri.
  - *Pembeli:* Pelanggan umum yang berinteraksi melalui halaman katalog web bersih atau WhatsApp tanpa perlu tahu kompleksitas antarmuka penjual di baliknya.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum diuji bersama pengguna disabilitas nyata. Rencana validasi: uji kegunaan (*usability testing*) ukuran target sentuh, mode *switch-scanning*, dan toleransi transkripsi suara bersama komunitas wirausaha disabilitas (misal jaringan UMKM Disabilitas / Yayasan Cheshire / komunitas perajin inklusif) sebelum rilis publik.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik KaryaAkses AI |
|---|---|---|---|
| **Meminta Anggota Keluarga / Admin Menjadi Operator** | Fleksibel, bisa menangani kasus tak terduga. | Penjual kehilangan kemandirian dan privasi arus kas; operasi terhenti saat admin berhalangan. | Mengembalikan kendali penuh persetujuan dan keuangan langsung ke tangan pemilik usaha disabilitas. |
| **Aplikasi Penjual Shopee / Tokopedia / WA Business** | Ekosistem pembeli besar. | Elemen UI kecil dan padat, sulit dinavigasi dengan *single switch* atau *low vision*, serta menekan penjual dengan metrik kecepatan balas chat manual. | Menyediakan antarmuka kontrol besar (WCAG AAA, mode *switch* 1-2 tombol, suara konfirmasi ulang) untuk menyiapkan katalog dan menyetujui draf balasan cepat. |
| **Chatbot Toko Otomatis Generik** | Menjawab 24/7 tanpa mengetik. | Berisiko mengarang harga/promo atau salah membaca varian stok dari chat pembeli yang memakai bahasa gaul (*"yg item msh ada ga kak?"*). | Memisahkan aritmatika stok/harga ke database SQLite deterministik dan mewajibkan satu ketukan persetujuan penjual untuk draf balasan transaksi. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:**
  - *Otomasi Cerdas:* Saat penjual memotret produk baru (misal tas rajut) dan mengucapkan deskripsi singkat atau memilih tag besar, `Gemini 3.8 Flash` menyiapkan draf judul, deskripsi ramah SEO/katalog, dan saran kategori. Saat pesan pembeli masuk (*"Kak, tas biru 2 pcs ke Surabaya ongkir berapa?"*), `gpt-4o-mini` mengekstrak maksud dan varian, mengecek ketersediaan stok & tarif dari tabel SQLite deterministik, lalu menyodorkan **2 tombol raksasa ke penjual: `[SETUJU & KIRIM]` atau `[UBAH STOK/TOLAK]`** (dengan pembacaan audio ringkas untuk pengguna *low-vision*/disleksia).
  - *Kendali Manusia Tinggi:* AI **tidak pernah** mengubah harga, memberi potongan harga, atau mengonfirmasi pesanan lunas secara sepihak.
- **Aksesibilitas Lintas Kondisi (`AGENT.md` Seksi 4 #5):**
  - Mendukung 3 mode input adaptif: (1) **Sentuh Target Besar** (tombol minimal 64×64 px, kontras WCAG AAA), (2) **Single-Switch / Keyboard Scanning** (peramban menyorot tombol bergantian tiap 1,5 detik; penjual cukup menekan spasi/tombol switch eksternal atau mengetuk area mana saja di layar saat sorotan berada di pilihan yang diinginkan — bekerja stabil di Chrome & Safari), dan (3) **Perintah Suara dengan Konfirmasi Ganda** (bukan klaim pengenalan disartria tanpa galat; setiap transkripsi wajib dibacakan ulang untuk disetujui).

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Probabilistik:* `Gemini 3.8 Flash` menyusun draf deskripsi visual produk dari foto; `gpt-transcribe` mentranskripsi perintah suara penjual; `gpt-4o-mini` menyusun draf kalimat balasan ramah dari data pesanan terstruktur.
  - *Deterministik:* **Mesin Inventori, Harga & Ongkir (Python + SQLite)** menghitung perkalian `harga × jumlah + ongkir tabel statis/API`, mengunci stok sementara saat checkout, dan memvalidasi bahwa draf balasan AI mengandung nominal angka yang identik dengan keluaran kalkulasi Python (jika nominal berbeda, draf diblokir otomatis sebelum tampil ke penjual!).
- **Data Flow Trace & UU PDP No. 27/2022:**
  1. **Persetujuan (*Consent*) Penjual & Pembeli:** Saat *onboarding*, penjual disabilitas memberikan persetujuan eksplisit (dalam format visual ramah baca + audio) untuk pemrosesan foto produk, rekaman suara perintah, dan pesan masuk oleh API cloud lintas negara (`Gemini 3.8 Flash` / `gpt-transcribe` / `gpt-4o-mini`). Untuk **subjek data pembeli** yang mengirim pesan di WhatsApp/web katalog, pesan balasan awal menyertakan pemberitahuan singkat bahwa asisten draf toko membantu pencatatan pesanan serta tautan kebijakan privasi (*notice & consent* sebelum pembeli mengirim alamat pengiriman).
  2. Penjual memotret produk atau merekam suara catatan produk di PWA.
  3. Foto produk (non-sensitif) dan audio suara perintah dikirim via TLS ke backend FastAPI lalu ke API cloud penyedia model luar negeri (**transfer data lintas negara**).
  4. **Privasi Pembeli:** Nomor WhatsApp/alamat pembeli dalam pesan masuk disamarkan dengan token internal (misal `PEMBELI_#104`) oleh regex lokal di server FastAPI **sebelum** teks pertanyaan pembeli dikirim ke `gpt-4o-mini` untuk penyusunan draf balasan.
  5. Data transaksi dan katalog disimpan di database aplikasi untuk riwayat pesanan (bukan *zero retention*), dengan kontrol ekspor dan penghapusan akun oleh penjual.
- **Batas Teknis & Mode Kegagalan:**
  - *Batas Pengenalan Suara pada Disartria (`BELUM DIUJI`):* Model STT komersial (`gpt-transcribe`) umumnya dilatih pada suara penutur standar; akurasinya pada penutur dengan disartria/cerebral palsy **belum diuji** dan berisiko tinggi salah kata. *Mitigasi:* Input suara tidak dijadikan satu-satunya jalur; mode *single-switch scanning* dan ubin pilihan cepat menjadi jalur utama yang setara andalnya.
  - *Mode Kegagalan:* Penjual secara tidak sengaja mengetuk `[KIRIM]` karena tremor. *Mitigasi:* Jeda pembatalan 5 detik (*undo window*) sebelum pesan benar-benar dilepas ke kanal pembeli.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `gpt-4o-mini` (`$0,15` in / `$0,60` out per 1M), `gpt-transcribe` (`$0,0045/menit`), `Gemini 3.8 Flash` tarif standar 2027 (`$1,50` in / `$7,50` out per 1M), dan WhatsApp Business API Utility (`~Rp 396/pesan` inkl. PPN 11%) `[TERVERIFIKASI: Dicek 2026-12-01]`.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Antarmuka penjual 3-mode (Target Besar WCAG AAA, *Single-Switch Auto-Scan*, & Suara) | **LIVE** | Dibangun dengan React/HTML5 + CSS kontras tinggi + loop *auto-scan* JavaScript (spasi/klik layar). |
| Pembuatan draf katalog dari foto + draf balasan chat pembeli + cek aritmatika deterministik Python | **LIVE** | FastAPI + Gemini 3.8 Flash + gpt-4o-mini + SQLite inventori lokal. |
| Kanal pesan pembeli (simulasi chat pembeli masuk dan terima balasan setelah penjual tekan Setuju) | **SIMULASI** | Panel split-screen: sisi kanan antarmuka chat pembeli tiruan (pengganti WhatsApp webhook langsung), sisi kiri dasbor aksesibel penjual. |
| Integrasi API cek ongkir kurir riil (RajaOngkir/Biteship) & mutasi QRIS otomatis | **CACHE / SIMULASI** | Tabel ongkir antarkota utama di-cache di SQLite agar kebal kongesti Wi-Fi aula ITB. |
- **Daya Pikat Demo Panggung:** Salah satu anggota tim memdemo mengelola pesanan masuk **hanya dengan satu tombol spasi (*single-switch mode*) dan suara** di layar kontras tinggi, sementara juri bisa menguji langsung bagaimana AI dilarang mengirim balasan yang mengubah harga toko.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (SaaS Terjangkau & Sponsor Koperasi/CSR Inklusif):** Langganan bulanan per toko aktif (dapat dibayar mandiri oleh UMKM mapan atau disubsidi oleh koperasi disabilitas, Kemensos/Kemenkop UKM, dan CSR korporasi).
- **Unit Economics Jujur per Toko Aktif per Bulan (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi pemakaian per toko/bulan: `300` interaksi draf balasan/pesanan (`1.200` input + `300` output tokens via `gpt-4o-mini`), `60` menit input suara via `gpt-transcribe`, `20` foto katalog baru via `Gemini 3.8 Flash` (tarif standar 2027), dan `20` notifikasi WhatsApp Utility keluar (`20 × Rp 396` inkl. PPN). *(Asumsi arsitektur kanal: setiap toko menghubungkan nomor WhatsApp masing-masing sebagai sub-nomor WABA sehingga kuota gratis `1.000` pesan layanan/bulan per nomor WABA Meta `[TERVERIFIKASI: berlaku per nomor telepon WABA; pembaruan kebijakan Meta efektif 1 Okt 2026]` memadai untuk balasan chat pembeli; risiko: apabila platform memakai 1 nomor WABA tunggal bersama untuk ratusan toko, kuota gratis akan langsung terlampaui sehingga biaya pesan layanan tambahan harus ditambahkan ke COGS atau obrolan dialihkan ke halaman web katalog).*
  - **Harga Langganan:** **Rp 49.000 / toko / bulan** `[ASUMSI]`.
  - **Biaya Inferensi AI:**
    - Input LLM: `(300 × 1.200 / 1.000.000) × $0,15 × Rp 16.000` = **Rp 864**
    - Output LLM: `(300 × 300 / 1.000.000) × $0,60 × Rp 16.000` = **Rp 864**
    - Transkripsi suara: `60 × $0,0045 × Rp 16.000` = **Rp 4.320**
    - Input VLM foto katalog: `(20 × 2.000 / 1.000.000) × $1,50 × Rp 16.000` = **Rp 960**
    - Output VLM foto katalog: `(20 × 400 / 1.000.000) × $7,50 × Rp 16.000` = **Rp 960**
    - **Subtotal Biaya Inferensi AI = Rp 7.968 / toko / bulan**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - `20` template WhatsApp Utility proaktif inkl. PPN 11% (`20 × Rp 396`): **Rp 7.920**
    - Hosting server, CDN foto katalog & database: **Rp 5.000**
    - Dukungan pelanggan, onboarding aksesibel & biaya transfer pembayaran: **Rp 5.000**
    - **Subtotal Biaya Non-AI = Rp 17.920 / toko / bulan**
  - **Total COGS Riil = Rp 7.968 + Rp 17.920 = Rp 25.888**
  - **Margin Biaya AI saja:** `(49.000 - 7.968) / 49.000` = **83,7%**
  - **Margin Kotor Operasional Sebenarnya:** `(49.000 - 25.888) / 49.000` = **47,2%** (Rp 23.112/toko/bulan sebelum CAC dan biaya BSP WhatsApp tetap per klaster).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8 (Pekerjaan Layak & Kewirausahaan Inklusif)** dan **SDG 10 (Pengurangan Kesenjangan Ekonomi)**.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menjawab kesenjangan partisipasi kerja penyandang disabilitas (23%–45%, mayoritas wirausaha/informal `[TERVERIFIKASI: Analisis data BPS Sakernas/Susenas, 2023–2024]`) dengan membidik sisi *penjual*, bukan sekadar sisi konsumen.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan mode *single-switch scanning* langsung di peramban dengan pengawal angka harga/stok deterministik dan jeda pembatalan 5 detik. *Yang perlu dibuktikan:* kecepatan dan kenyamanan nyata mode *switch-scanning* pada alur toko sungguhan.
- **Rancangan Implementasi AI (20%):** AI hanya bertugas menyusun draf bahasa/deskripsi; validasi stok, total rupiah, dan pengiriman pesan tunduk pada aturan SQLite deterministik dan persetujuan manusia.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Sumber pendapatan jelas (SaaS toko/subsidi koperasi UMKM), serta jujur memasukkan biaya pesan WhatsApp Utility dan transkripsi suara ke dalam COGS.
- **Potensi Dampak Transformasional (15%):** Memutus ketergantungan penjual disabilitas pada perantara sehingga margin usaha tetap utuh di tangan pembuat karya.
- **Kualitas Penyampaian & UX (10%):** Antarmuka kontras tinggi WCAG AAA dan mode *switch* dapat dicoba langsung oleh juri hanya dengan satu jari/spasi.
