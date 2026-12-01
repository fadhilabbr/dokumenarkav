# HW-05 — UdaraRumah AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Health & Wellbeing

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Health & Wellbeing  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/plan2/03_ide_health_wellbeing.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **UdaraRumah AI**
- **Tagline:** *Inspektor Risiko Lingkungan Rumah Tangga Berbasis Foto untuk Pencegahan ISPA Balita dan Pemberantasan Sarang Nyamuk DBD*
- **Ringkasan:** **UdaraRumah AI** adalah pendamping kesehatan lingkungan rumah tangga yang membantu keluarga di permukiman padat serta kader **1 Rumah 1 Jumantik** melakukan inspeksi visual cepat terhadap kondisi fisik dalam dan sekitar rumah untuk menekan dua ancaman utama keluarga Indonesia: **Demam Berdarah Dengue (DBD)** dan **Infeksi Saluran Pernapasan Akut (ISPA) pada balita**. Pengguna memotret 3–4 titik rumah (area penampungan air/tatakan pot/talang, jendela/ventilasi ruang tidur balita, area dapur/asap, serta dinding lembap/berjamur) dan menjawab 4 pertanyaan singkat deterministik; sistem kemudian memetakan risiko yang **tampak secara makroskopis**, menyusun daftar aksi perbaikan murah tanpa beli alat mahal (jadwal kuras 3M Plus, zona bebas asap rokok rumah, perbaikan sirkulasi udara alami), dan secara tegas melakukan *Reject-by-Default* merujuk ke Puskesmas/MTBS apabila pengguna melaporkan tanda bahaya klinis pada penghuni rumah (demam tinggi mendadak, sesak napas, atau tarikan dinding dada balita).

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data & Masalah Empiris di Indonesia:**
  - Data Kementerian Kesehatan RI hingga minggu ke-43 (Oktober) tahun **2024 mencatat 210.644 kasus DBD dengan 1.239 kematian** di Indonesia, menjadikan Indonesia penyumbang kasus dengue tertinggi di ASEAN `[TERVERIFIKASI: Kemenkes RI, 2024]`.
  - Berdasarkan **Survei Kesehatan Indonesia (SKI) 2023**, prevalensi ISPA nasional pada semua kelompok umur tercatat sebesar **23,5%** dan khususnya pada kelompok **balita mencapai 34,2%** `[TERVERIFIKASI: Kemenkes RI SKI, 2023]`. Melalui pedoman **Manajemen Terpadu Balita Sakit (MTBS)**, Kemenkes RI menggarisbawahi bahwa faktor risiko rumah tangga utama kerentanan ISPA balita meliputi **paparan asap rokok di dalam rumah, ventilasi kurang, kepadatan hunian, status gizi, dan kelengkapan imunisasi** `[TERVERIFIKASI: Kemenkes RI, Pedoman MTBS]`.
  - Program **1 Rumah 1 Jumantik (Juru Pemantau Jentik)** serta edukasi Perilaku Hidup Bersih dan Sehat (PHBS) sering melemah di tingkat rumah tangga urban/semi-urban karena penghuni tidak menyadari titik-titik genangan kecil tersembunyi (tatakan dispenser, talang air, barang bekas di teras) maupun bahaya akumulasi asap dapur/rokok dan spora jamur dinding di kamar tidur sempit (`[HIPOTESIS LAPANGAN]`).
- **Analisis Akar Masalah (5-Whys):**
  1. *Why 1:* Mengapa kasus DBD dan episode berulang ISPA balita tetap tinggi meski penyuluhan PHBS/3M sudah sering dilakukan? → Karena titik sarang nyamuk tersembunyi dan sumber polusi udara dalam ruang (*indoor air hazards*) di rumah terus bertahan tidak tertangani.
  2. *Why 2:* Mengapa penghuni rumah tidak membersihkan titik risiko tersebut sebelum ada anggota keluarga yang sakit? → Karena pemeriksaan lingkungan rumah terasa abstrak dan tidak terstruktur, sementara penyuluhan umum tidak menunjukkan titik spesifik di rumah mereka sendiri.
  3. *Why 3:* Mengapa kader Jumantik atau Puskesmas tidak bisa menginspeksi seluruh rumah tiap pekan? → Karena keterbatasan jumlah kader aktif, keengganan warga menerima pemeriksaan ruang privat, dan pencatatan kertas yang lambat ditindaklanjuti (`[ASUMSI]`).
  4. *Why 4:* Mengapa warga tidak membeli sensor kualitas udara PM2.5 atau jasa *fogging* berkala? → Sensor udara elektronik terlalu mahal untuk rumah tangga berpenghasilan menengah ke bawah, dan *fogging* hanya membunuh nyamuk dewasa sementara jentik di genangan air tetap menetas.
  5. *Why 5 (Akar Sistemik):* Tidak ada panduan inspeksi mandiri berbasis foto rumah yang jujur akan batas fisika optiknya, langsung menerjemahkan kondisi ruangan menjadi tindakan pencegahan murah (0–10 ribu rupiah), dan memisahkan edukasi lingkungan dari diagnosis penyakit.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting
- **Persona Hipotesis Utama `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Ibu Wati (31 tahun), ibu rumah tangga dengan anak balita usia 2 tahun tinggal di rumah kontrakan padat di gang sempit Kota Bandung dengan satu jendela kamar yang jarang dibuka dan bak mandi semen terbuka; tetangganya baru dirawat karena DBD minggu lalu.
- **Persona Hipotesis Sekunder `[HIPOTESIS — BELUM DIWAWANCARAI]`:**
  - **Nama:** Pak Dedi (45 tahun), koordinator kader Jumantik tingkat RW yang harus merekap kepatuhan bebas jentik puluhan rumah setiap bulan tanpa alat bantu digital yang ringkas.
- **Perbandingan Jujur dengan Alternatif Eksisting / Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan | Keterbatasan Nyata di Lapangan | Nilai Tambah Spesifik UdaraRumah AI |
|---|---|---|---|
| **Kartu Centang Kertas 1 Rumah 1 Jumantik** | Murah, sudah dikenal kader | Mudah hilang/basah, warga sering mengisi asal "bebas jentik" tanpa panduan inspeksi titik tersembunyi | Membantu warga mengecek titik spesifik lewat foto ruang nyata dan membuat pengingat jadwal kuras mingguan |
| **Fogging Nyamuk Massal RT/RW** | Membunuh nyamuk dewasa sementara | Biaya solar/insektisida berulang, memicu resistensi nyamuk, tidak membasmi jentik di wadah air rumah | Menyerang akar masalah melalui pemberantasan sarang nyamuk (PSN 3M Plus) harian tanpa insektisida berlebih |
| **Air Purifier & Sensor PM2.5 Rumah Tangga** | Mengukur partikulat halus akurat dan menyaring udara | Harga perangkat & filter pengganti mahal (ratusan ribu hingga jutaan rupiah), boros listrik bagi rumah tangga kontrakan | Memberikan solusi non-alat (pengaturan ventilasi silang, pindah kompor/asap, bebas rokok ruang tidur, tutup wadah air) |
| **Brosur PHBS Puskesmas** | Resmi dan akurat secara medis | Umum (*one-size-fits-all*), tidak menunjuk masalah nyata pada tata ruang rumah pengguna sendiri | Mengontekstualisasikan rekomendasi PHBS ke sudut kamar, dapur, atau teras yang dipotret pengguna |

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Solusi Utama:**
  1. **Triase Klinis Awal (Wajib Sebelum Inspeksi Lingkungan):** Sistem bertanya apakah ada anggota keluarga/balita yang saat ini sedang demam tinggi, sesak napas, atau batuk berat. Jika **Ya**, sistem **menolak melanjutkan inspeksi lingkungan sebagai prioritas** (*Reject-by-Default*) dan menampilkan instruksi segera ke Puskesmas (alur MTBS balita) atau IGD, karena inspeksi rumah tidak mengobati infeksi akut yang sedang berlangsung!
  2. **Tur Inspeksi 4 Titik Rumah:** Pengguna memotret: (a) Kamar mandi / wadah penampung air, (b) Area luar/teras (pot, ban, ember, talang), (c) Kamar tidur balita / ventilasi, dan (d) Area masak / sumber asap.
  3. **Deteksi Fitur Lingkungan Makroskopis + Daftar Aksi Murah:** VLM hanya mendeskripsikan ciri visual makroskopis yang terlihat (misal: "Bak air terbuka tanpa tutup", "Tatakan pot berisi genangan", "Tidak terlihat jendela terbuka / ventilasi terhalang lemari", "Bercak gelap lembap di sudut tembok"), lalu mesin aturan **deterministik** mengeluarkan rencana aksi 3M Plus & perbaikan sirkulasi udara berbiaya rendah beserta jadwal pengingat kuras 7 hari.
- **Prinsip HCAI, Kejujuran Batas Fisika & Disclaimer Non-Diagnosis:**
  - **Non-Diagnosis Eksplisit:** UdaraRumah AI menyatakan tegas di layar utama bahwa sistem **bukan alat diagnosis medis dan bukan pengganti dokter, tenaga kesehatan Puskesmas (alur MTBS), ataupun petugas surveilans kesehatan lingkungan**.
  - **Anti-Pseudoscience Hardware/Vision:** UdaraRumah AI secara eksplisit menyatakan kepada pengguna bahwa **kamera ponsel tidak bisa mendeteksi jentik nyamuk mikroskopis di air gelap maupun mengukur partikel polusi PM2.5/CO di udara**. Kamera hanya mengenali *objek dan kondisi wadah/ruang makroskopis* yang berpotensi menjadi sarang nyamuk atau memerangkap polusi udara; pengecekan jentik tetap dilakukan oleh mata manusia (dengan senter) dan dipandu langkah demi langkah oleh sistem!

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Deterministik vs Probabilistik:**
  - *Probabilistik:* `Gemini 2.0 Flash` (Vision + Structured Output) untuk mengekstrak daftar objek lingkungan makroskopis dari 3–4 foto ruangan (wadah air terbuka/tertutup, kondisi jendela/ventilasi, tanda kelembapan/jamur permukaan, benda penampung air hujan di teras).
  - *Deterministik:* (a) Pohon keputusan klinis awal (penolakan/rujukan cepat bila ada gejala demam/sesak/napas cepat balita); (b) Mesin skor risiko lingkungan & generator daftar aksi deterministik (memetakan kombinasi jawaban kuesioner—misal "ada perokok dalam rumah + ventilasi tertutup"—dan temuan objek foto menjadi prioritas aksi 7 hari); (c) Penjadwal siklus hidup nyamuk 7 hari (mengingatkan kuras sikat bak setiap pekan).
- **Data Flow Trace & Kepatuhan UU PDP No. 27/2022:**
  1. *Input Pengguna:* 3–4 foto sudut interior/eksterior rumah + jawaban 4 pertanyaan singkat.
  2. *Titik Pertama & Redaksi:* Di perangkat pengguna, pengguna diminta memastikan **tidak ada anggota keluarga (khususnya anak/balita) atau foto dokumen pribadi/pelat kendaraan yang masuk dalam bingkai foto** sebelum menekan tombol unggah (didukung deteksi *face-blur* lokal opsional di peramban bila wajah tidak sengaja tertangkap `[TARGET IMPLEMENTASI]`). Foto ruangan dikirim melalui TLS ke server aplikasi lalu ke API `Gemini 2.0 Flash` (lintas negara). *Kejujuran teknis:* bagian interior rumah tangga tetap keluar menuju penyedia VLM agar analisis objek berjalan.
  3. *Consent & Retensi:* Persetujuan eksplisit kepala rumah tangga/pengguna; foto ruangan dihapus segera setelah daftar tilik perbaikan dibuat (hanya checklist aksi dan tanggal inspeksi yang disimpan selama siklus pemantauan; jika dibagikan ke kader Jumantik RW, harus atas *opt-in* terpisah dari warga agar tidak menjadi pengawasan paksa).
- **Batas Teknis & Mode Kegagalan Klinis:**
  - *Ilusi Deteksi Jentik & Polusi Tak Kasatmata:* Pengguna mengira bila foto bak mandi dinyatakan "risiko rendah" atau kamera tidak menyebut jentik, maka rumah aman sepenuhnya dari DBD/ISPA. **Pencegahan:** Sistem melarang frasa "bebas jentik" atau "udara bersih" dari kamera; hasil selalu berbunyi *"Titik yang perlu dicek manual dengan senter"* dan *"Kamera tidak dapat melihat kualitas udara mikroskopis"*, disertai daftar periksa mata manusia (pakai senter di bak/tatakan kulkas).
  - *Kegagalan Memicu Rujukan Infeksi Akut:* Orang tua memakai fitur foto rumah saat anaknya sudah demam hari ke-3 (fase kritis DBD potensial) atau napas cepat (indikasi pneumonia balita). **Pencegahan:** Layar pembuka wajib menampilkan penyaring gejala akut terlebih dahulu sebelum tombol kamera terbuka (*Reject-by-Default*).
  - *Rencana Evaluasi Keselamatan:* Validasi daftar tilik dan alur rujukan oleh **ahli kesehatan lingkungan / dokter Puskesmas (penanggung jawab program DBD & MTBS)** terhadap 60 foto ruangan sintetis (kondisi terang, gelap, kamar sempit) untuk mengukur *precision*, *recall*, dan *confusion matrix* pengenalan wadah air dan ventilasi, serta mengevaluasi sensitivitas (*recall*) pada skenario simulasi gejala demam/sesak agar seluruh kasus darurat terdeteksi masuk jalur rujukan, lengkap dengan **analisis kasus gagal (misal wadah gelap terlewat kamera atau *false positive* bayangan tembok)** `[TARGET]`.
- **Profil Latensi Jalur Kritis `[TARGET, BELUM DIUJI]`:**
  - *Jalur Triase Gejala Awal (lokal):* Aturan deterministik (<5 ms p50 / 15 ms p95) — tanpa STT/VLM pada penyaringan awal gejala akut.
  - *Jalur Inspeksi 4 Foto Rumah:* Unggah 4 foto terkompresi + jaringan (800 ms p50 / 2.200 ms p95) + ekstraksi fitur lingkungan `Gemini 2.0 Flash` (1.500 ms / 3.400 ms) + mesin skor risiko & rencana aksi deterministik (10 ms / 30 ms) + render kartu aksi/TTS ringkas (190 ms / 470 ms) = **Total 2.500 ms p50 (~2,5 detik) / 6.100 ms p95 (~6,1 detik)**.
- **Catatan Verifikasi Model & Harga (per 2026-12-01):**
  - `Gemini 2.0 Flash`: ~$0,15 / 1 juta token input teks/multimodal standar, ~$0,60 / 1 juta token output; `gpt-4o-mini`: $0,15 / 1M input, $0,60 / 1M output. Diverifikasi per 2026-12-01.

## 6) Kelayakan Hackathon 24 Jam ITB
- **Matriks Pemisahan Cakupan MVP 24 Jam:**

| Komponen MVP | Status di Demo 24 Jam | Penjelasan Jujur |
|---|---|---|
| Gerbang triase gejala akut awal (penolakan jika demam/sesak) | **LIVE** | Mesin aturan deterministik lokal Python/JS |
| Pengunggah 3–4 foto sudut rumah + ekstraksi fitur lingkungan `Gemini 2.0 Flash` | **LIVE (dengan Fallback)** | Berjalan live untuk foto uji ruangan/wadah air; fallback ke cache JSON bila Wi-Fi bermasalah |
| Generator rencana aksi murah 7 hari + penjadwal kuras 3M Plus | **LIVE** | Tersimpan di SQLite lokal |
| Rekap laporan Jumantik tingkat RT/RW + kirim ringkasan via WhatsApp | **SIMULASI** | Ditampilkan melalui dasbor web mock RT/RW & pratinjau pesan WhatsApp |
| Pelaporan otomatis ke sistem surveilans Dinkes / Kemenkes | **ROADMAP** | Membutuhkan perizinan & integrasi Dinkes daerah pasca-hackathon |

- **Daya Pikat Demo Panggung:** Juri langsung melihat pembedaan jujur yang jarang ada di hackathon: di awal demo, saat disimulasikan anak sedang demam 2 hari, sistem **menolak melakukan inspeksi rumah** dan langsung mengarahkan ke Puskesmas/MTBS; setelah disimulasikan rumah sehat untuk pencegahan, juri melihat foto bak air terbuka dan barang bekas menghasilkan kartu aksi konkret 3M Plus beserta peringatan jujur bahwa pemeriksaan jentik tetap memakai senter oleh penghuni.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2G / B2B2C Komunitas** melalui kontrak program pencegahan DBD/ISPA Dinas Kesehatan Kota/Kabupaten, dana desa/kelurahan untuk kader Jumantik, atau program CSR/asuransi kesehatan mikro (paket pengawasan kesehatan lingkungan rumah tangga). Asumsi harga: **Rp 10.000 per rumah tangga per bulan** `[ASUMSI]`.
- **Unit Economics Jujur (per 1 Rumah Tangga / Bulan, kurs Rp 16.000/USD):**
  - *Biaya Inferensi AI:* 1 inspeksi lengkap 4 foto/bulan (`Gemini 2.0 Flash`: ~6.000 in, 1.200 out = $0,00162) + 2 tindak lanjut evaluasi ringan (~6.000 in, 2.000 out = $0,0021) = $0,00372 ≈ **Rp 60 / rumah tangga / bulan**.
  - *Biaya Kanal Pesan:* 3 pengingat mingguan kuras bak/cek tatakan via WhatsApp Utility Indonesia = 3 × Rp 396 ≈ **Rp 1.188 / bulan**.
  - *Biaya Hosting & Penyimpanan:* **Rp 1.000 / bulan** `[ASUMSI]`.
  - *Biaya Operasional & Dukungan Kader:* **Rp 1.200 / bulan** `[ASUMSI]`.
  - *Amortisasi Tata Kelola Ahli Kesling & Edukasi:* **Rp 1.000 / bulan** `[ASUMSI]`.
  - **Total COGS Lengkap:** Rp 60 + Rp 1.188 + Rp 1.000 + Rp 1.200 + Rp 1.000 = **Rp 4.448 / rumah tangga / bulan**.
  - **Perbandingan Margin:** *AI Inference Cost Margin* = (10.000 − 60) / 10.000 = **99,4%**, sedangkan **Margin Kotor Sebenarnya (*Real Gross Margin*)** = (10.000 − 4.448) / 10.000 = **55,5%**.
  - *Catatan CAC & Churn:* Penjualan melalui kelurahan/Puskesmas/CSR memangkas CAC per rumah tangga dibanding pemasaran B2C mandiri; tantangan *churn* warga adalah kelelahan inspeksi setelah bulan ke-2, sehingga frekuensi inspeksi foto dibatasi cukup 1 kali per bulan dengan pengingat mingguan super ringkas.
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 3.3** (memerangi penyakit menular tropis seperti dengue) dan **SDG 11.1** (meningkatkan ketahanan kualitas lingkungan permukiman sehat bagi keluarga berpenghasilan rendah).

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **1. Pemahaman Masalah & Relevansi Tema (20%):** Menggandengkan dua penyakit musiman-endemik paling membebani rumah tangga Indonesia (210.644 kasus DBD hingga Okt 2024 dan ISPA balita) dengan intervensi preventif rumah tangga yang sering terabaikan oleh aplikasi medis kuratif.
- **2. Inovasi & Kualitas Solusi (20%):** Mengubah tugas inspeksi 3M Plus dan kualitas udara ruang yang abstrak menjadi panduan visual kontekstual tanpa memaksa keluarga membeli perangkat sensor mahal.
- **3. Rancangan Implementasi AI (20%):** Kerendahan hati teknis yang kuat—tidak memaksakan VLM melakukan hal mustahil secara optik (mendeteksi jentik mikroskopis atau PM2.5), melainkan berkolaborasi dengan mata manusia dan *rule engine* deterministik. *Yang harus dibuktikan ke juri:* akurasi pengenalan wadah penampung air terbuka pada foto kamar mandi/teras nyata.
- **4. Kelayakan Bisnis & Keberlanjutan (15%):** Biaya AI per rumah tangga sangat rendah (Rp 60/bulan), sehingga pengeluaran dominan justru pada kanal pesan (Rp 1.188/bulan) dan dukungan kader yang sudah dihitung transparan. *Yang harus dibuktikan:* kesediaan kelurahan/CSR membiayai paket pencegahan musiman menjelang musim hujan.
- **5. Potensi Dampak Transformasional (15%):** Potensi penguatan kader 1 Rumah 1 Jumantik secara masif di kawasan padat penduduk. *Yang harus dibuktikan:* validasi ahli kesehatan lingkungan dan uji coba lapangan kecil bersama kader Jumantik nyata.
- **6. Kualitas Penyampaian & UX (10%):** Alur jelas dari *screening* gejala akut → 4 foto sudut rumah → kartu aksi murah 3M Plus & sirkulasi udara.
