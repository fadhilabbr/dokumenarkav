# LOG AUDIT & CATATAN REMEDIASI SUBTEMA HEALTH & WELLBEING
## Rekapitulasi Temuan Pengujian Adversarial dan Perbaikan Berbasis `AGENT.md` (`HW-01` s.d. `HW-05`)

**Dokumen:** `health_wellbeing/01_audit_dan_catatan_remediasi.md`  
**Sumber Audit:** [02_uji_health_wellbeing.md](file:///d:/projects_vsssl/ARKAVIDIA/plan2/pengujian/02_uji_health_wellbeing.md)  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Folder:** [Master Health & Wellbeing](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/00_master_health_wellbeing.md) | [HW-01](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md) | [HW-02](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md) | [HW-03](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md) | [HW-04](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md) | [HW-05](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md)  
**Tanggal Pembaruan:** `2026-12-01`

---

## 1. Tujuan Dokumen
Dokumen ini mencatat secara transparan hasil audit adversarial dari `plan2/pengujian/02_uji_health_wellbeing.md` terhadap lima ide Health & Wellbeing (`HW-01` s.d. `HW-05`), memisahkan dengan tegas:
1. **Cacat `[PASTI SALAH / INKONSISTEN]`** yang **telah diremediasi penuh** di dalam berkas `hw_01`–`hw_05` pada folder `health_wellbeing/`.
2. **Temuan `[HIPOTESIS RAPUH / BELUM DIUJI]`** yang **tidak dapat diperbaiki hanya dengan mengedit teks proposal**, melainkan wajib dibuktikan melalui uji teknis, wawancara lapangan, atau tinjauan validator klinis sebelum pengajuan Preliminary Hackvidia 11.0 ITB.

---

## 2. Daftar Cacat `[PASTI SALAH / INKONSISTEN]` yang Telah Diremediasi

### 2.1 Remediasi Lintas-Dokumen
1. **Migrasi Model API Mati (`Gemini 2.0 Flash`) ke Model Aktif (`2026-12-01`):**
   - *Temuan sebelumnya:* `HW-01`, `HW-04`, dan `HW-05` bergantung pada `Gemini 2.0 Flash` (dimatikan Google per 1 Juni 2026) dan salah mengutip tarifnya sebagai `$0,15/$0,60` (tercampur dengan `gpt-4o-mini`); sedangkan `HW-02` tidak mencatat status *deprecated & auto-routing* `Gemini 2.5 Flash` per 1 Desember 2026.
   - *Perbaikan di `health_wellbeing/`:* Seluruh `hw_01`, `hw_02`, `hw_04`, dan `hw_05` telah bermigrasi eksplisit ke **`Gemini 3.5 Flash-Lite`** (`$0,30 / 1M input`, `$2,50 / 1M output`).
2. **Normalisasi Kurs BI Aktual (`Rp 18.392/USD`) & Dua Skenario Tarif WhatsApp Indonesia (`+62`):**
   - *Temuan sebelumnya:* Seluruh angka pada `plan2` Health & Wellbeing memakai kurs asumsi `Rp 16.000/USD` (tertinggal ~15% dari kurs tengah BI awal Desember 2026).
   - *Perbaikan di `health_wellbeing/`:* Seluruh 5 dokumen kini memakai kurs **`Rp 18.392/USD`** dan memisahkan secara transparan **Skenario A (Meta IDR Rate Card `Rp 395,88/pesan`)** vs **Skenario B (Penagihan USD BSP `$0,02775 × 18.392 = Rp 510,38/pesan`)**.
3. **Penghapusan Komponen "Hantu" & `Edge-TTS` Non-SLA Online:**
   - *Temuan sebelumnya:* `TTS lokal` (`HW-01`, `HW-02`), `gpt-4o-mini-transcribe` (`HW-02`), `TTS & data suhu` (`HW-04`), dan `TTS ringkas` (`HW-05`) muncul di tabel latensi/COGS tanpa terdaftar di arsitektur, sementara `HW-03` menyebut `Edge-TTS` (layanan online tidak resmi yang bertentangan dengan klaim demo lokal tanpa internet).
   - *Perbaikan di `health_wellbeing/`:* Seluruh keluaran suara pemandu/darurat ditetapkan memakai **klip audio lokal statis pre-recorded (`.mp3`/`.ogg`, `Rp 0`, luring)**, `gpt-4o-mini-transcribe` disinkronkan eksplisit di `hw_02`, dan `hw_04` menambahkan sumber resmi **API cuaca terbuka BMKG / Open-Meteo** (dengan fallback pilihan kondisi panas lokal).

### 2.2 Remediasi Cacat Teknis & Keselamatan Spesifik per Solusi

| Solusi | Masalah Kritis pada Draf Awal (`plan2/`) | Remediasi yang Diterapkan di `health_wellbeing/` |
|---|---|---|
| **[HW-01 BundaJaga AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_01_bundajaga_ai.md)** | Pemetaan gejala suara bebas melalui `gpt-4o-mini` membuka celah *false reassurance* preeklamsia atipikal (misal nyeri ulu hati dikira maag); demo malam pukul 22.00 menciptakan ilusi menunggu balasan SBAR bidan; *onboarding* foto dibebankan pada ibu cemas. | Menghapus klasifikasi bebas LLM pada jalur triase merah (diganti tombol tertutup + kamus idiom lokal deterministik Kemenkes); status Merah langsung memberi perintah keras ke **PONED / IGD / 119** tanpa menunggu chat bidan; *onboarding* Buku KIA dipindahkan ke kunjungan ANC bersama bidan. |
| **[HW-02 PulihSadar AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_02_pulihsadar_ai.md)** | Menyamakan klik pasien dengan verifikasi perawat (risiko *rubber-stamping*); komparator lab berisiko memberi rasa aman palsu pada sepsis/perdarahan awal; sensor kepala surat meloloskan nama/diagnosis di badan teks resume. | Memisahkan tegas status **Terverifikasi Perawat** vs **Draf Mandiri Pasien**; tulisan tangan pada instruksi kritis (puasa/antikoagulan) wajib *Reject-by-Default*; label lab dilarang menyebut "Normal/Aman" (wajib evaluasi DPJP); mengganti crop kepala surat menjadi **kuas sensor bebas (*freehand redaction brush*)**. |
| **[HW-03 GerakPulih AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_03_gerakpulih_ai.md)** | Menyebut `Edge-TTS` online dan menyertakan latihan berdiri tanpa verifikasi pendamping objektif; target latensi/FPS tidak menyebut spesifikasi perangkat acuan. | Menghapus `Edge-TTS` menjadi klip audio lokal luring; menambahkan **Calibration Gate** keselarasan kamera & **single-person tracking lock**; mengunci rilis awal hanya ke **2–3 gerakan duduk sub-maksimal aman** (menghapus latihan berdiri); mencantumkan perangkat acuan FPS dan rencana etik KEPK/Sp.KFR. |
| **[HW-04 RagaKerja AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_04_ragakerja_ai.md)** | Kontradiksi pengaman *motion lock* GPS > 5 km/jam dengan saluran **Telegram Bot**; notifikasi berisiko mendistraksi pengemudi di jalan raya; ketiadaan sumber suhu. | Menghapus Telegram Bot & *background GPS lock*; beralih ke **PWA *pull-based check-in* di titik parkir/istirahat** (dilarang pop-up saat jalan); menambahkan API BMKG/Open-Meteo; menggeser GTM B2B awal ke **pekerja shift gudang/pabrik dengan jeda K3 berbayar**. |
| **[HW-05 UdaraRumah AI](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/hw_05_udararumah_ai.md)** | Triase awal hanya mengecek "sedang demam tinggi" (berisiko meloloskan **fase kritis DBD afebris hari ke-3–5 saat panas turun!**); *face-blur* masih berstatus `[TARGET]`; kontradiksi inspeksi 1×/bln vs siklus nyamuk 7 hari. | Memperluas triase MTBS awal mencakup **riwayat demam 7 hari terakhir (meski baru turun)**, tanda syok DBD, & napas cepat; mewajibkan ***client-side face/person blur* aktif sejak MVP**; memfokuskan VLM pada titik tersembunyi + bukti *Before-After* kader Jumantik dalam jadwal mingguan 7 hari. |

---

## 3. Daftar `[HIPOTESIS RAPUH / BELUM DIUJI]` yang Wajib Dibuktikan Sebelum Submit

Mengedit dokumen **tidak** otomatis membuktikan klaim empiris di dunia nyata. Sebelum membawa salah satu solusi di folder ini ke Preliminary atau Final Stage ITB, tim **wajib** menutup gap bukti berikut:

1. **Validator Klinis Ahli (`AGENT.md` Seksi 8 #4):**
   - `HW-01`: Review aturan triase & uji minimal 20–30 skenario idiom keluhan bersama 1 bidan koordinator / Sp.OG.
   - `HW-02`: Review draf terjemahan *citation-anchored* dan uji waktu verifikasi perawat (<20 detik) bersama minimal 1 perawat poli/bedah.
   - `HW-03`: Uji akurasi sudut 2D terhadap **goniometer fisik** pada 30 relawan sehat (sudut $0^\circ, 15^\circ, 30^\circ$ & pakaian rumah longgar) + review 2 fisioterapis ber-STR, serta izin etik **KEPK/IRB** sebelum uji pada pasien stroke.
   - `HW-04`: Review protokol *stop-work* dan postur REBA/RULA oleh 1 dokter Sp.Ok atau ahli K3 tersertifikasi.
   - `HW-05`: Review daftar aksi kontrakan sempit & alur MTBS/DBD fase kritis oleh 1 dokter Puskesmas atau petugas kesling/Jumantik.
2. **Wawancara Pengguna Nyata & Pembayar (Mengubah `[PERSONA HIPOTESIS]` menjadi Observasi):**
   - Minimal 5–10 wawancara singkat pada target pengguna/pembayar nyata (khususnya uji WTP klinik bedah/fisioterapi untuk `HW-02`/`HW-03`, serta uji *worker trust* pekerja shift/kurir untuk `HW-04`).
3. **Tolok Ukur Kinerja Teknis Lokal:**
   - Mengukur FPS dan suhu perangkat pada ponsel Android RAM 3 GB untuk `HW-03` (*MediaPipe Pose WASM*) dan akurasi OCR tulisan tangan cetak/semi-cetak untuk `HW-01`/`HW-02`.

---

## 4. Ringkasan 5 *Killer Q&A* Juri Khusus Health & Wellbeing
1. **Q (Model & Tarif):** *"Apakah kalkulasi biaya dan kode demo Anda sudah bebas dari model mati `Gemini 2.0 Flash` dan kurs lama `Rp 16.000`?"* -> **Jawab:** Ya, seluruh portofolio di `health_wellbeing/` telah dimigrasikan ke `Gemini 3.5 Flash-Lite` (`$0,30/$2,50`), `gpt-4o-mini-transcribe` (`$0,003/mnt`), audio lokal statis (`Rp 0`), dan kurs BI aktual per `2026-12-01` (`Rp 18.392/USD`) lengkap dengan 2 skenario tarif WA (`Rp 395,88` vs `Rp 510,38`).
2. **Q (Clinical False Reassurance):** *"Bagaimana Anda mencegah AI menyatakan pasien aman pada preeklamsia atipikal (`HW-01`), sepsis dengan lab dalam batas normal (`HW-02`), atau fase kritis DBD yang demamnya turun (`HW-05`)?"* -> **Jawab:** Meniadakan keputusan bebas LLM pada jalur triase (`HW-01`), melarang label "Normal/Aman" pada komparator lab (`HW-02`), mewajibkan pertanyaan riwayat demam 7 hari terakhir + tanda syok (`HW-05`), dan menerapkan *Reject-by-Default* menuju faskes/nakes.
3. **Q (Computer Vision 2D di Rumah):** *"Apakah MediaPipe 2D bisa mendeteksi elevasi skapula 2 cm pasien stroke di balik daster (`HW-03`)?"* -> **Jawab (Jujur):** Tidak secara andal. Karena itu `HW-03` membatasi gerakan awal hanya pada latihan duduk sub-maksimal $<90^\circ$ dengan *Calibration Gate*, memosisikan sudut kamera sebagai tren relatif (bukan pengganti goniometer), dan mewajibkan tombol henti nyeri besar.
4. **Q (UU PDP No. 27/2022):** *"Bagaimana memastikan data medis sensitif tidak bocor ke luar negeri?"* -> **Jawab:** Video tubuh `HW-03` diproses 100% *on-device*; `HW-02` memakai *freehand redaction brush*; `HW-05` mengaktifkan *client-side face/person blur* di MVP; dan seluruh skema cloud menyertakan *explicit consent* subjek data serta transparansi transfer lintas negara Pasal 56 UU PDP.
5. **Q (Kejujuran Adopsi Bisnis):** *"Mengapa rumah sakit, klinik, atau pabrik mau membayar dibanding memakai sistem gratis?"* -> **Jawab:** `HW-02` menyasar pembatalan operasi elektif di klinik/RS swasta (hemat biaya jutaan rupiah vs Rp 25rb/siklus); `HW-03` menjadi ekstensi dasbor klinik fisioterapi tanpa biaya APBD; sedangkan `HW-01`, `HW-04`, dan `HW-05` menuntut pembuktian awal lebih berat sebelum siap dikomersialkan.
