# CI-03 — PantauFasum AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Community Impact

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Community Impact  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Community Impact](file:///d:/projects_vsssl/ARKAVIDIA/plan2/06_ide_community_impact.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **PantauFasum AI**
- **Tagline:** *Triase Bukti Terstruktur, Penggabungan Laporan Duplikat & Rute Kewenangan Kerusakan Fasilitas Umum Komunitas*
- **Ringkasan:** **PantauFasum AI** adalah sistem pelaporan dan triase kerusakan infrastruktur lingkungan sehari-hari (jalan berlubang, tiang/kabel listrik menjuntai, lampu penerangan jalan mati, saluran drainase tersumbat) yang mengubah keluhan foto tidak terstruktur warga di grup obrolan menjadi **Dossier Bukti Terstruktur** siap tindak lanjut. Warga mengunggah foto dan lokasi; model visi mengklasifikasikan jenis kerusakan, mengecek indikator risiko keselamatan mendesak (misal kabel terkelupas dekat genangan air), dan menggabungkan puluhan laporan foto warga di titik koordinat berdekatan menjadi satu tiket berdukungan kolektif (*spatial-visual deduplication*). Dengan kendali penuh pengurus RT/RW atau koordinator warga (*Human-in-the-Loop*), sistem memetakan apakah masalah dapat ditangani secara swadaya kerja bakti RT atau harus dieskalasi ke instansi berwenang yang tepat (Dinas Bina Marga, PLN, PDAM, atau portal SP4N-LAPOR!/Musrenbang kelurahan), setelah lebih dahulu menyamarkan wajah dan pelat nomor kendaraan yang tidak relevan.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Di luar situasi darurat bencana besar, kualitas hidup sehari-hari masyarakat Indonesia sangat dipengaruhi kondisi infrastruktur lingkungan sekitar: jalan berlubang, drainase mampet yang memicu genangan lokal, hingga kabel semrawut dan lampu jalan padam. Keluhan warga terkait layanan publik dan infrastruktur rutin muncul dalam ribuan pengaduan nasional—sebagai gambaran umum lanskap maladministrasi pelayanan publik, Ombudsman RI mencatat 10.846 laporan masyarakat sepanjang tahun 2024 `[TERVERIFIKASI: Laporan Tahunan Ombudsman RI, 2024]`, sementara kanal aduan resmi pemerintah (seperti SP4N-LAPOR! atau aplikasi daerah) kerap dipenuhi keluhan berulang yang tidak seragam formatnya `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa kerusakan fasilitas umum di tingkat gang/kelurahan sering berbulan-bulan tidak tertangani meski warga sering memotonya?* Karena laporan warga tersebar sporadis di grup WhatsApp RT/RW atau kolom komentar media sosial tanpa menjadi berkas usulan atau tiket kerja yang jelas.
  2. *Mengapa laporan di grup WhatsApp atau media sosial tidak otomatis ditindaklanjuti instansi terkait?* Karena isinya tidak terstruktur (tidak ada koordinat presisi, tidak jelas masuk wewenang PLN, PDAM, Dinas PU, atau swadaya warga) dan satu lubang jalan yang sama bisa dikirim 15 kali secara terpisah sehingga membanjiri admin kelurahan.
  3. *Mengapa warga enggan mengisi formulir portal aduan resmi pemerintah atau menyusun berkas usulan Musrenbang?* Karena formulir birokrasi terasa kaku, mengharuskan warga memilih kategori dinas teknis yang tidak mereka pahami, serta tidak memberi umpan balik status yang jelas.
  4. *Mengapa pengurus RT/RW kesulitan memilah mana yang bisa diselesaikan kerja bakti minggu depan vs mana yang mendesak untuk dinas?* Karena tidak ada pemeringkatan risiko keselamatan dan ringkasan bukti kolektif yang meyakinkan untuk dibawa ke rapat kelurahan/Musrenbang.
  5. *Akar Masalah Sistemik:* Terputusnya rantai antara observasi warga yang kasual (*unstructured photo/chat*) dengan format bukti terstruktur, terdeduplikasi, dan tepat kewenangan yang dibutuhkan pengurus lokal maupun pemda `[HIPOTESIS]`.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Koordinator Warga / Pengurus RW):** *Bapak Agus (45 tahun, Ketua RW 05 di kawasan padat pinggiran kota — Persona Hipotesis)*, menerima keluhan foto lubang jalan dan lampu mati setiap minggu dari warga, namun sering bingung mengklasifikasikan batas jalan lingkungan vs jalan kota saat menyusun daftar usulan Musrenbang kelurahan.
- **Persona Hipotesis 2 (Warga Pelapor):** *Mbak Tari (29 tahun, pekerja komuter pengguna motor — Persona Hipotesis)*, sering melewati jalan berlubang dan kabel menjuntai saat pulang malam, ingin melapor secara mudah tanpa takut nomor HP atau identitas pribadinya tersebar.

| Dimensi Evaluasi | Grup WhatsApp RT/RW & Medsos (*Status Quo*) | Portal Aduan Resmi Pemda / SP4N-LAPOR! | Formulir Google Form Warga | **PantauFasum AI** (Triase & Deduplikasi Komunitas) |
|---|---|---|---|---|
| **Kemudahan Input Warga** | Sangat mudah, tapi pesan cepat tenggelam `[HIPOTESIS]`. | Menengah-sulit; banyak kolom wajib & pilihan dinas teknis. | Mudah, tapi foto tidak dianalisis atau dideduplikasi. | Foto + pin lokasi -> sistem menyusun draf kategori & rute kewenangan otomatis `[TARGET]`. |
| **Deduplikasi Laporan Ganda** | Tidak ada; 20 warga foto lubang yang sama = 20 pesan terpisah. | Sering menghasilkan tiket terpisah jika titik/kata kunci berbeda. | Tidak ada; baris spreadsheet menumpuk. | Pengelompokan spasial radius 30m + verifikasi kesamaan objek menjadi 1 tiket dengan jumlah dukungan warga `[TARGET]`. |
| **Pemisahan Swadaya vs Eskalasi Dinas** | Sering terjadi saling lempar ("Ini urusan RW atau PU?"). | Hanya meneruskan ke instansi pemerintah (tidak memfasilitasi kerja bakti lokal). | Manual oleh admin RW. | Mengarahkan perbaikan ringan ke papan kerja bakti RT, dan kerusakan berat/utilitas ke draf dossier instansi `[TARGET]`. |
| **Privasi Warga Pelapor & Sekitar** | Nomor HP & wajah pejalan kaki tersebar di grup/medsos. | Identitas pelapor tercatat di sistem resmi; foto sering diunggah apa adanya. | Foto mentah tersimpan di Drive tanpa penyamaran. | Penyamaran wajah/pelat nomor otomatis di awal alur + nama pelapor disamarkan pada ringkasan publik `[TARGET]`. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi penyusunan dossier (klasifikasi aset rusak, indikasi bahaya keselamatan, pemetaan kewenangan awal, serta pengelompokan laporan duplikat), sementara **pengurus RT/RW bertindak sebagai kurator verifikasi** sebelum laporan disahkan menjadi aksi kerja bakti atau berkas pengajuan resmi ke kelurahan/dinas.
- **Human-in-the-Loop & Reject-by-Default:**
  - Jika foto terlalu gelap (misal memotret tiang lampu mati di malam hari tanpa penerangan cukup sehingga objek tidak jelas) atau tidak menunjukkan infrastruktur publik (misal sengketa tembok pribadi antar-tetangga), sistem **menolak menghasilkan draf tiket otomatis** dan meminta penandaan manual oleh pengguna atau pengurus.
  - Indikator urgensi tinggi (seperti *"Terlihat kabel menggantung rendah di atas jalan tergenang"*) tidak langsung memicu panggilan otomatis ke pemadam/PLN tanpa konfirmasi cepat pengurus/pelapor (*human confirmation*), melainkan memunculkan peringatan instan kepada pelapor agar **menjauhi lokasi demi keselamatan** serta menampilkan nomor darurat resmi yang dapat ditekan langsung oleh manusia (misal PLN 123).
- **Bukan Alat Pengawas Sipil / Peradilan Jalanan:** Sistem dilarang memotret atau memproses pelanggaran pribadi warga (misal memotret tetangga parkir sembarangan untuk dipermalukan); fokus sistem terbatas pada **kerusakan fisik fasilitas umum**.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat:** Warga mengambil foto kerusakan fasum dan mengizinkan koordinat lokasi (GPS perangkat atau geser pin peta manual).
  2. **Titik Pemrosesan Pertama (Client-Side Blurring):** Sebelum foto meninggalkan browser PWA, modul visi ringan di perangkat klien (MediaPipe/TensorFlow.js atau kanvas penyamaran) berupaya mendeteksi dan memburamkan area wajah manusia serta memberi alat kuas cepat kepada warga untuk menutupi pelat nomor/papan nama rumah. **Kejujuran Teknis:** Deteksi sisi klien dapat melewatkan wajah kecil/menyamping atau pelat nomor yang buram/miring; oleh karena itu, sisa piksel gambar setelah filter tetap dikirim via TLS ke **backend server** dan **API VLM eksternal** (tidak sepenuhnya bebas risiko kebocoran visual sebelum ditinjau pengurus).
  3. **Pengelompokan & Pengolahan Server:** Backend menjalankan deduplikasi spasial deterministik (jarak Haversine ≤ 30 meter dan kategori aset sama), lalu memanggil API VLM untuk mendeskripsikan kondisi kerusakan, indikasi risiko keselamatan, dan rekomendasi draf kewenangan.
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (VLM):* Mengenali jenis infrastruktur (lubang aspal, tutup gorong-gorong hilang, tiang miring, kabel putus), mengidentifikasi bahaya visual (dekat genangan/anak-anak/tikungan), dan menyusun paragraf draf deskripsi formal.
  - *Deterministik (GIS & Mesin Aturan):* Perhitungan jarak Haversine antar-tiket, penghitung jumlah pelapor unik (*upvote* bukti), pemetaan batas wilayah administratif RT/RW/Kelurahan (GeoJSON lokal), dan aturan rute kewenangan (`kabel_listrik` -> PLN, `jalan_lingkungan_gang` -> Swadaya RT/Kelurahan, `jalan_arteri` -> Dinas Bina Marga).
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: pengumpulan koordinat dibatasi hanya pada titik kerusakan fasum (bukan pelacakan lokasi latar belakang pelapor), data pelapor menggunakan ID terpseudonimisasi saat ditampilkan ke sesama warga, dan persetujuan eksplisit mencakup pengiriman citra ke API cloud lintas negara (jika penyedia VLM di luar Indonesia, tunduk pada ketentuan Pasal 56 UU PDP). Foto mentah asli yang belum di-masking tidak disimpan permanen (hanya versi ter-masking yang lolos verifikasi pengurus yang diarsipkan pada dossier tiket hingga 12 bulan untuk bahan Musrenbang).
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Atribusi Kewenangan:* AI mengira jalan lingkungan sebagai jalan kota atau sebaliknya -> Mitigasi: Penentuan akhir tetap merujuk batas GeoJSON jalan lokal dan verifikasi pengurus RW sebelum dikirim.
  - *Mode Kegagalan 2 — Estimasi Ukuran Lubang Meleset dari Foto 2D:* Tanpa objek referensi, lubang 20 cm bisa tampak seperti 1 meter akibat sudut kamera dekat -> Mitigasi: Sistem **tidak mengklaim ukuran sentimeter pasti** kecuali pelapor mengaktifkan mode perbandingan sederhana atau mengisi perkiraan rentang manual ("seukuran ban motor / lebih besar").
  - *Mode Kegagalan 3 — Penyalahgunaan Laporan Palsu / Spam:* Satu pihak mengirim banyak foto untuk menjatuhkan citra pengurus -> Mitigasi: Deduplikasi mengunci 1 akun = 1 dukungan per titik; tiket baru publik muncul setelah moderasi pengurus RW.
  - *Rencana Evaluasi:* Uji coba dengan minimal 200 foto fasum jalanan/lingkungan Indonesia di berbagai kondisi pencahayaan (siang terik, hujan mendung, malam lampu jalan) guna mengukur akurasi klasifikasi kategori aset dan tingkat keberhasilan penyamaran wajah/pelat nomor.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark memakai VLM kelas ringan (seperti seri *Gemini Flash* / *GPT-4o-mini*) + pustaka spasial deterministik; **nama model spesifik dan tarif API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**.

## 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Client-Side Face Blur + Ekstraksi Dossier VLM & Peringatan Bahaya** | **LIVE** | Unggah foto fasum nyata via web app; browser melakukan deteksi wajah/kuas manual lalu VLM mengekstrak jenis kerusakan, bahaya keselamatan, dan draf surat/tiket formal. |
| **Deduplikasi Spasial (Haversine) + Papan Triase Swadaya vs Dinas** | **LIVE** | Backend menghitung jarak 2 laporan yang berdekatan (<30 m), menggabungkannya menjadi 1 tiket berdukungan "2 Warga", dan menampilkannya di peta kelurahan (Leaflet/OpenStreetMap). |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Peta menggunakan *tile* OpenStreetMap ter-cache lokal wilayah Bandung + 6 skenario foto fasum pra-ekstrak untuk menjamin demo penggabungan duplikat dan alur persetujuan RW berjalan lancar tanpa internet. |
| **Kirim Otomatis ke API Portal Pemda / SP4N-LAPOR!** | **SIMULASI (Ekspor Dossier PDF/Teks Terstruktur)** | Portal pemerintah umumnya tidak menyediakan API tulis terbuka untuk pihak ketiga; sistem menghasilkan berkas PDF dossier siap salin-tempel atau ekspor untuk operator kelurahan. |
| **Daya Pikat Demo Panggung** | Sangat Relatable | Dua presenter dari sudut ruangan memotret objek kerusakan contoh di lokasi koordinat simulasi yang sama; juri melihat dua laporan acak otomatis bergabung menjadi 1 Dossier Musrenbang lengkap dengan tombol aksi PLN/Kerja Bakti. |

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2G Langganan Pemerintah Daerah / Kelurahan / Kecamatan** (mendukung transformasi smart city akar rumput & persiapan bahan Musrenbang digital) serta **Kemitraan CSR Perusahaan Utilitas / Infrastruktur**. Harga paket per kelurahan (mencakup 10–15 RW): **`Rp 300.000 / kelurahan / bulan`** `[HIPOTESIS]`.
- **Unit Economics Jujur (Skala 1 Kelurahan = 300 laporan foto masuk/bln -> setelah deduplikasi menjadi 120 tiket unik terverifikasi/bln `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* VLM `Rp 3,52 / foto`; deduplikasi/vektor tambahan `Rp 0,50 / laporan` (`300 × Rp 0,50 = Rp 150`); WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI:** `(300 × Rp 3,52) + Rp 150` = `Rp 1.056 + Rp 150` = **`Rp 1.206 / kelurahan / bulan`** `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (2 pembaruan status WA per tiket unik: diterima & ditindaklanjuti):** `120 tiket × 2 × Rp 320` = `240 × Rp 320` = **`Rp 76.800 / kelurahan / bulan`** `[ASUMSI]`.
  - **3. Biaya Hosting, Peta & Penyimpanan Foto Ter-masking:** **`Rp 30.000 / kelurahan / bulan`** `[ASUMSI]`.
  - **4. Biaya Operasional, Moderasi & Pemeliharaan Data Batas Wilayah:** **`Rp 75.000 / kelurahan / bulan`** `[ASUMSI]`.
  - **Total COGS Operasional:** `Rp 1.206 + Rp 76.800 + Rp 30.000 + Rp 75.000` = **`Rp 183.006 / kelurahan / bulan`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(300.000 - 1.206) / 300.000` = **`99,60%`** *(mengabaikan biaya pesan warga & ops)*.
    - *Margin Kotor Operasional Sebenarnya:* `(300.000 - 183.006) / 300.000` = `116.994 / 300.000` = **`39,00%`** (`38,998%`) `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 11 (Kota & Komunitas Berkelanjutan):** Mempercepat identifikasi bahaya fisik jalan dan drainase serta menyalurkan gotong royong swadaya warga tepat sasaran `[TARGET]`.
  - **SDG 9 (Industri, Inovasi & Infrastruktur):** Menyediakan data bukti infrastruktur tingkat mikro untuk perencanaan Musrenbang berbasis bukti di tingkat kelurahan (target awal 3–5 kelurahan percontohan di satu kota pada tahun pertama) `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengangkat problem klasik laporan warga di Indonesia yang duplikatif, emosional, dan tersesat antar-kewenangan, bukan sekadar membuat formulir aduan ulang. *Yang harus dibuktikan ke juri:* Contoh nyata kekacauan pelaporan di grup warga/Musrenbang dan kebutuhan format dari pihak kelurahan/dinas.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan deduplikasi spasial-visual dengan triase dua jalur (Swadaya RT vs Eskalasi Dinas) sehingga menumbuhkan kemandirian warga sekaligus memperbaiki kualitas laporan ke pemerintah. *Yang harus dibuktikan ke juri:* Efektivitas deduplikasi agar laporan di sudut jalan yang sama tetap tergabung meski difoto dari arah berbeda.
- **Rancangan Implementasi AI (20%):** Memadukan penyamaran wajah sisi klien, Haversine GIS deterministik, dan VLM berstruktur + jalur *reject-by-default* untuk foto gelap/sengketa pribadi. *Yang harus dibuktikan ke juri:* Ketepatan peringatan keselamatan (misal genangan + kabel) serta batas penyamaran PII pada foto nyata.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Mengakui tingginya porsi biaya notifikasi WhatsApp vs biaya AI, dan menyasar anggaran kelurahan/CSR utilitas sebagai pembayar rasional. *Yang harus dibuktikan ke juri:* Skema adopsi tanpa membebani warga pelapor.
- **Potensi Dampak Transformasional (15%):** Mengubah keluhan pasif warga menjadi modal data Musrenbang dan prioritas keselamatan lingkungan harian. *Yang harus dibuktikan ke juri:* Penghematan waktu rekap keluhan bagi pengurus RW.
- **Kualitas Penyampaian & UX (10%):** Demo langsung penggabungan 2 laporan warga di panggung dan pemburaman wajah langsung mudah divisualisasikan. *Yang harus dibuktikan ke juri:* Kesiapan mode peta luring dan kejelasan informasi status tiket bagi warga awam.
