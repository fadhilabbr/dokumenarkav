# EKSPLORASI SUBTEMA 2: HEALTH & WELLBEING — HACKVIDIA 11.0 ITB
## Analisis Celah Eksisting, Standar Keselamatan Klinis HCAI, dan 5 Ide Solusi Baru yang Orisinal & Membumi di Indonesia

**Dokumen:** `plan2/03_ide_health_wellbeing.md`  
**Kompetisi:** Hackvidia 11.0 (Arkavidia — HMIF STEI ITB)  
**Tema Sentral:** *"Human-Centered Engineering in the AI Era"*  
**Standar Kepatuhan:** `AGENT.md` (Khususnya Seksi 2, 4, 5, 6, 7, 8, 9, 10, dan Checklist Seksi 12)  
**Tanggal Verifikasi Model, Harga & Data:** 2026-12-01  
**Kurs Acuan Konservatif:** USD 1 = Rp 16.000 `[ASUMSI: perlu pengecekan kurs BI aktual saat implementasi]`

---

## BAGIAN A: ANALISIS SUBTEMA HEALTH & WELLBEING DALAM KONTEKS HCAI HACKVIDIA 11.0

### A.1 Posisi Strategis Health & Wellbeing dalam Tema *"Human-Centered Engineering in the AI Era"*
Subtema **Health & Wellbeing** merupakan salah satu arena paling bernilai empati sekaligus paling berisiko tinggi dalam Hackvidia 11.0 ITB. Di Indonesia, tantangan kesehatan tidak semata-mata kekurangan dokter atau peralatan canggih di rumah sakit rujukan tersier, melainkan **kesenjangan literasi, keterlambatan deteksi tanda bahaya di rumah, jarak geografis ke fasilitas kesehatan tingkat pertama (FKTP), serta beban ekonomi biaya tidak langsung** bagi keluarga pekerja informal.

Dalam kerangka **Human-Centered Artificial Intelligence (HCAI)** (Shneiderman & Norman), rekayasa sistem kesehatan harus berdiri di kuadran **Otomasi Mesin Terarah Tinggi + Kendali Manusia Tinggi (*High Machine Automation + High Human Control*)**. AI dilarang keras mengambil peran sebagai "dokter otonom" atau *black-box diagnostician*. Sebaliknya, AI bertugas menurunkan beban kognitif (merangkum catatan medis rumit, memantau pola keluhan harian, memandu gerakan rehabilitasi, atau menandai anomali lingkungan fisik yang tampak) sambil menjaga **keputusan klinis, otorisasi medis, dan intervensi darurat tetap di tangan tenaga kesehatan (nakes) atau pengguna yang teredukasi**.

### A.2 Batas Etis, Hukum, dan Keselamatan Klinis Wajib (`AGENT.md` Seksi 8)
Berbeda dengan aplikasi produktivitas biasa, kegagalan pada domain kesehatan (*false negative* yang menunda pasien ke IGD, atau *false positive* yang memicu saran pengobatan keliru) dapat berakibat kecacatan permanen atau kematian. Oleh karena itu, seluruh ide dalam dokumen ini terikat pada 7 pagar rekayasa wajib dari `AGENT.md` Seksi 8:
1. **Non-Diagnosis Eksplisit:** Setiap sistem wajib menyatakan secara terbuka di antarmuka dan alur suara bahwa sistem **bukan alat diagnosis medis, bukan pengganti dokter/bidan/fisioterapis, dan tidak berwenang meresepkan atau mengubah dosis obat**.
2. **Reject-by-Default (Menolak dan Merujuk sebagai Jalur Utama):** Saat citra buram, input bertentangan, atau muncul gejala bahaya (*red flag*), sistem tidak menebak atau menenangkan pengguna secara semu, melainkan menolak menyimpulkan dan langsung menampilkan jalur rujukan ke tenaga kesehatan/fasilitas darurat terdekat.
3. **Larangan Menampilkan Skor Keyakinan Model sebagai Kepastian:** Sistem tidak boleh mencetak label seperti "99% aman" atau "95% sehat" karena skor probabilistik LLM/VLM tidak terkalibrasi secara klinis.
4. **Sumber Kebenaran Terverifikasi Manusia (*Human-Verified Source of Truth*):** Data dasar pasien (rencana perawatan, jadwal kontrol, rentang gerak aman, atau riwayat kehamilan dari Buku KIA) dikonfirmasi oleh nakes atau pendamping manusia saat *onboarding*, bukan semata-mata mengandalkan OCR mentah berulang kali.
5. **Kebutuhan Validator Klinis Ahli:** Aturan triase, protokol tanda bahaya, dan daftar tilik klinis wajib ditinjau oleh validator ahli (dokter, bidan, perawat, fisioterapis, atau ahli K3) sebelum uji lapangan. Selama belum diaudit klinis, statusnya ditulis jujur sebagai `[BELUM DIUJI SECARA KLINIS]` dan rencana validasi.
6. **Penanganan Mode Kegagalan Berbahaya:** Setiap ide memetakan mode kegagalan spesifik (misalnya *false reassurance* pada preeklamsia, salah baca angka lab, cedera gerak pasca-stroke, *microsleep* kurir, atau salah kira jentik DBD) lengkap dengan mekanisme pencegahannya.
7. **Kepatuhan Data Pribadi Kesehatan (UU PDP No. 27 Tahun 2022):** Data kesehatan tergolong **data pribadi spesifik** berdasarkan UU PDP No. 27/2022 yang menuntut persetujuan eksplisit (*explicit consent*) dari subjek data (termasuk ibu, lansia, atau pasien yang didampingi keluarganya), minimisasi data, serta transparansi pemrosesan pihak ketiga lintas negara (*Data Flow Trace* jujur).

### A.3 Pemetaan Portofolio Eksisting & Analisis Celah (*Whitespace Gap Analysis*)
Untuk memastikan tidak ada duplikasi atau tumpang tindih dengan **12 ide eksisting di `plans/`**, berikut pemetaan batas cakupan portofolio yang sudah ada beserta celah nyata Health & Wellbeing yang masih kosong:

| Ide Eksisting di `plans/` | Subtema | Fokus Spesifik Eksisting (DILARANG DITIRU) | Celah Kesehatan & Kesejahteraan yang Masih Kosong |
|---|---|---|---|
| **SobatTenang AI** | Health & Wellbeing | Pertolongan pertama psikososial, CBT ringan remaja/mahasiswa, deteksi krisis bunuh diri | Kesehatan fisik maternal/nifas, literasi medis pasca-rawat inap, rehabilitasi fisik, K3 pekerja, kesehatan lingkungan rumah |
| **PanduGula AI** | Health & Wellbeing | Dekonstruksi glikemik foto piring warteg & substitusi makanan untuk pencegahan diabetes | Intervensi non-nutrisi: keselamatan kehamilan/nifas, pemahaman resume medis & pra-operasi, fisioterapi, K3, vektor penyakit |
| **MedisAsih AI** | Daily Living | Kepatuhan minum obat rutin (polifarmasi tablet/blister) lansia via voice note WA & keluarga perantau | Pemahaman instruksi pulang rawat inap non-obat (perawatan luka, puasa pra-operasi, masa berlaku rujukan), fisioterapi aktif |
| **KaderAsih AI** | Community Impact | Pengukuran panjang badan balita (ArUco) & resep MPASI oleh kader Posyandu untuk stunting | Pemantauan tanda bahaya ibu hamil risiko tinggi & nifas 42 hari di rumah, serta inspeksi sarang nyamuk DBD & pemicu ISPA di rumah |
| **SuaraWarga AI** | Inclusive Access | Penerjemah dokumen birokrasi publik (IKD, bansos, kelurahan) & anti-calo bagi warga minim literasi | Penerjemahan resume pulang rumah sakit, hasil lab klinis, dan instruksi persiapan pra-operasi berbasis validasi perawat |
| **TuliSapa AI** | Inclusive Access | Kios komunikasi kartu visual/isyarat bagi warga Tuli di loket layanan publik | Pemanduan pose gerak rehabilitasi pasien pasca-stroke/cedera muskuloskeletal oleh fisioterapis |
| **WargaSiaga AI** | Community Impact | Peringatan dini banjir RT/RW (foto mistar air sungai) & triase evakuasi rumah rentan | Pencegahan penyakit lingkungan dalam rumah tangga sehari-hari (ISPA balita & vektor DBD) |
| **SakuSobat, NetraFin, Naluri, TerampilVokasi, PasarLokal** | Daily Living, Inclusive, Learning, Community | Arus kas warung, transaksi tunanetra QRIS, PR sokratik siswa, video kompetensi SMK, harga/stok pasar basah | Keselamatan kerja fisik (K3), pencegahan kelelahan/*microsleep*, dan ergonomi kurir/pengemudi/buruh shift |

Dari celah kosong tersebut, dirumuskan **5 ide solusi baru** yang berdiri di ruang masalah berbeda satu sama lain, tidak bersinggungan dengan 12 ide eksisting, dan layak dibangun sebagai inti prototipe pada sprint 24 jam Hackvidia 11.0:
1. **BundaJaga AI** — Pendamping pemantauan tanda bahaya kehamilan risiko tinggi & masa nifas 42 hari berbasis Buku KIA.
2. **PulihSadar AI** — Penerjemah resume pulang rawat inap, daftar tilik persiapan pra-operasi, dan pemantau luka/rujukan klinis pasca-perawatan.
3. **GerakPulih AI** — Pendamping latihan fisioterapi mandiri di rumah pasca-stroke dan cedera sendi berbasis pelacakan pose *on-device* dengan batas keamanan terapis.
4. **RagaKerja AI** — Asisten pencegahan kelelahan berbahaya (*fatigue*), hidrasi, dan ergonomi kerja untuk pekerja shift, kurir logistik, dan pengemudi daring.
5. **UdaraRumah AI** — Inspektor risiko lingkungan rumah tangga (ventilasi, paparan asap, kelembapan, dan penampungan air) untuk pencegahan ISPA balita dan DBD.

---

## BAGIAN B: 5 IDE SOLUSI BARU SUBTEMA HEALTH & WELLBEING

Setiap solusi subtema **Health & Wellbeing** telah dipisahkan menjadi dokumen mandiri agar mudah dibaca, dibandingkan, dan dikembangkan ke tahap Preliminary:

| ID | Nama Solusi | Tagline | Berkas Mandiri |
|---|---|---|---|
| **HW-01** | [**BundaJaga AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_health_wellbeing_bundajaga_ai.md) | *Pendamping Pemantauan Tanda Bahaya Kehamilan Risiko Tinggi & Masa Nifas 42 Hari Berbasis Buku KIA untuk Ibu dan Bidan Desa* | `plan_health_wellbeing_bundajaga_ai.md` |
| **HW-02** | [**PulihSadar AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_health_wellbeing_pulihsadar_ai.md) | *Penerjemah Resume Pulang Rawat Inap, Daftar Tilik Persiapan Pra-Operasi & Pemantau Tanda Bahaya Luka Berbasis Konfirmasi Perawat* | `plan_health_wellbeing_pulihsadar_ai.md` |
| **HW-03** | [**GerakPulih AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_health_wellbeing_gerakpulih_ai.md) | *Pendamping Latihan Fisioterapi Mandiri di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose On-Device dengan Batas Keamanan Terapis* | `plan_health_wellbeing_gerakpulih_ai.md` |
| **HW-04** | [**RagaKerja AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_health_wellbeing_ragakerja_ai.md) | *Asisten Manajemen Kelelahan, Hidrasi & Ergonomi Kerja untuk Pekerja Shift, Kurir Logistik, dan Pengemudi Daring* | `plan_health_wellbeing_ragakerja_ai.md` |
| **HW-05** | [**UdaraRumah AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_health_wellbeing_udararumah_ai.md) | *Inspektor Risiko Lingkungan Rumah Tangga Berbasis Foto untuk Pencegahan ISPA Balita dan Pemberantasan Sarang Nyamuk DBD* | `plan_health_wellbeing_udararumah_ai.md` |

---

## RINGKASAN PERBANDINGAN 5 IDE BARU (CEK CEPAT ANTI-TUMPANG TINDIH & KEPATUHAN `AGENT.md`)

| Nama Ide | Domain Masalah Unik | Pembeda dari 12 Ide Eksisting | Perilaku *Reject-by-Default* & Non-Diagnosis | Validator Klinis yang Dibutuhkan (Rencana) | Margin AI vs Margin Kotor Riil |
|---|---|---|---|---|---|
| **BundaJaga AI** | Ibu hamil risiko tinggi & nifas 42 hari (Buku KIA) | Beda dari *KaderAsih* (balita stunting) & *MedisAsih* (pil lansia) | Menolak menenangkan gejala bahaya kebidanan; langsung rujuk Bidan/PONED/119 | Bidan koordinator / Dokter Sp.OG | 94,1% vs 41,6% |
| **PulihSadar AI** | Literasi resume pulang rawat inap, pra-operasi & hasil lab | Beda dari *SuaraWarga* (birokrasi) & *MedisAsih* (polifarmasi rutin) | Menolak tulisan buram, menolak tafsir lab tanpa rentang tercetak, rujuk IGD bila luka infeksi | Perawat *discharge* / Dokter umum RS | 98,0% vs 56,5% |
| **GerakPulih AI** | Fisioterapi mandiri pasca-stroke & sendi (*pose on-device*) | Beda dari *TuliSapa* (isyarat Tuli) & *KaderAsih* (ArUco balita) | Henti sesi instan bila pusing/nyeri; tolak latih jika visibilitas kamera <0,65 | Fisioterapis ber-STR / Dokter Sp.KFR | 98,3% vs 62,4% |
| **RagaKerja AI** | K3 fisik, *fatigue/microsleep* & ergonomi pekerja shift/kurir | Beda dari *SakuSobat* (keuangan) & *SobatTenang* (mental remaja) | Mengunci mode istirahat wajib saat gejala *near-miss microsleep* / nyeri dada; tidak aktif saat mengemudi | Dokter Spesialis Okupasi (Sp.Ok) / Ahli K3 | 96,7% vs 59,2% |
| **UdaraRumah AI** | Risiko lingkungan rumah terhadap ISPA balita & sarang DBD | Beda dari *WargaSiaga* (banjir RT) & *KaderAsih* (gizi balita) | Menolak inspeksi rumah jika balita sedang demam/sesak akut (rujuk MTBS/Puskesmas terlebih dahulu) | Ahli Kesehatan Lingkungan / Dokter Puskesmas | 99,4% vs 55,5% |
