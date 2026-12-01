# ANALISIS SUBTEMA LEARNING & GROWTH DAN 5 IDE SOLUSI BARU HACKVIDIA 11.0 ITB

**Identifikasi Dokumen:** `plan2/05_ide_learning_growth.md`  
**Subtema Resmi:** AI for Learning & Growth  
**Tema Sentral Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Standar Kepatuhan:** `AGENT.md` (Label Epistemik Wajib, Data Flow Trace Jujur, Anti-Skor Buatan, Anti-Klaim Absolut)  
**Tanggal Verifikasi Model, Kurs & Data:** `2026-12-01`

> **Catatan Standar Epistemik (`AGENT.md` Seksi 2):**  
> Seluruh angka, klaim teknis, dan profil pengguna dalam dokumen ini diberi label eksplisit:  
> `[TERVERIFIKASI]` (ada sumber resmi & tahun), `[ASUMSI]` (perkiraan operasional berdasar alasan eksplisit), `[TARGET]` (sasaran capaian, bukan hasil aktual), `[HIPOTESIS]` (dugaan yang masih harus diuji di lapangan), `[BELUM DIUJI]` (fitur/klaim teknis tanpa evaluasi empiris), dan `[SIMULASI]` (tiruan untuk keperluan demonstrasi hackathon).

---

## BAGIAN A: ANALISIS SUBTEMA *LEARNING & GROWTH* DALAM KONTEKS HCAI HACKVIDIA 11.0

### A.1 Makna *Human-Centered AI* (HCAI) pada Subtema *Learning & Growth*
Dalam kerangka *Human-Centered Artificial Intelligence* (Shneiderman & Norman), tantangan rekayasa di bidang pendidikan dan pengembangan kapasitas manusia bukan terletak pada seberapa cerdas model AI mampu menjawab soal atau merangkum buku secara otonom, melainkan pada bagaimana sistem menempatkan **otonomi belajar (*learner agency*) dan otoritas pedagogis manusia (*educator control*)** di pusat arsitektur (**High Automation + High Human Control**).

Di era AI generatif, risiko terbesar dalam pembelajaran bukanlah kekurangan informasi, melainkan **pengalihdayaan kognitif (*cognitive offloading*)** dan **otomasi penilaian sepihak**:
1. **Siswa/Mahasiswa** terdorong menyalin keluaran LLM secara mentah tanpa melatih pemodelan mental, sehingga kemampuan bernalar mandiri melemah saat menghadapi situasi nyata tanpa gawai.
2. **Guru/Pendidik** dihadapkan pada ancaman sistem penilaian otomatis kotak hitam (*black-box grading*) yang berpotensi memberi label permanen pada anak tanpa memahami konteks kelas, dialek lokal, atau kondisi sosial-emosional murid.
3. **Pekerja Dewasa & Orang Tua** sering disodori platform *edtech* bergaya korporat yang penuh istilah akademis, berdurasi panjang, dan mengasumsikan kepemilikan laptop serta internet stabil.

Oleh karena itu, sistem *Learning & Growth* yang selaras dengan Hackvidia 11.0 ITB wajib berfungsi sebagai **perancah kognitif sementara (*pedagogical scaffolding*)** dan **asisten pengurang beban administratif manusia**—bukan pengganti guru, bukan mesin pembuat tugas instan, dan bukan penentu label klinis atau nasib akademik secara sepihak.

### A.2 Data Fondasi & Realitas Pendidikan/Ketenagakerjaan Indonesia
Beberapa fakta makro yang melandasi urgensi eksplorasi celah baru di Indonesia:
- **Krisis Kompetensi Dasar Literasi & Numerasi:** Berdasarkan laporan resmi OECD *PISA 2022 Results* (dirilis Desember 2023), skor rata-rata Indonesia tercatat **366 untuk Matematika** (sekitar **18%** siswa mencapai Level 2 atau lebih, sehingga >80% berada di bawah ambang kemahiran minimum), **359 untuk Membaca** (sekitar **25%–27%** mencapai Level 2 atau lebih), dan **383 untuk Sains** (sekitar **34%** mencapai Level 2 atau lebih) `[TERVERIFIKASI: OECD PISA 2022, dirilis 2023]`.
- **Dominasi Sektor Informal & Pendidikan Dasar-Menengah pada Tenaga Kerja:** Berdasarkan Survei Angkatan Kerja Nasional (Sakernas) BPS per Agustus 2024, dari sekitar **144,64 juta** penduduk bekerja di Indonesia, **57,95% (~83,83 juta jiwa)** bekerja di sektor informal `[TERVERIFIKASI: BPS Sakernas, Agustus 2024]`. Secara komposisi pendidikan terakhir, sekitar **52%** penduduk bekerja berpendidikan **SMP ke bawah**, sekitar **37%** berpendidikan **SMA/SMK sederajat**, dan sekitar **11%** berpendidikan perguruan tinggi `[TERVERIFIKASI: Kemnaker/BPS Sakernas, Agustus 2024]`.
- **Keragaman & Kerentanan Bahasa Ibu Daerah:** Data Badan Pengembangan dan Pembinaan Bahasa (Badan Bahasa) Kemendikbudristek memetakan **718 bahasa daerah** (tidak termasuk dialek dan subdialek) dari 2.560 daerah pengamatan di seluruh Indonesia (puncak pemetaan 2019 hingga pemutakhiran 2024), dengan sejumlah bahasa berstatus terancam punah hingga kritis serta belasan bahasa daerah telah dinyatakan punah `[TERVERIFIKASI: Badan Bahasa Kemendikbudristek, Pemetaan 2019 & Pemutakhiran 2024]`.

### A.3 Inventarisasi Ide Eksisting & Peta Celah (*Whitespace Gap Analysis*)
Pada portofolio `plans/` sebelumnya, subtema *Learning & Growth* baru diwakili oleh dua solusi, sementara sepuluh solusi lainnya berada di empat subtema berbeda:

| Kelompok Eksisting | Nama Solusi Eksisting | Ruang Lingkup yang Sudah Tertutup | Celah Nyata yang Masih Kosong di *Learning & Growth* |
|---|---|---|---|
| *Learning & Growth* Eksisting | **Naluri AI** | Mentor sokratik anti-contek PR Matematika & Fisika siswa SMA (foto soal + coretan pensil + SymPy + heatmap guru SMA). | Belum menyentuh **beban asesmen diagnostik awal kelas SD/SMP** (baca nyaring & hitung dasar) dan belum menyentuh **pembelajaran berbasis bukti literatur ilmiah di perguruan tinggi**. |
| *Learning & Growth* Eksisting | **TerampilVokasi AI** | Verifikasi video praktik rubrik SKKNI siswa **SMK formal**, pengesahan guru produktif, dan pencocokan kerja bengkel lokal. | Belum menyentuh **pekerja dewasa sektor informal non-SMK** (yang mayoritas berpendidikan SMP ke bawah dan belajar lewat praktik lisan di sela jam kerja). |
| Subtema Lain Eksisting | *SakuSobat, MedisAsih, SobatTenang, PanduGula, TuliSapa, NetraFin, SuaraWarga, KaderAsih, WargaSiaga, PasarLokal* | Keuangan warung, obat lansia, CBT remaja, diet diabetes, kios Tuli, QRIS tunanetra, navigasi birokrasi warga, Posyandu balita, banjir RT, rantai pasok pasar segar. | Belum ada jembatan **literasi fungsional dwibahasa (bahasa daerah ke Indonesia)** bagi anak PAUD/SD awal, dan belum ada **pendampingan orang tua di rumah** untuk anak SD awal dengan kesulitan membaca permulaan. |

### A.4 Lima Celah Strategis yang Diisi oleh Dokumen Ini
Untuk menghindari duplikasi total dengan 12 ide eksisting dan memaksimalkan dampak akar rumput Indonesia, Bagian B merumuskan **5 ide baru** pada segmen siklus belajar yang berbeda-beda:
1. **AsesmenKilat AI** — Segmen **Guru SD–SMP daerah**: meringankan beban diagnostik awal membaca nyaring dan hitung dasar kelas padat tanpa menggantikan penilaian guru.
2. **TuturIbu AI** — Segmen **Anak PAUD/SD awal & Guru/Orang Tua daerah**: jembatan literasi fungsional dwibahasa (bahasa daerah ke Bahasa Indonesia) berbasis glosarium terkurasi penutur asli.
3. **BekalKerja AI** — Segmen **Pekerja dewasa sektor informal/non-SMK**: *micro-learning* berbasis simulasi suara 5 menit dan kartu saku K3/keterampilan kerja praktis.
4. **NalarRiset AI** — Segmen **Mahasiswa D3/D4/S1**: pembimbing sintesis jurnal ilmiah berbasis verifikasi kutipan *exact-match* (*anti-ghostwriting* dan pencegah sitasi fiktif).
5. **BimbingRumah AI** — Segmen **Orang tua & anak SD awal dengan kesulitan membaca permulaan**: panduan latihan fonetik ramah anak di rumah, naskah kesabaran orang tua, dan log observasi non-diagnosis untuk rujukan ke guru/psikolog.

### A.5 Acuan Verifikasi Model, Harga API, dan Kurs (Per `2026-12-01`)
Seluruh perhitungan *Unit Economics* pada Bagian B mengacu pada data harga penyedia resmi dan kurs acuan yang dicek pada tanggal `2026-12-01`:
- **Kurs Acuan Bank Indonesia (awal Desember 2026):** Kurs Tengah **Rp 18.392 / USD** (Kurs Jual Rp 18.483,96; Kurs Beli Rp 18.300,04) `[TERVERIFIKASI: Kurs Transaksi BI / DDTC, Desember 2026]`.
- **Google Gemini 2.5 Flash (`gemini-2.5-flash`):** Input teks/gambar/video **$0,30 / 1 juta token**; Input audio **$1,00 / 1 juta token**; Output (termasuk *thinking tokens*) **$2,50 / 1 juta token**; *Context Caching Read* **$0,03 / 1 juta token** `[TERVERIFIKASI: Dokumentasi Harga Gemini API, 2026]`. *(Catatan: `gemini-2.0-flash` telah dihentikan/retired oleh Google per 1 Juni 2026, sehingga seluruh rancangan beralih ke `gemini-2.5-flash`).*
- **OpenAI `gpt-4o-mini`:** Input **$0,15 / 1 juta token**; Output **$0,60 / 1 juta token**; *Cached Input* **$0,075 / 1 juta token** `[TERVERIFIKASI: Dokumentasi Harga OpenAI API, 2026]`.
- **OpenAI `gpt-transcribe` (Pengganti Aktif `whisper-1`):** **$0,0045 / menit audio** ($0,27 / jam) untuk berkas rekaman standar `[TERVERIFIKASI: Dokumentasi Harga OpenAI API, 2026]`. *(Catatan migrasi: Model lama `whisper-1` [$0,006/menit] telah berstatus **deprecated** sejak 26 Agustus 2026 dan dijadwalkan **sunset/dimatikan pada 26 Februari 2027**; seluruh rancangan baru memakai `gpt-transcribe`, dengan catatan transisi bahwa fitur *word-level timestamps* lanjutan masih dipantau paritasnya atau dapat memakai bobot terbuka Whisper *self-hosted* bila diperlukan).*
- **Layanan *Text-to-Speech* (TTS):** Pustaka `edge-tts` hanya digunakan sebagai utilitas prototipe demonstrasi non-komersial; untuk tahap komersial berbayar wajib bermigrasi ke layanan TTS berlisensi resmi (misal Azure AI Speech / Google Cloud TTS `[PERLU DIVERIFIKASI: tarif kontrak produksi per 1 juta karakter]`) atau memanfaatkan *Web Speech API* peramban klien (`$0`, bergantung dukungan bahasa pada peramban perangkat).

---

## BAGIAN B: 5 IDE SOLUSI BARU SUBTEMA *LEARNING & GROWTH*

Setiap solusi subtema **Learning & Growth** telah dipisahkan menjadi dokumen mandiri agar mudah dibaca, dibandingkan, dan dikembangkan ke tahap Preliminary:

| ID | Nama Solusi | Tagline | Berkas Mandiri |
|---|---|---|---|
| **LG-01** | [**AsesmenKilat AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_asesmenkilat_ai.md) | *Asisten Diagnostik Awal Literasi & Numerasi Berbasis Suara dan Foto untuk Guru SD–SMP Daerah Tanpa Menggantikan Keputusan Pedagogis.* | `plan_learning_growth_asesmenkilat_ai.md` |
| **LG-02** | [**TuturIbu AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_tuturibu_ai.md) | *Jembatan Literasi Fungsional Dwibahasa (Bahasa Daerah ke Bahasa Indonesia) Berbasis Kamus Tervalidasi Penutur Asli untuk Anak PAUD dan SD Awal.* | `plan_learning_growth_tuturibu_ai.md` |
| **LG-03** | [**BekalKerja AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_bekalkerja_ai.md) | *Pelatihan Mikro Berbasis Simulasi Suara 5 Menit dan Kartu Saku K3/Keterampilan Praktis bagi Pekerja Sektor Informal Dewasa.* | `plan_learning_growth_bekalkerja_ai.md` |
| **LG-04** | [**NalarRiset AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_nalarriset_ai.md) | *Pembimbing Sintesis Literatur Ilmiah & Pengaudit Klaim Berbasis Verifikasi Kutipan Eksak untuk Mencegah Halusinasi Sitasi dan Ketergantungan AI Mahasiswa.* | `plan_learning_growth_nalarriset_ai.md` |
| **LG-05** | [**BimbingRumah AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_learning_growth_bimbingrumah_ai.md) | *Pendamping Orang Tua Membimbing Anak dengan Kesulitan Membaca Awal di Rumah melalui Latihan Fonetik Ramah Anak, Skrip Kesabaran Orang Tua, dan Log Observasi Rujukan Guru/Psikolog.* | `plan_learning_growth_bimbingrumah_ai.md` |

---

## RINGKASAN PERBANDINGAN LINTAS 5 IDE BARU (CHECKLIST ANTI-DUPLIKASI)

| Nama Ide Baru | Target Pengguna Utama | Celah Spesifik di *Learning & Growth* | Mekanisme HCAI Kunci | Status Keterpisahan dari 12 Ide Eksisting |
|---|---|---|---|---|
| **AsesmenKilat AI** | Guru SD–SMP kelas padat / daerah | Diagnostik awal membaca nyaring & hitung dasar (TaRL) | Draf analisis audio/foto + guru bebas mengedit & memutar ulang bukti 5 detik | Berbeda dari *Naluri AI* (PR Matematika SMA) & *TerampilVokasi* (UKK SMK) |
| **TuturIbu AI** | Guru PAUD/SD awal & keluarga daerah | Literasi fungsional dwibahasa (bahasa daerah ke Indonesia) | Kamus terkurasi penutur asli (*slot-filling*); *Reject-by-Default* kata belum tervalidasi | Berbeda dari *TuliSapa* (Tuli) & *SuaraWarga* (birokrasi dewasa) |
| **BekalKerja AI** | Pekerja dewasa sektor informal / non-SMK | *Micro-learning* suara 5 menit & kartu saku K3/teknis praktis | Simulasi suara singkat + K3 terkunci dokumen resmi + kalkulator Python | Berbeda dari *SakuSobat* (kasir warung) & *TerampilVokasi* (SMK formal) |
| **NalarRiset AI** | Mahasiswa D3/D4/S1 | Sintesis literatur ilmiah PDF & latihan sidang/sempro | *Anti-ghostwriting* + verifikasi *exact substring* kutipan PDF di Python | Berbeda dari *Naluri AI* (soal hitung SMA & SymPy) |
| **BimbingRumah AI** | Orang tua & anak SD awal kesulitan membaca | Pendampingan fonetik ramah anak di rumah & log rujukan | Skrip kesabaran orang tua, mode manual lokal, *strict non-diagnosis* | Berbeda dari *SobatTenang* (CBT remaja) & *KaderAsih* (Posyandu gizi) |
