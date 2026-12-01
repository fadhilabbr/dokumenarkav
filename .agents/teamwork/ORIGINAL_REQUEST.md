# Original User Request

## Approved Task Prompt — 2026-11-12T18:18:30Z

Eksplorasi dan penyusunan proposal serta cetak biru rekayasa sistem untuk ide-ide solusi baru yang orisinal, berdampak nyata, dan membumi dalam kompetisi Hackvidia 11.0 ITB bertema "Human-Centered Engineering in the AI Era".

Working directory: d:\projects_vsssl\ARKAVIDIA
Integrity mode: development

Reference material:
- `d:\projects_vsssl\ARKAVIDIA\AGENT.md` (Panduan Anti-Halusinasi untuk Penulisan Proposal & Dokumen Teknis, termasuk Checklist Seksi 12)
- Berkas referensi portofolio solusi yang sudah ada di `d:\projects_vsssl\ARKAVIDIA\plans/`:
  - `plan_inclusive_access_netrafin_iter1.md`
  - `plan_inclusive_access_tulisapa_iter1.md`
  - `plan_daily_living_medisasih_iter1.md`
  - `plan_daily_living_sakusobat_iter1.md`
  - `plan_health_wellbeing_sobattenang_iter1.md`
  - `plan_learning_growth_naluri_iter1.md`
  - `plan_community_impact_kaderasih_iter1.md`
  - `plan_community_impact_wargasiaga_iter1.md`
  - `plan_overview_master_strategy_iter1.md`
  - `plan_inclusive_access_netrafin_master_iter1.md`

## Requirements

### R1. Eksplorasi Ide Solusi Baru Berorientasi Masalah Nyata
Mengeksplorasi dan merumuskan ide solusi baru yang segar, orisinal, dan membumi untuk menyelesaikan permasalahan nyata di Indonesia yang belum tersentuh oleh 8 solusi yang telah ada. Tim memiliki keleluasaan menentukan jumlah ide dan subtema Hackvidia 11.0 ITB (Daily Living, Health & Wellbeing, Inclusive Access, Learning & Growth, Community Impact) berdasarkan analisis gap kebutuhan akar rumput (misalnya: rantai pasok pangan/pasar lokal, penyerapan kerja vokasi/SMK, edukasi nutrisi diabetes makanan lokal, aksesibilitas layanan birokrasi warga minim literasi, atau domain riil lainnya).

### R2. Penyusunan Dokumen Proposal & Cetak Biru Rekayasa Lengkap
Menyusun setiap ide yang dipilih langsung menjadi dokumen proposal dan cetak biru rekayasa sistem komprehensif mengikuti standar struktur dokumen yang sudah ada di folder `plans/` (~700 baris dengan 8 bab terstruktur, mencakup Visi HCAI, Dekonstruksi Masalah, Target Pengguna & Persona Hipotesis, Arsitektur Sistem AI Multimodal & Data Flow Trace, Cetak Biru Eksekusi 24 Jam Final Stage ITB, Kelayakan Bisnis & Monetisasi, Penyelarasan Kriteria Penilaian, serta Dampak Sosial & Etika AI). Seluruh berkas disimpan di `d:\projects_vsssl\ARKAVIDIA\plans/` dengan format penamaan wajib `plan_[subtema]_[nama solusi]_[iterasi keberapa].md`.

### R3. Kepatuhan Mutlak Panduan Anti-Halusinasi AGENT.md
Setiap dokumen yang disusun wajib mematuhi seluruh aturan kerja pada `AGENT.md`:
1. Tidak ada klaim superlatif atau fiktif: dilarang mencantumkan skor juri buatan ("96/100", "rekomendasi juara #1"), klaim kepatuhan hukum/teknis absolut ("100% patuh", "zero leakage", "nol halusinasi"), deteksi sensor yang melanggar hukum fisika, atau klaim bypass keamanan pihak ketiga.
2. Setiap angka statistik dan data prevalensi wajib mencantumkan sumber resmi nyata dengan tahun publikasi (BPS, Bank Indonesia, OJK, BNPB, Kemenkes, Kemendikbud, paper ilmiah), atau wajib diberi label status epistemik eksplisit: `[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, `[HIPOTESIS]`, `[BELUM DIUJI]`, `[SIMULASI]`.
3. Pemisahan jujur cakupan hackathon 24 jam di ITB: pemisahan tegas antara apa yang benar-benar dapat dibangun dan didemokan live, apa yang disimulasikan/cached, serta pengakuan terbuka atas keterbatasan sistem dan failure mode.

## Acceptance Criteria

### Berkas dan Struktur Output
- [ ] Seluruh berkas proposal baru tersimpan di direktori `d:\projects_vsssl\ARKAVIDIA\plans/`
- [ ] Format penamaan setiap berkas mengikuti pola: `plan_[subtema]_[nama solusi]_[iterasi keberapa].md`
- [ ] Setiap berkas proposal memuat dokumen terstruktur 8 bab lengkap (~700 baris) dengan cakupan Visi HCAI, Latar Belakang & Dekonstruksi Kritis, Target Pengguna & Persona Hipotesis, Arsitektur Sistem & Data Flow Trace, Cetak Biru Eksekusi 24 Jam ITB, Kelayakan Bisnis & Unit Economics, Penyelarasan Kriteria Penilaian, serta Dampak Sosial, Etika AI & Mitigasi Risiko

### Kepatuhan Anti-Halusinasi dan Integritas Data (AGENT.md)
- [ ] Lulus evaluasi kepatuhan berdasarkan Checklist Seksi 12 pada `d:\projects_vsssl\ARKAVIDIA\AGENT.md`
- [ ] Bebas dari skor penilaian juri buatan, klaim absolut tidak terbukti ("100%", "zero error"), dan klaim keunikan tanpa riset
- [ ] Setiap angka statistik dan data memiliki sitasi sumber resmi nyata beserta tahun, atau menggunakan label status epistemik yang sesuai (`[TERVERIFIKASI]`, `[ASUMSI]`, `[TARGET]`, `[HIPOTESIS]`, `[BELUM DIUJI]`, `[SIMULASI]`)
- [ ] Bab eksekusi 24 jam memuat matriks pemisahan tegas cakupan MVP: live stage demo, simulasi, dan roadmap, disertai pengakuan failure mode dan strategi fallback offline
