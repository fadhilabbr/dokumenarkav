# LG-03 — BekalKerja AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Learning & Growth

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Learning & Growth  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Learning & Growth](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**BekalKerja AI** — *Pelatihan Mikro Berbasis Simulasi Suara 5 Menit dan Kartu Saku K3/Keterampilan Praktis bagi Pekerja Sektor Informal Dewasa.*  
BekalKerja AI dirancang untuk pekerja dewasa di sektor informal dan non-SMK—seperti tukang harian bangunan, teknisi perbaikan rumah tangga non-sertifikasi, penjahit rumahan, atau pekerja toko/kuliner mikro—yang tidak memiliki waktu berjam-jam untuk mengikuti webinar atau membaca modul pelatihan teks panjang. Melalui sesi interaksi suara singkat berdurasi 3–5 menit di ponsel saat jam istirahat, pengguna berlatih skenario kerja nyata (seperti menghitung kebutuhan bahan proyek tanpa salah ukur, prosedur keselamatan kerja listrik/ketinggian dasar, atau negosiasi rincian biaya jasa ke pelanggan secara tertulis), lalu menerima satu **Kartu Saku Praktis** bergambar yang dapat disimpan dan diakses secara offline di tempat kerja.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Data BPS Sakernas Agustus 2024 menunjukkan bahwa **57,95% (~83,83 juta orang)** dari total 144,64 juta penduduk bekerja di Indonesia berada di sektor informal, dan sekitar **52%** dari seluruh penduduk bekerja berpendidikan **SMP ke bawah** `[TERVERIFIKASI: BPS Sakernas, Agustus 2024; Kemnaker]`. Bagi jutaan pekerja dewasa yang tidak menempuh jalur SMK formal atau tidak sempat mengakses pelatihan Balai Latihan Kerja (BLK) tatap muka berdurasi berminggu-minggu, peningkatan keterampilan (*upskilling/reskilling*) sering terhenti di tengah rutinitas mencari nafkah harian `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa pekerja sektor informal jarang menyelesaikan kursus peningkatan keterampilan daring yang sudah ada?* Karena kursus *Learning Management System* (LMS) konvensional menuntut sesi belajar video 1–2 jam berturut-turut, kuota internet besar, dan kuis membaca teks panjang di luar jam lelah bekerja `[HIPOTESIS]`.
2. *Mengapa banyak tukang atau pekerja jasa harian tetap mengalami sengketa harga dengan pelanggan atau kecelakaan kerja ringan di lapangan?* Karena keterampilan menghitung rincian bahan (*estimating*), komunikasi tertulis kesepakatan kerja, dan kebiasaan K3 dipelajari secara otodidak lewat coba-coba, bukan melalui latihan terstruktur `[HIPOTESIS]`.
3. *Mengapa layanan pesan atau video YouTube biasa belum cukup?* Karena menonton video pasif tidak menguji apakah pekerja benar-benar memahami urutan langkah aman atau mampu menjelaskan rincian jasa kepada pelanggan ketika ditanya balik `[HIPOTESIS]`.
4. *Mengapa solusi vokasi sekolah seperti TerampilVokasi AI tidak menjangkau mereka?* Karena mengacu pada rancangan di `plans/plan_learning_growth_terampilvokasi_iter1.md` (November 2026), TerampilVokasi AI terikat pada kurikulum UKK/SKKNI siswa SMK formal dan pengesahan guru sekolah, sedangkan pekerja dewasa informal tidak lagi memiliki guru atau laboratorium bengkel sekolah.
5. **Akar Masalah Utama:** Ketiadaan sarana latihan keterampilan kerja praktis berformat mikro (3–5 menit), berbasis percakapan suara sehari-hari, tanpa prasyarat ijazah, yang langsung melatih pengambilan keputusan di lapangan.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Mas Agus Prasetyo (31 tahun), Tukang Cat & Perbaikan Rumah Harian (Lulusan SMP) di Sidoarjo.** Sering merugi saat memborong pekerjaan kecil karena salah taksir luas dinding dan jumlah kaleng cat, serta ragu saat diminta menjelaskan estimasi biaya bahan kepada pemilik rumah `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Mbak Yanti (38 tahun), Pekerja Konveksi Rumahan yang Ingin Naik ke Bagian Kontrol Kualitas & Penjualan Online.** Bekerja 9 jam sehari, memakai HP Android RAM 3 GB, kesulitan membaca modul PDF panjang tentang pengecekan jahitan ekspor dan layanan komplain pelanggan `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah BekalKerja AI |
|---|---|---|---|
| **Pelatihan Tatap Muka BLK / LKP** | Ada praktik alat fisik langsung bersama instruktur dan sertifikasi resmi. | Membutuhkan cuti kerja berminggu-minggu (hilangnya upah harian) dan kuota kelas terbatas per kabupaten. | Melatih kesiapan kognitif, perhitungan, K3, dan komunikasi pelanggan dalam 5 menit/hari sebagai bekal sebelum atau pendamping masuk BLK. |
| **Video YouTube / TikTok Edukasi Tukang** | Gratis, visual jelas, bahasa santai. | Satu arah (pasif); pekerja tidak mendapat umpan balik saat salah hitung takaran atau salah urutan prosedur aman. | Interaktif dua arah lewat *voice roleplay* skenario nyata dengan koreksi langsung dan kartu ringkasan langkah. |
| **SakuSobat AI & TerampilVokasi AI *(eksisting di plans/)*** | SakuSobat mencatat kas/nota warung; TerampilVokasi memverifikasi video praktik siswa SMK. | Tidak melatih *micro-skill* teknis-komunikatif pekerja dewasa non-SMK di sela jam kerja. | Fokus pada **pelatihan mikro berbasis simulasi suara** untuk pekerja dewasa informal non-SMK. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** Pengguna memilih sendiri bidang latihan sesuai kebutuhan hari itu (misal: *Hitung Bahan & Luas*, *Cek Aman Listrik Dasar*, atau *Negosiasi Jasa Tanpa Rugi*). AI berperan sebagai rekan simulasi (*sparring partner* suara), lalu pekerja menyetujui atau menyunting hasil Kartu Saku yang ingin disimpan di HP.
- **Strict Grounding untuk Modul Keselamatan Kerja (K3):** Pada topik yang menyangkut risiko fisik (kelistrikan rumah tangga, tangga/ketinggian, bahan kimia pembersih/pelarut), sistem **tidak membiarkan LLM berimprovisasi memberi saran keselamatan**. Langkah K3 dikunci pada basis pengetahuan standar Kemenaker/PUIL yang terkurasi (deterministik RAG), disertai peringatan wajib pengawasan teknisi bersertifikat untuk pekerjaan bertegangan tinggi/struktural.
- **Reject-by-Default & Batasan Eksplisit:** Sistem menegaskan bahwa BekalKerja AI adalah **alat latihan mandiri, bukan penerbit sertifikat kompetensi resmi negara/BNSP**, dan menolak memberikan instruksi modifikasi instalasi berisiko tinggi (seperti panel listrik 3-fasa atau pembongkaran struktur beton utama) dengan mengarahkan ke tenaga ahli bersertifikat.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. Pekerja menekan tombol mikrofon besar di PWA ringan dan menjawab pertanyaan skenario latihan secara lisan (3 giliran singkat, total ~1,5 menit audio).
  2. Audio dikirim via HTTPS ke backend, lalu diteruskan ke **OpenAI `gpt-transcribe`** untuk transkripsi Bahasa Indonesia sehari-hari. **Pengakuan jujur:** Rekaman suara pekerja dikirim ke server API cloud luar negeri sebelum transkrip teks diproses.
  3. Backend melakukan sanitasi teks (menghapus pola nomor HP/NIK jika terucap lewat regex setelah STT), lalu mengirim transkrip + teks modul K3/teknis terkurasi dari SQLite/ChromaDB lokal ke **`gpt-4o-mini`** dengan skema JSON terstruktur untuk menilai pemahaman langkah dan memberi umpan balik singkat maksimal 3 kalimat.
  4. Untuk skenario hitung bahan/luas/estimasi upah, seluruh kalkulasi angka dijalankan di **engine Python deterministik**, bukan dihitung oleh LLM.
  5. Keluaran akhir dikemas menjadi **Kartu Saku PNG/HTML** ringan (<100 KB) agar dapat disimpan offline di galeri/PWA pekerja.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Basis data modul K3 & langkah kerja terkurasi, kalkulator estimasi luas/volume/bahan berbasis Python, penapis topik berisiko tinggi (*Reject-by-Default*), dan generator Kartu Saku offline.
  - *Probabilistik:* `gpt-transcribe` (STT suara lisan pekerja) dan `gpt-4o-mini` (evaluasi pemahaman skenario & penyusunan respons dialog ramah).
- **Kepatuhan UU PDP No. 27/2022:** Pendaftaran cukup menggunakan nomor lokal ter-hash/nama panggilan tanpa memaksa unggah KTP. Persetujuan (*consent*) pengguna dan ketentuan transfer data pribadi lintas negara (**Pasal 56 UU PDP**) ditampilkan saat aktivasi fitur suara cloud; kebijakan retensi menyatakan audio mentah dihapus setelah transkrip selesai (kecuali log pembelajaran teks yang disimpan dengan persetujuan pengguna).
- **Profil Latensi Jalur Kritis & Batas Teknis (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi per giliran roleplay:* unggah audio 30 dtk 0,4–1,0 dtk + STT (`gpt-transcribe`) 1,0–2,0 dtk + aturan/kalkulator Python <0,1 dtk + `gpt-4o-mini` 0,8–1,5 dtk + TTS browser/klien <0,3 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~3,2 dtk, p95 ~5,8 dtk**.
  - *Kebisingan Lingkungan Kerja & Istilah Tukang Daerah:* Lingkungan bengkel/proyek yang bising atau istilah lokal (misal "sekoneng", "plamir", "sikring") dapat memicu salah transkripsi STT `[BELUM DIUJI]`. Mitigasi: tampilkan hasil transkrip singkat agar pengguna bisa mengulang rekam atau memilih opsi tombol cepat.
  - *Risiko Saran Teknis Berbahaya:* Ditangkal dengan daftar blokir topik bertegangan/berbahaya dan kewajiban merujuk ke modul K3 resmi yang divalidasi instruktur K3/BLK (saat ini validasi ahli K3 masih menjadi rencana pengembangan pasca-hackathon).
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-transcribe` ($0,0045/menit; menggantikan `whisper-1` $0,006/menit yang *deprecated* 26 Agt 2026 dan *sunset* 26 Feb 2027), `gpt-4o-mini` ($0,15/1M input, $0,60/1M output). Output audio respons pada prototipe memakai *Web Speech API* / `edge-tts` (khusus prototipe non-komersial), sedangkan di tahap produksi perlu TTS berlisensi resmi atau tetap menyediakan teks + ilustrasi langkah agar hemat kuota.

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **PWA Mobile-First Tombol Besar (3 Profil Kerja: Cat/Bangunan, Servis Dasar, Layanan Toko)** | **Live** | Antarmuka kontras tinggi ramah layar kecil tanpa form teks panjang. |
| **Voice Roleplay 3 Giliran + Kalkulator Bahan Deterministik** | **Live** | Rekam jawaban suara -> `gpt-transcribe` -> `gpt-4o-mini` + verifikasi rumus hitung bahan Python -> umpan balik langsung. |
| **Guardrail Penolakan Topik Berbahaya & Kartu Saku Offline** | **Live** | Uji pemicu pertanyaan berisiko (misal bongkar panel listrik utama) -> sistem memblokir instruksi berbahaya -> kartu saku standar aman dapat diunduh sebagai gambar/cache lokal. |
| **Jembatan Pendaftaran Ujian Resmi BLK / LKP Daerah** | **Simulasi** | Tombol rujukan daftar BLK setempat berisi tautan direktori simulasi. |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | 3 skenario suara pra-rekam & kartu saku hasil generasi sudah di-*cache* di perangkat agar demonstrasi alur penuh berjalan mulus bila koneksi aula melambat. |

**Daya Pikat Demo Panggung:** Juri melihat transisi cepat dari suara pekerja berlogat santai yang salah memperkirakan kebutuhan bahan dan mengabaikan sarung tangan K3, menuju koreksi ramah dalam 10 detik dan selembar Kartu Saku offline yang siap dibawa ke lokasi kerja.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Akses **B2C dasar gratis bersponsor/iklan materi bahan aman** atau paket pekerja **Rp 15.000/bulan**; namun mesin pendapatan utama yang lebih berkelanjutan adalah **B2B/CSR & Mitra Rantai Pasok/Koperasi (Rp 25.000/pekerja aktif/bulan)**—misal perusahaan bahan bangunan, platform jasa tukang, koperasi buruh, atau lembaga pelatihan/CSR yang membiayai peningkatan keselamatan dan kualitas mitra pekerjanya `[HIPOTESIS]`.
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`, skenario B2B Rp 25.000/pekerja/bulan):**
  - *Biaya AI per 1 sesi micro-learning (5 menit, 1,5 menit bicara pengguna):*
    - Audio 1,5 menit (`gpt-transcribe` @ `$0,0045/mnt`): `$0,006750` = **Rp 124,15**
    - Dialog roleplay & ringkasan (`gpt-4o-mini`, 2.000 input @ `$0,15/1M` + 500 output @ `$0,60/1M`): `$0,000300 + $0,000300 = $0,000600` = **Rp 11,04**
    - **Total Biaya AI per sesi:** `$0,007350` = **Rp 135,18** *(dibulatkan 2 desimal dari `$0,007350 × Rp 18.392 = Rp 135,1812`)*.
  - *Biaya AI per bulan untuk 1 pekerja aktif (`[ASUMSI]` 12 sesi/bulan atau 3 sesi/minggu):*
    - `12 × $0,007350 × Rp 18.392` = **Rp 1.622,17/bulan**.
  - *Biaya Non-AI per pekerja aktif per bulan `[ASUMSI]`:* Hosting, CDN cache kartu saku, notifikasi pengingat ringan, & dukungan **Rp 6.000/bulan** + biaya *payment gateway* / penagihan B2B prorata **Rp 1.500/bulan** = **Rp 7.500/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 25.000 - Rp 1.622,17) / Rp 25.000` = **93,51%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 25.000 - Rp 1.622,17 - Rp 7.500) / Rp 25.000` = **63,51%** *(belum mencakup biaya validasi modul oleh instruktur K3/BLK bersertifikat, biaya akuisisi mitra B2B/CAC, risiko churn pekerja musiman, dan audit kepatuhan UU PDP).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 8 (Pekerjaan Layak dan Pertumbuhan Ekonomi, Target 8.5 & 8.8)** lewat peningkatan keterampilan dan keselamatan kerja pekerja informal, serta **SDG 4 (Target 4.4)** perluasan keterampilan teknis kerja bagi orang dewasa `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menyasar mayoritas tenaga kerja Indonesia (57,95% sektor informal) yang selama ini terlewat oleh platform *edtech* berbasis laptop dan kurikulum sekolah. *Yang harus dibuktikan:* Wawancara lapangan dengan pekerja harian untuk memvalidasi durasi sesi dan gaya bahasa yang paling diterima.
- **Inovasi & Kualitas Solusi (20%):** Mengganti kuliah video panjang dengan *voice roleplay* 5 menit dan kartu saku offline yang langsung dipakai di lapangan. *Yang harus dibuktikan:* Pekerja benar-benar memutar ulang atau menggunakan Kartu Saku di lokasi kerja.
- **Rancangan Implementasi AI (20%):** Memisahkan kalkulasi bahan deterministik, basis modul K3 terkurasi, dan penolakan topik berisiko dari generator dialog LLM. *Yang harus dibuktikan:* Akurasi transkripsi STT pada istilah kerja sehari-hari di Indonesia.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Menggeser beban pembayaran dari buruh berpenghasilan harian ke mitra B2B/CSR/koperasi dengan proyeksi margin jujur. *Yang harus dibuktikan:* Kesediaan mitra industri/CSR mensponsori pelatihan pekerja informal.
- **Potensi Dampak Transformasional (15%):** Menurunkan kesalahan hitung dan menumbuhkan kesadaran K3 dasar di lapisan pekerja yang paling rentan. *Yang harus dibuktikan:* Peningkatan pemahaman prosedur keselamatan sebelum dan sesudah siklus modul mikro.
- **Kualitas Penyampaian & UX (10%):** Antarmuka super sederhana (tombol rekam besar, kontras tinggi, keluaran Kartu Saku ringkas) yang mudah didemokan di panggung.
