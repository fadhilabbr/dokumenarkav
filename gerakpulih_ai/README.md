# FOLDER KERJA RESMI — GERAKPULIH AI (`HW-03`)
## Hackvidia 11.0 (Arkavidia — HMIF STEI ITB) | Subtema: *Health & Wellbeing*

Folder ini adalah ruang kerja terpusat untuk solusi terpilih **GerakPulih AI** — *Pendamping Latihan Fisioterapi Duduk di Rumah Pasca-Stroke & Cedera Sendi Berbasis Pose On-Device dengan Batas Keamanan Terapis*. Seluruh dokumen di folder ini telah diremediasi berdasarkan [Sintesis Audit 5 Perspektif](file:///d:/projects_vsssl/ARKAVIDIA/health_wellbeing/audit_multi_perspektif/00_sintesis_audit_5_perspektif.md) dan diselaraskan dengan [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md).

---

## Indeks Dokumen

| Berkas | Fungsi Utama | Keterangan |
|---|---|---|
| [00_master_spec_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/00_master_spec_gerakpulih_ai.md) | **Single Source of Truth (v2)** | Spesifikasi induk final pasca-audit 5 perspektif: protokol klinis, geometri CV bidang frontal & gravitasi, *Data Flow Trace* 4 jalur (UU PDP No. 27/2022 & SaMD Kepmenkes 951/2026), profil latensi, & mode kegagalan. |
| [01_bahan_proposal_gerakpulih_ai.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/01_bahan_proposal_gerakpulih_ai.md) | **Bahan Referensi Proposal & Bank Q&A** | Kisi-kisi naskah per halaman, matriks perbandingan demo 24 jam, dan Bank Q&A Juri untuk persiapan presentasi/video. |
| [02_bmc_dan_unit_economics.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/02_bmc_dan_unit_economics.md) | **BMC, TAM/SAM/SOM & Finansial** | Kanvas 9 blok Business Model Canvas siap salin 1 halaman, *Value Proposition Canvas* 2 sisi, metodologi TAM/SAM/SOM berbasis fasilitas Kemenkes/SIRS, unit economics terverifikasi (`Rp 18.392/USD`), analisis titik impas 2 klinik, proyeksi arus kas Tahun 1 bertahap, & versi ringkas *Lean Canvas*. |
| [03_proposal_gerakpulih_ai_hackvidia.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/03_proposal_gerakpulih_ai_hackvidia.md) | **Draf Proposal Lengkap (Versi Panjang)** | Naskah proposal Markdown terstruktur lengkap sesuai *Guidebook Hackvidia 11.0* (Cover, Bab 1–7, Daftar Pustaka IEEE `[1]`–`[20]`, dan Lampiran 6 *Wireframe Low-Fidelity*). |
| [04_proposal_gerakpulih_ai_10_halaman.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/04_proposal_gerakpulih_ai_10_halaman.md) | **Proposal Siap Ekspor (Maks. 10 Halaman)** | Versi ringkas-padat dari `03` yang menjaga seluruh sitasi IEEE `[1]`–`[20]`, Abstraksi pilihan, dan substansi wajib agar muat **$\le 10$ halaman A4** (Times New Roman 12pt, spasi 1,5, margin 1 inci) di luar Cover & Lampiran. |
| [05_user_flow_dan_sitemap.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/05_user_flow_dan_sitemap.md) | **User Flow & Sitemap Implementasi** | Peta rute PWA lengkap (`/pasien/...` dan `/terapis/...`), rincian isi tiap layar, logika keselamatan *Reject-by-Default*, serta prioritas implementasi *Hacking Day* 24 jam. |
| [06_naskah_dan_storyboard_video.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/06_naskah_dan_storyboard_video.md) | **Naskah & Storyboard Video Interaktif** | Naskah *time-coded* 4 menit 45 detik (285 dtk) memenuhi 4 ketentuan wajib video (tim & masalah, AI & solusi, *walkthrough* prototipe, *feasibility* & dampak) siap rekam YouTube *Unlisted*. |
| [07_script_video_storytelling.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/07_script_video_storytelling.md) | **Script Video Storytelling (Siap Baca)** | Naskah gaya bercerita (*teleprompter-ready*) berdurasi ~4 menit 40 detik yang menyambungkan konteks masalah, cara kerja AI, *walkthrough* klik prototipe, hingga *feasibility* dalam satu alur kisah utuh. |
| [08_script_video_1_orang_penjelasan.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/08_script_video_1_orang_penjelasan.md) | **Script Video 1 Orang (Penjelasan Lugas)** | Naskah presentasi solo bergaya menjelaskan yang ringkas dan profesional (~4 menit 25 detik) untuk direkam oleh 1 pembicara sambil mengoperasikan *wireframe*. |
| [09_script_video_broll_voiceover.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/09_script_video_broll_voiceover.md) | **Script Video B-Roll + Voiceover** | Naskah 16 *shot* (*tanpa facecam*) berisi *voiceover* siap baca, *keyword stock video* Pexels/Pixabay/Canva, teks *overlay*, dan arahan *screen recording wireframe* (~4 menit 20 detik). |
| [wireframe_prototype_interaktif.html](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/wireframe_prototype_interaktif.html) | **Wireframe Low-Fidelity Interaktif** | Prototipe HTML tunggal 100% luring mencakup Layar 1–6 (+ Layar 3B audio aman & Layar 5A/5B) dengan logika klik nyata (*MAS $\ge 3$* eksklusi, *Reject-by-Default*, 2× gagal kalibrasi, *Auto-Pause*, & pembaruan Dasbor Terapis) serta *Mode Rekam Bersih*. |

---

## Ringkasan Angka Kunci (Sumber Tunggal Terverifikasi per `2026-12-04`)
- **Konteks Empiris:** Prevalensi stroke **8,3 / 1.000 penduduk** usia $\ge 15$ thn `[TERVERIFIKASI: Kemenkes RI SKI 2023]`; biaya katastropik stroke **Rp 7,2 triliun** (`9,5 juta` kasus, 2025) `[TERVERIFIKASI: Public Expose BPJS Kesehatan 2025 via Kompas.com]`; **>25.000 fisioterapis** `[TERVERIFIKASI: Sekjen IFI via detikHealth, 11 Feb 2026]`; **3.228 RS** (`2.710` RSU + `518` RSK) & **3.549 Klinik Utama** `[TERVERIFIKASI: Profil Kesehatan Indonesia 2024, Kemenkes RI]`.
- **Regulasi Utama:** **UU PDP No. 27/2022** (Pasal 4(2)a, 26, 34, 46, 53, 56), **UU Kesehatan No. 17/2023**, dan **Kepmenkes No. HK.01.07/MENKES/951/2026** (SaMD/AI-ML-MD, 7 Sept 2026).
- **Harga & Ekonomi Unit (JISDOR BI `Rp 18.392 / USD` per `2026-12-01`):** *Minimum Facility Fee* **`Rp 3.000.000 / klinik / bulan`** (kuota 85 pasien aktif; kelebihan `Rp 35.000/pasien/bln`) `[ASUMSI]`; biaya AI opsional (`gpt-transcribe` + `gpt-6-luna`) = **`Rp 920`**; biaya variabel murni **`Rp 5.504`** (WA IDR) / **`Rp 5.962`** (WA USD) / **`Rp 3.920`** (Mode Nol-WA); impas biaya tetap operasional `Rp 5 juta/bln` pada **2 klinik mitra** (`1,87–1,89` klinik di 60 pasien/klinik); SOM Tahun 1 bertahap (`36` klinik-bulan) = **`Rp 108.000.000`**.

---

## Langkah Selanjutnya (Opsional Setelah Proposal & BMC Disetujui)
1. **Validasi Lapangan Cepat:** Wawancara minimal 2 fisioterapis klinik swasta/*homecare* + 5 keluarga pasien untuk menguji WTP `Rp 3 juta/klinik/bln` & paket *post-discharge* `Rp 100rb/bln`.
2. **Rekam Video Pitch 4 Menit 45 Detik (`Unlisted`)** memakai [06_naskah_dan_storyboard_video.md](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/06_naskah_dan_storyboard_video.md) dan [wireframe_prototype_interaktif.html](file:///d:/projects_vsssl/ARKAVIDIA/gerakpulih_ai/wireframe_prototype_interaktif.html), lalu tempelkan tautannya ke halaman sampul proposal (`03`/`04`).
3. **Scaffolding & Uji Prototipe MVP Web App (`MediaPipe Pose Landmarker WASM`)** pada laptop & HP Android RAM 3 GB nyata.
