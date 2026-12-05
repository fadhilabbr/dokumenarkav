# USER FLOW & SITEMAP IMPLEMENTASI — GERAKPULIH AI (`HW-03`)
## Cetak Biru Arsitektur Informasi, Navigasi, dan Isi Setiap Layar PWA

**Acuan Utama:** [00_master_spec_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/00_master_spec_gerakpulih_ai.md) · [04_proposal_gerakpulih_ai_10_halaman.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/04_proposal_gerakpulih_ai_10_halaman.md)

---

## 1. Sitemap Logis (*Information Architecture* — Hierarki Halaman)

Berbeda dari *user flow* (alur keputusan), **sitemap** berikut memetakan struktur hierarki halaman aplikasi secara logis berdasarkan **peran pengguna** dan **pola navigasi** (navigasi bawah maksimal 3 menu utama agar ramah lansia di aplikasi pasien, serta *sidebar* 3 menu utama untuk fisioterapis di klinik):

```mermaid
flowchart TD
    ROOT["0. GerakPulih AI (/)"]

    ROOT --> PUB["1. Akses & Masuk"]
    PUB --> PUB1["1.1 Masuk Pasien via QR / Kode (/masuk-pasien)"]
    PUB --> PUB2["1.2 Masuk Fisioterapis (/masuk-terapis)"]
    PUB --> PUB3["1.3 Informasi Layanan & Non-Diagnosis (/tentang)"]

    ROOT --> PAS["2. Aplikasi Pasien & Pendamping (/pasien)"]
    PAS --> P1["2.1 Beranda Latihan (/pasien)"]
    P1 --> P1A["2.1.1 Persetujuan Aksesibel Ps. 26 (/pasien/consent)"]
    P1 --> P1B["2.1.2 Sesi Latihan Terpandu (/pasien/sesi)"]
    P1B --> P1B1["Cek Keselamatan & Kursi (/pasien/sesi/cek-aman)"]
    P1B --> P1B2["Kalibrasi Kamera Frontal (/pasien/sesi/kalibrasi)"]
    P1B --> P1B3["Latihan Pose On-Device (/pasien/sesi/latihan)"]
    P1B --> P1B4["Mode Panduan Audio Aman (/pasien/sesi/audio-aman)"]
    P1B --> P1B5["Evaluasi Nyeri Pasca-Sesi (/pasien/sesi/evaluasi)"]
    P1B --> P1B6["Henti Darurat & Rujukan (/pasien/sesi/hentikan-aman)"]
    PAS --> P2["2.2 Riwayat Latihan (/pasien/riwayat)"]
    P2 --> P2A["Detail Log Sesi (/pasien/riwayat/:sesiId)"]
    PAS --> P3["2.3 Bantuan & Pengaturan (/pasien/pengaturan)"]
    P3 --> P3A["Kontak Klinik & IGD 119"]
    P3 --> P3B["Preferensi Audio, Suara Opsional & Privasi"]

    ROOT --> TER["3. Portal Fisioterapis Klinik (/terapis)"]
    TER --> T1["3.1 Ringkasan Klinik & Alert (/terapis)"]
    TER --> T2["3.2 Manajemen Pasien (/terapis/pasien)"]
    T2 --> T2A["Tambah Pasien & Skrining Klinis (/terapis/pasien/baru)"]
    T2 --> T2B["Profil & Tren Progres Pasien (/terapis/pasien/:id)"]
    T2B --> T2B1["Atur Resep Gerakan & Sudut (/terapis/pasien/:id/resep)"]
    T2B --> T2B2["Cetak QR Onboarding Pasien (/terapis/pasien/:id/qr)"]
    T2B --> T2B3["Ekspor Ringkasan Kontrol (/terapis/pasien/:id/ekspor)"]
    TER --> T3["3.3 Pengaturan Klinik & UU PDP (/terapis/pengaturan)"]
    T3 --> T3A["Kanal Pengingat (Mode Nol-WA / WA Netral)"]
    T3 --> T3B["Status DPA, Kuota Pasien & Akun Terapis"]
```

### Struktur Pohon Rute & Jenis Navigasi

```text
/ (Landing & Pilih Peran)
├── /tentang                         [Halaman statis: Penegasan Non-Diagnosis & Privasi On-Device]
├── /masuk-pasien                    [Scan QR Klinik atau input Token Pseudonim #GP-xxxx]
├── /masuk-terapis                   [Login akun klinik/fisioterapis]
│
├── /pasien                          [Navigasi Bawah Pasien — Maks. 3 Tab: Beranda | Riwayat | Bantuan]
│   ├── /pasien/consent              [Gerbang satu kali saat onboarding — Pasal 26 UU PDP]
│   ├── /pasien/sesi                 [Mode Layar Penuh Tanpa Distraksi — Dipicu dari tombol Mulai]
│   │   ├── /cek-aman                [Layar 2: Cek gejala henti & keamanan duduk/rem kursi roda]
│   │   ├── /kalibrasi               [Layar 3: Calibration Gate frontal & IoU lock]
│   │   ├── /latihan                 [Layar 4: Pose on-device + klip audio luring + Auto-Pause]
│   │   ├── /audio-aman              [Fallback: Mode panduan audio tanpa kamera]
│   │   ├── /evaluasi                [Layar 5B: Skala nyeri 0–10 lokal & catatan suara opsional]
│   │   └── /hentikan-aman           [Layar 5A: Blokir darurat + panggil klinik / IGD 119]
│   ├── /pasien/riwayat              [Daftar sesi lokal dari IndexedDB & status sinkronisasi]
│   │   └── /:sesiId                 [Rincian repetisi, tren sudut relatif, & skor nyeri per sesi]
│   └── /pasien/pengaturan           [Kontak klinik/119, sakelar suara opsional (OFF), & hak privasi]
│
└── /terapis                         [Navigasi Sidebar Desktop/Tablet — 3 Menu Utama]
    ├── /terapis                     [Ringkasan klinik: pasien aktif/kuota 85 & antrean alert nyeri]
    ├── /terapis/pasien              [Daftar pasien pseudonim #GP-xxxx + filter status kepatuhan]
    │   ├── /baru                    [Registrasi pseudonim + Skrining Wajib: Subluksasi, MAS, Duduk]
    │   └── /:id                     [Layar 6: Dasbor tren sudut relatif 14–30 hari & log keluhan]
    │       ├── /resep               [Atur 2 gerakan frontal, mode active-assisted, sudut 45°–85°]
    │       ├── /qr                  [Generate QR Code & token untuk onboarding di klinik]
    │       └── /ekspor              [Unduh ringkasan kontrol PDF/CSV tanpa video mentah]
    └── /terapis/pengaturan          [Mode Nol-WA vs WA netral, DPA UU PDP, & manajemen akun]
```

---

## 2. Rincian Isi & Perilaku Setiap Halaman (*Screen-by-Screen Content Spec*)

### A. Zona Akses & Masuk
| Rute | Isi Konten Utama | Aksi & Logika |
|---|---|---|
| **`/`** | Logo GerakPulih AI, badge status *"Siap Luring (PWA)"*, tautan singkat ke `/tentang`, dan 2 tombol besar: **"Saya Pasien / Pendamping"** & **"Masuk Fisioterapis"**. | Tanpa form rumit; langsung mengarahkan sesuai peran. |
| **`/tentang`** | Penjelasan batas layanan (*bukan alat diagnosis, bukan pengganti Sp.KFR/fisioterapis/goniometer*), arsitektur privasi video *on-device*, dan ringkasan UU PDP No. 27/2022. | Halaman informasi transparan sebelum maupun sesudah masuk. |
| **`/masuk-pasien`** | Pemindai QR dari resep klinik atau input kode token pseudonim (`#GP-xxxx`). | Mengunduh paket resep terenkripsi (jenis gerakan, sudut aman, wajib pendamping) ke `IndexedDB` lokal. |
| **`/masuk-terapis`** | Login email/NIP klinik + pengingat DPA UU PDP (Klinik = Pengendali Data). | Membuka sesi terapis ke `/terapis`. |

### B. Zona Pasien & Pendamping (Navigasi 3 Tab + Mode Sesi Layar Penuh)
| Rute | Isi Konten Wajib | Logika Keselamatan & Transisi |
|---|---|---|
| **`/pasien/consent`** *(Layar 1)* | • Tombol **"🔊 Putar Audio Narasi"** (kecepatan lambat, Bahasa Indonesia).<br>• Kotak peringatan tegas: *"Bukan alat diagnosis, bukan pengganti dokter Sp.KFR/fisioterapis/goniometer."*<br>• **Checkbox 1 (Wajib):** Pemrosesan video lokal di RAM perangkat (nol unggah, nol simpan).<br>• **Checkbox 2 (Opsional, Default OFF):** Catatan keluhan suara & pengingat WhatsApp netral (Pasal 56 UU PDP).<br>• Konfirmasi nama/peran pendamping (Pasal 26 UU PDP). | Gerbang satu kali saat *onboarding*; tidak bisa masuk ke beranda latihan sebelum Checkbox 1 disetujui. |
| **`/pasien`** *(Beranda Latihan)* | • Sapaan ramah & jadwal hari ini (mis. *"2 Gerakan Duduk — Target 8 Repetisi"*).<br>• Batas sudut yang disetel terapis (mis. `Maks 60° • Active-Assisted`).<br>• Tombol super-besar **"MULAI LATIHAN"** menuju `/pasien/sesi/cek-aman`. | Jika internet mati, tetap bisa masuk ke sesi latihan luring. |
| **`/pasien/sesi/cek-aman`** *(Layar 2 — Layar 0)* | • **Bagian A (Gejala Medis Henti):** *"Apakah saat ini Anda pusing, nyeri dada, sesak napas, nyeri bahu tajam saat diam, atau lengan kaku/kejang mendadak?"* → Tombol besar **"YA, ADA KELUHAN"** vs **"TIDAK, SAYA MERASA BAIK"**.<br>• **Bagian B (Keamanan Duduk):** Checklist wajib: (1) Kursi bersandaran tangan stabil / **Rem kursi roda terkunci**; (2) Telapak kaki menapak rata; (3) Pendamping hadir di ruangan (jika disyaratkan resep). | Menjawab **"YA"** atau gagal mencentang keamanan duduk langsung mengarahkan ke **`/pasien/sesi/hentikan-aman`** (*Reject-by-Default*). |
| **`/pasien/sesi/kalibrasi`** *(Layar 3 — Calibration Gate)* | • Pratinjau kamera lokal + indikator *waterpass* orientasi (`DeviceOrientationEvent`).<br>• Siluet duduk frontal, cek rasio lebar bahu, cek cahaya (`visibility >= 0.65`), dan badge **"1 Subjek Terkunci (*IoU Lock*)"** (`numPoses = 2`).<br>• Penghitung percobaan: *"Percobaan 1 dari 2"*. | Jika **2× berturut-turut gagal** (ruangan gelap/posisi miring tanpa tripod), tampilkan tombol **"Lanjut dengan Mode Panduan Audio Aman (Tanpa Kamera)"** → `/pasien/sesi/audio-aman`. |
| **`/pasien/sesi/latihan`** *(Layar 4 — Sesi On-Device)* | • Feed kamera lokal (hanya di RAM) + garis rangka sendi + busur target sudut terapis (mis. `60°`).<br>• Penghitung repetisi, tren sudut relatif real-time, indikator **"Badan Tegak / Kurangi Miring"** (*trunk lean*), dan badge **"🔒 Video Diproses Lokal"**.<br>• Klip audio lokal statis *self-paced* (*"Angkat perlahan... tahan... turunkan pelan"*).<br>• Tombol layar penuh kontras tinggi **"BERHENTI / NYERI"** untuk pendamping. | • **Auto-Pause otomatis** jika lengan diam $>5$ detik atau subjek ke-2 masuk bingkai.<br>• Jika Android RAM 2–3 GB turun `<3 FPS` berkepanjangan → tawarkan pindah ke `/pasien/sesi/audio-aman`.<br>• Klik Berhenti/Nyeri → `/pasien/sesi/hentikan-aman`. |
| **`/pasien/sesi/audio-aman`** | • Layar minimalis kontras tinggi tanpa feed kamera.<br>• Pemutar klip audio luring bertempo lambat + penghitung waktu set + tombol jeda besar. | Menjaga pasien tetap bisa berlatih aman meski kondisi cahaya/perangkat tidak mendukung kamera. |
| **`/pasien/sesi/hentikan-aman`** *(Layar 5A)* | • Layar blokir merah/kuning: *"Sesi Dihentikan Aman — Jangan Lanjutkan Latihan"*.<br>• Instruksi tetap duduk tenang + tombol cepat **"HUBUNGI KLINIK"** dan **"HUBUNGI IGD / 119"** (bila nyeri dada/sesak/gejala stroke berulang *BE-FAST*). | Mencatat log insiden lokal agar muncul sebagai *alert* di dasbor terapis. |
| **`/pasien/sesi/evaluasi`** *(Layar 5B)* | • Wajib pilih **Skala Nyeri Visual 0–10** (`0–2 Nyaman`, `3–5 Pegal Ringan`, `6–10 Nyeri -> Stop Set`).<br>• Sakelar opsional **"Tambah Catatan Suara"** (**Default OFF**; peringatan jangan sebut Nama/NIK).<br>• Tombol **"Simpan Log Sesi"**. | Simpan ke `IndexedDB`; sinkronkan JSON metrik (tanpa video) ke server bila daring. Jika skor nyeri $\ge 6$, tampilkan saran istirahat & kirim notifikasi ke `/terapis`. |
| **`/pasien/riwayat`** & **`/:sesiId`** | • Daftar sesi 14 hari terakhir (tanggal, repetisi, status selesai/jeda, skor nyeri) + badge status sinkronisasi (`Tersinkron` / `Menunggu Sinyal`), serta halaman detail per sesi. | Dibaca langsung dari `IndexedDB` lokal. |
| **`/pasien/pengaturan`** | • Kartu kontak darurat klinik & IGD 119.<br>• Sakelar suara keluhan opsional (Default OFF), preferensi kecepatan audio, & informasi penarikan persetujuan UU PDP. | Memudahkan pendamping menyesuaikan preferensi tanpa mengganggu alur latihan. |

### C. Zona Fisioterapis & Klinik
| Rute | Isi Konten Wajib | Logika Klinis & Data |
|---|---|---|
| **`/terapis`** *(Ringkasan Klinik)* | • Ringkasan statistik klinik (*pasien aktif / kuota 85*) & antrean **Alert Nyeri / Auto-Pause** terbaru.<br>• Tautan cepat ke manajemen pasien dan pengaturan klinik. | Tidak menampilkan video pasien; hanya metrik dan bendera keselamatan. |
| **`/terapis/pasien`** | • Daftar seluruh pasien pseudonim (`#GP-0142`), filter kepatuhan & status klinis, dan tombol **"+ Tambah Pasien Baru"**. | Memisahkan daftar terstruktur dari ringkasan *alert* utama. |
| **`/terapis/pasien/baru`** | • Input ID Pseudonim internal klinik (tanpa perlu unggah KTP/NIK ke cloud).<br>• **Form Skrining Wajib:** (1) Subluksasi Bahu? (Ya/Tidak); (2) Skor Spastisitas *Modified Ashworth Scale* (MAS `0, 1, 1+, 2, 3, 4`); (3) Keseimbangan Duduk & Wajib Pendamping? | **Pagar Klinis:** Jika dipilih $\text{MAS} \ge 3$, sistem **menolak mengaktifkan latihan kamera mandiri** (eksklusi). Jika Subluksasi = Ya, mode otomatis dikunci ke *Active-Assisted*. |
| **`/terapis/pasien/:id`** *(Layar 6)* | • Status skrining & resep aktif.<br>• Grafik tren sudut relatif 14–30 hari (*bukan pengganti goniometer*), tingkat kepatuhan sesi, riwayat *Auto-Pause*/skor nyeri, dan catatan keluhan terstruktur. | Tautan langsung ke sub-halaman `/resep`, `/qr`, dan `/ekspor`. |
| **`/terapis/pasien/:id/resep`**, **`/qr`**, & **`/ekspor`** | • `/resep`: Pilih maks. 2 gerakan bidang frontal (*Seated Shoulder Abduction* / *Elbow Flexion–Extension*), batas sudut (`45°–85°`; default `45°–60°` bila subluksasi) + target repetisi.<br>• `/qr`: Cetak QR Code & token untuk dipindai di `/masuk-pasien`.<br>• `/ekspor`: Unduh ringkasan kontrol PDF/CSV. | Perubahan batas sudut hanya bisa disimpan oleh terapis; pasien tidak bisa mengubah target sendiri. |
| **`/terapis/pengaturan`** | • Pilihan kanal pengingat: **Mode Nol-WA** (dasbor/email saja) vs **WhatsApp Netral** (maks. 4 pesan jadwal/bln tanpa diagnosis).<br>• Status DPA UU PDP, kuota pasien, & manajemen akun terapis. | Memastikan pengiriman pesan lintas negara sesuai preferensi pasien & klinik. |

---

## 3. Prioritas Implementasi untuk *Hacking Day 24 Jam* ITB

Agar selesai tuntas dan tahan uji panggung meski Wi-Fi auditorium mati, pembagian fokus 24 jam disusun sebagai berikut:
1. **Wajib LIVE Penuh (Prioritas Jam 1–16):** `/`, `/masuk-pasien`, `/pasien/consent`, `/pasien/sesi/cek-aman`, `/pasien/sesi/kalibrasi` (dengan *IoU lock* `numPoses=2` & batas 2× gagal), `/pasien/sesi/latihan` (MediaPipe WASM *on-device* + klip audio lokal + *Auto-Pause*), `/pasien/sesi/audio-aman`, `/pasien/sesi/hentikan-aman`, `/pasien/sesi/evaluasi` (skala nyeri lokal + fallback suara), dan `/terapis/pasien/:id` (dasbor ringkas lokal/DB).
2. **LIVE dengan Fallback Luring (Prioritas Jam 17–20):** Opsi catatan suara pasca-sesi (`gpt-transcribe` + `gpt-6-luna`) lengkap dengan sakelar fallback instan ke skala nyeri lokal.
3. **Simulasi / Roadmap (Tidak Perlu Dibangun Penuh di 24 Jam):** Pengiriman WhatsApp Cloud API Meta (cukup tampilkan pratinjau *payload* pesan netral di log `/terapis/pengaturan`), integrasi SIMRS/SATUSEHAT, serta mode kamera bidang sagital (Fase 2).
