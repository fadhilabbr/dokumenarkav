# SCRIPT VIDEO STORYTELLING (SIAP BACA) — GERAKPULIH AI (`HW-03`)
## Naskah Teleprompter Interaktif untuk Video *Preliminary* Hackvidia 11.0

- **Target Durasi:** **4 menit 45 detik** *(~684 kata lisan pada tempo santai ~140–145 kata/menit — aman di bawah batas 5 menit / 300 detik)*
- **Judul YouTube (*Unlisted*):** `<Nama Tim> - GerakPulih AI - Hackvidia 11.0`
- **Alat *Walkthrough*:** [wireframe_prototype_interaktif.html](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/wireframe_prototype_interaktif.html) *(aktifkan **Mode Rekam Bersih** saat merekam)*
- **Acuan Kebenaran:** [00_master_spec_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/00_master_spec_gerakpulih_ai.md) · [04_proposal_gerakpulih_ai_10_halaman.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/04_proposal_gerakpulih_ai_10_halaman.md) · [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)

> **Cara Memakai Naskah Ini:**
> - Teks **di dalam tanda kutip (`"..."`)** adalah dialog siap baca bergaya *storytelling* natural (bukan membaca proposal).
> - Teks **di dalam kurung siku (`[VISUAL]` / `[KLIK]`)** adalah arahan layar dan interaksi yang tidak ikut dibaca.
> - Pembagian `[Pembicara 1]`, `[Pembicara 2]`, dan `[Pembicara 3]` fleksibel—bisa dibaca bertiga atau diringkas untuk 1–2 orang.

---

## BABAK 1 — Ruang Tamu Pak Rahmat, Perkenalan Tim, & Skala Masalah (`0:00 – 0:55`)

**[Pembicara 1 — Ketua]**  
`[VISUAL: On-cam bertiga, lalu transisi ke ilustrasi ruang tamu: seorang bapak duduk dengan kertas fotokopi latihan]`  
`[INTONASI: Hangat, bercerita, tempo tenang]`

> "Bayangkan pagi ini di ruang tamu sederhana. Duduk Bapak Rahmat, 58 tahun—ilustrasi penyintas stroke dengan kelemahan lengan kiri. Di tangannya hanya ada kertas fotokopi latihan, dan ia ragu apakah gerakannya aman atau justru memicu nyeri bahu."

`[VISUAL: Lower-third muncul: Nama Tim, Asal Perguruan Tinggi, & nama anggota]`

> "Halo Dewan Juri Hackvidia 11.0. Kami tim `[Nama Tim]` dari `[Asal Perguruan Tinggi]`: saya `[Nama 1]`, bersama `[Nama 2]` dan `[Nama 3]`."

`[VISUAL: Infografis angka dengan sitasi sumber di kaki layar]`  
`[OVERLAY: 8,3/1.000 (>=15 thn) — SKI Kemenkes 2023 | Rp 7,2 Triliun & 9,5 Juta Kasus — BPJS 2025 | >25.000 Fisioterapis — IFI Feb 2026 | 3.228 RS & 3.549 Klinik Utama — Kemenkes 2024]`

> "Ini masalah nyata di Indonesia. SKI 2023 mencatat prevalensi stroke 8,3 per seribu penduduk usia 15 tahun ke atas. Pada 2025, klaim BPJS Kesehatan mencapai Rp 7,2 triliun atas 9,5 juta kasus, sementara lebih dari 25.000 fisioterapis melayani 3.228 RS dan 3.549 Klinik Utama."

`[OVERLAY: [HIPOTESIS LAPANGAN — Uji Q1]: Drop-off pasca-bulan ke-1 · Nyeri bahu hemiplegia · Kirim video chat tak skalabel]`

> "Sebagai hipotesis lapangan untuk uji Q1, selepas bulan pertama banyak pasien berhenti kontrol akibat antrean, ongkos jalan, dan jam kerja pendamping. Latihan dari YouTube atau fotokopi mengabaikan batas aman, sedangkan kirim video di chat tak skalabel dan rawan privasi."

---

## BABAK 2 — Solusi *Therapist-in-the-Loop* & Cara Kerja AI (`0:55 – 2:00`)

**[Pembicara 2 — AI & Tech]**  
`[VISUAL: Diagram HCAI Supertool + logo GerakPulih AI + badge "Bukan Alat Diagnosis · Bukan Pengganti Sp.KFR, Fisioterapis ber-STR, & Goniometer"]`

> "Karena itu kami **merancang** **GerakPulih AI**: rancangan pendamping fisioterapi duduk berbasis Progressive Web App tanpa sensor wearable. Mengusung *Human-Centered AI*, GerakPulih dirancang sebagai *Supertool*—bukan alat diagnosis, bukan pengganti dokter Sp.KFR, fisioterapis ber-STR, maupun goniometer klinis—di mana terapis mengunci batas aman pasien."

`[VISUAL: Animasi Data Flow — Video berhenti di RAM (panah silang ke Server), hanya JSON tren yang keluar]`

> "Bagaimana AI-nya dirancang bekerja? Di perangkat pasien, **MediaPipe Pose Landmarker** berbasis WASM mengekstrak 33 titik sendi secara lokal di RAM. Frame video tidak diunggah dan tidak disimpan ke disk, sehingga inferensi pose berbiaya nol rupiah."

`[VISUAL: Diagram bidang frontal: gravitasi DeviceOrientationEvent vs sudut atan2 + IoU Lock + audio luring]`

> "Dari 33 titik itu, pengaman berjalan deterministik. Acuan tegak memakai **DeviceOrientationEvent** pengganti garis telinga-bahu yang berisiko bias saat kepala miring. Rilis awal dikunci pada dua gerakan duduk bidang frontal—*Seated Shoulder Abduction* 45 sampai 85 derajat dan *Seated Elbow Flexion-Extension*—dengan **IoU Lock**, sudut **atan2**, audio luring, dan **Auto-Pause**. Parameter ini rancangan awal yang wajib divalidasi Sp.KFR dan fisioterapis."

`[VISUAL: Kartu Batas Jujur: Elevasi skapula 1–3 cm tak terdeteksi 2D · Cloud Suara (gpt-transcribe + gpt-6-luna) Default OFF]`

> "Kami jujur pada batas kamera 2D yang tak andal mendeteksi elevasi skapula satu hingga tiga sentimeter di balik baju longgar; mitigasinya lewat skrining subluksasi dan check-in nyeri wajib. Catatan suara **gpt-transcribe** dan **gpt-6-luna** pun bersifat opsional dan mati secara default."

---

## BABAK 3 — *Walkthrough* Simulasi pada *Wireframe Low-Fidelity* (`2:00 – 3:45`)

**[Pembicara 3 — Produk & Bisnis]**  
`[VISUAL: Screen recording fullscreen wireframe_prototype_interaktif.html dalam "Mode Rekam Bersih"]`

> "Mari ikuti simulasi alur ilustrasi Bapak Rahmat, Rina, dan fisioterapis Mas Bima pada *wireframe low-fidelity* kami."

`[KLIK — Layar 6A: Pilih MAS "3" -> tunjukkan blokir merah -> balik "1+" -> Subluksasi Active-Assisted 60° -> klik "Terbitkan QR"]`

> "Di simulasi **Layar 6A** klinik, jika terapis memilih spastisitas MAS 3 ke atas, sistem menolak latihan kamera mandiri. Karena Pak Rahmat disimulasikan MAS 1+ dengan subluksasi ringan, sistem mengunci mode *active-assisted* 60 derajat lalu menerbitkan QR."

`[KLIK — Layar 1: Klik "Putar Audio Narasi" -> centang Checkbox 1 (Lokal) -> biarkan Cloud OFF -> klik "Lanjut ke Cek Keselamatan"]`

> "Di **Layar 1**, selaras Pasal 26 UU PDP, tampil teks besar dan narasi audio lambat. Rina menyetujui pemrosesan video lokal di RAM, dan membiarkan fitur cloud tetap mati."

`[KLIK — Layar 2: Klik "YA, ADA KELUHAN" -> Layar 5A -> klik "Kembali" -> klik "TIDAK, MERASA BAIK" -> klik "Mulai Kalibrasi Kamera"]`

> "Di **Layar 2**, jika pasien pusing atau nyeri tajam, **Reject-by-Default** memblokir ke **Layar 5A** dengan tombol klinik dan IGD 119. Setelah aman, rem kursi roda terkunci, dan pendamping hadir, kamera menyala."

`[KLIK — Layar 3: Klik "Simulasi Gagal Kalibrasi" 2× -> tunjukkan tombol Mode Audio Aman -> klik "Kalibrasi Lolos -> Latihan"]`

> "Di **Layar 3 Calibration Gate**, sistem mengecek tegak ponsel, bahu frontal, cahaya, dan satu subjek. Jika gagal dua kali, muncul **Mode Panduan Audio Aman** tanpa kamera agar lansia tak frustrasi. Saat hijau, latihan mulai."

`[KLIK — Layar 4: Klik "+1 Repetisi" -> "Simulasi Trunk Lean" -> "Simulasi Auto-Pause" -> "Lanjutkan" -> "Selesai Set"]`

> "Di **Layar 4**, rangka sendi dan busur 60 derajat berjalan lokal. Badan miring memicu koreksi pelan, dan jika orang lewat atau lengan diam lebih dari lima detik, **Auto-Pause** menjeda otomatis agar pasien tak membungkuk ke layar."

`[KLIK — Layar 5B: Klik "0–2 Nyaman" -> "Simpan ke Log Lokal" -> Layar 6B: Sorot tren 45°->56° & badge "NOL VIDEO MENTAH"]`

> "Usai set, **Layar 5B** mencatat skala nyeri lokal nol sampai sepuluh. Dasbor terapis di **Layar 6B** langsung memperbarui tren sudut relatif—bukan pengganti goniometer—dan log nyeri, tanpa satu pun video mentah."

---

## BABAK 4 — *Feasibility*, Dampak, & Penutup (`3:45 – 4:40`)

**[Pembicara 2 — AI & Tech]**  
`[VISUAL: Kartu Teknis & Regulasi: 28 ms / 152 ms [Target], Luring 24 Jam, Uji 2 Tahap, UU PDP & SaMD 951/2026]`

> "Secara teknis, target latensi pra-uji kami 28 milidetik p50 di laptop WebGL dan 152 milidetik p50 di Android RAM 2 sampai 3 gigabyte, dengan fallback audio di bawah tiga FPS—siap dibangun luring dalam 24 jam Hacking Day. Akurasinya belum diuji: studi goniometer 30 relawan sehat wajib mendahului izin etik KEPK, pra-klasifikasi SaMD Kepmenkes 951 Tahun 2026, dan tata kelola UU PDP."

**[Pembicara 3 — Produk & Bisnis]**  
`[VISUAL: Kartu Bisnis B2B2C: Asumsi Minimum Facility Fee Rp 3 Juta/klinik/bln (85 pasien) · Variabel Rp 5.504–5.962 · Impas 2 Klinik · Proyeksi SOM Rp 108 Juta]`

> "Secara bisnis, klinik memosisikannya sebagai *Post-Discharge Hybrid Maintenance* tanpa mengkanibalisasi sesi akut. Dengan asumsi *Minimum Facility Fee* tiga juta rupiah per klinik per bulan untuk 85 pasien dan biaya variabel Rp 5.504 sampai Rp 5.962 per pasien—AI opsionalnya Rp 920—beban tetap diasumsikan impas di dua klinik mitra pada 60 pasien per klinik, proyeksi SOM tahun pertama Rp 108 juta, dan riset Q1 ditargetkan didanai hibah kampus."

**[Pembicara 1 — Ketua]**  
`[VISUAL: On-cam bertiga dengan ikon SDG 3.4, 3.8, & 10.2 -> End-card GerakPulih AI]`

> "Itulah perubahan yang ingin kami wujudkan: kelak penyintas pascastroke seperti ilustrasi Pak Rahmat dapat berlatih aman di rumah dalam pagar terapis, mendukung SDG 3 dan SDG 10. Kami tim `[Nama Tim]`—terima kasih."

---

## Daftar Penjaga Kejujuran Naskah (Sesuai `AGENT.md`)

| Kategori Status | Hal yang Disampaikan di Script | Sikap Jika Ditanya Juri |
|---|---|---|
| **Fakta Terverifikasi** | Stroke `8,3/1.000` (`>=15 thn`, SKI 2023); BPJS `Rp 7,2 triliun / 9,5 juta kasus` (2025); `>25.000 fisioterapis` (IFI Feb 2026); `3.228 RS` & `3.549 Klinik Utama` (Kemenkes 2024); Kepmenkes `951/2026` & UU PDP `27/2022`. | Punya sumber tahun & institusi resmi. |
| **Hipotesis & Persona Ilustrasi** | Skenario Bapak Rahmat / Rina / Mas Bima; kendala *drop-off* pasca-bulan ke-1 & risiko berlatih dari fotokopi/YouTube. | Jujur belum wawancara lapangan; dijadwalkan validasi `5–10` terapis/pasien di Q1. |
| **Rancangan & Target Pra-Uji** | Status sistem masih rancangan & *wireframe low-fidelity*; target latensi `28 ms` / `152 ms`; parameter `45°–85°` & `MAS >= 3`; uji goniometer `30 relawan`. | Prototipe live dibangun saat *Hacking Day* 24 jam; validasi klinis dilakukan setelah lolos pra-uji & izin etik KEPK. |
| **Asumsi & Proyeksi Bisnis** | Harga `Rp 3.000.000/klinik/bln` (85 pasien), biaya variabel `Rp 5.504–5.962` (AI `Rp 920`), biaya tetap `Rp 5 juta/bln` impas di `2 klinik` (60 pasien/klinik), SOM Tahun 1 `Rp 108 juta`, riset Q1 ditargetkan via hibah kampus. | Harga & WTP diuji di Q1; komposisi biaya variabel AI & WA dihitung ulang sesuai tarif OpenAI/Meta/BI per Des 2026. |
