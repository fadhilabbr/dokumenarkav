# DL-02 — SewaTilik AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Daily Living

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Daily Living  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Daily Living](file:///d:/projects_vsssl/ARKAVIDIA/plan2/02_ide_daily_living.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**SewaTilik AI** — *"Bedah Klausul Kontrak Kos & Kontrakan Sebelum Tanda Tangan, Kunci Bukti Kondisi Kamar Saat Masuk agar Uang Deposit Aman."*

**Ringkasan:** SewaTilik AI adalah pendamping penelaahan perjanjian sewa tempat tinggal (*kos* dan kontrakan) serta pencatat bukti kondisi serah-terima hunian berbasis web/PWA bagi mahasiswa perantau dan pekerja urban di Indonesia. Pengguna cukup mengunggah foto atau PDF draf surat perjanjian sewa (atau tangkapan layar aturan sewa di WhatsApp) untuk mendapatkan pemetaan klausul berisiko tinggi—seperti syarat hangus uang jaminan (*deposit*), denda sepihak, dan pembebanan biaya perbaikan struktural—yang dicocokkan dengan aturan hukum sewa-menyewa standar KUHPerdata, disertai draf pertanyaan negosiasi sopan dan brankas foto kondisi awal kamar berpenanda waktu (*Check-in Condition Log*) sebelum serah-terima kunci.

---

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah (5-Whys)
- **Konteks Data Indonesia:** Berdasarkan Survei Sosial Ekonomi Nasional (Susenas) BPS, rumah tangga Indonesia yang menempati bangunan berstatus **kontrak atau sewa** tercatat sebesar **5,06% pada tahun 2024** (5,05% pada 2023), dengan konsentrasi tertinggi di wilayah perkotaan seperti **DKI Jakarta yang mencapai sekitar 21%–21,3%** rumah tangga pengontrak/penyewa `[TERVERIFIKASI: BPS Susenas 2023 & 2024 via katadata.co.id/goodstats.id]`. Angka tersebut belum termasuk jutaan mahasiswa perantau dan pekerja lajang penghuni kamar indekos individual yang secara statistik kerap tercatat dalam blok sensus berbeda `[ASUMSI]`.
- **Friksi Harian Nyata:** Di kota pendidikan dan industri (Bandung, Yogyakarta, Jakarta, Surabaya), draf perjanjian sewa kos atau kontrakan sering dikirim mendadak dalam bentuk foto kertas kusut, PDF hasil pindai miring, atau sekadar daftar aturan panjang di WhatsApp saat penyewa terburu-buru butuh tempat tinggal. Banyak penyewa baru sadar belakangan adanya pasal berat sebelah: uang deposit Rp 1–3 juta dipotong habis karena cat mengelupas/keran bocor yang sebenarnya sudah ada sejak hari pertama masuk, biaya listrik/IPL tidak transparan, atau aturan pengusiran mendadak tanpa pengembalian sisa sewa.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa banyak penyewa kos/kontrakan kehilangan uang deposit atau terjebak denda sepihak?* Karena mereka menyetujui aturan sewa yang tidak seimbang dan tidak punya bukti kondisi kamar saat pertama masuk.
  2. *Mengapa mereka tetap menandatangani kontrak yang merugikan?* Karena mereka terdesak kebutuhan tempat tinggal, membaca kontrak hukum bertele-tele terasa melelahkan, dan takut dianggap "rewel" oleh pemilik kos.
  3. *Mengapa penyewa tidak berkonsultasi dengan pengacara atau membaca KUHPerdata?* Karena biaya konsultasi hukum jauh lebih mahal daripada nilai sewa bulanan kos/kontrakan, dan pasal hukum perdata sulit diterjemahkan ke bahasa praktis sehari-hari.
  4. *Mengapa sengketa kerusakan kamar saat check-out sering dimenangkan sepihak oleh pengelola?* Karena serah-terima kamar di Indonesia umumnya tidak disertai berita acara foto kondisi awal yang disepakati bersama secara tertulis.
  5. *Akar Masalah Sistemik:* Ketimpangan informasi (*information asymmetry*) dan ketiadaan dokumentasi serah-terima standar dalam pasar sewa hunian informal/semi-formal Indonesia `[HIPOTESIS]`.

---

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 — Nadia (19 tahun, Mahasiswa Rantau asal Lampung di Bandung) `[HIPOTESIS]`:** Baru pertama kali mengontrak rumah petak bersama 2 teman kuliah dengan nilai sewa tahunan Rp 24 juta dan deposit Rp 2 juta. Ibu kos menyodorkan surat kontrak 4 halaman dan meminta ditandatangani hari itu juga.
- **Persona Hipotesis 2 — Fajar (27 tahun, Pekerja Rantau di Jakarta Selatan) `[HIPOTESIS]`:** Sering berpindah kos karyawan tiap 6–12 bulan dan pernah mengalami deposit Rp 1,5 juta tidak dikembalikan dengan alasan kerusakan plafon rembes yang sebenarnya sudah terjadi sebelum ia menyewa.

| Aspek Perbandingan | Alternatif Non-AI: Membaca Sendiri / Tanya Teman / Foto ke Galeri HP | Alternatif Eksisting: Chatbot LLM Umum (ChatGPT/Gemini Chat) | **SewaTilik AI** |
|---|---|---|---|
| **Pemeriksaan Klausul Berbasis KUHPerdata Indonesia** | Bergantung pengalaman pribadi | Rentan halusinasi pasal jika tanpa *grounding* aturan sewa Indonesia | Ekstraksi terstruktur dicocokkan ke *rule-table* deterministik KUHPerdata Buku III |
| **Perlindungan Bukti Kondisi Masuk (*Check-in*)** | Foto tersebar di galeri HP, mudah terhapus & tanpa daftar periksa | Tidak memiliki alur *handover checklist* & arsip terstruktur | Panduan foto terstruktur (dinding, keran, stopkontak, meteran) + hash integritas & ekspor PDF Berita Acara |
| **Draf Negosiasi Kultural** | Bingung merangkai kalimat sopan ke pemilik yang lebih tua | Sering kaku atau terlalu konfrontatif (*legalistic*) | Templat kalimat sopan (*tepa slira*) untuk negosiasi sebelum tanda tangan |
| **Kelebihan Alternatif vs SewaTilik** | Gratis sepenuhnya | Lebih fleksibel untuk tanya jawab umum | SewaTilik AI memberi struktur arsip bukti dan pagar hukum lokal yang konsisten |

---

## 4) Konsep Solusi & Prinsip HCAI
- **Alur Interaksi Utama:**
  1. **Pindai Draf Kontrak / Chat Aturan Sewa:** Pengguna mengunggah foto/PDF perjanjian sewa (atau teks *copy-paste*).
  2. **Peta Klausul "Lampu Lalu Lintas" (Merah / Kuning / Hijau):** Sistem merangkum dalam bahasa Indonesia lugas: (a) hak & kewajiban inti (nilai sewa, jatuh tempo, batas pengembalian deposit), (b) klausul berpotensi merugikan (*red flags*, misal "kerusakan atap/pipa menjadi tanggung jawab penuh penyewa" yang bertentangan dengan kelaziman tanggung jawab pemeliharaan besar pemilik pada Pasal 1550–1552 KUHPerdata `[TERVERIFIKASI: kerangka umum KUHPerdata Buku III Bab VII tentang Sewa Menyewa]`), dan (c) hal penting yang *tidak tertulis* (ketidakjelasan syarat pengembalian deposit).
  3. **Generator Klarifikasi Sopan:** Memberikan 3 butir pertanyaan sopan yang bisa langsung disalin pengguna ke WhatsApp pemilik kos untuk diklarifikasi secara tertulis sebelum transfer uang muka.
  4. **Check-in Condition Vault (Berita Acara Masuk):** Saat hari pertama masuk, pengguna dipandu memfoto 6 titik rawan sengketa (kunci/pintu, keran air, plafon/rembesan, dinding, kasur/lemari, meteran listrik/air). Sistem mencatat deskripsi kerusakan awal + tanda waktu dan menghasilkan **PDF Ringkasan Kondisi Awal** untuk dikirim ke pemilik kos sebagai bukti bersama.
- **Prinsip HCAI:**
  - *Bukan Pengganti Advokat & Reject-by-Default:* Sistem mencantumkan penafian jelas bahwa analisis bersifat **edukatif-informatif, bukan nasihat hukum resmi**. Jika kontrak mengandung klausul kompleks (nilai kontrak besar, sengketa pengadilan, atau klausul arbitrase/gadai), sistem menolak memberi rekomendasi final dan menyarankan konsultasi ke Lembaga Bantuan Hukum (LBH) / notaris / advokat.
  - *Kendali Penuh Pengguna:* Keputusan menandatangani, menawar, atau membatalkan sewa tetap sepenuhnya di tangan pengguna.

---

## 5) Arsitektur AI & Aliran Data Ringkas
- **Komponen Probabilistik vs Deterministik:**
  - **Probabilistik (Document & Vision Reasoning):** `Google Gemini 2.5 Flash` memproses foto/PDF kontrak (hingga ~10 halaman) menjadi JSON **Pydantic v2** berisi daftar klausul terklasifikasi (`deposit_terms`, `repair_liability`, `termination_notice`, `hidden_fees`, `penalty_rate`) beserta kutipan kata persis dari dokumen (*exact verbatim quote* untuk mencegah halusinasi). Sedangkan `Gemini 2.5 Flash-Lite` memberi label deskriptif awal pada foto kondisi kamar saat *check-in* (misal mendeteksi noda air atau cat terkelupas yang kemudian wajib dikonfirmasi penyewa).
  - **Deterministik:** Mesin aturan berbasis Python memeriksa keberadaan 12 klausul perlindungan minimum penyewa dan membandingkan nilai denda/masa pemberitahuan dengan *rule-table* referensi KUHPerdata Buku III serta menghasilkan SHA-256 hash pada PDF Berita Acara Kondisi Awal untuk keutuhan arsip.
- **Data Flow Trace (UU PDP No. 27/2022):**
  1. **Di Perangkat Pengguna (Klien):** Sebelum dokumen diunggah, PWA menyediakan layar *Pre-Upload Privacy Brush* bagi pengguna untuk menutup/memblokir nomor KTP (NIK), nomor rekening bank, dan tanda tangan pemilik/penyewa langsung pada kanvas gambar/PDF di browser *(karena redaksi berbasis regex tidak dapat menyaring piksel teks pada foto/scan mentah)*.
  2. **Transmisi ke Server & AI Cloud:** Gambar/PDF yang telah disamarkan dikirim via HTTPS ke backend FastAPI, lalu ke API Google Gemini (transfer lintas batas ke infrastruktur Google di luar Indonesia — memerlukan persetujuan eksplisit penyewa, dan pengguna diinstruksikan tidak mengunggah KTP pemilik kos tanpa izin karena pemilik kos adalah subjek data lain menurut UU PDP No. 27/2022).
  3. **Retensi:** Teks kontrak mentah dihapus segera setelah ringkasan JSON terbentuk, sedangkan foto *Check-in Condition Log* dan PDF Berita Acara disimpan terenkripsi selama masa sewa aktif (misal 12 bulan) atau dapat dihapus seketika oleh pengguna.
- **Profil Latensi Jalur Kritis `[TARGET]`:** Unggah kontrak 4 halaman terkompresi di jaringan seluler (800–1.500 ms) + Inferensi Gemini 2.5 Flash ekstraksi terstruktur (3.000–5.500 ms) + Validasi aturan deterministik & render kartu klausul UI (150–250 ms; tanpa tahap STT/TTS) = **~3.950 – 7.250 ms (p50 ~5.200 ms; p95 ~7.100 ms)** untuk analisis kontrak lengkap `[TARGET, BELUM DIUJI]`.
- **Batas Teknis & Mode Kegagalan:**
  - *Foto kontrak buram/tulisan tangan tidak terbaca:* Sistem menolak memberi penilaian aman dan menandai "Bagian tidak terbaca — unggah ulang foto lebih terang" (*Reject-by-Default*).
  - *Kesepakatan lisan tanpa dokumen:* Tidak dapat diaudit secara otomatis; sistem beralih ke mode "Templat Catatan Konfirmasi WhatsApp" agar penyewa bisa meminta konfirmasi tertulis dari pemilik.
  - *Risiko salah kutip atau salah tafsir hukum:* Dimoderasi dengan mewajibkan LLM menyertakan kutipan teks asli per klausul sehingga pengguna bisa memverifikasi langsung sumber kalimatnya.

---

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen Demo | Status Implementasi 24 Jam | Keterangan Jujur untuk Juri |
|---|---|---|
| **PWA Upload Kontrak + Privacy Brush Klien** | **Live** | Kanvas HTML5 untuk coret/tutup NIK & no. rekening sebelum upload berjalan penuh di browser. |
| **Bedah Kontrak & Deteksi Red Flag + Draft Negosiasi** | **Live** | Memanggil `Gemini 2.5 Flash` + *deterministic rule-checker* pada 2–3 contoh kontrak kos/kontrakan nyata (yang dianonimkan). |
| **Check-in Condition Log & Ekspor PDF Berita Acara** | **Live** | Pengambilan foto kondisi kamar + penamaan label + pembuatan PDF dengan timestamp & hash lokal. |
| **Integrasi Tanda Tangan Elektronik Tersertifikasi (PSrE)** | **Di luar cakupan (Roadmap)** | Tidak mengklaim tanda tangan elektronik tersertifikasi; hanya menghasilkan PDF berita acara bukti dokumentasi bersama. |
| **Strategi Offline / Kongesti Aula ITB** | **Cache / Offline Fallback** | *Check-in checklist* & ekspor PDF Berita Acara tetap berjalan sepenuhnya lokal di browser; analisis kontrak cadangan menggunakan 2 contoh kontrak yang di-*cache* jika API gagal. |

- **Daya Pikat Demo Panggung:** Juri melihat bagaimana kontrak sewa kos 3 halaman penuh jebakan ("deposit hangus jika pindah sebelum 1 tahun walau atap bocor", "denda keterlambatan Rp 100.000/hari") dibongkar dalam hitungan detik menjadi kartu warna-warni beserta pesan WhatsApp sopan untuk menawar ke ibu kos, dilanjutkan pembuatan PDF bukti kondisi kamar masuk.

---

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Model Monetisasi:**
  - *Freemium:* 1 kali pemindaian ringkas kontrak gratis.
  - *Pay-per-Lease (`Rp 19.000 / kontrak`):* Paket lengkap bedah kontrak multi-halaman, generator negosiasi, dan penyimpanan brankas foto kondisi masuk selama 12 bulan (cocok dengan siklus tahunan pindah kos/kontrakan).
  - *B2B Ekosistem Kampus / HR Perusahaan:* Lisensi massal bagi kantor kemahasiswaan (*student housing*) atau program *onboarding* karyawan perantau.
- **Unit Economics Jujur (Per Transaksi Paket Rp 19.000, kurs Rp 18.400/USD):**
  - *Biaya Inferensi AI:*
    - Bedah kontrak (`Gemini 2.5 Flash`, ~12.000 token input gambar/teks + 2.000 token output): `(0,012 × $0,30 + 0,002 × $2,50) × Rp 18.400` = `$0,0086 × 18.400` = **Rp 158,24**.
    - Analisis 12 foto *check-in* (`Gemini 2.5 Flash-Lite`, ~15.000 token input + 1.500 token output): `(0,015 × $0,10 + 0,0015 × $0,40) × Rp 18.400` = `$0,0021 × 18.400` = **Rp 38,64**.
    - Total biaya AI per transaksi = **Rp 196,88** `[ASUMSI: tarif API per 2026-12-01]`.
  - *Margin Biaya AI Saja:* `(19.000 - 196,88) / 19.000` = **99,0%**.
  - *Biaya Non-AI (Storage 12 bulan, Hosting, Payment, Ops/Review Templat & Kepatuhan):* Biaya penyimpanan foto 12 bulan + DB/server **Rp 3.500** + *fee payment gateway* (~2,1%) **Rp 400** + cadangan kurasi/pembaruan aturan hukum, kepatuhan UU PDP No. 27/2022 & dukungan pelanggan **Rp 2.000** = **Rp 5.900/transaksi** `[ASUMSI]`. (Biaya kanal WA = Rp 0 karena berbasis web/PWA).
  - *Total COGS Sebelum CAC:* `Rp 196,88 + Rp 5.900` = **Rp 6.096,88/transaksi**.
  - *Margin Kotor Riil Sebelum CAC:* `(19.000 - 6.096,88) / 19.000` = **67,9%** `[ASUMSI]`. *(Catatan jujur: produk transaksional tahunan memiliki tantangan frekuensi beli rendah sehingga CAC per pelanggan harus ditekan lewat kemitraan komunitas mahasiswa/perantau atau media organik).*
- **Potensi Dampak Sosial (SDG):** Mendukung **SDG 11 (Kota dan Permukiman yang Berkelanjutan)** melalui perlindungan hak penghuni hunian sewa yang adil dan **SDG 16 (Akses Keadilan dan Kelembagaan Tangguh)** dalam penyediaan literasi kontrak yang terjangkau.

---

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menyasar masalah klasik jutaan perantau dan mahasiswa (termasuk peserta dan juri di ITB sendiri pernah mengalaminya) dengan pendekatan pencegahan sebelum tanda tangan dan bukti kondisi fisik. *Yang harus dibuktikan ke juri:* Bukti pola klausul bermasalah dari sampel kontrak kos/kontrakan nyata di kota seperti Bandung/Jakarta.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan bedah kontrak + *Check-in Condition Vault* + draf negosiasi kultural, bukan sekadar *PDF summarizer*. *Yang harus dibuktikan:* Mengapa penggabungan berita acara foto awal jauh lebih melindungi penyewa daripada sekadar ringkasan pasal.
- **Rancangan Implementasi AI (20%):** Pemisahan ekstraksi kutipan verbatim (probabilistik) dari mesin pemeriksa aturan KUHPerdata (deterministik) + kanvas redaksi NIK klien. *Yang harus dibuktikan:* Konsistensi model mengutip teks klausul secara akurat tanpa mengarang pasal yang tidak ada di dokumen.
- **Kelayakan Bisnis (15%):** Penetapan harga sekali bayar per masa sewa (Rp 19.000) yang sesuai psikologi pengeluaran pindah kos dibanding langganan bulanan yang memicu churn. *Yang harus dibuktikan:* Strategi distribusi organik berbiaya rendah (CAC) di sekitar kampus/kawasan industri.
- **Potensi Dampak (15%):** Melindungi simpanan deposit pekerja muda/mahasiswa dari pemotongan sepihak dan mendorong standar transparansi pasar sewa informal. *Yang harus dibuktikan:* Rencana validasi bersama komunitas mahasiswa atau serikat penyewa/LBH lokal.
- **Penyampaian & UX (10%):** Tampilan lampu lalu lintas yang langsung dimengerti dalam 10 detik dan fitur salin pesan negosiasi. *Yang harus dibuktikan:* Alur *onboarding* dan pengisian foto *check-in* yang tidak memakan waktu lebih dari 3 menit.
