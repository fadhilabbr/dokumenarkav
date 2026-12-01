# LAPORAN EVALUASI MUTU & ADVERSARIAL REVIEW (ANALYSIS.MD)
## Penilaian Kritis Proposal Hackvidia 11.0 ITB — Batch 2
**Target Berkas:**
1. `plans/plan_learning_growth_terampilvokasi_iter1.md` (TerampilVokasi AI — Subtema 4: Learning & Growth)
2. `plans/plan_inclusive_access_suarawarga_iter1.md` (SuaraWarga AI — Subtema 1: Inclusive Access)

**Penyusun:** `reviewer_plans_2` (Teamwork Reviewer & Adversarial Critic)  
**Pedoman Acuan:** `AGENT.md` (Pedoman Anti-Halusinasi, Checklist Seksi 12, Integritas COGS, Kepatuhan UU PDP No. 27/2022)  
**Tanggal Evaluasi:** 13 November 2026  
**Status Rekomendasi / Verdict:** **REQUEST_CHANGES**

---

## 1. Ringkasan Eksekutif Hasil Review

Secara keseluruhan, kedua dokumen proposal (`plan_learning_growth_terampilvokasi_iter1.md` sepanjang 657 baris dan `plan_inclusive_access_suarawarga_iter1.md` sepanjang 680 baris) menunjukkan kerja rekayasa arsitektur yang sangat komprehensif, terstruktur rapi ke dalam 10 bab lengkap, mematuhi kuota panjang (~600–800 baris), serta bebas dari manipulasi skor fiktif dewan juri (seperti "96/100" atau "rekomendasi juara #1"). Keduanya juga secara disiplin menyertakan sitasi resmi (BPS Sakernas 2024, BPS Susenas 2023, Kemendikbudristek, Ombudsman RI 2024) serta pelabelan status epistemik (`[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, `[HIPOTESIS]`).

Namun, melalui pengujian adversarial (*adversarial stress-testing*) dan audit kepatuhan kaku terhadap **Checklist Seksi 12 `AGENT.md`**, ditemukan sejumlah cacat kritis, inkonsistensi matematis finansial, pelanggaran aturan pustaka komersial, serta lubang kebocoran privasi data yang berisiko fatal jika dipertahankan di hadapan dewan juri ITB.

### Ringkasan Temuan Utama:
1. **[CRITICAL - SUPERLATIVE VIOLATION]** Penyelundupan kata superlatif terlarang `"Sempurna Berbasis Suara Lisan (Zero Reading Barrier)"` pada Tabel 10.1 `plan_inclusive_access_suarawarga_iter1.md` baris 655, yang secara langsung melanggar aturan AGENT.md Seksi 3 dan berkontradiksi dengan checklist mandiri di baris 667.
2. **[CRITICAL - PRIVACY REGEX LEAKAGE]** Skrip redaksi privasi suara pada SuaraWarga AI menggunakan formula `RegexReplace(RawAudioText, \d{16}, "[NOMOR_TEREDAKSI]")`. Formula ini **gagal total** di dunia nyata karena warga lansia yang menuturkan NIK dalam Basa Jawa/Indonesia akan ditranskripsikan oleh STT sebagai kata bilangan ("tiga dua nol satu...", "telu loro kosong siji..."), bukan deretan 16 digit angka kontinu, sehingga NIK warga bocor mentah-mentah ke prompt LLM cloud pihak ketiga.
3. **[MAJOR - UNOFFICIAL REVERSE-ENGINEERED LIBRARY]** Kedua proposal mengandalkan pustaka tidak resmi `edge-tts` (wrapper tidak resmi dari fitur browser Microsoft Edge) dan mengklaimnya sebagai solusi komersial berbiaya "Rp 0,00". Hal ini melanggar secara eksplisit aturan AGENT.md Seksi 4 Butir 3 (larangan memakai pustaka tidak resmi untuk solusi komersial).
4. **[MAJOR - FINANCIAL MODEL CONTRADICTIONS]** 
   - Kedua proposal melanggar **AGENT.md Seksi 5 Butir 4**: pendapatan tahun pertama dihitung dengan mengalikan jumlah pengguna akhir tahun langsung dengan 12 bulan (asumsi 100% langsung membayar di bulan pertama tanpa kurva pertumbuhan bertahap).
   - Pada SuaraWarga AI Tabel 7.3, terjadi **penghitungan ganda (double-counting)**: COGS per sesi (Rp 234,95) yang sudah mencakup sewa server dan cadangan pemeliharaan dikalikan ke volume sesi, kemudian ditambahkan lagi baris terpisah untuk biaya server cloud dan operasional lapangan.
   - Pada TerampilVokasi AI, biaya Cloudflare R2 dihitung Rp 1,92 per video (tarif bulanan), namun diperlakukan sebagai biaya sekali bayar, padahal berkas disimpan selama 12 bulan (pengecilan biaya penyimpanan hingga 12x).
5. **[MAJOR - DOMAIN FEASIBILITY & PHYSICAL SENSOR LIMIT]** Pada TerampilVokasi AI, sistem mengklaim mengevaluasi cacat rigi las (porositas, undercut, keseragaman) secara visual dari frame video 60 detik saat proses pengelasan berlangsung. Secara ilmu metalurgi dan teknik pengelasan SMAW, busur api menghasilkan silau ekstrem dan cairan logam las tertutup oleh terak cair (*molten slag*). Kualitas rigi las baru bisa diinspeksi setelah terak dibersihkan dengan palu terak (*post-weld inspection*), bukan saat pengelasan berlangsung.
6. **[MAJOR - USABILITY LOGIC CONTRADICTION]** Pada SuaraWarga AI, Persona 1 (Mbah Sumiati) didefinisikan buta aksara Latin total (tidak bisa membaca sama sekali), namun pada alur perjalanan pengguna diklaim mampu menuliskan nama dan mengisi formulir kertas sendiri hanya dengan mendengarkan panduan suara. Orang buta huruf tidak bisa menulis huruf alfabet tanpa pendamping fisik.
7. **[MINOR - INCOMPLETE LATENCY BUDGET]** SuaraWarga AI hanya menyajikan anggaran latensi 7 tahap untuk modalitas dialog suara (p50: 1.833 ms), namun menghilangkan alokasi latensi jalur kritis untuk modalitas pemindaian visual formulir (ingest foto, canvas masking, template matching, dan inferensi VLM).

---

## 2. Analisis Rinci: TerampilVokasi AI (`plan_learning_growth_terampilvokasi_iter1.md`)

### 2.1 Verifikasi Struktur & Kelengkapan Bab
- **Jumlah Baris:** 657 baris (Memenuhi rentang target 600–800 baris).
- **Kelengkapan Bab:** 10 bab lengkap (Bab 1 s.d. Bab 10) tersaji secara runtut dan mendalam.
- **Nilai Positif:** Dekonstruksi masalah berbasis data Sakernas BPS 2024 (TPT SMK 9,01%) dan Tracer Study Vokasi 2024 sangat tajam. Penyelarasan kerangka kerja HCAI Ben Shneiderman (High Automation + High Human Control) melalui *Teacher Attestation Seal* (HMAC-SHA256) memberikan pembeda yang sangat solid dibanding ATS konvensional.

### 2.2 Temuan & Evaluasi Kritis

#### Temuan 1: Pelanggaran Penggunaan Pustaka Tidak Resmi pada Rekayasa Komersial (AGENT.md Seksi 4 Butir 3)
- **Lokasi:** Bab 4.4 (Baris 371), Bab 7.1 (Baris 477), Bab 8.2 (Baris 560).
- **Kutipan:**  
  `sistem mengintegrasikan Web Audio API pada antarmuka web peramban dengan model suara neural Microsoft Edge-TTS (id-ID-ArdiNeural ... dan id-ID-GadisNeural)`  
  `- **Audio Synthesizer:** Microsoft Edge-TTS Python Library (edge-tts).`
- **Analisis Pelanggaran:**  
  AGENT.md Seksi 4 Butir 3 menyatakan secara tegas:  
  *"Jangan menyebut pustaka tidak resmi sebagai solusi berlisensi komersial. Periksa lisensi dan syarat layanan (contoh: pustaka yang membungkus layanan pihak ketiga tanpa API resmi adalah risiko keandalan dan hukum)."*  
  Pustaka Python `edge-tts` adalah wrapper tidak resmi (*reverse-engineered*) terhadap layanan aksesibilitas peramban Microsoft Edge. Microsoft berhak sewaktu-waktu memblokir token akses atau mengubah endpoint tanpa pemberitahuan. Mengandalkan `edge-tts` sebagai komponen arsitektur B2G/B2B komersial berisiko kegagalan sistem total dan pelanggaran Term of Service (TOS) Microsoft.
- **Rekomendasi Perbaikan:**  
  Ubah deskripsi arsitektur: posisikan `edge-tts` secara jujur sebagai *development mock/hackathon prototype only*. Untuk produksi komersial, masukkan alokasi biaya resmi Microsoft Azure Cognitive Services Speech API (tarif resmi ~$16 per 1 juta karakter, atau sekitar Rp 8–Rp 16 per giliran suara), ATAU gunakan model open-source berlisensi bebas yang di-hosting mandiri di server lokal seperti Piper TTS / Coqui TTS.

#### Temuan 2: Batas Fisika dan Domain Rekayasa Pengelasan (Physics & Metallurgy Feasibility)
- **Lokasi:** Bab 4.1 Layer 3 (Baris 222), Bab 4.2 (Baris 261–274), Bab 9.1 & 9.2 (Baris 617–618).
- **Kutipan:**  
  `Layer 3: Evaluasi Kualitas Visual Benda Kerja (Porositas, undercut, kelurusan rigi las)`  
  `class WeldQualityInspection(BaseModel): bead_uniformity_score: int ... porosity_detected: bool ... undercut_detected: bool`  
  `Silau busur api menutupi detail plat. Unggah 1 foto makro hasil pengelasan setelah kerak terak dibersihkan.`
- **Analisis Masalah:**  
  Terdapat kontradiksi rekayasa internal:
  1. Pada proses las busur listrik (SMAW), busur api menyala dengan intensitas cahaya sangat tinggi ($>10.000\text{ lumens}$) dan suhu $>3.000^\circ\text{C}$.
  2. Selama busur menyala, logam cair tertutup oleh terak cair (*slag*) pelindung. Cacat las seperti porositas (gelembung udara yang terperangkap) atau *undercut* (groove termakan pada tepi plat) **tidak mungkin terlihat secara visual** sampai terak membeku, dingin, dan diketok lepas dengan palu terak (*chipping hammer*).
  3. Dokumen mengklaim mengekstrak `WeldQualityInspection` dari 15 frame video rekaman saat siswa sedang mengelas (Baris 205). Namun di Bab 9.2, sistem mengakui bahwa jika silau $>85\%$, sistem menolak memprediksi rigi las dan meminta unggah foto makro setelah terak dibersihkan.
- **Rekomendasi Perbaikan:**  
  Perjelas pemisahan modalitas input:
  - Video 60 detik **hanya digunakan** untuk mengevaluasi: K3/APD (Layer 1) dan Kinematika Kerja (Layer 2: sudut elektroda $70^\circ-80^\circ$, kestabilan kecepatan tarik).
  - Evaluasi Kualitas Rigi Las (Layer 3: porositas, undercut, keseragaman) **wajib menggunakan 1 foto makro terpisah** yang diambil setelah terak dibersihkan. Ini sejalan dengan praktik bengkel vokasi nyata dan menunjukkan kematangan praktis di hadapan juri teknik mesin/industri ITB.

#### Temuan 3: Penyimpangan Model Finansial Tahun Pertama & Biaya Penyimpanan Kumulatif
- **Lokasi:** Bab 7.1 (Baris 474–475), Bab 7.2 (Baris 498–501), Bab 7.3 Tabel Pro-Forma (Baris 517–526).
- **Analisis Masalah:**
  1. **Pelanggaran AGENT.md Seksi 5 Butir 4 (Pertumbuhan Bertahap):**  
     Pada Tahun 1, tertulis 65 Bengkel Lokal menghasilkan pendapatan Rp 38.220.000.  
     Kalkulasi: $65 \times \text{Rp }49.000 \times 12\text{ bulan} = \text{Rp }38.220.000$.  
     Ini mengasumsikan ke-65 bengkel langsung berlangganan sejak bulan ke-1! Hal ini melanggar aturan AGENT.md: *"Pendapatan tahun pertama harus mencerminkan pertumbuhan bertahap, bukan jumlah pengguna akhir tahun × 12 bulan."*
  2. **Biaya Penyimpanan Cloud (Cloudflare R2):**  
     Biaya R2 adalah $\$0,015/\text{GB/bulan}$. Dokumen menulis biaya penyimpanan per video Rp 1,92. Namun jika video disimpan selama 12 bulan (masa retensi portofolio), biaya penyimpanan sebenarnya adalah $12 \times \text{Rp }1,92 = \text{Rp }23,04$ per video. Memasukkan Rp 1,92 ke dalam total COGS tahunan siswa ($12 \times \text{Rp }21,68 = \text{Rp }260,16$) mengabaikan sifat berulang bulanan (*recurring monthly storage cost*).
- **Rekomendasi Perbaikan:**  
  - Terapkan kurva adopsi bertahap pada Tahun 1 (misal rata-rata 30–35 bengkel aktif tertimbang bulanan, sehingga pendapatan Tahun 1 berada di kisaran Rp 18–20 juta).
  - Perbaiki formula retensi penyimpanan: cantumkan bahwa biaya penyimpanan kumulatif 12 tugas video per tahun adalah sekitar $\text{Rp }150–250$ per siswa/tahun.

---

## 3. Analisis Rinci: SuaraWarga AI (`plan_inclusive_access_suarawarga_iter1.md`)

### 3.1 Verifikasi Struktur & Kelengkapan Bab
- **Jumlah Baris:** 680 baris (Memenuhi rentang target 600–800 baris).
- **Kelengkapan Bab:** 10 bab lengkap (Bab 1 s.d. Bab 10).
- **Nilai Positif:** Pemilihan masalah sangat empatik dan menyentuh akar rumput (16,57% lansia buta huruf, pemerasan calo Rp 150rb–1,5jt, hak Rp 0 UU 24/2013). Pendekatan *Client-Side Canvas Masking* sebelum transmisi citra adalah konsep pelindungan privasi UU PDP No. 27/2022 yang sangat elegan di atas kertas.

### 3.2 Temuan & Evaluasi Kritis

#### Temuan 1: [CRITICAL] Penggunaan Superlatif Terlarang pada Tabel Kompetitor (AGENT.md Seksi 3)
- **Lokasi:** Bab 10.1 Tabel Komparasi Solusi Eksisting (Baris 655).
- **Kutipan:**  
  `| **Aksesibilitas bagi Buta Huruf** | Dilayani manual namun rentan diperas dan ditipu | Gagal total (wajib membaca teks & instruksi biometrik) | Gagal total (wajib mengetik dan membaca teks layar HP) | **Sempurna Berbasis Suara Lisan (Zero Reading Barrier)** |`
- **Analisis Pelanggaran:**  
  AGENT.md Seksi 3 menyatakan:  
  *"Agen tidak boleh menulis: Klaim absolut: '100%', '0%', 'nol halusinasi', 'zero leakage', 'zero bias', 'tanpa risiko', 'tak tertandingi', 'sempurna'..."*  
  Kata **"Sempurna"** adalah klaim superlatif mutlak. Lebih parah lagi, di Bab 10.2 Baris 667, tim menulis tanda centang:  
  `- [x] **Butir 3: Nol Klaim Superlatif:** Tidak ada kata-kata ... "sistem sempurna tanpa risiko".`  
  Ini merupakan kontradiksi telanjang antara isi tabel di baris 655 dengan lembar verifikasi mandiri di baris 667! Di hadapan juri ITB yang teliti, kesalahan ini akan dinilai sebagai inkonsistensi integritas dokumen.
- **Rekomendasi Perbaikan:**  
  Ganti frasa `"Sempurna Berbasis Suara Lisan (Zero Reading Barrier)"` menjadi `"Aksesibilitas Lisan Multilingual Berpusat Manusia (Mengeliminasi Beban Literasi Teks)"`. Hapus kata "Gagal total" pada kolom kompetitor dan ganti dengan deskripsi teknis obyektif (misal: "Memiliki hambatan literasi teks tinggi").

#### Temuan 2: [CRITICAL] Cacat Fatal Skrip Redaksi Privasi Suara (Regex PII Leakage)
- **Lokasi:** Bab 4.3 Butir 3 (Baris 367) & Bab 8.3 (Baris 589).
- **Kutipan:**  
  `Transkripsi Teredaksi = RegexReplace(RawAudioText, \d{16}, "[NOMOR_TEREDAKSI]")`  
  `Di sisi klien, kami menerapkan filter regex akustik yang mendeteksi deretan angka lisan 16 digit dan langsung menggantinya dengan token [NOMOR_TEREDAKSI]...`
- **Analisis Masalah:**  
  Ini adalah cacat arsitektur privasi yang fatal:
  1. Regular expression `\d{16}` hanya cocok jika input berupa 16 karakter digit angka berurutan tanpa spasi (misalnya `"3201012304560001"`).
  2. Model Speech-to-Text (Whisper / Google STT) ketika mendengarkan warga berbicara dalam bahasa lisan (Indonesia atau Basa Jawa) mentranskripsikan ucapan menjadi **kata-kata teks**, misalnya:  
     `"tiga dua kosong satu nol satu..."` atau `"tiga puluh dua nol satu..."` atau dalam Basa Jawa `"tiga kalih nol setunggal..."`!
  3. Pola regex `\d{16}` **TIDAK AKAN PERNAH MENGENALI ATAU MENYENSOR** deretan kata bilangan tersebut!
  4. Akibatnya, nomor NIK yang diucapkan warga akan lolos 100% tanpa sensor dan terkirim mentah-mentah ke Google Gemini / OpenAI!
  5. Klaim pada Bab 5.2 Tahap 3 (Baris 407: *"SAMA SEKALI TIDAK MENGANDUNG NIK... DI SERVER PIHAK KETIGA"*) menjadi gugur dan berstatus **HALUSINASI ARSITEKTUR**.
- **Rekomendasi Perbaikan:**  
  - Jangan gunakan regex `\d{16}` sederhana. Rancang modul *Named Entity Recognition (NER) / Number-Word Normalizer* yang memetakan kata bilangan daerah/Indonesia ke representasi numerik sebelum redaksi.
  - Tambahkan aturan keamanan deterministik: **Sistem secara proaktif melarang warga menyebutkan nomor NIK melalui suara**. Sistem cukup meminta warga mencocokkan fisik kartu tanda pengenal tanpa perlu mendiktekan 16 digit angka ke sistem audio.

#### Temuan 3: Kontradiksi Logika Persona Buta Aksara Total vs Pengisian Formulir Mandiri
- **Lokasi:** Bab 2.1 Persona 1 (Baris 99) vs Bab 2.2 Tabel Perjalanan Pengguna Fase 2 & Fase 5 (Baris 130 & 133).
- **Kutipan:**  
  Persona 1 (Mbah Sumiati): *"Buta huruf alfabet Latin secara total. Tidak dapat membaca tulisan apa pun di layar ponsel."*  
  Fase 2: *"Mbah, teng kotak nomer setunggal niki, kedah dipun serat asmanipun panjenengan jangkep... Mbah Sumiati melangkah ke loket resmi dengan percaya diri membawa map dokumen yang telah tersusun rapi dan terisi benar..."*
- **Analisis Masalah:**  
  Jika seseorang buta aksara total (tidak bisa membaca maupun menulis huruf Latin), instruksi audio yang mengatakan *"Tolong tulis nama lengkap panjenengan di kotak nomor satu"* **tidak mungkin bisa dijalankan secara mandiri** oleh orang tersebut. Warga buta huruf tidak tahu bagaimana menggambar huruf "S-U-M-I-A-T-I" di atas kertas!
  Menyajikan alur di mana Mbah Sumiati sendirian berhasil mengisi formulir dan berangkat ke loket tanpa calo adalah narasi yang terputus dari kenyataan sosial lapangan.
- **Rekomendasi Perbaikan:**  
  Tegaskan peran **Kader Desa / Pendamping Keluarga (Co-Pilot)** pada alur interaksi:
  SuaraWarga AI memberdayakan Mbah Sumiati untuk *memahami haknya dan memverifikasi data*, sementara tindakan fisik menuliskan nama di atas kertas dilakukan oleh kader posyandu (Ibu Anisa) atau anggota keluarga muda yang mendampingi. Ini jauh lebih manusiawi, kredibel, dan membuktikan pemahaman mendalam tentang lanskap sosial desa.

#### Temuan 4: Model Finansial Tahun Pertama & Penghitungan Ganda (Double-Counting COGS)
- **Lokasi:** Bab 7.3 Tabel Pro-Forma (Baris 520–530).
- **Analisis Masalah:**
  1. **Pertumbuhan Bertahap (AGENT.md Seksi 5 Butir 4):**  
     Tahun 1: $40\text{ Desa} \times \text{Rp }250.000/\text{bln} \times 12\text{ bulan} = \text{Rp }120.000.000$.  
     Mengasumsikan ke-40 desa langsung aktif di bulan Januari Tahun 1.
  2. **Penghitungan Ganda (Double-Counting):**  
     Pada Bab 7.2 Baris 494, total COGS per sesi dihitung Rp 234,95 (terdiri dari STT Rp 192, LLM Rp 2,95, Server VPS Rp 25, dan Cadangan Pemeliharaan Lapangan Rp 15).  
     Pada Tabel 7.3:  
     - Baris "Beban Pokok COGS AI": $48.000\text{ sesi} \times \text{Rp }234,95 = \text{Rp }11.277.600$ (dibulatkan Rp 11.280.000).  
     - Namun di bawahnya, dicantumkan LAGI:  
       `Beban Server Cloud & WebRTC: Rp 8.400.000`  
       `Beban Operasional Lapangan & Training: Rp 45.000.000`  
     Artinya komponen server dan operasional lapangan dihitung dua kali (di dalam tarif satuan sesi dan di baris terpisah)!
- **Rekomendasi Perbaikan:**  
  - Di baris COGS AI, gunakan murni biaya komputasi AI ($\text{Rp }194,95 \times 48.000 = \text{Rp }9.357.600$).
  - Sesuaikan kurva pertumbuhan desa Tahun 1 menjadi rata-rata 20 desa tertimbang (pendapatan realistis Rp 60.000.000).

#### Temuan 5: Ketiadaan Anggaran Latensi untuk Alur Pemindaian Visual Formulir
- **Lokasi:** Bab 6.1 Tabel Alokasi Latensi Jalur Kritis (Baris 429–441).
- **Analisis Masalah:**  
  Tabel 6.1 hanya menghitung latensi transmisi audio percakapan 2 detik (p50: 1.833 ms, p95: 3.200 ms).  
  Padahal SuaraWarga AI memiliki dua fitur utama: (1) Dialog suara daerah dan (2) *Client-Masked Visual Form Explainer* (mengambil foto formulir F-1.01, melakukan deteksi template di canvas, masking NIK, transmisi citra teredaksi, nalar VLM Gemini Flash, dan sintesis panduan suara).  
  Menghilangkan jalur kritis visual melanggar prinsip keutuhan anggaran latensi AGENT.md Seksi 5 Butir 5.
- **Rekomendasi Perbaikan:**  
  Tambahkan tabel latensi sekunder untuk *Visual Form Scanning Critical Path* (p50: ~3,8 detik, p95: ~6,2 detik) yang merinci durasi rendering canvas masking lokal, uplink citra, inferensi VLM, dan sintesis TTS awal.

---

## 4. Matriks Audit Kepatuhan Mandiri AGENT.md (Kedua Proposal)

| Butir Checklist AGENT.md | Evaluasi TerampilVokasi AI | Evaluasi SuaraWarga AI | Catatan Reviewer |
|---|---|---|---|
| **1. Pelabelan Epistemic Tagging** | **LULUS** (`[TERVERIFIKASI]`, `[ASUMSI]`, dll) | **LULUS** (`[TERVERIFIKASI]`, `[ASUMSI]`, dll) | Seluruh angka makro tersitasi BPS & instansi resmi. |
| **2. Nol Skor Penilaian Diri Juri** | **LULUS** (Bebas klaim "96/100", "juara 1") | **LULUS** (Bebas klaim "99/100", "juara 1") | Tidak ada penilaian mandiri arogan. |
| **3. Nol Superlatif & Klaim Absolut** | **LULUS BERSYARAT** (Ada penekanan "100% kendali guru") | **GAGAL (VIOLATION)** (Ada kata `"Sempurna"`, `"Gagal total"`) | Wajib direvisi pada Tabel 10.1 SuaraWarga AI baris 655. |
| **4. Verifikasi Model & Lisensi API** | **GAGAL (VIOLATION)** (Menggunakan `edge-tts` komersial) | **GAGAL (VIOLATION)** (Menggunakan `edge-tts` komersial) | Melanggar Seksi 4 Butir 3 (pustaka wrapper tidak resmi). |
| **5. Konsistensi Perhitungan Internal**| **GAGAL** (Seksi 5 Butir 4: Revenue Thn 1 flat 12 bulan) | **GAGAL** (Seksi 5 Butir 4 & Double-counting COGS) | Wajib perbaiki kurva kohor pertumbuhan bertahap. |
| **6. Kelengkapan Komponen COGS** | **LULUS BERSYARAT** (R2 bulanan dihitung sekali) | **LULUS BERSYARAT** (Ada double counting baris tabel) | Struktur rincian biaya sudah sangat transparan. |
| **7. Data Flow Trace & UU PDP 2022** | **LULUS** (Face blur on-device, zero PII to AI) | **GAGAL** (Regex suara `\d{16}` bocorkan NIK ke LLM) | Regex audio harus diganti dengan larangan dikte NIK. |
| **8. Fitur Berisiko & Reject-by-Default**| **LULUS** (Pohon keputusan reject silau/buram) | **LULUS** (Pohon keputusan reject STT/template) | Matriks kegagalan dan penolakan dirancang matang. |
| **9. Pemisahan 24 Jam yang Jujur** | **LULUS** (4 Kuadran: Live, Mock, Cache, Roadmap) | **LULUS** (4 Kuadran: Live, Mock, Cache, Roadmap) | Pemisahan panggung dan simulasi sangat transparan. |
| **10. Persona Dilabeli Hipotesis** | **LULUS** (Semua persona berlabel `[HIPOTESIS]`) | **LULUS** (Semua persona berlabel `[HIPOTESIS]`) | Menghindari klaim wawancara yang belum terjadi. |
| **11. Komparasi Kompetitor Seimbang**| **LULUS** (Komparasi teknis proporsional) | **LULUS BERSYARAT** (Ada frasa "Gagal total") | Perlu diperhalus agar tidak terkesan strawman. |
| **12. Integritas Bahasa & HCAI** | **LULUS** (Fokus pada harkat martabat guru & siswa)| **LULUS** (Fokus pada keadilan sosial warga rentan) | Nada tulisan membumi dan empatik. |

---

## 5. Rekomendasi Tindakan Perbaikan Konkret (Actionable Fixes)

Untuk meloloskan kedua proposal menuju persetujuan final (APPROVE) pada iterasi berikutnya, tim penyusun wajib melakukan revisi terarah sebagai berikut:

### Perbaikan Wajib untuk TerampilVokasi AI (`plan_learning_growth_terampilvokasi_iter1.md`):
1. **Ganti Deskripsi Synthesizer TTS:** Posisikan `edge-tts` murni sebagai purwarupa demo 24 jam. Pada arsitektur komersial Bab 4.4 dan Bab 7, gunakan lisensi resmi Azure AI Speech ($16/1M karakter) atau Piper TTS on-premise, dengan estimasi biaya Rp 15 per evaluasi.
2. **Koreksi Logika Inspeksi Rigi Las:** Pisahkan secara tegas bahwa ekstraksi 15 frame video kerja las difokuskan untuk evaluasi kepatuhan APD/K3 dan kinematika sudut stang las ($70^\circ-80^\circ$). Evaluasi mutu rigi las (porositas/undercut) dilakukan pada 1 foto makro setelah sambungan bersih dari kerak terak.
3. **Koreksi Model Kohor Finansial Tahun 1:** Terapkan faktor ramp-up bulanan pada pendapatan bengkel UMKM di Tahun 1 (misal rata-rata 32 bengkel aktif sepanjang tahun = Rp 18.816.000). Hitung biaya penyimpanan Cloudflare R2 secara kumulatif untuk siklus 12 bulan portofolio aktif.

### Perbaikan Wajib untuk SuaraWarga AI (`plan_inclusive_access_suarawarga_iter1.md`):
1. **Hapus Seluruh Kata Superlatif Terlarang:** Pada Tabel 10.1 baris 655, ubah frasa `"Sempurna Berbasis Suara Lisan (Zero Reading Barrier)"` menjadi `"Aksesibilitas Lisan Berpusat Manusia (Mengeliminasi Beban Literasi Teks)"`. Hapus kata `"Gagal total"` dan ganti dengan deskripsi limitasi teknis.
2. **Perbaiki Protokol Privasi Audio NIK (Anti-Leakage):** Hapus formula `RegexReplace(..., \d{16}, ...)` yang keliru. Ganti dengan aturan deterministik: *Sistem secara tegas melarang warga menyebutkan nomor identitas NIK secara vokal*. Warga hanya diarahkan menunjukkan fisik dokumen ke kamera dengan sensor canvas lokal.
3. **Harmonisasi Alur Pengguna Buta Aksara:** Perjelas di Bab 2.2 bahwa interaksi pengisian fisik dokumen melibatkan pendamping desa/kader Posyandu sebagai *hands-on co-pilot*, sementara SuaraWarga AI bertindak sebagai pemandu suara independen yang memverifikasi kebenaran hak dan biaya Rp 0.
4. **Koreksi Model Keuangan & Eliminasi Double-Counting:** Bersihkan Tabel 7.3: pastikan baris COGS AI hanya memuat biaya Whisper STT + Gemini Flash, sehingga tidak terjadi tumpang tindih dengan baris beban sewa server dan operasional lapangan. Sesuaikan pendapatan adopsi desa Tahun 1 ke kurva bertahap.
5. **Tambahkan Anggaran Latensi Pemindaian Dokumen:** Tambahkan sub-tabel latensi untuk modalitas pemindaian visual formulir pada Bab 6.1.
