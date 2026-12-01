# HANDOFF REPORT — REVIEWER_PLANS_2
## Tinjauan Kualitas & Uji Adversarial Proposal Solusi Baru (Batch 2)

**Penyusun:** `reviewer_plans_2` (Teamwork Reviewer & Adversarial Critic)  
**Tujuan Evaluasi:** Penilaian independen dan pengujian adversarial terhadap dua proposal teknis Hackvidia 11.0 ITB:
1. `d:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md` (TerampilVokasi AI)
2. `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md` (SuaraWarga AI)
**Status Putusan (Verdict):** **REQUEST_CHANGES**

---

### 1. Observation (Pengamatan Faktual)

Berdasarkan penelusuran berkas secara menyeluruh dan eksekusi perintah analisis kode/teks, diamati fakta-fakta spesifik sebagai berikut:

1. **Kelengkapan Dokumen & Panjang Baris:**
   - `plan_learning_growth_terampilvokasi_iter1.md`: 657 baris (10 bab lengkap).
   - `plan_inclusive_access_suarawarga_iter1.md`: 680 baris (10 bab lengkap).
   - Kedua berkas berada dalam batas rentang standar ~600–800 baris.
2. **Ketiadaan Skor Juri Buatan & Label Epistemik:**
   - Tidak ditemukan manipulasi skor fiktif dewan juri (seperti "96/100", "juara #1").
   - Data statistik makro (BPS Sakernas 2024, BPS Susenas 2023, Kemendikbudristek, Ombudsman RI 2024, UU 24/2013) telah memuat label eksplisit: `[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, `[HIPOTESIS]`.
3. **Penyelundupan Superlatif Terlarang pada SuaraWarga AI:**
   - Pada `plan_inclusive_access_suarawarga_iter1.md` Bab 10.1 Baris 655 ditemukan teks:
     `| **Aksesibilitas bagi Buta Huruf** | Dilayani manual namun rentan diperas dan ditipu | Gagal total (wajib membaca teks & instruksi biometrik) | Gagal total (wajib mengetik dan membaca teks layar HP) | **Sempurna Berbasis Suara Lisan (Zero Reading Barrier)** |`
   - Pada Bab 10.2 Baris 667, tim menandai centang:
     `- [x] **Butir 3: Nol Klaim Superlatif:** Tidak ada klaim absolut seperti ... "sistem sempurna tanpa risiko".`
   - Terdapat kata terlarang `"Sempurna"`, `"Gagal total"`, dan `"Zero Reading Barrier"` yang melanggar aturan AGENT.md Seksi 3 dan bertentangan dengan checklist mandirinya.
4. **Cacat Skrip Redaksi Privasi Suara pada SuaraWarga AI:**
   - Pada `plan_inclusive_access_suarawarga_iter1.md` Bab 4.3 Baris 367 dan Bab 8.3 Baris 589:
     `Transkripsi Teredaksi = RegexReplace(RawAudioText, \d{16}, "[NOMOR_TEREDAKSI]")`
   - Model STT mentranskripsikan suara manusia ke dalam kata bilangan bahasa lisan (misal: "tiga dua nol satu...", "telu loro..."), bukan 16 digit angka mentah tanpa spasi. Pola `\d{16}` tidak akan memicu penggantian string, sehingga NIK lisan terkirim mentah ke model LLM cloud.
5. **Ketergantungan Pustaka Wrapper Tidak Resmi (Reverse-Engineered) pada Kedua Proposal:**
   - TerampilVokasi AI: Bab 4.4 Baris 371, Bab 8.2 Baris 560: `Microsoft Edge-TTS Python Library (edge-tts)`.
   - SuaraWarga AI: Bab 4.1 Baris 234, Bab 7.1 Baris 477, Bab 8.2 Baris 565: `Microsoft Edge-TTS neural voice model ... berbasis antarmuka pustaka nirlaba open-source = Rp 0,00 (Bebas Biaya API)`.
   - Melanggar AGENT.md Seksi 4 Butir 3: *"Jangan menyebut pustaka tidak resmi sebagai solusi berlisensi komersial."*
6. **Inkonsistensi Model Finansial dan Pelanggaran Seksi 5 Butir 4:**
   - TerampilVokasi AI Bab 7.3 Baris 521: 65 bengkel dikalikan langsung dengan 12 bulan ($65 \times \text{Rp }49.000 \times 12 = \text{Rp }38.220.000$), mengasumsikan seluruh bengkel membayar penuh sejak bulan pertama.
   - SuaraWarga AI Bab 7.3 Baris 524: 40 desa dikalikan langsung dengan 12 bulan ($40 \times \text{Rp }250.000 \times 12 = \text{Rp }120.000.000$), tanpa mencerminkan kurva adopsi bertahap.
   - SuaraWarga AI Bab 7.3 Baris 527–529: Total COGS per sesi (Rp 234,95) dikalikan volume sesi (48.000) menghasilkan Rp 11,28 juta pada baris "COGS AI", lalu di bawahnya ditambahkan lagi baris "Beban Server Cloud & WebRTC (Rp 8,4 juta)" dan "Beban Operasional Lapangan (Rp 45 juta)", padahal biaya server dan operasional prorata sudah masuk dalam angka Rp 234,95 (penghitungan ganda).
   - TerampilVokasi AI Bab 7.1 Baris 474–475: Biaya Cloudflare R2 ditulis Rp 1,92 per video/bulan, namun dimasukkan ke COGS evaluasi seolah-olah biaya retensi satu kali, mengabaikan biaya kumulatif selama 12 bulan masa aktif tugas portofolio.
7. **Batas Fisika Pengelasan pada TerampilVokasi AI:**
   - Bab 4.1 Baris 222 & Bab 4.2 Baris 261–274 mengklaim mendeteksi porositas, undercut, dan keseragaman rigi las dari 15 frame video rekaman kerja. Padahal pada proses las SMAW aktif, cairan logam tertutup oleh terak (*slag*) dan silau busur api ($>85\%$ saturasi piksel). Cacat las visual hanya bisa diperiksa setelah terak dibersihkan (*post-weld chipping*).
8. **Kontradiksi Logika Literasi Pengguna pada SuaraWarga AI:**
   - Persona 1 Mbah Sumiati didefinisikan buta huruf Latin total (Baris 99), namun pada Tabel 2.2 Fase 2 & Fase 5 (Baris 130 & 133) diklaim mampu menuliskan nama dan mengisi formulir kertas secara mandiri berbekal instruksi audio tanpa bantuan juru tulis/pendamping fisik.

---

### 2. Logic Chain (Rantai Logika Penilaian)

1. Dari **Observasi 3**, keberadaan kata `"Sempurna"` pada Tabel 10.1 baris 655 `plan_inclusive_access_suarawarga_iter1.md` merupakan pelanggaran eksplisit terhadap AGENT.md Seksi 3 ("Daftar Larangan: klaim absolut ... 'sempurna'"). Keberadaan klaim ini di samping centang pengakuan mandiri bahwa proposal bebas superlatif (baris 667) merusak kredibilitas integritas tim penyusun di mata juri ITB.
2. Dari **Observasi 4**, fungsi redaksi privasi suara mengasumsikan NIK tertranskripsikan sebagai angka `\d{16}`. Namun sifat bawaan model STT (Whisper/Google STT) pada ujaran lisan dialek lokal adalah menghasilkan representasi kata bilangan ("tiga dua nol satu..."). Akibatnya, regex tidak bekerja, NIK lisan terkirim mentah ke API model pihak ketiga di luar negeri, dan klaim "Zero PII to LLM" serta kepatuhan UU PDP No. 27/2022 gugur secara teknis.
3. Dari **Observasi 5**, ketergantungan pada `edge-tts` sebagai komponen arsitektur produksi berbayar (B2B bengkel dan B2G balai desa) dengan klaim biaya Rp 0,00 melanggar AGENT.md Seksi 4 Butir 3. Pustaka reverse-engineered tanpa SLA resmi pihak Microsoft memiliki risiko pemblokiran endpoint dan pelanggaran lisensi komersial.
4. Dari **Observasi 6**, penghitungan pendapatan tahun pertama tanpa kurva pertumbuhan bertahap melanggar AGENT.md Seksi 5 Butir 4. Adanya *double-counting* beban server/operasional pada SuaraWarga AI dan pengabaian biaya retensi bulanan penyimpanan R2 pada TerampilVokasi AI membuktikan model finansial belum melewati rekalkulasi akuntabel.
5. Dari **Observasi 7**, mengevaluasi cacat rigi las (porositas/undercut) dari rekaman video saat pengelasan SMAW berlangsung adalah cacat konsep domain teknik mesin, karena logam las masih tertutup terak mendidih. Ini rentan dibantah oleh juri teknik mesin atau praktisi industri vokasi.
6. Dari **Observasi 8**, persona buta huruf total yang diarahkan secara lisan untuk menuliskan nama di kotak formulir fisik tanpa peran pendamping manusia menciptakan disonansi logika rancangan HCAI.
7. Oleh karena itu, agar kedua proposal mencapai standar keunggulan ilmiah tertinggi, kebal dari serangan dewan juri, dan mematuhi 100% aturan kerja `AGENT.md`, status akhir dokumen harus dikembalikan untuk perbaikan terarah (**REQUEST_CHANGES**).

---

### 3. Caveats (Batasan dan Asumsi)

1. Evaluasi ini difokuskan secara ketat pada kepatuhan terhadap `AGENT.md`, kelayakan teknis rekayasa sistem multimodal, batas etika & hukum UU PDP 27/2022, serta konsistensi matematika unit economics.
2. Tidak dilakukan uji coba panggilan langsung ke endpoint privat Microsoft Edge-TTS karena keterbatasan sandbox jaringan, namun status lisensi dan sifat reverse-engineered dari pustaka `edge-tts` telah diverifikasi secara definitif melalui dokumentasi resmi repositori open-source publiknya.
3. Estimasi perbaikan kohor finansial tahun pertama didasarkan pada kurva adopsi linier/S-curve wajar produk B2G/B2B rintisan awal di Indonesia.

---

### 4. Conclusion (Kesimpulan & Keputusan)

**VERDICT: REQUEST_CHANGES**

Kedua proposal memiliki kualitas substansi dan narasi HCAI yang luar biasa mendalam, namun **TIDAK BOLEH DILOLOSKAN BEGITU SAJA** sebelum cacat integritas aturan, celah kebocoran privasi audio, dan kesalahan perhitungan finansial diselesaikan.

**Daftar Tindakan Perbaikan Wajib (Action Items):**
1. **SuaraWarga AI:** Hapus kata `"Sempurna"` pada Tabel 10.1 baris 655; ubah menjadi `"Aksesibilitas Lisan Berpusat Manusia"`. Hapus frasa `"Gagal total"` pada kolom kompetitor.
2. **SuaraWarga AI:** Ganti mekanisme redaksi suara regex `\d{16}` dengan penegakan aturan deterministik: *Sistem secara tegas melarang pendiktean nomor NIK lisan*, serta tambahkan peran pendamping desa (*co-pilot*) untuk warga buta aksara total.
3. **Kedua Proposal:** Nyatakan `edge-tts` secara jujur sebagai purwarupa demo panggung 24 jam saja, dan cantumkan anggaran resmi Azure AI Speech ($16/1M char) atau Piper TTS on-premise untuk arsitektur skala produksi.
4. **Kedua Proposal:** Terapkan kurva adopsi bertahap pada pendapatan Tahun 1 (AGENT.md Seksi 5 Butir 4), perbaiki penghitungan ganda beban server pada SuaraWarga AI, dan hitung biaya penyimpanan Cloudflare R2 secara kumulatif tahunan pada TerampilVokasi AI.
5. **TerampilVokasi AI:** Pisahkan inspeksi rigi las visual (porositas/undercut) ke modalitas 1 foto makro pasca-pembersihan terak, sementara rekaman video 60 detik difokuskan murni untuk evaluasi APD/K3 dan kinematika sudut stang las.
6. **SuaraWarga AI:** Tambahkan tabel rincian anggaran latensi untuk jalur kritis pemindaian visual formulir (canvas masking hingga VLM).

---

### 5. Verification Method (Metode Verifikasi Ulang)

Untuk memverifikasi bahwa seluruh revisi telah memenuhi standar sebelum persetujuan final:

1. **Pemeriksaan Kata Terlarang (Grep & Regex):**
   ```powershell
   powershell -Command "Select-String -Path 'plans\plan_inclusive_access_suarawarga_iter1.md' -Pattern 'Sempurna','Gagal total','\d{16}'"
   ```
   *Kondisi Lolos:* Output perintah di atas harus kosong (0 temuan).
2. **Pemeriksaan Pustaka TTS:**
   Periksa Bab 4.4, Bab 7, dan Bab 8 pada kedua berkas. Pastikan `edge-tts` diberi catatan tegas sebagai modul purwarupa demo, dan biaya produksi mencantumkan API resmi atau self-hosted open source engine.
3. **Pemeriksaan Konsistensi Finansial (Tabel 7.3):**
   Pastikan pendapatan Tahun 1 pada kedua berkas lebih kecil dari perkalian sederhana $N \times \text{Tarif} \times 12$ untuk membuktikan adopsi bertahap, dan periksa bahwa tidak ada penghitungan ganda komponen server/operasional.
4. **Pemeriksaan Logika Fisika Las & Usabilitas Persona:**
   Periksa Bab 4.1 dan Bab 9.2 pada TerampilVokasi AI untuk memastikan inspeksi porositas/undercut dialihkan ke foto makro pasca-pembersihan terak. Periksa Bab 2 pada SuaraWarga AI untuk memastikan pendamping desa hadir dalam alur Mbah Sumiati.
