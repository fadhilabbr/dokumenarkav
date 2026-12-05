# USER FLOW & SITEMAP IMPLEMENTASI — GERAKPULIH AI (`HW-03`)
## Cetak Biru Navigasi, Isi Setiap Layar, dan Rute PWA untuk Pengembangan & Demo 24 Jam

**Acuan Utama:** [00_master_spec_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/00_master_spec_gerakpulih_ai.md) · [04_proposal_gerakpulih_ai_10_halaman.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/04_proposal_gerakpulih_ai_10_halaman.md)

---

## 1. Sitemap Aplikasi PWA (`React + TypeScript + Vite`)

Aplikasi dibagi menjadi **tiga zona rute** dengan pemisahan akses tegas antara pasien/pendamping di rumah dan fisioterapis di klinik:

```mermaid
flowchart TD
    ROOT["/ (Landing / Pilih Peran & Status Offline)"]
    ROOT --> P_ENTRY["/pasien/masuk (Scan QR Klinik / Token Pseudonim)"]
    ROOT --> T_LOGIN["/terapis/masuk (Login Klinik / Terapis)"]

    subgraph PASIEN["ZONA PASIEN & PENDAMPING (PWA Guarded Flow)"]
        P_ENTRY --> P_CONSENT["/pasien/consent<br/>(Layar 1: Accessible Consent Ps. 26 & Non-Diagnosis)"]
        P_CONSENT --> P_HOME["/pasien<br/>(Beranda: Resep Aktif & Tombol Mulai Besar)"]
        P_HOME --> P_CHECK["/pasien/safety-check<br/>(Layar 2: Cek Gejala Henti & Keamanan Duduk)"]
        P_CHECK -- "Ada keluhan / kursi tidak aman" --> P_STOP["/pasien/hentikan-aman<br/>(Layar 5A: Reject-by-Default -> Klinik / IGD 119)"]
        P_CHECK -- "Lolos cek" --> P_CAL["/pasien/kalibrasi<br/>(Layar 3: Calibration Gate Frontal & IoU Lock)"]
        P_CAL -- "Gagal 2x" --> P_AUDIO["/pasien/latihan/audio-aman<br/>(Fallback: Mode Panduan Audio Tanpa Kamera)"]
        P_CAL -- "Hijau / Terkunci" --> P_RUN["/pasien/latihan<br/>(Layar 4: Pose On-Device + Auto-Pause >5 dtk)"]
        P_RUN -- "Set selesai" --> P_EVAL["/pasien/evaluasi<br/>(Layar 5B: Skala Nyeri 0-10 Lokal + Suara Opsional)"]
        P_AUDIO --> P_EVAL
        P_RUN -- "Nyeri tajam / pusing" --> P_STOP
        P_HOME --> P_HIST["/pasien/riwayat<br/>(Log Sesi Lokal IndexedDB & Status Sinkron)"]
    end

    subgraph TERAPIS["ZONA FISIOTERAPIS KLINIK (Therapist-in-the-Loop)"]
        T_LOGIN --> T_DASH["/terapis<br/>(Daftar Pasien Pseudonim & Alert Nyeri)"]
        T_DASH --> T_NEW["/terapis/pasien/baru<br/>(Skrining Subluksasi, MAS, & Sitting Balance)"]
        T_NEW --> T_RX["/terapis/pasien/:id/resep<br/>(Set 2 Gerakan Frontal, Sudut 45°-85°, QR Pasien)"]
        T_DASH --> T_DETAIL["/terapis/pasien/:id<br/>(Layar 6: Tren Sudut Relatif 14-30 Hari & Log)"]
        T_DETAIL --> T_RX
        T_DASH --> T_SET["/terapis/pengaturan<br/>(Mode Nol-WA / Pengingat Netral & Ekspor Kontrol)"]
    end
```

---

## 2. Rincian Isi & Perilaku Setiap Halaman (*Screen-by-Screen Content Spec*)

### A. Zona Publik & Masuk
| Rute | Isi Konten Utama | Aksi & Logika |
|---|---|---|
| **`/`** | Logo GerakPulih AI, badge status *"Siap Luring (PWA)"*, pernyataan singkat *"Bukan alat diagnosis medis"*, dan 2 tombol besar: **"Saya Pasien / Pendamping"** & **"Masuk Fisioterapis"**. | Tanpa form rumit; langsung mengarahkan sesuai peran. |
| **`/pasien/masuk`** | Pemindai QR dari resep klinik atau input kode token pseudonim (`#GP-xxxx`). | Mengunduh paket resep terenkripsi (jenis gerakan, sudut aman, wajib pendamping) ke `IndexedDB` lokal. |
| **`/terapis/masuk`** | Login email/NIP klinik + pengingat DPA UU PDP (Klinik = Pengendali Data). | Membuka sesi terapis ke dasbor klinik. |

### B. Zona Pasien & Pendamping (Alur Terpagar / *Guarded Flow*)
| Rute | Isi Konten Wajib | Logika Keselamatan & Transisi |
|---|---|---|
| **`/pasien/consent`** *(Layar 1)* | • Tombol **"🔊 Putar Audio Narasi"** (kecepatan lambat, Bahasa Indonesia).<br>• Kotak peringatan tegas: *"Bukan alat diagnosis, bukan pengganti dokter Sp.KFR/fisioterapis/goniometer."*<br>• **Checkbox 1 (Wajib):** Pemrosesan video lokal di RAM perangkat (nol unggah, nol simpan).<br>• **Checkbox 2 (Opsional, Default OFF):** Catatan keluhan suara & pengingat WhatsApp netral (Pasal 56 UU PDP).<br>• Konfirmasi nama/peran pendamping (Pasal 26 UU PDP). | Tidak bisa lanjut ke latihan sebelum Checkbox 1 disetujui. |
| **`/pasien`** *(Beranda Pasien)* | • Sapaan ramah & jadwal hari ini (mis. *"2 Gerakan Duduk — Target 8 Repetisi"*).<br>• Tampilkan batas sudut yang disetel terapis (mis. `Maks 60° • Active-Assisted`).<br>• Tombol super-besar **"MULAI LATIHAN"**, tombol **"Riwayat Saya"**, & tombol **"Hubungi Klinik"**. | Jika internet mati, tetap bisa masuk ke sesi latihan luring. |
| **`/pasien/safety-check`** *(Layar 2 — Layar 0)* | • **Bagian A (Gejala Medis Henti):** *"Apakah saat ini Anda pusing, nyeri dada, sesak napas, nyeri bahu tajam saat diam, atau lengan kaku/kejang mendadak?"* → Tombol besar **"YA, ADA KELUHAN"** vs **"TIDAK, SAYA MERASA BAIK"**.<br>• **Bagian B (Keamanan Duduk):** Checklist wajib: (1) Kursi bersandaran tangan stabil / **Rem kursi roda terkunci**; (2) Telapak kaki menapak rata; (3) Pendamping hadir di ruangan (jika disyaratkan resep). | Menjawab **"YA"** atau gagal mencentang keamanan duduk langsung mengarahkan ke **`/pasien/hentikan-aman`** (*Reject-by-Default*). |
| **`/pasien/kalibrasi`** *(Layar 3 — Calibration Gate)* | • Pratinjau kamera lokal + indikator *waterpass* kemiringan (`DeviceOrientationEvent`).<br>• Siluet duduk frontal, cek rasio lebar bahu, cek cahaya (`visibility >= 0.65`), dan badge **"1 Subjek Terkunci (*IoU Lock*)"** (`numPoses = 2`).<br>• Penghitung percobaan: *"Percobaan 1 dari 2"*. | Jika **2× berturut-turut gagal** (ruangan gelap/posisi miring tanpa tripod), tampilkan tombol **"Lanjut dengan Mode Panduan Audio Aman (Tanpa Kamera)"** → `/pasien/latihan/audio-aman`. |
| **`/pasien/latihan`** *(Layar 4 — Sesi On-Device)* | • Feed kamera lokal (hanya di RAM) + garis rangka sendi + busur target sudut terapis (mis. `60°`).<br>• Penghitung repetisi, tren sudut relatif real-time, indikator **"Badan Tegak / Kurangi Miring"** (*trunk lean*), dan badge **"🔒 Video Diproses Lokal"**.<br>• Klip audio lokal statis *self-paced* (*"Angkat perlahan... tahan... turunkan pelan"*).<br>• Tombol layar penuh kontras tinggi **"BERHENTI / NYERI"** untuk pendamping. | • **Auto-Pause otomatis** jika lengan diam $>5$ detik atau subjek ke-2 masuk bingkai.<br>• Jika Android RAM 2–3 GB turun `<3 FPS` berkepanjangan → tawarkan pindah ke `/pasien/latihan/audio-aman`.<br>• Klik Berhenti/Nyeri → `/pasien/hentikan-aman`. |
| **`/pasien/latihan/audio-aman`** | • Layar minimalis kontras tinggi tanpa feed kamera.<br>• Pemutar klip audio luring bertempo lambat + penghitung waktu set + tombol jeda besar. | Menjaga pasien tetap bisa berlatih aman meski kondisi cahaya/perangkat tidak mendukung kamera. |
| **`/pasien/hentikan-aman`** *(Layar 5A)* | • Layar blokir merah/kuning: *"Sesi Dihentikan Aman — Jangan Lanjutkan Latihan"*.<br>• Instruksi tetap duduk tenang + tombol cepat **"HUBUNGI KLINIK"** dan **"HUBUNGI IGD / 119"** (bila nyeri dada/sesak/gejala stroke berulang *BE-FAST*). | Mencatat log insiden lokal agar muncul sebagai *alert* di dasbor terapis. |
| **`/pasien/evaluasi`** *(Layar 5B)* | • Wajib pilih **Skala Nyeri Visual 0–10** (`0–2 Nyaman`, `3–5 Pegal Ringan`, `6–10 Nyeri -> Stop Set`).<br>• Sakelar opsional **"Tambah Catatan Suara"** (**Default OFF**; peringatan jangan sebut Nama/NIK).<br>• Tombol **"Simpan Log Sesi"**. | Simpan ke `IndexedDB`; sinkronkan JSON metrik (tanpa video) ke server bila daring. Jika skor nyeri $\ge 6$, tampilkan saran istirahat & notifikasi ke terapis. |
| **`/pasien/riwayat`** | • Daftar sesi 14 hari terakhir (tanggal, jumlah repetisi, status selesai/jeda, skor nyeri) + badge status sinkronisasi (`Tersinkron` / `Menunggu Sinyal`). | Murni lokal dari `IndexedDB`. |

### C. Zona Fisioterapis & Klinik
| Rute | Isi Konten Wajib | Logika Klinis & Data |
|---|---|---|
| **`/terapis`** *(Beranda Klinik)* | • Ringkasan statistik klinik (*pasien aktif / kuota 85*).<br>• Daftar pasien pseudonim (`#GP-0142`) diurutkan berdasarkan **Alert Nyeri / Auto-Pause** terbaru.<br>• Tombol **"+ Tambah Pasien Baru"**. | Tidak menampilkan video pasien; hanya metrik dan bendera keselamatan. |
| **`/terapis/pasien/baru`** | • Input ID Pseudonim internal klinik (tanpa perlu unggah KTP/NIK ke cloud).<br>• **Form Skrining Wajib:** (1) Subluksasi Bahu? (Ya/Tidak); (2) Skor Spastisitas *Modified Ashworth Scale* (MAS `0, 1, 1+, 2, 3, 4`); (3) Keseimbangan Duduk & Wajib Pendamping? | **Pagar Klinis:** Jika dipilih $\text{MAS} \ge 3$, sistem **menolak mengaktifkan latihan kamera mandiri** (eksklusi). Jika Subluksasi = Ya, mode otomatis dikunci ke *Active-Assisted*. |
| **`/terapis/pasien/:id/resep`** | • Pilih maksimal 2 gerakan bidang frontal: **Seated Shoulder Abduction** dan/atau **Seated Elbow Flexion–Extension**.<br>• Slider batas sudut aman (`45°–85°`; default `45°–60°` bila subluksasi) + target repetisi/set.<br>• Generator **QR Code & Token** untuk dipindai di `/pasien/masuk`. | Perubahan batas sudut hanya bisa disimpan oleh terapis; pasien tidak bisa mengubah target sendiri. |
| **`/terapis/pasien/:id`** *(Layar 6)* | • Status skrining & resep aktif.<br>• Grafik tren sudut relatif 14–30 hari (*bukan pengganti goniometer*), tingkat kepatuhan sesi, riwayat *Auto-Pause*/skor nyeri, dan catatan keluhan terstruktur.<br>• Tombol **"Ekspor Ringkasan Kontrol (PDF/CSV)"**. | Menjadi bahan evaluasi objektif saat pasien kontrol tatap muka bulanan. |
| **`/terapis/pengaturan`** | • Pilihan kanal pengingat: **Mode Nol-WA** (dasbor/email saja) vs **WhatsApp Netral** (maks. 4 pesan jadwal/bln tanpa diagnosis).<br>• Info kepatuhan DPA & kontak DPO klinik. | Memastikan pengiriman pesan lintas negara sesuai preferensi pasien & klinik. |

---

## 3. Prioritas Implementasi untuk *Hacking Day 24 Jam* ITB

Agar selesai tuntas dan tahan uji panggung meski Wi-Fi auditorium mati, pembagian fokus 24 jam disusun sebagai berikut:
1. **Wajib LIVE Penuh (Prioritas Jam 1–16):** `/`, `/pasien/consent`, `/pasien/safety-check`, `/pasien/kalibrasi` (dengan *IoU lock* `numPoses=2` & batas 2× gagal), `/pasien/latihan` (MediaPipe WASM *on-device* + klip audio lokal + *Auto-Pause*), `/pasien/hentikan-aman`, `/pasien/evaluasi` (skala nyeri lokal + fallback suara), dan `/terapis/pasien/:id` (dasbor ringkas lokal/DB).
2. **LIVE dengan Fallback Luring (Prioritas Jam 17–20):** Opsi catatan suara pasca-sesi (`gpt-transcribe` + `gpt-6-luna`) lengkap dengan sakelar fallback instan ke skala nyeri lokal.
3. **Simulasi / Roadmap (Tidak Perlu Dibangun Penuh di 24 Jam):** Pengiriman WhatsApp Cloud API Meta (cukup tampilkan pratinjau *payload* pesan netral di log `/terapis/pengaturan`), integrasi SIMRS/SATUSEHAT, serta mode kamera bidang sagital (Fase 2).
