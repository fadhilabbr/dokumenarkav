# AUDIT PERSPEKTIF BISNIS, EKONOMI KESEHATAN JKN/BPJS, B2B/B2G & REALITAS LAPANGAN INDONESIA
## Subtema Health & Wellbeing — Hackvidia 11.0 (Arkavidia ITB)

**Auditor Spesialis:** `auditor-bisnis` (Venture Capital, Ekonomi Kesehatan JKN/BPJS, B2B/B2G & Realitas Lapangan Indonesia)  
**Objek Audit:** Seluruh berkas di `health_wellbeing/`:
- [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md)
- [01_audit_dan_catatan_remediasi.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)
- [hw_01_bundajaga_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md) (`HW-01` — BundaJaga AI)
- [hw_02_pulihsadar_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md) (`HW-02` — PulihSadar AI)
- [hw_03_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md) (`HW-03` — GerakPulih AI)
- [hw_04_ragakerja_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md) (`HW-04` — RagaKerja AI)
- [hw_05_udararumah_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md) (`HW-05` — UdaraRumah AI)  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md) (Seksi 3, 5, 6, 10, 11, 12)  
**Tanggal Audit:** `2026-12-01`

---

## 1. Ringkasan Eksekutif & Matriks Ekonomi Unit + Kelayakan GTM

### 1.1 Temuan Kunci Lintas-Portofolio
Setelah siklus remediasi di `health_wellbeing/`, seluruh dokumen telah berhasil membereskan inkonsistensi model mati (`Gemini 2.0 Flash`), kurs usang (`Rp 16.000/USD` $\rightarrow$ **`Rp 18.392/USD`**), dan menyertakan dua skenario tarif WhatsApp Utility Indonesia (`Rp 395,88` IDR rate card vs `Rp 510,38` USD BSP). **Verifikasi aritmatika ulang membuktikan perkalian token, konversi kurs, penjumlahan COGS, dan persentase margin pada `00_master` serta `hw_01`–`hw_05` sudah konsisten secara matematis.**

Namun, dari kacamata **Venture Capital, Ekonomi Kesehatan JKN/BPJS, dan Realitas Lapangan Indonesia**, terdapat **tiga celah bisnis struktural** yang belum terselesaikan:
1. **`[CACAT RESIDUAL PASTI]` Ketiadaan Total Metodologi TAM/SAM/SOM (`AGENT.md` Seksi 6 baris 92):** Tidak satu pun dari 5 dokumen (`hw_01`–`hw_05`) maupun `00_master` yang menyajikan perhitungan ukuran pasar (TAM/SAM/SOM) beserta metodologi dan asumsinya. Dokumen hanya mengutip statistik epidemiologi makro (misal `4.151` kematian ibu, `8,3/1.000` stroke, `57,95%` pekerja informal, `210.644` kasus DBD) tanpa menerjemahkannya menjadi populasi pembayar (*addressable facilities/households*), *willingness-to-pay* (WTP), atau target SOM 12 bulan.
2. **`[CACAT RESIDUAL PASTI]` Ilusi Margin Skala Besar (*Scale-Floor Fallacy* pada Amortisasi Biaya Tetap):** Tabel COGS memperlakukan biaya hosting, operasional, dan amortisasi tata kelola klinis/K3/kesling serta audit UU PDP sebagai biaya variabel per pengguna (`Rp 2.000`–`Rp 8.000/pengguna/bulan`). Dalam kenyataan, beban tetap bulanan minimum (infrastruktur terenkripsi + retainer validator dokter spesialis/fisioterapis/ahli K3 + kepatuhan UU PDP) bersifat tetap (*fixed*). Pada skala pilot awal puluhan–ratusan pengguna ($N = 100$–$500$), **margin kotor riil seluruh solusi sebenarnya negatif hingga impas**, baru positif setelah melewati ambang volume aktif ($N^*$) ratusan hingga ribuan pengguna secara bersamaan.
3. **`[ASUMSI BISNIS / GTM RAPUH]` Ketimpangan Pembayar–Pengguna & Jebakan PWA Push di Android Murah Indonesia:** Hampir seluruh solusi bergantung pada pengingat PWA gratis untuk menekan biaya WhatsApp (`Rp 0` di `hw_04`; hanya `3–8` pesan WA/bln di `hw_01`/`hw_05`), padahal ponsel Android kelas pemula di Indonesia (Xiaomi/Oppo/Vivo/Infinix/Tecno) agresif mematikan proses latar *Web Push*. Jika operasional terpaksa turun ke pesan WA Utility rutin, margin langsung runtuh (bahkan negatif di `hw_01` dan `hw_04`).

---

### 1.2 Matriks Verifikasi Ulang COGS, Skala Impas Biaya Tetap & Putusan Kelayakan GTM

> **Catatan Metodologi Verifikasi Ulang:** Seluruh perhitungan di bawah dijalankan ulang dari angka sumber di `00_master` Seksi 4 dan `hw_01`–`hw_05` Seksi 7 dengan kurs `Rp 18.392/USD`, `WA IDR = Rp 356,65 × 1,11 = Rp 395,88`, `WA USD = $0,0250 × 1,11 × 18.392 = Rp 510,38`. Analisis sensitivitas `N*` memakai skenario beban tetap minimal `Hosting + Tata Kelola Klinis/UU PDP` sebesar **`Rp 2.000.000/bln`** (skala proyek rintisan sangat hemat) dan **`Rp 5.000.000/bln`** (retainer dokter spesialis/auditor + infrastruktur layak produksi) `[ASUMSI]`.

| Dokumen / Solusi | Harga & Siklus `[ASUMSI]` | AI/Bln (Recalc) | WA/Bln (Sken. A IDR / B USD) | Host + Ops + Gov/Bln | COGS Total (Sken. A / B) | Margin AI Saja | Margin Kotor Operasional Klaim (Sken. A / B) | Laba Kotor/Unit & Estimasi LTV Alami `[ASUMSI]` | Skala Min. $N^*$ Tutup Biaya Tetap `Rp 2jt` / `Rp 5jt` (Host+Gov) | Putusan Kualitatif Bisnis & GTM |
|---|---|---|---|---|---|---|---|---|---|---|
| **[00_master](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md)** | — | — | — | — | Sinkron dgn `hw_01`–`hw_05` | Sinkron | Sinkron | Tidak mencantumkan LTV, CAC, $N^*$ | Tidak mencantumkan $N^*$ | **Ekonomi Sensitif / Butuh Pilot** |
| **[01_audit](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)** | — | — | — | — | Catat migrasi kurs & WA | — | — | Catat WTP/trust sbg hipotesis | Tidak mengaudit TAM/SAM/SOM & $N^*$ | **Ekonomi Sensitif / Butuh Pilot** |
| **[HW-01 BundaJaga](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md)** | `Rp 15.000` / bln | `Rp 1.048` (`$0,0570`) | `Rp 3.167` / `Rp 4.083` (8 msg) | `Rp 1.200 + 1.500 + 2.000 = Rp 4.700` | `Rp 8.915` / `Rp 9.831` | `93,0%` | `40,6%` / `34,5%` | `Rp 6.085` / `Rp 5.169` · LTV 10,5 bln: `Rp 63.893` / `Rp 54.275` | `625` / `1.563` ibu aktif | **Model Bisnis Rapuh** |
| **[HW-02 PulihSadar](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md)** | `Rp 25.000` / siklus 30 hr | `Rp 583` (`$0,0317`) | `Rp 2.375` / `Rp 3.062` (6 msg) | `Rp 1.500 + 2.500 + 4.000 = Rp 8.000` | `Rp 10.958` / `Rp 11.645` | `97,7%` | `56,2%` / `53,4%` | `Rp 14.042` / `Rp 13.355` (per siklus; kontrak RS tahunan) | `364` / `910` siklus/bln | **Proposisi Bisnis Tajam (Bersyarat)** |
| **[HW-03 GerakPulih](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md)** | `Rp 35.000` / bln | `Rp 673` (`$0,0366`) | `Rp 1.584` / `Rp 2.042` (4 msg) | `Rp 2.000 + 3.000 + 6.000 = Rp 11.000` | `Rp 13.257` / `Rp 13.715` | `98,1%` | `62,1%` / `60,8%` | `Rp 21.743` / `Rp 21.285` · LTV 3–6 bln (4,5): `Rp 97.844` / `Rp 95.783` | `250` / `625` pasien aktif | **Ekonomi Sensitif / Butuh Pilot** |
| **[HW-04 RagaKerja](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md)** | `Rp 12.000` / bln | `Rp 498` (`$0,0271`) | `Rp 0` (`Rp 0`) | `Rp 1.200 + 1.800 + 1.500 = Rp 4.500` | `Rp 4.998` | `95,9%` | `58,4%` | `Rp 7.002` · LTV asumsi 6 bln: `Rp 42.012` | `741` / `1.852` pekerja aktif | **Model Bisnis Rapuh** |
| **[HW-05 UdaraRumah](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md)** | `Rp 10.000` / bln | `Rp 213` (`$0,0116`) | `Rp 1.188` / `Rp 1.531` (3 msg) | `Rp 1.000 + 1.200 + 1.000 = Rp 3.200` | `Rp 4.601` / `Rp 4.944` | `97,9%` | `54,0%` / `50,6%` | `Rp 5.399` / `Rp 5.056` · LTV musiman 4 bln: `Rp 21.596` / `Rp 20.224` | `1.000` / `2.500` RT aktif | **Model Bisnis Rapuh** |

> **Uji Stres Skala Awal ($N = 100$ Pengguna Aktif/Bulan dengan Beban Tetap Moderat `Rp 5.000.000/bln` untuk Hosting + Retainer Ahli/Audit UU PDP `[ASUMSI]`):**  
> Jika hanya memakai biaya variabel murni (`AI + WA IDR + Ops`) dan membebankan `Rp 5.000.000 / 100 = Rp 50.000/pengguna`, maka **margin riil di skala 100 pengguna aktif menjadi negatif pada semua solusi**: `HW-01` (**`-271,4%`**), `HW-02` (**`-121,8%`**), `HW-03` (**`-57,9%`**), `HW-04` (**`-335,8%`**), dan `HW-05` (**`-426,0%`**). Bahkan pada $N = 500$ pengguna aktif/bulan, baru **`HW-03` (`+56,4%`)** dan **`HW-02` (`+38,2%`)** yang sudah menghasilkan margin kotor positif; sementara `HW-01` (`-4,8%`), `HW-04` (`-2,5%`), dan `HW-05` (`-26,0%`) masih merugi secara operasional sebelum CAC!

---

## 2. Audit Bisnis, Ekonomi Kesehatan JKN & Realitas Lapangan per Dokumen

### 2.0 Evaluasi `00_master_health_wellbeing.md` & `01_audit_dan_catatan_remediasi.md`

#### A. Evaluasi [00_master_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md)
- **Putusan Kualitatif:** **`Ekonomi Sensitif / Butuh Pilot`**
- **Kekuatan yang Terverifikasi:** Seksi 3 (baris 45–55) dan tabel Seksi 4 (baris 58–66) sudah konsisten penuh dengan `hw_01`–`hw_05` untuk kurs `Rp 18.392/USD`, model aktif `Gemini 3.5 Flash-Lite`, tarif WA dua skenario (`Rp 395,88` vs `Rp 510,38`), serta angka COGS & margin riil sebelum CAC. Pemisahan rekomendasi di Seksi 5.1 (baris 74–77) juga jujur membedakan solusi yang siap diuji ke klinik swasta (`HW-02`, `HW-03`) dari yang menuntut validasi berat (`HW-01`, `HW-04`, `HW-05`).
- **`[CACAT RESIDUAL PASTI]`:**
  1. **Instruksi Lean Canvas Tanpa Peringatan *Scale-Floor* & CAC (`Seksi 5.2 baris 83`):** Menginstruksikan tim: *"Lean Canvas (1 Halaman): Gunakan angka COGS & margin persis dari tabel Seksi 4 di atas"*, padahal tabel Seksi 4 (baris 60–66) tidak mencantumkan asumsi volume pengguna minimum ($N^*$) agar amortisasi biaya tetap berlaku, dan tidak mencantumkan CAC maupun LTV/churn. Jika tim menyalin `Margin Riil 53,4%–62,1%` ke Lean Canvas tanpa catatan skala $N^*$, penguji VC akan menilai proyeksi unit economics mengabaikan *fixed cost*.
  2. **Ketiadaan Metrik Pasar TAM/SAM/SOM (`Seksi 4 & 5`):** Tidak ada satu baris pun yang mewajibkan perhitungan TAM/SAM/SOM berbasis metodologi pembayar sesuai `AGENT.md` Seksi 6 (baris 92).
- **`[ASUMSI BISNIS / GTM RAPUH]`:**
  - Label `Kandidat Terkuat 1` (`baris 62`) dan `Kandidat Terkuat 2` (`baris 63`) walau bukan skor angka, berpotensi menciptakan kesan bahwa `HW-02` dan `HW-03` sudah tervalidasi secara komersial, padahal keduanya belum memiliki *Letter of Intent* (LoI) klinik maupun uji WTP nyata (`baris 80`).

#### B. Evaluasi [01_audit_dan_catatan_remediasi.md](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/01_audit_dan_catatan_remediasi.md)
- **Putusan Kualitatif:** **`Ekonomi Sensitif / Butuh Pilot`**
- **Kekuatan yang Terverifikasi:** Seksi 2.1 (baris 21–31) secara akurat mendokumentasikan perbaikan kurs, migrasi API, dan penghapusan komponen hantu; Seksi 3 (baris 54–55) jujur menandai WTP (`HW-02`/`HW-03`) dan kepercayaan pekerja (`HW-04`) sebagai `[HIPOTESIS RAPUH / BELUM DIUJI]`.
- **`[CACAT RESIDUAL PASTI]`:**
  1. **Titik Buta Audit Seksi 6 `AGENT.md`:** Log audit ini tidak mendeteksi absennya TAM/SAM/SOM di seluruh `hw_01`–`hw_05` (melanggar kelengkapan `AGENT.md` Seksi 6 baris 92), dan tidak mengkritik hilangnya model CAC/LTV kuantitatif serta skala impas amortisasi biaya tetap.
  2. **Ringkasan Q5 terlalu lunak (`Seksi 4 baris 66`):** Menjawab pertanyaan bisnis hanya untuk `HW-02`/`HW-03`, sementara tidak membongkar mengapa model B2G Puskesmas (`HW-01`), insentif gudang-pekerja (`HW-04`), dan Jumantik RW (`HW-05`) bermasalah secara struktur ekonomi.

---

### 2.1 Audit [HW-01 — BundaJaga AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md)
- **Putusan Kualitatif:** **`Model Bisnis Rapuh`**
- **Verifikasi Ulang Angka (`Seksi 7, baris 90–106`):**
  - *AI:* `2.000 in × $0,30/1M + 600 out × $2,50/1M = $0,0021` (VLM) + `15 mnt × $0,003 = $0,0450` (STT) + `30.000 in × $0,15/1M + 9.000 out × $0,60/1M = $0,0099` (LLM) = **`$0,0570 × Rp 18.392 = Rp 1.048,34 ≈ Rp 1.048`** *(Cocok)*.
  - *Catatan variasi token (`baris 92`):* Jika VLM naik ke `4.000 in, 1.200 out` (`$0,0042` = `Rp 77,25`, selisih `+Rp 38,62`) ditambah `1× ulang foto buram` (jika 1 foto = `1.000 in, 300 out` $\rightarrow$ `+Rp 19,31`), total tambahannya `Rp 57,93` (masih masuk klaim `~Rp 40–60/bulan`, tetapi bila `1× ulang` memakai porsi `2.000 in, 600 out`, tambahannya `+Rp 77,25`).
  - *WA (8 pesan):* `8 × Rp 395,88 = Rp 3.167` (Skenario A) atau `8 × Rp 510,38 = Rp 4.083` (Skenario B) *(Cocok)*.
  - *Total COGS & Margin:* `Rp 8.915` (**`40,6%`** margin Skenario A) dan `Rp 9.831` (**`34,5%`** margin Skenario B); Margin AI saja `93,0%` *(Cocok)*.

#### Temuan Audit Bisnis, B2G & Lapangan
1. **`[CACAT RESIDUAL PASTI]` Ketiadaan TAM/SAM/SOM (`Seksi 2 & 7`):** Hanya mengutip `4.151` kematian ibu dan `27,7%` anemia (`baris 19–20`), tidak menghitung jumlah ibu hamil risiko tinggi di wilayah target Puskesmas/BPM, daya serap anggaran daerah, maupun target SOM realistis.
2. **`[CACAT RESIDUAL PASTI]` Ketidakcukupan Amortisasi Biaya Tetap di Skala Awal (`baris 97–99`):** Dengan `Hosting (Rp 1.200) + Tata Kelola Klinis Sp.OG/UU PDP (Rp 2.000) = Rp 3.200/ibu/bln`, dibutuhkan **`625` hingga `1.563` ibu hamil risiko tinggi aktif secara bersamaan** hanya untuk menutup biaya tetap moderat `Rp 2–5 juta/bulan`. Pada pilot 1–3 Puskesmas (~50–150 ibu risiko tinggi aktif), seluruh laba kotor habis termakan biaya audit klinis dan infrastruktur.
3. **`[ASUMSI BISNIS / GTM RAPUH]` Jebakan Siklus B2G Dinkes, Kapitasi Puskesmas BLUD & Dana Desa (`baris 90, 106`):**
   - **Dinkes / APBD:** Siklus anggaran APBD (Musrenbang–DPA–e-Katalog) berlangsung **6–18 bulan** (lebih lama dari asumsi dokumen `3–9 bulan` di `baris 106`), mensyaratkan legalitas badan usaha, TKDN/PSE, dan sinkronisasi SatuSehat sebelum kontrak cair.
   - **Puskesmas BLUD & JKN Kapitasi:** Meskipun Puskesmas BLUD memiliki fleksibilitas belanja dibanding non-BLUD, dana **Kapitasi JKN FKTP** harus membiayai jasa pelayanan nakes, obat, dan operasional dasar seluruh peserta terdaftar dengan tarif beberapa ribu rupiah per jiwa per bulan, sementara dana **BOK** terikat juknis Kemenkes. Membayar **`Rp 15.000 / ibu / bulan`** untuk SaaS pihak ketiga—yang hanya memberi laba kotor `Rp 5.169–Rp 6.085/bln` (`LTV 10,5 bln ≈ Rp 54rb–Rp 64rb`)—tidak ekonomis bagi vendor karena CAC akuisisi satu Puskesmas jauh melampaui total laba kotor satu tahun dari puluhan ibu di Puskesmas tersebut.
   - **Beban Kerja Bidan vs Insentif (`baris 45`):** Remediasi memindahkan *onboarding* Buku KIA ke **bidan saat kunjungan ANC**. Di lapangan Puskesmas/Posyandu, satu bidan menangani puluhan ibu dalam satu pagi sekaligus mengisi buku fisik dan e-Kohort. Meminta bidan memindai dengan *viewfinder template*, memverifikasi OCR, dan mengonfirmasi manual tanpa integrasi otomatis dua arah ke e-Kohort berisiko tinggi ditolak oleh bidan sebagai kerja ganda.
   - **Ketergantungan PWA Push vs WA (`baris 31, 94`):** Ibu hamil berponsel Android kelas pemula (`baris 31`, RAM kecil/OEM hemat baterai agresif) rentan kehilangan notifikasi *check-in* PWA. Jika sistem terpaksa mengirim pengingat harian via WA (`30 pesan/bln`, +22 pesan ekstra = `+Rp 8.709` di Skenario A), COGS melonjak ke `Rp 17.624` dan **margin menjadi `-17,5%` (rugi per ibu)**.

---

### 2.2 Audit [HW-02 — PulihSadar AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md)
- **Putusan Kualitatif:** **`Proposisi Bisnis Tajam (Bersyarat)`**
- **Verifikasi Ulang Angka (`Seksi 7, baris 87–103`):**
  - *AI:* `8.000 in × $0,30/1M + 2.000 out × $2,50/1M = $0,0074` (VLM) + `30.000 in × $0,15/1M + 8.000 out × $0,60/1M = $0,0093` (LLM) + `5 mnt × $0,003 = $0,0150` (STT) = **`$0,0317 × Rp 18.392 = Rp 583,03 ≈ Rp 583`** *(Cocok)*.
  - *WA (6 pesan):* `6 × Rp 395,88 = Rp 2.375` (Skenario A) atau `6 × Rp 510,38 = Rp 3.062` (Skenario B) *(Cocok)*.
  - *Total COGS & Margin:* `Rp 10.958` (**`56,2%`** margin Skenario A) dan `Rp 11.645` (**`53,4%`** margin Skenario B); Margin AI saja `97,7%` *(Cocok)*.

#### Temuan Audit Bisnis, JKN INA-CBGs & Lapangan
1. **`[CACAT RESIDUAL PASTI]` Ketiadaan TAM/SAM/SOM (`Seksi 2 & 7`):** Dokumen hanya menyebut alur rujukan JKN Perpres 82/2018 (`baris 19`) tanpa data jumlah RS Swasta, Klinik Utama Bedah, maupun volume operasi elektif tahunan di Indonesia/Jawa Barat untuk menghitung TAM/SAM/SOM.
2. **`[CACAT RESIDUAL PASTI]` Skala Impas Biaya Tetap Klinis (`baris 94–96`):** Dengan `Hosting (Rp 1.500) + Tata Kelola Klinis/Audit (Rp 4.000) = Rp 5.500/siklus`, dibutuhkan **`364` hingga `910` siklus operasi/bulan** untuk menutup beban tetap `Rp 2–5 juta/bulan`. Satu klinik bedah utama rata-rata melayani puluhan–seratusan tindakan per bulan; artinya butuh minimal **4–10 klinik aktif bersamaan** agar margin `53,4%–56,2%` benar-benar tercapai.
3. **`[ASUMSI BISNIS / GTM RAPUH]` Dinamika Insentif INA-CBGs (RSUD/Mitra BPJS) vs RS Swasta Non-JKN & Beban Perawat Poli:**
   - **Mengapa RS Swasta / Klinik Bedah Utama (Segmen Awal Tepat):** Pada pasien umum/asuransi swasta/eksekutif, batalnya 1 slot kamar operasi elektif (misalnya pasien melanggar puasa NPO karena salah baca instruksi) merugikan RS jutaan hingga puluhan juta rupiah dalam pendapatan *fee-for-service* yang hilang serta waktu kosong dokter bedah & anestesi. Membayar **`Rp 25.000/siklus`** memiliki rasio biaya-manfaat sangat tajam apabila terbukti menekan tingkat pembatalan.
   - **Mengapa RSUD / RS Mitra BPJS JKN Sulit di Tahap Awal:** Di bawah skema tarif paket **INA-CBGs**, pembatalan operasi hari-H membuat RS gagal menagih klaim hari itu namun tetap menanggung gaji staf & ruang operasi; sedangkan infeksi luka operasi (SSI) yang memicu rawat inap ulang berisiko tidak diklaim penuh sebagai episode baru / memperketat kapasitas tempat tidur. Jadi *secara klinis-ekonomi RSUD butuh*, tetapi secara pengadaan RSUD terikat e-Katalog/BLUD (siklus 6–12 bulan, melampaui `4–8 bulan` di `baris 103`) dan mewajibkan integrasi SIMRS/SatuSehat.
   - **Friksi Kerja Ganda Perawat Poli (`baris 33, 47, 82`):** Dokumen mengakui integrasi SIMRS/SatuSehat masih **`ROADMAP`** (`baris 82`). Artinya, `Ners Maya` (`baris 33`) di poli pra-anestesi yang menangani puluhan pasien per pagi harus membuka **dua layar terpisah** (SIMRS RS + dasbor PulihSadar). Sekalipun per pasien hanya `<20 detik`, tanpa integrasi satu klik dari SIMRS atau *admission desk*, beban input ganda merupakan titik penolakan utama di ruang poli rumah sakit Indonesia.

---

### 2.3 Audit [HW-03 — GerakPulih AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md)
- **Putusan Kualitatif:** **`Ekonomi Sensitif / Butuh Pilot`**
- **Verifikasi Ulang Angka (`Seksi 7, baris 87–103`):**
  - *AI:* `10 mnt × $0,003 = $0,0300` (STT) + `20.000 in × $0,15/1M + 6.000 out × $0,60/1M = $0,0066` (LLM) = **`$0,0366 × Rp 18.392 = Rp 673,15 ≈ Rp 673`** *(Cocok)*.
  - *WA (4 pesan):* `4 × Rp 395,88 = Rp 1.584` (Skenario A) atau `4 × Rp 510,38 = Rp 2.042` (Skenario B) *(Cocok)*.
  - *Total COGS & Margin:* `Rp 13.257` (**`62,1%`** margin Skenario A) dan `Rp 13.715` (**`60,8%`** margin Skenario B); Margin AI saja `98,1%` *(Cocok)*.

#### Temuan Audit Bisnis, Klinik Fisioterapi & Lapangan
1. **`[CACAT RESIDUAL PASTI]` Ketiadaan TAM/SAM/SOM (`Seksi 2 & 7`):** Mengutip prevalensi stroke `8,3 per 1.000 penduduk` (`baris 19`), namun tidak memilah berapa porsi penyintas stroke yang masih aktif menjalani fisioterapi berbayar di klinik swasta/homecare (SAM) maupun estimasi jumlah klinik fisioterapi yang terjangkau (SOM).
2. **`[CACAT RESIDUAL PASTI]` Biaya Pra-Komersial KEPK/IRB & Studi Goniometer Belum Masuk Neraca Arus Kas (`baris 63, 96`):** Dokumen mewajibkan uji goniometer pada 30 relawan sehat, review 2 fisioterapis ber-STR, dokter Sp.KFR, serta **izin etik KEPK/IRB sebelum uji pasien stroke** (`baris 63`), sementara amortisasi hanya dihitung `Rp 6.000/pasien/bulan` (butuh `250–625` pasien aktif/bln untuk menutup Rp 2–5 jt/bln, belum termasuk biaya awal perolehan etik KEPK & studi 30 relawan yang dapat memakan puluhan juta rupiah dan 3–6 bulan pra-pendapatan). Penyelamatan di `baris 96` bergantung pada *"hibah/CSR riset"*, yang merupakan risiko pendanaan nyata bagi model komersial.
3. **`[ASUMSI BISNIS / GTM RAPUH]` Daya Bayar Klinik Fisioterapi/Homecare & Risiko Kanibalisasi Pendapatan:**
   - **Poli Rehab Medik JKN:** Klinik/RS mitra BPJS umumnya dibayar paket rawat jalan INA-CBGs yang tipis dan sudah mengalami antrean penuh berpekan-pekan; mereka tidak memperoleh tambahan klaim dari pemantauan rumah sehingga insentif membayar `Rp 35.000/pasien/bln` rendah.
   - **Klinik Fisioterapi Swasta & Layanan Homecare:** Segmen ini mampu membayar `Rp 35.000/bln` (jauh di bawah tarif per kunjungan privat/homecare), **namun ada konflik model bisnis**: terapis homecare dibayar *per kedatangan*. Jika alat latihan mandiri di rumah mengurangi frekuensi kunjungan tatap muka, klinik merasa pendapatannya terkanibalisasi kecuali `GerakPulih` diposisikan sebagai **produk pasca-paket (*post-discharge maintenance*) bagi pasien yang akan berhenti datang**, atau dijual sebagai layanan *hybrid monitoring* berbayar ekstra kepada keluarga pasien.
   - **Jebakan *Churn* 3–6 Bulan & Plafon CAC (`baris 103`):** Dengan laba kotor **`Rp 21.285–Rp 21.743/bln`** dan durasi aktif alami 3–6 bulan (rata-rata 4,5 bulan), **LTV per pasien hanya ~`Rp 95.783 – Rp 97.844`** (bahkan hanya `~Rp 64rb` jika *drop-off* terjadi di bulan ke-3 karena kejenuhan latihan lansia). Artinya, rasio sehat `LTV:CAC >= 3:1` memaksa biaya akuisisi dan *onboarding* per pasien di bawah **`Rp 21.000–Rp 32.000`**—sangat ketat jika harus melakukan penjualan lapangan ke klinik satu per satu.

---

### 2.4 Audit [HW-04 — RagaKerja AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md)
- **Putusan Kualitatif:** **`Model Bisnis Rapuh`**
- **Verifikasi Ulang Angka (`Seksi 7, baris 88–100`):**
  - *AI:* `6,25 mnt × $0,003 = $0,01875` (STT) + `4.000 in × $0,30/1M + 1.000 out × $2,50/1M = $0,00370` (VLM) + `15.000 in × $0,15/1M + 4.000 out × $0,60/1M = $0,00465` (LLM) = **`$0,02710 × Rp 18.392 = Rp 498,42 ≈ Rp 498`** *(Cocok)*.
  - *WA:* `Rp 0` (`baris 92`); *Host+Ops+Gov:* `Rp 1.200 + Rp 1.800 + Rp 1.500 = Rp 4.500`.
  - *Total COGS & Margin:* `Rp 4.998` (**`58,4%`** margin kotor riil sebelum CAC); Margin AI saja `95,9%` *(Cocok)*.

#### Temuan Audit Bisnis, Insentif Gudang vs Pekerja & Lapangan
1. **`[CACAT RESIDUAL PASTI]` Ketiadaan TAM/SAM/SOM & Kontradiksi Segmen Pembuka (`baris 19, 88`):** Statistik yang dikutip adalah **`57,95%` tenaga kerja sektor informal** (`baris 19`), padahal segmen pembayar pertama yang dipilih di `baris 88` adalah **gudang e-commerce, pabrik manufaktur, dan armada logistik karyawan tetap (sektor formal)** tanpa menyebutkan jumlah gudang/pekerja shift formal sebagai SAM/SOM.
2. **`[CACAT RESIDUAL PASTI]` Kerapuhan Asumsi Kanal Pesan `Rp 0` (`baris 92`):** Mengandalkan sepenuhnya *PWA Web Push & pull-based check-in* untuk pekerja gudang/logistik berponsel Android kelas menengah-bawah. Jika manajemen membutuhkan kepastian *check-in* tanpa *push* yang terbunuh sistem penghemat baterai OEM Android dan jatuh ke pengingat WA Utility 15 pesan/bulan (`Rp 5.938` Skenario A / `Rp 7.656` Skenario B), **total COGS melonjak ke `Rp 10.936` (margin anjlok dari `58,4%` ke `8,9%`) atau `Rp 12.654` (rugi `-5,5%` per pekerja)**!
3. **`[ASUMSI BISNIS / GTM RAPUH]` Paradoks Pembayar vs Insentif Pekerja di Gudang Indonesia (`baris 48, 51, 88`):**
   - **Beban Ganda bagi Pemberi Kerja:** Di `baris 48`, agar pekerja mau jujur melapor lelah, `RagaKerja` mewajibkan perusahaan menerapkan *"SOP rotasi tugas non-mengemudi atau jeda K3 berbayar tanpa potong insentif"*, sementara di `baris 51` perusahaan dilarang melihat data individu (hanya agregat $\ge 10$ pekerja).
   - **Realitas Operasional Gudang/Logistik:** Manajer gudang e-commerce/logistik Indonesia diukur dari *throughput* paket per jam dan SLA pengiriman malam. Dari perspektif pemilik anggaran K3/HRD: perusahaan diminta membayar `Rp 12.000/pekerja/bln`, menanggung biaya jeda berbayar/rotasi kerja setiap kali pekerja menekan tombol "sangat mengantuk" pada *check-in* berbasis pengakuan mandiri (*honor system*), **tanpa bisa memverifikasi individu mana yang menyalahgunakan jeda**. Tanpa bukti ROI penurunan kecelakaan atau absensi yang melebihi biaya jeda produktivitas, keputusan beli B2B akan macet.
   - **Kebuntuan Kurir Lepas/Informal:** Platform logistik/ojek daring di Indonesia memosisikan kurir sebagai "mitra" lepas; memberlakukan alat manajemen kelelahan resmi justru berisiko memicu tanggung jawab hukum hubungan kerja (*duty of care*), sedangkan kurir lepas sendiri tidak bersedia membayar `Rp 12.000/bln` karena setiap menit istirahat berarti kehilangan tarif antar.

---

### 2.5 Audit [HW-05 — UdaraRumah AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md)
- **Putusan Kualitatif:** **`Model Bisnis Rapuh`**
- **Verifikasi Ulang Angka (`Seksi 7, baris 85–101`):**
  - *AI:* `6.000 in × $0,30/1M + 1.200 out × $2,50/1M = $0,0048` (4 foto inspeksi) + `6.000 in × $0,30/1M + 2.000 out × $2,50/1M = $0,0068` (2 foto *Before-After*) = **`$0,0116 × Rp 18.392 = Rp 213,35 ≈ Rp 213`** *(Cocok secara hitung)*.
  - *WA (3 pesan):* `3 × Rp 395,88 = Rp 1.188` (Skenario A) atau `3 × Rp 510,38 = Rp 1.531` (Skenario B) *(Cocok)*.
  - *Total COGS & Margin:* `Rp 4.601` (**`54,0%`** margin Skenario A) dan `Rp 4.944` (**`50,6%`** margin Skenario B); Margin AI saja `97,9%` *(Cocok)*.

#### Temuan Audit Bisnis, Jumantik/Dana Desa & Lapangan
1. **`[CACAT RESIDUAL PASTI]` Ketidakkonsistenan Internal Kecil di Spesifikasi Biaya (`baris 53, 67, 87, 89`):**
   - `baris 67` mencantumkan tarif **`gpt-4o-mini` (`$0,15 / $0,60`) *(opsional penyusunan ringkasan kader)***, tetapi `baris 87` tidak mengalokasikan `Rp 1` pun untuk pemanggilan `gpt-4o-mini` (bahkan jika dihilangkan, seharusnya dihapus dari daftar komponen berbayar atau diganti template deterministik).
   - `baris 53` menekankan *"siklus mingguan 7 hari"*, namun `baris 89` hanya menganggarkan **3 pesan WA/bulan** (bukan 4 minggu = 4 pesan/bln, dan tanpa biaya pesan pengingat verifikasi ke kader Jumantik).
   - Selain itu, pada `baris 87`, 2 foto verifikasi *Before-After* dianggarkan memakan input token yang **sama besar** (`6.000 in`) namun output token **lebih besar** (`2.000 out`) dibanding 4 foto inspeksi penuh (`6.000 in, 1.200 out`)—asumsi token terbalik yang tidak dijelaskan.
2. **`[CACAT RESIDUAL PASTI]` Ketiadaan TAM/SAM/SOM & Skala Impas Biaya Tetap Tertinggi (`baris 19–20, 92–94`):** Tidak ada perhitungan TAM/SAM/SOM. Dengan alokasi `Hosting (Rp 1.000) + Tata Kelola Kesling (Rp 1.000) = Rp 2.000/RT/bln`, dibutuhkan **`1.000` hingga `2.500` rumah tangga berbayar aktif serentak** hanya untuk menutup biaya tetap `Rp 2–5 juta/bulan`.
3. **`[ASUMSI BISNIS / GTM RAPUH]` Ketidaksesuaian Skala Anggaran RW/Jumantik & *Churn* Musiman DBD:**
   - **Realitas Anggaran RW / Kader Jumantik / Dana Desa (`baris 85`):** Di Indonesia, kader *1 Rumah 1 Jumantik* bekerja berbasis kerelawanan atau insentif RW/kelurahan yang sangat terbatas. Pada tarif `Rp 10.000/RT/bulan`, satu RW berisi 200 rumah harus mengeluarkan **`Rp 2.000.000/bulan` (`Rp 24 juta/tahun`)**—sering kali jauh melampaui total anggaran operasional kesehatan/jumantik tingkat RW maupun prioritas APBDes Dana Desa yang berfokus pada infrastruktur fisik, PMT posyandu, dan *fogging*/abate.
   - **LTV Musiman Sangat Kecil (`baris 85, 101`):** Dokumen menyebut kontrak menjelang musim hujan. Jika penggunaan aktif memuncak 3–4 bulan per tahun saat musim hujan, **LTV per rumah tangga hanya `Rp 15.168 – Rp 21.596`**. Menjual dengan skema kontrak kelurahan/RW yang punya LTV sekecil itu tidak akan pernah menutup CAC tim penjualan langsung, sehingga satu-satunya jalur yang masuk akal secara finansial hanyalah kontrak massal *top-down* tingkat Dinas Kesehatan Kota/Kabupaten atau CSR asuransi/FMCG berskala ribuan rumah sekaligus.
   - **Nilai Tambah VLM vs Senter + Checklist Gratis (`baris 39, 48`):** Agar VLM melihat tatakan kulkas/dispenser gelap yang tersembunyi, penghuni harus membongkar sudut sempit dan menyorotinya dengan senter (`baris 48`)—namun begitu disoroti dan difoto dari jarak dekat, mata telanjang manusia sudah langsung melihat genangan air tersebut tanpa membutuhkan VLM berbayar.

---

## 3. 10 Pertanyaan Pembunuh Penguji Bisnis/VC (2 per Solusi) & Strategi Pertahanan Jujur

### `HW-01 — BundaJaga AI`
1. **Q1 (Ekonomi Puskesmas & CAC):** *"Dana kapitasi JKN Puskesmas hanya beberapa ribu rupiah per peserta per bulan untuk seluruh layanan primer, dan siklus APBD Dinkes bisa 12–18 bulan. Dari pos anggaran mana Puskesmas mau membayar Rp 15.000/ibu/bulan, dan bagaimana Anda menutup CAC ketika LTV 10,5 bulan hanya Rp 54rb–Rp 64rb?"*
   - **Strategi Pertahanan Jujur:** Akui terbuka bahwa penjualan *bottom-up* per Puskesmas dengan skema SaaS `Rp 15.000/bln` tidak ekonomis pada fase awal dan *churn* alami berhenti setelah nifas 42 hari. Posisikan fase 1 melalui **hibah/CSR korporasi kesehatan ibu-anak atau paket *bundling* Dinas Kesehatan tingkat kabupaten/kota (minimal 500–1.000 ibu risiko tinggi per kontrak tahunan)** agar CAC per ibu turun di bawah Rp 10.000, sambil memverifikasi apakah e-Kohort ekspor benar-benar menghemat waktu rekap bidan minimal 15 menit/hari.
2. **Q2 (Risiko Biaya WA akibat Android Murah):** *"Anda mengasumsikan check-in harian gratis lewat PWA Push di HP Android kelas pemula ibu hamil desa. Jika penghemat baterai HP mematikan notifikasi PWA dan Anda harus beralih ke WA Utility harian, margin 34,5%–40,6% Anda langsung berubah menjadi rugi -17,5%. Bagaimana solusinya?"*
   - **Strategi Pertahanan Jujur:** Jangan membela asumsi PWA Push sebagai saluran yang selalu andal di Android murah. Nyatakan protokol *hybrid* hemat: tidak mengirim WA harian, melainkan menggantungkan kebiasaan pada jadwal fisik rutin (misal saat jam minum TTD malam yang dipasangkan dengan alarm lokal HP/suami) dan membatasi WA hanya untuk eskalasi risiko tinggi atau absen *check-in* berturut-turut $\ge 3$ hari pada kasus risiko tinggi (maks 4–8 pesan/bln).

### `HW-02 — PulihSadar AI`
3. **Q3 (Friksi SIMRS & Beban Perawat):** *"Integrasi SIMRS/SatuSehat Anda masih berstatus ROADMAP. Artinya perawat poli bedah harus menginput ulang data di luar SIMRS. Kenapa perawat mau melakukan kerja ganda di sela 40 pasien per pagi?"*
   - **Strategi Pertahanan Jujur:** Akui bahwa input ganda akan ditolak di RS sibuk. Oleh karena itu, target *early adopter* bukan poli RSUD yang padat, melainkan **Klinik Bedah Utama / unit bedah eksekutif RS Swasta** dengan koordinator pasien pra-operasi (*surgical coordinator/admission*) di mana pembatalan 1 operasi elektif merugikan jutaan rupiah, serta menyederhanakan jalur awal melalui template standar 1-klik berbasis PDF/cetak hasil ekspor SIMRS (tanpa mengetik ulang) sambil menyiapkan konektor FHIR untuk fase komersial berikutnya.
4. **Q4 (Keterbatasan Skala & Biaya Tata Kelola):** *"Anda mencatat margin 53,4%–56,2%, tetapi hanya menganggarkan amortisasi audit/klinis Rp 4.000/siklus. Pada 100 pasien pertama, bukankah biaya retainer dokter/audit UU PDP membuat Anda rugi besar?"*
   - **Strategi Pertahanan Jujur:** Bedakan secara eksplisit dalam *pitch deck* antara **margin kontribusi variabel di tingkat skala (`~53%–56%` pada $\ge 910$ siklus/bln)** vs **periode pembakaran kas pra-skala**. Jelaskan bahwa kontrak awal B2B harus memakai skema **langganan minimum per fasilitas (misal `Rp 2,5 juta/klinik/bulan` mencakup hingga 100 siklus operasi)**, bukan murni *pay-per-use* per pasien, sehingga arus kas tetap menutup biaya kepatuhan sejak 2–3 klinik pertama.

### `HW-03 — GerakPulih AI`
5. **Q5 (Konflik Kanibalisasi Fisioterapis):** *"Fisioterapis homecare dibayar Rp 250rb–500rb per kunjungan. Mengapa mereka mau membayar Anda Rp 35.000/bulan jika latihan mandiri di rumah justru berisiko mengurangi jumlah kunjungan berbayar pasien?"*
   - **Strategi Pertahanan Jujur:** Akui risiko kanibalisasi bila dijual untuk pasien fase akut yang masih rutin kunjungan mingguan. Geser proposisi nilai B2B2C secara tegas ke **pasien fase lanjutan (*step-down/maintenance*) yang biasanya berhenti total setelah bulan ke-1 karena biaya/transportasi**—klinik justru menjual paket *hybrid tele-monitoring* ke pasien (`misal Rp 100rb/bln`, klinik membayar lisensi `GerakPulih Rp 35rb/bln` dan mengantongi `Rp 65rb/bln` pendapatan berulang baru dari pasien yang tadinya *churn*).
6. **Q6 (Biaya Izin Etik KEPK & Plafon LTV):** *"Anda mewajibkan izin etik KEPK/IRB dan uji goniometer 30 relawan sebelum menyentuh pasien stroke, sementara LTV pasien 3–6 bulan hanya Rp 64rb–Rp 98rb. Dari mana modal validasi klinis itu ditutup?"*
   - **Strategi Pertahanan Jujur:** Akui bahwa `GerakPulih` tidak boleh membiayai studi KEPK dan validasi klinis dari margin awal `Rp 35.000/bln` pada skala kecil. Fase pra-komersial harus diposisikan sebagai **riset kolaboratif kampus/rumah sakit pendidikan dengan skema hibah riset/inkubasi (memakai lab/komite etik mitra akademis)**, baru setelah bukti goniometer terbit lisensi B2B2C dibuka ke jaringan klinik swasta dengan kontrak tahunan per klinik.

### `HW-04 — RagaKerja AI`
7. **Q7 (Moral Hazard & Insentif Manajer Gudang):** *"Anda menyuruh gudang membayar Rp 12.000/pekerja/bulan, memberi jeda istirahat berbayar saat pekerja mengaku mengantuk, DAN melarang perusahaan melihat siapa individunya (hanya agregat >=10 orang). Apa jaminan pekerja tidak menyalahgunakan fitur ini untuk jeda berbayar pada pukul 02.00 WIB?"*
   - **Strategi Pertahanan Jujur:** Ini adalah kelemahan model insentif yang tidak bisa diselesaikan hanya oleh AI. Jawaban jujur: fitur ini **hanya layak diuji di fasilitas yang memang sudah memiliki alokasi jeda K3 terjadwal/rotasi tugas baku** (mengoptimalkan *kapan* dan *bagaimana* peregangan/rotasi dilakukan, bukan menambah jatah libur sepihak tanpa batas), dan pilot awal wajib mengukur korelasi antara adopsi aplikasi dengan metrik objektif perusahaan (tingkat absensi sakit, keluhan nyeri/insiden *near-miss*, dan retensi pekerja shift) sebelum menjual klaim ROI.
8. **Q8 (Jebakan WA Rp 0 vs Kurir Informal):** *"Jika kurir informal tidak punya WTP dan perusahaan logistik menghindari status karyawan, lalu jika PWA Web Push gagal di HP pekerja gudang Anda butuh WA yang langsung menghancurkan margin 58,4% menjadi minus, di mana pasar berbayarnya?"*
   - **Strategi Pertahanan Jujur:** Coret segmen kurir lepas B2C dan *push* WA berbayar dari rencana pendapatan Tahun 1. Fokuskan seluruh GTM Tahun 1 hanya pada **gudang/pabrik formal berisiko tinggi panas/shift malam** dengan akses PWA di titik *check-in* bersama (misal tablet/kios QR di pos istirahat gudang atau pemindaian QR saat jam jeda tetap—sehingga `WA = Rp 0` benar-benar terjadi secara fisik di lokasi tanpa bergantung pada notifikasi latar ponsel pekerja).

### `HW-05 — UdaraRumah AI`
9. **Q9 (Ekonomi RW/Jumantik & LTV Musiman):** *"Tarif Rp 10.000/rumah tangga berarti Rp 2 juta/bulan per RW—lebih besar dari honor kader Jumantik se-RW—dengan masa pakai musiman 3–4 bulan (LTV ~Rp 20rb). Siapa yang mau membiayai kontrak sekecil ini?"*
   - **Strategi Pertahanan Jujur:** Akui bahwa penjualan ke level RW atau Dana Desa per kelurahan dengan tarif ritel `Rp 10.000/RT` tidak layak secara CAC maupun kapasitas anggaran. Model komersial harus diubah menjadi **kontrak *block-grant* tingkat Dinas Kesehatan Kabupaten/Kota (penanganan klaster endemis DBD tinggi) atau sponsor CSR/asuransi mikro musiman berbasis tarif per klaster kelurahan/kota**, bukan penagihan per rumah tangga.
10. **Q10 (Nilai Tambah VLM vs Senter + Checklist Gratis):** *"Untuk memotret tatakan kulkas/dispenser gelap yang sempit, warga harus menggeser benda dan menyorotinya dengan senter. Begitu disorot senter, bukankah mata warga sudah langsung melihat airnya tanpa perlu VLM Gemini?"*
    - **Strategi Pertahanan Jujur:** Akui bahwa untuk wadah yang sudah disorot langsung dan jelas terlihat jentiknya, VLM tidak lebih pintar dari mata manusia. Nilai ekonomi nyata bagi pembayar (Dinkes/Jumantik) bukan menggantikan mata warga pada satu wadah, melainkan **audit bukti visual *Before-After* terverifikasi waktu dan penandaan otomatis anomali tata ruang/wadah sekunder di foto teras/halaman** guna menggantikan kartu centang kertas yang sering dimanipulasi tanpa inspeksi nyata.

---

## 4. Rencana Validasi Pasar & Perbaikan Unit Economics Sebelum Preliminary

Agar tim lolos dari pertanyaan mematikan juri bisnis/VC di babak Preliminary Hackvidia 11.0 (termasuk jika memilih kandidat terkuat `HW-02` atau `HW-03`), lakukan 5 langkah konkret berikut sebelum mengunci *Lean Canvas* dan Proposal 10 Halaman:

1. **Tambahkan Perhitungan TAM / SAM / SOM Berbasis Pembayar Nyata (`AGENT.md` Seksi 6):**
   - **Larangan:** Jangan mengalikan jumlah penduduk dengan prevalensi lalu melabelinya SAM.
   - **Format Wajib (contoh untuk `HW-02 PulihSadar AI`):**
     - *TAM:* Jumlah seluruh RS Swasta & Klinik Utama Bedah di Indonesia × estimasi rata-rata volume operasi elektif/rawat inap per tahun *(cantumkan sumber resmi Kemenkes RS Online / BPJS + tahun)* × `Rp 25.000/siklus`.
     - *SAM:* RS Swasta kelas B/C & Klinik Bedah Utama di koridor Jabodetabek–Bandung Raya yang aktif melayani operasi elektif berjadwal.
     - *SOM (12 Bulan):* Target realistis misal `3–5` klinik/RS swasta pilot × `100` siklus/bln × `12 bulan` (mempertimbangkan siklus adopsi bertahap per kuartal sesuai `AGENT.md` Seksi 5 baris 71, bukan `SOM akhir tahun × 12`).
2. **Ubah Model Penetapan Harga B2B ke *Minimum Platform Fee + Kuota Siklus*:**
   - Ganti skema *pure per-user* (`Rp 15rb–35rb`) yang gagal di skala pilot menjadi **paket institusional minimum** (contoh `HW-02`: **`Rp 2.500.000 / klinik / bulan` mencakup hingga 100 siklus**, kelebihan `Rp 20.000/siklus`; `HW-03`: **`Rp 3.000.000 / klinik / bulan` mencakup hingga 85 pasien aktif**). Dengan cara ini, **3 klinik saja sudah menghasilkan Rp 7,5–9 juta/bulan** dan menutup biaya tetap hosting + retainer validator sejak bulan ke-1 setelah pilot gratis berakhir.
3. **Pisahkan Tegas Skema *Lean Canvas* Menjadi 2 Kolom Skala:**
   - Pada *Lean Canvas* (`00_master` Seksi 5.2 baris 83), jangan tampilkan margin `53,4%–62,1%` secara telanjang. Tulis: *"Margin Variabel Kontribusi (~70%–83% sebelum biaya tetap)"* dan *"Margin Operasional pada Skala Impas ($N \ge 910$ siklus untuk HW-02 / $N \ge 625$ pasien untuk HW-03): 53,4%–62,1%"*, serta cantumkan asumsi CAC dan durasi siklus penjualan B2B secara jujur.
4. **Lakukan Uji Lapangan WTP & Friksi Alur Kerja dalam 3 Hari (Minimal 5–10 Wawancara Terstruktur):**
   - **Jika memilih `HW-02`:** Wawancarai minimal **2 perawat poli/bedah & 1 manajer operasional klinik bedah/RS swasta** di Bandung/Cimahi: (a) Berapa angka pembatalan operasi elektif/bulan akibat pasien salah puasa? (b) Apakah perawat bersedia memakai dasbor terpisah `<20 detik` tanpa integrasi SIMRS, atau harus dioperasikan oleh petugas registrasi/admisi pra-operasi? (c) Apakah harga paket `Rp 2,5 juta/bulan` masuk akal dibanding kerugian 1 slot kamar operasi batal?
   - **Jika memilih `HW-03`:** Wawancarai **2 pemilik/fisioterapis klinik swasta atau homecare** tentang paket *post-discharge tele-rehab* agar tidak terjadi konflik kanibalisasi kunjungan tatap muka.
   - **Jika mempertimbangkan `HW-01`, `HW-04`, atau `HW-05`:** Wajib mengantongi bukti tertulis kesediaan bayar dari pemegang anggaran nyata (bukan sekadar pengguna akhir yang tidak membayar), atau secara jujur merekomendasikan penghentian jalur komersial B2G/RW ritel dan menggantinya ke model sponsor CSR/institusi besar.
5. **Perbaiki Inkonsistensi Minor di `HW-05` (Jika Dipertahankan):**
   - Sinkronkan `gpt-4o-mini` di `hw_05` (`baris 67` vs `baris 87`), perbaiki jumlah pesan WA dari `3` menjadi `4 pesan/bulan` agar selaras dengan siklus mingguan 7 hari (`baris 53` & `89`), dan samakan rasio token VLM `2 foto Before-After` terhadap `4 foto inspeksi` (`baris 87`).
