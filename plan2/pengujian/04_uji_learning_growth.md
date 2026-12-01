# Laporan Pengujian Adversarial Subtema *Learning & Growth* (LG-01 s.d. LG-05)
## Panel Penguji Independen Hackvidia 11.0 (Arkavidia ITB)

**Dokumen Sumber yang Diuji:**
- Kerangka Induk: [`05_ide_learning_growth.md`](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md)
- **LG-01 (AsesmenKilat AI):** [`plan_learning_growth_asesmenkilat_ai.md`](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_asesmenkilat_ai.md)
- **LG-02 (TuturIbu AI):** [`plan_learning_growth_tuturibu_ai.md`](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_tuturibu_ai.md)
- **LG-03 (BekalKerja AI):** [`plan_learning_growth_bekalkerja_ai.md`](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_bekalkerja_ai.md)
- **LG-04 (NalarRiset AI):** [`plan_learning_growth_nalarriset_ai.md`](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_nalarriset_ai.md)
- **LG-05 (BimbingRumah AI):** [`plan_learning_growth_bimbingrumah_ai.md`](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_bimbingrumah_ai.md)

**Standar Pengujian:** [`AGENT.md`](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (khususnya Seksi 3, 4, 5, 6, 7, 8, 11, dan 12). Laporan ini **tidak menggunakan skor numerik maupun peringkat buatan**, dan memisahkan secara eksplisit antara **`[PASTI SALAH / INKONSISTEN DI DOKUMEN]`** dan **`[PERLU DICEK / HIPOTESIS RAPUH]`**.

---

## Ringkasan Eksekutif & Tabel Perbandingan Putusan 5 Solusi *Learning & Growth* (LG-01..LG-05)

Secara umum, kelima dokumen solusi *Learning & Growth* telah memisahkan diri dengan baik dari portofolio eksisting (*Naluri AI* dan *TerampilVokasi AI*), jujur menyematkan label epistemik (`[TERVERIFIKASI]`, `[ASUMSI]`, `[HIPOTESIS]`, `[BELUM DIUJI]`), serta mengadopsi harga API terbaru per `2026-12-01` (`gpt-transcribe` $0,0045/mnt, `gpt-4o-mini` $0,15/$0,60 per 1M token, `gemini-2.5-flash` $0,30/$2,50 per 1M token, kurs BI Rp 18.392/USD). Secara aritmatika murni di atas kertas, seluruh angka perkalian COGS dan persentase margin di Bagian 7 kelima dokumen **sudah dihitung dengan benar**.

Namun, ketika diuji secara adversarial terhadap realitas rekayasa AI, hukum **UU PDP No. 27/2022 (khususnya Pasal 25 data anak dan Pasal 56 transfer lintas negara)**, keselamatan domain berisiko, kelayakan adopsi pengguna, dan ketahanan demo 24 jam, ditemukan **perbedaan kesiapan yang tajam**:
- **LG-04 (NalarRiset AI)** paling siap dibawa ke Proposal Preliminary dengan revisi ringan karena menyasar mahasiswa dewasa (bebas risiko UU PDP Pasal 25 dan risiko fisik/klinis) serta berinti *pipeline* PDF deterministik, meski tetap memiliki inkonsistensi model *embedding* yang hilang dari anggaran latensi/biaya, kerapuhan *exact substring match* pada PDF 2 kolom, dan celah *bypass anti-ghostwriting*.
- **LG-01 (AsesmenKilat AI)** memiliki nilai guna tinggi bagi guru kelas padat, tetapi membutuhkan penguatan kritis pada anggaran latensi yang menghilangkan tahap `gpt-4o-mini`, anggaran *thinking tokens* `gemini-2.5-flash`, mekanisme *opt-in* per orang tua, dan pembuktian empiris terhadap kebisingan kelas 35 murid serta bias auto-koreksi STT.
- **LG-02 (TuturIbu AI)**, **LG-03 (BekalKerja AI)**, dan **LG-05 (BimbingRumah AI)** berada pada kategori **Berisiko Tinggi**: LG-02 terhambat *bottleneck* kurasi penutur asli dan cacat tata bahasa *slot-filling* serta pemborosan panggilan STT cloud untuk deteksi keheningan; LG-03 berisiko memberi saran K3 fisik berbahaya tanpa validator ahli/evaluasi keamanan serta bertumpu pada kemauan bayar B2B mitra bahan bangunan yang lemah; sedangkan LG-05 mengalami kontradiksi struktural antara fitur unggulan analisis suara anak berbasis `gpt-transcribe` yang justru kalah oleh *auto-correction bias* STT, risiko stigma/diagnosis terselubung disleksia, dan rapuhnya proposisi nilai paket berbayar Rp 39.000/bulan.

### Tabel Perbandingan Putusan & Verifikasi Hitungan Lintas 5 Solusi

| Kode & Solusi | Putusan Kualitatif Penguji | Hasil Audit Hitungan COGS, Margin & Latensi Dokumen | Risiko Paling Fatal (Showstopper Utama) |
|---|---|---|---|
| **LG-01**<br>AsesmenKilat AI | **Layak Bersyarat (Perlu Penguatan Kritis)** | Aritmatika COGS (`Rp 120,74/murid`, `Rp 4.024,78/bln`) & margin (`97,32%` AI / `63,98%` riil) **tepat**. **Cacat:** Latensi menghilangkan `gpt-4o-mini`, mencampur operator `/`, & batas atas `6,1 dtk` > klaim `p95 ~6,0 dtk`; *thinking tokens* Gemini tak dianggarkan. | Kebisingan kelas 35 murid + auto-koreksi STT pada suara anak `[BELUM DIUJI]`; beban review 35 murid bisa melebihi kertas; celah persetujuan Pasal 25 UU PDP per anak & keamanan `IndexedDB` di HP pribadi guru. |
| **LG-02**<br>TuturIbu AI | **Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)** | Aritmatika COGS (`Rp 51,31/paket`, `Rp 2.218,08/bln`) & margin (`97,78%` AI / `59,28%` riil) **tepat**. **Cacat:** Honor kurator lokal & bandwidth keluarga *free-to-read* nol; latensi mengabaikan TTS & unggah audio kontributor. | *Cold-start* kurasi (~120 entri Sunda/Jawa) memicu *Reject-by-Default* konstan di luar 2 bahasa tsb; cacat tata bahasa (*undak-usuk*) pada *slot-filling*; mengirim audio ke `gpt-transcribe` hanya untuk potong hening + tanpa *age-gate*. |
| **LG-03**<br>BekalKerja AI | **Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)** | Aritmatika 1 paket (`Rp 135,18/sesi`, `Rp 1.622,17/bln`) & margin B2B (`93,51%` AI / `63,51%` riil) **tepat**. **Cacat:** Token 3-giliran RAG (1 panggilan LLM vs 3 panggilan) under-estimated; batas atas latensi per giliran `5,9 dtk` > `5,8 dtk`; skenario B2C Rp 15 rb/iklan tak dihitung. | Saran K3 kelistrikan/ketinggian/kimia tanpa validator ahli K3/BLK & tanpa uji keamanan kuantitatif; *free-form* `gpt-4o-mini` tetap berisiko *omission error*; kemauan bayar B2B mitra bahan bangunan Rp 25 rb/pekerja/bln lemah. |
| **LG-04**<br>NalarRiset AI | **Layak Prioritas (Revisi Ringan)** | Aritmatika COGS (`Rp 54,62/sesi`, `Rp 1.365,61/bln`) & margin (`96,10%` AI / `67,53%` riil) & latensi maks (`7,4 dtk`) **tepat**. **Cacat:** Komponen `embedding` di alur data hilang dari anggaran latensi & biaya server Rp 8 rb; subsidi pengguna gratis tak dihitung. | *Exact substring match* mudah gagal pada PDF 2 kolom/pemenggalan kata (`PyMuPDF`) namun tetap meloloskan distorsi logika parafrase (*automation bias*); celah *jailbreak* penulisan draf *anti-ghostwriting*; *churn* musiman pasca-sidang. |
| **LG-05**<br>BimbingRumah AI | **Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)** | Aritmatika COGS (`Rp 92,42/sesi`, `Rp 1.478,72/bln`), margin (`96,21%` AI / `73,13%` riil), & latensi maks (`6,0 dtk`) **tepat**. **Cacat:** Jika mode audio ditinggal demi manual, biaya AI riil tinggal Rp 154,49/bln & alasan bayar Rp 39 rb/bln runtuh; subsidi *free tier* & biaya validator psikolog nol. | Kontradiksi inti: `gpt-transcribe` mengoreksi otomatis salah ucap fonetik anak (`"dola"`->`"bola"`), sehingga analisis suara tak andal & orang tua tetap mengetuk manual; risiko stigma/diagnosis terselubung disleksia tanpa psikolog validator; paparan UU PDP Pasal 25 & 56. |

---

## LG-01 — AsesmenKilat AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Layak Bersyarat (Perlu Penguatan Kritis)`**

AsesmenKilat AI menyasar friksi administratif nyata guru SD/SMP negeri (pemetaan TaRL pada kelas 30–36 siswa) dengan arsitektur deterministik yang jelas untuk evaluasi WER dan aritmatika. Namun, solusi ini belum siap dipromosikan sebagai prioritas tanpa menutup lubang anggaran latensi dan *thinking tokens*, pembuktian daya tahan STT pada suara anak di kelas bising, mekanisme *consent* orang tua per siswa (UU PDP Pasal 25), serta pengamanan data anak di penyimpanan lokal perangkat pribadi guru.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Anggaran Latensi Menghilangkan Tahap `gpt-4o-mini` & Kontradiksi Jalur `/` vs `+` (Bagian 5 baris 48 & 52 vs Bagian 7 baris 71–75):**
   - Bagian 5 baris 48 menetapkan `gpt-transcribe`, `gemini-2.5-flash`, dan `gpt-4o-mini` sebagai komponen probabilistik. Bagian 7 baris 71–75 menjumlahkan biaya ketiga model tersebut sekaligus dalam *"Biaya AI per 1 asesmen murid"* (`Rp 82,76 + Rp 29,43 + Rp 8,55 = Rp 120,74`).
   - Sebaliknya, Bagian 5 baris 52 (`Anggaran Latensi 1 asesmen suara/foto`) menulis `STT (gpt-transcribe) / VLM (gemini-2.5-flash) 1,5–3,5 dtk` dan **menghilangkan latensi `gpt-4o-mini` sepenuhnya**. Sesuai `AGENT.md` Seksi 5 #5, anggaran latensi yang menghilangkan satu tahap adalah salah. Selain itu, penjumlahan batas atas di baris 52 (`1,5 + 3,5 + 0,1 + 1,0 = 6,1 detik`) sedikit melampaui klaim `p95 ~6,0 dtk` di baris yang sama.
2. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Anggaran Token `gemini-2.5-flash` Mengabaikan *Thinking Tokens* (Bagian 7 baris 73 vs `05_ide_learning_growth.md` baris 53):**
   - Dokumen acuan `05_ide_learning_growth.md` baris 53 menegaskan bahwa tarif output `gemini-2.5-flash` (`$2,50 / 1 juta token`) **termasuk `thinking tokens`**. LG-01 Bagian 7 baris 73 menganggarkan **400 output token** (`$0,001000`) untuk OCR lembar hitung + *JSON schema* tanpa menyatakan pembatasan `thinking_budget = 0`. Jika *thinking* aktif secara baku untuk penalaran tulisan tangan, pemakaian output token dapat membengkak 3–5 kali lipat.
3. **[PERLU DICEK / HIPOTESIS RAPUH] Kebisingan Kelas 35 Murid & Bias Auto-Koreksi STT pada Bacaan Anak (Bagian 4 baris 39, Bagian 5 baris 49 & 53):**
   - Dokumen mengakui `gpt-transcribe` `[BELUM DIUJI]` pada suara anak usia 6–9 tahun berlogat daerah dengan latar kelas bising (Bagian 5 baris 53). Dalam kondisi nyata 30–36 murid (Bagian 2 baris 15), jika guru merekam di kelas tanpa ruang kedap suara, ada dua kegagalan serentak: (a) model STT modern cenderung menebak/mengoreksi kata yang terbata-bata ke kata baku bahasa Indonesia sehingga algoritma `Levenshtein/SequenceMatcher` (baris 49) justru memberi nilai **false positive "lancar"**; (b) mekanisme *Reject-by-Default* berbasis SNR (Bagian 4 baris 39) tidak mendefinisikan ambang dB maupun pembeda antara derau kelas dan jeda hening anak saat mengeja.
4. **[PERLU DICEK / HIPOTESIS RAPUH] Celah Operasional UU PDP Pasal 25 & Keamanan Data Anak di `IndexedDB` Ponsel Pribadi Guru (Bagian 3 baris 25, Bagian 5 baris 44 & 50):**
   - Mengandalkan persetujuan (*consent*) kolektif melalui sekolah untuk **Pasal 25 UU PDP** (data anak) dan **Pasal 56** (transfer suara anak ke API AS) rawan menjadi persetujuan formalitas sepihak oleh guru tanpa *opt-in* terverifikasi per orang tua. Jika 8 dari 35 orang tua menolak, alur campuran cloud dan mode manual di satu sesi kelas belum dirinci.
   - Menyimpan pemetaan `MURID-04 -> Nama Lengkap Siswa` beserta riwayat diagnostik di `IndexedDB` browser ponsel Android pribadi guru (Bagian 3 baris 25, Bagian 5 baris 44) tanpa enkripsi kunci PIN dan cadangan terenkripsi berisiko menimbulkan dua masalah: **kehilangan seluruh data kelas** saat *cache* browser dibersihkan, dan **kebocoran profil kemampuan anak** jika ponsel guru dipinjam atau hilang.
5. **[PERLU DICEK / HIPOTESIS RAPUH] Risiko Beban Waktu Nyata Guru & Asumsi Pengadaan BOS Kinerja (Bagian 1 baris 12, Bagian 3 baris 32, Bagian 7 baris 69 & 79):**
   - Klaim *"dalam hitungan menit"* (baris 12) tidak realistis untuk 35 murid berturut-turut di satu HP: 60 dtk rekam + ~5 dtk unggah/proses + 15–30 dtk putar ulang klip 5 detik (baris 37) + konfirmasi manual OCR 5 soal hitung (baris 54) + rekam ulang saat SNR ditolak mudah memakan 2,5–3 menit/siswa (~90–105 menit per kelas).
   - Paket Rp 150.000/bulan menyasar dana **BOS Kinerja** (baris 69), padahal tidak semua sekolah daerah tertinggal memperoleh BOS Kinerja (yang berbasis capaian Rapor Pendidikan/prestasi tertentu), dan belanja perangkat lunak sekolah negeri terikat siklus RKAS tahunan serta regulasi pengadaan resmi (mis. SIPLah).

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa AI & Rekayasa Sistem STEI ITB:**
  - *Kekuatan:* Pemisahan evaluasi aritmatika dengan evaluator ekspresi Python eksak (bukan oleh LLM) dan pencocokan teks deterministik sudah tepat secara arsitektur.
  - *Titik Patah:* Penggunaan `gpt-transcribe` tanpa akses *phoneme-level alignment* atau parameter penonaktifan *language-model rescoring* membuat sistem rentan terhadap bias auto-koreksi bacaan anak. Penulisan ulang tabel latensi wajib memisahkan jalur suara, jalur foto, dan jalur rekomendasi `gpt-4o-mini` secara eksplisit serta mengunci `thinking_budget = 0` pada `gemini-2.5-flash`.
- **Lensa HCI, Etika, Privasi UU PDP & Keselamatan:**
  - *Risiko:* Penandaan warna merah/kuning dan pengelompokan TaRL di ponsel guru rentan dilihat murid lain saat antre di meja guru jika antarmuka tidak memiliki mode layar anak terpisah. Selain itu, status *consent* UU PDP Pasal 25 dan Pasal 56 harus tercatat per-anak (bukan satu centang kelas).
- **Lensa Bisnis, Adopsi Lapangan & Unit Economics:**
  - *Realitas:* Biaya inferensi Rp 120,74/murid sangat ringan, tetapi asumsi 1 siklus per kuartal (4× setahun) dengan harga Rp 150.000/bulan (Rp 1.800.000/tahun per sekolah) sulit disetujui kepala sekolah negeri jika nilai tambahnya hanya dipakai 4 minggu dalam setahun (awal kuartal) dan menganggur 8 bulan sisanya. Model tagihan per-siklus/tahunan jauh lebih selaras dengan RKAS BOS dibanding langganan bulanan.
- **Lensa Ketahanan Demo Live 24 Jam ITB:**
  - *Ketahanan:* Aula kompetisi ITB cenderung bising, yang justru akan memicu fitur *Reject-by-Default* SNR secara terus-menerus bila ambang SNR tidak dikalibrasi atau tidak ada tombol demonstrasi terkendali (*cached* 3 paket sampel di Bagian 6 baris 64). Pastikan pemisahan label **Live** vs **Cache** di layar demo terlihat jelas oleh juri.

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A) & Strategi Jawaban Jujur

1. **Pertanyaan 1 (Lensa AI STEI):** *"Jika di kelas 35 anak suasana ramai dan murid membaca terbata-bata 'b-u-k-u' lalu `gpt-transcribe` otomatis mengoreksinya menjadi 'buku', bukankah skrip Levenshtein Anda akan meloloskannya sebagai 'lancar'? Apa bukti Anda itu tidak terjadi?"*
   - **Strategi Jawaban Jujur:** Akui secara terbuka bahwa fenomena *auto-correction bias* STT pada pelafalan terbata anak masih berstatus `[BELUM DIUJI secara kuantitatif]` dan merupakan batasan teknis utama saat ini. Jelaskan bahwa di prototipe, tombol putar ulang klip audio 5 detik dan tombol koreksi cepat guru menjadi pengaman manusia, dan untuk tahap pasca-hackathon tim akan mengevaluasi tingkat *false positive* ini terhadap minimal 50–100 rekaman bacaan anak SD nyata sebelum dipakai di kelas.
2. **Pertanyaan 2 (Lensa UU PDP & Keamanan):** *"Suara anak kelas 1 SD adalah data biometrik/anak di bawah umur (Pasal 25 UU PDP) yang Anda kirim ke OpenAI di luar negeri (Pasal 56), sementara pemetaan nama aslinya Anda simpan di `IndexedDB` HP pribadi guru. Bagaimana jika wali murid menolak atau HP guru berpindah tangan?"*
   - **Strategi Jawaban Jujur:** Jelaskan bahwa saat ini mekanisme persetujuan sekolah masih berupa desain alur konsep yang mewajibkan daftar status *opt-in* per siswa, bukan centang kolektif satu kelas; anak yang orang tuanya menolak otomatis masuk jalur **Offline Manual Scoring** (audio tidak keluar perangkat). Akui bahwa pengamanan `IndexedDB` di perangkat guru belum memakai enkripsi PIN/sesi dan wajib ditambahkan sebelum uji lapangan.
3. **Pertanyaan 3 (Lensa Bisnis & Adopsi):** *"Sekolah hanya butuh diagnostik awal 1 kali per kuartal, tetapi Anda menagih Rp 150.000 setiap bulan—ditambah guru tetap harus mengonfirmasi OCR dan menyimak klip audio 35 murid. Mengapa kepala sekolah mau mengalokasikan dana BOS untuk langganan bulanan ini?"*
   - **Strategi Jawaban Jujur:** Akui bahwa skema berlangganan bulanan kurang selaras dengan frekuensi penggunaan kuartalan dan siklus anggaran RKAS/BOS sekolah negeri (termasuk fakta bahwa tidak semua sekolah menerima BOS Kinerja). Tawarkan revisi paket ke **lisensi per-semester / per-siklus sekolah** serta uji waktu nyata (*time-motion study*) bersama guru untuk membuktikan apakah rekap papan TaRL otomatis tetap lebih hemat waktu dibanding kertas manual.

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)

1. **Perbaiki Anggaran Latensi & Token `gemini-2.5-flash`:** Pisahkan latensi alur *Voice Assessment* (tanpa VLM), *Photo OCR Assessment* (tanpa STT), dan *Rekomendasi Kelompok `gpt-4o-mini`*, pastikan jumlah batas atas konsisten dengan `p95`, serta nyatakan eksplisit `thinking_budget = 0` untuk ekstraksi JSON OCR.
2. **Tambahkan Enkripsi PIN Lokal & Status *Consent* Per-Murid:** Ubah penyimpanan `IndexedDB` agar terenkripsi dengan PIN sesi guru/ekspor cadangan terenkripsi, dan tambahkan flag `parent_consent_cloud: true/false` per ID siswa di papan kelas.
3. **Kalibrasi SNR + Protokol Uji Audio Kelas Nyata:** Tetapkan metrik ambang SNR yang dapat diatur di UI dan susun rencana evaluasi kuantitatif pada rekaman anak kelas 1–3 SD (mengukur *false-negative* deteksi kata meleset akibat auto-koreksi STT).
4. **Revisi Skema Monetisasi ke Paket Semester/KKG:** Ubah penagihan dari bulanan (Rp 150.000/bln) menjadi paket semesteran/tahunan gugus KKG yang kompatibel dengan siklus RKAS/BOS Reguler, dan nyatakan secara terbuka dalam proposal.

---

## LG-02 — TuturIbu AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`**

TuturIbu AI mengangkat isu penting pelestarian 718 bahasa daerah, tetapi arsitektur intinya mengalami kelumpuhan *cold-start* akibat ketergantungan pada glosarium manual penutur asli (baru ~120 kata Sunda & Jawa), sementara metode *slot-filling* kata daerah ke dalam sintaksis Bahasa Indonesia cacat secara linguistik (*undak-usuk* dan tata bahasa). Ditambah lagi, pengiriman audio kontributor ke `gpt-transcribe` hanya untuk memotong keheningan merupakan pemborosan arsitektural yang memperbesar paparan UU PDP Pasal 56 tanpa perlindungan *age-gate*, dan model unit economics-nya mengabaikan biaya kurator bahasa serta beban akses keluarga gratis.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **[PERLU DICEK / HIPOTESIS RAPUH] Kelumpuhan *Cold-Start*, Bottleneck Kurator Asli, dan Cakupan Domain Sempit (Bagian 2 baris 15, Bagian 4 baris 37–38, Bagian 5 baris 53, Bagian 6 baris 60):**
   - Dokumen membuka masalah dengan **718 bahasa daerah** (Bagian 2 baris 15), namun arsitektur di Bagian 4 baris 37–38 memblokir seluruh terjemahan AI dan hanya membolehkan kata berstatus `VERIFIED` di SQLite. Untuk hackathon, basis data baru berisi **~120 entri Sunda dan Jawa Dasar** (Bagian 6 baris 60)—dua bahasa besar yang relatif kaya sumber daya.
   - Akibatnya, untuk bahasa daerah berdaya rendah (Sasak, Bugis, Papua, Maluku, dll.), **hampir setiap permintaan guru akan memicu *Reject-by-Default*** (diakui di Bagian 5 baris 53). Alih-alih menghemat waktu guru PAUD yang sibuk, aplikasi memaksa guru atau sesepuh desa bekerja membangun kamus dari nol terlebih dahulu. Dengan glosarium awal sekecil ~60–120 kata per bahasa, cerita yang dirangkai `gpt-4o-mini` (maks 8 kata/kartu, Bagian 5 baris 48) hanya berputar di kosakata benda tunggal yang sangat sempit dan cepat membosankan anak.
2. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Cacat Linguistik & Kontradiksi *Undak-Usuk* pada Desain *Slot-Filling* (Bagian 3 baris 33 vs Bagian 4 baris 37 & Bagian 5 baris 45, 48):**
   - Bagian 3 baris 33 mengkritik LLM umum karena *"tidak memahami perbedaan ragam bahasa halus/kasar (undak-usuk / dialek lokal)"*.
   - Namun mekanisme di Bagian 4 baris 37 dan Bagian 5 baris 45, 48 menyuruh `gpt-4o-mini` menulis kalimat dalam **Bahasa Indonesia** lalu melakukan *slot replacement* deterministik menyisipkan kosakata daerah dari SQLite. Menyisipkan satu kata benda/kerja Sunda atau Jawa di dalam kerangka sintaksis Bahasa Indonesia **tidak menyelesaikan *undak-usuk*, struktur morfosintaksis, ataupun partikel sapaan lokal**, melainkan menghasilkan kalimat gado-gado (*code-mixing* buatan) yang tidak lazim dipakai penutur asli maupun buku ajar Bahasa Indonesia baku.
3. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Pemborosan Arsitektur Kirim Audio ke `gpt-transcribe` untuk Cek Hening & Ketiadaan *Age-Gate* UU PDP Pasal 25 (Bagian 4 baris 39, Bagian 5 baris 46 & 50, Bagian 7 baris 72–76):**
   - Bagian 5 baris 46 mengirim rekaman audio penutur asli ke **OpenAI `gpt-transcribe`** (lintas negara, `$0,0045/menit`, menyumbang **80,6% dari total biaya AI** di Bagian 7 baris 73: `Rp 41,38` dari `Rp 51,31`) *"hanya untuk pengecekan kejernihan/pemotongan hening"*. Pengecekan keheningan (*Voice Activity Detection* / VAD) dan *SNR check* dapat dijalankan 100% lokal di browser/server Python tanpa biaya API dan tanpa mengirim data suara ke luar negeri!
   - Bagian 5 baris 50 mengklaim anak hanya berinteraksi sebagai pendengar tanpa akun pribadi (Pasal 25 UU PDP). Namun antarmuka yang dipakai bersama keluarga di rumah (Bagian 4 baris 39) menyediakan tombol terbuka *"Rekam Suara Penutur Asli"* **tanpa mekanisme verifikasi usia (*age-gate* orang tua)**—sehingga anak PAUD/SD dapat menekan rekam dan suaranya terunggah ke API luar negeri tanpa persetujuan Pasal 25 & Pasal 56 UU PDP.
   - Selain itu, *Anggaran Latensi* (Bagian 5 baris 52) menghitung pembuatan 1 modul cerita (`1,5–3,1 dtk`, target `p50 ~2,0 dtk, p95 ~3,5 dtk`) namun **menghilangkan latensi TTS (`Web Speech API` / `edge-tts`) serta jalur perekaman/cek audio kontributor**.
4. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Lubang Hitung Biaya Kurator & Beban Bandwidth *Free-to-Read* pada Unit Economics (Bagian 7 baris 69 & 77–79):**
   - Bagian 7 baris 69 menggratiskan aplikasi baca untuk seluruh keluarga di rumah (*free-to-read*), tetapi biaya Non-AI di baris 77 (`Rp 38.500/bulan`) hanya dihitung per **1 kelas berbayar** (Rp 100.000/bulan), tanpa menghitung rasio *bandwidth/object storage* dari puluhan atau ratusan keluarga *free-to-read* yang memutar berkas audio.
   - Baris 79 mengakui margin kotor `59,28%` **tidak memasukkan insentif kurator bahasa lokal**. Padahal tanpa kurator berbayar/terkontrak (minimal di fase awal per wilayah bahasa), sistem tidak memiliki konten untuk dijual ke sekolah PAUD.
5. **[PERLU DICEK / HIPOTESIS RAPUH] Dasar Pedagogis *Code-Mixing* vs MTB-MLE & Daya Bayar PAUD Daerah (Bagian 2 baris 18, Bagian 7 baris 69):**
   - Klaim bahwa menyisipkan kata daerah ke dalam kalimat Bahasa Indonesia membantu anak memahami bacaan sekolah belum merujuk bukti empiris; pendekatan pendidikan dwibahasa berbasis bahasa ibu (*MTB-MLE*) umumnya menggunakan kalimat utuh bahasa ibu terlebih dahulu sebelum transisi bertahap ke bahasa nasional.
   - Kemampuan lembaga PAUD/TK di pedesaan membayar **Rp 100.000/bulan** secara rutin sangat diragukan mengingat keterbatasan dana BOP PAUD non-kota besar.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa AI & Rekayasa Sistem STEI ITB:**
  - *Kritik:* Peran AI generatif (`gpt-4o-mini`) di sini terlalu dangkal: hanya merangkai kalimat Bahasa Indonesia maks 8 kata di sekitar 1–2 slot kata kamus. Juri STEI ITB berpotensi mempertanyakan: *"Mengapa perlu LLM hanya untuk mengisi template kalimat 8 kata jika daftar katanya sudah statis?"* Di sisi lain, memanggil `gpt-transcribe` untuk memotong hening audio adalah kesalahan desain pemrosesan sinyal.
- **Lensa HCI, Etika, Privasi UU PDP & Keselamatan:**
  - *Risiko:* Ketiadaan *age-gate* di layar anak dapat memicu perekaman suara anak tanpa izin (Pasal 25 UU PDP), dan perebutan otoritas varian dialek antar-kampung (siapa yang berhak mengesahkan status `VERIFIED` jika dua sesepuh berbeda ejaan/lafal?) belum memiliki tata kelola moderasi.
- **Lensa Bisnis, Adopsi Lapangan & Unit Economics:**
  - *Kelemahan:* Ketergantungan ganda pada hibah CSR/Dinas Pendidikan/Balai Bahasa dan anggaran PAUD kecil membuat aliran kas tidak stabil. Tanpa anggaran honorarium kurator/ahli bahasa daerah di COGS, mesin konten tidak akan pernah terisi lintas 718 bahasa.
- **Lensa Ketahanan Demo Live 24 Jam ITB:**
  - *Risiko Panggung:* Demo bergantung pada penutur bahasa daerah yang hadir di panggung untuk merekam suara dalam 3 detik (Bagian 6 baris 66), sementara tanpa kurasi luas, hampir semua kata uji coba dari juri luar Sunda/Jawa akan memicu layar penolakan.

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A) & Strategi Jawaban Jujur

1. **Pertanyaan 1 (Lensa AI & Linguistik):** *"Untuk mengecek hening/kejernihan audio saja Anda membuang Rp 41 per klip ke `gpt-transcribe` di luar negeri, sementara untuk kalimat cerita Anda hanya menempel kata daerah ke struktur kalimat Bahasa Indonesia—bukankah itu merusak *undak-usuk* dan struktur bahasa daerah sendiri?"*
   - **Strategi Jawaban Jujur:** Akui secara jujur bahwa pemakaian `gpt-transcribe` untuk VAD/pemotongan hening tidak efisien dan akan diganti dengan VAD/SNR lokal di perangkat (`Web Audio API` / `webrtcvad`), sehingga biaya audio menjadi `$0` dan tidak mengirim audio ke luar negeri. Akui pula bahwa *slot-filling* kata tunggal di dalam kalimat Indonesia hanya cocok sebagai *pengenalan kosakata awal*, bukan pengajaran tata bahasa/undak-usuk penuh, sehingga kalimat utuh bahasa daerah harus berbentuk **pasangan kartu dwibahasa utuh** yang ditulis/direkam guru lokal (bukan disambung secara mekanis).
2. **Pertanyaan 2 (Lensa Adopsi & Skala):** *"Indonesia punya 718 bahasa daerah, tetapi kamus Anda baru 120 kata Sunda dan Jawa. Jika guru PAUD di NTB atau Papua membuka aplikasi ini hari ini, ia hanya bertemu layar 'Reject-by-Default'. Mengapa ia tidak kembali ke buku bergambar atau rekaman WhatsApp biasa?"*
   - **Strategi Jawaban Jujur:** Akui adanya *cold-start problem* pada strategi *Reject-by-Default*. Jangan mengklaim cakupan 718 bahasa sejak hari pertama; persempit cakupan awal secara jujur menjadi **pilot 1–2 bahasa dengan kemitraan 1 Balai Bahasa / komunitas guru KKG tertentu** sambil menyediakan paket starter terkurasi (misal 300 kata tematik PAUD dari kamus resmi Balai Bahasa yang berlisensi terbuka) sebelum masuk ke fase ekspansi bahasa lain.
3. **Pertanyaan 3 (Lensa Bisnis & UU PDP):** *"Anak usia 5 tahun memakai aplikasi ini di rumah dan ada tombol rekam audio. Bagaimana Anda mencegah anak merekam suaranya sendiri ke cloud, dan siapa yang membayar honorarium kurator penutur asli?"*
   - **Strategi Jawaban Jujur:** Hilangkan pengiriman audio kontributor ke cloud (simpan rekaman suara terkurasi murni di server domestik/lokal setelah diproses VAD di sisi klien) dan pisahkan **Mode Anak (hanya putar, terkunci PIN)** dari **Mode Kurator/Orang Tua** untuk mematuhi Pasal 25 UU PDP. Untuk bisnis, ubah fokus dari SaaS PAUD per kelas menjadi **kontrak proyek pelestarian & bahan ajar digital B2G/CSR per kabupaten** yang secara eksplisit memasukkan pos upah kurator bahasa daerah ke dalam harga kontrak.

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)

1. **Hapus `gpt-transcribe` dari Jalur Cek Hening:** Ganti dengan VAD dan deteksi kliping/SNR lokal di peramban/server (`$0`, tanpa transfer lintas negara Pasal 56 UU PDP).
2. **Ubah Arsitektur *Slot-Filling* menjadi Pasangan Kalimat Utuh Tervalidasi + Starter Leksikon Resmi:** Ganti penyisipan kata daerah ke kalimat Indonesia dengan **kartu kalimat dwibahasa paralel** (1 kalimat penuh bahasa daerah tervalidasi + 1 kalimat padanan Bahasa Indonesia) dan gunakan dataset awal dari kamus resmi berlisensi terbuka (mis. publikasi Balai Bahasa) untuk mengatasi *cold-start* 120 kata.
3. **Pisahkan Mode Anak (*Read-Only*) vs Mode Kontributor (*PIN-Gated*):** Pastikan anak tidak bisa mengakses tombol rekam/unggah suara untuk mematuhi Pasal 25 UU PDP.
4. **Rombak Unit Economics:** Masukkan pos biaya honorarium validator/kurator bahasa daerah serta biaya *hosting* akses keluarga gratis, dan persempit target peluncuran awal ke 1–2 bahasa spesifik (bukan klaim 718 bahasa).

---

## LG-03 — BekalKerja AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`**

Meskipun BekalKerja AI memilih segmen bermakna besar (57,95% pekerja sektor informal), solusi ini memasuki **domain keselamatan kerja fisik (kelistrikan, ketinggian, bahan kimia)** tanpa adanya validator ahli K3/BLK dan tanpa rencana evaluasi keamanan kuantitatif, sementara `gpt-4o-mini` tetap merangkai umpan balik dialog bebas yang rawan salah arah ketika `gpt-transcribe` salah mendengar istilah tukang di lokasi bising. Di sisi bisnis, ketergantungan pada kemauan bayar B2B perusahaan/toko bahan bangunan (Rp 25.000/pekerja/bulan secara berulang) tanpa sertifikat resmi lemah secara insentif, dan anggaran token serta latensi 3-giliran *voice roleplay* RAG belum dihitung secara konsisten.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **[PERLU DICEK / HIPOTESIS RAPUH] Risiko Saran Teknis/K3 Berbahaya Tanpa Validator Ahli & Tanpa Evaluasi Keselamatan (`AGENT.md` Seksi 8) (Bagian 4 baris 38–39, Bagian 5 baris 45, 54–55):**
   - Bagian 5 baris 45 menyerahkan respons umpan balik 3 kalimat kepada **`gpt-4o-mini`** dengan masukan transkrip + potongan RAG K3 Kemenaker/PUIL. Ada dua bahaya langsung:
     1. *Kesalahan STT pada Istilah & Angka Teknik di Proyek Bising (`[BELUM DIUJI]`):* Jika pekerja menyebut `"kabel 1,5 mili"`, `"MCB 10 ampere"`, atau istilah lokal (`sekoneng`, `plamir`, `sikring`, baris 54) dan `gpt-transcribe` salah menangkap angka/istilah tersebut, `gpt-4o-mini` dapat memvalidasi langkah yang keliru atau memberi nasihat tidak aman untuk kondisi lapangan aktual.
     2. *Omission Error & Free-Form Generation oleh Model Mini:* Meskipun dokumen sumber RAG dikunci pada modul PUIL/Kemenaker, membebaskan `gpt-4o-mini` menyusun kalimat evaluasi dialog dapat menghilangkan pengecualian keselamatan penting (misalnya kondisi instalasi rumah tua tanpa *grounding* atau permukaan lembap).
   - Bagian 5 baris 55 mengakui *"validasi ahli K3 masih menjadi rencana pengembangan pasca-hackathon"*. Berbeda dengan LG-05 yang mencantumkan uji 50 *prompt* jebakan dan *confusion matrix*, LG-03 **tidak menyertakan rencana evaluasi kuantitatif keselamatan sama sekali**—melanggar `AGENT.md` Seksi 8 #4 dan #6.
2. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Ketidakkonsistenan Anggaran Token 3-Giliran RAG, Latensi per Giliran, & Opsi B2C yang Tak Dihitung (Bagian 5 baris 43, 53, 56 vs Bagian 7 baris 70–80):**
   - Bagian 5 baris 43 menyebut 1 sesi terdiri dari **3 giliran singkat (*3-turn roleplay*)**, dan baris 53 menghitung latensi **per giliran roleplay** (`0,4–1,0 + 1,0–2,0 + <0,1 + 0,8–1,5 + <0,3 + 0,5–1,0 = 2,7–5,9 dtk`, diklaim `p50 ~3,2 dtk, p95 ~5,8 dtk`—batas atas `5,9 dtk` melampaui `5,8 dtk`). Itu berarti dalam 1 sesi 3 giliran, total jeda tunggu mencapai ~9–18 detik! Selain itu, bila prototipe memakai `edge-tts` di server (baris 56), waktu jaringan + sintesisnya tidak tercakup dalam asumsi `<0,3 dtk TTS browser/klien`.
   - Bagian 7 baris 74 menganggarkan biaya `gpt-4o-mini` untuk 1 sesi (3 giliran + ringkasan) hanya **1 panggilan `2.000 input + 500 output`** (`Rp 11,04`), padahal 3 giliran percakapan RAG + 1 ringkasan Kartu Saku akan mengulang *system prompt*, *chunk* K3, dan histori di setiap giliran (sekitar 4.000–6.000 input token).
   - Bagian 7 baris 70 menawarkan **paket B2C Rp 15.000/bulan** dan **B2C gratis bersponsor iklan bahan aman**, tetapi perhitungan di baris 71–80 **hanya menghitung skenario B2B Rp 25.000/bulan**. Pada harga B2C Rp 15.000/bulan dengan biaya AI `Rp 1.622,17` + Non-AI `Rp 7.500` = `Rp 9.122,17`, margin kotor menyusut ke **39,19%** sebelum CAC B2C, sementara pendapatan sponsor iklan tidak punya hitungan sama sekali.
3. **[PERLU DICEK / HIPOTESIS RAPUH] Rapuhnya Kemauan Bayar B2B Mitra Bahan Bangunan & Koperasi Buruh (Bagian 4 baris 39, Bagian 7 baris 70 & 80):**
   - Perusahaan bahan bangunan, toko material, atau koperasi buruh diasumsikan bersedia membayar **Rp 25.000/pekerja aktif/bulan** (`Rp 300.000/pekerja/tahun`) untuk pelatihan mikro pekerja informal yang secara eksplisit **tidak menerbitkan sertifikat kompetensi BNSP/K3 resmi** (Bagian 4 baris 39).
   - Secara komersial, toko/produsen bahan bangunan membiayai program loyalitas mandor/tukang (poin belanja, kaus, pelatihan aplikasi produk satu kali) untuk mendorong *sell-through* produk, bukan membayar langganan EdTech SaaS bulanan per tukang lepas yang tidak terikat hubungan kerja dengan mereka. Koperasi buruh informal pun umumnya tidak memiliki anggaran iuran SaaS Rp 25.000/anggota/bulan.
4. **[PERLU DICEK / HIPOTESIS RAPUH] Friksi UX Lapangan & Dukungan Platform Android RAM 3 GB (Bagian 3 baris 26, Bagian 5 baris 56):**
   - Mengharapkan buruh harian yang kelelahan setelah kerja fisik melakukan *voice roleplay* berbicara ke HP saat istirahat di proyek yang bising (tanpa malu di depan rekan kerja) adalah asumsi perilaku yang rapuh.
   - `Web Speech API` TTS Bahasa Indonesia (baris 56) sering tidak konsisten atau tidak tersedia offline di berbagai peramban ponsel Android murah RAM 3 GB (baris 26).

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa AI & Rekayasa Sistem STEI ITB:**
  - *Kelemahan:* Memakai RAG + generasi bebas `gpt-4o-mini` untuk umpan balik K3 membuka ruang halusinasi/kelalaian syarat keselamatan. Untuk modul K3 deterministik, respons keselamatan lebih aman berupa **pohon keputusan / *checklist* tervalidasi kaku** di mana LLM hanya mengklasifikasikan niat jawaban pekerja (sudah paham / terlewat langkah X / topik terlarang) lalu menampilkan teks standar K3 yang 100% dikarang ahli manusia (bukan parafrase bebas LLM!).
- **Lensa HCI, Etika, Privasi UU PDP & Keselamatan:**
  - *Risiko Hukum & Keselamatan:* Siapa yang bertanggung jawab secara perdata/pidana bila seorang tukang mengikuti kartu/saran listrik BekalKerja AI lalu tersengat arus? Disclaimer *"bukan sertifikat BNSP"* tidak otomatis menghapus tanggung jawab moral dan risiko reputasi jika umpan balik dialog LLM meleset. Di sisi UU PDP, sanitasi nomor HP/NIK dengan regex **sesudah** `gpt-transcribe` (Bagian 5 baris 45) berarti audio berisi ucapan nomor HP/NIK sudah telanjur dikirim ke server OpenAI di luar negeri sebelum disaring (`AGENT.md` Seksi 7 #3).
- **Lensa Bisnis, Adopsi Lapangan & Unit Economics:**
  - *Realitas:* Tanpa sertifikasi resmi (atau integrasi ke penyalur kerja/aplikasi jasa tukang yang memberi nilai ekonomi langsung seperti *badge* prioritas proyek), insentif B2B mitra bahan bangunan untuk membayar iuran bulanan berulang sangat lemah.
- **Lensa Ketahanan Demo Live 24 Jam ITB:**
  - *Risiko:* Demo panggung *voice roleplay* 3 giliran berturut-turut di aula ITB berisiko tersendat oleh total latensi ~10–18 detik dan gangguan suara aula; selain itu, ketidaksesuaian antara `edge-tts` (non-komersial) dan `Web Speech API` harus dipastikan berfungsi mulus di perangkat demo.

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A) & Strategi Jawaban Jujur

1. **Pertanyaan 1 (Lensa Keselamatan `AGENT.md` Seksi 8):** *"Anda membuat simulasi suara K3 listrik rumah tangga bagi tukang tanpa ijazah SMK, tetapi ahli K3 belum memvalidasi modulnya dan `gpt-4o-mini` masih merangkai jawaban bebas. Bagaimana Anda menjamin AI Anda tidak membahayakan nyawa orang?"*
   - **Strategi Jawaban Jujur:** Akui secara jujur bahwa di versi purwarupa ini validasi ahli K3/BLK memang belum ada dan kalimat bebas LLM masih berisiko *omission error*. Solusi arsitektural yang wajib segera diubah: **cabut generasi teks bebas LLM pada seluruh respons K3**—gunakan LLM hanya sebagai pengklasifikasi status pemahaman ke dalam *JSON enum*, lalu tampilkan **teks prosedur keselamatan 100% statis yang wajib ditandatangani instruktur K3/BLK** sebelum modul apa pun diluncurkan ke pekerja nyata, disertai uji minimal 50 skenario jebakan berbahaya (*confusion matrix* penolakan).
2. **Pertanyaan 2 (Lensa Bisnis B2B):** *"Mengapa perusahaan semen atau toko bahan bangunan mau membayar Rp 25.000 per tukang per bulan secara terus-menerus jika tidak ada sertifikasi BNSP dan tukang itu juga membeli produk kompetitor?"*
   - **Strategi Jawaban Jujur:** Akui bahwa proposisi nilai B2B ke produsen/toko material memang lemah jika dikemas sebagai SaaS pelatihan murni. Arahkan ulang ke **model proyek *co-branded* bersubsidi atau platform *marketplace* jasa tukang/aplikator resmi** di mana materi pelatihan terikat langsung pada standar aplikasi produk mereka (misal sertifikasi aplikator cat/waterproofing merek tertentu) dan membayar per kampanye/modul terpakai (*cost-per-completion*), bukan iuran SaaS bulanan tanpa henti.
3. **Pertanyaan 3 (Lensa Teknis & Privasi):** *"Di Bagian 5 Anda menyaring NIK/nomor HP pakai regex setelah `gpt-transcribe`. Bukankah suara pekerja yang menyebut NIK itu sudah telanjur dikirim ke server OpenAI di Amerika? Dan mengapa biaya `gpt-4o-mini` hanya dihitung 1 panggilan padahal sesinya 3 giliran?"*
   - **Strategi Jawaban Jujur:** Akui kedua cacat dokumen tersebut secara terbuka: (a) regex pasca-STT tidak mencegah PII suara keluar ke API cloud (`AGENT.md` Seksi 7 #3), sehingga pengguna harus diberi instruksi UI eksplisit agar tidak menyebut data pribadi saat merekam dan audio tidak disimpan; (b) perhitungan token `gpt-4o-mini` harus dikalibrasi ulang untuk mencerminkan 3 panggilan berurutan + ringkasan (sekitar 4.500–6.000 input token, meski dampaknya terhadap biaya rupiah relatif kecil dibanding biaya STT).

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)

1. **Kunci Respons K3 ke Teks Statis Terkurasi (Hapus *Free-Form* LLM pada K3):** Ubah peran `gpt-4o-mini` di modul K3 menjadi *intent/understanding classifier* saja; seluruh teks instruksi keselamatan dan penolakan wajib berasal 100% dari *template* baku yang ditinjau instruktur K3/BLK sebelum rilis.
2. **Tambahkan Rencana Evaluasi Keamanan Kuantitatif (`AGENT.md` Seksi 8 #6):** Cantumkan uji minimal 50 skenario *adversarial* K3 (kelistrikan/ketinggian/bahan kimia) beserta target *false-negative rate* penolakan dan uji STT pada istilah tukang lokal di lingkungan bising.
3. **Perbaiki Hitungan Token, Latensi, & Privasi Aliran Data:** Revisi anggaran token `gpt-4o-mini` untuk 3 giliran RAG, catat total latensi sesi (bukan hanya per giliran), perbaiki klaim efektivitas regex pasca-STT, dan hitung ulang skenario B2C Rp 15.000/bulan secara jujur.
4. **Rombak Model Pendapatan B2B:** Ubah dari asumsi SaaS bulanan toko material menjadi paket lisensi kampanye aplikator/platform jasa tukang (*cost-per-completed-module*) atau kemitraan CSR BLK daerah.

---

## LG-04 — NalarRiset AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Layak Prioritas (Revisi Ringan)`**

NalarRiset AI memiliki kecocokan tertinggi dengan kesiapan hackathon 24 jam ITB dan profil risiko regulasi terendah di klaster *Learning & Growth* (pengguna mahasiswa dewasa, bebas isu suara anak UU PDP Pasal 25 dan bebas liabilitas keselamatan fisik/klinis), serta menawarkan proposisi nilai *Human-Centered AI* yang tajam (*anti-ghostwriting* + verifikasi kutipan PDF). Meskipun demikian, proposal wajib diperbaiki pada empat titik sebelum tahap Preliminary: konsistensi model *embedding* yang hilang dari anggaran latensi/biaya, kerapuhan *exact substring match* pada PDF 2-kolom dan bias kepercayaan pada parafrase logis, celah *bypass anti-ghostwriting*, serta pemodelan subsidi pengguna *freemium* dan *churn* musiman skripsi.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Komponen `embedding` Muncul di Alur Data tetapi Hilang dari Anggaran Latensi & Biaya (Bagian 5 baris 44 & 53 vs Bagian 7 baris 72–78):**
   - Bagian 5 baris 44 menyatakan potongan teks relevan dipilih menggunakan **`BM25 + embedding ringan`**.
   - Namun pada *Anggaran Latensi* di baris 53 hanya tercatat `ekstraksi PyMuPDF + indeks BM25 lokal 0,8–1,8 dtk`—**latensi komputasi *embedding* hilang**. Begitu pula di Bagian 7 baris 72–78, tidak ada biaya API *embedding*, sementara biaya server ekstraksi PDF + penyimpanan indeks vektor + dukungan dipatok hanya **Rp 8.000/bulan** untuk 25 sesi × hingga 5 PDF per pengguna (berat jika menjalankan model *neural embedding* lokal di CPU server secara konkuren).
   - Selain itu, opsi alternatif `gemini-2.5-flash` di Bagian 7 baris 75 (*"untuk PDF lebih panjang"*) masih memakai asumsi **15.000 input + 1.200 output token** (`Rp 137,94/sesi`) tanpa memperhitungkan bahwa PDF lebih panjang akan menaikkan input token di atas 15.000 dan `thinking tokens` (`05_ide_learning_growth.md` baris 53) dapat mendongkrak output token jauh di atas 1.200 jika tidak dinonaktifkan.
2. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Kekakuan *Exact-Substring-Match* pada PDF Jurnal 2-Kolom vs Risiko Salah Paham Parafrase Sah (Bagian 4 baris 38, Bagian 5 baris 46 & 55, Bagian 6 baris 67):**
   - Skrip Python hanya menormalisasi spasi lalu memeriksa apakah `exact_quote` merupakan *substring* eksak di halaman PDF (baris 46). Pada PDF jurnal akademik dunia nyata (tata letak 2 kolom, kata terpenggal garis hubung *hyphenation* seperti `"algo-\nrithm"`, *header/footer* menyisip di tengah kalimat, ligatur `fi`/`fl`, serta data di dalam tabel), ekstraksi `PyMuPDF` sering mematahkan urutan karakter—menyebabkan **kutipan yang 100% jujur dan akurat ditolak mentah-mentah oleh sistem**.
   - Sebaliknya, pada kasus **parafrase ilmiah yang sah** (mahasiswa menyintesis temuan dua tabel atau merangkum tren studi dengan kata-kata sendiri), `exact_quote` tidak menguji apakah penalaran `gpt-4o-mini` benar-benar memahami hubungan klaim-vs-bukti: LLM bisa mengambil kalimat eksak dari bagian *Literature Review* atau *Limitations* PDF dan melabelinya sebagai "Didukung", lalu stempel *"Terverifikasi Kode Python"* (Bagian 6 baris 67) menciptakan **rasa percaya palsu (*automation bias*)** bagi mahasiswa.
3. **[PERLU DICEK / HIPOTESIS RAPUH] Kerentanan *Anti-Ghostwriting* terhadap *Bypass / Jailbreak* Mahasiswa (Bagian 4 baris 37, Bagian 5 baris 49, Bagian 8 baris 85):**
   - Penapis *anti-ghostwriting* berbasis **"pola perintah + panjang draf minimal mahasiswa"** (Bagian 5 baris 49) sangat rapuh: mahasiswa dapat (a) menyalin abstrak PDF atau draf kasar buatan ChatGPT lain ke kotak draf mahasiswa, (b) menulis perintah terselubung (*"Evaluasi dan susunkan ulang paragraf awal saya menjadi tinjauan pustaka utuh"*), atau (c) menyalin langsung bagian `alasan_kontradiksi` dan `pertanyaan_uji` keluaran JSON sistem sebagai bahan tulisan.
   - Risiko produk (diakui di Bagian 8 baris 85): mahasiswa yang hanya mencari jalan cepat dapat meninggalkan aplikasi ke chatbot umum, sehingga kekuatan solusi ini justru terletak pada pengguna yang takut sanksi sitasi fiktif atau persiapan sempro/sidang—bukan seluruh mahasiswa secara massal.
4. **[PERLU DICEK / HIPOTESIS RAPUH] Subsidi *Freemium* & *Churn* Struktural Musim Skripsi (Bagian 7 baris 70 & 76–80):**
   - Margin kotor operasional **67,53%** (baris 80) hanya menghitung pengguna berbayar (`Rp 35.000/bulan`), padahal baris 70 menyediakan tingkat **gratis 3 sesi audit/bulan**. Jika rasio pengguna gratis terhadap berbayar 15:1 atau 20:1, biaya AI + server parsing PDF dari 15–20 pengguna gratis (`20 × 3 × Rp 54,62 = Rp 3.277` biaya AI saja, belum server CPU/RAM) akan menggerus profitabilitas paket Rp 35.000.
   - Mayoritas mahasiswa hanya menyusun skripsi/tugas akhir selama **2–5 bulan**, sehingga LTV pendek dan biaya akuisisi (CAC) B2C berisiko tinggi; sementara penjualan B2B ke perpustakaan/fakultas menghadapi birokrasi pengadaan lambat dan anggaran yang sudah terserap langganan Turnitin/Scopus.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa AI & Rekayasa Sistem STEI ITB:**
  - *Kekuatan:* Ekstraksi `PyMuPDF` lokal ($0 token) + verifikasi deterministik halaman/kutipan sangat bersih untuk diaudit.
  - *Perbaikan Arsitektur:* Untuk MVP 24 jam dan efisiensi biaya server Rp 8.000/bln, lebih jujur dan cepat memakai **BM25 + pencocokan frasa bernormalisasi (*whitespace + de-hyphenation + fuzzy span alignment* berambang ketat >=95%)** tanpa *neural embedding*, serta mewajibkan output `gpt-4o-mini` tetap menyertakan **kutipan eksak sumber + penjelasan hubungan logis (klaim vs konteks kalimat PDF: *Method / Result / Limitation*)**, bukan sekadar stempel "Didukung".
- **Lensa HCI, Etika, Privasi UU PDP & Keselamatan:**
  - *Kepatuhan:* Karena menyasar mahasiswa dewasa, tidak terkena Pasal 25 UU PDP. Risiko tersisa adalah jika mahasiswa mengunggah PDF berisi data pribadi responden penelitian mentah (wawancara/rekam medis) yang terkirim ke API AS (Pasal 56 UU PDP)—sebaiknya tambahkan pratinjau peringatan atau penapis PII sederhana di teks terekstrak sebelum dikirim ke LLM.
- **Lensa Bisnis, Adopsi Lapangan & Unit Economics:**
  - *Potensi:* Harga Rp 35.000/bulan realistis untuk mahasiswa selama musim skripsi/KTI/PKM jika dibingkai sebagai **"pelatih siap sidang & anti-revisi sitasi fiktif"** yang menghemat waktu bimbingan, namun rencana keuangan wajib memasukkan rasio konversi *freemium* dan memperhitungkan paket musiman (misal Paket Semester 4 Bulan Rp 99.000) agar selaras dengan siklus skripsi.
- **Lensa Ketahanan Demo Live 24 Jam ITB:**
  - *Ketahanan:* Sangat tangguh—tidak bergantung mikrofon aula bising, tidak butuh relawan anak, dan bisa didemokan langsung dengan 2 PDF jurnal akademik asli berbahasa Inggris/Indonesia + 1 draf klaim yang mengandung *overclaim* serta 1 upaya *jailbreak anti-ghostwriting*.

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A) & Strategi Jawaban Jujur

1. **Pertanyaan 1 (Lensa AI STEI):** *"Anda menyebut `BM25 + embedding ringan`, tapi `embedding` tidak ada di tabel latensi maupun biaya. Dan kalau PDF jurnal 2 kolom terpotong tanda hubung atau mahasiswa memparafrasekan temuan tabel, bukankah `exact substring match` Anda gagal total?"*
   - **Strategi Jawaban Jujur:** Akui secara terbuka bahwa di dokumen terdapat inkonsistensi pencantuman `embedding`—untuk menjaga latensi <7 detik dan biaya server tetap rendah di MVP, sistem cukup memakai **BM25 deterministik lokal** tanpa *neural embedding* (atau membudgetkan API *embedding* secara eksplisit). Untuk masalah PDF 2 kolom, terapkan *de-hyphenation* + normalisasi karakter unicode/ligatur sebelum pencocokan, serta jelaskan secara jujur bahwa *exact match* hanya memverifikasi **keberadaan teks sumber agar sitasi tidak fiktif**, sedangkan validasi kebenaran parafrase logis tetap menampilkan kutipan sumber berdampingan agar mahasiswa dan dosen mengecek konteksnya langsung.
2. **Pertanyaan 2 (Lensa HCI & Integritas Akademik):** *"Jika mahasiswa menempelkan draf yang sudah dibuat ChatGPT lalu menekan tombol audit, atau membungkus permintaan penulisan dengan kata 'perbaiki draf saya ini', bagaimana sistem Anda benar-benar mencegah *ghostwriting*?"*
   - **Strategi Jawaban Jujur:** Akui bahwa deteksi berbasis *keyword* mudah diakali secara *input*. Pertahanan terkuat ada di **desain skema output deterministik (output-side enforcement)**: backend hanya mengizinkan `gpt-4o-mini` mengisi kolom JSON pendek `[status_dukungan, exact_quote, celah_logika_maks_2_kalimat, pertanyaan_sidang]` dan **secara struktural tidak pernah menghasilkan paragraf prosa naratif** siap salin-tempel ke Bab II skripsi.
3. **Pertanyaan 3 (Lensa Bisnis):** *"Mahasiswa hanya mengerjakan skripsi 3–4 bulan lalu lulus. Dengan tingkat gratis 3 sesi/bulan dan tanpa biaya subsidi *free-tier* di hitungan Anda, bagaimana bisnis ini tidak rugi akibat CAC dan *churn*?"*
   - **Strategi Jawaban Jujur:** Akui bahwa hitungan margin `67,53%` belum memperhitungkan subsidi pengguna gratis maupun *churn* pasca-sidang. Strategi perbaikannya adalah membatasi kuota gratis berbasis *lifetime trial* (misal 3 sesi seumur akun, bukan 3 sesi per bulan selamanya), menawarkan paket berbayar berbasis kuota/semester (**Paket Tugas Akhir 1 Semester**), serta menargetkan pengguna berulang di kampus seperti asisten peneliti, mahasiswa S2, dan pengajuan PKM/lomba KTI melalui kerja sama himpunan/UKM riset.

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)

1. **Selaraskan Arsitektur Pencarian (Hapus `embedding` atau Anggarkan Resmi):** Gunakan murni `PyMuPDF` + `BM25` lokal pada tahap awal sehingga tabel latensi dan biaya server Rp 8.000/bulan konsisten, dan nyatakan `thinking_budget = 0` bila memakai opsi `gemini-2.5-flash`.
2. **Perkuat Normalisasi Ekstraksi PDF & Batasi Klaim Verifikasi:** Tambahkan *de-hyphenation* + pembersihan ligatur pada ekstraksi `PyMuPDF`, serta ubah pesan UI dari seolah-olah "klaim terverifikasi 100%" menjadi **"Kutipan Sumber Ditemukan di Halaman X — Harap Cek Konteks Parafrase"** untuk mencegah *automation bias*.
3. **Kunci *Anti-Ghostwriting* di Sisi Output JSON:** Pastikan skema respons API secara keras melarang keluaran prosa panjang dan hanya menampilkan poin audit + pertanyaan kritis, sehingga menempelkan hasil ChatGPT sekalipun tidak menghasilkan draf skripsi baru.
4. **Perbaiki Ekonomi *Freemium*:** Ubah tingkat gratis dari "3 sesi/bulan berulang" menjadi "3 sesi percobaan per akun" dan masukkan estimasi biaya *free-tier* ke perhitungan unit economics Proposal Preliminary.

---

## LG-05 — BimbingRumah AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`**

BimbingRumah AI menonjol dalam empati desain *Human-Centered AI* (skrip kesabaran orang tua, tipografi krem tanpa timer, mode manual lokal, dan rencana evaluasi keselamatan yang detail di Bagian 5 baris 57). Namun, solusi ini menghadapi kontradiksi rekayasa yang fatal pada fitur AI utamanya: model `gpt-transcribe` justru **mengoreksi otomatis salah ucap fonetik anak** (`"dola"` menjadi `"bola"`, diakui di baris 55) sehingga tidak andal membaca suku kata terisolasi, yang akhirnya tetap memaksa orang tua menyimak dan mengetuk salah secara manual—sekaligus meruntuhkan alasan membayar paket Rp 39.000/bulan dan memaparkan suara anak pada UU PDP Pasal 25 & Pasal 56 tanpa validator psikolog pendidikan yang sudah terlibat saat ini.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Kontradiksi Inti antara Klaim Analisis Huruf/Bunyi Deterministik vs *Auto-Correction Bias* `gpt-transcribe` (Bagian 5 baris 47–49, 52, 54–55 & Bagian 6 baris 64):**
   - Bagian 5 baris 49 mengklaim *"Backend menjalankan analisis kesesuaian huruf/bunyi secara deterministik"* terhadap hasil transkripsi **`gpt-transcribe`** pada bacaan 5–8 kata/suku kata anak usia 6–9 tahun (baris 47).
   - Namun pada baris 52 dan 55, dokumen mengakui secara jujur bahwa `gpt-transcribe` dilatih memprediksi kata baku sehingga saat anak salah membaca `"dola"` alih-alih `"bola"`, STT berisiko menuliskannya sebagai `"bola"`. Lebih jauh lagi, `05_ide_learning_growth.md` baris 55 mencatat bahwa `gpt-transcribe` tidak menjamin paritas *word-level timestamps* dan bukan model *phoneme-level alignment*. Untuk anak yang membaca **suku kata/fonem terpisah** (`ba`, `da`, `p`, `b`), STT komersial hampir pasti gagal membedakan kekeliruan bunyi `b/d` atau `p/q`!
   - Akibatnya, mitigasi di baris 55 mewajibkan orang tua mengetuk tombol **"Tandai Bacaan Meleset"** di samping setiap kata. Hal ini memunculkan kontradiksi mendasar: jika telinga manusia tetap menjadi penentu kesalahan setiap kata, **pipeline audio cloud `gpt-transcribe` tidak memberi akurasi tambahan** melainkan hanya menambah biaya terbesar (89,5% dari biaya AI: `Rp 82,76` dari `Rp 92,42`), latensi (`3,0–6,0 dtk`), dan risiko hukum data anak!
   - Selain itu, baris 47 menyebut 5–8 kata dalam ~1 menit audio: jika direkam satu per satu per kata (5–8 panggilan API), latensi sesi membengkak jauh melampaui anggaran baris 54 (`p50 ~3,4 dtk, p95 ~6,0 dtk`); jika direkam 1 menit sekaligus, mencocokkan posisi kata tanpa *forced alignment* sangat rapuh saat anak ragu-ragu atau mengulang kata.
2. **[PERLU DICEK / HIPOTESIS RAPUH] Risiko Psikologis Orang Tua, Diagnosis Disleksia Terselubung (*Implied Diagnosis*), & Ketiadaan Validator Psikolog Aktif (Bagian 4 baris 37, 39–41, Bagian 5 baris 56–57, Bagian 7 baris 82):**
   - Walaupun sistem melarang penyebutan kata *"disleksia/ADHD"* (baris 39), menyajikan laporan formal bertajuk frekuensi kesalahan spesifik seperti *"Dalam 4 sesi terakhir, huruf b dan d tertukar 6 kali"* disertai saran rujukan psikolog/tumbuh kembang (baris 40) sangat rentan memicu **kecemasan orang tua dan stigma label mandiri** (*self-diagnosis* disleksia lewat pencarian internet)—padahal bagi anak kelas 1 SD (6–7 tahun), tertukar `b`/`d` masih kerap menjadi fase perkembangan membaca yang wajar.
   - Klaim UX psikologis bahwa membaca **Kartu Pengingat 15 Detik** (*"tarik napas, beri jeda 3 detik"*, baris 37) mampu mengubah pola kemarahan orang tua saat mendampingi anak masih murni `[HIPOTESIS]` tanpa uji perilaku; sebaliknya, mewajibkan orang tua mengetuk tombol kesalahan pada tiap kata sambil menjaga kesabaran justru berisiko meningkatkan beban kognitif saat sesi berlangsung.
   - Bagian 5 baris 56 dan Bagian 7 baris 82 menyatakan bahwa **validasi oleh psikolog pendidikan/pedagogi ahli baru dilakukan sebelum rilis komersial penuh** (belum ada saat ini), dan uji kuantitatif 80 sampel baca anak + 50 *prompt* jebakan baru berupa rencana (baris 57). Sesuai `AGENT.md` Seksi 8 #4 dan #6, bukti awal ini masih berat dan wajib diselesaikan sebelum produk dianggap layak diuji ke keluarga nyata.
3. **[PASTI SALAH / INKONSISTEN DI DOKUMEN] Verifikasi COGS/Margin: Aritmatika Tepat, Tetapi Logika Monetisasi Runtuh & Biaya Inti Tersembunyi (Bagian 7 baris 72–82):**
   - **Verifikasi Hitungan Ulang (`1 USD = Rp 18.392`):**
     - Audio 1 menit `gpt-transcribe`: `$0,0045 × 18.392 = Rp 82,7640` (**Rp 82,76** — tepat).
     - `gpt-4o-mini` (1.500 in @ `$0,15/1M` + 500 out @ `$0,60/1M`): `$0,000225 + $0,000300 = $0,000525 × 18.392 = Rp 9,6558` (**Rp 9,66** — tepat).
     - Total per sesi: `$0,005025 × 18.392 = Rp 92,4198` (**Rp 92,42** — tepat).
     - 16 sesi/bulan: `16 × Rp 92,4198 = Rp 1.478,7168` (**Rp 1.478,72/bulan** — tepat).
     - Non-AI: `Rp 7.000 + Rp 2.000 = Rp 9.000/bulan`.
     - Margin Biaya AI: `(39.000 - 1.478,72) / 39.000` = **96,21%**; Margin Kotor Operasional Sebenarnya: `(39.000 - 1.478,72 - 9.000) / 39.000` = **73,13%** (secara aritmatika seluruh angka baris 74–82 **benar dan konsisten**).
   - **Kelemahan Kritis di Balik Angka Margin 73,13%:**
     1. *Konflik Nilai Bayar:* Latihan kartu lokal & pencatatan manual digratiskan (*Freemium*, baris 72). Jika mode audio cloud cacat oleh auto-koreksi STT dan banyak orang tua memilih Mode Manual demi privasi suara anak (**UU PDP Pasal 25 & 56**), maka nilai tambah berbayar Rp 39.000/bulan menyusut tinggal ringkasan teks `gpt-4o-mini` (biaya AI hanya **Rp 154,49/bulan**)—sulit meyakinkan keluarga menengah ke bawah membayar Rp 39.000/bulan secara berulang.
     2. *Biaya Wajib Tak Terhitung:* Margin 73,13% belum memuat biaya konsultasi berkala psikolog pendidikan/GPK (baris 82), audit kepatuhan UU PDP data anak (biaya tetap hukum tinggi), subsidi pengguna *freemium*, serta *churn* alami ketika anak sudah mulai lancar membaca atau beralih ke terapi tatap muka.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa AI & Rekayasa Sistem STEI ITB:**
  - *Evaluasi:* Menggunakan `gpt-transcribe` untuk mengevaluasi fonetik/suku kata anak yang tertukar huruf adalah **pemilihan model yang salah (*wrong tool for the job*)**. Analisis kesalahan fonetik sejati membutuhkan model akustik/fonemik lokal (*forced alignment* / *wav2vec2* phoneme-level yang dilatih pada suara anak Indonesia) atau sebaliknya **menghapus STT sepenuhnya di MVP** dan memfokuskan rekayasa pada kartu latihan adaptif deterministik (*spaced repetition* suku kata yang sering tertukar) + ringkasan tren objektif bagi guru/psikolog.
- **Lensa HCI, Etika, Privasi UU PDP & Keselamatan:**
  - *Risiko:* Penyelarasan dengan **Pasal 25 UU PDP** dan **Pasal 56 UU PDP** jauh lebih bersih jika fitur audio cloud **tidak dijadikan jalur utama** (atau rekaman audio hanya disimpan lokal di perangkat untuk diputar ulang orang tua/guru tanpa dikirim ke API luar negeri!). Selain itu, norma batas usia (*age-appropriate threshold*) harus ditanam agar orang tua kelas 1 SD tidak panik melihat kesalahan `b/d` yang masih normal.
- **Lensa Bisnis, Adopsi Lapangan & Unit Economics:**
  - *Realitas:* B2C langganan bulanan Rp 39.000 dari keluarga untuk topik sensitif kesulitan membaca menghadapi friksi konversi tinggi dan *churn* cepat. Saluran distribusi melalui **sekolah dasar / klinik tumbuh kembang mitra** (sebagai *parent-home companion* terintegrasi guru/GPK) jauh lebih kredibel daripada pemasaran langsung B2C yang rentan terlihat mengeksploitasi kecemasan orang tua.
- **Lensa Ketahanan Demo Live 24 Jam ITB:**
  - *Ketahanan:* Mode Manual Murni di browser sangat tangguh (berjalan 100% offline, <0,1 dtk), dan demo *guardrail* penolakan diagnosis disleksia sangat kuat secara naratif. Namun jika juri menguji langsung demo audio dengan sengaja salah membaca *"dola"* lalu `gpt-transcribe` tetap mencetak *"bola"*, kredibilitas bagian AI suara akan langsung patah di panggung!

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A) & Strategi Jawaban Jujur

1. **Pertanyaan 1 (Lensa AI STEI):** *"Anda sendiri mengakui di Bagian 5 bahwa `gpt-transcribe` akan mengoreksi otomatis kata 'dola' menjadi 'bola', sehingga orang tua tetap harus mengetuk tombol 'Tandai Meleset' secara manual. Kalau begitu, untuk apa mengirim suara anak ke API luar negeri dan membebani biaya hampir 90% dari COGS?"*
   - **Strategi Jawaban Jujur:** Akui langsung bahwa `gpt-transcribe` **tidak cocok** untuk deteksi kesalahan fonetik tingkat suku kata/huruf terisolasi. Untuk MVP yang jujur, posisikan **Mode Manual Orang Tua + Mesin Adaptif Suku Kata Deterministik** sebagai jalur utama bebas-cloud yang patuh privasi penuh (**0 byte suara anak keluar perangkat**), sementara perekaman suara opsional cukup disimpan lokal di perangkat untuk didengarkan guru/terapis manusia—kecuali setelah riset pasca-hackathon membuktikan model fonemik *on-device*/khusus anak mencapai akurasi memadai.
2. **Pertanyaan 2 (Lensa Psikologi & Keselamatan Anak):** *"Tanpa ada psikolog pendidikan atau GPK yang sudah memvalidasi skrip Anda, dari mana Anda tahu batas frekuensi 'b/d tertukar 6 kali' bukan perkembangan normal anak kelas 1 SD, dan bahwa laporan itu tidak membuat orang tua panik mengira anaknya disleksia?"*
   - **Strategi Jawaban Jujur:** Akui bahwa penentuan ambang batas rujukan dan kalibrasi bahasa laporan agar tidak menimbulkan *self-diagnosis* belum divalidasi oleh psikolog anak nyata dan masih menjadi prasyarat wajib (`AGENT.md` Seksi 8 #4) sebelum uji coba keluarga. Tegaskan bahwa sistem harus menyertakan keterangan perkembangan normal berdasarkan usia anak (mis. *"Kesalahan huruf cermin b/d masih umum pada awal kelas 1 SD"*) dan mengarahkan konsultasi awal ke **guru kelas SD** terlebih dahulu sebelum rujukan klinis.
3. **Pertanyaan 3 (Lensa Bisnis):** *"Mode latihan dan pencatatan manual sudah Anda gratiskan. Jika fitur STT cloud dicabut atau ditinggal orang tua demi privasi anak, apa alasan kuat orang tua mau membayar Rp 39.000/bulan?"*
   - **Strategi Jawaban Jujur:** Akui bahwa proposisi harga B2C Rp 39.000/bulan lemah jika inti latihannya sudah gratis dan audio STT tidak andal. Model keberlanjutan yang lebih masuk akal adalah **B2B2C melalui SD/lembaga bimbingan literasi/klinik tumbuh kembang** (paket terstruktur 8–12 minggu dengan sinkronisasi log ke guru/terapis) atau paket modul multisensori progresif berbatas waktu, bukan langganan B2C berulang yang bersaing dengan mode gratisnya sendiri.

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)

1. **Copot `gpt-transcribe` dari Jalur Penilaian Fonetik Anak:** Jadikan **Mode Manual Orang Tua + Rekaman Audio Lokal (tanpa unggah cloud)** sebagai arsitektur standar, sehingga masalah *auto-correction bias* STT dan risiko transfer lintas negara suara anak (UU PDP Pasal 25 & 56) langsung tereliminasi. Jika tetap ingin mengembangkan AI suara, ubah menjadi riset model fonetik lokal *wav2vec2* dengan data persetujuan khusus.
2. **Libatkan Guru Kelas / Psikolog Pendidikan untuk Kalibrasi Ambang Observasi:** Tetapkan aturan batasan usia yang eksplisit pada Laporan Observasi (membedakan kesalahan perkembangan normal usia 6–7 tahun vs pola menetap) dan jalankan validasi ahli serta uji 50 *prompt* jebakan anti-diagnosis sebelum uji coba pengguna.
3. **Sederhanakan UX Orang Tua Saat Sesi:** Kurangi beban *multitasking* orang tua (jangan menuntut orang tua mengetuk koreksi di setiap suku kata jika mengganggu kehangatan sesi; cukup evaluasi per blok 3–5 kartu setelah selesai).
4. **Hitung Ulang Monetisasi Tanpa Fitur STT Cloud:** Selaraskan paket berbayar dengan kebutuhan riil (mis. paket program pendampingan terstruktur 12 minggu atau lisensi B2B sekolah dasar/GPK) dan cantumkan estimasi biaya subsidi *freemium* serta honorarium validator psikolog/pedagogi.
