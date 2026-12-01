# CI-04 — TaniKawal AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Community Impact

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Community Impact  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Community Impact](file:///d:/projects_vsssl/ARKAVIDIA/plan2/06_ide_community_impact.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TaniKawal AI**
- **Tagline:** *Kopilot Observasi Hama Lintas-Petak & Penjadwalan Gilir Irigasi Berbasis Kelompok Tani (Poktan/P3A)*
- **Ringkasan:** **TaniKawal AI** adalah sistem koordinasi lapangan bagi Kelompok Tani (Poktan) dan Perkumpulan Petani Pemakai Air (P3A) dalam satu hamparan irigasi untuk mendeteksi dini penyebaran hama antar-petak sawah dan menyusun usulan jadwal gilir air secara transparan. Petani cukup mengirim foto gejala tanaman (atau kondisi pintu air tersier) beserta catatan suara singkat dalam bahasa daerah/Indonesia melalui antarmuka ringan; VLM melakukan triase awal gejala yang terlihat dan menerjemahkan catatan suara menjadi status blok petak. Berbeda dari aplikasi "dokter tanaman" individual yang langsung menyarankan pestisida kimia, **TaniKawal AI** menerapkan **Reject-by-Default dan eskalasi wajib ke Penyuluh Pertanian Lapangan (PPL) / Pengamat Organisme Pengganggu Tumbuhan (POPT)** bila gejala meragukan, memetakan peta panas sebaran hama ke tetangga blok sawah, dan menghasilkan usulan jadwal gilir irigasi berbasis fase tumbuh tanaman yang baru sah setelah disepakati oleh Ulu-ulu/ketua P3A.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Pertanian tanaman pangan rakyat di Indonesia sebagian besar dikelola dalam petak-petak lahan sempit yang terhubung oleh jaringan irigasi tersier bersama dan dikoordinasikan oleh **Kelompok Tani (Poktan)** serta **Perkumpulan Petani Pemakai Air (P3A)** `[HIPOTESIS]`. Di lapangan, kegagalan panen atau penurunan hasil akibat serangan organisme pengganggu tumbuhan (seperti wereng batang coklat, penggerek batang, atau blas) dan ketegangan pembagian air saat musim kemarau merupakan persoalan kolektif satu hamparan sawah, bukan masalah satu petani saja.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa serangan hama atau kekeringan lokal sering terlambat ditangani hingga merugikan satu hamparan Poktan?* Karena laporan kondisi petak sawah tidak pernah terkumpul dalam satu gambaran hamparan waktu-nyata, dan pembagian air irigasi sering menimbulkan saling curiga antar-petani hulu dan hilir.
  2. *Mengapa petani tidak cepat berbagi informasi serangan hama atau kondisi air kepada tetangga blok dan penyuluh (PPL/POPT)?* Karena rasio jangkauan PPL/POPT terhadap jumlah desa sangat terbatas sehingga kunjungan fisik jarang serentak, sementara petani sungkan atau sibuk mengetik laporan panjang di grup obrolan.
  3. *Mengapa aplikasi deteksi penyakit tanaman individual yang sudah banyak ada di pasar gagal diadopsi petani kecil?* Karena aplikasi tersebut menganggap petani sebagai individu terisolasi, tidak mempertimbangkan keterbatasan jaringan di pematang sawah, dan sering menebak nama penyakit disertai anjuran merek pestisida tanpa memahami dinamika hama satu hamparan.
  4. *Mengapa pembagian gilir air di P3A sering memicu konflik saat debit menyusut?* Karena Ulu-ulu (petugas pengatur air desa) kesulitan membuktikan secara objektif blok mana yang tanamannya sedang pada fase kritis butuh air (misal fase bunting/pembungaan) dibanding blok yang sudah mendekati panen atau belum olah tanah.
  5. *Akar Masalah Sistemik:* Ketiadaan sistem informasi partisipatif berfriksi rendah (foto + suara lokal + offline-first) yang menghubungkan observasi petak petani ke musyawarah P3A dan validasi ahli PPL/POPT `[HIPOTESIS]`.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Petugas Air / Ketua P3A):** *Bapak Slamet (54 tahun, Ulu-ulu / Ketua P3A Hamparan Tani Makmur — Persona Hipotesis)*, bertugas membagi giliran bukaan pintu air tersier untuk 35–45 petani di blok hulu, tengah, dan hilir; sering menghadapi protes petani hilir saat kemarau karena tidak ada catatan transparan fase tanam tiap blok.
- **Persona Hipotesis 2 (Petani Anggota Poktan & PPL):** *Kang Ujang (41 tahun, petani padi lahan 0,4 ha — Persona Hipotesis)* dan *Ibu Sari (33 tahun, PPL Kecamatan — Persona Hipotesis)* yang butuh triase awal laporan lapangan agar kunjungan penyuluh bisa diprioritaskan ke blok yang paling berisiko menyebar.

| Dimensi Evaluasi | Grup WA Poktan & Papan Tulis Balai (*Status Quo* Non-AI) | Aplikasi Deteksi Penyakit Daun Individual (misal Plantix/sejenis) | Stasiun Cuaca/Kelembaban IoT Lahan | **TaniKawal AI** (Koordinasi Poktan & P3A) |
|---|---|---|---|---|
| **Perspektif Solusi** | Musyawarah tatap muka saat rapat kelompok; lambat merespons perubahan mingguan `[HIPOTESIS]`. | Individual per satu tanaman; tidak melihat tetangga blok sawah. | Mengukur mikroklimat di 1 titik; tidak mendeteksi hama biologis atau fase tanaman tiap blok. | **Kolektif satu hamparan irigasi** (peta blok hama + fase tumbuh air P3A) `[TARGET]`. |
| **Keselamatan Rekomendasi Pestisida** | Mengandalkan toko tani atau PPL jika sempat datang. | Berisiko menyarankan obat kimia berdasarkan tebakan foto 1 daun yang buram. | Tidak relevan. | **Dilarang meresepkan dosis pestisida kimia**; wajib eskalasi validasi ke PPL/POPT untuk tindakan pengendalian terpadu (PHT) `[TARGET]`. |
| **Ketahanan Sinyal Pematang Sawah** | Pesan tertunda atau gagal kirim tanpa penanda blok terstruktur. | Umumnya butuh koneksi stabil untuk unggah foto resolusi penuh. | Butuh konektivitas LoRa/GSM + perawatan baterai/sensor dari pencurian/hama tikus. | **Offline-first store-and-forward** di PWA (simpan lokal di pematang, sinkron otomatis saat masuk sinyal dusun) `[TARGET]`. |
| **Penyelesaian Konflik Air P3A** | Bergantung daya ingat & negosiasi lisan Ulu-ulu. | Tidak ada fitur manajemen irigasi kelompok. | Memberi angka kelembaban di 1 titik, bukan jadwal gilir antar-petak. | Usulan jadwal gilir deterministik berdasar fase tanaman terkonfirmasi, disahkan lewat musyawarah P3A `[TARGET]`. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi transkripsi laporan suara petani berbahasa daerah/Indonesia, pembacaan indikasi gejala visual awal, dan agregasi data blok sawah. Namun **keputusan penyemprotan massal/gerakan pengendalian hama tetap milik PPL/POPT, dan pengesahan jadwal buka-tutup pintu air tetap milik Ulu-ulu dan musyawarah P3A**.
- **Human-in-the-Loop & Reject-by-Default (Keselamatan Pangan & Ekologi):**
  - Jika foto daun/batang padi terlalu jauh, silau matahari, atau berembun, sistem **menolak mendiagnosis** (*reject-by-default*) dengan pesan sederhana: *"Foto terlalu silau/jauh. Dekatkan kamera ke pangkal batang atau bagian bawah daun."*
  - Sistem **tidak menyajikan tingkat keyakinan model sebagai kepastian** dan **tidak boleh menuliskan resep takaran pestisida kimia**. Output hanya berupa *Kandidat Pengamatan Visual* (misal *"Kemungkinan gejala serangan pengisap batang/wereng atau kekurangan hara — Diteruskan ke antrean verifikasi PPL Ibu Sari"*).
- **Bukan Pengganti Penyuluh Pertanian:** Posisi sistem adalah meringankan triase awal PPL dan menumbuhkan kewaspadaan dini antar-petani satu hamparan.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat (Mode Pematang Sawah Offline-First):** Petani mengambil foto gejala tanaman/pintu air dan merekam pesan suara singkat (5–20 detik) melalui PWA; jika sinyal seluler lemah/hilang, data diantrekan terenkripsi lokal di IndexedDB browser.
  2. **Titik Pemrosesan Pertama Saat Sinkronisasi:** Saat ponsel mendapat sinyal, paket foto terkompresi & audio diunggah via HTTPS/TLS ke **backend server sendiri** terlebih dahulu.
  3. **Pengolahan Audio & Visual di Cloud:** Backend meneruskan audio ke API Speech-to-Text (STT) dan foto ke API VLM pihak ketiga untuk menghasilkan JSON laporan terstruktur (blok sawah, fase tanam, indikasi visual gejala). **Kejujuran Teknis:** Audio suara petani dan foto sawah **keluar dari perangkat menuju server backend dan penyedia API STT/VLM cloud**; tidak ada klaim transkripsi *on-device* karena model STT dialek daerah yang akurat terlalu berat untuk ponsel entry-level petani saat ini.
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (STT + VLM):* Menranskrip ucapan petani (termasuk istilah lokal seperti *sundep, blas, walang sangit, gilir air*) dan memetakan gejala visual ke daftar kategori observasi lapangan.
  - *Deterministik (Mesin Aturan P3A & Peringatan Hamparan):* Jika ≥ 2 blok bersebelahan melaporkan gejala kelompok hama menular dalam jendela 72 jam, sistem memicu peringatan kewaspadaan hamparan ke anggota Poktan & antrean prioritas PPL; serta menghitung **Skor Prioritas Gilir Irigasi** secara deterministik berdasarkan fase tumbuh terkonfirmasi (misal fase generatif/primordial berbobot lebih tinggi dari fase persiapan lahan) tanpa melibatkan LLM.
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: pengumpulan koordinat dibatasi pada identitas **blok/petak irigasi umum** (bukan koordinat rumah tinggal pribadi petani), persetujuan (*consent*) diperoleh dari petani anggota saat bergabung di Poktan digital termasuk pemberitahuan pemrosesan suara/gambar oleh penyedia API luar negeri (kewajiban transfer lintas negara Pasal 56 UU PDP), dan rekaman audio mentah dijadwalkan hapus dalam 7 hari setelah teks terverifikasi (bukan *zero retention* karena log observasi hamparan dan histori jadwal irigasi disimpan lintas musim tanam).
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Kenal Gejala Antara Defisiensi Hara vs Virus/Hama:* Daun menguning akibat kurang nitrogen mirip gejala virus tungro -> Mitigasi: Sistem tidak menyimpulkan diagnosis tunggal; menandai keduanya sebagai *Kandidat* dan mewajibkan pengecekan fisik pangkal batang/hama oleh petani/PPL.
  - *Mode Kegagalan 2 — Salah Transkrip Istilah Dialek Pertanian:* Kata bahasa Sunda/Jawa petani salah ditranskrip -> Mitigasi: Sistem memutar balik ringkasan teks sederhana atau pesan konfirmasi sebelum laporan masuk ke peta P3A.
  - *Mode Kegagalan 3 — Manipulasi Fase Tanam demi Prioritas Air:* Petani mengklaim fase tanamnya kritis padahal baru tanam -> Mitigasi: Jadwal tetap wajib diverifikasi foto petak terbaru dan disahkan secara terbuka oleh Ulu-ulu/rapat P3A.
  - *Rencana Evaluasi:* Uji coba dengan minimal 200 sampel foto tanaman padi/palawija di lapangan nyata + 100 klip suara petani berbahasa daerah (Jawa/Sunda) untuk mengukur *Word Error Rate* (WER) istilah pertanian dan tingkat kesesuaian triase bersama PPL resmi.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark menggunakan VLM multimodal ringan + model STT multibahasa (seperti *Whisper / Deepgram* atau pipeline audio multimodal) + LLM teks ringan; **ketersediaan model, dukungan dialek spesifik, dan tarif resmi API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**.

## 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Antrean Offline Store-and-Forward + Upload Foto/Suara Petani** | **LIVE** | Demo langsung melalui browser ponsel (bahkan saat mode pesawat diaktifkan di panggung lalu dimatikan kembali untuk membuktikan antrean IndexedDB otomatis tersinkronisasi). |
| **Triase Gejala (Reject-by-Default) + Transkripsi Suara & Peta Blok Hamparan** | **LIVE** | STT + VLM memproses contoh foto daun/batang padi (dan 1 foto buram untuk menguji penolakan) lalu memperbarui peta blok petak tersier (blok A1–A6) dan memicu antrean verifikasi PPL. |
| **Mesin Penjadwal Gilir Irigasi Deterministik P3A** | **LIVE** | Menghitung alokasi jam buka pintu air secara matematis berdasarkan status fase tanam tiap blok + tombol pengesahan Ulu-ulu. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Selain antrean offline asli di browser, tersedia tombol fallback respons ter-cache untuk simulasi 6 blok sawah bila koneksi ke API cloud di ruang aula lambat. |
| **Integrasi Broadcast WhatsApp ke 40 Petani** | **SIMULASI** | Panel simulasi log pesan WhatsApp kepada anggota Poktan & PPL di layar dasbor tanpa memicu pengiriman massal sungguhan saat demo. |
| **Daya Pikat Demo Panggung** | Kuat & Kontekstual | Demonstrasi mematikan Wi-Fi/mode pesawat saat "di pematang sawah", merekam suara + foto, menyalakan koneksi, lalu menyaksikan peta blok hama dan usulan jadwal gilir air P3A terbarui otomatis. |

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **Model Keanggotaan Kolektif Poktan/P3A & Kemitraan B2G/Ekosistem Agro** — iuran kas kelompok P3A/Poktan (misal Rp 4.000/petani/bulan × 40 petani = **`Rp 160.000 / Poktan / bulan`**) atau disubsidi melalui anggaran Dinas Pertanian kabupaten/program kemitraan asuransi tani/oficina pangan desa `[HIPOTESIS]`.
- **Unit Economics Jujur (Skala 1 Poktan/P3A = 40 petani dalam 1 hamparan = 160 laporan foto + 80 klip suara @ 15 detik + 10 ringkasan jadwal/bln `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* VLM `Rp 3,52 / foto`; STT `$0,006 / menit` -> 15 detik = `$0,0015 × Rp 16.000 = Rp 24 / klip`; LLM ringkasan `Rp 11,52 / panggilan`; WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI:**
    - Foto VLM: `160 × Rp 3,52 = Rp 563,20`
    - Audio STT: `80 × Rp 24 = Rp 1.920,00`
    - LLM Ringkasan: `10 × Rp 11,52 = Rp 115,20`
    - Total Inferensi AI = `563,20 + 1.920,00 + 115,20` = **`Rp 2.598 / Poktan / bulan`** (`Rp 2.598,40`) `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (Alert hama & jadwal gilir irigasi ke 40 petani × 4 kali/bulan):** `160 × Rp 320` = **`Rp 51.200 / Poktan / bulan`** `[ASUMSI]`.
  - **3. Biaya Hosting, DB & Sinkronisasi Offline:** **`Rp 15.000 / Poktan / bulan`** `[ASUMSI]`.
  - **4. Biaya Operasional & Koordinasi Validasi PPL/POPT:** **`Rp 40.000 / Poktan / bulan`** `[ASUMSI]`.
  - **Total COGS Operasional:** `Rp 2.598 + Rp 51.200 + Rp 15.000 + Rp 40.000` = **`Rp 108.798 / Poktan / bulan`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(160.000 - 2.598) / 160.000` = **`98,38%`** *(mengabaikan biaya STT/broadcast WA & dukungan PPL)*.
    - *Margin Kotor Operasional Sebenarnya:* `(160.000 - 108.798) / 160.000` = `51.202 / 160.000` = **`32,00%`** (`32,001%`) `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 2 (Tanpa Kelaparan & Pertanian Berkelanjutan):** Menjaga ketahanan panen kelompok tani kecil melalui peringatan dini sebaran hama lintas-petak dan mencegah pemakaian pestisida serampangan tanpa rekomendasi PPL `[TARGET]`.
  - **SDG 6 (Air Bersih & Sanitasi / Efisiensi Sumber Daya Air):** Menata keadilan pembagian air irigasi tersier di tingkat P3A pada musim kemarau (target awal uji coba pada 5 Poktan/P3A binaan dinas/kampus pada tahun pertama) `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menggeser fokus dari aplikasi individu "foto daun jadi dokter" menuju realitas kelembagaan petani Indonesia (Poktan & P3A) yang menghadapi risiko hama menular dan konflik air irigasi. *Yang harus dibuktikan ke juri:* Validasi alur komunikasi nyata antara petani, Ulu-ulu P3A, dan PPL di lapangan.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan ketahanan *offline-first* di pematang sawah, pengumpulan bukti suara lokal, dan logika *anti-pesticide-hallucination* dengan eskalasi wajib ke PPL. *Yang harus dibuktikan ke juri:* Kegunaan jadwal gilir irigasi bagi petugas P3A di luar musim hujan.
- **Rancangan Implementasi AI (20%):** Arsitektur store-and-forward yang realistis, *reject-by-default* foto silau/buram, serta pemisahan tegas antara ekstraksi gejala dan perhitungan jadwal air deterministik. *Yang harus dibuktikan ke juri:* Kualitas transkripsi istilah hama lokal/daerah pada kondisi angin sawah.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Skema iuran kolektif per Poktan atau kemitraan dinas yang sangat murah per petani (~Rp 4.000/petani/bulan) sekaligus menutup biaya WA dan operasional. *Yang harus dibuktikan ke juri:* Kesediaan kelompok P3A membayar iuran pasca-uji coba gratis.
- **Potensi Dampak Transformasional (15%):** Melindungi pendapatan puluhan petani dalam satu hamparan sekaligus mengurangi konflik sosial rebutan air. *Yang harus dibuktikan ke juri:* Metrik uji coba seperti kecepatan respons informasi ke PPL dan kepatuhan jadwal gilir air.
- **Kualitas Penyampaian & UX (10%):** Demo *mode pesawat* di panggung langsung membuktikan kepedulian rekayasa terhadap kondisi sinyal pedesaan Indonesia. *Yang harus dibuktikan ke juri:* Kemudahan tombol suara besar bagi petani dengan keterbatasan baca tulis aksara kecil.
