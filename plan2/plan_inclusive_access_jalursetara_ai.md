# IA-02 — JalurSetara AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Inclusive Access

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Inclusive Access  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Inclusive Access](file:///d:/projects_vsssl/ARKAVIDIA/plan2/04_ide_inclusive_access.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**JalurSetara AI** — *Navigator Rute Bebas-Hambatan Terverifikasi Komunitas untuk Pengguna Kursi Roda & Mobilitas Terbatas di Transportasi Publik Indonesia*  
JalurSetara AI adalah kopilot perencanaan perjalanan dan pelaporan hambatan aksesibilitas mikro (trotoar terputus, lift stasiun mati, ramp curam, JPO hanya tangga, atau parkir liar di jalur pemandu) bagi pengguna kursi roda, pengguna kruk, dan lansia dengan alat bantu jalan di kota-kota Indonesia. Sistem memadukan **audit foto berbasis VLM yang dikalibrasi dengan kategorisasi tingkat hambatan**, **mesin perutean graf deterministik berbasis bobot hambatan (*barrier-weighted routing*)**, dan **verifikasi berlapis oleh komunitas serta operator transportasi** sebelum sebuah segmen rute dinyatakan aman dilalui secara mandiri.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Di kota-kota Indonesia seperti Jakarta, Bandung, dan Surabaya, aplikasi peta populer menampilkan rute pejalan kaki berdasarkan keberadaan jalan atau jalur transit secara umum, tetapi tidak memetakan apakah akses tersebut dapat dilewati kursi roda `[HIPOTESIS]`. Di lapangan, pengguna kursi roda kerap terhenti mendadak oleh selisih ketinggian trotoar (*curb*) tanpa landaian, tiang penghalang (*bollard*) yang terlalu sempit untuk lebar kursi roda, jembatan penyeberangan orang (JPO) tanpa lift/ramp, atau lift halte/stasiun yang rusak tanpa pengumuman waktu nyata `[HIPOTESIS]`.
- **Analisis 5-Whys:**
  1. *Mengapa pengguna kursi roda sering terjebak atau harus memutar jauh saat menggunakan transportasi publik dan trotoar kota?* Karena mereka baru mengetahui adanya tangga, ramp rusak, atau penghalang fisik setelah tiba di lokasi `[HIPOTESIS]`.
  2. *Mengapa informasi hambatan mikro tersebut tidak muncul di aplikasi peta standar?* Karena peta navigasi komersial dioptimalkan untuk lalu lintas kendaraan bermotor dan data jalan makro, bukan kondisi mikro trotoar atau status lift stasiun `[ASUMSI]`.
  3. *Mengapa pelaporan manual warga berbasis teks saja tidak cukup untuk membangun peta aksesibilitas?* Karena warga umum sering tidak memahami ukuran atau jenis hambatan yang kritis bagi kursi roda (misalnya mengira anak tangga 10 cm atau selokan terbuka "masih bisa dilewati") `[HIPOTESIS]`.
  4. *Mengapa solusi berbasis perangkat keras sensor pada kursi roda tidak realistis diadopsi luas?* Karena penambahan perangkat IoT/LiDAR menambah biaya, bobot, dan perawatan kursi roda (*Disability Dongle*), sementara masalah utamanya adalah informasi rute sebelum berangkat `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Tidak ada jembatan data terstruktur antara laporan visual warga/pengguna di lapangan dengan mesin perutean pejalan kaki yang menerjemahkan kondisi fisik menjadi rute yang jujur beserta tingkat ketidakpastiannya.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Pengguna Navigasi:* Mahasiswa atau pekerja pengguna kursi roda manual/elektrik berusia 19–40 tahun yang bepergian harian menggunakan KRL/TransJakarta/bus kota serta ojek daring ke titik jemput yang datar.
  - *Kontributor Pelapor:* Pengguna kursi roda, pendamping, relawan kota inklusif, atau petugas stasiun yang memotret kondisi hambatan di titik transit.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum dilakukan uji lapangan bersama komunitas. Rencana validasi: kolaborasi audit rute koridor contoh (misal koridor TransJakarta atau area kampus/stasiun Bandung) bersama organisasi penyandang disabilitas fisik (seperti PPDI/komunitas pengguna kursi roda lokal) untuk mengkalibrasi kategori hambatan.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik JalurSetara AI |
|---|---|---|---|
| **Google Maps (Mode Wheelchair Accessible)** | Peta global luas, gratis. | Cakupan atribut aksesibilitas stasiun/trotoar mikro di kota-kota Indonesia masih minim dan tidak melacak trotoar terblokir sementara atau lift mati lokal `[ASUMSI]`. | Memetakan hambatan mikro khas Indonesia (JPO bertangga, selokan tanpa penutup, parkir motor di trotoar) dengan status kesegaran (*freshness timestamp*). |
| **Bertanya di Grup Komunitas WhatsApp** | Informasi dari sesama pengguna kursi roda sangat akurat. | Tidak terindeks secara spasial; sulit dicari mendadak saat berada di jalan. | Mengubah foto laporan warga menjadi node status di graf peta sehingga bisa dicari per koridor. |
| **Audit Manual Dinas / NGO Setahun Sekali** | Data resmi dan terukur dengan meteran. | Cepat usang saat ada proyek galian kabel, banjir lokal, atau lift rusak mendadak. | Memungkinkan pembaruan kondisi lapangan harian berbasis foto terverifikasi komunitas. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:**
  - *Otomasi Persepsi Terbatas yang Jujur:* Pengguna atau relawan mengambil foto hambatan (misal ujung trotoar, tangga JPO, pintu lift). VLM mengklasifikasikan kategori hambatan terstruktur (Tangga Tanpa Ramp / Trotoar Terputus / Hambatan Sementara / Lift Rusak / Permukaan Rusak Berat) dan menghasilkan deskripsi singkat.
  - *Kendali Manusia & Reject-by-Default:* Sistem **tidak pernah** melabeli sebuah rute "ramah kursi roda sepenuhnya" hanya dari 1 foto atau data usang. Status segmen hanya berubah menjadi `TERVERIFIKASI KURSI RODA` setelah dikonfirmasi minimal dua laporan konsisten atau konfirmasi operator/moderator, dan rute yang datanya sudah kedaluwarsa (misal >30 hari) atau tidak lengkap ditandai eksplisit sebagai **`BELUM TERVERIFIKASI — PERLU KEWASPADAAN`**.
- **Anti-Disability Dongle:** Tidak ada sensor tambahan pada kursi roda, tidak ada klaim pengukuran sudut kemiringan ramp secara presisi dari kamera 2D tunggal (karena melanggar batas fisika optik tanpa objek kalibrasi referensi).

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Probabilistik:* `Gemini 3.8 Flash` membaca foto laporan untuk mengekstrak tipe hambatan, tingkat keparahan kategorikal (`BLOQUER_TOTAL`, `HAMBATAN_SEDANG`, `LANCAR`), serta mendeteksi apakah ada wajah/pelat nomor kendaraan agar diburamkan sebelum publikasi.
  - *Deterministik:* Mesin perutean graf berbasis **OpenStreetMap (OSM) + NetworkX / algoritma Dijkstra/A*** dengan bobot penalti kaku per node hambatan (`BLOQUER_TOTAL` = bobot tak terhingga / diblokir untuk profil kursi roda), serta mesin *TTL (Time-to-Live)* kedaluwarsa laporan (laporan hambatan sementara otomatis turun bobot kepercayaannya setelah 7 hari jika tidak dikonfirmasi ulang).
- **Data Flow Trace & UU PDP No. 27/2022:**
  1. Pelapor mengambil foto hambatan dan koordinat GPS via PWA.
  2. **Persetujuan (*Consent*) Subjek Data:** Sebelum unggahan pertama atau pengaktifan kamera/GPS, pelapor wajib menyetujui kotak persetujuan eksplisit (termasuk pemberitahuan pemrosesan citra oleh VLM cloud lintas negara) dan diimbau tidak memotret orang dari jarak dekat tanpa izin.
  3. Sebelum dikirim ke publik, pemburaman wajah/pelat nomor dijalankan; namun **pengakuan jujur:** jika foto mentah dikirim ke API cloud `Gemini 3.8 Flash` (**transfer data lintas negara**) untuk klasifikasi sebelum penyimpanan lokal, citra mentah meninggalkan perangkat menuju penyedia cloud kecuali deteksi kotak pembatas wajah/pelat dijalankan lebih dulu di klien. Pada desain JalurSetara AI, **pemburaman wajah/pelat dilakukan di browser klien (WASM/Canvas via MediaPipe Face Detection) sebelum foto dikirim ke VLM cloud** untuk menyelaraskan dengan prinsip minimasi data UU PDP No. 27/2022.
  4. Lokasi GPS pengguna saat mencari rute tidak disimpan permanen sebagai riwayat pelacakan individu (hanya koordinat laporan hambatan publik yang disimpan dengan ID pelapor anonim ter-hash; foto hambatan publik dan log laporan tetap tersimpan di server aplikasi, bukan *zero retention*).
- **Batas Teknis & Mode Kegagalan:**
  - *Batas Optik 2D (`AGENT.md` Seksi 4):* Kamera 2D tidak dapat mengukur kemiringan ramp (apakah memenuhi standar rasio 1:12 atau terlalu curam 1:6) atau lebar pasti celah *bollard* dalam milimeter tanpa penanda ukuran. Oleh karena itu VLM hanya memberi klasifikasi awal dan memunculkan **checklist konfirmasi 1-ketukan kepada pelapor** (*"Apakah kursi roda standar bisa lewat celah ini? Ya / Tidak / Ragu"*).
  - *Mode Kegagalan:* Laporan palsu/spam yang menutup jalur aman. *Mitigasi:* Sistem reputasi kontributor terverifikasi dan kewajiban persetujuan moderator untuk perubahan status permanen.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 3.8 Flash`: tarif promo s.d. 31 Desember 2026 `$0,75 / 1M input`, `$3,75 / 1M output`; tarif standar efektif 1 Januari 2027 `$1,50 / 1M input`, `$7,50 / 1M output` `[TERVERIFIKASI: Dokumentasi harga Google Gemini API, dicek 2026-12-01]`. Untuk kehati-hatian jangka panjang, unit economics dihitung memakai **tarif standar 2027**.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Unggah foto hambatan -> blur wajah di browser -> klasifikasi VLM JSON + checklist pelapor | **LIVE** | FastAPI + Gemini 3.8 Flash + Canvas Face Blur di browser + formulir konfirmasi 1-ketukan. |
| Perutean graf deterministik menghindari node terblokir (studi kasus koridor Bandung / Stasiun–Halte) | **LIVE** | Graf NetworkX + Leaflet/OSM dengan toggle "Mode Standar vs Mode Kursi Roda". |
| Data 15–20 titik hambatan historis di sekitar Bandung/Jakarta | **CACHE / DATASET STATIS** | Dipetakan manual sebagai data awal demonstrasi (diberi label jelas sebagai data contoh). |
| Integrasi API waktu nyata status lift PT KAI / TransJakarta | **SIMULASI / ROADMAP** | Status lift disimulasikan melalui panel admin operator tiruan. |
- **Daya Pikat Demo Panggung:** Juri melihat peta yang awalnya menampilkan rute "3 menit jalan kaki" melewati jembatan tangga, lalu ketika foto tangga diunggah langsung di panggung, graf seketika menghitung ulang rute aman datar beserta peringatan transparan bagian mana yang belum terverifikasi.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (B2G Operator Transit, Pemda & CSR Kota Inklusif):** Dinas Perhubungan/operator transportasi (TransJakarta, MRT, KAI Commuter, BRT daerah) dan pengelola kawasan komersial membayar lisensi dasbor pemetaan & pemantauan kerusakan fasilitas aksesibilitas berbasis koridor/pengguna aktif.
- **Unit Economics Jujur per Pengguna Aktif Ekuivalen per Bulan (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi aktivitas rata-rata per pengguna aktif/bulan: `20` unggahan/verifikasi foto hambatan (`2.000` input tokens termasuk citra + `400` output tokens via `Gemini 3.8 Flash` **tarif standar 2027** `$1,50/$7,50`); perutean graf berjalan deterministik di server tanpa biaya token LLM.
  - **Pendapatan B2G Ekuivalen:** **Rp 15.000 / pengguna aktif / bulan** `[ASUMSI: kontrak Rp 15.000.000/bulan per koridor/kota untuk kapasitas 1.000 pengguna aktif]`.
  - **Biaya Inferensi AI:**
    - Input VLM: `(20 × 2.000 / 1.000.000) × $1,50 × Rp 16.000` = **Rp 960**
    - Output VLM: `(20 × 400 / 1.000.000) × $7,50 × Rp 16.000` = **Rp 960**
    - **Subtotal Biaya Inferensi AI = Rp 1.920 / pengguna aktif / bulan**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - Server graf peta/tile & penyimpanan foto terkompresi: **Rp 3.000**
    - Insentif/operasional moderator verifikasi data komunitas: **Rp 3.500**
    - Dukungan teknis & administrasi pajak B2G: **Rp 1.500**
    - **Subtotal Biaya Non-AI = Rp 8.000 / pengguna aktif / bulan**
  - **Total COGS Riil = Rp 1.920 + Rp 8.000 = Rp 9.920**
  - **Margin Biaya AI saja:** `(15.000 - 1.920) / 15.000` = **87,2%**
  - **Margin Kotor Operasional Sebenarnya:** `(15.000 - 9.920) / 15.000` = **33,9%** (Rp 5.080/pengguna/bulan — realistis untuk platform peta B2G yang padat biaya moderasi manusia).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 11 (Kota dan Permukiman yang Inklusif, Aman, Tangguh, dan Berkelanjutan)**—khususnya Target 11.2 tentang akses transportasi aman bagi penyandang disabilitas dan lansia—serta **SDG 10**.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Mengangkat masalah klasik ruang publik Indonesia yang selama ini dijawab dengan foto seremonial, tetapi tanpa informasi operasional bagi pengguna kursi roda. *Yang perlu dibuktikan ke juri:* kesenjangan nyata peta komersial di koridor transit Indonesia.
- **Inovasi & Kualitas Solusi (20%):** Kombinasi blur privasi sisi klien + VLM kategorikal + graf deterministik dengan status kejujuran (`BELUM TERVERIFIKASI`). *Yang perlu dibuktikan:* mengapa sistem tidak mengklaim mengukur derajat kemiringan ramp dari foto.
- **Rancangan Implementasi AI (20%):** Jelas membedakan tugas persepsi VLM dari perutean Dijkstra/NetworkX dan batas TTL laporan. *Yang perlu dibuktikan:* ketahanan graf saat rute alternatif memang tidak ada (sistem jujur menyatakan jalan buntu, bukan memaksa lewat tangga).
- **Kelayakan Bisnis & Keberlanjutan (15%):** Posisi pembayar B2G yang realistis (operator transit/Pemda butuh data inventaris perbaikan trotoar dan lift rusak) dengan biaya moderasi manusia yang sudah dihitung ke dalam COGS.
- **Potensi Dampak Transformasional (15%):** Data agregat titik merah hambatan dapat langsung dipakai dinas PU/perhubungan sebagai prioritas perbaikan infrastruktur berbasis bukti.
- **Kualitas Penyampaian & UX (10%):** Peta interaktif kontras jelas dengan tombol besar di layar ponsel yang ramah kontrol motorik terbatas.
