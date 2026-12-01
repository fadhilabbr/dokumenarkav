# LAPORAN AUDIT INDEPENDEN, TINJAUAN KUALITAS, & ADVERSARIAL CHALLENGE
## Evaluasi 5 Cetak Biru Proposal Solusi Hackvidia 11.0 ITB (Direktori `plans/`)

- **Tanggal Evaluasi:** 8 November 2026 (UTC: 2026-11-07T19:55:00Z)
- **Peninjau:** Reviewer & Adversarial Critic (`reviewer_plans_1`)
- **Ruang Lingkup Evaluasi:**
  1. `plans/plan_inclusive_access_netrafin_iter1.md` (Subtema Inclusive Access)
  2. `plans/plan_daily_living_medisasih_iter1.md` (Subtema Daily Living)
  3. `plans/plan_inclusive_access_tulisapa_iter1.md` (Subtema Inclusive Access)
  4. `plans/plan_daily_living_sakusobat_iter1.md` (Subtema Daily Living)
  5. `plans/plan_community_impact_wargasiaga_iter1.md` (Subtema Community Impact)
- **Dokumen Acuan & Standar Verifikasi:**
  - `AGENT.md` (Pedoman Anti-Halusinasi & 12 Butir Checklist Bagian 12)
  - `ORIGINAL_REQUEST.md` (Persyaratan R1–R4 dan Kriteria Penerimaan)

---

## 1. Ringkasan Eksekutif & Putusan Formal (Formal Verdict)

### **PUTUSAN FORMAL: REQUEST_CHANGES**

**Justifikasi Putusan:**
Secara keseluruhan, kelima proposal telah berhasil mentransformasi dokumen hackathon konvensional menjadi proposal rekayasa *Human-Centered AI* (HCAI) yang sangat kredibel, menghilangkan klaim skor mandiri fiktif ("96/100", "juara #1"), menyematkan label epistemik (`[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, `[HIPOTESIS]`, `[BELUM DIUJI]`, `[SIMULASI]`), mengaitkan data statistik ke sumber resmi (BPS, Kemenkes, OJK, BNPB), menerapkan penelusuran aliran data (*Data Flow Trace*), serta membatasi cakupan sprint 24 jam secara transparan.

Namun demikian, peninjauan kritis independen mendeteksi **inkonsistensi internal dan kontradiksi matematis kritis pada `plan_daily_living_sakusobat_iter1.md`** yang melanggar mandat **`AGENT.md Bagian 5` (Konsistensi Internal dan Perhitungan)** dan **`Bagian 12 Butir 5` (Semua perhitungan sudah dijalankan ulang; angka sama di semua bagian)**:
1. **Ketidaksesuaian Aritmatika Pos Wajib SakuSobat AI:** Penjumlahan pos wajib yang terdaftar di teks ($1.800.000 + 1.700.000 + 850.000 = \text{Rp } 4.350.000$) berbeda sebesar **Rp 1.100.000** dari angka yang dikurangkan pada rumus ($7.500.000 - 5.450.000$).
2. **Kontradiksi Angka "Uang Jajan Aman Hari Ini" SakuSobat AI:** Terdapat 3 angka berbeda di 3 bagian dokumen yang sama: **Rp 82.500 / hari** pada Diagram Bab 3 (baris 127), **Rp 68.333 / hari** pada Bab 4 (baris 181), dan **Rp 75.000 / hari** jika dihitung dari pos belanja yang tercantum.
3. **Kontradiksi Pendapatan Persona Rian:** Pada Persona Bab 2 tercantum total pendapatan **Rp 8.300.000 / bulan** (Gaji Rp 6,8jt + Freelance Rp 1,5jt), sedangkan pada Bab 4 pendapatan yang digunakan adalah **Rp 7.500.000 / bulan**.
4. **Keterbatasan Skema Pydantic SakuSobat:** Skema `FinancialTransactionOutput` hanya menampung objek tunggal (*single transaction*), sehingga akan mengalami *runtime failure* jika pengguna mendiktekan beberapa pengeluaran dalam satu pesan suara percakapan.

Oleh karena itu, proposal `plan_daily_living_sakusobat_iter1.md` **harus direvisi terlebih dahulu (Iterasi 2)** untuk menyelaraskan seluruh angka agar dokumen bebas dari kontradiksi sebelum mendapatkan status persetujuan penuh (*APPROVE*).

---

## 2. Matriks Verifikasi Komprehensif terhadap 7 Tugas Pengujian Mandatori

| No | Parameter Verifikasi Mandatori | NetraFin AI | MedisAsih AI | TuliSapa AI | SakuSobat AI | WargaSiaga AI | Status Kolektif |
|---|---|---|---|---|---|---|---|
| **1** | **Nol Skor Mandiri / Peringkat Juri** (Tanpa "96/100", "juara #1", "peringkat 1") | **LULUS** (Bab 7 selaras 6 kriteria tanpa skor) | **LULUS** (Bab 7 selaras 6 kriteria tanpa skor) | **LULUS** (Bab 7 selaras 6 kriteria tanpa skor) | **LULUS** (Bab 7 selaras 6 kriteria tanpa skor) | **LULUS** (Bab 10 Butir 2 checklist bersih) | **LULUS MUTLAK** |
| **2** | **Nol Klaim Absolut / Superlatif** (Tanpa "100%", "zero leakage", "tanpa risiko") | **LULUS** ("Zero-PIN" adalah kebijakan keamanan) | **LULUS** (100% hanya formula persen margin) | **LULUS** (Zero video upload konteks WASM RAM) | **LULUS** (100% hanya formula persen margin) | **LULUS** (Catatan: Frasa "Zero-Cost to Citizens") | **LULUS BERSYARAT** (Lihat temuan WargaSiaga) |
| **3** | **Sitasi Statistik & Label Epistemik** (`[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, dll) | **LULUS** (BPS 2023, 2024; POJK 6/2022; label lengkap) | **LULUS** (BPS 2024; Kemenkes 2018; KIC 2021) | **LULUS** (Kemenkes 2023; Kemendagri 2023; BPS) | **LULUS** (BPS Sakernas 2024; OJK 2023; KIC 2021) | **LULUS** (DIBI BNPB 2024; UU PDP 2022; PLN) | **LULUS MUTLAK** |
| **4** | **Label Persona & Testimoni Hipotesis** (Wajib label `[HIPOTESIS]`) | **LULUS** (Pak Hendra & Ibu Sumi `[HIPOTESIS]`) | **LULUS** (Ibu Fatimah & Dewi `[HIPOTESIS]`) | **LULUS** (Fajar & Ibu Ratna `[HIPOTESIS]`) | **LULUS** (Rian Junior Designer `[HIPOTESIS]`) | **LULUS** (Pak Joko & Mbah Darmi `[HIPOTESIS]`) | **LULUS MUTLAK** |
| **5** | **Groundedness Batasan Sensor Fisik** (Tanpa sensor mustahil / halusinasi visi) | **LULUS** (Mengakui batas 720p foil blister; fallback iOS) | **LULUS** (Mengakui silau blister & emboss generik BPJS) | **LULUS** (Tolak CV 2D kontinu; batas gestur diskrit) | **LULUS** (Nota termal buram wajib kartu konfirmasi) | **LULUS** (Mistar kali; reject gelap/lumpur/embun) | **LULUS MUTLAK** |
| **6** | **Pemisahan Cakupan Hackathon 24 Jam** (Live Demo vs Simulated vs Cached vs Roadmap) | **LULUS** (Bab 5.3 terperinci & jujur) | **LULUS** (Bab 5.3 terperinci & jujur) | **LULUS** (Bab 8.3 terperinci & jujur) | **LULUS** (Bab 8.3 terperinci & jujur) | **LULUS** (Bab 8 terperinci & jujur) | **LULUS MUTLAK** |
| **7** | **Data Flow Trace & Reject-by-Default** (Aliran PII jelas, default menolak) | **LULUS** (Trace Bab 4.1; Zero-PIN; CRC16 ASPI reject) | **LULUS** (Trace Bab 4.1; Presidio; reject kemasan silau) | **LULUS** (Trace Bab 5.1; MediaPipe RAM; disambiguasi) | **LULUS** (Trace Bab 5.1; konfirmasi wajib; outlier gate) | **LULUS** (Trace Bab 5.2; SQLCipher lokal; reject gelap) | **LULUS MUTLAK** |

---

## 3. Evaluasi Terperinci Per Proposal Dokumen

### 3.1 NetraFin AI (`plan_inclusive_access_netrafin_iter1.md`)
- **Subtema:** Inclusive Access
- **Status:** **DISETUJUI (APPROVE) — dengan Catatan Rekomendasi Kecil**
- **Analisis Kualitas & Kepatuhan:**
  - Dokumen tersusun sangat komprehensif (779 baris) dengan dekonstruksi teknis yang tajam terhadap kegagalan penerjemah bahasa isyarat 2D.
  - Alur data (*Data Flow Trace*) di Bab 4.1 secara transparan mengakui bahwa rekaman audio perintah dikirimkan ke server OpenAI Whisper di luar negeri, sehingga mewajibkan klausul *informed consent*.
  - Kebijakan *Zero Voice PIN Policy* (Bab 4.3) merupakan solusi arsitektural yang sangat kuat: mengeliminasi risiko pembocoran PIN suara dengan memutus alur rekaman dan mengalihkan otorisasi ke sensor biometrik WebAuthn bawaan ponsel.
  - Perhitungan matematika latensi (1.165 ms vs target < 1.450 ms) dan biaya token AI (Rp 12,08/transaksi) konsisten dan akurat.
- **Tantangan Adversarial (Adversarial Stress-Testing):**
  - *Skenario Kegagalan Nama Dagang vs Nama Badan Hukum (Tag 59 Mismatch):* Banyak merchant mikro/warung di Indonesia memiliki nama fisik plang (*"Kantin Barokah"*) yang berbeda dengan nama rekening terdaftar di bank (*"Siti Aminah"* atau *"CV Pangan Sejahtera"*). Jika algoritma deterministik Tier-1 mencocokkan string secara kaku, sistem akan memicu *Reject-by-Default* palsu (*false rejection*) pada transaksi warung yang sebenarnya sah.
  - *Mitigasi Disarankan:* Tambahkan mekanisme *Merchant Alias Resolution Table* lokal atau berikan toleransi pembacaan nama pemilik rekening sah yang diverifikasi verbal oleh pengguna.

---

### 3.2 MedisAsih AI (`plan_daily_living_medisasih_iter1.md`)
- **Subtema:** Daily Living
- **Status:** **DISETUJUI (APPROVE) — dengan Catatan Rekomendasi Kecil**
- **Analisis Kualitas & Kepatuhan:**
  - Solusi menunjukkan kematangan empati sosiologis (*human-centered*) dengan mengintegrasikan nilai budaya *tepa slira* dan mengatasi beban mental generasi sandwich serta lansia polifarmasi BPJS.
  - Rekonsiliasi keuangan (Bab 4.8 B) patut dipuji: proposal secara jujur membongkar mitos gross margin 97% dengan memperhitungkan biaya resmi perpesanan Meta WhatsApp Business API (~Rp 10.500/bulan) dan payment gateway (~Rp 2.500), menghasilkan margin kotor riil yang realistis (~49,55%).
  - Proyeksi keuangan 3 tahun (Bab 6.4) menggunakan rata-rata pengguna aktif bertahap (*ramp-up curve*: 2.100 pengguna di Y1 $\rightarrow$ Rp 730,8 juta), mematuhi secara tepat larangan perkalian statis pada AGENT.md Bagian 5 Butir 4.
- **Tantangan Adversarial (Adversarial Stress-Testing):**
  - *Batasan Konfirmasi Verbal Kepatuhan Obat:* Sistem mengonfirmasi jadwal obat saat lansia berkata *"Iya wis takombe obat gulane"*. Namun, secara fisik sistem tidak dapat memverifikasi apakah tablet yang benar-benar ditelan adalah Glimepiride atau tertukar dengan Amlodipine, terutama jika lansia mengalami kebingungan ringan.
  - *Retensi Data Percakapan Medis:* Bab 4.9 menyebutkan *Zero Image Retention* untuk foto obat, namun log percakapan teks disimpan di database anak. Sesuai AGENT.md Bagian 7, perlu dicantumkan jangka waktu retensi default (misal: disimpan 180 hari sebelum rotasi/penghapusan otomatis).

---

### 3.3 TuliSapa AI (`plan_inclusive_access_tulisapa_iter1.md`)
- **Subtema:** Inclusive Access
- **Status:** **DISETUJUI (APPROVE) — dengan Catatan Rekomendasi Kecil**
- **Analisis Kualitas & Kepatuhan:**
  - Proposal secara berani menolak klise hackathon berupa penerjemah bahasa isyarat kontinu 2D, dan mereposisi solusi menjadi *Desktop Kiosk* dua-arah yang memadukan 10–15 gestur diskrit medis, tombol ubin cepat, dan kartu instruksi visual (*visual scaffolding*).
  - Alur komputasi MediaPipe berjalan 100% *in-memory* di peramban klien via WebAssembly, menghasilkan biaya server visi $0.00 dan menjamin video kamera tidak pernah diunggah ke jaringan cloud.
  - Anggaran turnaround latensi (~505 ms untuk arah Tuli $\rightarrow$ Petugas, dan ~1.340 ms untuk arah Petugas $\rightarrow$ Tuli) terperinci dan masuk akal.
- **Tantangan Adversarial (Adversarial Stress-Testing):**
  - *Variasi Dialek Isyarat Daerah (BISINDO Regionalism):* Bahasa isyarat BISINDO di Jawa Barat, Jawa Timur, dan Jakarta memiliki variasi kosakata isyarat lokal untuk kata-kata tertentu (misal: variasi isyarat untuk *demam* atau *sakit kepala*). Model diskrit yang dilatih pada 1 varian berisiko gagal mengenali varian lain.
  - *Mitigasi Disarankan:* Perkuat peran ubin frasa cepat (*quick-phrase tiles*) pada layar sentuh sebagai jalur utama jika deteksi gestur tangan mengalami kegagalan deteksi.

---

### 3.4 SakuSobat AI (`plan_daily_living_sakusobat_iter1.md`)
- **Subtema:** Daily Living
- **Status:** **REQUEST_CHANGES (PERLU REVISI WAJIB)**
- **Analisis Kualitas & Kepatuhan:**
  - *Kelebihan:* Konsep *Safe-to-Spend Daily Engine* ("Uang Jajan Aman Hari Ini") sangat relevan untuk pekerja sektor informal (59,17% tenaga kerja Indonesia) dan mengatasi kelelahan pencatatan (*logging fatigue*). Pemisahan kalkulator aritmatika deterministik dari LLM generatif sudah diterapkan dengan baik.
- **Cacat Kritis & Kontradiksi Internal yang Ditemukan (Wajib Diperbaiki):**
  1. **Kesalahan Perhitungan Aritmatika Pos Wajib (Bab 4.1 lines 174–181):**
     - Pada baris 175, pos wajib tercantum: Kos (Rp 1.800.000), Ortu (Rp 1.700.000), Cicilan (Rp 850.000). Total: **Rp 4.350.000**.
     - Tabungan Darurat $S$ = Rp 500.000 (baris 176); Penyangga Kultural $B_{cult}$ = Rp 400.000 (baris 177).
     - Total pengurang seharusnya: $4.350.000 + 500.000 + 400.000 = \mathbf{\text{Rp } 5.250.000}$.
     - Namun, pada baris 179 tertulis rumus:
       $$D_{flex} = I - (O_{fixed} + S + B_{cult}) = \text{Rp } 7.500.000 - \mathbf{\text{Rp } 5.450.000} = \text{Rp } 2.050.000$$
     - Terdapat **selisih Rp 200.000 yang tidak dapat dijelaskan** (atau Rp 1.100.000 jika dibandingkan terhadap $O_{fixed}$). Jika dihitung dari pos yang tercantum, $D_{flex} = 7.500.000 - 5.250.000 = \text{Rp } 2.250.000$, sehingga $J_{daily} = 2.250.000 / 30 = \mathbf{\text{Rp } 75.000 / \text{hari}}$, bukan Rp 68.333!
  2. **Kontradiksi Nilai Harian Antara Diagram dan Teks:**
     - Pada Diagram Alur Bab 3.1 (baris 127) tertulis: *"Safe-to-Spend Daily Engine ('Uang Jajan Aman Hari Ini: Rp 82.500')"*.
     - Pada rumus Bab 4.1 (baris 181) tertulis: *"J_{daily} \approx \text{Rp } 68.333 / \text{hari}"*.
     - Ini melanggar AGENT.md Bagian 5 Butir 2: *"Satu sumber kebenaran per angka... nilainya harus identik"*.
  3. **Inkonsistensi Angka Pendapatan Persona:**
     - Pada Persona Rian Bab 2.3 (baris 84): Gaji pokok Rp 6.800.000 + proyek lepas Rp 1.500.000 = **Rp 8.300.000 / bulan**.
     - Pada rumus Bab 4.1 (baris 174): Total Pemasukan $I$ = **Rp 7.500.000**.
  4. **Kelemahan Skema Pydantic untuk Transaksi Majemuk:**
     - Skema `FinancialTransactionOutput` (Bab 5.2) hanya memiliki atribut skalar (`merchant_name: str`, `amount: int`, `category: TransactionCategory`). Jika pengguna mengirim pesan suara majemuk: *"Tadi beli bensin 30rb sama makan siang soto 25rb"*, model akan dipaksa membuang salah satu transaksi atau menggabungkannya secara tidak akurat. Skema harus diubah menjadi kontainer daftar item (`items: List[SingleTransactionItem]`).

---

### 3.5 WargaSiaga AI (`plan_community_impact_wargasiaga_iter1.md`)
- **Subtema:** Community Impact
- **Status:** **DISETUJUI (APPROVE) — dengan Catatan Rekomendasi Perbaikan Bahasa**
- **Analisis Kualitas & Kepatuhan:**
  - Proposal luar biasa dalam mengangkat isu *Last-Mile Evacuation Bottleneck* jam 02.00 dini hari di bantaran sungai (DAS Citarum Baleendah).
  - Skema privasi *Local-First Architecture* (Bab 5) sangat kuat: data sensitif kerentanan warga tersimpan di SQLite SQLCipher lokal di gawai Ketua RT, dan hanya foto mistar air anonim yang dikirimkan ke cloud Vertex AI.
  - Protokol *Reject-by-Default* (Bab 9.1) dengan ambang batas luminansi ($\ge 25$), oklusi sampah ($< 40\%$), dan keyakinan model ($\ge 0,70$) merupakan penerapan teladan prinsip keselamatan sistem berisiko tinggi.
- **Temuan Kritis & Rekomendasi:**
  - *Penggunaan Kata "Zero":* Pada Bab 7.2 subjudul tertulis *"Zero-Cost to Vulnerable Residents"* dan *"Zero-Cost to Citizens"*. Meskipun maksudnya adalah kebijakan harga gratis bagi warga (dibiayai APBDesa/CSR), penggunaan kata *"Zero"* berpotensi menimbulkan salah persepsi terhadap aturan larangan superlatif AGENT.md Bagian 3. Disarankan diganti menjadi frasa netral: *"Layanan Bebas Biaya untuk Warga Rentan (Subdisi APBDesa & CSR)"*.
  - *Kelayakan Teknis Offline TTS Bahasa Daerah:* Bab 6.2 dan Bab 8 mengklaim bahwa saat internet mati, sintesis suara bahasa Sunda/Jawa dapat berjalan offline via Web Speech API atau Piper ONNX di ponsel. Kenyataannya, Web Speech API Android tidak memiliki modul wicara bahasa Sunda/Jawa bawaan, dan Piper ONNX belum memiliki model akustik bahasa Sunda yang siap pakai. Disarankan menegaskan bahwa siaran darurat luring menggunakan rekaman audio template lokal (*pre-recorded audio prompts*) yang digabungkan secara dinamis.

---

## 4. Daftar Temuan Berdasarkan Tingkat Keparahan (Severity Index)

### 4.1 Temuan Kritis (Critical Findings — Wajib Diperbaiki Sebelum Approval)
- **[CRITICAL-01] [SakuSobat AI — Baris 174–181 & 127] Inkonsistensi Aritmatika & Kontradiksi Angka Safe-to-Spend:**
  - *Lokasi:* `plans/plan_daily_living_sakusobat_iter1.md`, Bab 3.1 (baris 127), Bab 2.3 (baris 84–85), Bab 4.1 (baris 174–181).
  - *Masalah:* Penjumlahan pos wajib di teks menghasilkan Rp 4.350.000, tetapi angka yang dimasukkan ke rumus pengurangan adalah Rp 5.450.000 (selisih Rp 1.100.000). Nilai jatah harian tertulis Rp 82.500 di diagram alur dan Rp 68.333 di kalkulasi teks. Pendapatan di Persona tertulis Rp 8.300.000 tetapi di rumus tertulis Rp 7.500.000.
  - *Dampak:* Mengikis kredibilitas proposal di hadapan juri teknis ITB yang melakukan hitung ulang angka secara mandiri.
  - *Rekomendasi Perbaikan Eksak:* Sinkronkan seluruh data ke satu sumber kebenaran (misalnya: Pemasukan $I = \text{Rp } 7.500.000$; Pos Wajib $O_{fixed} = \text{Rp } 4.350.000$; Listrik/Air = Rp 300.000; Tabungan $S = \text{Rp } 500.000$; Buffer Kultural $B_{cult} = \text{Rp } 300.000$. Total Pengurang = Rp 5.450.000. Sisa $D_{flex} = \text{Rp } 2.050.000$. Jatah harian $J_{daily} = 2.050.000 / 30 = \mathbf{\text{Rp } 68.333 / \text{hari}}$). Perbarui angka pada diagram Bab 3.1 dari Rp 82.500 menjadi **Rp 68.333**.

### 4.2 Temuan Mayor (Major Findings — Perbaikan Kualitas Rekayasa)
- **[MAJOR-01] [SakuSobat AI — Baris 286–298] Skema Pydantic Tidak Mendukung Transaksi Majemuk:**
  - *Lokasi:* `plans/plan_daily_living_sakusobat_iter1.md`, Bab 5.2.
  - *Masalah:* `FinancialTransactionOutput` hanya memproses satu transaksi tunggal.
  - *Rekomendasi:* Ubah struktur skema menjadi kontainer list:
    ```python
    class SingleExpenseItem(BaseModel):
        merchant_name: str
        amount: int
        category: TransactionCategory
        payment_method: str

    class FinancialTransactionOutput(BaseModel):
        is_valid_transaction: bool
        items: List[SingleExpenseItem]
        total_amount: int
        confidence_score: float
    ```

- **[MAJOR-02] [WargaSiaga AI — Baris 419 & 499] Kelayakan Model Wicara Offline Bahasa Daerah (Sunda/Jawa):**
  - *Lokasi:* `plans/plan_community_impact_wargasiaga_iter1.md`, Bab 6.2 baris 419.
  - *Masalah:* Mengklaim sintesis suara wicara bahasa Sunda/Jawa offline menggunakan Web Speech API / Piper ONNX saat pemadaman total. Android Web Speech API tidak mendukung bahasa Sunda.
  - *Rekomendasi:* Ganti mekanisme offline dengan *audio concatenative playback* menggunakan rekaman suara asli (.wav) per angka dan frasa yang tersimpan lokal di memori PWA gawai.

### 4.3 Temuan Minor & Rekomendasi Pertahanan Adversarial (Minor / Defense Improvements)
- **[MINOR-01] [NetraFin AI — Baris 284–288] Penanganan Alias Nama Merchant QRIS:** Tambahkan klausul bahwa pencocokan Tag 59 ASPI mentoleransi daftar alias nama toko dan nama pemilik rekening terdaftar untuk mencegah *false rejection*.
- **[MINOR-02] [MedisAsih AI — Baris 401–403] Batas Waktu Retensi Data Log:** Tambahkan klausul bahwa log teks percakapan dan metadata jadwal minum obat dienkripsi dan memiliki batas retensi default (misalnya 180 hari) sebelum diarsipkan atau dihapus secara otomatis.
- **[MINOR-03] [WargaSiaga AI — Baris 469–470] Sanitasi Istilah "Zero-Cost":** Ganti frasa *"Zero-Cost to Citizens"* dengan *"Layanan Bebas Biaya untuk Warga Rentan"* guna menghindari kata terlarang "zero".

---

## 5. Panduan Tindak Lanjut untuk Iterasi 2 (Actionable Next Steps)

Untuk menuntaskan siklus peninjauan dan mencapai status **FULL APPROVAL**:
1. Lakukan pembaruan terarah pada file `plans/plan_daily_living_sakusobat_iter1.md` sesuai petunjuk pada temuan **[CRITICAL-01]** dan **[MAJOR-01]**.
2. Terapkan penyempurnaan kecil pada `plans/plan_community_impact_wargasiaga_iter1.md` (temuan **[MAJOR-02]** dan **[MINOR-03]**).
3. Setelah revisi dilakukan, simpan file hasil pembaruan sebagai iterasi berikutnya atau perbarui file terkait, dan ajukan kembali untuk verifikasi akhir.
