# LG-04 — NalarRiset AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Learning & Growth

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Learning & Growth  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Learning & Growth](file:///d:/projects_vsssl/ARKAVIDIA/plan2/05_ide_learning_growth.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
**NalarRiset AI** — *Pembimbing Sintesis Literatur Ilmiah & Pengaudit Klaim Berbasis Verifikasi Kutipan Eksak untuk Mencegah Halusinasi Sitasi dan Ketergantungan AI Mahasiswa.*  
NalarRiset AI membantu mahasiswa D3, D4, dan S1 di Indonesia menyusun tinjauan pustaka, laporan praktikum, dan argumen skripsi tanpa terjebak sitasi fiktif maupun *copy-paste* paragraf buatan chatbot. Alih-alih menulis naskah skripsi secara otomatis (*anti-ghostwriting*), mahasiswa mengunggah 2–5 berkas PDF jurnal ilmiah beserta paragraf klaim yang mereka tulis sendiri; sistem lalu mencocokkan klaim tersebut terhadap isi PDF menggunakan pencocokan teks eksak (*exact-match substring verification*), memetakan bukti pendukung dan kontradiksi antar-jurnal, serta melatih mahasiswa menjawab pertanyaan penguji ala simulasi seminar proposal/sidang.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
**Konteks Masalah:** Jutaan mahasiswa aktif perguruan tinggi di Indonesia menghadapi kewajiban menyusun laporan praktikum, makalah, dan tugas akhir berbasis referensi ilmiah terakreditasi `[ASUMSI: populasi mahasiswa D3/D4/S1 di Indonesia berdasarkan kewajiban tugas akhir perguruan tinggi]`. Di tengah maraknya penggunaan chatbot LLM umum, muncul dua persoalan besar di kampus: (1) mahasiswa sering menyalin ringkasan dan daftar pustaka dari LLM yang mengalami **halusinasi sitasi** (judul jurnal, nama penulis, atau temuan angka yang tidak pernah ada di sumber asli), dan (2) mahasiswa mengalami *AI dependency* sehingga gagal menjawab pertanyaan kritis dosen pembimbing atau penguji saat ditanya alasan metodologis di balik argumen yang tertulis di bab pendahuluan atau tinjauan pustaka `[HIPOTESIS]`.

**Analisis Akar Masalah (5-Whys):**
1. *Mengapa banyak mahasiswa menggunakan chatbot umum untuk merangkum dan menulis bagian tinjauan pustaka?* Karena membaca belasan PDF jurnal berbahasa Inggris atau istilah metodologis yang padat terasa memakan waktu saat tenggat bimbingan mendekat `[HIPOTESIS]`.
2. *Mengapa penggunaan chatbot umum kerap berujung pada sitasi palsu atau klaim yang melenceng dari isi jurnal?* Karena secara arsitektural, LLM memprediksi token secara probabilistik berdasarkan pola bahasa, sehingga tanpa verifikasi teks sumber secara deterministik, model dapat menggabungkan klaim paper A dengan penulis paper B atau melebih-lebihkan kesimpulan studi.
3. *Mengapa mahasiswa tetap lolos membiarkan sitasi keliru masuk ke draf mereka?* Karena memeriksa ulang baris demi baris ke puluhan halaman PDF yang sudah dirangkum bot terasa melelahkan, sehingga mahasiswa cenderung percaya pada nada jawaban AI yang meyakinkan `[HIPOTESIS]`.
4. *Mengapa platform belajar Naluri AI belum menjawab kebutuhan ini?* Karena mengacu pada rancangan di `plans/plan_learning_growth_naluri_iter1.md` (`plans/plan_overview_master_strategy_iter1.md`, 8 November 2026), Naluri AI dirancang untuk soal hitung-hitungan matematika/fisika tingkat SMA dengan SymPy, bukan sintesis multi-dokumen ilmiah PDF, pemetaan kontradiksi metodologi, dan pertahanan argumen akademik mahasiswa.
5. **Akar Masalah Utama:** Ketiadaan asisten riset akademik berprinsip *Human-in-the-Loop* yang **menolak menulis naskah menggantikan mahasiswa**, memaksa setiap klaim tertaut pada bukti kutipan teks eksak dari PDF asli, dan melatih kesiapan nalar kritis mahasiswa menghadapi pertanyaan penguji.

## 3) Target Pengguna & Perbandingan Jujur dengan Alternatif Eksisting / Non-AI
- **[PERSONA HIPOTESIS 1]: Dimas Aditya (21 tahun), Mahasiswa Semester 7 Jurusan Agroteknologi/Teknik di PTN Pulau Jawa.** Harus membandingkan 12 jurnal berbahasa Inggris untuk Bab II skripsi; sering bingung ketika dua jurnal menunjukkan hasil berbeda namun dosen meminta ia menjelaskan letak perbedaan metode kedua jurnal tersebut `[HIPOTESIS]`.
- **[PERSONA HIPOTESIS 2]: Siti Nurhaliza (20 tahun), Mahasiswa Semester 5 Kebidanan/Kesehatan Masyarakat di PTS Daerah.** Menulis laporan praktikum dan karya tulis ilmiah dengan penguasaan bahasa Inggris akademik terbatas; takut salah mengutip angka temuan studi dari PDF berbahasa asing `[HIPOTESIS]`.

**Perbandingan Jujur dengan Alternatif Eksisting & Non-AI:**

| Alternatif Eksisting / Non-AI | Kelebihan Nyata | Kelemahan Spesifik | Nilai Tambah NalarRiset AI |
|---|---|---|---|
| **Manajer Referensi Tradisional (Zotero / Mendeley) + Baca Manual** | Menyimpan metadata PDF dan format sitasi (APA/IEEE) secara akurat deterministik. | Tidak membantu membandingkan kontradiksi klaim antar-paper atau melatih mahasiswa menjawab pertanyaan kritis penguji. | Melengkapi Zotero/Mendeley dengan **matriks audit klaim vs bukti eksak** dan mode latihan pertahanan argumen. |
| **Chatbot AI Penulis/Peringkas Umum (ChatGPT / Consensus / Perplexity)** | Cepat membuat draf paragraf halus dan ringkasan instan. | Mendorong plagiarisme/ketergantungan (*ghostwriting*), rentan *overclaim* atau sitasi fiktif jika tidak dicek manual, tidak menantang balik pemahaman mahasiswa. | **Menolak menulis paragraf jadi**; mengaudit draf tulisan mahasiswa sendiri dengan kutipan terverifikasi Python *substring match*. |
| **Naluri AI *(eksisting di plans/)*** | Socratic mentor soal hitungan SMA/SNBT berbasis coretan tangan dan SymPy. | Tidak menangani sintesis multi-PDF jurnal ilmiah, tinjauan pustaka, atau pertahanan metodologi skripsi. | Khusus untuk **nalar riset berbasis bukti PDF** dan integritas akademik mahasiswa. |

## 4) Konsep Solusi & Prinsip HCAI
- **Anti-Ghostwriting & Reject-by-Default:** Jika mahasiswa memasukkan perintah seperti *"Buatkan paragraf Bab 2 tentang topik X"*, sistem **menolak menghasilkan teks siap salin-tempel**. Sistem hanya menerima input berupa **berkas PDF sumber + draf klaim/sintesis yang ditulis sendiri oleh mahasiswa**.
- **Deterministic Grounding Gate (Anti-Halusinasi Kutipan):** Setiap bukti kutipan yang diambil dari PDF wajib menyertakan nomor halaman dan cuplikan kalimat persis (*exact quote*). Sebelum ditampilkan di layar, backend menjalankan pencocokan teks deterministik terhadap ekstraksi teks PDF asli; **jika kutipan tidak ditemukan secara persis di PDF, sistem memblokir keluaran tersebut** dan melabeli klaim mahasiswa sebagai *"Tidak Ditemukan Bukti Langsung dalam Dokumen Terunggah"*.
- **Socratic Mock-Defense (High Human Agency):** Setelah matriks bukti (Didukung / Bertentangan / Tidak Terbukti) tampil, AI mengajukan 2–3 pertanyaan penguji yang menantang asumsi mahasiswa (misal: *"Jurnal A memakai sampel kecil (n=30) dan Jurnal B hasilnya berbeda; bagaimana Anda membatasi klaim Anda?"*), dan mahasiswa harus menjawabnya dengan kata-kata sendiri.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data (*Data Flow Trace*) Jujur:**
  1. Mahasiswa mengunggah 2–5 PDF jurnal ke backend lokal/cloud sementara dan menuliskan 1–2 paragraf argumen atau hipotesis pribadinya di editor PWA.
  2. Ekstraksi teks dilakukan **secara deterministik di server aplikasi** menggunakan `PyMuPDF` (`fitz`) / `pdfplumber` dengan indeks nomor halaman (biaya LLM `$0`). Potongan teks (*chunks*) relevan dipilih menggunakan pencarian kata kunci/vektor lokal (`BM25` + `embedding` ringan).
  3. Hanya potongan teks terpilih (maks ~15.000 token per sesi) beserta draf klaim mahasiswa dikirim via HTTPS ke **`gpt-4o-mini`** (atau opsi `gemini-2.5-flash` untuk PDF lebih panjang) dengan skema JSON terstruktur: `[status_dukungan, nomor_halaman, exact_quote, alasan_kontradiksi, pertanyaan_uji]`.
  4. **Gerbang Verifikasi Deterministik Backend:** Sebelum respons dikirim ke frontend, skrip Python menormalisasi spasi lalu memeriksa apakah `exact_quote` benar-benar merupakan *substring* di halaman PDF yang diklaim. Jika gagal cocok (*mismatch*), baris bukti tersebut ditolak dan diganti peringatan verifikasi manual.
  5. File PDF sesi sementara dihapus otomatis sesuai jadwal TTL (misal 24 jam) jika pengguna tidak menyimpan riwayat; tidak diklaim *zero retention* bila pengguna memilih menyimpan proyek tinjauan pustaka di akunnya.
- **Pemisahan Komponen Deterministik vs Probabilistik:**
  - *Deterministik:* Ekstraksi teks PDF per halaman (`PyMuPDF`), penapis *anti-ghostwriting* berbasis pola perintah + panjang draf minimal mahasiswa, pemeringkatan awal fragmen teks (BM25), serta **verifikasi *exact substring match* kutipan dan nomor halaman**.
  - *Probabilistik:* `gpt-4o-mini` / `gemini-2.5-flash` memetakan relasi klaim vs fragmen bukti (mendukung/bertentangan) dan merumuskan pertanyaan *mock-sidang*.
- **Kepatuhan UU PDP No. 27/2022 & Hak Cipta:** Mahasiswa adalah pengguna dewasa dengan persetujuan akun standar; pengiriman potongan teks PDF dan draf klaim ke API cloud luar negeri (`gpt-4o-mini` / `gemini-2.5-flash`) tunduk pada ketentuan transfer data pribadi lintas negara (**Pasal 56 UU PDP**) dengan persetujuan eksplisit pengguna sebelum pemrosesan (disertai pengingat agar mahasiswa tidak mengunggah data pribadi responden riset mentah yang belum dianonimkan). PDF jurnal diproses hanya untuk keperluan analisis personal mahasiswa (*private session processing*) dan tidak digunakan untuk melatih ulang model pihak ketiga (API komersial non-training default) serta tidak didistribusikan ulang ke publik.
- **Profil Latensi Jalur Kritis & Batas Teknis (`[TARGET, BELUM DIUJI]`):**
  - *Anggaran Latensi 1 sesi audit 3 PDF:* unggah & ekstraksi `PyMuPDF` + indeks BM25 lokal 0,8–1,8 dtk + analisis `gpt-4o-mini` 2,0–4,5 dtk + verifikasi *exact substring* Python <0,1 dtk + jaringan 0,5–1,0 dtk -> target **p50 ~4,0 dtk, p95 ~7,4 dtk**.
  - *PDF Hasil Scan Gambar (Tanpa Lapisan Teks):* `PyMuPDF` tidak bisa mengekstrak teks dari PDF hasil pindaian gambar lama tanpa OCR terlebih dahulu. Sistem wajib mendeteksi jumlah karakter per halaman dan menolak secara anggun (*Reject-by-Default*) atau mengarahkan ke jalur OCR opsional.
  - *Salah Tafsir Metodologi Rumit:* Model mini dapat keliru membaca tabel statistik kompleks atau perbedaan desain studi (*correlation vs causation*) `[BELUM DIUJI secara kuantitatif]`. Karena itu, sistem menempatkan keputusan akhir sintesis sepenuhnya di tangan mahasiswa dan dosen pembimbing.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):** `gpt-4o-mini` ($0,15/1M input, $0,60/1M output); opsi alternatif konteks besar `gemini-2.5-flash` ($0,30/1M input teks, $2,50/1M output).

## 6) Kelayakan Hackathon 24 Jam ITB
| Komponen MVP 24 Jam | Status Eksekusi | Rincian Implementasi Nyata & Strategi Panggung |
|---|---|---|
| **Unggah 2–3 PDF Jurnal & Ekstraksi Halaman per Halaman (`PyMuPDF`)** | **Live** | Unggah PDF -> pemecahan teks berindeks halaman + deteksi otomatis PDF *scan-only* (menolak memproses jika tanpa teks). |
| **Audit Klaim + Gerbang Verifikasi *Exact Substring Match* Python** | **Live** | Mahasiswa menempelkan klaimnya -> AI mengeluarkan matriks bukti -> validator Python membuktikan setiap kutipan muncul persis di halaman PDF dengan fitur klik langsung ke teks sumber (*highlight*). |
| **Mode *Anti-Ghostwriting* & Simulasi Pertanyaan Penguji** | **Live** | Uji coba memicu perintah "Buatkan saya Bab 2" -> sistem memblokir & meminta argumen asli; lalu menampilkan 3 pertanyaan uji pertahanan argumen. |
| **Integrasi Plugin Zotero/Mendeley & Ekspor BibTeX Lengkap** | **Simulasi** | Tombol sinkronisasi Zotero disimulasikan dengan ekspor log bukti JSON/Markdown lokal. |
| **Cadangan Jaringan Aula ITB** | **Cache / Offline Fallback** | 2 jurnal PDF sampel + 2 skenario klaim mahasiswa (1 didukung, 1 mengandung overklaim/kontradiksi) telah di-*cache* lokal untuk demo cepat di panggung. |

**Daya Pikat Demo Panggung:** Juri melihat langsung sistem **menolak membuatkan paragraf tugas**, lalu membongkar klaim mahasiswa yang melebih-lebihkan isi PDF beserta bukti halaman eksaknya yang terverifikasi kode Python, sebelum menguji mahasiswa dengan pertanyaan khas dosen penguji.

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial
- **Mekanisme Pendapatan:** Model **Freemium B2C Mahasiswa** (gratis 3 sesi audit/bulan) + **Paket Skripsi/Riset Rp 35.000/bulan** (kuota 25 sesi audit/bulan) serta lisensi kampus **B2B Perpustakaan/Fakultas** untuk integrasi literasi akademik mahasiswa tingkat akhir `[HIPOTESIS]`.
- **Perhitungan Unit Economics (Kurs BI `1 USD = Rp 18.392` per `2026-12-01`):**
  - *Biaya AI per 1 sesi audit 3 PDF (pakai `gpt-4o-mini`, 15.000 input token hasil chunking + 1.200 output token):*
    - Input: `(15.000 / 1.000.000) × $0,15 = $0,002250` = **Rp 41,38**
    - Output: `(1.200 / 1.000.000) × $0,60 = $0,000720` = **Rp 13,24**
    - **Total Biaya AI per sesi (`gpt-4o-mini`):** `$0,002970` = **Rp 54,62** *(sebagai pembanding transparan, jika memakai `gemini-2.5-flash` untuk volume token yang sama: `$0,004500 + $0,003000 = $0,007500` = Rp 137,94/sesi)*.
  - *Biaya AI per bulan untuk pengguna Paket Skripsi (`[ASUMSI]` penuh kuota 25 sesi/bulan dengan `gpt-4o-mini`):*
    - `25 × $0,002970 × Rp 18.392` = **Rp 1.365,61/bulan**.
  - *Biaya Non-AI per pengguna berbayar per bulan `[ASUMSI]`:* Server komputasi ekstraksi PDF, penyimpanan indeks vektor sementara, & dukungan **Rp 8.000/bulan** + biaya *payment gateway* **Rp 2.000/bulan** = **Rp 10.000/bulan**.
  - **Margin Biaya AI (*AI Inference Margin*):** `(Rp 35.000 - Rp 1.365,61) / Rp 35.000` = **96,10%**.
  - **Margin Kotor Operasional Sebenarnya (*Real Operating Gross Margin*):** `(Rp 35.000 - Rp 1.365,61 - Rp 10.000) / Rp 35.000` = **67,53%** *(belum termasuk biaya akuisisi mahasiswa/CAC, risiko churn setelah mahasiswa lulus/selesai masa skripsi, kerja sama kampus, dan audit kepatuhan UU PDP).*
- **Potensi Dampak Sosial (SDGs):** Mendukung **SDG 4 (Pendidikan Berkualitas, Target 4.3 & 4.7)** dengan meningkatkan integritas akademik, literasi informasi ilmiah, dan daya nalar kritis lulusan perguruan tinggi Indonesia `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah & Relevansi Tema (20%):** Mengatasi masalah aktual kampus di era AI—sitasi fiktif dan penurunan kesiapan nalar mahasiswa—dengan posisi filosofis HCAI yang tegas. *Yang harus dibuktikan:* Uji efektivitas bersama dosen pembimbing dan mahasiswa tingkat akhir dalam sesi bimbingan nyata.
- **Inovasi & Kualitas Solusi (20%):** Membalik peran chatbot dari penulis pasif menjadi auditor bukti *exact-match* dan penguji kritis. *Yang harus dibuktikan:* Mahasiswa merasa terbantu dalam merapikan argumen tanpa menganggap penolakan *ghostwriting* sebagai hambatan yang membuat mereka kabur ke chatbot lain.
- **Rancangan Implementasi AI (20%):** Pemisahan kuat antara parsing PDF + verifikasi substring deterministik Python dan penalaran relasi klaim LLM. *Yang harus dibuktikan:* Tingkat deteksi positif-benar terhadap kutipan melenceng dan *overclaim* pada jurnal nyata berbahasa Indonesia dan Inggris.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Harga terjangkau kantong mahasiswa (Rp 35.000/bulan) dengan biaya pemrosesan rendah karena ekstraksi PDF dijalankan deterministik lokal. *Yang harus dibuktikan:* Tingkat retensi pasca-musim skripsi dan potensi adopsi B2B perpustakaan universitas.
- **Potensi Dampak Transformasional (15%):** Melindungi kualitas riset dan daya kritis calon tenaga ahli perguruan tinggi Indonesia di era AI generatif. *Yang harus dibuktikan:* Berkurangnya insiden kesalahan sitasi dalam draf uji coba.
- **Kualitas Penyampaian & UX (10%):** Tampilan berdampingan (*side-by-side*) antara argumen mahasiswa dan bukti halaman PDF yang disorot langsung.
