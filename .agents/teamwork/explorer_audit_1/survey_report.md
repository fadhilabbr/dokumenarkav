# LAPORAN SURVEI AUDIT ANTI-HALUSINASI & KELAYAKAN TEKNIS PROPOSAL HACKVIDIA 11.0
**Dokumen Target**: 
1. `d:\projects_vsssl\ARKAVIDIA\plan_inclusive_access.md`
2. `d:\projects_vsssl\ARKAVIDIA\plan_daily_living.md`
3. `d:\projects_vsssl\ARKAVIDIA\plan_netrafin_ai.md`
4. `d:\projects_vsssl\ARKAVIDIA\plan_medisasih_ai.md`

**Auditor**: `explorer_audit_1` (Teamwork Explorer)  
**Pedoman Acuan**: `d:\projects_vsssl\ARKAVIDIA\AGENT.md` & `ORIGINAL_REQUEST.md`  
**Tanggal Audit**: 2026-11-08  
**Integritas Audit**: Mandiri, Berbasis Bukti Nyata (*Strict Evidence-Based*), Tanpa Rekayasa.

---

## 1. Ringkasan Eksekutif Hasil Survei

Pemeriksaan komprehensif terhadap empat dokumen proposal menunjukkan adanya jurang metodologis (*epistemic gap*) yang signifikan antara kualitas narasi yang persuasif dan kepatuhan terhadap standar integritas teknis `AGENT.md`. Meskipun seluruh proposal memiliki empati sosial yang kuat dan desain antarmuka yang terkonsep, keempatnya memuat pelanggaran berulang terhadap aturan anti-halusinasi:

1. **Inflasi Skor Mandiri & Peringkat Rekayasa**: Seluruh dokumen mencantumkan proyeksi skor juri yang fantastis (antara 89.5 hingga 96.0 / 100.0), bahkan secara eksplisit menobatkan diri sebagai "Rekomendasi Juara Utama (#1 Pick)" atau "Juara Subtema", serta membandingkan skor tim lawan secara fiktif.
2. **Klaim Absolut & Superlatif**: Penggunaan frasa "100%", "0% leakage", "nol halusinasi", "tanpa risiko", "kepatuhan paripurna", dan "solusi pertama di Indonesia" tersebar merata, mengabaikan kerendahan hati teknis.
3. **Halusinasi Kemampuan Sensorik & Optik**:
   - *TuliSapa AI*: Mengklaim pengenalan bahasa isyarat dinamis BISINDO kontinu dua-arah berbasis webcam 2D dan Bi-LSTM sederhana yang dilatih dalam 5 jam saat hackathon (melanggar batasan oklusi, ruang 3D, dan ekspresi wajah non-manual, serta melanggar batasan `ORIGINAL_REQUEST.md` yang melarang klise penerjemah kamera bahasa isyarat).
   - *NetraFin AI*: Mengklaim inspeksi forensik stiker QRIS tempel makroskopis (>1.0 mm) via kamera smartphone 720p yang dipegang pengguna tunanetra dan inspeksi tipografi bukti transfer m-banking dengan "keandalan 100% tanpa risiko false positive".
   - *MedisAsih AI*: Mengklaim pembacaan emboss kode obat pada blister aluminium foil perak berkerut (*glare & crinkled blister*) secara deterministik "nol halusinasi" dalam hitungan milidetik tanpa melibatkan apoteker/manusia.
   - *SakuSobat AI*: Mengklaim ekstraksi instan bebas friksi atas nota karbon kuning tulisan tangan warung cakar ayam yang kusut dan robek.
4. **Statistik Tanpa Sumber & Tahun Definitif**: Pengutipan angka populasi disabilitas (2,5 juta Tuli, 4,2 juta tunanetra), lansia (22,8 juta vs 32,5 juta), prevalensi penyakit (Riskesdas tanpa menyebut tahun 2018), serta klaim persentase penurunan retensi (80% berhenti dalam 5 hari) dan penurunan WER (dari 14,2% ke 5,8%) tanpa sitasi metodologi atau tahun rilis.
5. **Kutipan Persona Fiktif Tanpa Label Hipotesis**: Seluruh persona disajikan seolah-olah kutipan wawancara lapangan empiris tanpa label `[HIPOTESIS]`.
6. **Inkonsistensi Hitungan Finansial & Unit Economics Semu**:
   - Tercampurnya "Biaya Token AI" dengan "Harga Pokok Penjualan / COGS Riil". Seluruh proposal mengklaim Gross Margin 85%–97% dengan mengabaikan biaya pesan WhatsApp Business API (~Rp 300–450/sesi di Indonesia), biaya payment gateway (Midtrans Rp 2.000–4.000/transaksi), hosting server, dan operasional.
   - NetraFin mengklaim pendapatan dari bagi hasil MDR QRIS nasional (0,3%) padahal aplikasi pihak ketiga tidak memiliki hak legal atas MDR perbankan.
   - Pustaka tidak resmi (*reverse-engineered*) Microsoft Edge-TTS diklaim sebagai komponen berlisensi komersial gratis ($0.00).
7. **Misrepresentasi Jalur Data (Cloud vs On-Device)**: Komponen backend server (FastAPI) diberi label "On-Device", dan audio/gambar dikirim ke API Cloud (Whisper / Gemini) mendahului filter sanitasi teks regex lokal.
8. **Ruang Lingkup 24 Jam yang Terlalu Ambisius**: Janji implementasi tumpukan teknologi ganda (cloud API lengkap ditambah offline fallback lokal Ollama/Faster-Whisper/Piper TTS) dalam waktu 24 jam oleh tim 3 mahasiswa.

---

## 2. Pemetaan File & Usulan Naming Directory Schema

Sesuai ketentuan `ORIGINAL_REQUEST.md` (R1) dan instruksi penugasan, seluruh proposal hasil revisi harus disimpan di direktori `d:\projects_vsssl\ARKAVIDIA\plans\` dengan format:
`plan_[subtema]_[nama solusi]_[iterasi keberapa].md`

Berikut adalah pemetaan identifikasi nama solusi, subtema, dan nama file target:

| No | File Sumber (Eksisting) | Subtema Teridentifikasi | Nama Solusi | Target File Output di `plans/` |
|:---:|---|---|---|---|
| 1 | `d:\projects_vsssl\ARKAVIDIA\plan_inclusive_access.md` | `inclusive_access` | TuliSapa AI | `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_tulisapa_iter1.md` |
| 2 | `d:\projects_vsssl\ARKAVIDIA\plan_daily_living.md` | `daily_living` | SakuSobat AI | `d:\projects_vsssl\ARKAVIDIA\plans\plan_daily_living_sakusobat_iter1.md` |
| 3 | `d:\projects_vsssl\ARKAVIDIA\plan_netrafin_ai.md` | `inclusive_access` | NetraFin AI | `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_netrafin_iter1.md` |
| 4 | `d:\projects_vsssl\ARKAVIDIA\plan_medisasih_ai.md` | `daily_living` | MedisAsih AI | `d:\projects_vsssl\ARKAVIDIA\plans\plan_daily_living_medisasih_iter1.md` |

---

## 3. Katalog Pelanggaran AGENT.md Lintas Dokumen (8 Dimensi Audit)

### 3.1 Dimensi 1: Skor Penilaian Diri & Peringkat Buatan (Self-Awarded Scores & Rankings)
*Aturan AGENT.md (Bagian 3)*: Agen dilarang menulis skor penilaian diri ("96/100", "rekomendasi juara #1", "peringkat 1"), skor/peringkat tim lain seolah resmi, atau frasa "telah diverifikasi memenuhi Guidebook".

- **`plan_inclusive_access.md`**:
  - Baris 21: *"Rekomendasi Juara Utama (#1 Champion Pick) Hackvidia 11.0 dengan skor proyeksi 95.0 / 100"*
  - Baris 338–348: Tabel penilaian mandiri dengan skor 95.0 / 100.0 (Peringkat 1 / Rekomendasi), rincian sub-skor: 19.5, 19.0, 18.5, 14.0, 14.5, 9.5.
- **`plan_daily_living.md`**:
  - Baris 336–346: Tabel evaluasi skor 89.5 / 100.0, rincian sub-skor: 18.5, 17.5, 17.5, 13.5, 13.5, 9.0.
- **`plan_netrafin_ai.md`**:
  - Baris 72: *"Proyek ini memproyeksikan skor 96.0 / 100 dalam rubrik resmi Hackvidia 11.0 ITB"*
  - Baris 87: *"Total Skor Proyeksi Evaluasi Resmi: 96.0 / 100.0 (Rekomendasi Juara Utama #1)"*
  - Baris 828–840: Tabel evaluasi mandiri 96.0 / 100.0, "REKOMENDASI JUARA UTAMA (#1 PICK)", rincian sub-skor: 19.5, 19.5, 19.0, 14.5, 14.5, 9.0.
- **`plan_medisasih_ai.md`**:
  - Baris 41, 792: Bab 7 bertajuk *"Tabel Ringkasan Skor Komparatif 95.0 / 100.0"*
  - Baris 797–812: Tabel 7.1 membandingkan proposal sendiri dengan tim lain: SakuSobat AI (89.5, Peringkat 3), TegapRaga AI (92.0, Peringkat 2), MedisAsih AI (95.0, JUARA SUBTEMA).
  - Baris 863: Menilai proposal lain secara semena-mena: SakuSobat AI (Rank 5), TegapRaga AI (Rank 2), MedisAsih AI (JUARA SUBTEMA).
  - Baris 937: *"Dokumen Proposal Resmi & Cetak Biru Rekayasa Proyek MedisAsih AI telah diverifikasi memenuhi seluruh ketentuan Guidebook Hackvidia 11.0 Institut Teknologi Bandung"* (Klaim terlarang verbatim).

### 3.2 Dimensi 2: Klaim Absolut & Superlatif (Absolute & Superlative Claims)
*Aturan AGENT.md (Bagian 3)*: Agen dilarang menulis klaim absolut ("100%", "0%", "nol halusinasi", "zero leakage", "tanpa risiko", "sempurna", "solusi pertama di Indonesia", "belum pernah ada", "tak tertandingi", "tear-jerking").

- **`plan_inclusive_access.md`**:
  - "pertama di Indonesia" (Baris 13)
  - "Ekstraksi landmark dilakukan 100% di memori lokal (zero raw video upload)" (Baris 19)
  - "Privasi Medis Mutlak" (Baris 19, 119)
  - "Satu-satunya Solusi Dua-Arah Sejati (True Bidirectional Bridge)" (Baris 112)
  - "TuliSapa AI menerapkan kepatuhan paripurna" (Baris 317)
  - "privasi video medis terlindungi 100% sesuai UU PDP" (Baris 361)
- **`plan_daily_living.md`**:
  - "Zero-Friction", "Nol Friksi" (Baris 3, 13, 79, 134, 384)
  - "ekstraksi deterministik nol-halusinasi", "Nol Halusinasi LLM", "nol halusinasi hitungan uang" (Baris 19, 215, 359)
  - "Satu-satunya solusi yang secara native mampu membaca nota karbon kuning tulisan tangan warung" (Baris 110)
  - "kendali mutlak untuk menghapus seluruh riwayat data" (Baris 319)
- **`plan_netrafin_ai.md`**:
  - "mereka 100% buta terhadap keaslian stiker tersebut" (Baris 61)
  - "Zero PII Cloud Leakage dan perlindungan privasi finansial 100%" (Baris 70)
  - "100% Patuh UU PDP 27/2022 & POJK 6/2022" (Baris 85)
  - "keandalan 100% tanpa risiko false-positive maupun batasan fisika optik" (Baris 348)
  - "100% deterministik, bebas halusinasi" (Baris 353)
  - "Terkunci Sempurna (Alignment Lock)" (Baris 377)
  - "0% credential leakage" (Baris 392)
  - "solusi pertama di Indonesia" (Baris 850)
  - "100% bebas dari klise" (Baris 851)
  - "penurunan 95% risiko penipuan QRIS tempel dan pemulihan 100% kerahasiaan PIN" (Baris 862)
  - "Zero Algorithmic Bias" (Baris 908)
  - "Zero leakage!" (Baris 934)
- **`plan_medisasih_ai.md`**:
  - "100% Beroperasi via WhatsApp Voice Notes" (Baris 63)
  - "Nol halusinasi dosis/waktu", "Nol Halusinasi Medis", "zero-tolerance for medical hallucination" (Baris 65, 257, 302, 829)
  - "Kepatuhan privasi tertinggi... patuh 100% pada mandat UU PDP" (Baris 73)
  - "Jaminan 0% JSON Formatting Error" (Baris 294)
  - "menjamin 100% kepastian tipe data" (Baris 340)
  - "Biaya Komputasi $0" (Baris 407)
  - "Zero Image Retention" (Baris 485)
  - "tak tertandingi" (Baris 843)
  - "Tear-Jerking & High-Retention Live Demo" (Baris 843 — melanggar larangan kata 'tear-jerking')
  - "Visi Blister BPJS Belum Pernah Ada" (Baris 857)

### 3.3 Dimensi 3: Klaim Sensorik, Optik, & Bypass Keamanan yang Mustahil
*Aturan AGENT.md (Bagian 4 & 8)*: Jangan mengklaim kemampuan model/sensor yang belum diuji: OCR pada foil silau, deteksi anomali fisik kecil sub-milimeter, atau bypass sistem perbankan.

- **`plan_inclusive_access.md`**:
  - Mengklaim bahwa koordinat MediaPipe 2D pada webcam standar 30 FPS dapat mengklasifikasikan bahasa isyarat dinamis BISINDO secara akurat dengan Bi-LSTM ringan yang dilatih dalam beberapa jam. Padahal BISINDO memiliki oklusi tangan saling bertumpuk (*hand crossing*), gerakan 3D mendalam (*signing space*), dan penanda non-manual (gerakan bibir, alis, mimik) yang hilang pada representasi pose 2D.
  - Melanggar instruksi eksplisit `ORIGINAL_REQUEST.md` (R3): *"avoid conventional camera sign-language translators"*.
- **`plan_daily_living.md`**:
  - Mengklaim Gemini 1.5 Flash Vision dapat secara deterministik membaca nota warung kertas karbon kuning tulisan tangan yang robek, luntur minyak, atau kusut (*"nota karbon kuning tulisan tangan warung cakar ayam"*) tanpa kegagalan OCR. Kertas karbon memiliki kontras sangat rendah dan digit tulisan tangan Indonesia sering kali ambigu (angka 1, 7, 0, 6).
- **`plan_netrafin_ai.md`**:
  - Klaim deteksi stiker QRIS tempel fisik: Mengklaim kamera 720p pada jarak 25 cm yang dipegang oleh seorang tunanetra (dengan potensi tremor, kemiringan sudut/keystone, dan pencahayaan tidak seragam) dapat mendeteksi offset tepi stiker >1.0 mm dan ink-gloss disparity dengan "keandalan 100% tanpa false-positive".
  - Klaim audit tipografi bukti transfer m-banking palsu: Mengklaim general VLM dapat mendeteksi "baseline misalignment" dan font perbankan mikro pada tangkapan layar terkompresi.
  - Klaim kopilot perbankan otonom: Mengimplikasikan sistem dapat mengeksekusi transfer bank atas nama tunanetra tanpa menjelaskan integrasi SDK resmi perbankan; pada kenyataannya aplikasi pihak ketiga tidak dapat membobol atau mengeksekusi aksi di dalam aplikasi m-banking pihak lain.
- **`plan_medisasih_ai.md`**:
  - Klaim pengenalan visual blister foil aluminium perak generik BPJS: Mengklaim Gemini Flash dapat membaca kode emboss cetak timbul ("AML 10", "MET 500") pada permukaan foil logam perak berkerut dan silau di bawah pencahayaan baur rumah tangga dalam waktu 580 ms secara deterministik tanpa campur tangan apoteker. Pada kenyataannya, strip blister obat generik BPJS sering kali tidak memiliki cetakan tinta kontras melainkan hanya cetak timbul samar tanpa warna, yang sangat rentan gagal dikenali kamera ponsel biasa. Salah deteksi obat (misal Amlodipine vs Glimepiride) dapat berakibat kematian klinis (syok hipoglikemia).

### 3.4 Dimensi 4: Angka Statistik Tanpa Sumber, Tahun, atau Definisi Jelas
*Aturan AGENT.md (Bagian 2 & 3)*: Cantumkan sumber, tahun, dan definisi. Jangan mencampur angka atau menulis hasil yang belum diukur sebagai fakta.

- **`plan_inclusive_access.md`**:
  - "lebih dari 2,5 juta warga Tuli di Indonesia" (Baris 9) $\rightarrow$ Tidak ada sitasi sumber resmi (BPS atau Kemensos), tahun survei, atau batas definisi (tuli total vs gangguan dengar ringan).
  - "tidak dipahami oleh lebih dari 99% petugas garda depan" (Baris 9) $\rightarrow$ Angka karangan (*fabricated statistic*), tidak ada survei nasional yang mengukur persentase ini.
  - "JBI bersertifikasi profesional tercatat kurang dari 1.000 orang untuk melayani 38 provinsi" (Baris 9, 29) $\rightarrow$ Sumber hanya disebut samar ("Data perkumpulan organisasi disabilitas").
  - "10.374 Puskesmas dan 83.763 kantor Desa/Kelurahan" (Baris 29) $\rightarrow$ Tanpa tahun referensi Kemendagri/Kemenkes.
  - "Sign-to-Speech Classification Accuracy (>92%)" (Baris 391) $\rightarrow$ Target ditulis seolah kapabilitas teruji.
- **`plan_daily_living.md`**:
  - "lebih dari 80% pengguna berhenti mencatat sebelum hari kelima" (Baris 11) $\rightarrow$ Tidak ada sitasi publikasi riset.
  - "Survei Katadata Insight Center (KIC) mencatat bahwa 64% generasi muda produktif perkotaan di Indonesia tergolong generasi sandwich" (Baris 30) $\rightarrow$ Tidak menyebutkan tahun survei dan definisi rentang usia "generasi muda produktif".
  - "OJK mencatat pertumbuhan baki debet Buy Now Pay Later melonjak di atas 30% YoY" (Baris 34) $\rightarrow$ Tidak menyebut bulan/kuartal dan tahun laporan OJK.
  - "WhatsApp yang sudah dibuka rata-rata 30 kali sehari oleh orang Indonesia" (Baris 109) $\rightarrow$ Angka tanpa sumber riset perilaku.
- **`plan_netrafin_ai.md`**:
  - "lebih dari 4 juta warga disabilitas netra dan 22+ juta warga lanjut usia" (Baris 53, 136) $\rightarrow$ Menggabungkan BPS & Kemensos tanpa tahun dan tanpa membedakan lansia 60+ vs 65+.
  - "total kerugian masyarakat Indonesia akibat penipuan finansial digital menembus lebih dari Rp 13,9 triliun dalam kurun waktu 2022–2024" (Baris 144) $\rightarrow$ Mengutip Bareskrim & Satgas PASTI OJK tanpa judul laporan resmi atau tautan rilis.
  - "Survei advokasi Persatuan Tunanetra Indonesia (PERTUNI)" (Baris 140) $\rightarrow$ Tanpa tahun publikasi dan metodologi sampel.
  - "TAM Rp 3,4 Triliun, SAM Rp 520 Miliar, SOM Rp 14,8 Miliar" (Baris 735–754) $\rightarrow$ Mengalikan populasi/anggaran secara spekulatif tanpa metodologi valid (melanggar AGENT.md Bagian 6).
- **`plan_medisasih_ai.md`**:
  - "lebih dari 85% aplikasi tersebut ditinggalkan pengguna dalam kurun waktu kurang dari 5 hari" (Baris 81) $\rightarrow$ Tanpa sitasi riset retensi.
  - "BPS 2024: jumlah penduduk lanjut usia (usia 60 tahun ke atas) telah menembus 32,5 juta jiwa (11,75% dari total populasi)" (Baris 106) $\rightarrow$ Tidak mencantumkan nama publikasi (Susenas Maret 2024 / Profil Lansia 2024).
  - "Riskesdas Kemenkes RI: Hipertensi 34,1%, Diabetes 10,9%" (Baris 109) $\rightarrow$ Riskesdas terakhir adalah 2018! Mengutip Riskesdas tanpa menyebut tahun 2018 menyesatkan, terlebih survei terbaru telah diperbarui melalui SKI 2023 (Survei Kesehatan Indonesia).
  - "Lebih dari 60% lansia di Indonesia mengidap minimal satu penyakit kronis, dan lebih dari 35% mengidap multimorbiditas" (Baris 112) $\rightarrow$ Tanpa sitasi jurnal atau laporan kesehatan.
  - "Word Error Rate - WER dari 14,2% menjadi di bawah 5,8% pada dialek campuran daerah" (Baris 337) $\rightarrow$ **Pelanggaran telak AGENT.md Bagian 3 baris 46**: *"WER turun dari 14,2% ke 5,8%... Itu adalah target atau hipotesis."*
  - "kepatuhan obat (adherence rate) dari rata-rata baseline nasional 42% menjadi di atas 92%" (Baris 883) $\rightarrow$ **Pelanggaran telak AGENT.md Bagian 3 baris 46**: *"kepatuhan naik ke 92%... Itu adalah target atau hipotesis."*

### 3.5 Dimensi 5: Kutipan Persona & Testimoni Fiktif Tanpa Label Hipotesis
*Aturan AGENT.md (Bagian 3 & 10)*: Persona, kutipan, dan testimoni fiktif harus diberi label "persona hipotesis". Jangan menyiratkan wawancara atau konsultasi komunitas yang belum terjadi.

- **`plan_inclusive_access.md`**:
  - Persona Fajar (23 th) dan Ibu Ratna (46 th) (Baris 50–70) memuat kutipan kata demi kata langsung (*verbatim quotes*) seolah hasil wawancara mendalam tanpa label `[HIPOTESIS]`.
  - Mengklaim *"Proyek ini dikonsultasikan dan diuji bersama komunitas Tuli lokal (GERKATIN / Komunitas BISINDO Bandung)"* (Baris 326) tanpa bukti tanggal, nama perwakilan, atau dokumentasi.
- **`plan_daily_living.md`**:
  - Persona Rian (25 th) (Baris 55–64) memuat kutipan keluhan emosional seolah transkrip wawancara pengguna nyata tanpa label `[HIPOTESIS]`.
- **`plan_netrafin_ai.md`**:
  - Persona Pak Hendra (48 th) dan Ibu Sumi (58 th) (Baris 215–244) memuat narasi kutipan dramatis panjang tanpa label hipotesis.
  - Mengklaim konsultasi dan uji coba langsung bersama anggota PERTUNI (Baris 803, 907) tanpa dokumentasi bukti.
- **`plan_medisasih_ai.md`**:
  - Persona Ibu Fatimah (67 th) dan Dewi (28 th) (Baris 165–194) beserta kronik 24 jam interaksi (Baris 200–243) disajikan secara rinci dengan dialog verbatim bahasa daerah tanpa label `[HIPOTESIS]`.

### 3.6 Dimensi 6: Inkonsistensi Kalkulasi Internal & Unit Economics Semu
*Aturan AGENT.md (Bagian 5 & 6)*: Hitung ulang setiap angka. Bedakan "margin biaya AI" dari "margin kotor sebenarnya". Jangan mengaitkan pendapatan dengan arus uang pihak ketiga tanpa hak (MDR).

- **`plan_inclusive_access.md`**:
  - Biaya per sesi diklaim Rp 93,6 (Baris 303), dengan mengasumsikan Edge-TTS gratis ($0.00). Namun Edge-TTS adalah pustaka reverse-engineered tanpa SLA komersial (melanggar AGENT.md Bagian 4 butir 3). Biaya perangkat keras kios tablet, dudukan, pemeliharaan fisik, dan listrik sama sekali tidak dihitung.
- **`plan_daily_living.md`**:
  - Mengklaim biaya teknis ~Rp 380 per pengguna/bulan (Baris 294) dan margin kotor >85% (Baris 365).
  - *Kesalahan Fatal*: WhatsApp Cloud API membebankan biaya percakapan per sesi 24 jam (kategori Service/Utility di Indonesia berkisar ~Rp 300 hingga Rp 450 per sesi). Jika pengguna mencatat 45 transaksi dalam sebulan yang tersebar di 20 hari aktif, biaya percakapan WhatsApp saja mencapai $20 \times \text{Rp } 300 = \text{Rp } 6.000$ per bulan! Biaya ini 15 kali lipat lebih besar dari total klaim COGS Rp 380. Ditambah biaya gerbang pembayaran (Midtrans memotong minimal Rp 2.000–4.000 per penagihan langganan Rp 19.000), margin kotor riil anjlok jauh di bawah 50%.
- **`plan_netrafin_ai.md`**:
  - Baris 591 mengklaim: *"biaya operasional NetraFin AI dapat dengan mudah diserap oleh skema bagi hasil biaya transaksi QRIS nasional (MDR 0,3% dari transaksi Rp 50.000 adalah Rp 150)"*. Ini adalah pelanggaran keras AGENT.md Bagian 6: Merchant Discount Rate (MDR) adalah pendapatan milik Bank Akuisisi, Issuer, Lembaga Switching, dan ASPI. Startup aplikasi aksesibilitas pihak ketiga TIDAK memiliki legal standing atau dasar regulasi untuk memungut potongan MDR QRIS!
  - Klaim Margin Kotor >84% (Baris 793) mengasumsikan Edge-TTS $0.00 tanpa memperhitungkan biaya kepatuhan, lisensi resmi STT/TTS perbankan, dan audit keamanan tahunan.
- **`plan_medisasih_ai.md`**:
  - Mengklaim biaya AI bulanan Rp 631,80 per lansia (Baris 473) dan Gross Margin 97,82% atas harga langganan Rp 29.000/bulan (Baris 476).
  - *Kesalahan Fatal*: Mengabaikan biaya percakapan WhatsApp Business API. Pengingat obat dilakukan 3 kali sehari setiap hari (30 hari = 30 jendela percakapan 24 jam). Biaya percakapan utility/marketing WhatsApp resmi adalah minimal $30 \times \text{Rp } 350 = \text{Rp } 10.500$ per bulan per lansia!
  - Maka COGS riil per lansia minimal $\text{Rp } 10.500 \text{ (WhatsApp)} + \text{Rp } 631,80 \text{ (Token AI)} + \text{Rp } 2.500 \text{ (Payment Gateway Midtrans)} + \text{Rp } 500 \text{ (Server)} = \mathbf{Rp\ 14.131,80}$ per bulan.
  - Gross Margin sebenarnya adalah:
    $$\frac{\text{Rp } 29.000 - \text{Rp } 14.131,80}{\text{Rp } 29.000} \times 100\% \approx \mathbf{51,27\%}$$
    (Bukan 97,82%! Klaim 97,82% adalah penyesatan akut akibat menyamakan margin token AI dengan margin kotor bisnis).
  - Proyeksi Tahun 1 (Baris 775–783): Mengklaim 12.000 pengguna dan Gross ARR Rp 3.840.000.000 ($12.000 \times \text{Rp } 26.666 \times 12$). Melanggar AGENT.md Bagian 5 butir 4: Pendapatan tahun pertama tidak boleh dihitung dari jumlah pengguna akhir tahun $\times 12$ bulan tanpa memperhitungkan kurva pertumbuhan bertahap (*ramp-up curve*).

### 3.7 Dimensi 7: Misrepresentasi Aliran Data & Privasi (Cloud vs On-Device)
*Aturan AGENT.md (Bagian 7)*: Telusuri data flow nyata. Jangan melabeli komponen "on-device" jika berjalan di server. Jika audio/gambar dikirim ke cloud eksternal, jangan klaim data tidak pernah keluar dari perangkat.

- **`plan_inclusive_access.md`**:
  - Audio percakapan medis petugas di meja loket dikirim ke server OpenAI Whisper API Cloud (Baris 230: latensi 1.100 ms). Ini mengandung percakapan medis mengenai keluhan penyakit pasien yang dikirim ke luar negeri tanpa pembahasan transfer data lintas negara (Pasal 56 UU PDP) atau Business Associate Agreement (BAA).
- **`plan_daily_living.md`**:
  - Gambar nota dan tangkapan layar m-banking dikirim langsung ke Google Gemini 1.5 Flash Cloud Vision API (Baris 196) SEBELUM filter sanitasi PII Python Regex berjalan di teks hasil OCR. Pengguna mengirimkan foto rekening/nama asli yang terekam pada server Google sebelum teks disanitasi.
- **`plan_netrafin_ai.md`**:
  - Klaim "PIN tidak pernah keluar dari memori/perangkat" (Baris 280, 314, 934) dibantah oleh kode mereka sendiri pada Baris 425: `RobustOnDevicePIIScrubber` memproses transkrip teks hasil keluaran OpenAI Whisper STT. Itu artinya rekaman suara tunanetra saat mengucapkan PIN ("PIN saya satu empat kosong...") **SUDAH TERLEBIH DAHULU DIUNGGAH DAN DITRANSKRIPSI DI SERVER CLOUD OPENAI** sebelum disaring oleh regex lokal!
- **`plan_medisasih_ai.md`**:
  - Pada diagram arsitektur Baris 286, komponen `[ON-DEVICE PII SANITIZATION & REDACTION (Python Presidio + Regex)]` diletakkan di dalam alur backend peladen FastAPI (server cloud), bukan di perangkat ponsel lansia! Menamai komponen server cloud sebagai "on-device" adalah pelanggaran terang-terangan terhadap AGENT.md Bagian 7.

### 3.8 Dimensi 8: Ruang Lingkup Hackathon 24 Jam yang Tidak Realistis
*Aturan AGENT.md (Bagian 9)*: Label jujur di demo: apa yang live, cache, simulasi, dan video. Jangan jadwalkan beban kerja yang mustahil dalam 24 jam.

- **`plan_inclusive_access.md`**:
  - Menjadwalkan pengumpulan dataset, pelatihan model spasial-temporal gestur BISINDO, integrasi dual-display, pembuatan 25 klip video animasi isyarat, dan pengujian panggung hanya dalam 24 jam. Tidak membedakan secara jujur mana gestur yang didemokan secara live vs video rekaman.
- **`plan_daily_living.md`**:
  - Menjadwalkan penyediaan fallback offline lokal dengan model Ollama `qwen2.5:3b-instruct` dan `faster-whisper` di laptop peserta bersamaan dengan Next.js dan FastAPI dalam 24 jam sprint.
- **`plan_netrafin_ai.md`**:
  - Mengklaim 6 modul fungsional berstatus "LIVE 100%" (termasuk deteksi fisik stiker tempel dan sanitasi PII), serta 4 lapis pertahanan jaringan dalam sprint 24 jam oleh 3 orang mahasiswa.
- **`plan_medisasih_ai.md`**:
  - Meskipun jujur menyatakan WhatsApp Business API disimulasikan via PWA, dokumen tetap memuat janji eksekusi 4-lapis offline contingency (faster-whisper + Piper TTS + OpenCV template matcher) di samping tumpukan cloud Next.js + FastAPI + WebSockets dalam 24 jam.

---

## 4. Audit Rinci & Itemized Transformation Checklist per Dokumen

---

### 4.1 Dokumen 1: `plan_inclusive_access.md` (TuliSapa AI)

- **Subtema**: `inclusive_access`
- **Nama Solusi**: TuliSapa AI
- **File Target di `plans/`**: `plan_inclusive_access_tulisapa_iter1.md`

#### A. Hal yang Wajib DIHAPUS (*Must be Removed*)
1. Hapus seluruh klaim skor juri dan peringkat pada Bagian 1 (Baris 21: "Rekomendasi Juara Utama (#1 Champion Pick)... skor 95.0 / 100") dan Bagian 7 (Tabel evaluasi Baris 338–348).
2. Hapus klaim superlatif: "Satu-satunya Solusi Dua-Arah Sejati", "100%", "Privasi Medis Mutlak", "kepatuhan paripurna", "Zero Cloud Video Upload ($0 Biaya)".
3. Hapus klaim bahwa model gesture ONNX dilatih dalam 5 jam di venue hackathon untuk mengenali BISINDO kontinu.
4. Hapus klaim bahwa Microsoft Edge-TTS adalah layanan berlisensi komersial gratis $0.00.
5. Hapus klaim bahwa proyek telah dikonsultasikan/diuji bersama GERKATIN tanpa bukti otentik.
6. **Catatan Arsitektural Penting**: Evaluasi apakah solusi ini tetap dipertahankan sebagai sistem isyarat kamera mengingat larangan klise di `ORIGINAL_REQUEST.md` R3. Jika dipertahankan sebagai iterasi historis, wajib diberi penafian (*disclaimer*) keterbatasan optik 2D dan pergeseran fokus ke penanganan instruksi visual terstruktur (*visual scaffolding*).

#### B. Hal yang Wajib DIBERI LABEL Status Epistemik (*Must be Tagged*)
1. `[HIPOTESIS]`: Persona Fajar dan Ibu Ratna serta kutipan penderitaan mereka.
2. `[HIPOTESIS]`: "Waktu pelayanan administrasi tulis tangan 4x lebih lama".
3. `[ASUMSI]`: Statistik 2,5 juta warga Tuli, defisit <1.000 JBI, dan 99% petugas tidak paham isyarat (cantumkan perkiraan basis data Susenas/Kemensos jika ada).
4. `[BELUM DIUJI]`: Kemampuan MediaPipe 2D mengenali frasa medis BISINDO kontinu di bawah pencahayaan dinamis meja puskesmas.
5. `[TARGET]`: "Sign-to-Speech Classification Accuracy (>92%)", "Latensi end-to-end < 500 ms".
6. `[SIMULASI]`: Model gesture recognition panggung (dibatasi pada 5–10 gestur diskrit terisolasi, bukan kalimat kontinu).

#### C. Mekanisme Pengaman & Fallback Wajib (*Required Safety Mechanisms*)
1. **Human-in-the-Loop Clarification Gate**: Ambang batas keyakinan model <0.85 wajib memicu konfirmasi visual satu-sentuhan di layar sentuh, bukan menerka kata medis sembarangan.
2. **Clinical Safety Disclaimer**: Banner permanen di layar petugas: *"AI ini adalah jembatan komunikasi, bukan alat diagnosis medis. Konfirmasikan riwayat alergi dan dosis obat secara tertulis/verifikasi fisik."*
3. **Data Flow Privacy Compliance**: Dokumentasikan bahwa transkripsi suara petugas dikirim ke OpenAI Whisper Cloud, dan sertakan klausul persetujuan sadar (*informed consent*) dari petugas dan pasien sesuai UU PDP Pasal 20.
4. **Realistic Hardware Costing**: Masukkan biaya pengadaan unit tablet Android/iPad front-office (~Rp 2,5–3,5 juta per loket) dan biaya operasional jaringan puskesmas ke dalam struktur biaya.

---

### 4.2 Dokumen 2: `plan_daily_living.md` (SakuSobat AI)

- **Subtema**: `daily_living`
- **Nama Solusi**: SakuSobat AI
- **File Target di `plans/`**: `plan_daily_living_sakusobat_iter1.md`

#### A. Hal yang Wajib DIHAPUS (*Must be Removed*)
1. Hapus tabel skor evaluasi mandiri pada Bagian 7 (Baris 336–346: skor 89.5 / 100.0).
2. Hapus klaim absolut: "Zero-Friction", "Nol Friksi", "nol-halusinasi", "Satu-satunya solusi yang secara native mampu membaca nota karbon kuning...", "kendali mutlak", "100%".
3. Hapus klaim margin kotor >85% yang didasarkan pada perhitungan semu COGS Rp 380/pengguna/bulan.
4. Hapus klaim bahwa sanitasi PII lokal terjadi sebelum pengiriman gambar ke Google Gemini.

#### B. Hal yang Wajib DIBERI LABEL Status Epistemik (*Must be Tagged*)
1. `[TERVERIFIKASI]`: Statistik BPS Agustus 2024: 59,17% tenaga kerja Indonesia bekerja di sektor informal (berikan sitasi BPS Sakernas Agustus 2024).
2. `[HIPOTESIS]`: Persona Rian (25 tahun) dan keluhan emosional saldo habis di pertengahan bulan.
3. `[ASUMSI]`: Data Katadata 64% sandwich generation (tuliskan tahun survei KIC) dan baki debet BNPL OJK >30% YoY.
4. `[ASUMSI]`: Drop-off rate pengguna aplikasi konvensional 80% dalam 5 hari pertama.
5. `[BELUM DIUJI]`: Akurasi OCR Gemini 1.5 Flash Vision pada nota karbon kuning warung makan tulisan tangan pudar.
6. `[SIMULASI]`: Integrasi WhatsApp Business Cloud API (disimulasikan via Webhook local/FastAPI UI mock untuk kebutuhan demo 24 jam).

#### C. Mekanisme Pengaman & Fallback Wajib (*Required Safety Mechanisms*)
1. **Rekonsiliasi Biaya Pesan WhatsApp & Margin Kotor**:
   - Hitung ulang unit economics dengan memasukkan tarif resmi percakapan WhatsApp Business API di Indonesia (~Rp 300–450/sesi service) dan biaya payment gateway Midtrans/Xendit (~Rp 2.000–3.000 per transaksi langganan). Tampilkan formula transparan dan margin kotor realistis (~45%–55%).
2. **Koreksi Data Flow Trace Gambar Nota**:
   - Nyatakan secara jujur bahwa foto nota yang dikirim pengguna diunggah ke Google Generative AI Cloud API untuk diproses OCR, dan penyaringan regex PII baru dapat berjalan pada teks hasil ekstraksi. Berikan transparansi ini pada lembar persetujuan privasi pengguna (kepatuhan UU PDP Pasal 20).
3. **Outlier Anomaly Gate**:
   - Jika nominal hasil OCR mendeteksi angka >5x deviasi rata-rata harian (misalnya salah membaca nomor nota Rp 150.000 menjadi Rp 1.500.000), sistem wajib menandai `requires_human_clarification: true` dan meminta konfirmasi sebelum mengubah kuota *Safe-to-Spend*.
4. **Penyederhanaan Scope 24 Jam**:
   - Pangkas klaim menjalankan LLM lokal Ollama di laptop saat demo. Fokuskan demo 24 jam pada pipeline FastAPI + Next.js web client dengan API key cloud resmi dan respons ter-cache (*golden dataset*).

---

### 4.3 Dokumen 3: `plan_netrafin_ai.md` (NetraFin AI)

- **Subtema**: `inclusive_access`
- **Nama Solusi**: NetraFin AI
- **File Target di `plans/`**: `plan_inclusive_access_netrafin_iter1.md`

#### A. Hal yang Wajib DIHAPUS (*Must be Removed*)
1. Hapus seluruh klaim skor juri mandiri: "skor proyeksi 96.0 / 100", "Rekomendasi Juara Utama #1", dan Tabel Evaluasi Mandiri Bab 7 (Baris 828–841).
2. Hapus klaim superlatif & absolut: "100% buta", "Zero PII Cloud Leakage", "perlindungan privasi finansial 100%", "keandalan 100% tanpa risiko false-positive maupun batasan fisika optik", "0% credential leakage", "solusi pertama di Indonesia", "100% bebas dari klise", "Zero Algorithmic Bias".
3. Hapus klaim bahwa NetraFin AI berhak mendapatkan bagi hasil dari MDR QRIS nasional (Baris 591).
4. Hapus klaim "PIN tidak pernah keluar dari memori perangkat" karena pada kenyataannya audio suara tunanetra dikirim ke OpenAI Whisper Cloud sebelum teksnya disaring oleh regex.
5. Hapus klaim bahwa VLM dapat diandalkan secara absolut untuk mengaudit font bukti transfer m-banking mikro pada tangkapan layar.
6. Hapus angka estimasi TAM/SAM/SOM yang dikalikan sembarangan (TAM Rp 3,4 Triliun, SAM Rp 520 Miliar) tanpa metodologi akuntabel.

#### B. Hal yang Wajib DIBERI LABEL Status Epistemik (*Must be Tagged*)
1. `[TERVERIFIKASI]`: Regulasi POJK No. 6/POJK.07/2022 Pasal 19 & 20 mengenai kewajiban penyediaan layanan bagi konsumen disabilitas dan lansia.
2. `[ASUMSI]`: Statistik populasi 4,2 juta tunanetra (BPS/Kemensos) dan 22,8 juta lansia (sebutkan definisi usia dan tahun data).
3. `[ASUMSI]`: Data kerugian penipuan finansial digital Rp 13,9 triliun (berikan tahun dan konteks laporan OJK/Polri).
4. `[HIPOTESIS]`: Persona Pak Hendra dan Ibu Sumi beserta kutipan verbatim penderitaan mereka.
5. `[BELUM DIUJI]`: Kemampuan VLM mendeteksi offset fisik stiker tempel makroskopis (>1.0 mm) pada citra sudut miring (*perspective keystone*) di lingkungan warung nyata.
6. `[TARGET]`: "Latensi end-to-end < 1.450 ms", "Penurunan risiko penipuan QRIS tempel".
7. `[SIMULASI]`: Integrasi Core Banking Settlement SNAP BI dan SMS OTP Gateway (nyatakan secara jujur disimulasikan melalui mock sandbox).

#### C. Mekanisme Pengaman & Fallback Wajib (*Required Safety Mechanisms*)
1. **Tier-1 Kriptografis sebagai Garda Utama**:
   - Tegaskan bahwa validasi keaslian QRIS TIDAK bergantung pada inspeksi optik stiker, melainkan pada validasi silang deterministik antara visual header teks merchant dan payload ASPI Tag 59/60 Bank Indonesia. Jika nama tidak cocok, transaksi wajib ditolak seketika (*Reject-by-Default*).
2. **Koreksi Arsitektur Privasi Suara (Local Audio Sanitization)**:
   - Karena regex hanya bekerja pada teks hasil Whisper Cloud, akui secara terbuka bahwa audio suara dikirim ke Whisper API. Untuk mencegah kebocoran PIN audio, tambahkan instruksi tegas: *"Sistem melarang pengguna mendiktekan PIN via suara; otorisasi transaksi wajib dialihkan ke sensor biometrik sidik jari/wajah bawaan ponsel (WebAuthn / Android BiometricPrompt) atau keypad virtual aksesibel."*
3. **Model Bisnis Legal**:
   - Ganti klaim revenue MDR dengan model B2B SDK Licensing resmi ke perbankan sebagai biaya kepatuhan POJK 6/2022 dan API verification fee langsung dari merchant aggregator.
4. **Akurasi Batasan Sensorik**:
   - Cantumkan batasan eksplisit bahwa inspeksi visual stiker tidak dapat membedakan stiker berkualitas percetakan industri tinggi yang ditempel sempurna secara pabrikan; arahkan pengguna untuk selalu mendengarkan nama merchant resmi yang disuarakan sebelum mengonfirmasi pembayaran.

---

### 4.4 Dokumen 4: `plan_medisasih_ai.md` (MedisAsih AI)

- **Subtema**: `daily_living`
- **Nama Solusi**: MedisAsih AI
- **File Target di `plans/`**: `plan_daily_living_medisasih_iter1.md`

#### A. Hal yang Wajib DIHAPUS (*Must be Removed*)
1. Hapus seluruh tabel skor komparatif dan klaim peringkat pada Bab 7 (Tabel 7.1 Baris 797–812: SakuSobat 89.5, TegapRaga 92.0, MedisAsih 95.0 Juara Subtema).
2. Hapus kalimat penutup ilegal pada Baris 937: *"Dokumen Proposal Resmi... telah diverifikasi memenuhi seluruh ketentuan Guidebook Hackvidia 11.0..."* (melanggar larangan verbatim AGENT.md Bagian 3).
3. Hapus klaim absolut: "100% Beroperasi via WhatsApp", "Nol halusinasi dosis/waktu", "Nol Halusinasi Medis", "zero-tolerance for medical hallucination", "Jaminan 0% JSON Error", "Biaya Komputasi $0", "Zero Image Retention", "tak tertandingi", "Tear-Jerking & High-Retention Live Demo", "Visi Blister BPJS Belum Pernah Ada".
4. Hapus klaim hasil yang belum diukur:
   - "memangkas Word Error Rate (WER) dari 14,2% menjadi di bawah 5,8%" (dilarang keras oleh AGENT.md Bagian 3).
   - "meningkatkan rasio kepatuhan obat dari 42% menjadi di atas 92%" (dilarang keras oleh AGENT.md Bagian 3).
5. Hapus klaim Gross Margin 97,82% yang menyesatkan karena mengabaikan biaya pesan resmi WhatsApp Business API.
6. Hapus pelabelan "On-Device" untuk modul Presidio Regex yang sebenarnya berjalan di server FastAPI backend.

#### B. Hal yang Wajib DIBERI LABEL Status Epistemik (*Must be Tagged*)
1. `[TERVERIFIKASI]`: Data demografi lansia BPS (sebutkan nama publikasi: Statistik Penduduk Lanjut Usia 2024 atau Susenas Maret 2024: ~32,5 juta jiwa).
2. `[TERVERIFIKASI]`: Prevalensi Hipertensi 34,1% dan Diabetes 10,9% (sebutkan secara jujur: Riset Kesehatan Dasar / Riskesdas 2018 Kemenkes RI, dan bandingkan dengan survei terbaru SKI 2023 jika relevan).
3. `[HIPOTESIS]`: Persona Ibu Fatimah dan Dewi serta alur percakapan 24 jam interaksi WhatsApp.
4. `[ASUMSI]`: Penetrasi WhatsApp usia 55+ tahun sebesar 94,8% (cantumkan tahun rilis survei profil internet APJII).
5. `[BELUM DIUJI]`: Akurasi Gemini 1.5 Flash Vision dalam membaca kode emboss foil aluminium blister BPJS di bawah kondisi pantulan cahaya rumah tangga dan kamera beresolusi rendah.
6. `[TARGET]`: Target kepatuhan konsumsi obat lansia dan target pengurangan kecemasan generasi sandwich.
7. `[SIMULASI]`: Integrasi WhatsApp Business Cloud API (disimulasikan melalui WhatsApp Web client clone untuk kebutuhan demo panggung 24 jam).

#### C. Mekanisme Pengaman & Fallback Wajib (*Required Safety Mechanisms*)
1. **Prinsip Keselamatan Medis (Clinical Guardrails - Reject by Default)**:
   - Sesuai AGENT.md Bagian 8: AI DILARANG menentukan identitas obat dari foto blister foil secara mandiri saat terdapat ambiguitas pantulan cahaya. Sistem wajib menerapkan prinsip **"Default-nya menolak, bukan menebak"**.
   - Jika keyakinan OCR < 0.90, sistem TIDAK BOLEH memvalidasi konsumsi obat, melainkan mengeluarkan suara: *"Mbak Asih kurang jelas melihat tulisan obatnya karena pantulan cahaya. Tolong jangan diminum dulu, silakan minta tolong keluarga atau periksa jadwal obat fisik."*
   - Sumber kebenaran resep (*ground truth*) WAJIB diverifikasi manusia (anak/keluarga mengonfirmasi nama obat dan jadwal saat onboarding pertama kali), bukan mengandalkan OCR mentah setiap hari.
2. **Rekonsiliasi Unit Economics Finansial Riil**:
   - Masukkan biaya pesan WhatsApp Business API resmi (~Rp 350 per jendela 24 jam x 30 hari = Rp 10.500/bulan) dan biaya payment gateway recurring subscription (~Rp 2.500/transaksi).
   - Tampilkan formula Gross Margin riil:
     $$\text{Gross Margin} = \frac{\text{Rp } 29.000 - \text{Rp } 14.132}{\text{Rp } 29.000} \approx \mathbf{51,27\%}$$
   - Hitung ulang proyeksi Tahun 1 dengan model pertumbuhan bertahap (*ramp-up curve*, misal: mulai dari 200 pengguna di bulan ke-1 hingga mencapai 12.000 di akhir tahun), bukan mengalikan 12.000 pengguna dengan 12 bulan penuh secara statis.
3. **Koreksi Data Flow & Privasi Medis (UU PDP)**:
   - Klarifikasi bahwa pemrosesan Presidio berlangsung di server backend (bukan on-device).
   - Karena foto resep dan rekaman suara dikirim ke OpenAI dan Google API, jelaskan mekanisme persetujuan sadar (*explicit consent*) dari pengguna dan perlakuan terhadap data kesehatan spesifik (Pasal 4 Ayat 2 UU PDP No. 27/2022).
4. **Penyederhanaan Scope 24 Jam**:
   - Pangkas klaim tumpukan fallback lokal Piper TTS dan faster-whisper kuantisasi yang membebani tim 3 orang dalam 24 jam. Fokuskan live demo pada simulasi dual-view Next.js + FastAPI dengan API cloud resmi dan cadangan SQLite cache lokal terverifikasi.

---

## 5. Matriks Rekapitulasi Komparatif 4 Proposal

| Dimensi Audit | `plan_inclusive_access.md` (TuliSapa AI) | `plan_daily_living.md` (SakuSobat AI) | `plan_netrafin_ai.md` (NetraFin AI) | `plan_medisasih_ai.md` (MedisAsih AI) |
|---|---|---|---|---|
| **Subtema & Solusi** | `inclusive_access` — TuliSapa AI | `daily_living` — SakuSobat AI | `inclusive_access` — NetraFin AI | `daily_living` — MedisAsih AI |
| **Target File di `plans/`** | `plan_inclusive_access_tulisapa_iter1.md` | `plan_daily_living_sakusobat_iter1.md` | `plan_inclusive_access_netrafin_iter1.md` | `plan_daily_living_medisasih_iter1.md` |
| **Klaim Skor Mandiri** | 95.0 / 100 (Juara 1) | 89.5 / 100 | 96.0 / 100 (Juara 1) | 95.0 / 100 (Juara Subtema, merangking tim lain) |
| **Klaim Superlatif Terparah** | "Satu-satunya Solusi Dua-Arah Sejati", "Privasi Mutlak" | "Zero-Friction", "Nol Friksi", "Nol Halusinasi LLM" | "Keandalan 100% tanpa false-positive", "0% leakage" | "Tear-Jerking Demo", "Nol Halusinasi Medis", "Verifikasi Guidebook" |
| **Halusinasi Sensor/Optik** | Deteksi BISINDO kontinu 2D via webcam 30 FPS dalam 24h sprint | OCR instan nota karbon kuning tulisan tangan warung kusut | Deteksi anomali stiker tempel makroskopis 1 mm via kamera ponsel 720p | Deteksi emboss blister foil perak BPJS 580 ms tanpa bantuan manusia |
| **Pelanggaran Statistik** | 2,5M Tuli, 99% petugas tak paham (uncited) | 80% abandon app, 64% sandwich (tanpa tahun) | Kerugian Rp 13,9T (tanpa sitasi resmi), TAM Rp 3,4T spekulatif | WER 14,2% $\rightarrow$ 5,8% (Klaim terlarang AGENT.md!), Riskesdas tanpa tahun 2018 |
| **Kekeliruan Unit Economics** | Menganggap Edge-TTS gratis komersial $0.00 | COGS semu Rp 380 (mengabaikan fee WhatsApp & PG) | Klaim hak atas MDR QRIS 0,3% Bank Indonesia | Klaim Gross Margin 97,82% (riil ~51% akibat fee WhatsApp 30 hari) |
| **Cacat Aliran Data Privasi** | Percakapan medis dikirim ke Whisper Cloud tanpa telaah lintas negara | Gambar dikirim ke Gemini Cloud sebelum PII regex berjalan | Suara PIN dikirim ke Whisper Cloud sebelum regex menyaring | Server FastAPI Presidio dilabeli "On-Device" |
| **Rekomendasi Utama** | Pindahkan ke iterasi arsip / ubah ke visual scaffolding; hindari klise penerjemah isyarat kamera | Hitung ulang COGS riil, buat PWA client demo, tambahkan outlier guardrail | Fokuskan ke validasi kriptografis ASPI, alihkan otorisasi ke biometrik perangkat | Terapkan reject-by-default keselamatan obat, hitung ulang COGS WhatsApp, revisi proyeksi Y1 |

---

## 6. Panduan Teknis & Rekomendasi untuk Tahap Remediasi

Bagi agen perbaikan (*remediation workers*) yang akan menyusun naskah revisi ke dalam direktori `d:\projects_vsssl\ARKAVIDIA\plans\`:

1. **Patuhi Format File Output**:
   Pastikan setiap dokumen tersimpan tepat pada jalurnya:
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_tulisapa_iter1.md`
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_daily_living_sakusobat_iter1.md`
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_netrafin_iter1.md`
   - `d:\projects_vsssl\ARKAVIDIA\plans\plan_daily_living_medisasih_iter1.md`
2. **Hapus Seluruh Bab Evaluasi Mandiri Skor Angka**:
   Gantikan bab evaluasi mandiri (Bab 7 pada proposal) dengan **"Penyelarasan Solusi terhadap Kriteria Penilaian Hackvidia 11.0"** yang memaparkan justifikasi kualitatif tanpa mencantumkan angka skor, skor terbobot, atau pemeringkatan terhadap ide tim lain.
3. **Eksekusi Penandaan Epistemik Menyeluruh**:
   Pastikan tidak ada satu pun angka statistik yang berdiri tanpa label status. Jika angka berasal dari dokumen resmi, cantumkan sumber dan tahunnya (contoh: `[TERVERIFIKASI] (BPS, Sakernas Agustus 2024)`). Jika angka merupakan perkiraan perancangan, beri label `[ASUMSI]`, `[TARGET]`, atau `[HIPOTESIS]`.
4. **Kalkulasi Ulang Keuangan dengan Rumus Transparan**:
   Sertakan seluruh komponen biaya operasional riil:
   - Token inferensi AI (VLM, LLM, STT, TTS)
   - Biaya pesan resmi WhatsApp Business API per jendela percakapan 24 jam di Indonesia
   - Biaya transaksi payment gateway (Midtrans / Xendit)
   - Infrastruktur hosting cloud / database
   - Biaya akuisisi dan customer service
   Tampilkan pemisahan tegas antara "Margin Biaya AI" dan "Margin Kotor Usaha Riil".
5. **Grounded 24-Hour Scope**:
   Deskripsikan secara jujur batasan demo panggung final: apa yang benar-benar dieksekusi secara *live* melalui API, apa yang disimulasikan melalui antarmuka web, dan apa yang disiapkan melalui cadangan cache luring jika koneksi auditorium terputus.

---
*Laporan survei ini disusun secara independen dan objektif oleh `explorer_audit_1` sebagai dasar perbaikan dokumen teknis Hackvidia 11.0 ITB.*
