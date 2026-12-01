# IA-05 — Pijar3T AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Inclusive Access

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Inclusive Access  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Inclusive Access](file:///d:/projects_vsssl/ARKAVIDIA/plan2/04_ide_inclusive_access.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**Pijar3T AI** — *Kios Balai Desa Luring-Utama & Jembatan SMS 2G untuk Akses Hak Layanan Publik, Beasiswa Inklusif, dan Pengaduan Warga Daerah 3T*  
Pijar3T AI adalah sistem akses informasi dan pelaporan layanan dasar bagi masyarakat di wilayah Tertinggal, Terdepan, dan Terluar (3T) yang belum terjangkau internet stabil atau tidak memiliki ponsel pintar pribadi. Mengandalkan arsitektur **Offline-First Edge Kiosk** di kantor desa/Posyandu/rumah kader yang dipadukan dengan **jembatan SMS 2G terkompresi**, sistem memungkinkan warga menanyakan syarat bantuan sosial (PKH/BPJS PBI), beasiswa pendidikan (KIP/afirmasi 3T), layanan akta kependudukan, serta mencatat keluhan layanan publik secara luring atau lewat SMS singkat, lalu menyinkronkan antrean berkas secara tertunda (*delay-tolerant sync*) saat operator desa memperoleh koneksi internet—dengan petugas desa sebagai pemverifikasi utama di dalam lingkaran keputusan.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Lokal:** Survei APJII dan BAKTI Kominfo di daerah tertinggal (2024) menunjukkan bahwa masih terdapat **17,4% penduduk wilayah 3T yang belum terhubung dengan internet**, dan secara keseluruhan wilayah 3T hanya mewakili **1,91%** dari total pengguna internet nasional `[TERVERIFIKASI: Survei APJII & BAKTI Kominfo Daerah Tertinggal, 2024]`. Di banyak pulau kecil dan pegunungan pedalaman (Nusa Tenggara Timur, Maluku, Papua, kepulauan perbatasan), koneksi 4G kerap terputus berhari-hari akibat cuaca atau keterbatasan listrik BTS, sementara sebagian keluarga lansia dan masyarakat adat masih menggunakan ponsel fitur (*feature phone* SMS/telepon) `[HIPOTESIS]`. Akibatnya, program layanan publik nasional yang mewajibkan portal web atau aplikasi seluler justru mengunci warga 3T dari informasi hak dasar mereka.
- **Analisis 5-Whys:**
  1. *Mengapa banyak warga di desa 3T tertinggal dalam mengakses beasiswa afirmatif, pembaruan bansos, atau rujukan layanan dasar?* Karena informasi syarat dan prosedur sering berubah di portal daring pusat tanpa pernah sampai dalam format yang bisa diakses di desa `[HIPOTESIS]`.
  2. *Mengapa warga 3T tidak mengakses langsung portal pemerintah dari rumah?* Karena 17,4% warga di wilayah 3T belum tersambung internet `[TERVERIFIKASI: APJII & BAKTI Kominfo, 2024]` dan sebagian besar penduduk tidak memiliki kuota stabil atau ponsel pintar memadai `[HIPOTESIS]`.
  3. *Mengapa solusi aplikasi AI mobile berbasis cloud (seperti aplikasi suara 4G di Jawa) gagal di desa 3T?* Karena pengunggahan audio/foto ke cloud gagal atau sangat mahal di jaringan 2G/EDGE yang putus-nyambung, dan mengasumsikan kepemilikan ponsel pintar pribadi `[HIPOTESIS]`.
  4. *Mengapa papan pengumuman fisik atau selebaran desa tidak menyelesaikan masalah?* Karena kebutuhan tiap keluarga spesifik (misal perbedaan syarat pindah domisili vs pengaktifan BPJS PBI nonaktif vs syarat KIP Kuliah daerah 3T), dan warga kerap ragu menanyakan detail ke kantor kecamatan yang berjarak berjam-jam perjalanan `[HIPOTESIS]`.
  5. *Akar Masalah Struktural:* Ketidakcocokan arsitektur layanan digital yang serba *always-online* terhadap realitas infrastruktur komunikasi terputus (*intermittent connectivity*) dan akses berbasis komunitas di wilayah 3T.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting
- **Target Pengguna Utama (`[PERSONA HIPOTESIS]`):**
  - *Warga Penerima Manfaat:* Petani, nelayan, atau orang tua siswa di desa kepulauan/pedalaman 3T (misal Kabupaten Sabu Raijua atau Kepulauan Tanimbar) yang memakai ponsel fitur 2G atau datang ke balai desa dengan berjalan kaki.
  - *Operator Komunitas (Human-in-the-Loop):* Sekretaris desa, kader PKK, atau guru desa yang mengoperasikan komputer/tablet kios luring di balai desa dan membawa perangkat ke titik sinyal (kantor kecamatan/hotspot BAKTI) 2–3 kali seminggu.
- **Rencana Validasi Komunitas (`AGENT.md` Seksi 10):** Belum pernah diuji lapangan di wilayah 3T. Rencana validasi: uji alur interaksi SMS dan kios luring bersama perangkat desa dan pendamping lokal (misal mitra relawan pendidikan/kesehatan di salah satu kabupaten 3T NTT atau Maluku) sebelum implementasi luas.
- **Perbandingan dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata | Nilai Tambah Spesifik Pijar3T AI |
|---|---|---|---|
| **Buku Panduan Cetak & Papan Pengumuman Desa** | Berjalan tanpa listrik dan tanpa internet. | Cepat kedaluwarsa saat aturan pusat berubah; sulit dicari untuk kasus keluarga yang spesifik. | Basis data pengetahuan terindeks lokal di SQLite/FTS5 dapat diperbarui sekali tarik saat sinkronisasi di titik hotspot, lalu dicari instan secara luring. |
| **Aplikasi Layanan Publik Berbasis Android 4G** | Antarmuka visual lengkap jika ada sinyal. | Tidak berfungsi di area kosong sinyal (*blank spot*) dan mengeksklusi pemilik ponsel 2G/tanpa ponsel pintar. | Berjalan penuh luring di kios desa + menerima kueri ringkas lewat SMS teks 160 karakter tanpa aplikasi smartphone. |
| **Perjalanan Fisik ke Kantor Kecamatan / Dinas Kabupaten** | Bisa bertanya langsung ke petugas. | Biaya transportasi perahu/ojek tinggi (bisa ratusan ribu rupiah sekali jalan) dan berisiko pulang tangan kosong karena kurang satu berkas `[HIPOTESIS]`. | Memeriksa kelengkapan syarat berkas dan status antrean di desa sebelum warga mengeluarkan ongkos perjalanan jauh. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control (Arsitektur Dua Kecepatan: Instan Luring + Sinkron Tertunda):**
  - *Jalur Instan Luring (0 ms ketergantungan internet):* Kios desa menyimpan indeks peraturan layanan dasar, daftar periksa dokumen, dan templat pengaduan resmi secara luring (pencarian hibrid lokal: SQLite FTS5 + embedding ringan lokal/BM25). Saat warga mengirim **SMS terstruktur atau bebas ringkas** (atau bertanya langsung ke operator kios), sistem mencocokkan pertanyaan dengan dokumen terkurasi yang sudah ditinjau petugas daerah dan mengembalikan jawaban ringkas <160 karakter per SMS atau mencetak/membacakan lembar periksa di kios.
  - *Jalur Sinkronisasi Cloud & Human-in-the-Loop:* Untuk pertanyaan kompleks atau pengaduan warga yang belum tercakup di indeks luring, berkas masuk ke **Antrean Sinkronisasi (*Outbox*)**. Saat perangkat operator terhubung ke hotspot internet, sistem menyinkronkan antrean ke cloud (`gpt-4o-mini` untuk merangkum pertanyaan bebas warga menjadi draf jawaban/klasifikasi tiket pengaduan resmi) — **tetapi jawaban baru boleh dikirim ke SMS warga setelah operator desa atau petugas dinas memeriksa dan menyetujui drafnya (*Human-in-the-Loop*)**.
  - *Reject-by-Default:* Jika tingkat kecocokan pencocokan lokal di bawah ambang batas aman, sistem dilarang mengarang prosedur; kios/SMS otomatis membalas: *"Informasi spesifik belum tersedia di indeks desa; pertanyaan diteruskan ke antrean verifikasi petugas kecamatan."*

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - *Deterministik (Luring di Kios Desa):* Mesin pencarian teks SQLite FTS5 / BM25 atas paket pengetahuan resmi yang sudah dikurasi (*pre-verified knowledge pack*), kompresor balasan SMS <= 160 karakter (atau maks 2 segmen SMS), antrean sinkronisasi berbasis status (`PENDING_SYNC -> SYNCED_DRAFT -> APPROVED_OPERATOR -> SENT_SMS`), dan redaksi NIK/nomor KK lokal sebelum antrean disinkronkan keluar.
  - *Probabilistik (Hanya Saat Sinkron Online):* `gpt-4o-mini` merangkum pengaduan warga yang berantakan menjadi ringkasan terstruktur (Pydantic v2) untuk tiket dinas, serta menyederhanakan pembaruan regulasi pusat menjadi entri ringkas siap-indeks untuk diunduh oleh seluruh kios desa. *(Catatan jujur: sistem tidak mengklaim menjalankan LLM 70B di laptop desa murah; pemrosesan berat terjadi di cloud saat sinkronisasi agar kios desa cukup berjalan di laptop/mini-PC/tablet berdaya rendah).*
- **Data Flow Trace & UU PDP No. 27/2022 (`AGENT.md` Seksi 7):**
  1. Warga mengirim SMS ke nomor gerbang desa atau melapor lisan ke operator kios balai desa.
  2. Data dicatat pertama kali di database **SQLite lokal kios desa** (dalam wilayah Indonesia).
  3. **Penyaringan PII Lokal Sebelum Cloud:** Modul regex Python di kios lokal mendeteksi pola NIK 16 digit, nomor telepon, dan nama dari kolom pengaduan sebelum menyinkronkan kueri ke `gpt-4o-mini` di server cloud luar negeri (**transfer data lintas negara** untuk perangkuman teks). Nomor telepon warga tetap disimpan lokal di kios untuk membalas SMS setelah operator menyetujui jawaban.
  4. **Persetujuan Subjek Data:** Karena warga dapat datang tanpa ponsel pintar atau buta huruf aksara birokrasi, operator desa membacakan formulir persetujuan singkat lisan dan mencatat konfirmasi warga pada kotak centang persetujuan sebelum tiket pengaduan disinkronkan ke dinas kabupaten.
  5. **Retensi:** Log SMS dan antrean pengaduan disimpan di kios lokal selama masa penanganan kasus dan dihapus berkala sesuai kebijakan arsip desa (bukan *zero retention*).
- **Batas Teknis & Mode Kegagalan:**
  - *Keterbatasan Bahasa Daerah Timur & Pedalaman (`BELUM DIUJI`):* Model LLM global seperti `gpt-4o-mini` memiliki performa yang belum teruji secara empiris pada bahasa-bahasa daerah di NTT, Maluku, dan Papua `[BELUM DIUJI]`. *Mitigasi:* Interaksi SMS dan kios menggunakan bahasa Indonesia sederhana dan glosarium istilah lokal yang diisi oleh operator desa manusia sebagai penerjemah kultural langsung di balai desa.
  - *Biaya & Keterbatasan Karakter SMS:* Pengiriman SMS panjang terpecah menjadi banyak segmen dan memakan biaya per segmen. *Mitigasi:* Batas deterministik pemotongan jawaban 160–300 karakter ditambah kode referensi ambil cetak di balai desa.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `gpt-4o-mini`: `$0,15 / 1M input tokens`, `$0,60 / 1M output tokens` `[TERVERIFIKASI: Dokumentasi OpenAI, dicek 2026-12-01]`.
  - Biaya gateway SMS aggregator Indonesia bersifat bervariasi menurut operator/volume (`[ASUMSI: Rp 250 / segmen SMS keluar, perlu verifikasi penawaran resmi aggregator SMS lokal]`).

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP | Status Saat Demo Panggung ITB | Penjelasan Jujur |
|---|---|---|
| Kios Luring SQLite FTS5 + mesin antrean *Delay-Tolerant Outbox* (berjalan penuh saat mode pesawat / Wi-Fi dimatikan) | **LIVE** | Aplikasi FastAPI + SQLite lokal + PWA; demonstrasi dapat dilakukan sambil mematikan koneksi internet laptop demo. |
| Tombol sinkronisasi tertunda saat koneksi pulih (`gpt-4o-mini` merangkum tiket & menyiapkan draf balasan untuk persetujuan operator) | **LIVE** | Menyambungkan kembali internet -> menjalankan batch sync -> menampilkan draf persetujuan operator. |
| Gateway SMS 2G riil ke jaringan seluler Telkomsel/Indosat | **SIMULASI** | Antarmuka simulator ponsel fitur Nokia jadul di browser (mengirim & menerima payload SMS <=160 karakter) yang menembak endpoint gateway lokal. |
| Basis data awal 25 paket layanan dasar (KIP, PKH, BPJS PBI, akta lahir) | **CACHE / DATASET STATIS** | Dikurasi dari ringkasan pedoman resmi layanan publik untuk keperluan demo. |
- **Daya Pikat Demo Panggung:** Di tengah aula ITB yang penuh atau bahkan dengan **Wi-Fi dimatikan total**, tim mendemonstrasikan "warga pulau terluar" mengirim SMS dari simulator ponsel fitur dan langsung menerima panduan syarat dari kios balai desa luring—kemudian saat "operator desa naik ke bukit sinyal" (Wi-Fi dinyalakan), antrean keluhan tersinkronisasi rapi dan menunggu ketukan persetujuan operator.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Model Bisnis (B2G Dana Desa / Pemda 3T / Program Desa Digital BAKTI & CSR):** Pemerintah kabupaten 3T, program desa digital, atau mitra CSR mendanai paket kios per desa per bulan untuk melayani warga tanpa biaya di sisi warga.
- **Unit Economics Jujur per Kios Desa per Bulan (`[ASUMSI KURS: 1 USD = Rp 16.000 per 2026-12-01]`):**
  - Asumsi volume rata-rata per kios desa/bulan: `150` kueri/tiket warga yang tersinkron ke cloud (`1.500` input + `500` output tokens per kueri via `gpt-4o-mini`; kueri yang dijawab luring murni di FTS5 berbiaya token Rp 0), serta `300` segmen SMS balasan keluar via aggregator SMS lokal (`Rp 250 / SMS` `[ASUMSI]`).
  - **Harga Paket per Kios Desa:** **Rp 250.000 / desa / bulan** `[ASUMSI: dapat masuk skema alokasi operasional TIK Dana Desa / proyek Pemda]`.
  - **Biaya Inferensi AI:**
    - Input LLM: `(150 × 1.500 / 1.000.000) × $0,15 × Rp 16.000` = **Rp 540**
    - Output LLM: `(150 × 500 / 1.000.000) × $0,60 × Rp 16.000` = **Rp 720**
    - **Subtotal Biaya Inferensi AI = Rp 1.260 / desa / bulan**
  - **Biaya Kanal, Hosting & Operasional `[ASUMSI]`:**
    - Biaya `300` segmen SMS keluar (`300 × Rp 250`): **Rp 75.000**
    - Hosting server sinkronisasi pusat & pembaruan indeks pengetahuan: **Rp 25.000**
    - Dukungan teknis, pemeliharaan perangkat kios & insentif/pelatihan operator desa: **Rp 35.000**
    - **Subtotal Biaya Non-AI = Rp 135.000 / desa / bulan**
  - **Total COGS Riil = Rp 1.260 + Rp 135.000 = Rp 136.260**
  - **Margin Biaya AI saja:** `(250.000 - 1.260) / 250.000` = **99,5%** *(angka semu bila melupakan biaya SMS!)*
  - **Margin Kotor Operasional Sebenarnya:** `(250.000 - 136.260) / 250.000` = **45,5%** (Rp 113.740/desa/bulan sebelum biaya pengadaan perangkat awal jika desa belum memiliki laptop/tablet bekas).
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 9 (Infrastruktur Inklusif & Akses Informasi)**, **SDG 10 (Mengurangi Kesenjangan Wilayah 3T)**, dan **SDG 16 (Layanan Publik yang Transparan dan Inklusif)**.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Berpijak pada data terverifikasi APJII & BAKTI Kominfo 2024 tentang 17,4% warga 3T yang belum tersambung internet; menolak asumsi Jakarta-sentris bahwa semua warga memiliki 4G dan smartphone.
- **Inovasi & Kualitas Solusi (20%):** Arsitektur *Offline-First + Delay-Tolerant Sync + SMS 2G Bridge* yang jarang disentuh di hackathon berorientasi cloud modern, sambil mempertahankan operator desa sebagai pengendali manusia.
- **Rancangan Implementasi AI (20%):** Penggunaan LLM dibatasi secara cerdas hanya pada fase sinkronisasi untuk merangkum dan mengklasifikasi, sementara pencarian jawaban cepat di desa dijalankan deterministik luring (SQLite FTS5) agar aman dari kegagalan jaringan.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Contoh paling transparan dalam membedakan margin biaya token AI (99,5%) dari margin kotor operasional riil (45,5%) karena biaya SMS gateway jauh lebih besar daripada biaya AI.
- **Potensi Dampak Transformasional (15%):** Menghemat ongkos perjalanan fisik warga kepulauan/pedalaman menuju ibu kota kecamatan/kabupaten hanya untuk menanyakan syarat berkas.
- **Kualitas Penyampaian & UX (10%):** Demo panggung dengan Wi-Fi dimatikan total membuktikan ketangguhan teknis di hadapan juri dan audiens aula ITB.
