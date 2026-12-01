# ANALISIS SUBTEMA INCLUSIVE ACCESS & 5 IDE SOLUSI BARU HACKVIDIA 11.0 ITB

**Identifikasi Dokumen:** `plan2/04_ide_inclusive_access.md`  
**Subtema:** Inclusive Access (Tema Utama: *"Human-Centered Engineering in the AI Era"*)  
**Tanggal Penyusunan & Verifikasi Model/Harga:** 2026-12-01  
**Standar Kepatuhan:** `AGENT.md` (Anti-Halusinasi, Label Epistemik Wajib, Data Flow Trace, Anti-Disability Dongle, & Checklist Seksi 12)  
**Batasan Ruang Lingkup:** Dokumen eksplorasi ide baru yang sepenuhnya terpisah dari 12 ide eksisting di `plans/`.

---

## BAGIAN A: ANALISIS SUBTEMA INCLUSIVE ACCESS

### A.1 Hakikat Inclusive Access dalam Paradigma HCAI Hackvidia 11.0
Dalam kerangka *Human-Centered Artificial Intelligence* (HCAI) oleh Ben Shneiderman dan Don Norman—yang memadukan **Otomasi Mesin Tingkat Tinggi (*High Machine Automation*)** dan **Kendali Manusia Tingkat Tinggi (*High Human Control*)**—subtema **Inclusive Access** bukan sekadar membuat fitur aksesibilitas tambahan (*bolt-on accessibility*). Fokus utamanya adalah meruntuhkan hambatan sistemik (*systemic barriers*) yang membuat kelompok rentan kehilangan agensi, martabat, keselamatan hukum, atau partisipasi ekonomi.

Pergeseran desain yang dituntut Hackvidia 11.0 adalah beranjak dari **model medis disabilitas** (menganggap tubuh atau kognisi pengguna sebagai "masalah yang harus diperbaiki mesin") menuju **model sosial aksesibilitas**:
1. **Lingkungan dan format informasi yang gagal menyesuaikan diri** (teks hukum berbelit, trotoar terputus, dasbor toko daring yang hanya ramah motorik halus, layanan publik berbasis 4G penuh) adalah akar eksklusi yang harus direkayasa ulang.
2. **AI berperan sebagai kopilot adaptif (*adaptive scaffolding*)**, bukan pengambil keputusan otonom yang berbicara atas nama kelompok marginal tanpa hak veto manusia.
3. **Mandat Regulasi Nasional:** Rekayasa aksesibilitas di Indonesia memiliki pijakan hukum jelas pada **UU No. 8 Tahun 2016 tentang Penyandang Disabilitas** `[TERVERIFIKASI: Lembaran Negara RI, 2016]` (hak aksesibilitas fisik, informasi, dan kesempatan kerja) serta **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)** `[TERVERIFIKASI: Lembaran Negara RI, 2022]` yang mengkategorikan data kesehatan, biometrik, dan disabilitas sebagai data pribadi spesifik yang memerlukan persetujuan eksplisit.

### A.2 Penolakan Tegas terhadap *"The Disability Dongle"* & Klaim Komunitas Palsu
Sesuai `AGENT.md` Seksi 10, dokumen ini menolak dua pola cacat desain yang sering muncul dalam kompetisi teknologi inklusif:

1. **Penolakan terhadap *"The Disability Dongle"*** (istilah Liz Jackson untuk perangkat/solusi berteknologi tinggi yang dibuat tanpa riset kebutuhan nyata dan justru membebani pengguna):
   - **Klise yang Ditolak:** Kamera web 2D yang diklaim dapat menerjemahkan bahasa isyarat kontinu secara penuh, kacamata pintar berbiaya jutaan rupiah yang diklaim "menggantikan mata", sensor LiDAR mahal yang ditempel ke kursi roda, atau klaim bahwa LLM dapat "mendiagnosis dan menyembuhkan" autisme/disleksia.
   - **Prinsip Pengganti:** Memanfaatkan perangkat keras yang sudah dimiliki masyarakat (ponsel Android kelas pemula, peramban web standar WCAG AAA, SMS 2G, atau terminal kios sederhana di balai desa/tempat kerja) serta memisahkan secara tegas peran probabilistik AI dari logika deterministik dan pengawasan manusia.

2. **Kejujuran Klaim Keterlibatan Komunitas (`AGENT.md` Seksi 10):**
   - Seluruh profil pengguna pada dokumen ini diberi label eksplisit **`[PERSONA HIPOTESIS]`**.
   - **Belum ada wawancara pengguna, FGD, atau uji coba lapangan nyata yang dilakukan pada tahap eksplorasi ide ini.** Oleh karena itu, dokumen ini tidak mengklaim "telah dikonsultasikan dengan komunitas X" atau "telah memenuhi *Nothing About Us Without Us*". Sebaliknya, setiap ide menyertakan **Rencana Validasi Komunitas & Validator Ahli** yang wajib dijalankan sebelum pengembangan menuju tahap produksi.

### A.3 Peta Celah (*Whitespace*) di Luar 12 Ide Eksisting `plans/`
Agar portofolio solusi baru tidak tumpang tindih dengan 12 ide yang telah ada, berikut pemetaan wilayah masalah yang sudah terisi versus celah nyata Indonesia yang masih kosong:

| Ide Eksisting di `plans/` | Subtema | Wilayah Masalah yang Sudah Diisi | Celah yang Sengaja Ditinggalkan / Masih Kosong |
|---|---|---|---|
| **TuliSapa AI** | Inclusive Access | Komunikasi dua arah Teman Tuli dan petugas loket Puskesmas/Kelurahan (kios piktogram & gestur terbatas). | Aksesibilitas bagi disabilitas kognitif/neurodivergen di tempat kerja; akses mobilitas fisik ruang kota. |
| **NetraFin AI** | Inclusive Access | Otonomi pembayaran QRIS, panduan haptik kamera, & deteksi stiker QRIS palsu bagi tunanetra. | Akses kreator/penjual disabilitas motorik/fisik mengelola pesanan toko daring secara mandiri. |
| **SuaraWarga AI** | Inclusive Access | Pengisian formulir birokrasi domestik (F-1.01, PTSL, BPJS PBI) via kamera ponsel & suara Jawa/Sunda untuk lansia berliterasi rendah. | Kontrak kerja lintas negara/bahasa bagi PMI & PRT rentan; wilayah 3T tanpa 4G/tanpa smartphone. |
| **9 Ide Subtema Lain** | Daily Living, Health, Learning, Community | *SakuSobat* (kas warung), *MedisAsih* (obat lansia), *SobatTenang* (kesehatan mental remaja), *PanduGula* (nutrisi diabetes), *Naluri* (PR matematika/sains), *TerampilVokasi* (video kompetensi SMK), *KaderAsih* (stunting Posyandu), *WargaSiaga* (banjir RT/RW), *PasarLokal* (rantai pasok pasar). | Belum ada solusi untuk: (1) pekerja neurodivergen/kognitif, (2) pengguna kursi roda di transportasi publik, (3) audit kontrak kerja PMI/PRT, (4) dasbor penjual aksesibel bagi perajin disabilitas, dan (5) layanan 3T berbasis luring/SMS 2G. |

Berdasarkan statistik makro Badan Pusat Statistik (BPS), estimasi jumlah penyandang disabilitas di Indonesia berkisar antara **17,8 juta jiwa** (berdasarkan pemutakhiran Regsosek 2022 yang dirujuk dalam publikasi BPS/lembaga negara 2024–2025 untuk kategori disabilitas ringan hingga berat) `[TERVERIFIKASI: Integrasi data Regsosek 2022 / publikasi BPS & lembaga negara, 2024–2025]` hingga **22,97 juta jiwa (~8,5% populasi)** `[TERVERIFIKASI: BPS Susenas, 2020; dirujuk dalam publikasi makro Kemenko PMK/KemenPUPR, 2023]` bergantung definisi ambang kesulitan fungsional. Dari populasi tersebut, sekitar **17 juta jiwa berada pada usia produktif**, namun tingkat partisipasi kerjanya baru berkisar **23%–45%** dan didominasi sektor informal/wirausaha `[TERVERIFIKASI: Analisis data BPS Sakernas/Susenas, 2023–2024]`. Di sisi geografis, survei APJII bersama BAKTI Kominfo di daerah 3T menunjukkan bahwa meskipun penetrasi internet mencapai **82,6%**, masih terdapat **17,4% penduduk daerah 3T yang belum terhubung internet**, dan wilayah 3T hanya menyumbang **1,91%** pengguna internet nasional `[TERVERIFIKASI: Survei APJII & BAKTI Kominfo Daerah Tertinggal, 2024]`. Lima ide baru pada Bagian B dirumuskan langsung untuk mengisi celah-celah tersebut.

---

## BAGIAN B: 5 IDE SOLUSI BARU INCLUSIVE ACCESS

Setiap solusi subtema **Inclusive Access** telah dipisahkan menjadi dokumen mandiri agar mudah dibaca, dibandingkan, dan dikembangkan ke tahap Preliminary:

| ID | Nama Solusi | Tagline | Berkas Mandiri |
|---|---|---|---|
| **IA-01** | [**RagamBaca AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_inclusive_access_ragambaca_ai.md) | *Kopilot Adaptasi Instruksi Kerja Easy-Read & Dukungan Regulasi Sensori bagi Pekerja Disabilitas Kognitif, Disleksia, dan Autisme* | `plan_inclusive_access_ragambaca_ai.md` |
| **IA-02** | [**JalurSetara AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_inclusive_access_jalursetara_ai.md) | *Navigator Rute Bebas-Hambatan Terverifikasi Komunitas untuk Pengguna Kursi Roda & Mobilitas Terbatas di Transportasi Publik Indonesia* | `plan_inclusive_access_jalursetara_ai.md` |
| **IA-03** | [**LindungMigran AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_inclusive_access_lindungmigran_ai.md) | *Auditor Klausul Kontrak Kerja Lintas Bahasa & Kopilot Eskalasi Hak bagi Calon Pekerja Migran Indonesia dan Pekerja Rumah Tangga Rentan* | `plan_inclusive_access_lindungmigran_ai.md` |
| **IA-04** | [**KaryaAkses AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_inclusive_access_karyaakses_ai.md) | *Studio Toko Daring Aksesibel Berbasis Kontrol Adaptif & Kopilot Pemenuhan Pesanan untuk Perajin dan Kreator Penyandang Disabilitas* | `plan_inclusive_access_karyaakses_ai.md` |
| **IA-05** | [**Pijar3T AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_inclusive_access_pijar3t_ai.md) | *Kios Balai Desa Luring-Utama & Jembatan SMS 2G untuk Akses Hak Layanan Publik, Beasiswa Inklusif, dan Pengaduan Warga Daerah 3T* | `plan_inclusive_access_pijar3t_ai.md` |

---

## RINGKASAN KOMPARATIF 5 IDE BARU (Kepatuhan Anti-Halusinasi `AGENT.md`)

| Nama Ide | Fokus Kelompok & Celah | Peran AI Probabilistik | Komponen Deterministik & HCAI Control | Biaya AI vs COGS Riil / Unit | Margin AI vs Margin Kotor Riil |
|---|---|---|---|---|---|
| **RagamBaca AI** | Disabilitas kognitif, disleksia, autisme di tempat kerja | Pemecahan SOP ke draf *Easy-Read* (`gpt-4o-mini` / `Gemini 3.8 Flash`), transkripsi (`gpt-transcribe`), & Google Cloud TTS WaveNet | Validasi panjang & angka keselamatan + **Persetujuan Penyelia** | Rp 3.979 vs Rp 11.479 (Harga Rp 25.000) | 84,1% vs **54,1%** |
| **JalurSetara AI** | Pengguna kursi roda & mobilitas terbatas di ruang kota/transit | Klasifikasi foto hambatan (`Gemini 3.8 Flash`) setelah blur di browser | Perutean graf NetworkX/OSM + TTL + **Konfirmasi Komunitas** | Rp 1.920 vs Rp 9.920 (Harga Rp 15.000) | 87,2% vs **33,9%** |
| **LindungMigran AI** | Calon PMI & PRT rentan kontrak kerja lintas bahasa | OCR multibahasa (`Gemini 3.8 Flash`), penjelas (`gpt-4o-mini`), & Google Cloud TTS WaveNet | Mesin aturan *red-flag* statis + **Reject-by-Default & Eskalasi P4MI/LBH** | Rp 2.373 vs Rp 14.061 (Harga Rp 30.000) | 92,1% vs **53,1%** |
| **KaryaAkses AI** | Perajin/kreator disabilitas motorik, *low-vision*, disleksia | Draf katalog (`Gemini 3.8 Flash`), suara (`gpt-transcribe`), draf chat (`gpt-4o-mini`) | Kalkulasi harga/stok/ongkir SQLite + **Veto Penjual & Switch-Scan** | Rp 7.968 vs Rp 25.888 (Harga Rp 49.000) | 83,7% vs **47,2%** |
| **Pijar3T AI** | Warga wilayah 3T non-4G / tanpa smartphone | Perangkuman tiket sinkron tertunda (`gpt-4o-mini`) | Pencarian luring SQLite FTS5 + batas SMS + **Verifikasi Operator Desa** | Rp 1.260 vs Rp 136.260 (Harga Rp 250.000) | 99,5% vs **45,5%** |

*Catatan Akhir Kepatuhan (`AGENT.md` Seksi 12):* Seluruh statistik tanpa sitasi sumber dan tahun telah dihindari atau dilabeli `[ASUMSI]`/`[HIPOTESIS]`; seluruh persona berlabel `[PERSONA HIPOTESIS]`; tidak ada klaim absolut, tidak ada skor buatan, tidak ada klaim konsultasi komunitas fiktif, dan seluruh perhitungan harga model telah diperiksa per tanggal **2026-12-01**.
