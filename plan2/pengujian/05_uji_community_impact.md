# LAPORAN PENGUJIAN ADVERSARIAL SUBTEMA COMMUNITY IMPACT (CI-01 s.d. CI-05)
## Panel Penguji Independen Hackvidia 11.0 (Arkavidia ITB)

**Dokumen Sumber yang Diuji:**
- [06_ide_community_impact.md](file:///d:/projects_vsssl/ARKAVIDIA/plan2/06_ide_community_impact.md)
- [CI-01 — PilahWarga AI](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_pilahwarga_ai.md)
- [CI-02 — TilikDana AI](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_tilikdana_ai.md)
- [CI-03 — PantauFasum AI](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_pantaufasum_ai.md)
- [CI-04 — TaniKawal AI](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_tanikawal_ai.md)
- [CI-05 — DapurGotong AI](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_dapurgotong_ai.md)

**Referensi Silang Verifikasi Harga & Kurs di Repositori (`2026-12-01`):**
- [02_ide_daily_living.md](file:///d:/projects_vsssl/ARKAVIDIA/plan2/02_ide_daily_living.md#L8-L44): Kurs BI konservatif **`Rp 18.400 / USD`**; tarif WhatsApp Business Platform Indonesia (`+62`) kategori **Utility** **`$0,0250` + PPN 11% = `$0,02775 / pesan` (~`Rp 510,60 / pesan`)**; `Gemini 2.5 Flash-Lite` `$0,10 / 1M` input & `$0,40 / 1M` output; `Gemini 2.5 Flash` `$0,30 / 1M` input & `$2,50 / 1M` output.
- [05_ide_learning_growth.md](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md#L50-L56): Kurs tengah BI **`Rp 18.392 / USD`** (`2026-12-01`); `whisper-1` (`$0,006/menit`) berstatus ***deprecated* per 26 Agustus 2026 dan dijadwalkan *sunset* 26 Februari 2027**, digantikan **`gpt-transcribe` (`$0,0045 / menit`)**.
- Standar Audit: [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (khususnya Seksi 2, 3, 4, 5, 6, 7, 8, 11, dan 12).

---

## Ringkasan Eksekutif & Tabel Perbandingan Putusan 5 Solusi Community Impact (CI-01..CI-05)

### Temuan Kritis Lintas-Portofolio (Cacat Sistemik Dokumen 06 & CI-01..CI-05)
Secara konseptual, seluruh 5 solusi Community Impact (`CI-01` s.d. `CI-05`) patuh pada larangan skor buatan `AGENT.md` Seksi 3, memisahkan diri dengan bersih dari 12 ide eksisting di `plans/`, serta konsisten menerapkan prinsip *Human-in-the-Loop* dan penafian batas kewenangan (bukan timbangan, bukan auditor forensik/inspektorat, bukan peresep pestisida, bukan pemeriksa kesegaran pangan). **Namun, saat diuji secara adversarial terhadap realitas ekonomi, teknis lapangan, dan konsistensi internal lintas dokumen per `2026-12-01`, ditemukan dua kegagalan sistemik besar:**

1. **`[PASTI INKONSISTEN / USANG LINTAS DOKUMEN]` Distorsi Asumsi Kurs (`Rp 16.000/USD`) dan Tarif WA (`Rp 320/pesan`) vs Data Terverifikasi di `02` & `05`:**
   Dokumen `06_ide_community_impact.md` ([baris 7 & 10–12](file:///d:/projects_vsssl/ARKAVIDIA/plan2/06_ide_community_impact.md#L7-L12)) menyusun seluruh hitungan dengan asumsi `Rp 16.000/USD` dan tarif benchmark `[ASUMSI]` karena tidak memiliki akses pencarian web saat penyusunan (WA Utility diasumsikan `$0,020 × Rp 16.000 = Rp 320/pesan`, serta STT pada CI-04/CI-05 memakai `$0,006/menit` merujuk `whisper-1`). Padahal pada tanggal yang sama (`2026-12-01`), dokumen `02` dan `05` dalam repositori ini sudah memverifikasi:
   - Kurs tengah BI berada di **`Rp 18.392 / USD`** (pembulatan konservatif **`Rp 18.400 / USD`**, atau **+14,95% hingga +15,00% lebih mahal** daripada `Rp 16.000/USD`).
   - Tarif WA Utility Indonesia (`+62`) inklusif PPN 11% adalah **`$0,02775 / pesan`** (**`Rp 510,60 / pesan`** pada kurs `Rp 18.400`, atau **+59,56% lebih mahal** daripada asumsi `Rp 320/pesan`!).
   - Model `whisper-1` (`$0,006/menit`) akan ***sunset* pada 26 Februari 2027** (digantikan `gpt-transcribe` `$0,0045/menit` atau `gpt-4o-mini-transcribe` `$0,003/menit`), sedangkan VLM `$0,10/$0,40` hanya berlaku untuk `Gemini 2.5 Flash-Lite` — bukan `Gemini 2.5 Flash` (`$0,30/$2,50`, lebih mahal 3× input & 6,25× output) atau `gpt-4o-mini` (`$0,15/$0,60`).
2. **`[PERLU DICEK / HIPOTESIS RAPUH]` Pola Kegagalan Kelembagaan Akar Rumput & Ketidaksiapan Offline-AI:**
   Seluruh 5 solusi bertumpu pada aktor institusional sukarela atau birokrasi (pengurus BSU, BPD desa, Lurah/Diskominfo, Poktan/P3A, posko BPBD/PKK) tanpa validasi wawancara lapangan satu pun (seluruh persona masih `[HIPOTESIS]`). Di CI-03, CI-04, dan CI-05 terdapat kontradiksi arsitektural antara klaim *ketahanan offline/anti-spam* dengan ketergantungan pada VLM/STT cloud atau asumsi tata kelola lokal yang tidak realistis.

### Simulasi Ulang Dampak Kurs BI (`Rp 18.400/USD`) & Tarif WA (`Rp 510,60/pesan`) terhadap Margin CI-01..CI-05
*(Seluruh angka dihitung ulang secara eksak dengan `Hosting` dan `Operasional` tetap sesuai nilai dokumen masing-masing agar dampak murni selisih API & WA terlihat jelas; belum termasuk CAC, pajak penghasilan/PPN keluaran, dan biaya gateway pembayaran.)*

| ID & Nama Solusi | Harga Jual / Paket | COGS & Margin Dokumen (`Rp 16rb`, WA `Rp 320`) | COGS & Margin Ulang (`Rp 18.400`, WA `Rp 510,60`, `Flash-Lite` + `gpt-transcribe`) | COGS & Margin jika Pakai `Gemini 2.5 Flash` (`$0,30/$2,50`) | Porsi Biaya WA terhadap COGS Baru |
|---|---|---|---|---|---|
| **CI-01 PilahWarga AI** *(skenario 240 WA)* | `Rp 150.000` / BSU / bln | COGS `Rp 101.490` \| Margin **`32,34%`** | COGS `Rp 147.487,04` \| Laba `Rp 2.512,96` \| Margin **`1,68%`** *(nyaris kolaps)* | COGS `Rp 154.817,60` \| **Rugi `-Rp 4.817,60` (`-3,21%`)** | **83,09%** (`Rp 122.544`) |
| **CI-01** *(alternatif 60 WA rekap)* | `Rp 150.000` / BSU / bln | COGS `Rp 43.890` \| Margin **`70,74%`** | COGS `Rp 55.579,04` \| Laba `Rp 94.420,96` \| Margin **`62,95%`** | COGS `Rp 62.909,60` \| Margin **`58,06%`** | **55,12%** (`Rp 30.636`) |
| **CI-02 TilikDana AI** *(40 WA)* | `Rp 150.000` / entitas / bln | COGS `Rp 88.453` \| Margin **`41,03%`** | COGS `Rp 96.174,72` \| Laba `Rp 53.825,28` \| Margin **`35,88%`** | COGS `Rp 98.920,00` \| Margin **`34,05%`** | **21,24%** (`Rp 20.424`) |
| **CI-03 PantauFasum AI** *(240 WA)* | `Rp 300.000` / kelurahan / bln | COGS `Rp 183.006` \| Margin **`39,00%`** | COGS `Rp 228.930,90` \| Laba `Rp 71.069,10` \| Margin **`23,69%`** | COGS `Rp 233.512,50` \| Margin **`22,16%`** | **53,53%** (`Rp 122.544`) |
| **CI-04 TaniKawal AI** *(160 WA, 80 STT)* | `Rp 160.000` / Poktan / bln | COGS `Rp 108.798` \| Margin **`32,00%`** | COGS `Rp 139.132,16` (`whisper-1`: `Rp 139.684,16`) \| Margin **`13,04%`** (`12,70%`) | COGS `Rp 142.032,00` \| Margin **`11,23%`** | **58,72%** (`Rp 81.696`) |
| **CI-05 DapurGotong AI** *(700 WA, 150 STT)* | `Rp 600.000` / aktivasi | COGS `Rp 364.523` \| Margin **`39,25%`** | COGS `Rp 497.736,68` (`whisper-1`: `Rp 498.771,68`) \| Margin **`17,04%`** (`16,87%`) | COGS `Rp 505.819,80` \| Margin **`15,70%`** | **71,81%** (`Rp 357.420`) |

*(Catatan pembanding kurs tengah BI exact `Rp 18.392/USD` dari dokumen `05`: selisih terhadap `Rp 18.400` hanya `0,04%`, menghasilkan margin baru CI-01 `1,71%`, CI-02 `35,89%`, CI-03 `23,71%`, CI-04 `13,07%`, dan CI-05 `17,07%` — tidak mengubah kesimpulan keruntuhan margin.)*

### Tabel Perbandingan Putusan Kualitatif 5 Solusi

| ID | Nama Solusi | Putusan Kualitatif Penguji | Cacat Paling Kritis / Penentu Putusan |
|---|---|---|---|
| **CI-01** | **PilahWarga AI** | **`Layak Bersyarat (Perlu Penguatan Kritis)`** | Skenario WA harian langsung runtuh ke margin **`1,68%`** (atau rugi `-3,21%` di `Gemini 2.5 Flash`); alur foto + cek fisik lapisan bawah berisiko memperlambat antrean 40–60 KK dalam 2–3 jam; kesediaan bayar pengepul/BSI `Rp 150rb/BSU/bln` belum teruji. |
| **CI-02** | **TilikDana AI** | **`Layak Bersyarat (Perlu Penguatan Kritis)`** | Unit economics paling tahan (`35,88%`), tetapi berisiko ditolak Kades/Kaur Keuangan saat BPD meminta nota; masking PII upah HOK (NIK/tanda tangan) bergantung penuh pada kedisiplinan manual pengawas; perbandingan harga mengabaikan ongkos langsir/pajak desa. |
| **CI-03** | **PantauFasum AI** | **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`** | Siklus pengadaan Pemda/Kelurahan (APBD 12–18 bln) dan duplikasi terhadap JAKI/WargaKu/Sapawarga/SP4N-LAPOR! tanpa integrasi API; klaim *spatial-visual dedup* & *auto plate blur* inkonsisten dengan arsitektur; butuh GeoJSON status jalan yang belum jelas sumbernya; margin jatuh ke `23,69%`. |
| **CI-04** | **TaniKawal AI** | **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`** | Kontradiksi alur offline vs konfirmasi transkrip cloud sebelum masuk peta P3A; foto 2D tanpa makroskop sulit mendeteksi wereng 2–4 mm di pangkal batang gelap; STT `whisper-1` segera *sunset* & dialek agraris belum teruji; margin iuran petani kolaps ke **`13,04%`**; konflik air hulu-hilir bersifat fisik-politis. |
| **CI-05** | **DapurGotong AI** | **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`** | Kontradiksi inti antara ketahanan offline area bencana dan input VLM/STT cloud; model bisnis `Rp 600rb / aktivasi atau klaster siaga` ambigu dan rugi jika multi-bencana; WA menyedot `71,81%` COGS hingga margin jatuh ke **`17,04%`**; risiko kebocoran data medis/nama pengungsi lewat suara spontan relawan & celah standar gizi bayi darurat (PMBA). |

---

## CI-01 — PilahWarga AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Layak Bersyarat (Perlu Penguatan Kritis)`**  
Secara rekayasa perangkat lunak dan kesesuaian HCAI, **PilahWarga AI** memiliki ruang lingkup 24 jam yang sangat jelas, risiko keselamatan/hukum rendah, serta batasan sistem yang jujur (bukan pengganti timbangan fisik). Namun, proposal ini belum layak langsung diajukan tanpa perbaikan kritis karena model biaya WhatsApp harian langsung meluluhlantakkan margin operasional ke **`1,68%`**, sementara alur foto di meja timbang berpotensi justru memperlambat antrean `40–60 KK` pada jam buka BSU akhir pekan.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **`[PASTI SALAH / INKONSISTEN DI DOKUMEN]` Kolapsnya Margin Skenario Utama pada Tarif WA Indonesia & Kurs Aktual (`Bagian 7`, baris 71–82):**
   - Dokumen menghitung skenario utama menggunakan kurs `[ASUMSI]` `Rp 16.000/USD` dan tarif WA Utility `Rp 320/pesan` (`$0,020`), menghasilkan COGS `Rp 101.490` dan margin kotor operasional `32,34%` (baris 78 & 81).
   - Bila dinormalisasi terhadap data terverifikasi `2026-12-01` di dokumen [02](file:///d:/projects_vsssl/ARKAVIDIA/plan2/02_ide_daily_living.md#L8-L43) (`Rp 18.400/USD` dan WA Utility `+62` inkl. PPN 11% = `$0,02775` = `Rp 510,60/pesan`):
     - Biaya AI (`480 × Rp 4,048` dengan `Gemini 2.5 Flash-Lite`) = `Rp 1.943,04`.
     - Biaya WA (`240 × Rp 510,60`) = **`Rp 122.544,00`** (**`83,09%` dari total COGS**).
     - Total COGS baru = `Rp 147.487,04`, menyisakan laba kotor hanya **`Rp 2.512,96` (`1,68%`)** sebelum CAC dan pajak.
     - Jika tim memakai `Gemini 2.5 Flash` (`$0,30/$2,50` -> `Rp 19,32/foto`), biaya AI naik menjadi `Rp 9.273,60` dan COGS menjadi `Rp 154.817,60` -> **RUGI `-Rp 4.817,60` (`-3,21%`)**.
   - Bahkan pada skenario alternatif 60 rekap WA bulanan (baris 82), margin turun dari `70,74%` menjadi **`62,95%`**, dan dokumen sama sekali tidak menganggarkan biaya tetap bulanan PostgreSQL/Supabase Pro (`$25/bln = Rp 460.000/bln` di dokumen `02`, yang butuh minimal 5 BSU hanya untuk menutup biaya dasar database jika tidak memakai SQLite per-node atau multi-tenant ringan).

2. **`[PERLU DICEK / HIPOTESIS RAPUH]` Friksi Kecepatan Meja Timbang vs Antrean 40–60 KK (`Bagian 2` baris 21, `Bagian 3` baris 25 & 31, `Bagian 5` baris 53):**
   - Persona Ibu Rini (baris 25) mencatat setoran **`40–60 KK` tiap Sabtu pagi dalam `2–3 jam`** (baris 21). Secara aritmetika, jendela waktu layanan hanya **2,0 hingga 4,5 menit per KK** (`120 menit / 60 KK = 2 menit`; `180 menit / 40 KK = 4,5 menit`).
   - Di sisi lain, `Bagian 5` baris 53 (*Oklusi Tumpukan*) menyatakan: *"pengurus wajib memeriksa fisik saat menuang ke keranjang timbang"*, dan `Bagian 7` baris 72 mengasumsikan `2 foto per setoran`.
   - Artinya di meja timbang, pengurus dengan tangan berdebu/basah tetap harus **menuang & membongkar fisik karung**, PLUS **membidik dan memfoto 2 kali**, menunggu unggah + VLM + pengecekan aturan, mengetuk konfirmasi grade, menimbang fisik, lalu mengetik berat. Tanpa uji waktu (*time-motion study*) nyata, klaim pada tabel `Bagian 3` baris 31 bahwa alur ini lebih berfriksi rendah daripada buku tulis sangat rapuh—justru berpotensi menggandakan panjang antrean di BSU yang ramai.

3. **`[PASTI INKONSISTEN / KURANG LENGKAP]` Absennya Anggaran Latensi & Cacat Mekanisme Fallback Offline (`Bagian 5`, `Bagian 6` baris 66):**
   - Melanggar `AGENT.md` Seksi 5 #5: tidak ada tabel anggaran latensi (`p50/p95` kamera -> kompresi -> upload -> VLM -> SQLite) padahal antrean Sabtu pagi sangat sensitif terhadap latensi jaringan seluler di teras RT.
   - `Bagian 6` baris 66 menyebut *Offline Demo Toggle* memakai *"8 foto pra-proses terindeks lokal"*. Ini berarti bila koneksi aula ITB putus dan juri menaruh botol baru ke depan kamera, mode fallback hanya bisa memutar 8 sampel kaleng/botol ter-cache—bukan mengklasifikasikan objek baru secara luring. Kejujuran narasi panggung perlu menegaskan ini.

4. **`[PERLU DICEK / HIPOTESIS RAPUH]` Daya Bayar Bank Sampah Induk / Pengepul (`Bagian 7` baris 71):**
   - Pengepul daur ulang tingkat lokal beroperasi pada margin tipis per kilogram (sering hanya selisih Rp 300–Rp 800/kg untuk PET/kardus sebelum biaya angkut dan susut). Jika 1 BSU menyetor 240 kali/bulan dengan rata-rata 3–5 kg/setoran (`720–1.200 kg/bln`), biaya `Rp 150.000/BSU/bln` setara beban **`Rp 125–Rp 208 per kg`** hanya untuk perangkat lunak. Belum ada bukti bahwa pengepul atau BSI bersedia menanggung beban tersebut, sehingga segmen pembayar yang lebih rasional kemungkinan adalah program **EPR korporasi FMCG / CSR** atau **DLH Pemda**, bukan pengepul ritel kecil.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa 1 — AI & Rekayasa Sistem (STEI ITB):**
  Pemisahan probabilistik (VLM cek kontaminasi permukaan) vs deterministik (aturan grade lokal & ledger ACID SQLite/PostgreSQL) sangat bersih dan tepat guna. Namun, VLM komersial ringan (`Flash-Lite`) belum diuji pada sampah Indonesia yang gepeng, kusam, berlabel terkelupas sebagian, atau berada dalam keranjang kawat/karung gelap (*Bagian 5* baris 55 baru berupa rencana 200 sampel `[BELUM DIUJI]`). Tidak adanya metrik latensi (`p50/p95`) dan tidak adanya penyebutan tipe model spesifik di `Bagian 5` baris 57 menjadi celah teknis saat ditanya arsitektur inferensi.
- **Lensa 2 — HCI, Etika, Privasi UU PDP & Keselamatan:**
  Kepatuhan UU PDP No. 27/2022 cukup matang (tanpa NIK, *client-side face blur*, hapus foto mentah 30 hari, pengakuan jujur latar belakang/pelat nomor bisa ikut terkirim ke API luar negeri). Namun dari sisi **HCI lapangan**, memaksa pengguna paruh baya (Ibu Rini, 46 tahun) mengoperasikan ponsel dengan dua tangan di bawah terik matahari/teras rumah sambil memegang karung sampah menuntut tombol sentuh ekstra besar, mode *1-tap batch* untuk kategori rutin, dan posisi dudukan tripod/penyangga ponsel murah di meja timbang agar tidak menyita dua tangan.
- **Lensa 3 — Bisnis, Adopsi Lapangan & Unit Economics:**
  Sangat rentan pada biaya kanal WA (`83,09%` COGS jika 240 WA/bulan). Jika fitur notifikasi disalurkan lewat **struk PWA / QR atau rekap bulanan**, margin pulih ke `62,95%`. Namun secara adopsi, peralihan beban pra-verifikasi ke **warga di rumah** (sebelum berangkat ke BSU) jauh lebih masuk akal daripada memfoto satu per satu di meja timbang yang antre 40–60 KK.
- **Lensa 4 — Ketahanan Demo Live 24 Jam ITB:**
  Salah satu demo paling taktil dan ramah juri di seluruh portofolio: membawa 2–3 botol plastik nyata (kotor bersisa kopi/bertutup vs bilas bersih) dan kardus berminyak. Risiko panggung utama hanya latensi Wi-Fi aula saat memanggil VLM dan ketergantungan *Offline Toggle* pada 8 gambar statis—keduanya bisa dimitigasi dengan menyematkan *timer* latensi jujur dan transisi mulus ke mode simulasi input manual berat bila offline.

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A)

1. **Q1:** *"Di dokumen Anda sendiri, Ibu Rini melayani 40–60 KK dalam 2–3 jam—itu cuma 2–4 menit per orang—dan AI Anda tetap mewajibkan pengurus membongkar isi karung karena VLM tidak bisa melihat lapisan bawah. Bukankah aplikasi Anda justru membuat antrean BSU makin macet?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Akui keterbatasan fisik visi 2D: **titik pemindaian VLM bukan wajib untuk setiap KK di meja timbang**, melainkan **pra-verifikasi mandiri warga di rumah sebelum berangkat** (agar warga sudah mencopot tutup/label sejak dari rumah) dan **audit acak/onboarding warga baru** di BSU. Di meja timbang saat jam sibuk, pengurus memakai **mode cepat *1-tap* kategori + input timbangan fisik** tanpa harus menunggu VLM pada setiap transaksi rutin. Jelaskan bahwa uji waktu (*time-motion comparison*) pada BSU nyata akan menjadi metrik wajib pilot pertama.
2. **Q2:** *"Jika memakai tarif WhatsApp Indonesia +62 aktual Rp 510,60 per pesan dan kurs Rp 18.400/USD, skenario 240 notifikasi Anda cuma menyisakan margin 1,68%—bahkan rugi jika memakai Gemini 2.5 Flash. Bagaimana bisnis ini tidak bangkrut?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Tunjukkan langsung transparansi perhitungan ulang kami: biaya WA Utility memang tidak ekonomis untuk struk mikro per setoran. Oleh karena itu, **notifikasi setoran harian dipindahkan ke tautan struk PWA / WhatsApp *opt-in* warga** (memanfaatkan jendela gratis *service message* 24 jam saat warga mengirim pesan lebih dulu, atau hanya mengirim **1 rekap bulanan per KK** yang mengembalikan margin kotor operasional ke **`~62,95%`** sebelum CAC).
3. **Q3:** *"Mengapa pengepul atau Bank Sampah Induk mau membayar Rp 150.000/BSU/bulan padahal selisih margin mereka per kg plastik sangat tipis?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Nyatakan secara jujur bahwa ini masih `[HIPOTESIS]` yang harus diuji lewat wawancara minimal 2–3 BSI/offtaker dan pengelola program EPR. Posisikan BSU bukan menanggung biaya, dan bila pengepul kecil tidak sanggup membayar Rp 150rb/bulan, target pembeli utama adalah **program EPR produsen kemasan / CSR / DLH** yang berkepentingan mengamankan kuota daur ulang bersih teraudit (*traceability*) per ton, bukan hanya selisih margin lapak ritel.

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)
1. **Mutakhirkan Unit Economics:** Normalisasi `Bagian 7` ke kurs **`Rp 18.400/USD`**, tarif WA **`Rp 510,60/pesan`**, kunci model ke **`Gemini 2.5 Flash-Lite`**, dan **hapus opsi 240 WA Utility berbayar sebagai skenario default**—jadikan struk PWA + rekap bulanan (atau *user-initiated service window*) sebagai arsitektur standar.
2. **Pisahkan Dua Alur UX (Pra-Setor Warga vs *Fast-Weigh* Pengurus):** Ubah alur agar VLM terutama dipakai warga di rumah sebelum setor dan saat *spot-check*, sedangkan di meja timbang pengurus memakai tombol besar cepat + input timbangan (sertakan target anggaran latensi `p50/p95` untuk jalur VLM).
3. **Tambahkan Penyangga Fisik & Uji Waktu Nyata:** Sebelum Preliminary, lakukan observasi/simulasi langsung dengan 1 pengurus BSU atau 10 relawan membawa keranjang sampah untuk mencatat waktu transaksi buku tulis vs alur baru, serta wawancara minimal 1 pengurus BSI/offtaker untuk menguji kesediaan bayar `Rp 150.000/bln`.

---

## CI-02 — TilikDana AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Layak Bersyarat (Perlu Penguatan Kritis)`**  
Dari sisi ekonomi biaya dan arsitektur teknis, **TilikDana AI** adalah salah satu yang paling tahan banting di subtema Community Impact (margin kotor tetap **`35,88%`** meski dikoreksi ke tarif WA `+62` dan kurs aktual `Rp 18.400/USD`) serta memiliki nilai guna tinggi untuk koperasi dan BUMDes non-teknis. Namun solusi ini menuntut penguatan kritis pada dua celah berbahaya: **dinamika sosio-politik BPD vs Kepala Desa** (yang membuat BPD sering tidak memiliki akses atas nota fisik maupun anggaran APBDes) serta **risiko kebocoran PII sensitif daftar upah HOK** bila pengawas lupa memakai alat masking manual sebelum foto dikirim ke VLM cloud.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **`[PERLU DICEK / HIPOTESIS RAPUH]` Konflik Sosial-Politik Desa, Akses Nota oleh BPD & Siklus APBDes (`Bagian 1` baris 13, `Bagian 2` baris 18–21, `Bagian 7` baris 71):**
   - Dokumen memosisikan **BPD** sebagai pengguna yang memotret tumpukan nota belanja proyek desa dan mengunggah RAB Siskeudes. Secara tata kelola pemerintahan desa di Indonesia, pemegang fisik kuitansi belanja dan operator Siskeudes adalah **Kaur Keuangan / Bendahara Desa di bawah Kepala Desa**, bukan BPD.
   - Jika relasi Kades–BPD sedang tidak harmonis (kondisi di mana pengawasan justru paling dibutuhkan!), pelaksana anggaran bisa menunda atau menolak menyerahkan map nota mentah maupun ekspor CSV Siskeudes kepada BPD.
   - Sebaliknya, bila sistem diposisikan untuk dibeli melalui **APBDes pos pengawasan BPD (`Rp 150rb/entitas/bln` = `Rp 1,8 juta/tahun`, `Bagian 7` baris 71)**, anggaran APBDes ditetapkan bersama antara Kades dan BPD—kecil kemungkinan Kades menyetujui pos belanja aplikasi yang dipersepsikan akan "mengadili" nota belanja perangkatnya, meski berlabel *"Perlu Klarifikasi"* sekalipun.
   - Selain itu, pada konteks sosial desa yang komunal, menandai harga semen toko bangunan lokal milik kerabat perangkat desa sebagai *"Deviasi Harga (+23%)"* dan menerbitkannya ke papan transparansi warga tetap mengandung risiko konflik sosial/intimidasi terhadap pengawas BPD.

2. **`[PASTI BERISIKO / CELAH DATA FLOW TRACE]` Kebocoran PII Daftar Upah HOK ke VLM Cloud Bila Lupa Masking Manual (`Bagian 5` baris 47 & 52):**
   - `Bagian 5` baris 47 mengakui dengan jujur bahwa penyaringan otomatis regex hanya berjalan di file teks RAB/CSV, sedangkan untuk foto nota/daftar upah mengandalkan **alat masking kotak manual cepat di layar unggah**.
   - **Celah fatalnya:** Pengguna sasaran adalah pengawas desa paruh baya non-teknis (Bapak Darmawan, 52 tahun) yang memeriksa dokumen di malam hari. Tidak ada mekanisme *on-device OCR/keyword pre-check* atau *guided crop template* sebelum gambar keluar dari browser. Begitu pengawas lupa menutup kolom **NIK, nama penerima upah harian (HOK), nomor rekening, atau tanda tangan/cap jempol** pada lembaran daftar upah, seluruh data pribadi spesifik/keuangan warga desa tersebut **langsung dikirim ke API VLM luar negeri** sebelum sistem tahu apakah dokumen itu adalah daftar upah atau nota semen!
   - Selain soal privasi UU PDP, di tingkat desa **nominal upah individu antar-pekerja/dusun** sangat sensitif secara sosial.

3. **`[PASTI INKONSISTEN / KURANG LENGKAP]` Perbandingan Harga Satuan Mengabaikan Struktur Pajak & Ongkos Desa + Tidak Ada Latency Budget (`Bagian 4` baris 38, `Bagian 5` baris 50 & 55):**
   - Mesin deterministik (baris 50) membandingkan harga satuan di nota langsung terhadap tabel Referensi Harga Setempat (SHS/HPS). Padahal dalam belanja dana desa, selisih 15–25% dari harga toko ritel sering terjadi secara sah karena **PPN 11% + PPh Pasal 22/23**, **ongkos langsir/ojek material ke dusun terpencil**, atau perbedaan satuan/merek (misal semen 40 kg vs 50 kg, pasir pasang vs pasir urug). Tanpa kolom penyesuaian pajak & ongkos angkut di mesin deterministik, sistem akan menghasilkan **alarm palsu (*false positive*)** secara massal pada proyek dusun terpencil.
   - `Bagian 5` tidak mencantumkan estimasi latensi `p50/p95` untuk ekstraksi multipel halaman nota + pencocokan PDF RAB tebal, dan belum mencantumkan biaya pengisian awal (*onboarding*) SHS lokal (padahal `Bagian 7` baris 77 hanya menganggarkan `Rp 50.000/entitas/bln` untuk operasional, dukungan, DAN pembaruan tabel harga referensi—sangat tipis bila harus mendampingi pengawas desa berusia 50+ tahun).

4. **Koreksi Unit Economics pada Kurs `Rp 18.400` & Tarif WA `Rp 510,60` (`Bagian 7` baris 71–81):**
   - Perhitungan internal dokumen konsisten (`Rp 652,80 ≈ Rp 653 + 12.800 + 25.000 + 50.000 = Rp 88.453`, margin `41,03%`).
   - Pada kurs aktual `Rp 18.400/USD` dan WA `+62` `Rp 510,60/pesan`: biaya AI naik tipis dari `Rp 653` menjadi `Rp 750,72` (`Flash-Lite`) atau `Rp 3.496` (`Gemini 2.5 Flash`); biaya WA naik dari `Rp 12.800` menjadi `Rp 20.424`; total COGS menjadi `Rp 96.174,72` (`Flash-Lite`), menyisakan laba kotor **`Rp 53.825,28` (Margin `35,88%`)**—atau **`34,05%`** dengan `Gemini 2.5 Flash`. Masih sehat secara variabel, **tetapi** `Rp 50.000/bln` untuk dukungan & pembaruan harga referensi berisiko membengkak di lapangan.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa 1 — AI & Rekayasa Sistem (STEI ITB):**
  Kombinasi VLM -> skema JSON ketat (Pydantic/Zod) -> verifikasi aritmetika `qty × harga` & hash duplikasi foto sangat tepat secara rekayasa. Kelemahan utamanya adalah **ketahanan pembacaan nota toko bangunan tulis tangan Indonesia** (kertas tipis karbon rangkap dua/tiga, tulisan dokter/kasir miring, coretan diskon, satuan lokal seperti *kubik, rit, zak, lonjor, ikat*) yang statusnya masih `[BELUM DIUJI]` (rencana 150 foto di baris 56). Selain itu, hash citra identik mudah diakali hanya dengan memotret nota yang sama dari sudut sedikit miring (perlu *perceptual hash* / kombinasi metadata nomor nota + tanggal + total + kemiripan item, bukan hash biner file mentah!).
- **Lensa 2 — HCI, Etika, Privasi UU PDP & Keselamatan:**
  Prinsip *anti-vonis* dan verifikasi ganda dua pengawas sudah baik secara etika. Namun ketergantungan pada *masking manual* di layar kecil untuk menyensor daftar upah HOK tidak ramah bagi pengguna non-teknis dan rawan bocor ke VLM luar negeri. Papan transparansi juga harus melindungi nama toko kecil jika masih berstatus *"Perlu Klarifikasi"* agar tidak menjadi pencemaran nama baik sebelum klarifikasi selesai.
- **Lensa 3 — Bisnis, Adopsi Lapangan & Unit Economics:**
  Segmen **BUMDes dan Koperasi Desa/Simpan Pinjam** jauh lebih siap secara adopsi dan otonomi kas operasional `Rp 150.000/bln` dibandingkan mengandalkan APBDes pos BPD yang sarat politisasi internal desa. Di BUMDes/Koperasi, bendahara dan pengawas berada dalam satu atap akuntabilitas usaha yang memang ingin laporan Rapat Anggota Tahunan (RAT) rapi dan cepat.
- **Lensa 4 — Ketahanan Demo Live 24 Jam ITB:**
  Demo *side-by-side* foto bon toko material yang tulisannya acak-acakan, lalu mesin Python otomatis menandai selisih kali `qty × harga = Rp 150.000` + mendeteksi 1 bon duplikat, lalu menerbitkan poster papan transparansi sangat meyakinkan di panggung. Strategi cache 5 skenario nota sudah solid.

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A)

1. **Q1:** *"Kalau Kepala Desa dan BPD sedang berkonflik atau ada mark-up, pelaksana anggaran tidak akan meminjamkan map nota atau mengekspor RAB Siskeudes ke BPD untuk difoto. Bagaimana TilikDana AI bekerja jika bendahara desa menolak memberikan nota?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Jujur akui bahwa sistem ini **bukan alat investigasi paksa/forensik** saat akses dokumen ditutup—jika itu terjadi, jalurnya adalah pengawasan resmi Inspektorat. Untuk adopsi awal, **target masuk utama digeser ke entitas kolektif yang kooperatif—seperti BUMDes, Koperasi Desa, atau panitia pembangunan swadaya/masjid/desa percontohan keterbukaan informasi**—di mana bendahara sendiri memakai sistem untuk mempercepat rekap LPJ dan menunjukkan akuntabilitas ke pengawas/anggota.
2. **Q2:** *"Bagaimana jika nota tulis tangan yang difoto adalah daftar upah harian pekerja (HOK) berisi NIK, nama warga, dan tanda tangan, lalu Bapak Darmawan lupa memburamkannya sebelum mengunggah? Bukankah data pribadi warga desa langsung bocor ke server AI asing?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Akui ini sebagai celah versi rancangan awal yang harus ditutup secara arsitektural: tambahkan **gerbang pilihan jenis dokumen wajib sebelum kamera/unggah (*"Ini Nota Toko Material" vs "Daftar Upah Pekerja"*)**—untuk dokumen daftar upah, antarmuka memaksa pemotongan kolom (*crop*) hanya pada angka jam/hari & nominal atau melarang pemrosesan cloud sebelum kotak sensor otomatis/manual diterapkan, serta sediakan mode **input ringkas lokal** tanpa mengirim lembar tanda tangan warga ke VLM cloud.
3. **Q3:** *"Di desa terpencil, harga semen memang bisa lebih mahal 20–30% karena ongkos langsir dan potongan pajak desa (PPN/PPh). Bukankah bendera 'Deviasi Harga +23%' Anda hanya akan memicu tuduhan dan ketegangan sosial palsu?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Itu masukan desain yang krusial: mesin aturan deterministik wajib memasukkan **parameter batas toleransi pajak (`PPN/PPh`) + biaya angkut per zona dusun** yang ditetapkan di awal proyek saat kalibrasi RAB, dan frasa UI tidak menampilkan persentase merah mencolok di papan publik sebelum tahap klarifikasi selesai (status pra-klarifikasi hanya tampil internal antara pengawas dan bendahara).

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)
1. **Perketat Alur Privasi Daftar Upah HOK:** Tambahkan langkah pemilahan jenis dokumen sebelum unggah dan *crop/masking* wajib di browser untuk kolom nama/NIK/tanda tangan sebelum payload dikirim ke backend/VLM, serta terapkan *perceptual hash* (`pHash`) + pemeriksaan kombinasi `(toko, tanggal, nominal)` untuk deteksi duplikasi nota yang difoto ulang.
2. **Sempurnakan Kalkulator Deviasi Deterministik:** Tambahkan komponen **PPN/PPh desa, ongkos kirim/langsir zona, dan konversi satuan/kemasan** ke aturan pembanding SHS agar tidak membanjiri pengawas dengan *false positive*.
3. **Reposisi GTM Tahap Awal & Normalisasi Unit Economics:** Utamakan **Koperasi & BUMDes / Program Pendampingan Desa** sebagai *early adopter* sebelum masuk ke APBDes BPD murni; mutakhirkan tabel `Bagian 7` ke kurs `Rp 18.400/USD` dan WA `Rp 510,60` (margin `35,88%`) serta tinjau kecukupan pos support `Rp 50.000/bln`.

---

## CI-03 — PantauFasum AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`**  
Meskipun tema keluhan jalan berlubang dan kabel menjuntai sangat relevan di Indonesia, **PantauFasum AI** menghadapi hambatan struktural berat di jalur B2G Pemda/Kelurahan yang panjang (dan tumpang tindih dengan aplikasi eksisting seperti JAKI, WargaKu, Sapawarga, serta SP4N-LAPOR! tanpa integrasi API nyata), disertai inkonsistensi internal antara klaim fitur (*deduplikasi visual*, *blur pelat nomor otomatis*) dengan arsitektur yang sebenarnya ditulis, serta hilangnya sumber data terbuka untuk peta kewenangan jalan.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **`[PASTI SALAH / INKONSISTEN DI DOKUMEN]` Kontradiksi Internal Klaim Fitur vs Arsitektur (`Bagian 1`, `Bagian 3`, `Bagian 5`, `Bagian 8`):**
   - **Deduplikasi "Spasial-Visual" yang Tidak Ada Komponen Visualnya:** `Bagian 1` baris 13 menyebut *"spatial-visual deduplication"*, `Bagian 3` baris 31 menyebut *"Pengelompokan spasial radius 30m + verifikasi kesamaan objek"*, dan `Bagian 8` baris 88 mengulang *"deduplikasi spasial-visual"*. Namun pada spesifikasi arsitektur deterministik dan probabilistik di `Bagian 5` baris 46 & 49, backend **hanya** melakukan *"jarak Haversine ≤ 30 meter dan kategori aset sama"*! Tidak ada penjelasan di `Bagian 5` tentang bagaimana kesamaan visual objek antar-sudut kamera dicek (apakah embedding citra, pHash, atau perbandingan VLM antar-foto), meski `Bagian 7` baris 73 menagih biaya *"deduplikasi/vektor tambahan Rp 0,50/laporan"*.
   - **Penyamaran Pelat Nomor "Otomatis" vs Kuas Manual:** Tabel `Bagian 3` baris 33 mengklaim *"Penyamaran wajah/pelat nomor otomatis di awal alur"*, tetapi `Bagian 5` baris 45 menyatakan bahwa modul visi browser hanya mendeteksi dan memburamkan **area wajah manusia**, sedangkan pelat nomor dan papan nama rumah memakai **"alat kuas cepat kepada warga"** (manual!). Klaim "otomatis" untuk pelat nomor di tabel perbandingan tidak sesuai dengan implementasinya.

2. **`[PERLU DICEK / HIPOTESIS RAPUH]` Jalan Buntu Siklus Pengadaan Pemda/Kelurahan & Duplikasi Portal Eksisting (`Bagian 6` baris 67, `Bagian 7` baris 71):**
   - Model pendapatan `Bagian 7` menargetkan **Kelurahan / Kecamatan / Pemda / Diskominfo** senilai **`Rp 300.000 / kelurahan / bulan`** (`Rp 3,6 juta/tahun`). Dalam praktik birokrasi Indonesia: (a) Kelurahan adalah perangkat daerah tingkat bawah yang umumnya tidak memiliki otonomi pengadaan SaaS mandiri di luar APBD Kota/Kabupaten (yang siklus pengusulannya memakan waktu 12–18 bulan, wajib masuk RKPD/SIPD, e-Katalog, serta kepatuhan SPBE/PSE); (b) Kota besar sudah memiliki kanal aduan mapan (JAKI, Sapawarga, WargaKu) dan secara nasional ada SP4N-LAPOR!.
   - Lebih parah lagi, `Bagian 6` baris 67 menyatakan integrasi ke portal Pemda/SP4N-LAPOR! hanyalah **SIMULASI ekspor PDF/teks salin-tempel**. Artinya Diskominfo tidak mendapat integrasi API ke sistem tiket dinas mereka—hanya mendapat tambahan pekerjaan menyalin PDF dari pihak ketiga. Tanpa bukti kebutuhan dari kelurahan atau dinas, adopsi B2G ini sangat rapuh.

3. **`[PERLU DICEK / HIPOTESIS RAPUH]` Sumber Data GeoJSON Kewenangan Jalan & Masalah GPS Urban Canyon + Brigading (`Bagian 5` baris 46, 49, 53, 55):**
   - `Bagian 5` baris 49 & 53 mengandalkan *"GeoJSON lokal"* untuk memisahkan `jalan_lingkungan_gang` (swadaya RT) vs `jalan_arteri` (Dinas Bina Marga). Dokumen tidak menjelaskan dari mana data vektor kepemilikan/status jalan (Jalan Nasional vs Provinsi vs Kota vs Gang RT) yang akurat dan mutakhir untuk seluruh Indonesia diperoleh—di lapangan, batas jalan lingkungan dan jalan kota sering tidak tersedia dalam GeoJSON publik standar OpenStreetMap.
   - Radius Haversine `≤ 30 meter` di permukiman gang padat Indonesia sangat rentan terhadap error GPS ponsel (`15–50 m` di celah bangunan/*urban canyon*): dua lubang di dua gang paralel yang berbeda 20 meter akan **salah digabung (*false merge*)**, sedangkan 1 lubang di tikungan dengan error GPS 35 m gagal tergabung.
   - Mitigasi spam `1 akun = 1 dukungan` (`Bagian 5` baris 55) bertabrakan dengan janji **privasi pseudonim tanpa verifikasi KTP/NIK** (`Bagian 3` & `5`): satu orang atau kelompok yang berkonflik dengan pengurus RT dapat membuat banyak akun PWA/nomor baru untuk membanjiri laporan palsu (*brigading*) atau menyamarkan sengketa pribadi sebagai "fasum".

4. **`[PASTI SALAH / INKONSISTEN]` Dampak Tarif WA `+62` & Relevansi Statistik Ombudsman 2024 (`Bagian 2` baris 16, `Bagian 7` baris 72–81):**
   - Hitungan internal `Bagian 7` konsisten (`Rp 1.206 + 76.800 + 30.000 + 75.000 = Rp 183.006`, margin `39,00%`). Namun pada kurs `Rp 18.400/USD` dan WA `+62` `Rp 510,60/pesan`: biaya WA melonjak dari `Rp 76.800` menjadi **`Rp 122.544`** (`53,53%` dari COGS), sehingga total COGS menjadi `Rp 228.930,90` (`Flash-Lite`) atau `Rp 233.512,50` (`Gemini 2.5 Flash`)—margin jatuh drastis dari `39,00%` ke **`23,69%`** (atau `22,16%`).
   - Pada `Bagian 2` baris 16, statistik `10.846 laporan masyarakat tahun 2024 (Ombudsman RI)` adalah total laporan maladministrasi **semua sektor layanan publik nasional** (pertanahan, kepegawaian, kepolisian, pendidikan, dll.), bukan data spesifik kerusakan jalan/tiang/drainase RT—sehingga hanya menjadi latar makro yang lemah untuk memvalidasi urgensi produk.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa 1 — AI & Rekayasa Sistem (STEI ITB):**
  Tanpa penjelasan mekanisme *visual similarity* yang konkret di `Bagian 5` dan tanpa sumber data GeoJSON status jalan yang terverifikasi, komponen "deduplikasi cerdas + rute kewenangan otomatis" terlihat lebih tipis secara teknis daripada klaim di ringkasan. Selain itu, deteksi pelat nomor tidak otomatis (masih kuas manual), dan belum ada anggaran latensi `p50/p95`.
- **Lensa 2 — HCI, Etika, Privasi UU PDP & Keselamatan:**
  Langkah *reject-by-default* pada sengketa tetangga dan peringatan menjauhi kabel listrik terkelupas di genangan air sangat baik. Namun, ketergantungan pada kuas manual pelat nomor sering terlewat oleh pelapor terburu-buru di pinggir jalan saat malam/hujan (mengirim foto kendaraan pribadi warga sekitar ke cloud VLM), dan beban moderasi "pengurus RW" (Bapak Agus) menjadi *single point of failure* bila laporan spam masuk atau bila RW enggan meneruskan keluhan yang mengkritik kinerja RT/RW sendiri.
- **Lensa 3 — Bisnis, Adopsi Lapangan & Unit Economics:**
  Penurunan margin ke `23,69%` karena biaya WA `Rp 510,60/pesan` ditambah tingginya friksi penjualan ke Pemda/Diskominfo membuat model bisnis saat ini rapuh. Tanpa integrasi ke ekosistem yang sudah punya anggaran operasional dan jalur tindak lanjut teknis (misal **CSR/kontrak pemeliharaan perusahaan utilitas seperti PLN/Telkom/PDAM atau pengelola kawasan/perumahan terpadu**), laporan hanya berhenti sebagai PDF di meja RW/kelurahan.
- **Lensa 4 — Ketahanan Demo Live 24 Jam ITB:**
  Demo penggabungan 2 foto dari sudut berbeda menjadi 1 tiket peta Leaflet mudah dipahami juri dan sangat visual. Namun juri STEI/Pemda akan langsung menanyakan: *"Jika dua lubang berjarak 15 meter di dua jalan paralel, mengapa Haversine 30m tidak salah menggabungkannya? Dan bagaimana dossier PDF ini masuk ke dinas tanpa diketik ulang?"*

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A)

1. **Q1:** *"Jakarta punya JAKI, Surabaya punya WargaKu, Jabar punya Sapawarga, dan nasional punya SP4N-LAPOR!. Aplikasi Anda tidak punya integrasi API ke portal tersebut (cuma ekspor PDF). Mengapa Diskominfo atau kelurahan mau membayar Rp 300.000/bulan?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Jangan membela diri dengan menyebut Pemda pasti mau bayar SaaS terpisah. Akui bahwa integrasi SP4N-LAPOR! memang tertutup bagi pihak ketiga, dan **ubah posisi PantauFasum AI dari "portal aduan baru" menjadi alat kerja internal tingkat RW/Karang Taruna/Pengurus Musrenbang dan *field-intake* CSR utilitas**, yang luaran utamanya adalah **paket usulan Musrenbang tahunan terdeduplikasi + papan kerja bakti swadaya RT** (sebelum masuk ke aplikasi dinas).
2. **Q2:** *"Anda mengklaim deduplikasi 'spasial-visual' dan penyamaran pelat nomor otomatis, tapi di Bagian 5 yang dijelaskan hanya Haversine 30m dan kuas manual pelat nomor. Bagaimana Anda membedakan dua kerusakan berbeda dalam radius 30m?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Luruskan klaim di `Bagian 1` dan `Bagian 3` agar seragam dengan kode yang dibangun: Haversine `≤ 30 m` + filter kategori aset adalah **penyaring kandidat pertama**, lalu tahap kedua menggunakan **perbandingan deskripsi/embedding atau konfirmasi cepat pelapor di peta ("Apakah ini masalah yang sama dengan laporan 12m di sebelah Anda?")**—menggunakan kecerdasan manusia pelapor di lokasi sebagai penentu penggabungan agar bebas *false merge*.
3. **Q3:** *"Dari mana Anda mendapatkan peta GeoJSON yang membedakan jalan lingkungan (swadaya RT), jalan kota (Bina Marga), dan jalan provinsi/nasional secara akurat?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Akui secara terbuka bahwa data GeoJSON status kewenangan jalan di Indonesia belum tersedia seragam di OpenStreetMap; oleh karena itu untuk pilot awal, batas jalan lingkungan vs jalan kota/arteri mengandalkan **tag `highway` OSM sebagai draf awal + kurasi manual 1 kali oleh pengurus RW/kelurahan saat onboarding wilayah**, bukan diklaim otomatis akurat sepenuhnya secara nasional.

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)
1. **Luruskan Inkonsistensi Dokumen:** Samakan `Bagian 1` & `Bagian 3` dengan `Bagian 5`—hapus kata *"otomatis"* untuk pelat nomor (atau tambahkan deteksi pelat nomor klien ringan jika benar dibangun), dan jelaskan secara eksplisit bagaimana tahap *visual confirmation* bekerja di samping Haversine 30m.
2. **Perombakan Model Bisnis & Kanal Pesan:** Kurangi ketergantungan pada APBD Kelurahan/Diskominfo; uji model **CSR utilitas (aset tiang/kabel/lampu jalan) / Dana Pengelolaan Lingkungan (IPL) perumahan & paguyuban RW**, serta hilangkan notifikasi WA berbayar berulang (ganti dengan tautan status web/QR di grup WA RT yang sudah ada) untuk memulihkan margin dari `23,69%` menjadi `>60%`.
3. **Sertakan Mekanisme Anti-Spam & Onboarding Peta Wilayah:** Tambahkan verifikasi keanggotaan warga RW (misal kode undangan RT/RW) untuk mencegah *brigading* akun palsu sambil tetap menyamarkan identitas ke publik, dan jelaskan alur kurasi manual peta kewenangan jalan saat onboarding RW.

---

## CI-04 — TaniKawal AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`**  
Memposisikan AI untuk koordinasi hamparan Poktan/P3A (bukan "dokter tanaman" individual) dan melarang peresepan pestisida kimia adalah keputusan HCAI yang sangat cerdas. Namun **TaniKawal AI** berisiko tinggi gagal di lapangan dan diuji keras oleh juri teknis maupun agroteknologi karena **kontradiksi arsitektur offline vs konfirmasi transkrip cloud**, **keterbatasan fisik kamera ponsel 2D tanpa makroskop untuk hama mikro (wereng 2–4 mm)**, **penggunaan model STT yang segera *sunset* (`whisper-1`) tanpa bukti WER dialek agraris**, serta **kolapsnya margin iuran petani ke `13,04%`** di bawah realitas politik air irigasi yang tidak bisa diselesaikan hanya oleh jadwal aplikasi.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **`[PASTI SALAH / INKONSISTEN DI DOKUMEN]` Kontradiksi Alur Offline Pematang Sawah vs Konfirmasi Transkrip Cloud (`Bagian 5` baris 44–46 vs baris 54):**
   - `Bagian 5` baris 44–46 menjelaskan skenario *offline-first*: petani merekam suara dan mengambil foto di pematang sawah tanpa sinyal -> disimpan di IndexedDB -> baru dikirim dan diproses oleh **STT/VLM cloud** setelah petani kembali ke dusun yang bersinyal.
   - Namun pada baris 54 (*Mode Kegagalan 2 — Salah Transkrip Istilah Dialek Pertanian*), mitigasinya berbunyi: *"Sistem memutar balik ringkasan teks sederhana atau pesan konfirmasi sebelum laporan masuk ke peta P3A"*.
   - **Ini mustahil berjalan serempak saat offline:** Jika STT berada di cloud, di pematang sawah tidak ada hasil transkrip yang bisa dikonfirmasi petani! Petani baru bisa mengonfirmasi *secara asinkron* nanti setelah mendapat sinyal di rumah (yang menambah satu putaran interaksi tertunda dan berisiko diabaikan petani), atau laporan masuk ke peta P3A dengan status *"Belum Dikonfirmasi Petani"*.

2. **`[PASTI PERLU MIGRASI / BELUM DIUJI]` Model STT Usang (`whisper-1` Sunset Feb 2027) & Akurasi Dialek Agraris dalam Angin Sawah (`Bagian 5` baris 56 & 58, `Bagian 7` baris 74):**
   - `Bagian 5` baris 58 menyebut `Whisper` dan `Bagian 7` baris 74 memakai tarif `$0,006 / menit` (`Rp 24 / klip 15 dtk` di kurs Rp 16rb). Menurut dokumen [05](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md#L55), `whisper-1` telah ***deprecated* per 26 Agustus 2026 dan dijadwalkan *sunset* 26 Februari 2027**, digantikan **`gpt-transcribe` (`$0,0045/menit`)**.
   - Lebih kritis lagi: tingkat kesalahan (*WER*) STT komersial terhadap istilah hama berbahasa daerah (Sunda, Jawa, Madura, dll. seperti *sundep, beluk, blas, walang sangit, wereng, gilir giring*) dengan latar suara angin sawah, gemericik air irigasi, atau mesin traktor **sama sekali belum diuji** (`[BELUM DIUJI]`).

3. **`[PERLU DICEK / HIPOTESIS RAPUH]` Batas Fisik Kamera 2D Tanpa Makroskop untuk Hama Kritis Padi (`Bagian 4` baris 38–39, `Bagian 5` baris 53):**
   - Hama padi paling merusak di Indonesia—terutama **Wereng Batang Coklat (WBC)**—berukuran sangat kecil (~2–4 mm), berwarna cokelat menyatu dengan pangkal batang padi yang gelap, lembap, dan dekat genangan air di bawah kanopi daun. Demikian pula kelompok telur penggerek batang ada di bawah selubung daun.
   - Menggunakan ponsel entry-level petani tanpa lensa makro tambahan di bawah silau matahari sawah akan membuat foto pangkal batang sering buram/gelap, sehingga jalur *Reject-by-Default* (`Bagian 4` baris 38) berpotensi menolak mayoritas unggahan petani dan membuat mereka kembali mengandalkan grup WA atau toko obat tani biasa.

4. **`[PASTI INKONSISTEN / KOLAPS MARGIN]` Unit Economics Iuran Petani Runtuh ke `13,04%` pada Tarif WA `+62` (`Bagian 7` baris 72–86):**
   - Hitungan internal dokumen konsisten (`Rp 2.598,40 ≈ 2.598 + 51.200 + 15.000 + 40.000 = Rp 108.798`, margin `32,00%`).
   - Pada kurs aktual **`Rp 18.400/USD`** dan tarif WA `+62` **`Rp 510,60/pesan`**:
     - Biaya WA (`160 × Rp 510,60`) melonjak menjadi **`Rp 81.696,00`** (`58,72%` dari COGS baru!).
     - Dengan migrasi ke `gpt-transcribe` (`$0,0045/mnt` -> `15 dtk = Rp 20,70/klip`) + `Flash-Lite` (`Rp 4,048/foto`), biaya AI = `647,68 + 1.656,00 + 132,48 = Rp 2.436,16` (jika tetap memakai `whisper-1`: `Rp 2.988,16`).
     - Total COGS menjadi **`Rp 139.132,16`** (`139.684,16` dengan `whisper-1`), menyisakan laba kotor hanya **`Rp 20.867,84` (Margin `13,04%`)**—dan merosot lagi menjadi **`11,23%`** jika VLM memakai `Gemini 2.5 Flash`!
   - Margin ~11–13% dari iuran Rp 4.000/petani/bulan nyaris mustahil menutup **biaya penagihan iuran mikro**, fluktuasi musim bera (ketika sawah tidak ditanami dan petani menolak membayar), serta biaya koordinasi fisik dengan PPL/POPT (`Rp 40.000/bln` sangat kecil jika harus melayani eskalasi aktif).

5. **`[PERLU DICEK / HIPOTESIS RAPUH]` Realitas Sosial-Politik Konflik Air P3A & Kerapuhan IndexedDB (`Bagian 3` baris 33, `Bagian 5` baris 44 & 55):**
   - Konflik air irigasi tersier saat kemarau sering bukan disebabkan ketidaktahuan fase tanam, melainkan posisi fisik petak hulu yang dekat pintu air, praktik pembukaan/pembobolan pintu air di malam hari, serta jadwal tanam yang tidak serempak. Foto fase tanam juga mudah dimanipulasi (memotret petak tetangga yang sedang bunting).
   - Pada sisi rekayasa klien, mengandalkan **IndexedDB browser PWA** di Android entry-level RAM 2–3 GB rentan terhadap *automatic storage eviction* oleh OS saat memori internal ponsel petani penuh oleh video/foto WhatsApp, dan dokumen tidak menjelaskan mekanisme *conflict resolution* bila dua petani mengedit status blok yang sama saat offline.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa 1 — AI & Rekayasa Sistem (STEI ITB):**
  Konsep *offline store-and-forward* tepat untuk daerah sinyal lemah, tetapi arsitekturnya belum matang di tiga titik: (1) pemutaran konfirmasi transkrip tidak bisa terjadi di lokasi offline jika STT ada di cloud; (2) belum ada spesifikasi strategi `navigator.storage.persist()` atau penanganan *conflict resolution* sinkronisasi; (3) belum ada metrik latensi sinkronisasi maupun bukti performa STT dialek Sunda/Jawa pada `gpt-transcribe`.
- **Lensa 2 — HCI, Etika, Privasi UU PDP & Keselamatan:**
  Larangan mutlak meresepkan pestisida kimia (*anti-pesticide-hallucination*) dan eskalasi wajib ke PPL/POPT adalah standar keselamatan ekologi-pangan yang sangat terpuji. Privasi lokasi rumah juga dijaga dengan membatasi koordinat pada blok sawah umum. Namun di sisi HCI, jika kamera terlalu sering menolak foto karena silau atau wereng terlalu kecil, petani akan menganggap aplikasi "rusak".
- **Lensa 3 — Bisnis, Adopsi Lapangan & Unit Economics:**
  Model iuran Rp 4.000/petani/bln secara finansial tumbang saat biaya WA menyedot 58,72% COGS (margin `13,04%`) dan biaya penagihan kas P3A di luar musim tanam tinggi. Satu-satunya jalan bisnis yang masuk akal adalah **B2G subsidi Dinas Pertanian / Dana Desa ketahanan pangan** yang dikombinasikan dengan pengurangan drastis pesan WA Utility (misal ringkasan mingguan ke ketua Poktan/Ulu-ulu saja, bukan broadcast ke seluruh 40 petani).
- **Lensa 4 — Ketahanan Demo Live 24 Jam ITB:**
  Demo mematikan Wi-Fi di panggung (*mode pesawat*) untuk membuktikan antrean IndexedDB lalu menyalakannya kembali sangat menarik secara rekayasa. Namun, juri agronomi atau penguji kritis bisa mematahkan klaim foto hama dengan menanyakan: *"Coba foto hama berukuran 3 mm di pangkal batang gelap dari jarak 20 cm—apakah VLM Anda benar-benar bisa membedakannya dari lumpur?"*

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A)

1. **Q1:** *"Bagaimana sistem Anda memutar balik konfirmasi teks hasil transkrip kepada petani di pematang sawah agar tidak salah istilah dialek (Bagian 5 Mitigasi 2), jika saat offline di sawah STT-nya belum berjalan dan baru dipanggil di cloud setelah petani sampai di dusun?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Akui ketidaksinkronan dua kalimat di dokumen tersebut dan perbaiki alurnya: di pematang sawah (offline), sistem **menyimpan rekaman suara asli + menagih tag blok & ikon gejala sederhana (1 ketuk)** tanpa bergantung pada transkrip; setelah sinkronisasi cloud di dusun, barulah **notifikasi konfirmasi ringkas dikirim asinkron ke petani/PPL**, dan rekaman suara asli tetap tersedia untuk diputar langsung oleh PPL bila transkrip dialek meragukan.
2. **Q2:** *"Wereng batang coklat ukurannya hanya 2–4 mm di pangkal batang dekat air. Bagaimana kamera ponsel murah petani tanpa lensa makro bisa mendeteksinya?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Tegaskan batas kemampuan visi 2D: **TaniKawal AI tidak mengklaim mampu mengidentifikasi serangga mikroskopis 2 mm**. Fokus visual adalah **gejala makroskopis satu hamparan** (seperti *hopperburn*/menguning mengering melingkar pada rumpun padi, gejala *sundep*/pucuk mati, bercak daun blas, dan fase tumbuh/ketinggian air petak), sedangkan konfirmasi spesies hama di pangkal batang tetap dilakukan melalui **pemeriksaan fisik langsung di lapangan (metode *tepak/ketuk batang*)** oleh petani bersama PPL.
3. **Q3:** *"Dengan tarif WhatsApp Indonesia Rp 510,60/pesan, margin Anda tinggal 13%. Belum lagi menagih iuran Rp 4.000 ke 40 petani saat musim bera/gagal panen. Siapa yang sebenarnya bisa membayar platform ini?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Hapus broadcast WA Utility ke 40 petani tiap minggu—kirim notifikasi WA berbayar **hanya ke 2–3 pengurus kunci (Ketua Poktan, Ulu-ulu, PPL)** untuk diteruskan ke grup WA Poktan yang sudah ada (memangkas biaya WA dari `Rp 81.696` menjadi `~Rp 6.127`, memulihkan margin ke `~60%` sebelum CAC), dan posisikan **Program Ketahanan Pangan Dana Desa / Dinas Pertanian** (bukan iuran tunai bulanan petani individu) sebagai sumber dana utama.

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)
1. **Perbaiki Alur Offline-to-Async & Ketahanan Penyimpanan:** Selesaikan kontradiksi konfirmasi transkrip offline di `Bagian 5`; tambahkan `Persistent Storage` API, *idempotency key* untuk antrean sinkronisasi, dan putar-ulang audio mentah sebagai bukti utama PPL ketika STT ragu pada dialek daerah.
2. **Batasi Klaim Visi ke Gejala Makroskopis Hamparan:** Revisi `Bagian 1`, `Bagian 4`, dan `Bagian 5` agar tegas menyatakan kamera memantau **gejala kerusakan makroskopis rumpun/daun dan tinggi air pintu irigasi**, bukan identifikasi serangga mikro 2–4 mm; tambahkan uji awal WER pada 20–30 klip suara istilah pertanian Sunda/Jawa sebelum Preliminary.
3. **Migrasi Model & Pangkas Biaya WA:** Ganti `whisper-1` ke **`gpt-transcribe` (`$0,0045/mnt`)**, hitung ulang `Bagian 7` pada kurs `Rp 18.400/USD` dan WA `Rp 510,60`, serta ubah penerima WA berbayar ke **koordinator Poktan/Ulu-ulu/PPL saja** (atau aplikasi/grup WA eksisting) dan arahkan monetisasi ke **anggaran ketahanan pangan Desa / Dinas Pertanian**.

---

## CI-05 — DapurGotong AI

### 1) Putusan Kualitatif Penguji
**Putusan:** **`Berisiko Tinggi (Perlu Perombakan / Bukti Awal Berat)`**  
Secara empati sosial dan narasi demo panggung (mengubah papan tulis coretan stok + suara relawan menjadi pencocokan surplus–defisit 2 posko untuk kebutuhan rentan), **DapurGotong AI** sangat menyentuh realitas 48 jam pertama krisis lokal di Indonesia. Namun di balik narasi kuat tersebut tersembunyi **empat cacat kritis**: kontradiksi antara klaim kesiapan *offline* di zona bencana dengan arsitektur input unggulan yang bergantung pada AI cloud, model monetisasi episodik yang ambigu dan tergerus biaya WA (`71,81%` COGS -> margin jatuh ke `17,04%`), celah privasi data medis/identitas pengungsi di dalam rekaman suara spontan, serta kurangnya pagar standar gizi darurat bayi/anak (PMBA) dan inkonsistensi sitasi BNPB 2024.

### 2) Cacat Fatal / Kritis (Showstoppers) & Temuan Spesifik

1. **`[PASTI INKONSISTEN / RAPUH ARSITEKTUR]` Ketergantungan Cloud AI vs Kondisi Internet Padam di Lokasi Bencana (`Bagian 5` baris 45 & 54):**
   - `Bagian 2` & `Bagian 3` menegaskan bahwa alasan utama produk ini dibutuhkan adalah **tangan relawan basah/kotor memasak di posko** sehingga tidak sempat mengetik tabel manual—solusinya adalah input suara + foto papan tulis.
   - Namun pada `Bagian 5` baris 45, VLM dan STT berjalan di **API cloud pihak ketiga**. Lalu pada baris 54 (*Mode Kegagalan 2 — Koneksi Internet Padam di Area Lokasi Bencana*), solusinya hanya menyimpan inventaris lokal di SQLite/IndexedDB untuk *"pencatatan masuk-keluar dapur tetap jalan saat luring"*.
   - **Cacatnya:** Ketika sinyal mati di lokasi kebakaran/gempa/longsor, **seluruh fitur AI bebas-tangan (baca papan stok & transkripsi suara) langsung lumpuh**—relawan dipaksa mengetik form manual di layar ponsel dengan tangan basah dan panik, yang persis mengembalikan beban kerja *status quo*!

2. **`[PERLU DICEK / HIPOTESIS RAPUH + PASTI DISTORSI MARGIN]` Model Monetisasi Episodik Ambigu & Erosi Margin oleh WA (`Bagian 7` baris 71–85):**
   - `Bagian 7` baris 71 menyebut harga **`Rp 600.000 / aktivasi atau klaster siaga`** `[HIPOTESIS]`. Frasa *"atau"* ini memicu dua jebakan bisnis sekaligus:
     - Jika skemanya **paket siaga tahunan per klaster BPBD/PMI (`Rp 600rb/tahun`)** dan dalam 1 tahun terjadi **3 kejadian krisis lokal**, COGS 3 aktivasi mencapai `3 × Rp 497.736,68 = Rp 1.493.210` -> **defisit hampir Rp 900 ribu per klaster**.
     - Jika skemanya **dibayar per aktivasi (`Rp 600rb` tiap ada bencana)**, tidak realistis mengharapkan BPBD atau LAZ memproses administrasi pembelian dan pencairan dana B2G dalam **48 jam pertama kejadian mendadak** sebelum posko bisa memakai sistem!
   - Ditambah lagi, pada kurs aktual **`Rp 18.400/USD`** dan tarif WA `+62` **`Rp 510,60/pesan`**, biaya 700 pesan broadcast WA melonjak dari `Rp 224.000` menjadi **`Rp 357.420,00`** (**`71,81%` dari total COGS**). Total COGS per aktivasi (memakai `gpt-transcribe` + `Flash-Lite`) naik dari `Rp 364.523` menjadi **`Rp 497.736,68`** (`Rp 498.771,68` dengan `whisper-1` yang akan *sunset*, atau `Rp 505.819,80` dengan `Gemini 2.5 Flash`), sehingga **margin kotor operasional runtuh dari `39,25%` menjadi `17,04%`** (`15,70%` di `Gemini 2.5 Flash`)—sebelum CAC, pelatihan relawan prabencana, dan biaya siaga tahunan saat tidak ada bencana!

3. **`[PASTI BERISIKO / DATA FLOW & KESELAMATAN]` Kebocoran Data Spesifik Pengungsi Lewat Rekaman Suara Spontan & Celah Gizi Darurat (`Bagian 4` baris 38, `Bagian 5` baris 45–51):**
   - `Bagian 5` baris 51 menyatakan platform *"tidak pernah mengumpulkan atau menampilkan daftar nama, NIK, atau rekam medis individu pengungsi"*. Namun di lapangan posko yang kacau, relawan yang merekam suara bebas (*hands-free*, baris 44) berpotensi besar mengucapkan kalimat seperti *"Butuh popok dewasa dan bubur saring untuk Pak Budi di tenda RT 02 yang baru kena stroke/diare"* — informasi nama dan kondisi kesehatan (**data pribadi spesifik Pasal 4 ayat (2) UU PDP No. 27/2022**) tersebut **otomatis keluar menuju API STT/LLM luar negeri** tanpa saringan pra-kirim!
   - Pada sisi **keselamatan pangan kelompok rentan**, kendali kesegaran makanan matang memang sudah diserahkan ke manusia (`Bagian 4` baris 38), namun kalkulator porsi rentan (`Bagian 1` & `Bagian 3` baris 31) menyebut kebutuhan **susu, bubur bayi/MPASI, dan lansia diet lunak** hanya berdasar jumlah jiwa tanpa pagar standar darurat **PMBA (Pemberian Makan Bayi dan Anak dalam Situasi Bencana — Kemenkes/UNICEF/WHO)**, seperti larangan memicu distribusi susu formula sembarangan di posko darurat yang minim air bersih/sterilisasi botol (risiko diare fatal pada bayi) serta pelacakan tanggal kedaluwarsa & alergen pada bahan pangan donasi.

4. **`[PASTI SALAH / INKONSISTEN SITASI]` Kekosongan Angka Pembanding pada Sitasi BNPB 2024 (`Bagian 2` baris 16):**
   - Baris 16 menulis banjir tercatat `1.088 kejadian pada 2024 menurut BNPB [TERVERIFIKASI: Geoportal DIBI BNPB, 2024]`, lalu mengklaim banjir *"mendominasi lebih dari separuh kejadian bencana"* dan *"hampir separuh sisanya adalah bencana non-banjir dan krisis lokal... [TERVERIFIKASI secara proporsi pelengkap data BNPB 2024]"*.
   - **Pelanggaran `AGENT.md` Seksi 2:** Angka **total kejadian bencana Indonesia tahun 2024** tidak pernah dicantumkan di teks maupun di `06_ide_community_impact.md`, sehingga proporsi *"lebih dari separuh"* dan *"hampir separuh sisanya"* tidak bisa diverifikasi secara aritmetis dari dokumen yang disajikan! Selain itu, kebakaran permukiman padat perkotaan (yang dicontohkan di baris 16 & 25) umumnya dicatat sebagai insiden Damkar daerah, bukan bencana alam DIBI BNPB—sehingga mencampurnya ke dalam proporsi statistik DIBI BNPB berpotensi mencampur dua definisi sumber data berbeda.

### 3) Stress-Test 4 Lensa Penguji Hackvidia 11.0 ITB

- **Lensa 1 — AI & Rekayasa Sistem (STEI ITB):**
  Ide *matching* surplus–defisit antar-posko radius `≤ 3 km` dan konfirmasi satuan ambigu (`"5 kg atau 5 karung?"`) sangat rapi secara deterministik. Namun ketergantungan penuh input bebas-tangan (VLM + STT) pada API cloud adalah *single point of failure* saat jaringan padam di lokasi bencana, dan akurasi STT pada suara bising dapur (wajan mendesis, teriakan relawan) + tarif `whisper-1` yang akan *sunset* belum diuji maupun dimigrasi.
- **Lensa 2 — HCI, Etika, Privasi UU PDP & Keselamatan:**
  Di 48 jam pertama kebakaran atau longsor, relawan berada di bawah tekanan emosional tinggi; meminta mereka menulis stok rapi di papan tulis lalu mengetuk konfirmasi satuan berulang kali bisa gagal bila belum dilatihkan prabencana. Selain itu, wajib ada peringatan audio/UI agar relawan **tidak menyebut nama atau riwayat sakit pengungsi** dalam pesan suara, serta pagar standar gizi darurat bayi (PMBA) dan pencatatan tanggal kedaluwarsa bahan donasi.
- **Lensa 3 — Bisnis, Adopsi Lapangan & Unit Economics:**
  Model bisnis episodik masih rapuh secara arus kas dan kontrak: BPBD tidak mungkin membeli paket `Rp 600rb` di tengah jam darurat, sementara paket siaga tahunan `Rp 600rb` akan defisit jika satu kabupaten mengalami lebih dari 1 bencana dalam setahun akibat biaya broadcast WA `Rp 357.420/aktivasi` (`71,81%` COGS). Solusi paling sehat adalah **kontrak langganan siaga tahunan bertingkat B2G/NGO (dengan kuota aktivasi terukur)** sekaligus **menghapus broadcast WA berbayar ke 100 donatur**—ganti dengan tautan QR/halaman web publik yang dibagikan relawan ke grup WA warga secara gratis.
- **Lensa 4 — Ketahanan Demo Live 24 Jam ITB:**
  Secara panggung, memotret papan tulis coretan stok dapur + merekam suara 10 detik lalu melihat Posko A dan Posko B saling bertukar surplus gas vs mi instan sangat kuat secara emosional dan rasional. Namun jika juri meminta simulasi *"Sinyal BTS putus di lokasi gempa"*, mode offline saat ini memaksa presenter kembali mengetik manual, sehingga kehilangan daya tarik utama *hands-free*.

### 4) 3 Pertanyaan Pembunuh Juri (Killer Q&A)

1. **Q1:** *"Jika gempa atau kebakaran memutus BTS dan listrik di sekitar lokasi posko, VLM dan STT Anda yang berjalan di cloud tidak bisa dipakai. Bukankah di saat paling darurat itu relawan Anda terpaksa kembali mengetik manual di layar HP dengan tangan basah?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Akui keterbatasan ini secara terbuka: pada arsitektur saat ini, VLM/STT memang membutuhkan koneksi internet saat pengiriman. Untuk menutup celah tersebut, rencanakan **dua mitigasi operasional**: (a) di perangkat koordinator offline, sediakan **mode tombol gambar/ikon bahan pokok 1-ketuk berukuran besar + rekaman audio lokal yang disimpan di antrean offline** untuk diproses STT otomatis begitu relawan kurir (seperti Dimas yang mengantar barang naik motor keluar zona *blank spot*) masuk ke area bersinyal; (b) sediakan papan QR lokal untuk posko berdekatan via Wi-Fi *hotspot* lokal jika perlu.
2. **Q2:** *"Apakah BPBD atau PMI benar-benar bisa mencairkan biaya Rp 600.000 per aktivasi dalam 48 jam pertama saat bencana terjadi? Dan kalau paketnya tahunan, bagaimana jika terjadi 4 bencana dalam setahun sementara biaya WA Anda saja sudah Rp 357 ribu per kejadian?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** Jujur akui bahwa pembayaran per-kejadian di jam krisis tidak realistis bagi birokrasi B2G, dan broadcast WA Utility ke 100 donatur tidak ekonomis (`71,81%` COGS). Oleh karena itu, model harus direstrukturisasi menjadi **lisensi siaga tahunan B2G/NGO/CSR berbasis kuota aktivasi (misal paket siaga + 2–3 aktivasi/tahun)** DAN **menghapus broadcast WA berbayar ke 100 donatur**—diganti halaman web/QR kebutuhan darurat yang disebar organik lewat status/grup WA relawan, sehingga COGS per aktivasi turun dari `Rp 497.737` menjadi **`~Rp 140.317`**.
3. **Q3:** *"Di tengah kepanikan posko, relawan pasti menyebut nama pengungsi dan sakitnya dalam pesan suara. Bagaimana Anda menjamin tidak melanggar UU PDP saat suara itu dikirim ke API asing? Dan bagaimana mencegah distribusi susu formula sembarangan untuk bayi di pengungsian?"*
   - **Strategi Jawaban Jujur Berbasis Bukti:** (1) Secara privasi, antarmuka perekam suara wajib memberi pengingat 1 baris (*"Sebut jumlah & jenis barang saja — jangan sebut nama/penyakit warga"*), menerapkan persetujuan relawan + Pasal 56 UU PDP, serta tidak menyimpan audio mentah setelah dikonfirmasi (berlaku penghapusan segera setelah ekstraksi JSON disetujui koordinator); (2) Secara keselamatan pangan bayi, kalkulator kebutuhan rentan wajib dikunci dengan **panduan PMBA darurat** (tidak otomatis merekomendasikan donasi susu formula bebas tanpa pendampingan tenaga kesehatan/konselor laktasi posko, memprioritaskan MPASI siap olah bergizi dan air minum bersih).

### 5) Daftar Perbaikan Wajib yang Dapat Dilaksanakan (Actionable Fixes)
1. **Perbaiki Sitasi BNPB 2024 & Label Epistemik (`Bagian 2` baris 16):** Cantumkan angka total kejadian bencana BNPB 2024 secara terverifikasi jika ingin menyebut proporsi "lebih dari separuh", atau turunkan klaim proporsi tersebut menjadi estimasi kualitatif tanpa mencampurkan data kebakaran perkotaan Damkar ke dalam proporsi DIBI BNPB.
2. **Restrukturisasi Model Bisnis & Hapus Broadcast WA Berbayar:** Ubah harga ambigu `Rp 600.000 / aktivasi atau klaster siaga` menjadi **kontrak siaga tahunan terukur** (terpisah dari biaya aktivasi tambahan), ganti `whisper-1` ke **`gpt-transcribe`**, hitung ulang dengan kurs `Rp 18.400` & WA `Rp 510,60`, dan alihkan distribusi daftar kebutuhan donatur dari 700 WA Utility berbayar ke **tautan web/QR publik + notifikasi WA terbatas ke 3–5 koordinator saja**.
3. **Tambahkan Antarmuka Offline Ikon 1-Ketuk, Guardrail PII Suara, & Pagar PMBA:** Rancang antarmuka *fallback* luring tanpa ketik (ikon besar bahan pokok + *voice queue* sinkron saat kurir berpindah ke titik bersinyal), tambahkan peringatan anti-PII sebelum rekam suara, serta sematkan aturan wajib **PMBA & input tanggal kedaluwarsa** untuk kategori makanan bayi dan lansia.
