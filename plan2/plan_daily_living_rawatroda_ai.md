# DL-04 — RawatRoda AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Daily Living

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Daily Living  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Daily Living](file:///d:/projects_vsssl/ARKAVIDIA/plan2/02_ide_daily_living.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**RawatRoda AI** — *"Pantau Jarak Servis Motor dari Foto Spedometer dan Periksa Kewajaran Nota Bengkel Agar Pekerja Jalanan Tidak Terjebak Mogok & Getok Harga."*

**Ringkasan:** RawatRoda AI adalah asisten perawatan preventif kendaraan harian dan verifikasi transparansi nota servis bengkel bagi pengemudi ojek daring (*ojol*), kurir logistik, dan pekerja lapangan di Indonesia. Tanpa memerlukan perangkat OBD/GPS tambahan, pengemudi cukup memotret angka odometer pada *speedometer* motor secara berkala (misalnya saat mengisi bensin) agar mesin deterministik menghitung jarak tempuh riil terhadap jadwal servis pabrikan (oli mesin, oli gardan, *V-belt*, kampas rem), serta dapat memotret estimasi/nota perbaikan bengkel tulisan tangan untuk mengecek item mana yang krusial bagi keselamatan berkendara dan membandingkan harganya dengan rentang harga suku cadang referensi pabrikan/OEM.

---

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Data BPS bersumber dari Korlantas Polri mencatat jumlah sepeda motor di Indonesia mencapai **139.450.013 unit pada tahun 2024** atau sekitar **83,8%** dari total 166.465.914 kendaraan bermotor nasional `[TERVERIFIKASI: BPS / Korlantas Polri, 2024 via statsindo.com]`. Di sektor pekerjaan lapangan, Kementerian Perhubungan mencatat akumulasi mitra pengemudi layanan transportasi/kurir daring menembus **lebih dari 7 juta akun terdaftar** (sementara estimasi asosiasi seperti ADOI/Garda serta studi berbasis Sakernas memperkirakan sekitar **2 juta hingga 4,2 juta pengemudi aktif**) `[TERVERIFIKASI: Kemenhub & estimasi asosiasi ADOI/Garda/Next Policy, 2024–2025 via detik.com & suaramuslim.net]`.
- **Friksi Harian Nyata:** Bagi pengemudi ojol dan kurir, sepeda motor adalah satu-satunya alat produksi; satu hari motor mogok atau turun mesin berarti hilangnya penghasilan harian sekaligus munculnya biaya perbaikan besar mendadak. Dalam praktik harian, pengemudi sering menempuh 80–150 km per hari sehingga pergantian oli atau *V-belt* datang setiap beberapa minggu, bukan setiap 2–3 bulan seperti pengguna biasa—namun mereka kerap lupa mencatat km terakhir. Masalah kedua yang sama menyakitkan terjadi saat motor bermasalah di jalan: mekanik bengkel pinggir jalan menyodorkan estimasi atau nota tulisan tangan berisi 5–8 komponen dengan harga yang sulit diverifikasi kewajarannya oleh pengemudi di bawah tekanan waktu.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa pengemudi ojol/kurir sering mengalami kerusakan motor mendadak berbiaya tinggi atau merasa dirugikan di bengkel umum?* Karena perawatan preventif terlewat dari ambang kilometer nyata dan terdapat ketimpangan informasi teknis saat menyetujui perbaikan bengkel.
  2. *Mengapa jadwal servis berbasis kilometer sering terlewat?* Karena pengingat kalender bulanan tidak cocok untuk jarak tempuh harian pengemudi yang sangat fluktuatif, dan stiker kertas ganti oli sering pudar atau hilang.
  3. *Mengapa pengemudi sulit menilai kewajaran nota bengkel sebelum membayar?* Karena nota bengkel umum ditulis tangan dengan istilah singkatan mekanik dan tanpa acuan harga suku cadang resmi/OEM di layar mereka.
  4. *Mengapa aplikasi catatan servis kendaraan yang sudah ada jarang dipakai pengemudi lapangan?* Karena mengetik angka odometer 5–6 digit dan memilih jenis suku cadang secara manual di tengah jam narik terasa merepotkan.
  5. *Akar Masalah Sistemik:* Ketiadaan pencatat odometer nol-ketik (*photo-first*) yang terhubung dengan referensi interval servis pabrikan dan transparansi harga suku cadang untuk melindungi alat produksi pekerja harian `[HIPOTESIS]`.

---

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Mas Hendra (32 tahun, Pengemudi Ojol & Kurir Paket di Bandung) `[HIPOTESIS]`:** Mengendarai motor matic 125cc rata-rata 110 km/hari. Pernah mengalami *V-belt* putus di tengah pengantaran karena lupa kapan terakhir ganti, lalu terpaksa membayar perbaikan darurat Rp 480.000 di bengkel pinggir jalan tanpa tahu rincian harga komponennya.
- **Persona Hipotesis 2 — Mbak Rina (28 tahun, Sales Lapangan di Surabaya) `[HIPOTESIS]`:** Mengandalkan motor harian ke banyak toko dan tidak paham komponen teknis motor sehingga kerap langsung menyetujui semua saran ganti komponen dari mekanik.

| Aspek Perbandingan | Alternatif Non-AI: Stiker Ganti Oli di Dashboard / Grup WA Driver | Alternatif Eksisting: Aplikasi Bengkel Resmi (AHASS/Yamaha) | **RawatRoda AI** |
|---|---|---|---|
| **Pelacakan Kilometer Nyata** | Mengingat angka di stiker kertas kecil (mudah lepas/luntur) | Hanya mencatat saat servis di bengkel resmi; buta pemakaian harian antar-servis | Foto speedometer kapan saja (misal saat antre SPBU) -> hitung otomatis laju km/hari |
| **Pemantauan Bengkel Umum / Non-Resmi** | Bertanya di grup WA sesama driver (sering lambat saat darurat) | Aplikasi merek tidak melayani atau mengecek nota bengkel pinggir jalan | Membaca nota tulisan tangan/struk bengkel umum & membandingkan harga acuan OEM/resmi |
| **Kelebihan Alternatif vs RawatRoda** | Tanya sesama driver di pangkalan membangun solidaritas dan rekomendasi bengkel jujur lokal | Bengkel resmi memiliki riwayat garansi dan suku cadang terjamin asli | RawatRoda AI tidak memvalidasi keaslian fisik komponen (*KW vs asli*), hanya membantu transparansi harga & jadwal |

---

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Foto Odometer (`1 klik`):** Saat mengisi BBM, pengemudi memfoto angka kilometer pada *speedometer* (pengenalan angka terkonfirmasi 1-ketuk).
  2. **Kalkulator Interval Pabrikan & Peringatan Dini:** Mesin deterministik menghitung estimasi tanggal jatuh tempo servis berikutnya berdasar rata-rata km/hari nyata (misal: *"Oli mesin sisa ~320 km atau ±3 hari lagi; kampas rem belakang perlu dicek saat servis berikutnya"*).
  3. **Cek Nota / Estimasi Bengkel:** Sebelum menyetujui perbaikan besar atau saat menerima nota tulisan tangan, pengguna memotret daftar item dan harga. AI mengekstrak nama suku cadang dan biaya, lalu sistem menandai tiga kategori secara objektif: (a) komponen terkait keselamatan langsung (rem, ban, rantai), (b) komponen perawatan rutin vs opsional, dan (c) perbandingan harga dengan rentang referensi pasar resmi/OEM terkurasi (jika data part tersedia di katalog).
- **Prinsip HCAI:**
  - *Bukan Mekanik & Reject-by-Default:* Sistem **dilarang** mendiagnosis kerusakan mesin internal hanya dari foto luar atau mengizinkan motor tetap dipakai saat ada gejala keselamatan kritis. Jika pengguna melaporkan rem blong, bau bensin bocor, atau getaran stang parah, sistem wajib **menolak** kalkulasi jadwal lanjutan dan menyarankan berhenti serta inspeksi mekanik langsung.
  - *Anti-Fitnah Bengkel:* Saat membandingkan nota, sistem **tidak menuduh bengkel menipu**, melainkan menampilkan secara netral: *"Harga acuan suku cadang resmi berkisar Rp X–Y (belum termasuk jasa bongkar pasang dan variasi lokasi)."* Keputusan tawar-menawar atau pindah bengkel tetap berada di tangan pengemudi.

---

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik (Vision AI):** `Google Gemini 2.5 Flash-Lite` mengekstrak angka `odometer_km` (integer) dari layar LCD/analog speedometer serta mengekstrak daftar `part_name`, `qty`, `unit_price_idr`, `labor_fee_idr` dari foto nota bengkel ke skema **Pydantic v2**.
  - **Deterministik (Murni Non-LLM):**
    - **Maintenance Scheduler:** Mencocokkan selisih kilometer (`curr_km - last_service_km`) terhadap tabel interval resmi beberapa model motor populer Indonesia (misal tipe matic 110–160cc & bebek).
    - **Reference Price Comparator:** Mencocokkan nama komponen yang dinormalisasi terhadap basis data rentang harga suku cadang resmi/OEM yang dikurasi tim (beserta tanggal pembaruan harga katalog). Jika komponen tidak ditemukan di basis data terkurasi, sistem wajib menulis **"Harga referensi belum tersedia di katalog"** (bukan mengarang angka dari LLM!).
- **Data Flow Trace (UU PDP No. 27/2022):**
  1. Foto speedometer atau foto nota bengkel dikirim dari PWA melalui HTTPS ke server FastAPI.
  2. Jika foto nota memuat nama/nomor telepon bengkel atau pelat nomor kendaraan pada header nota, sistem menyediakan kotak potong cepat (*quick-crop*) di klien agar pengguna cukup memfoto bagian rincian barang dan harga.
  3. Gambar dikirim ke **Google Gemini 2.5 Flash-Lite** (transfer lintas negara ke server Google; memerlukan persetujuan pengguna sesuai UU PDP No. 27/2022).
  4. Foto mentah dihapus setelah angka odometer/nota dikonfirmasi pengguna; yang disimpan hanya log angka km, tipe motor, tanggal servis, dan kategori komponen.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Kompresi & unggah foto di jaringan seluler (350–650 ms) + Inferensi Gemini 2.5 Flash-Lite (750–1.300 ms) + Pencocokan katalog/interval deterministik & render kartu UI (50–100 ms; tanpa tahap STT/TTS) = **~1.150 – 2.050 ms (p50 ~1.500 ms; p95 ~2.000 ms)** `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Tulisan tangan mekanik sangat coret/singkatan lokal* (misal `"kmp blk"`, `"vb"`, `"slp"`) `[BELUM DIUJI pada beragam nota bengkel umum]` -> Mitigasi: konfirmasi 1-ketuk/edit item oleh pengguna sebelum pencocokan harga, dan status "Tidak yakin terbaca — mohon klarifikasi item" bila keyakinan ekstraksi rendah.
  - *Odometer digital pudar (sunburn) atau kabel speedometer putus:* Jika kabel putus, angka km berhenti bertambah; sistem mendeteksi jika dua foto berjarak >7 hari memiliki angka km identik lalu menyarankan input estimasi jarak harian sementara dan perbaikan kabel.

---

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Mobile Scan Odometer & Hitung Interval Servis** | **Live** | Pemotretan langsung foto dashboard speedometer nyata & kalkulasi sisa km terhadap tabel 5 model motor populer Indonesia. |
| **Scan Nota Bengkel + Pencocokan Harga Referensi** | **Live** | Ekstraksi item nota tulisan tangan/struk via `Gemini 2.5 Flash-Lite` dan pencocokan ke database harga referensi terkurasi lokal (SQLite/Postgres). |
| **Safety Guardrail Gejala Kritis** | **Live** | Alur penolakan otomatis jika dipilih gejala rem blong / kebocoran bahan bakar. |
| **Pengingat WhatsApp Utility Otomatis** | **Simulasi** | Notifikasi H-200 km menuju servis ditampilkan melalui simulator webhook WhatsApp di UI (karena integrasi Meta Business verification membutuhkan waktu >24 jam). |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Katalog referensi suku cadang dan kalkulator interval km tersimpan lokal di PWA; tersedia input km manual instan bila kamera/API mengalami latensi jaringan aula. |

- **Daya Pikat Demo Panggung:** Mengundang juri menguji 2 foto nyata: (1) foto *speedometer* motor matic untuk melihat sisa km menuju ganti oli dan *V-belt*, lalu (2) foto nota bengkel tulisan tangan dengan satu item *overpriced* (misal kampas rem ditagih 2,5× harga acuan resmi) sehingga layar langsung menyorot selisih harga secara objektif tanpa menyudutkan bengkel.

---

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium Pengemudi:* Gratis pelacakan odometer dan 2 kali cek nota/bulan. Paket **RawatRoda Mitra (Rp 15.000/bulan)** untuk cek nota tak terbatas, pengingat WhatsApp H-200 km (maks 4 pesan/bulan), dan rekap riwayat servis untuk menjaga nilai jual kembali motor.
  - *B2B Armada Kurir / Kemitraan Koperasi Driver / Bengkel Terverifikasi:* Paket armada **Rp 10.000/unit/bulan** untuk perusahaan logistik *last-mile* atau koperasi komunitas ojol, serta direktori bengkel transparan tanpa komisi tersembunyi (*listing* terverifikasi).
- **Unit Economics Jujur (Paket Rp 15.000/bulan, 10 foto/bulan + 4 pengingat WA Utility/bulan, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:* 10 sesi foto (`Gemini 2.5 Flash-Lite`, ~2.000 input + 450 output token): per sesi `(0,002 × $0,10 + 0,00045 × $0,40) × Rp 18.400` = **Rp 6,99/sesi** × 10 = **Rp 69,90/pengguna/bulan** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(15.000 - 69,90) / 15.000` = **99,5%**.
  - *Biaya Kanal WhatsApp Resmi (Komponen Terbesar):* 4 pesan template *Utility* × `$0,02775` (termasuk PPN 11%) × Rp 18.400 = `4 × Rp 510,60` = **Rp 2.042,40/pengguna/bulan** `[TERVERIFIKASI acuan tarif Meta +62 per 2026-12-01]`.
  - *Biaya Hosting, Payment, Kepatuhan & Kurasi Katalog Part:* Hosting/DB **Rp 2.000** + *fee payment gateway* (2%) **Rp 300** + pembaruan data harga suku cadang, kepatuhan privasi UU PDP No. 27/2022 & dukungan **Rp 1.200** = **Rp 3.500/pengguna/bulan** `[ASUMSI]`.
  - *Total Biaya Non-AI:* `Rp 2.042,40 + Rp 3.500` = **Rp 5.542,40/bulan**.
  - *Total COGS Sebelum CAC:* `Rp 69,90 + Rp 5.542,40` = **Rp 5.612,30/pengguna/bulan**.
  - *Margin Kotor Riil Sebelum CAC:* `(15.000 - 5.612,30) / 15.000` = **62,6%** `[ASUMSI]`. *(Catatan jujur: biaya notifikasi WhatsApp saja ~29× lebih mahal daripada biaya inferensi AI; selain itu margin bersih aktual masih menghadapi risiko CAC, sensitivitas harga/churn pekerja gig pada paket Rp 15.000/bulan, serta subsidi pengguna paket gratis — sehingga saluran B2B koperasi/armada kurir dan opsi pengingat PWA non-WA perlu diprioritaskan).*
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 8 (Pekerjaan Layak dan Pertumbuhan Ekonomi)** dengan menjaga stabilitas penghasilan harian pekerja gig/informal dan **SDG 12** melalui perpanjangan umur pakai komponen kendaraan bermotor.

---

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menyasar risiko kehilangan nafkah harian jutaan pengendara motor pekerja lapangan akibat kerusakan tak terduga dan asimetri informasi harga bengkel. *Yang harus dibuktikan ke juri:* Validasi langsung dengan 5–10 pengemudi ojol/kurir di Bandung mengenai masalah terbesar mereka saat servis motor di jalan.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan pembacaan odometer tanpa perangkat keras dengan audit kewajaran nota bengkel yang anti-fitnah dan berbasis katalog terkurasi. *Yang harus dibuktikan:* Mekanisme penanganan singkatan mekanik bengkel umum Indonesia.
- **Rancangan Implementasi AI (20%):** Memisahkan tugas OCR Vision dari basis data katalog harga referensi yang dikurasi manusia agar AI tidak mengarang harga suku cadang. *Yang harus dibuktikan:* Uji akurasi pembacaan tulisan tangan nota bengkel dan angka odometer pada berbagai kondisi layar motor.
- **Kelayakan Bisnis (15%):** Transparansi tinggi terhadap beban biaya pesan WhatsApp vs PWA serta potensi B2B armada logistik/koperasi ojol. *Yang harus dibuktikan:* Daya bayar pengemudi Rp 15.000/bulan atau kecocokan model B2B2C melalui koperasi/aplikator.
- **Potensi Dampak (15%):** Mencegah biaya perbaikan darurat besar (*turun mesin*) yang sering menjebak pekerja lapangan ke pinjaman daring berbunga tinggi. *Yang harus dibuktikan:* Estimasi keterkaitan servis tepat waktu terhadap pencegahan kerusakan berat berdasarkan manual pabrikan.
- **Penyampaian & UX (10%):** Desain tombol besar berkontras tinggi yang mudah dibaca pengemudi di luar ruangan di bawah terik matahari. *Yang harus dibuktikan:* Kecepatan proses foto-ke-hasil di bawah 5 detik saat digunakan sambil berhenti di SPBU.
