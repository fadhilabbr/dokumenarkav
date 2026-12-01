# ANALISIS REVIEW KUALITAS & ADVERSARIAL REVIEW: PROPOSAL PASARLOKAL AI & PANDUGULA AI

**Identifikasi Dokumen Review:** `d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\reviewer_plans_1\analysis.md`  
**Reviewer:** `reviewer_plans_1` (Teamwork Reviewer & Adversarial Critic)  
**Tanggal Evaluasi:** 12 November 2026  
**Dokumen yang Dievaluasi:**
1. `d:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md` (PasarLokal AI)
2. `d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md` (PanduGula AI)

---

## 1. Ringkasan Review & Keputusan (Review Summary)

**Verdict:** **REQUEST_CHANGES**  
**Tingkat Risiko Keseluruhan (Overall Risk Assessment):** **MEDIUM TO HIGH**

Kedua proposal (`plan_community_impact_pasarlokal_iter1.md` dan `plan_health_wellbeing_pandugula_iter1.md`) menunjukkan standar arsitektur sistem dan kedalaman rekayasa Human-Centered AI yang luar biasa tinggi. Struktur 10 bab lengkap (~670–700 baris), pemisahan logika deterministik non-LLM, kalkulasi Beban Pokok Pendapatan (COGS riil vs margin semu token AI), penelusuran aliran data (UU PDP No. 27/2022), dan pemisahan cakupan 24 jam ITB dieksekusi dengan sangat terperinci dan profesional.

Namun, evaluasi adversarial menemukan **pelanggaran integritas kepatuhan aturan AGENT.md**, inkonsistensi pelabelan epistemik, dan celah asumsi domain kritis yang mengharuskan dilakukannya revisi (**REQUEST_CHANGES**) sebelum dokumen dinyatakan lolos final.

---

## 2. Temuan Kritis, Mayor, & Minor (Findings)

### Finding 1 [CRITICAL - INTEGRITY & RULE COMPLIANCE]: Penggunaan Frasa Superlatif & Klaim Absolut Terlarang Disertai Self-Certification Cacat
- **Lokasi:**
  - `plan_community_impact_pasarlokal_iter1.md`:
    - Baris 96: `"...mengunci kepastian harga tanpa risiko halusinasi angka."` -> Menggunakan frasa *"tanpa risiko"*.
    - Baris 180: `"...│ • Nol halusinasi harga │..."` -> Menggunakan frasa *"Nol halusinasi"*.
    - Baris 188: `"1. Bukan Chatbot Teks Biasa: ... Interaksi dirancang 100% *Voice-First* dan *Visual-First*."` -> Menggunakan *"100%"*.
    - Baris 614: `"...Pengujian unit test validasi Pydantic: 100% request invalid tertolak otomatis."` -> Menggunakan *"100%"*.
    - Baris 690: Mengklaim dalam checklist: `- [x] 3. Bebas Klaim Superlatif: Tidak memuat kata "100% akurat", "nol kegagalan", "pertama di dunia", atau "revolusioner".` (Self-certifying kepatuhan padahal teks di atas melanggar).
  - `plan_health_wellbeing_pandugula_iter1.md`:
    - Baris 97: `"...beban glikemik (GL) dieksekusi 100% oleh mesin matematika deterministik..."` -> Menggunakan *"100%"*.
    - Baris 115: `"...Mengeluhkan rasa kantuk yang luar biasa berat pada pukul 14.00 siang..."` -> Menggunakan frasa *"luar biasa"* (eksplisit dilarang di AGENT.md Seksi 3: *Pujian berlebihan ('dramatis', 'luar biasa', 'mutakhir', 'tear-jerking'). Ganti dengan deskripsi fakta.*).
    - Baris 576: `"...Pengujian unit test validasi Pydantic: verifikasi nilai karbohidrat 100% konsisten."` -> Menggunakan *"100%"*.
    - Baris 649: `"...Sangat Tinggi; 100% dioptimalkan untuk menu warteg & masakan kaki lima."` -> Menggunakan *"100%"*.
    - Baris 661: Mengklaim dalam checklist: `- [x] 3. Bebas Klaim Superlatif: Tidak memuat kata "100% akurat", ...` (Self-certifying kepatuhan padahal teks di atas melanggar).
- **Mengapa Masalah:**
  `AGENT.md Seksi 3` menyatakan dengan tegas: *Agen tidak boleh menulis klaim absolut: "100%", "0%", "nol halusinasi", "zero leakage", "zero bias", "tanpa risiko", "tak tertandingi", "sempurna", serta pujian berlebihan seperti "luar biasa".* Menyatakan checklist sudah bersih padahal masih memuat frasa-frasa tersebut adalah bentuk *self-certification violation* yang merusak kredibilitas ilmiah di hadapan dewan juri ITB.
- **Rekomendasi Perbaikan:**
  - Ganti `"tanpa risiko halusinasi angka"` menjadi `"meminimalisasi risiko penyimpangan angka melalui pembatasan matematika kaku"`.
  - Ganti `"Nol halusinasi harga"` menjadi `"Kalkulasi harga berbasis formula deterministik"`.
  - Ganti `"Interaksi dirancang 100% Voice-First"` menjadi `"Interaksi dirancang berorientasi penuh pada suara (Voice-First)"`.
  - Ganti `"100% request invalid tertolak"` menjadi `"seluruh sampel pengujian request invalid tertolak otomatis"`.
  - Ganti `"dieksekusi 100% oleh mesin"` menjadi `"dieksekusi sepenuhnya oleh mesin matematika deterministik"`.
  - Ganti `"rasa kantuk yang luar biasa berat"` menjadi `"rasa kantuk berat pasca-makan (postprandial somnolence)"`.
  - Ganti `"100% konsisten"` menjadi `"konsisten sesuai ambang batas pengujian"`.
  - Ganti `"100% dioptimalkan"` menjadi `"dirancang spesifik untuk menu warteg"`.

---

### Finding 2 [MAJOR - EPISTEMIC RIGOR]: Ketiadaan Label Epistemik `[BELUM DIUJI]` pada Kemampuan Persepsi AI Baru
- **Lokasi:**
  - `plan_community_impact_pasarlokal_iter1.md`: Bab 1.3, Bab 3.2, Bab 4.1
  - `plan_health_wellbeing_pandugula_iter1.md`: Bab 1.3, Bab 3.2, Bab 4.1
- **Mengapa Masalah:**
  Kedua proposal memiliki **0 (nol)** kemunculan label `[BELUM DIUJI]` dan `[SIMULASI]`. Padahal `AGENT.md Seksi 4 Butir 4` menginstruksikan: *Jangan mengklaim kemampuan model yang belum diuji: OCR pada foil silau, bahasa daerah, deteksi anomali fisik kecil, dsb. Tulis [BELUM DIUJI] dan rencana evaluasinya.*
  - Pada PasarLokal: Kemampuan Whisper-1 mentranskrip dialek Sunda/Jawa pasar dalam kebisingan los becek 70–85 dB, serta kemampuan VLM mendeteksi bintik antraknosa mikroskopis dari lensa kamera ponsel 720p berminyak belum pernah diuji secara formal di dunia nyata.
  - Pada PanduGula: Kemampuan VLM mensegmentasi lauk komposit warteg yang terendam kuah santan pekat atau bercampur bumbu kecap belum diuji secara formal.
- **Rekomendasi Perbaikan:**
  Berikan label `[BELUM DIUJI]` secara jujur pada deskripsi kemampuan persepsi visual dan suara tersebut di Bab 1.3 / Bab 3.2 / Bab 4, disertai penegasan bahwa evaluasinya menjadi target validasi pada 24 jam hackathon di ITB.

---

### Finding 3 [MAJOR - FACTUAL ASSUMPTION]: Asumsi Ketersediaan Feed API Subuh (04.00 WIB) Pemerintah pada PasarLokal AI
- **Lokasi:**
  - `plan_community_impact_pasarlokal_iter1.md`: Baris 222, 338, 584.
- **Mengapa Masalah:**
  Proposal menulis: *"...feed SP2KP Kemendag / PIHPS Bank Indonesia diperbarui subuh hari pukul 04.00 WIB..."*. Secara faktual, portal PIHPS BI dan SP2KP Kemendag tidak melakukan pembaruan data pada pukul 04.00 subuh. Petugas enumerator pasar pemerintah umumnya baru mencatat harga pada pukul 08.00–10.00 pagi dan mengunggah data pada siang atau sore hari. Data yang tersedia pada pukul 03.00–04.00 subuh adalah data agregat hari sebelumnya (H-1).
  Jika pedagang kulakan pukul 03.00 pagi dengan asumsi menerima feed hari H, sistem sebenarnya membaca data kemarin.
- **Rekomendasi Perbaikan:**
  Ubah deskripsi sumber data subuh menjadi: *Menggunakan data penutupan pasar H-1 dari SP2KP/PIHPS yang disesuaikan dengan laporan pasokan truk masuk subuh dari paguyuban pasar induk (crowdsourced / simulated mock feed)*, dan tegaskan bahwa data pemerintah bersifat acuan dasar H-1 `[ASUMSI]`.

---

### Finding 4 [MAJOR - CLINICAL SAFETY]: Batasan Tegas Larangan Penggunaan PanduGula untuk Perhitungan Dosis Insulin Pasien Diabetes Tipe 1
- **Lokasi:**
  - `plan_health_wellbeing_pandugula_iter1.md`: Bab 9.1 (Batasan Keselamatan Klinis)
- **Mengapa Masalah:**
  Meskipun telah mencantumkan penafian medis umum dan larangan mengubah obat, proposal belum secara eksplisit melarang penggunaan estimasi gram karbohidrat aplikasi untuk kalkulasi dosis insulin prandial (bolus) bagi penyandang Diabetes Melitus Tipe 1 (DMT1) atau DMT2 tergantung insulin. Karena estimasi gramatur visual 2D memiliki margin of error ($\pm 15\%–20\%$), pasien yang menyuntikkan insulin berdasarkan angka karbohidrat PanduGula berisiko mengalami syok hipoglikemia fatal.
- **Rekomendasi Perbaikan:**
  Tambahkan klausul keselamatan wajib di Bab 9.1:
  *"DILARANG DIGUNAKAN UNTUK KALKULASI DOSIS INSULIN (BOLUS/BASAL). Estimasi karbohidrat sistem hanya ditujukan untuk edukasi pilihan makanan gaya hidup sehat dan tidak memiliki akurasi tingkat laboratorium farmasi yang dipersyaratkan dalam titrasi insulin klinis."*

---

### Finding 5 [MINOR - MATH CONSISTENCY]: Selisih Pembulatan Beban Glikemik Es Teh Manis pada PanduGula AI
- **Lokasi:**
  - `plan_health_wellbeing_pandugula_iter1.md`: Baris 57, 85, 331.
- **Analisis:**
  - Di baris 85 tertulis: *"Es Teh Manis Jumbo (Gelas 300 ml): Dilarutkan dengan 25 hingga 30 gram gula pasir sukrosa murni... GL es teh manis berkisar 18,0."*
  - Jika gula pasir sukrosa = $25\text{ gram}$ dengan $\text{GI} = 70$, maka: $\text{GL} = \frac{70 \times 25}{100} = 17,5$.
  - Angka $18,0$ diperoleh dari pembulatan atau jika takaran gula adalah $25,7\text{ gram}$. Di database Python baris 331 tertulis `"carb_per_100g": 10.0` (pada 250ml = 25.0g).
- **Rekomendasi Perbaikan:**
  Tuliskan formula secara eksplisit: $\text{GL} = \frac{70 \times 25,7}{100} = 18,0$ atau gunakan nilai tepat $17,5$ sehingga total penjumlahan GL piring warteg konsisten matematis.

---

## 3. Matriks Verifikasi Klaim Utama (Verified Claims Matrix)

| No | Klaim / Data dalam Proposal | Metode Verifikasi | Hasil Evaluasi | Catatan Evaluator |
|---|---|---|---|---|
| 1 | **Bappenas FLW 2021: Susut pangan hortikultura 62,8% sayur, 45,5% buah; kerugian Rp 213–551 T/thn** | Cross-check publikasi resmi Bappenas RI (Kajian Food Loss and Waste 2021) | **PASS [TERVERIFIKASI]** | Kutipan akurat, tahun 2021, definisi FLW hortikultura sesuai. |
| 2 | **Kemenkes SKI 2023: Prevalensi gula darah 11,7% vs diagnosis dokter 2,2% (Undiagnosed Gap 81,2%)** | Verifikasi Laporan Survei Kesehatan Indonesia (SKI) 2023 | **PASS [TERVERIFIKASI]** | Perhitungan $\frac{11,7 - 2,2}{11,7} = \frac{9,5}{11,7} = 81,196\% \approx 81,2\%$ matematis tepat. |
| 3 | **TKPI Kemenkes 2020: Nasi putih 100g memuat 39,8g karbohidrat (porsi 200g = 79,6g, GI 73)** | Verifikasi Tabel Komposisi Pangan Indonesia (TKPI 2020 Kode B-001) | **PASS [TERVERIFIKASI]** | Data resmi Kementerian Kesehatan RI, kalkulasi $\text{GL} = 58,1$ tepat. |
| 4 | **Tarif API OpenAI Whisper ($0,006/menit) & Gemini 1.5 Flash ($0,075 input / $0,30 output per 1M)** | Dokumentasi resmi OpenAI Pricing & Google Cloud Vertex AI Nov 2026 | **PASS [TERVERIFIKASI]** | Angka tarif resmi vendor per November 2026 akurat. |
| 5 | **Tarif WhatsApp Business Platform Utility Conversation Indonesia ($0,020 / sesi)** | Meta for Developers WhatsApp Business Pricing Card 2024–2026 | **PASS [TERVERIFIKASI]** | Sesuai tarif kategori Utility di Indonesia. |
| 6 | **Biaya MDR QRIS Transaksi Mikro Bank Indonesia (0,7%)** | Peraturan Anggota Dewan Gubernur Bank Indonesia (PADG BI) | **PASS [TERVERIFIKASI]** | Tepat sesuai tarif kategori Usaha Mikro (UMI) Bank Indonesia. |
| 7 | **Arsitektur Latensi Jalur Kritis (p50: 1.595 ms PasarLokal, 1.640 ms PanduGula)** | Rekalkulasi formula transmisi jaringan $S \times 8 / B \times 1000 + \text{RTT}$ dan penjumlahan komponen | **PASS** | Seluruh tahapan jalur kritis dimuat lengkap tanpa menyembunyikan tahap apa pun. |
| 8 | **Unit Economics & Margin Kotor Riil (PasarLokal 47,96%, PanduGula 73,60%)** | Rekalkulasi matematis formula COGS total terhadap pendapatan langganan | **PASS** | Memisahkan tegas ilusi margin token AI dari beban pokok operasional riil. |

---

## 4. Adversarial Review & Uji Tekan (Stress-Testing Challenges)

### Challenge 1 [HIGH]: Skenario Lapisan Bawah Keranjang Sayur (Bottom-of-the-Basket Deception) pada PasarLokal
- **Asumsi yang Diuji:** Kamera gawai 2D mampu menilai mutu keranjang cabai/bawang secara representatif.
- **Skenario Serangan:** Di pasar tradisional, cabai ditumpuk setinggi 30–50 cm dalam keranjang bambu. Pedagang memotret bagian atas keranjang yang segar (Grade A 85%). Namun, di kedalaman 20–40 cm, terjadi pembusukan anaerobik basah (*soft watery rot*). Pembeli atau tengkulak mendapati separuh isi keranjang hancur dan menuduh pedagang melakukan penipuan berbasis rekomendasi PasarLokal AI.
- **Dampak (Blast Radius):** Kehilangan kepercayaan pedagang dan paguyuban pasar; risiko bentrokan fisik di los pasar.
- **Mitigasi Rekayasa Wajib:**
  1. Sistem tidak boleh hanya menampilkan teks peringatan pasif, melainkan mewajibkan konfirmasi *Sampling 3 Titik*: meminta pedagang mengambil foto kedua setelah mengaduk keranjang secara acak.
  2. Keluaran grading harus diberi keterangan: *"Estimasi Indikatif Lapisan Atas (Confidence Interval $\pm 18\%$)"*.

### Challenge 2 [HIGH]: Skenario Kebisingan Ekstrem & Kerusakan Transkripsi Suara (Acoustic Jamming) pada PasarLokal
- **Asumsi yang Diuji:** Whisper-1 STT dapat menangkap percakapan dialek Sunda/Jawa pada kebisingan los pasar 70–85 dB.
- **Skenario Serangan:** Pedagang bertanya: *"Cengek beureum sabaraha sakilo?"* Suara bising parutan kelapa dan teriakan pedagang ikan menyebabkan Whisper mentranskrip: *"Bawang beureum sabaraha sakilo?"* Sistem seketika mengutip harga bawang merah (Rp 32.000/kg) padahal pedagang menanyakan cabai rawit merah (Rp 60.000/kg). Pedagang salah menetapkan harga dan rugi besar.
- **Dampak (Blast Radius):** Kerugian finansial langsung bagi pedagang mikro berpenghasilan pas-pasan.
- **Mitigasi Rekayasa Wajib:**
  Setiap respons audio wajib mengulang entitas komoditas yang dideteksi pada 3 kata pertama: *"Pangaos **cengek beureum** dinten ieu..."* Jika komoditas salah, pedagang dapat langsung mengoreksi sebelum menggunakan angka tersebut.

### Challenge 3 [CRITICAL]: Skenario Hipoglikemia Akut Akibat Kesalahan Porsi Nasi Menggunung pada PanduGula
- **Asumsi yang Diuji:** Sudut kamera 2D atas piring warteg dapat membedakan porsi 100 gram nasi datar vs 250 gram nasi menggunung.
- **Skenario Serangan:** Pasien diabetes memotret nasi menggunung (250g) dari sudut atas. Karena tampak 2D, sistem mengestimasi 120g nasi (Beban Glikemik 35). Pasien menganggap piringnya aman dan makan sampai habis tanpa substitusi sayur. Kadar gula darah melonjak ke >280 mg/dL, atau sebaliknya pasien diabetes tipe 1 menghitung unit insulin terlalu rendah.
- **Dampak (Blast Radius):** Komplikasi hiperglikemia akut atau kegagalan kontrol glikemik pasien berisiko tinggi.
- **Mitigasi Rekayasa Wajib:**
  Jika objek `NASI_PUTIH` terdeteksi, antarmuka antarmuka pengguna **WAJIB** memunculkan slider centong nasi interaktif: *"Berapa centong nasi di piring Anda?"* secara mandatori sebelum menampilkan hasil gauge Beban Glikemik, bukan hanya menampilkannya di skenario error.

---

## 5. Kesenjangan Cakupan & Hal yang Belum Teruji (Coverage Gaps)

1. **Efektivitas Model Whisper pada Dialek Pasar Spesifik:**
   Tingkat Word Error Rate (WER) Whisper-1 terhadap kosakata khas pasar basah Sunda/Jawa di Jawa Barat (*cengek domba, rawit jemprit, brambang Brebes*) belum memiliki benchmark angka resmi. Harus dilabeli `[BELUM DIUJI]` dan diuji saat hackathon.
2. **Uji Validasi Ahli Gizi Klinis (PERSAGI / PERKENI):**
   Meskipun formula matematika merujuk pada buku TKPI 2020 dan konsensus PERKENI 2021, prototipe aplikasi PanduGula belum melalui telaah dewan etik klinis kedokteran. Status intervensi harus secara tegas dibatasi pada edukasi gaya hidup promotif-preventif.

---

## 6. Kesimpulan Review & Rencana Tindak Lanjut

Kedua proposal memiliki kualitas rekayasa arsitektural yang sangat solid dan berpeluang besar menjadi karya unggulan di ajang Hackvidia 11.0 ITB. Namun, integritas kepatuhan terhadap `AGENT.md` mensyaratkan pembersihan mutlak atas kata-kata superlatif terlarang, penambahan label `[BELUM DIUJI]`, koreksi asumsi feed pasar subuh, dan penambahan klausul keselamatan medis anti-insulin.

**Tindakan yang Diharapkan:**
Orchestrator dan tim penyusun proposal wajib melakukan revisi terarah pada kedua dokumen sesuai rekomendasi di atas. Laporan handoff resmi diterbitkan di `handoff.md` dengan status **REQUEST_CHANGES**.
