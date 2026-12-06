# SCRIPT VIDEO 1 ORANG (GAYA PENJELASAN LUGAS) — GERAKPULIH AI (`HW-03`)
## Naskah Presentasi Solo untuk Video *Preliminary* Hackvidia 11.0

- **Format Pembicara:** **1 Orang Presenter** *(sambil screen-share slide ringkas & klik langsung prototipe wireframe)*
- **Target Durasi:** **~4 menit 35 detik** *(~640 kata lisan pada tempo jelas ~140 kata/menit — aman di bawah batas 5 menit / 300 detik)*
- **Judul YouTube (*Unlisted*):** `<Nama Tim> - GerakPulih AI - Hackvidia 11.0`
- **Alat *Walkthrough*:** [wireframe_prototype_interaktif.html](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/wireframe_prototype_interaktif.html) *(aktifkan **Mode Rekam Bersih** saat merekam)*
- **Acuan Kebenaran:** [00_master_spec_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/00_master_spec_gerakpulih_ai.md) · [04_proposal_gerakpulih_ai_10_halaman.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/04_proposal_gerakpulih_ai_10_halaman.md) · [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)

> **Tips Rekam Solo (OBS / Loom / Screen Recorder):**
> - Taruh kamera wajah (*picture-in-picture*) di pojok kanan bawah atau kiri bawah agar tidak menutupi tombol *wireframe*.
> - Gunakan **3–4 slide visual sederhana** untuk Bagian 1, 2, dan 4; untuk Bagian 3, tampilkan layar browser [wireframe_prototype_interaktif.html](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/wireframe_prototype_interaktif.html) dan klik tombolnya langsung sambil menjelaskan.

---

## 1. Perkenalan Tim & Konteks Masalah (`0:00 – 0:50`)

`[VISUAL: Kamera PiP di Slide 1 — Nama Tim, Anggota, Perguruan Tinggi, & Judul GerakPulih AI]`

> "Halo Dewan Juri Hackvidia 11.0. Saya `[Nama Anda]` dari tim `[Nama Tim]`, `[Asal Perguruan Tinggi]`, bersama rekan tim saya `[Nama Anggota 2]` dan `[Nama Anggota 3]`. Di video ini saya akan menjelaskan rancangan kami, **GerakPulih AI**."

`[VISUAL: Slide 2 — Infografis Data Masalah (SKI 2023, BPJS 2025, IFI 2026, Kemenkes 2024) + Hipotesis Lapangan Q1]`

> "Masalah yang kami bahas adalah keberlanjutan rehabilitasi rumah pascastroke dan cedera sendi ekstremitas atas. SKI 2023 mencatat prevalensi stroke 8,3 per seribu penduduk usia 15 tahun ke atas. Pada 2025, klaim BPJS Kesehatan mencapai Rp 7,2 triliun atas 9,5 juta kasus, sementara lebih dari 25.000 fisioterapis melayani 3.228 RS dan 3.549 Klinik Utama."

> "Sebagai hipotesis lapangan untuk uji Q1, selepas bulan pertama banyak pasien berhenti kontrol akibat antrean, ongkos jalan, dan waktu pendamping. Berlatih dari fotokopi atau YouTube mengabaikan batas aman, sedangkan kirim video di chat tak skalabel dan rawan privasi."

---

## 2. Solusi yang Diusulkan & Cara Kerja Teknologi AI (`0:50 – 1:55`)

`[VISUAL: Slide 3 — Therapist-in-the-Loop (HCAI Supertool) + Data Flow On-Device vs Deterministik]`

> "Untuk itu kami **merancang** **GerakPulih AI**: pendamping fisioterapi duduk berbasis Progressive Web App tanpa wearable. Mengusung *Human-Centered AI*, fisioterapis memegang kendali penuh—sistem ini bukan alat diagnosis, dan bukan pengganti Sp.KFR, fisioterapis ber-STR, maupun goniometer klinis."

> "Komponen AI probabilistik dipisah tegas dari pengaman deterministik. Di perangkat pasien, **MediaPipe Pose Landmarker** berbasis WASM mengekstrak 33 titik sendi di RAM peramban. Frame video tak diunggah dan tak disimpan ke disk, sehingga inferensi pose nol rupiah."

> "Seluruh pengaman berjalan deterministik. Sensor gravitasi **DeviceOrientationEvent** menjadi acuan tegak, menggantikan garis telinga-bahu yang berisiko bias saat kepala miring. Rilis awal mengunci dua gerakan duduk bidang frontal—*Seated Shoulder Abduction* 45 sampai 85 derajat dan *Seated Elbow Flexion-Extension*—parameter rancangan awal yang wajib divalidasi Sp.KFR dan fisioterapis. Ada pula **IoU Lock**, sudut **atan2**, audio luring, dan **Auto-Pause**."

> "Kami jujur mengakui kamera 2D tak andal mendeteksi elevasi skapula satu hingga tiga sentimeter di balik baju longgar, sehingga dimitigasi skrining subluksasi dan check-in nyeri wajib. Modul suara **gpt-transcribe** dan **gpt-6-luna** bersifat opsional dan mati secara default."

---

## 3. *Walkthrough Wireframe Low-Fidelity Prototype* (`1:55 – 3:25`)

`[VISUAL: Screen-share wireframe_prototype_interaktif.html (Mode Rekam Bersih) — ID contoh #GP-0142]`

> "Sekarang saya tunjukkan alurnya pada *wireframe low-fidelity* kami."

`[KLIK — Layar 6A: Ubah MAS ke "3" -> tunjukkan blokir merah -> balik "1+", aktifkan Subluksasi (Active-Assisted 60°) -> klik "Terbitkan QR & Buka Sisi Pasien"]`

> "Di **Layar 6A**, terapis mengisi skrining wajib. Bila MAS 3 ke atas dipilih, sistem menolak latihan mandiri. Pada contoh `#GP-0142` dengan MAS 1+ dan subluksasi bahu, sistem mengunci mode *active-assisted* 60 derajat lalu menerbitkan QR."

`[KLIK — Layar 1: Klik "Putar Audio Narasi" -> centang Checkbox 1 (Wajib Lokal) -> biarkan Cloud OFF -> klik "Lanjut ke Cek Keselamatan"]`

> "Di **Layar 1**, sesuai Pasal 26 UU PDP, tampil teks besar dan audio lambat. Pasien menyetujui pemrosesan video lokal di RAM, dan fitur cloud tetap mati."

`[KLIK — Layar 2: Klik "YA, ADA KELUHAN" -> Layar 5A -> klik "Kembali" -> klik "TIDAK, MERASA BAIK" -> klik "Mulai Kalibrasi Kamera"]`

> "Di **Layar 2**, bila ada keluhan pusing atau nyeri tajam, **Reject-by-Default** memblokir sesi ke **Layar 5A** dengan tombol klinik dan IGD 119. Setelah aman, rem kursi roda terkunci, dan pendamping hadir, kamera menyala."

`[KLIK — Layar 3: Klik "Simulasi Gagal Kalibrasi" 2× -> tunjukkan tombol Mode Audio Aman -> klik "Kalibrasi Lolos -> Latihan"]`

> "Di **Layar 3 Calibration Gate**, sistem mengecek tegak ponsel, bahu frontal, cahaya, dan satu subjek. Jika gagal dua kali berturut-turut, muncul **Mode Panduan Audio Aman** tanpa kamera agar lansia tak frustrasi. Saat hijau, latihan mulai."

`[KLIK — Layar 4: Klik "+1 Repetisi Aman" -> "Simulasi Trunk Lean" -> "Simulasi Auto-Pause" -> "Lanjutkan" -> "Selesai Set"]`

> "Di **Layar 4**, rangka sendi dan busur 60 derajat diproses lokal. Badan miring memicu peringatan pelan, dan **Auto-Pause** menjeda otomatis bila lengan diam lebih dari lima detik atau ada orang lewat—sehingga pasien tak perlu membungkuk ke layar."

`[KLIK — Layar 5B: Klik "0–2 Nyaman" -> "Simpan ke Log Lokal" -> Layar 6B: Sorot grafik tren & badge "NOL VIDEO MENTAH"]`

> "Usai latihan, **Layar 5B** mencatat skala nyeri lokal nol sampai sepuluh. Dasbor terapis di **Layar 6B** langsung terbarui dengan tren sudut relatif—bukan pengganti goniometer—dan log nyeri, tanpa satu pun video mentah."

---

## 4. *Feasibility* & Dampak Solusi (`3:25 – 4:25`)

`[VISUAL: Slide 4 — Feasibility Teknis, Regulasi (UU PDP & SaMD 951/2026), Bisnis B2B2C, & Dampak SDGs]`

> "Terkait kelayakan teknis, target latensi pra-uji kami 28 milidetik p50 di laptop WebGL dan 152 milidetik p50 di Android RAM 2 sampai 3 gigabyte, dengan fallback audio di bawah tiga FPS—layak dibangun luring dalam 24 jam Hacking Day. Akurasinya belum diuji: uji goniometer 30 relawan sehat mendahului izin etik KEPK."

> "Dari sisi regulasi, rancangan ini selaras **UU PDP No. 27 Tahun 2022** serta pra-klasifikasi **SaMD Kepmenkes 951 Tahun 2026** lewat `e-Regalkes` dan IEC 62304."

> "Secara bisnis, layanan ini diposisikan sebagai *Post-Discharge Hybrid Maintenance* tanpa mengkanibalisasi sesi akut. Dengan asumsi *Minimum Facility Fee* Rp 3.000.000 per klinik per bulan untuk 85 pasien dan biaya variabel Rp 5.504 sampai Rp 5.962 per pasien—AI opsionalnya Rp 920—beban tetap diasumsikan impas di dua klinik mitra pada 60 pasien, proyeksi SOM tahun pertama Rp 108 juta, dan riset Q1 ditargetkan didanai hibah kampus."

> "Target dampaknya mendukung **SDG 3.4, 3.8, dan 10.2** untuk akses pemulihan rumah yang aman dan terjaga privasinya. Terima kasih."
