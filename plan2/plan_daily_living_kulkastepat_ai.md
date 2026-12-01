# DL-03 — KulkasTepat AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Daily Living

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Daily Living  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Daily Living](file:///d:/projects_vsssl/ARKAVIDIA/plan2/02_ide_daily_living.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**KulkasTepat AI** — *"Foto Isi Kulkas Bahan Lokal Indonesia, Masak yang Hampir Kedaluwarsa Duluan Tanpa Menebak Makanan Basi."*

**Ringkasan:** KulkasTepat AI adalah asisten pencegahan pemborosan bahan pangan rumah tangga (*household food waste*) berbasis PWA untuk keluarga urban-suburban Indonesia yang rutin berbelanja bahan basah tanpa label tanggal kedaluwarsa (tempe, tahu, kangkung, ayam ungkep, santan, bumbu giling, dan lauk sisa). Melalui foto cepat rak kulkas atau catatan suara dapur singkat, sistem mengidentifikasi bahan pangan lokal, memetakan usia simpan konservatif secara deterministik menggunakan tabel keamanan pangan suhu kulkas, menyusun resep masakan rumahan Indonesia 15 menit berbasis prioritas *First-In First-Out* (FIFO), dan menerapkan prinsip keselamatan ketat **Reject-by-Default ("Buang Jika Ragu")** agar AI tidak pernah menyatakan makanan berisiko tinggi aman dikonsumsi.

---

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Berdasarkan kajian resmi *Food Loss and Waste* (FLW) oleh Kementerian PPN/Bappenas bersama Waste4Change dan WRI (2021), Indonesia mencatat timbulan susut dan sisa pangan sebesar **23–48 juta ton per tahun** (setara **115–184 kg per kapita per tahun**) pada periode 2000–2019, dengan potensi kerugian ekonomi **Rp 213–551 triliun per tahun** (4–5% PDB) `[TERVERIFIKASI: Bappenas, Kajian FLW Indonesia, 2021]`. Pada tahap konsumsi (5–19 juta ton/tahun), **sekitar 80% sampah makanan (*food waste*) bersumber dari aktivitas rumah tangga**, dan **sekitar 44%** dari total sampah makanan tersebut sebenarnya masih layak dikonsumsi `[TERVERIFIKASI: Bappenas, 2021 via daaitv.co.id & ejournalwiraraja.com]`.
- **Friksi Harian Nyata:** Berbeda dari bahan makanan kemasan supermarket Barat yang memiliki *barcode* dan tanggal *best-before*, kulkas rumah tangga Indonesia dipenuhi kantong plastik pasar tradisional, kotak tupperware berisi lauk bersantan sisa kemarin, tahu dalam rendaman air, cabai rawit, dan tempe setengah papan. Ibu/bapak rumah tangga pekerja sibuk sering lupa apa yang tersimpan di rak belakang hingga layu/berlendir, lalu memilih membeli makanan baru atau memesan daring karena bingung mengolah sisa bahan yang tanggung. Di sisi lain, sebagian orang justru ragu apakah sisa santan atau ayam di kulkas sudah melewati batas aman konsumsi.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa rumah tangga Indonesia membuang jutaan ton bahan makanan layak konsumsi setiap tahun?* Karena bahan pangan basah di kulkas sering terlewat masa segarnya dan lauk sisa tidak segera diolah ulang.
  2. *Mengapa bahan di kulkas sering terlupakan hingga membusuk?* Karena bahan pasar dan lauk rumahan tidak memiliki label tanggal simpan yang terlihat jelas saat membuka pintu kulkas.
  3. *Mengapa aplikasi pelacak stok bahan makanan konvensional gagal dipakai di rumah tangga?* Karena aplikasi yang mengharuskan mengetik nama barang, berat gram, dan memindai *barcode* satu per satu setiap pulang belanja menimbulkan kelelahan mencatat (*logging fatigue*) dalam hitungan hari `[ASUMSI]`.
  4. *Mengapa saat punya bahan sisa di kulkas pengguna tetap memesan makanan di luar?* Karena menyusun ide menu dari 3–4 bahan sisa yang tidak lengkap membutuhkan tenaga pikir ekstra di akhir hari kerja yang melelahkan.
  5. *Akar Masalah Sistemik:* Ketiadaan alat inventarisasi visual tanpa *barcode* untuk bahan pangan lokal yang menggabungkan prioritas habis pakai (FIFO) dengan pagar keselamatan pangan rumah tangga `[HIPOTESIS]`.

---

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Ibu Sari (33 tahun, Bekasi, Pekerja Kantoran & Ibu 1 Anak) `[HIPOTESIS]`:** Belanja mingguan bahan segar setiap Minggu pagi di pasar/tukang sayur, namun pada Kamis malam sering mendapati bayam menguning, tahu asam, dan sisa tumisan yang terbuang karena tidak sempat mencatat stok kulkas.
- **Persona Hipotesis 2 — Raka (24 tahun, Anak Kos di Yogyakarta) `[HIPOTESIS]`:** Memakai kulkas bersama atau kulkas mini; sering membeli bahan masakan lalu bingung mengolah sisa wortel, telur, dan tempe sebelum jam kerja.

| Aspek Perbandingan | Alternatif Non-AI: Daftar Tempel di Pintu Kulkas / Wadah Transparan | Alternatif Eksisting: Aplikasi Resep (Cookpad) & Pelacak Stok Barcode | **KulkasTepat AI** |
|---|---|---|---|
| **Pelacakan Bahan Pasar Tanpa Barcode (Tempe, Cabai, Sayur, Lauk)** | Bisa, namun harus ditulis tangan tiap selesai belanja | Pelacak *barcode* gagal total pada bahan curah pasar dan makanan sisa | Foto rak kulkas terbuka atau sebut cepat via suara 10 detik saat menaruh barang |
| **Prioritas "Masak Duluan" (FIFO)** | Bergantung disiplin menulis tanggal beli dengan spidol | Cookpad hanya mencari resep berdasar input bahan, tidak tahu mana yang hampir basi | Mengurutkan bahan berdasarkan sisa jendela kesegaran deterministik |
| **Pagar Keselamatan Pangan** | Mengandalkan indra penciuman & penglihatan sendiri | Tidak ada peringatan batas aman simpan lauk bersantan/nasi/daging | Wajib menerapkan aturan konservatif batas hari simpan & *Reject-by-Default* |
| **Kelebihan Alternatif vs KulkasTepat** | Spidol *masking tape* pada wadah sangat murah dan pasti | Cookpad punya ratusan ribu resep teruji dari komunitas | KulkasTepat bergantung pada kejelasan foto rak (bahan di dalam wadah tertutup rapat harus disebut/dibuka) |

---

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Foto Rak Kulkas / Catatan Suara Belanja:** Saat baru pulang belanja atau membuka kulkas sebelum masak, pengguna memotret rak atau menekan tombol mikrofon 10 detik (*"Ada sisa opor kemarin, tahu putih 4 kotak, bayam seikat, sama tempe setengah"*).
  2. **Konfirmasi Cepat Daftar Stok (Human-in-the-Loop):** Sistem menampilkan kartu stok dengan taksiran tanggal masuk dan masa aman konservatif (misal: *Bayam: prioritas 1–2 hari; Tahu air: ganti air tiap hari, maks 3–4 hari; Sisa masakan bersantan: maks 2–3 hari di kulkas*). Pengguna dapat mengoreksi jumlah/bahan dengan 1 ketukan.
  3. **Saran Menu "Selamatkan Hari Ini" (15 Menit):** AI meracik 2 opsi resep masakan rumahan Indonesia dari bahan yang paling mendekati batas simpan (*urgent items*) ditambah bumbu dasar dapur umum (bawang, garam, kecap).
  4. **Pagar Keselamatan Pangan (*Food Safety Gate*):** Jika suatu bahan melewati batas simpan aman atau pengguna mengirim foto makanan dengan tanda perubahan warna/jamur/menggelembung, sistem **menolak** membuat resep dan menampilkan peringatan: *"Melewati batas aman penyimpanan kulkas. AI tidak dapat menilai keamanan bakteri dari foto. Mohon periksa bau, tekstur/lendir, atau buang demi keselamatan."*
- **Prinsip HCAI:**
  - *High Automation + High Human Control:* AI mengenali bahan dan menyusun opsi masakan, tetapi indra manusia (penciuman, penglihatan jarak dekat, rasa) dan keputusan akhir memasak atau membuang selalu menjadi otoritas penuh pengguna.

---

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik:**
    - `Google Gemini 2.5 Flash-Lite` (Vision): Mengidentifikasi bahan pangan lokal Indonesia & kondisi wadah terbuka dari foto kulkas menjadi JSON **Pydantic v2** (`item_name`, `category`, `is_cooked_leftover`, `visual_anomaly_flag`).
    - `OpenAI gpt-4o-mini-transcribe` (opsional saat tangan basah di dapur): Mentranskripsi pesan suara Bahasa Indonesia + kosakata bahan lokal menjadi teks, lalu dipetakan ke skema item oleh Flash-Lite.
    - *Recipe Composer* (`Gemini 2.5 Flash-Lite`): Menyusun langkah masak ringkas hanya dari daftar bahan yang **sudah lolos** gerbang keamanan pangan deterministik.
  - **Deterministik (Murni Non-LLM):**
    - **Food Safety & Shelf-Life Engine:** Tabel aturan berbasis kategori pangan merujuk pedoman konservatif keamanan pangan penyimpanan dingin (~4°C, mengadaptasi panduan BPOM/USDA untuk bahan lokal seperti lauk bersantan, unggas matang, tahu basah, sayur daun) `[ASUMSI: perlu tinjauan ahli gizi/keamanan pangan sebelum peluncuran publik]`.
    - Jika `days_stored > max_safe_days` atau `visual_anomaly_flag == true`, mesin deterministik mengunci status `EXPIRED_OR_UNSAFE` dan **memblokir** bahan tersebut dari prompt generator resep!
- **Data Flow Trace (UU PDP No. 27/2022):**
  1. Foto isi kulkas atau audio suara dapur dikirim dari PWA pengguna melalui HTTPS ke backend FastAPI.
  2. Foto/audio diteruskan ke API **Google Gemini 2.5 Flash-Lite** (dan/atau **OpenAI** untuk transkripsi suara) di server luar negeri (memerlukan persetujuan eksplisit pengguna terkait transfer data lintas batas sesuai UU PDP No. 27/2022).
  3. Karena isi kulkas jarang berisi PII sensitif langsung (namun bisa tidak sengaja memuat foto keluarga/catatan tempel di pintu kulkas), UI memandu pengguna memotret *bagian dalam rak kulkas* saja. Foto dan rekaman suara dihapus segera setelah ekstraksi JSON selesai (*ephemeral media*); hanya daftar nama bahan & tanggal masuk yang disimpan di database pengguna hingga dihapus manual.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Jalur foto: kompresi & unggah foto di jaringan seluler (350–650 ms) + Ekstraksi Gemini 2.5 Flash-Lite (750–1.300 ms) + Filter Food Safety deterministik (10 ms) + Generasi 2 resep ringkas & render UI teks (800–1.300 ms; tanpa TTS) = **~1.910 – 3.260 ms (p50 ~2.450 ms; p95 ~3.200 ms)**. Jalur suara: unggah audio + STT `gpt-4o-mini-transcribe` (~500–800 ms) + pemetaan item & Food Safety + generasi resep & render UI = **~2.410 – 4.060 ms (p50 ~3.100 ms; p95 ~4.000 ms)** `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Wadah plastik buram / tumpukan belakang kulkas:* Kamera tidak dapat melihat isi panci tertutup atau bahan di belakang `[BELUM DIUJI pada beragam tata letak kulkas rumah tangga]` -> Mitigasi: input suara 10 detik sebagai pasangan pelengkap foto.
  - *Bakteri/toksin tak kasat mata:* Foto tidak dapat mendeteksi *Salmonella*, *Bacillus cereus* pada nasi, atau bau tengik santan. Karena itu sistem **dilarang** memberi jaminan "pasti aman dimakan" dan selalu mewajibkan pemeriksaan bau/tekstur manusia serta menolak item melewati batas hari konservatif.

---

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Foto Bahan Kulkas + Input Suara Cepat** | **Live** | Pemotretan bahan pangan nyata di panggung & perekaman audio browser (`MediaRecorder` -> `gpt-4o-mini-transcribe`). |
| **Identifikasi Bahan Lokal + Tabel Shelf-Life Deterministik** | **Live** | `Gemini 2.5 Flash-Lite` memetakan bahan ke tabel batas simpan lokal (~40 bahan pokok Indonesia di database). |
| **Demo Food Safety Gate (Reject-by-Default)** | **Live** | Simulasi skenario lauk bersantan berusia 4 hari: sistem secara deterministik memblokir resep dan menampilkan peringatan keselamatan pangan. |
| **Estimasi Rupiah Penghematan Makanan Bulanan** | **Simulasi / Kalkulator Indikatif** | Menghitung estimasi nilai bahan terselamatkan memakai harga acuan pasar lokal statis (bukan harga *real-time* tiap pasar). |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | Tabel batas simpan dan 20 resep penyelamat bahan sisa tersimpan lokal di PWA (`IndexedDB`), plus demo foto ter-*cache* jika sinyal terputus. |

- **Daya Pikat Demo Panggung:** Di atas panggung, tim memperlihatkan satu keranjang bahan pasar nyata (tempe, kangkung, tahu, tomat, telur) lalu memfoto dan mengucap sisa lauk santan berumur 4 hari — juri langsung melihat AI mengolah bahan segar jadi 2 resep cepat 15 menit sambil **menolak tegas** mengolah sisa santan tua dengan alasan keselamatan pangan.

---

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium B2C:* Gratis inventaris dasar (maks 15 item/minggu). Paket **KulkasTepat Keluarga (Rp 19.000/bulan)** untuk pemindaian tanpa batas, sinkronisasi stok antar-anggota keluarga/ART, dan rencana masak mingguan anti-limbah.
  - *B2B2C Kemitraan E-Grocery / Supermarket Segar:* Integrasi daftar belanja pengisian ulang hanya untuk bahan yang habis (*smart restock affiliate* yang opt-in tanpa mendorong belanja berlebihan).
- **Unit Economics Jujur (Paket Rp 19.000/bulan, 45 sesi/bulan, 50% memakai suara 10 detik, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:*
    - Vision + Resep (`Gemini 2.5 Flash-Lite`, ~2.000 token input + 500 token output): `(0,002 × $0,10 + 0,0005 × $0,40) × Rp 18.400` = **Rp 7,36/sesi**.
    - STT Suara (`gpt-4o-mini-transcribe` $0,003/menit, 10 detik pada 50% sesi): `(10/60) × $0,003 × Rp 18.400 × 0,5` = **Rp 4,60/sesi rata-rata**.
    - Total biaya AI per sesi rata-rata = `Rp 7,36 + Rp 4,60` = **Rp 11,96/sesi**; untuk 45 sesi/bulan = **Rp 538,20/pengguna/bulan** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(19.000 - 538,20) / 19.000` = **97,2%**.
  - *Biaya Non-AI (Hosting, Payment, Ops/Kurasi Keamanan Pangan & Kepatuhan):* PWA tanpa biaya WhatsApp (Rp 0) + hosting/DB **Rp 2.800** + *fee payment gateway* (2%) **Rp 380** + dukungan operasional, kepatuhan privasi UU PDP No. 27/2022 & tinjauan berkala tabel keamanan pangan **Rp 1.500** = **Rp 4.680/pengguna/bulan** `[ASUMSI]`.
  - *Total COGS Sebelum CAC:* `Rp 538,20 + Rp 4.680` = **Rp 5.218,20/pengguna/bulan**.
  - *Margin Kotor Riil Sebelum CAC:* `(19.000 - 5.218,20) / 19.000` = **72,5%** `[ASUMSI]`. *(Catatan jujur: margin bersih aktual wajib memperhitungkan biaya akuisisi pelanggan/CAC di pasar B2C konsumen, risiko churn tinggi jika kebiasaan foto kulkas tidak bertahan melewati bulan ke-2, biaya validasi awal ahli gizi/keamanan pangan, serta subsidi pengguna gratis).*
- **Potensi Dampak Sosial (SDG):** Mendukung langsung **SDG 12 (Target 12.3: Pengurangan Limbah Pangan Per Kapita Global hingga setengahnya pada 2030)** dan **SDG 2 (Ketahanan Pangan Rumah Tangga)**.

---

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Berpijak pada data Bappenas bahwa ~80% *food waste* tahap konsumsi di Indonesia berasal dari rumah tangga dan menyoroti kegagalan aplikasi *barcode* untuk bahan pasar tradisional. *Yang harus dibuktikan ke juri:* Uji empiris bahwa keluarga bersedia memotret kulkas 2–3 kali seminggu tanpa merasa terbebani.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan pengenalan bahan lokal non-barcode dengan *Food Safety Gate* deterministik yang berani menolak bahan berisiko. *Yang harus dibuktikan:* Mengapa pendekatan foto kulkas + suara lebih rendah friksi daripada aplikasi *meal planner* biasa.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas pengenalan multimodal vs tabel batas simpan deterministik + pencegahan kontaminasi resep oleh bahan kedaluwarsa. *Yang harus dibuktikan:* Evaluasi kemampuan VLM mengenali bahan lokal mirip (misal tempe vs tahu, santan kemasan vs susu, kunyit vs jahe) pada pencahayaan kulkas nyata.
- **Kelayakan Bisnis (15%):** Unit economics transparan tanpa biaya kanal pesan berulang serta peluang kemitraan *e-grocery* bahan segar. *Yang harus dibuktikan:* Alasan pengguna mau berlangganan Rp 19.000/bulan (atau bukti potensi penghematan belanja mingguan rumah tangga).
- **Potensi Dampak (15%):** Mengurangi pemborosan pengeluaran pangan keluarga dan volume sampah organik rumah tangga yang menghasilkan gas metana di TPA. *Yang harus dibuktikan:* Rencana pengukuran pengurangan sampah makanan pada kelompok uji rumah tangga kecil.
- **Penyampaian & UX (10%):** Antarmuka FIFO warna-warni ("Masak Hari Ini" vs "Aman 4 Hari") dan tombol audio 1-ketuk untuk tangan yang sedang memegang belanjaan. *Yang harus dibuktikan:* Ketepatan bahasa resep yang ringkas dan akrab bagi juru masak rumah tangga Indonesia.
