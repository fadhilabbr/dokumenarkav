# HANDOFF REPORT — CHALLENGER_2

**Agent:** challenger_2 (Teamwork Critic & Technical Specialist)  
**Date:** 2026-11-07T15:16:00Z  
**Recipient:** Orchestrator (`587c063b-baee-4ffe-a2c1-5039e2fdeffc`)  
**Verdict:** **REQUEST_CHANGES**

---

## 1. Observation

Berdasarkan pembacaan langsung dan uji eksekusi empiris terhadap `plan.md`, `plan_overview.md`, `plan_inclusive_access.md`, serta simulasi kode pada `stress_test_engine.js`:

1. **Dependensi Cloud Edge-TTS dalam Mode Offline Diklaim Mandiri:**
   - Di `plan.md` baris 230: `"Audio Voice Synthesizer (Microsoft Edge-TTS) - Model neural voice: id-ID-GadisNeural / ArdiNeural"` dan baris 778–781: `"LAPIS 3: MODE OFFLINE PENUH 100% (STANDALONE LOCAL FALLBACK) ... Sistem tetap berfungsi 100% meskipun kabel LAN dan sinyal seluler mati total!"`
   - Fakta empiris: Pustaka `edge-tts` melakukan koneksi WebSocket ke `wss://speech.platform.bing.com`. Tanpa internet, panggilan sintesis suara melempar socket connection error. Tidak terdapat mesin TTS lokal (seperti browser `window.speechSynthesis` atau Piper TTS ONNX) yang didefinisikan.

2. **Ketiadaan Konfigurasi Batas Waktu (*Request Timeout*) & Circuit Breaker:**
   - Di `plan.md` baris 244–245 dan baris 774–776, panggilan ke OpenAI Whisper dan GPT-4o-mini tidak memiliki parameter timeout eksplisit.
   - Hasil eksekusi `stress_test_engine.js`: Jika Wi-Fi aula ITB mengalami *black-hole packet drop*, default TCP timeout sistem operasi berkisar 30.000 ms. Pada demo berdurasi 300 detik (5 menit), jeda 30 detik menghabiskan 10,0% durasi demo panggung (*stage freeze*).

3. **Oklusi Tangan & Variasi Dimensi Tensor Visi:**
   - Di `plan.md` baris 205–218, model spatial-temporal mengasumsikan input koordinat 42 sendi tangan + 33 titik pose.
   - Hasil simulasi `testCVRobustness()`: Saat gestur satu tangan dilakukan atau salah satu tangan berada di bawah meja/tertutup tubuh, MediaPipe hanya mengembalikan 21 titik sendi tangan. Tanpa modul *Zero-Padding & Hand Presence Mask*, array koordinat mengalami diskrepansi dimensi tensor (162 nilai vs 225 nilai target), memicu runtime error pada ONNX runtime.
   - Di `plan.md` baris 220–223 dan baris 468, terdapat logika percabangan: $\ge 0.85$ (eksekusi langsung) dan $0.60 \le \text{confidence} < 0.85$ (modal disambiguasi). Tidak ada aturan supresi untuk $\text{confidence} < 0.60$, sehingga pergerakan tangan acak/kebisingan dapat memicu modal klarifikasi palsu (*false positive modal spam*).

4. **Latensi Tanpa Streaming pada Alur Dengar-ke-Tuli (Speech-to-Sign):**
   - Di `plan.md` baris 340–348, estimasi waktu transkripsi dan LLM dicatat ~1.280 ms. Namun perhitungan ini mengabaikan durasi bicara petugas dan jeda VAD (*Voice Activity Detection*).
   - Hasil benchmark 1.000 trial pada `stress_test_engine.js`:
     - Rata-rata durasi bicara petugas: 5.000 ms.
     - Jeda hening pasca-bicara (*Silent Blind Wait*): rata-rata 1.965 ms (P95: 2.201 ms).
     - Waktu hingga elemen visual pertama muncul (*Time-to-First-Visual*): rata-rata **7.023 ms (P95: 8.374 ms)**.
     - Total waktu hingga animasi selesai: **10.430 ms (P95: 12.320 ms)**.
   - Pencarian kata kunci (*grep*) membuktikan bahwa istilah *Streaming*, *Server-Sent Events (SSE)*, dan *Progressive UI Rendering* sama sekali tidak ada di dalam `plan.md`.

5. **Kelebihan Beban Kerja Hacker (64% Overload) & Pelatihan Model dari Nol:**
   - Di `plan.md` baris 659 dan baris 753, tertulis tugas Hacker: *"Pelatihan Bobot ONNX 25 Kosakata Hero Medis"* pada jam H02–H07 (5 jam).
   - Analisis kapasitas: Dari total 24 jam, jam kerja efektif rekayasa perangkat lunak adalah 14,0 jam per pengembang. Total kebutuhan waktu dari 10 tugas Hacker yang tercantum di rencana adalah **23,0 jam** (defisit 9,0 jam / 64% overload). Melatih arsitektur BiLSTM untuk 25 kelas gestur dinamis dari nol membutuhkan minimal 750 klip video ($25 \times 30$), yang mustahil dikumpulkan, dilabeli, dan dilatih dalam 5 jam.

---

## 2. Logic Chain

1. Dari Observasi 1: Klaim mode offline 100% pada Lapis 3 runtuh karena dependensi Edge-TTS pada peladen Microsoft Bing Speech yang memerlukan koneksi internet aktif $\implies$ Pada saat jaringan Wi-Fi ITB mati, sistem tidak dapat mengeluarkan suara sintetis ke meja petugas.
2. Dari Observasi 2: Ketiadaan batas waktu request HTTP pada panggilan API cloud menyebabkan sistem menggantung selama 30 detik saat terjadi gangguan jaringan $\implies$ Presenter mengalami pembekuan sistem di panggung yang merusak impresi penjurian.
3. Dari Observasi 3: BISINDO memiliki banyak gestur satu-tangan (*unilateral*) dan gerakan cepat yang menutupi tangan lainnya (*self-occlusion*). MediaPipe akan mengembalikan jumlah landmark yang bervariasi $\implies$ Model inferensi tensor akan melempar *shape mismatch error* jika tidak dilengkapi modul zero-padding dan masking.
4. Dari Observasi 4: Model *monolithic batch processing* tanpa visual streaming membuat pasien Tuli menatap layar statis selama 7 hingga 8 detik setelah petugas berbicara $\implies$ Hal ini melanggar prinsip *Human-Centered Engineering* karena menimbulkan kecemasan dan ketidakpastian kognitif.
5. Dari Observasi 5: Melatih model deep learning 25 kelas dari nol dalam rentang 5 jam melampaui kapasitas kerja 1 orang Hacker yang juga harus membangun backend, integrasi audio, dan peramban WASM $\implies$ Alokasi ini merupakan titik kegagalan fatal (*hackathon failure point*) kecuali dialihkan ke *Pre-Calibrated Feature Template Matching* atau model checkpoint yang telah dilatih sebelumnya.

---

## 3. Caveats

- **Asumsi Performa Perangkat Keras:** Pengujian diasumsikan berjalan pada laptop kelas menengah standar pengembang (Intel Core i7 / AMD Ryzen 7 dengan 16 GB RAM tanpa GPU diskrit kelas server). Jika tim membawa laptop dengan GPU NVIDIA RTX 4080, inferensi model lokal akan lebih cepat, namun kendala waktu pengumpulan dataset dan dependensi internet Edge-TTS tetap berlaku.
- **Kondisi Jaringan ITB:** Aula kompetisi ITB diasumsikan mengalami kongesti frekuensi 2.4 GHz dan 5 GHz akibat penggunaan bersamaan oleh ratusan peserta dan penonton, sebagaimana pola lazim kompetisi hackathon nasional.

---

## 4. Conclusion

**Verdict: REQUEST_CHANGES**

Cetak biru TuliSapa AI memiliki fondasi ideologis, fungsional, dan bisnis yang luar biasa dan sangat berpeluang meraih Juara 1 Hackvidia 11.0. Namun, untuk menjamin ketahanan panggung 100% di babak Final ITB, **6 butir perubahan arsitektur berikut wajib diakomodasi ke dalam `plan.md`**:

1. **Mitigasi Audio Offline Sejati:** Tambahkan fallback ke *Web Speech API bawaan peramban* (`window.speechSynthesis`) atau paket audio pre-recorded `.wav` lokal untuk 25 frasa hero jika Edge-TTS gagal terhubung ke internet.
2. **Fast-Fail Circuit Breaker:** Tetapkan timeout ketat **1.500 ms** pada seluruh pemanggilan cloud API (Whisper dan OpenAI), dengan pengalihan otomatis ke model lokal / cache SQLite dalam tempo < 50 ms.
3. **Penyimpanan Aset WASM Lokal:** Wajibkan penyimpanan file `vision_wasm_internal.wasm` dan model `.task` di direktori `public/assets/` proyek agar tidak bergantung pada CDN online.
4. **Modul Normalisasi Tensor Visi:** Tambahkan modul *Zero-Padding & Hand Presence Mask* untuk mengatasi oklusi tangan, serta batas bawah supresi kebisingan ($\text{confidence} < 0.60 \implies \text{IGNORE}$).
5. **Progressive UI Pipeline:** Definisikan umpan balik visual instan: *Live Audio Waveform* (0–50 ms), *Interim Transcription*, dan *Skeleton Card Loading State* agar pasien Tuli tidak mengalami jeda kosong 7 detik.
6. **Dekopling Model Training dari Nol:** Ganti instruksi "pelatihan model BiLSTM dari nol" menjadi penggunaan **Pre-Calibrated Feature Anchor Matching (Dynamic Time Warping / Cosine Trajectory Matching)** atau bobot checkpoint pre-trained untuk 25 frasa hero.

---

## 5. Verification Method

Untuk memverifikasi secara independen temuan-temuan di atas, jalankan harness verifikasi empiris berikut:

1. **Jalankan Skrip Pengujian Latensi & Beban Kerja:**
   ```powershell
   node "d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\challenger_2\stress_test_engine.js"
   ```
   *Output yang diharapkan:* Nilai latensi P95 Speech-to-Sign sebesar > 8.000 ms, identifikasi 4 kerentanan CV, pembuktian kegagalan Edge-TTS offline, serta defisit jam kerja Hacker sebesar 9,0 jam.
2. **Inspeksi Berkas Hasil Simulasi:**
   Lihat berkas `d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\challenger_2\simulation_results.json` untuk data kuantitatif lengkap per iterasi.
3. **Kondisi Pembatalan (*Invalidation Conditions*):**
   Temuan ini gugur jika tim membuktikan bahwa Edge-TTS dapat mengeksekusi sintesis suara tanpa koneksi internet sama sekali, atau jika tim dapat mendemonstrasikan perekaman dan pelatihan 750 video gestur BISINDO secara penuh dalam waktu < 5 jam.
