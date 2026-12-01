# CI-05 — DapurGotong AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Community Impact

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Community Impact  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Community Impact](file:///d:/projects_vsssl/ARKAVIDIA/plan2/06_ide_community_impact.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **DapurGotong AI**
- **Tagline:** *Kopilot Logistik Dapur Umum, Pemenuhan Kebutuhan Rentan & Akuntabilitas Donasi Warga Saat Krisis Lokal*
- **Ringkasan:** **DapurGotong AI** adalah sistem koordinasi logistik berbasis suara dan foto untuk relawan dapur umum swadaya masyarakat (Karang Taruna, PKK, komunitas rumah ibadah, dan relawan lokal) ketika menghadapi krisis lokal non-banjir maupun krisis sosial mendadak seperti kebakaran permukiman padat, tanah longsor, erupsi gunung api, atau pengungsian darurat. Alih-alih memaksa relawan yang sedang sibuk memasak mengisi spreadsheet rumit, pengguna cukup merekam pesan suara atau memotret papan tulis stok dan struk belanja bahan mentah; AI mengekstrak jumlah bahan tersedia, memetakannya dengan algoritma deterministik kebutuhan porsi harian termasuk kebutuhan khusus kelompok rentan (bubur bayi/MPASI, makanan lunak/rendah garam lansia, susu, popok), serta mendeteksi ketimpangan stok antar-posko RT/kelurahan terdekat agar kelebihan donasi mi instan di satu titik dapat diarahkan ke posko yang kekurangan gas LPG atau minyak goreng. Kendali serah-terima barang, inspeksi kesegaran bahan/makanan matang, serta pengesahan laporan donatur sepenuhnya dipegang oleh koordinator posko manusia (*Human-in-the-Loop*).

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Meskipun banjir mendominasi lebih dari separuh kejadian bencana di Indonesia (1.088 kejadian pada 2024 menurut BNPB `[TERVERIFIKASI: Geoportal DIBI BNPB, 2024]`), hampir separuh sisanya adalah **bencana non-banjir dan krisis lokal** seperti cuaca ekstrem/puting beliung, tanah longsor, gempa bumi, kekeringan, letusan gunung api, serta kebakaran permukiman padat perkotaan yang memaksa ratusan warga mengungsi mendadak ke balai warga, sekolah, atau rumah ibadah `[TERVERIFIKASI secara proporsi pelengkap data BNPB 2024; detail per jenis bencana non-banjir perlu diverifikasi terpisah]`. Dalam 48 jam pertama krisis seperti ini, dapur umum swadaya warga menjadi tulang punggung pemenuhan pangan sebelum bantuan terpusat tiba.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa pada 48 jam pertama krisis lokal selalu terjadi penumpukan barang sejenis (misal mi instan dan air mineral) sementara kebutuhan mendesak lain (gas LPG, minyak goreng, popok bayi, makanan lunak lansia) justru langka?* Karena donatur dan warga sekitar tidak memiliki informasi kebutuhan defisit per posko yang terbarui secara cepat.
  2. *Mengapa koordinator dapur umum tidak memperbarui daftar kebutuhan dan stok secara real-time di internet?* Karena tangan mereka kotor/basah saat memotong bahan, memasak di tungku panas, dan menerima titipan barang warga secara serentak sehingga tidak ada waktu membuka spreadsheet atau mengetik laporan rapi.
  3. *Mengapa antar-posko RT atau masjid/kelurahan yang jaraknya hanya beberapa ratus meter tidak saling bertukar surplus logistik?* Karena informasi hanya berputar di grup chat masing-masing kelompok relawan yang berbeda, penuh pesan teks bercampur ucapan belasungkawa dan foto tanpa rekap terstruktur.
  4. *Mengapa donatur lokal sering ragu menyumbang lagi setelah hari kedua atau terjadi salah paham di akhir masa tanggap darurat?* Karena tumpukan kuitansi belanja pasar dan catatan donatur di kardus/kertas sobek sulit direkap menjadi laporan pertanggungjawaban yang transparan.
  5. *Akar Masalah Sistemik:* Ketiadaan alat input bebas-tangan (*hands-free/photo-based*) yang mengubah aktivitas fisik dapur umum menjadi inventaris kebutuhan berbasis porsi dan papan pencocokan lintas-posko dengan beban kerja tambahan mendekati nol `[HIPOTESIS]`.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Koordinator Dapur Umum):** *Ibu Yanti (49 tahun, Ketua PKK RW / Koordinator Dapur Umum Darurat — Persona Hipotesis)*, mengelola 3 shift memasak untuk 250–300 warga terdampak kebakaran permukiman, menerima kiriman karung beras dan kotak donasi sambil memegang sendok sayur dan menerima telepon.
- **Persona Hipotesis 2 (Relawan Logistik Muda & Donatur Lokal):** *Dimas (22 tahun, Ketua Karang Taruna — Persona Hipotesis)* yang bertugas mengantar-jemput barang antar-posko menggunakan motor, serta *Warga Donatur Sekitar* yang ingin tahu barang apa yang benar-benar kurang saat ini sebelum berangkat membeli bantuan di minimarket.

| Dimensi Evaluasi | Papan Tulis Spidol & Grup WA (*Status Quo* Non-AI) | Google Sheets / Excel Posko Bersama | Platform Galang Dana Daring (Crowdfunding Uang) | **DapurGotong AI** (Orkestrasi Logistik Dapur Umum) |
|---|---|---|---|---|
| **Kecepatan Input Saat Sibuk Memasak** | Cepat dicoret di papan, tapi tidak terbaca donatur di luar posko `[HIPOTESIS]`. | Lambat; relawan harus cuci tangan dan mengetik baris kolom kecil. | Fokus pada penggalangan uang tunai jangka menengah, bukan stok barang dapur darurat. | Foto papan stok / struk belanja / pesan suara 10 detik -> langsung jadi daftar stok terstruktur `[TARGET]`. |
| **Perhatian pada Kelompok Rentan** | Sering terlupa; semua pengungsi diberi nasi bungkus & mi instan seragam. | Bergantung ketelitian pembuat template tabel. | Tidak mengelola komposisi menu posko. | Menghitung rasio kebutuhan khusus (bayi/balita, lansia diet lunak) secara deterministik dari jumlah jiwa terdata `[TARGET]`. |
| **Pencegahan *Over-Supply* Antar-Posko** | Tidak ada visibilitas silang antar posko berdekatan. | Bisa dilakukan jika semua posko mau mengisi format yang sama. | Tidak mencocokkan barang fisik antar-posko RT. | Mencocokkan surplus posko A dengan defisit posko B dalam radius dekat untuk disetujui koordinator `[TARGET]`. |
| **Akuntabilitas Nota Donasi Warga** | Nota kertas sering basah/hilang di dapur. | Butuh 1 relawan khusus input tiap malam. | Melaporkan mutasi rekening bank, bukan belanja bahan pasar tradisional. | Foto struk/bon pasar langsung masuk log transparansi untuk diperiksa koordinator `[TARGET]`. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi pembacaan papan tulis/nota belanja dan transkripsi laporan suara masuk barang, serta menghitung defisit bahan per shift. **Koordinator dapur umum tetap memegang kendali akhir** untuk menyetujui transfer surplus antar-posko, memperbarui jumlah jiwa pengungsi, dan menerbitkan daftar kebutuhan mendesak ke halaman publik/donatur.
- **Human-in-the-Loop & Batas Mutlak Keselamatan Pangan:**
  - **Kamera/AI dilarang menilai kelayakan konsumsi makanan atau kesegaran bahan mentah:** Sistem secara eksplisit menampilkan pengingat bahwa pemeriksaan bau, basi, kedaluwarsa kemasan, alergen, dan kehalalan/kebersihan makanan matang adalah **tanggung jawab inspeksi fisik manusia (relawan dapur)**, bukan keputusan AI.
  - **Reject-by-Default pada Foto Struk/Papan Buram atau Tanpa Satuan:** Jika tulisan di papan stok terpotong atau tidak menyebut satuan jelas (misal hanya tertulis *"Beras 5"* tanpa keterangan kg vs karung vs liter), sistem menolak menebak dan meminta konfirmasi singkat koordinator (*"5 kg atau 5 karung?"*).
  - Tidak ada pemotongan biaya atau pengelolaan dana donasi uang di dalam aplikasi; fokus murni pada pencatatan transparan dan logistik barang/bahan.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat:** Relawan memotret struk/papan tulis stok atau merekam suara (*"Baru datang 3 tabung gas 3 kg sama 2 dus susu UHT dari RT 04"*).
  2. **Titik Pemrosesan Pertama:** Media terkompresi dikirim via HTTPS/TLS ke **backend server** dan diteruskan ke API VLM / STT pihak ketiga untuk ekstraksi JSON terstruktur (nama barang, jumlah, satuan, perkiraan kategori kebutuhan). **Kejujuran Teknis:** Suara relawan dan foto struk/papan dikirim keluar dari perangkat ke layanan cloud (bukan pemrosesan lokal *on-device*); jika ada nama donatur tertulis pada struk/papan, informasi tersebut ikut terkirim ke API VLM kecuali ditutupi lebih dulu oleh pengguna.
  3. **Penyaringan & Agregasi Publik:** Sebelum informasi ditayangkan pada halaman publik/tautan kebutuhan donatur, backend secara deterministik menyaring rincian PII (menyamarkan nama lengkap/nomor HP donatur perorangan menjadi kategori umum atau inisial sesuai pilihan donatur) dan tidak menampilkan identitas atau kondisi medis spesifik pengungsi (cukup agregat jumlah jiwa: misalnya *"14 bayi, 22 lansia"*).
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (VLM + STT):* Mengubah foto papan tulis coretan/struk dan suara relawan menjadi skema JSON item persediaan.
  - *Deterministik (Kalkulator Ransum & Pencocokan Posko):* Menghitung kebutuhan bahan per shift masak secara matematis (`Jumlah_Porsi × Gramasi_Dasar_Bahan`, misal `300 porsi × 150 gram beras = 45 kg/kali masak`), menghitung sisa stok (`Stok_Awal + Masuk - Terpakai`), serta mendeteksi pasangan `Surplus Posko A ↔ Defisit Posko B` dalam radius ≤ 3 km.
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: **tidak pernah mengumpulkan atau menampilkan daftar nama, NIK, atau rekam medis individu pengungsi** di platform logistik (hanya angka agregat per kelompok usia/kebutuhan di tiap posko). Persetujuan (*consent*) relawan operator dicatat saat aktivasi posko beserta pemberitahuan pengiriman media ke server/API luar negeri (Pasal 56 UU PDP), serta opsi anonimitas bagi donatur. Log transaksi barang disimpan untuk akuntabilitas komunitas pasca-krisis (bukan *zero retention*) dengan jadwal arsip/penghapusan foto mentah dalam 30 hari setelah posko tutup.
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Satuan Barang ("dus" vs "bungkus", "karung" vs "kg"):* Mengakibatkan kesalahan proyeksi stok porsi besar -> Mitigasi: Aturan wajib konfirmasi satu ketukan apabila satuan tidak standar, dengan pilihan rasio lokal (misal 1 karung beras standar = 25 kg / 50 kg dipilih koordinator).
  - *Mode Kegagalan 2 — Koneksi Internet Padam di Area Lokasi Bencana (misal gempa/kebakaran memutus kabel fiber/BTS padat):* -> Mitigasi: PWA menyimpan inventaris lokal di SQLite/IndexedDB perangkat koordinator agar pencatatan masuk-keluar dapur tetap jalan saat luring, lalu disinkronkan saat kurir/relawan berpindah ke titik bersinyal.
  - *Rencana Evaluasi:* Uji coba simulasi dengan minimal 100 foto papan tulis stok acak, 100 foto struk belanja pasar/minimarket, dan 100 rekaman suara berlatar bising dapur (suara penggorengan/obrolan) untuk mengukur akurasi ekstraksi item & satuan.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark menggunakan VLM ringan + STT + LLM ringkasan laporan; **nama model spesifik dan tarif API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**.

## 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Input Suara Relawan + Foto Papan Stok/Struk ke Inventaris Real-Time** | **LIVE** | Demo panggung memotret papan tulis kecil/kertas coretan stok posko + merekam suara 10 detik ("Masuk beras 20 kg, popok habis"); VLM/STT memperbarui tabel stok & proyeksi porsi seketika. |
| **Kalkulator Kebutuhan Rentan & Pencocokan Surplus-Defisit 2 Posko** | **LIVE** | Dasbor menampilkan 2 posko simulasi (Posko A RW 02 surplus mi instan & air, defisit gas LPG; Posko B Masjid Raya surplus gas, defisit air) dan menghasilkan rekomendasi transfer untuk disetujui koordinator. |
| **Halaman Publik Donatur & Generator Ringkasan Transparansi** | **LIVE** | Tautan/QR publik menampilkan daftar *"Yang Sangat Dibutuhkan Saat Ini"* (hijau = cukup, merah = kritis) dan rekap barang masuk tanpa PII pengungsi. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Mode *Offline Posko* menggunakan IndexedDB + skenario suara/foto ter-cache sehingga perubahan stok, kalkulasi porsi rentan, dan pencocokan antar-posko tetap bekerja di panggung meski jaringan mati. |
| **Broadcast WhatsApp ke Jaringan Donatur Sekitar** | **SIMULASI** | Ditampilkan via pratinjau pesan WhatsApp terstruktur di layar tanpa mengirim pesan ke nomor nyata secara massal. |
| **Daya Pikat Demo Panggung** | Kuat Secara Fungsional & Empatik | Juri melihat langsung transisi dari "kertas coretan dapur yang berantakan" + "suara cepat relawan" menjadi papan kebutuhan terstruktur yang langsung memecahkan ketimpangan stok antara Posko A dan Posko B. |

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan & Model Keberlanjutan (Jujur untuk Sifat Krisis Episodik):** Karena krisis tidak terjadi setiap hari di satu RW yang sama, aplikasi tidak tepat dijual sebagai langganan bulanan warga RT. Model bisnis yang realistis adalah **Paket Kesiapsiagaan B2G/NGO/CSR Tahunan atau Bulanan per Klaster Wilayah** (dibeli oleh BPBD kabupaten/kota, PMI cabang, lembaga filantropi/amil zakat seperti BAZNAS/LAZ, atau program CSR tanggap bencana perusahaan) dalam status *standby* yang siap diaktifkan kapan saja oleh relawan lokal—**tanpa memotong sepersen pun nilai donasi warga**. Harga paket referensi per klaster kabupaten/mitra aktivasi: **`Rp 600.000 / aktivasi atau klaster siaga`** `[HIPOTESIS]`.
- **Unit Economics Jujur (Per 1 Aktivasi Krisis Lokal 7 Hari: 1 Posko Utama + 2 Posko Satelit melayani 300 jiwa = 350 foto struk/papan + 150 klip suara @ 15 detik + 60 panggilan ringkasan/pencocokan `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* VLM `Rp 3,52 / foto`; STT `Rp 24 / klip 15 detik`; LLM ringkasan `Rp 11,52 / panggilan`; WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI per Aktivasi:**
    - Foto VLM: `350 × Rp 3,52 = Rp 1.232`
    - Audio STT: `150 × Rp 24 = Rp 3.600`
    - LLM Ringkasan: `60 × Rp 11,52 = Rp 691,20` ≈ `Rp 691`
    - Total Inferensi AI = `1.232 + 3.600 + 691` = **`Rp 5.523 / aktivasi`** `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (Broadcast terarah kebutuhan defisit & laporan transparansi ke 100 donatur/koordinator × 7 hari):** `700 × Rp 320` = **`Rp 224.000 / aktivasi`** `[ASUMSI]`. *(Catatan: Biaya pesan dapat ditekan signifikan bila donatur mengakses tautan halaman publik berbasis web/QR daripada menerima broadcast WA berbayar tiap hari).*
  - **3. Biaya Hosting, DB & Backup Cloud (alokasi klaster/aktivasi):** **`Rp 35.000 / aktivasi`** `[ASUMSI]`.
  - **4. Biaya Operasional, Siaga & Pendampingan Relawan (Karang Taruna/PKK/Tagana):** **`Rp 100.000 / aktivasi`** `[ASUMSI]`.
  - **Total COGS Operasional per Aktivasi:** `Rp 5.523 + Rp 224.000 + Rp 35.000 + Rp 100.000` = **`Rp 364.523 / aktivasi`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(600.000 - 5.523) / 600.000` = **`99,08%`** *(sangat menyesatkan karena biaya broadcast WA jauh mendominasi saat krisis)*.
    - *Margin Kotor Operasional Sebenarnya:* `(600.000 - 364.523) / 600.000` = `235.477 / 600.000` = **`39,25%`** `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 2 (Tanpa Kelaparan) & SDG 3 (Kehidupan Sehat):** Memastikan kecukupan pangan layak serta memperhatikan kebutuhan gizi/kesehatan bayi dan lansia di posko pengungsian darurat `[TARGET]`.
  - **SDG 11 (Kota & Komunitas Berkelanjutan):** Memperkuat kapasitas respons swadaya masyarakat lokal dan mencegah pemborosan bantuan logistik pasca-kejadian (target awal pelatihan dan simulasi bersama 2–3 komunitas Karang Taruna/PMI kota pada tahun pertama) `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengangkat realitas lapangan yang sangat akrab bagi warga Indonesia saat membantu korban kebakaran/longsor: penumpukan mi instan, kelangkaan kebutuhan khusus bayi/lansia, dan relawan dapur yang tidak mungkin mengisi spreadsheet saat memasak. *Yang harus dibuktikan ke juri:* Temuan wawancara nyata dengan pengurus posko/relawan dapur umum (Tagana/PMI/PKK) mengenai barang apa yang paling sering berlebih dan kurang.
- **Inovasi & Kualitas Solusi (20%):** Memadukan input suara/papan tulis berfriksi rendah dengan mesin pencocokan surplus-defisit antar-posko terdekat dan papan kebutuhan publik bagi donatur. *Yang harus dibuktikan ke juri:* Alur kerja tidak menambah beban relawan di 48 jam pertama yang kacau.
- **Rancangan Implementasi AI (20%):** Tugas AI dibatasi pada ekstraksi media tak terstruktur dengan *reject-by-default* satuan ambigu, sedangkan kalkulasi porsi dan pencocokan radius dijalankan deterministik; kepatuhan privasi dijaga dengan meniadakan identitas pengungsi di sistem. *Yang harus dibuktikan ke juri:* Ketepatan baca papan tulis coretan spidol dan audio bising dapur.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Jujur mengakui sifat episodik bencana dengan model pembiayaan siaga B2G/NGO/CSR tanpa memotong dana donasi, dan transparan memperlihatkan dominasi biaya kanal WhatsApp dalam unit economics. *Yang harus dibuktikan ke juri:* Komitmen/minat lembaga kemanusiaan atau BPBD lokal untuk paket kesiapsiagaan.
- **Potensi Dampak Transformasional (15%):** Mengurangi bantuan mubazir dan mempercepat distribusi tepat sasaran ke kelompok rentan di posko darurat. *Yang harus dibuktikan ke juri:* Simulasi efisiensi pengurangan kelebihan stok pada skenario latihan tanggap darurat bersama relawan.
- **Kualitas Penyampaian & UX (10%):** Demo coretan papan tulis + pesan suara cepat sangat mudah dicerna dan memunculkan empati rasional di hadapan juri. *Yang harus dibuktikan ke juri:* Keterbacaan antarmuka publik donatur lewat QR di ponsel tanpa perlu instalasi aplikasi.
