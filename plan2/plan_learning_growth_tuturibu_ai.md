# LG-02 — TuturIbu AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Learning & Growth

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Learning & Growth  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Learning & Growth](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**TuturIbu AI** — *Jembatan Literasi Fungsional Dwibahasa (Bahasa Daerah ke Bahasa Indonesia) Berbasis Kamus Tervalidasi Penutur Asli untuk Anak PAUD dan SD Awal.*  
TuturIbu AI membantu guru PAUD/SD kelas 1–3 dan orang tua di daerah menjembatani kosakata bahasa ibu daerah anak ke Bahasa Indonesia baku melalui kartu cerita bergambar interaktif, pengucapan audio dua bahasa, dan permainan pencocokan konteks sehari-hari. Untuk mencegah halusinasi AI pada bahasa daerah yang miskin data latih (*low-resource languages*), sistem mengunci seluruh kosakata inti pada glosarium terkurasi oleh penutur asli/guru lokal (*grounded slot-filling*) serta menyediakan fitur bagi keluarga dan sesepuh komunitas untuk mengoreksi dan merekam pelafalan daerah yang autentik.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Indonesia memiliki kekayaan **718 bahasa daerah** (tidak termasuk dialek dan subdialek) yang telah dipetakan Badan Bahasa Kemendikbudristek, dengan sejumlah bahasa menghadapi penurunan vitalitas hingga berstatus terancam punah, kritis, dan belasan bahasa daerah dinyatakan telah punah `[TERVERIFIKASI: Badan Bahasa Kemendikbudristek, Pemetaan 2019 & Pemutakhiran 2024]`. Di banyak daerah non-metropolitan, anak usia 4–8 tahun berkomunikasi di rumah dengan bahasa ibu daerah (seperti Sunda, Jawa, Minang, Bugis, Sasak, atau bahasa lokal Indonesia Timur), tetapi begitu masuk PAUD/SD kelas 1 langsung dihadapkan pada buku teks dan instruksi kelas berbahasa Indonesia penuh `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa banyak anak SD kelas awal di daerah terkesan lambat memahami instruksi bacaan dan soal cerita sederhana?* Karena mereka harus menerjemahkan dua kali di kepala—dari konsep bahasa ibu di rumah ke kosakata Bahasa Indonesia baku di buku—sementara materi ajar tidak memfasilitasi jembatan makna tersebut `[HIPOTESIS]`.
2. *Mengapa guru PAUD/SD awal kesulitan membuat media ajar dwibahasa daerah–Indonesia yang menarik?* Karena buku cerita bergambar dwibahasa cetak tersedia dalam jumlah sangat terbatas, hanya mencakup beberapa bahasa besar, dan guru tidak punya waktu menggambar atau merekam materi audio per tema `[HIPOTESIS]`.
3. *Mengapa orang tua dan generasi muda jarang memakai LLM umum (ChatGPT/Gemini) untuk belajar bahasa daerah?* Karena model bahasa besar sering mengarang kata atau mencampur dialek pada bahasa daerah berdaya rendah (*low-resource language hallucination*), serta memisahkan pelestarian bahasa daerah dari pengajaran literasi anak di sekolah `[HIPOTESIS]`.
4. *Mengapa aplikasi belajar bahasa komersial (seperti Duolingo) tidak menyelesaikan celah ini?* Karena aplikasi komersial berfokus pada bahasa asing global untuk orang dewasa, bukan jembatan transisi membaca bagi anak usia PAUD/SD awal Indonesia `[ASUMSI: profil produk aplikasi bahasa populer]`.
5. **Akar Masalah Utama:** Ketiadaan platform media literasi awal dwibahasa yang menggabungkan *scaffolding* cerita bergambar Bahasa Indonesia sederhana dengan padanan kata bahasa ibu daerah yang **terjaga keasliannya oleh validasi penutur lokal**.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Ibu Sari Hartini, S.Pd.AUD (29 tahun), Guru TK/PAUD di Kabupaten Lombok Tengah / Wilayah Berbahasa Daerah Aktif.** Mengajar 22 anak usia 5–6 tahun yang sehari-hari berbicara bahasa daerah dengan nenek/orang tua, sehingga sering bingung memahami kata benda/kerja baku di buku bacaan Kemendikbud `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Bapak Yudi (36 tahun) & Nenek Aminah (62 tahun), Orang Tua/Keluarga Anak Kelas 1 SD di Pedesaan Jawa Barat.** Ingin anak lancar membaca Bahasa Indonesia untuk sekolah, namun khawatir cucu/anak kehilangan kemampuan bertutur halus dalam bahasa ibu daerah `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah TuturIbu AI |
|---|---|---|---|
| **Kamus Cetak Bahasa Daerah & Buku Cerita Bergambar Cetak** | Akurat secara linguistik jika disusun balai bahasa; tahan lama tanpa listrik. | Statis, tidak interaktif bagi anak usia 5–7 tahun, tidak ada suara pelafalan dialek kampung, dan sulit diperbarui guru untuk tema kelas mingguan. | Mengubah kosakata kamus terverifikasi menjadi cerita visual kontekstual dengan rekaman suara asli guru/keluarga. |
| **Chatbot LLM Umum (Terjemahan Bebas AI)** | Cepat menghasilkan cerita pendek dan terjemahan instan. | **Rentan mengarang kosakata/tata bahasa daerah** dan tidak memahami perbedaan ragam bahasa halus/kasar (*undak-usuk* / dialek lokal). | **Menolak terjemahan bebas LLM** untuk bahasa daerah; hanya menyusun cerita dari bank kata terverifikasi dan membuka pintu rekaman koreksi manusia. |
| **TuliSapa AI / SuaraWarga AI *(eksisting di plans/)*** | Menjembatani komunikasi Tuli di loket publik atau warga dewasa mengurus formulir birokrasi. | Tidak ditujukan untuk pedagogi literasi awal anak PAUD/SD maupun pelestarian leksikon bahasa ibu daerah. | Fokus khusus pada **pedagogi literasi awal anak usia 5–8 tahun** dan pengarsipan suara penutur asli komunitas. |

## 4) Konsep Solusi & Prinsip HCAI
- **Anti-Hallucination Grounded Slot-Filling:** LLM **dilarang menerjemahkan secara bebas ke bahasa daerah**. Sebaliknya, sistem memakai kamus terkurasi lokal (*SQLite + FTS5*) yang telah divalidasi oleh guru bahasa daerah atau sesepuh komunitas. LLM hanya bertugas merangkai kalimat cerita Bahasa Indonesia sederhana (level PAUD/SD kelas 1) yang menyisipkan slot kosakata tervalidasi tersebut.
- **Reject-by-Default pada Kosakata Belum Terverifikasi:** Apabila guru mengetik kata atau memilih bahasa daerah yang belum terdapat pada glosarium terverifikasi, sistem **menolak menebak terjemahannya** dan menampilkan mode **"Rekam Suara Penutur Asli"** agar orang tua/guru/tetua desa dapat menyumbangkan padanan kata beserta audio pelafalan aslinya ke bank bahasa sekolah.
- **High Human Control (Community-Owned Lexicon):** Guru dan orang tua dapat menyunting, menandai varian dialek dusun/kabupaten, dan memutar suara rekaman keluarga sendiri sebagai suara pendamping cerita anak (membangun kedekatan emosional belajar di rumah).

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. Guru/orang tua memilih tema cerita (misal "Pergi ke Pasar" atau "Merawat Tanaman") dan bahasa daerah target pada antarmuka PWA.
  2. Backend mengambil pasangan kata yang **sudah berstatus `VERIFIED`** dari basis data glosarium lokal (SQLite/PostgreSQL).
  3. Hanya daftar kata terkurasi + struktur tema yang dikirim melalui TLS ke `gpt-4o-mini` untuk menyusun naskah cerita pendek 5 kartu dalam Bahasa Indonesia ramah anak, sambil menyematkan tag kosakata daerah dari glosarium (tanpa meminta model menerjemahkan sendiri).
  4. Apabila kontributor lokal mengunggah rekaman suara pelafalan kata baru, audio dikirim ke server dan opsional melalui `gpt-transcribe` hanya untuk pengecekan kejernihan/pemotongan hening sebelum disimpan sebagai arsip audio lokal; **validasi kebenaran arti dan lafal tetap dilakukan oleh kurator guru/komunitas**, bukan oleh STT. **Pengakuan jujur:** Teks tema dan audio cek kejernihan dikirim ke penyedia API cloud luar negeri sebelum hasil diterima kembali oleh pengguna.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Pencarian kamus glosarium berstatus terverifikasi, penyisipan tag pasangan kata baku–daerah (*slot replacement*), validasi panjang kalimat maksimal untuk anak (maks 8 kata per kartu), dan pemblokiran kata belum terverifikasi (*Reject-by-Default*).
  - *Probabilistik:* `gpt-4o-mini` menyusun alur cerita naratif Bahasa Indonesia sederhana yang koheren dari daftar kata terkurasi; pembuatan ilustrasi kartu di produksi dapat memakai aset ilustrasi berlisensi/SVG terkurasi (pada hackathon memakai set SVG lokal agar cepat, aman anak, dan konsisten).
- **Kepatuhan UU PDP No. 27/2022:** Anak hanya berinteraksi sebagai pembaca/pendengar kartu cerita tanpa akun pribadi beridentitas lengkap (**Pasal 25 UU PDP**); rekaman suara kontributor dewasa (guru/orang tua) disertai persetujuan lisensi kontribusi budaya (*consent* eksplisit). Pengiriman payload teks tema/audio ke OpenAI API tunduk pada ketentuan transfer data pribadi lintas negara (**Pasal 56 UU PDP**) dengan informasi persetujuan pada kontributor sebelum unggah suara.
- **Profil Latensi Jalur Kritis & Batas Teknis (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi pembuatan 1 modul cerita baru:* kueri kamus SQLite lokal <0,05 dtk + generasi cerita `gpt-4o-mini` 1,0–2,0 dtk + validator deterministik pasca-LLM <0,05 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~2,0 dtk, p95 ~3,5 dtk** (pemutaran kartu cerita selanjutnya berjalan lokal/offline).
  - *Keterbatasan Cakupan 718 Bahasa:* Kemampuan model AI komersial umum pada ratusan dialek daerah Indonesia belum teruji dan diasumsikan lemah pada bahasa berdaya rendah `[BELUM DIUJI]`. Keterbatasan sistem adalah ketergantungannya pada kontribusi awal glosarium per daerah; tanpa kurator awal, sistem akan sering memicu mode *Reject-by-Default*.
  - *Keamanan Konten Anak:* Penapis kata terlarang deterministik dan batasan panjang kalimat diterapkan setelah keluaran LLM sebelum kartu tampil ke layar anak.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-4o-mini` ($0,15/1M input, $0,60/1M output), `gpt-transcribe` ($0,0045/menit; menggantikan `whisper-1` $0,006/menit yang *deprecated* per 26 Agt 2026 dan *sunset* 26 Feb 2027). TTS Bahasa Indonesia untuk demo memakai *Web Speech API* / `edge-tts` (khusus prototipe non-komersial; produksi wajib bermigrasi ke TTS berlisensi resmi), sedangkan audio bahasa daerah wajib memakai rekaman penutur manusia (bukan TTS sintetis standar agar pelafalan autentik).

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Bank Kosakata Terkurasi (Sunda & Jawa Dasar ~120 entri tervalidasi tim)** | **Live** | SQLite lokal berisi pasangan kata Bahasa Indonesia–Sunda–Jawa (ragam ramah anak) beserta status verifikasi dan tag dialek. |
| **Generator Kartu Cerita Dwibahasa Berpagar Kamus (*Slot-Filling*)** | **Live** | Input tema kelas + pilihan bahasa -> `gpt-4o-mini` merangkai 5 kartu cerita -> validator Python memastikan kata daerah hanya berasal dari kamus terverifikasi. |
| **Alur *Reject-by-Default* + Rekam Suara Penutur Asli di Layar** | **Live** | Saat kata belum ada di kamus, sistem menolak menebak dan langsung membuka perekam audio browser untuk menyimpan rekaman suara manusia ke koleksi kelas. |
| **Ilustrasi Dinamis Generatif & Kurasi Balai Bahasa Multi-Kabupaten** | **Simulasi / Aset Lokal** | Menggunakan paket ikon/ilustrasi SVG lokal ramah anak (tanpa panggilan generator gambar mahal berlatensi tinggi). |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | 4 modul cerita lengkap beserta rekaman suara tersimpan di cache lokal PWA untuk pemutaran lancar meski Wi-Fi aula padat. |

**Daya Pikat Demo Panggung:** Juri menyaksikan kontras tajam secara langsung: saat diminta kata yang belum ada di kamus terverifikasi, sistem **tidak berhalusinasi**, melainkan mengajak penutur di panggung merekam suaranya dalam 3 detik untuk langsung melahirkan kartu cerita dwibahasa yang ramah anak.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Skema **B2B/B2G & CSR Budaya**—langganan tahunan/bulanan per kelas PAUD/SD (**Paket Kelas/Sekolah Rp 100.000/bulan** untuk pembuatan modul kelas dan bank suara komunitas) serta kemitraan program CSR perusahaan atau Dinas Pendidikan/Balai Bahasa daerah untuk paket pelestarian bahasa lokal `[HIPOTESIS]`. Aplikasi akses baca anak di rumah tetap gratis (*free-to-read*).
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`):**
  - *Biaya AI per 1 modul cerita baru + 1 cek audio kontributor (0,5 menit):*
    - Generasi cerita (`gpt-4o-mini`, 1.200 input @ `$0,15/1M` + 600 output @ `$0,60/1M`): `$0,000180 + $0,000360 = $0,000540` = **Rp 9,93**
    - Cek kejernihan audio kontributor 0,5 menit (`gpt-transcribe` @ `$0,0045/mnt`): `$0,002250` = **Rp 41,38**
    - **Total per 1 modul + cek audio:** `$0,002790` = **Rp 51,31**
  - *Biaya AI per bulan untuk 1 kelas PAUD (`[ASUMSI]` 15 modul cerita baru + 50 rekaman kontributor @ 0,5 mnt):*
    - `(15 × $0,000540) + (50 × $0,002250) = $0,008100 + $0,112500 = $0,120600` × `Rp 18.392` = **Rp 2.218,08/bulan**
  - *Biaya Non-AI per kelas per bulan `[ASUMSI]`:* Hosting, penyimpanan objek audio komunitas, dan dukungan operasional prorata **Rp 35.000/bulan** + *payment gateway* **Rp 3.500/bulan** = **Rp 38.500/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 100.000 - Rp 2.218,08) / Rp 100.000` = **97,78%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 100.000 - Rp 2.218,08 - Rp 38.500) / Rp 100.000` = **59,28%** *(belum mencakup insentif kurator bahasa lokal di wilayah sasaran, biaya akuisisi sekolah/CAC, risiko churn tahunan, dan audit kepatuhan UU PDP).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 4 (Pendidikan Berkualitas, Target 4.1 & 4.5)** dalam menjembatani kesenjangan literasi awal anak berbasis bahasa ibu serta **SDG 10 (Mengurangi Ketimpangan)** bagi daerah non-metropolitan sekaligus pelestarian warisan bahasa daerah `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Menjawab akar masalah *cognitive gap* antara bahasa rumah dan bahasa sekolah anak PAUD/SD daerah sekaligus ancaman kepunahan bahasa daerah. *Yang harus dibuktikan:* Konsultasi langsung dengan guru PAUD dan pegiat bahasa daerah terkait format kartu paling efektif.
- **Inovasi & Kualitas Solusi (20%):** Desain *anti-hallucination slot-filling* yang secara eksplisit menghargai otoritas penutur asli di atas tebakan model AI. *Yang harus dibuktikan:* Alur kontribusi audio warga cukup mudah dipakai guru dan orang tua di daerah.
- **Rancangan Implementasi AI (20%):** Menggabungkan kendali leksikon deterministik SQLite dengan LLM naratif berpagar ketat. *Yang harus dibuktikan:* Validator pasca-LLM konsisten menolak kata di luar kamus terkurasi.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Akses gratis bagi keluarga dan monetisasi melalui lembaga/CSR pendidikan dengan struktur biaya penyimpanan audio yang dihitung jujur. *Yang harus dibuktikan:* Kesediaan Dinas Pendidikan daerah atau mitra CSR membiayai paket kurasi lokal.
- **Potensi Dampak Transformasional (15%):** Menghubungkan literasi anak dengan pelestarian bahasa ibu lintas generasi (cucu–orang tua–kakek/nenek). *Yang harus dibuktikan:* Keterlibatan aktif komunitas dalam mengisi kamus lokal.
- **Kualitas Penyampaian & UX (10%):** Antarmuka visual berhuruf besar ramah pembaca pemula, tombol suara jelas, serta cadangan demo offline yang mulus.
