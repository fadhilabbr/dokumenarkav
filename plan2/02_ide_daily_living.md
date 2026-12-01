# EKSPLORASI SUBTEMA DAILY LIVING: 5 IDE SOLUSI BARU HACKVIDIA 11.0 ITB
## Pendekatan Human-Centered Artificial Intelligence (HCAI) yang Membumi di Indonesia

**Identifikasi Dokumen:** `plan2/02_ide_daily_living.md`  
**Subtema Resmi:** Daily Living  
**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"* (Hackvidia 11.0 — Arkavidia STEI ITB)  
**Standar Kepatuhan:** `AGENT.md` (Anti-Halusinasi, Label Epistemik Wajib, Data Flow Trace Jujur, Unit Economics Terbuka)  
**Tanggal Verifikasi Model, Harga, & Kurs:** 1 Desember 2026 (`2026-12-01`), acuan kurs konservatif **1 USD = Rp 18.400** `[TERVERIFIKASI: Kurs Referensi/Tengah Bank Indonesia ~Rp 18.392 per 2026-12-01 (Kurs Jual Rp 18.483,96; Kurs Beli Rp 18.300,04) via ortax.org, dibulatkan konservatif]`

---

## BAGIAN A: ANALISIS SUBTEMA DAILY LIVING DALAM KONTEKS HCAI HACKVIDIA 11.0

### A.1 Makna *Daily Living* dalam Lensa HCAI (Shneiderman & Norman)
Dalam kompetisi Hackvidia 11.0 ITB bertema *"Human-Centered Engineering in the AI Era"*, subtema **Daily Living** sering disalahpahami sebagai pembuatan aplikasi gaya hidup generik (*to-do list*, pengingat minum air, atau *chatbot* resep instan). Padahal, dalam kerangka *Human-Centered AI* (HCAI), teknologi untuk kehidupan sehari-hari harus berada pada kuadran **Otomasi Mesin Tinggi + Kontrol Manusia Tinggi (*High Automation + High Human Control*)**: mesin mengambil alih beban kognitif berulang (*cognitive toil*), pembacaan dokumen/meteran yang melelahkan, dan deteksi dini anomali, sementara keputusan finansial, hukum rumah tangga, keselamatan pangan, dan perawatan aset tetap berada di bawah kendali sadar pengguna.

Di Indonesia, *daily living* memiliki friksi struktural yang khas: dominasi ekonomi informal dan pekerja gig, tingginya ketergantungan pada infrastruktur prabayar (token listrik), pasar pangan basah tradisional tanpa label kedaluwarsa standar, kontrak sewa tempat tinggal informal berbasis WhatsApp atau kesepakatan lisan, serta pengelolaan kewajiban administrasi aset rumah tangga lintas generasi yang masih bergantung pada kertas fisik.

### A.2 Pemetaan Celah (*Whitespace*) terhadap 12 Ide Eksisting di `plans/`
Agar portofolio `plan2` tidak tumpang tindih dengan 12 ide yang telah disusun di direktori `plans/`, analisis ini memastikan pemisahan ruang masalah secara tegas:

1. **Posisi terhadap 2 Ide Eksisting di Subtema Daily Living:**
   - **SakuSobat AI** berfokus pada *pencatatan arus kas harian sektor informal & warung serta penyangga anggaran generasi sandwich ("Safe-to-Spend")*.
   - **MedisAsih AI** berfokus pada *kepatuhan konsumsi polifarmasi obat lansia melalui WhatsApp suara dan pemindaian kemasan blister*.
   - **Celah Daily Living yang Belum Tersentuh:**
     1. **Manajemen utilitas rumah tangga prabayar (listrik token PLN)** dan deteksi anomali beban alat rumah tangga sebelum mati lampu mendadak.
     2. **Perlindungan penyewa hunian harian (kos & kontrakan)** terhadap klausul kontrak sewa sepihak dan sengketa pemotongan uang jaminan (*deposit*).
     3. **Pencegahan pemborosan bahan pangan rumah tangga (*household food waste*)** berbasis inventaris kulkas/bahan pasar lokal dengan pagar keselamatan pangan.
     4. **Perawatan preventif kendaraan produksi harian & verifikasi kewajaran nota bengkel** bagi pengemudi ojol, kurir, dan pekerja lapangan.
     5. **Pengelolaan masa berlaku dokumen aset, pajak rutin, garansi, dan kewajiban administrasi keluarga** (STNK, PBB, garansi elektronik, SIM, iuran keluarga) di luar belanja harian dan obat-obatan.

2. **Batas Pemisahan dengan 10 Ide Eksisting di Subtema Lain:**
   - Tidak menyentuh psikososial/CBT (*SobatTenang AI*) maupun manajemen glikemik diabetes (*PanduGula AI*).
   - Tidak menyentuh komunikasi BISINDO (*TuliSapa AI*), transaksi tunanetra/QRIS (*NetraFin AI*), maupun navigator dialek anti-calo loket birokrasi pemerintah bagi warga minim aksara (*SuaraWarga AI*).
   - Tidak menyentuh pembelajaran sokratik siswa (*Naluri AI*) maupun evaluasi praktik vokasi SMK (*TerampilVokasi AI*).
   - Tidak menyentuh antropometri Posyandu (*KaderAsih AI*), peringatan dini banjir RT/RW (*WargaSiaga AI*), maupun rantai pasok komoditas pasar lokal (*PasarLokal AI*).

### A.3 Referensi Harga & Teknologi Terverifikasi (Per `2026-12-01`)
Seluruh estimasi arsitektur dan *unit economics* pada Bagian B menggunakan data harga yang dicek per **2026-12-01** dengan asumsi kurs **1 USD = Rp 18.400**:
- **Google Gemini 2.5 Flash-Lite (`ai.google.dev`):** Input teks/gambar/video **$0,10 / 1 juta token**; input audio **$0,30 / 1 juta token**; output **$0,40 / 1 juta token** `[TERVERIFIKASI: Google AI Studio / ai.google.dev pricing, dicek 2026-12-01]`.
- **Google Gemini 2.5 Flash (`ai.google.dev` / OpenRouter):** Input **$0,30 / 1 juta token**; output **$2,50 / 1 juta token** `[TERVERIFIKASI: OpenRouter / dokumen harga Gemini, dicek 2026-12-01; catatan siklus hidup: perlu memantau jalur transisi model Flash terbaru Google bila diimplementasikan pasca-kompetisi]`.
- **OpenAI `gpt-4o-mini-transcribe`:** **$0,003 / menit audio** (pengganti generasi lebih hemat dari `whisper-1` yang bertarif $0,006/menit dan dijadwalkan depresiasi) `[TERVERIFIKASI: sumber harga OpenAI audio transcription, dicek 2026-12-01; perlu verifikasi ulang di halaman resmi OpenAI sebelum rilis produksi]`.
- **WhatsApp Business Platform Indonesia (`+62`):** Tarif pesan template **Utility** sebesar **$0,0250 / pesan terkirim**, ditambah PPN Indonesia 11% menjadi **$0,02775 / pesan** (~**Rp 510,60 / pesan** pada kurs Rp 18.400/USD). Balasan *service* dalam jendela 24 jam memiliki kuota gratis **1.000 pesan layanan/nomor/bulan** (kebijakan efektif per 1 Oktober 2026) `[TERVERIFIKASI: dokumentasi tarif Meta & penyedia BSP Indonesia, dicek 2026-12-01]`.
- **Supabase PostgreSQL:** Free Tier **$0/bulan** (500 MB DB, 1 GB *file storage*, jeda otomatis setelah 7 hari tidak aktif — khusus prototipe); Pro Tier **$25/bulan** (~**Rp 460.000/bulan**) mencakup 8 GB DB, 100 GB *storage*, 100.000 MAU `[TERVERIFIKASI: Supabase pricing, dicek 2026-12-01]`.

---

## BAGIAN B: 5 IDE SOLUSI BARU SUBTEMA DAILY LIVING

Setiap solusi subtema **Daily Living** telah dipisahkan menjadi dokumen mandiri agar mudah dibaca, dibandingkan, dan dikembangkan ke tahap Preliminary:

| ID | Nama Solusi | Tagline | Berkas Mandiri |
|---|---|---|---|
| **DL-01** | [**DayaJaga AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_daily_living_dayajaga_ai.md) | *"Baca Meteran Token PLN Lewat Foto, Prediksi Habis Daya, dan Deteksi Boros Alat Rumah Sebelum Mati Lampu Tengah Malam."* | `plan_daily_living_dayajaga_ai.md` |
| **DL-02** | [**SewaTilik AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_daily_living_sewatilik_ai.md) | *"Bedah Klausul Kontrak Kos & Kontrakan Sebelum Tanda Tangan, Kunci Bukti Kondisi Kamar Saat Masuk agar Uang Deposit Aman."* | `plan_daily_living_sewatilik_ai.md` |
| **DL-03** | [**KulkasTepat AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_daily_living_kulkastepat_ai.md) | *"Foto Isi Kulkas Bahan Lokal Indonesia, Masak yang Hampir Kedaluwarsa Duluan Tanpa Menebak Makanan Basi."* | `plan_daily_living_kulkastepat_ai.md` |
| **DL-04** | [**RawatRoda AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_daily_living_rawatroda_ai.md) | *"Pantau Jarak Servis Motor dari Foto Spedometer dan Periksa Kewajaran Nota Bengkel Agar Pekerja Jalanan Tidak Terjebak Mogok & Getok Harga."* | `plan_daily_living_rawatroda_ai.md` |
| **DL-05** | [**ArsipRumah AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_daily_living_arsiprumah_ai.md) | *"Brankas Cerdas Masa Berlaku STNK, Pajak Aset, Garansi Elektronik, dan Administrasi Keluarga Sebelum Denda atau Penghapusan Data."* | `plan_daily_living_arsiprumah_ai.md` |

---

## RINGKASAN PERBANDINGAN 5 IDE BARU DAILY LIVING

| Atribut Utama | 1. DayaJaga AI | 2. SewaTilik AI | 3. KulkasTepat AI | 4. RawatRoda AI | 5. ArsipRumah AI |
|---|---|---|---|---|---|
| **Fokus Masalah Harian** | Token listrik PLN prabayar & anomali beban rumah/kos | Kontrak sewa kos/kontrakan & bukti kondisi deposit | Limbah bahan pangan pasar/kulkas & keamanan sisa makanan | Odometer servis preventif motor & cek kewajaran nota bengkel | Masa berlaku STNK, PBB, SIM, & garansi aset keluarga |
| **Target Pengguna Utama** | Rumah tangga prabayar, UMKM rumahan, penghuni kos | Mahasiswa rantau & pekerja pengontrak hunian | Keluarga urban-suburban & anak kos yang memasak | Pengemudi ojol, kurir paket, & pekerja lapangan | Keluarga sibuk & generasi sandwich pengurus aset orang tua |
| **Kanal & Model AI** | PWA + `Gemini 2.5 Flash-Lite` | PWA + `Gemini 2.5 Flash` & `Flash-Lite` | PWA + `Gemini 2.5 Flash-Lite` + `gpt-4o-mini-transcribe` | PWA (+ opsi WA) + `Gemini 2.5 Flash-Lite` | PWA + `Gemini 2.5 Flash-Lite` |
| **Mesin Deterministik Inti** | Kalkulator laju kWh/hari & profil watt | Pembanding aturan KUHPerdata Buku III & hash SHA-256 | Tabel batas hari simpan aman (~4°C) & blokir resep basi | Interval km pabrikan & katalog harga part terkurasi | Kalender H-30/H-7/H-1 & tabel syarat dokumen resmi |
| **Mekanisme HCAI / Tolak Bawaan** | Tolak tebak angka LCD buram; tidak memutus arus | Bukan nasihat hukum resmi; rujuk LBH bila sengketa kompleks | Blokir bahan lewat batas aman ("Buang Jika Ragu") | Tolak tunda servis jika gejala rem/bocor kritis; anti-fitnah | Redaksi piksel NIK di browser; bukan kanal bayar resmi |
| **Harga & COGS/Bulan `[ASUMSI]`** | Rp 15.000/bln (COGS Rp 4.125; Margin 72,5%) | Rp 19.000/kontrak (COGS Rp 6.097; Margin 67,9%) | Rp 19.000/bln (COGS Rp 5.218; Margin 72,5%) | Rp 15.000/bln (COGS Rp 5.612; Margin 62,6%) | Rp 25.000/bln (COGS Rp 7.648; Margin 69,4%) |

---
*Catatan Akhir Kepatuhan `AGENT.md`: Seluruh angka proyeksi biaya, margin kotor sebelum CAC, latensi target, dan persona dalam dokumen ini berstatus `[ASUMSI]`, `[TARGET]`, atau `[HIPOTESIS]` dan wajib diverifikasi melalui uji pengguna nyata serta tolok ukur teknis sebelum pengajuan proposal final.*
