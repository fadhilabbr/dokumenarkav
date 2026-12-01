# CI-01 — PilahWarga AI
## Hackvidia 11.0 (Arkavidia ITB) | Subtema: Community Impact

**Tema Kompetisi:** *"Human-Centered Engineering in the AI Era"*  
**Subtema:** Community Impact  
**Standar Kepatuhan:** [AGENT.md](file:///d:/projects_vsssl/ARKAVIDIA/AGENT.md)  
**Navigasi Terkait:** [Master Katalog](file:///d:/projects_vsssl/ARKAVIDIA/plan2/00_master_katalog_dan_matriks_analisis.md) | [Analisis Tema](file:///d:/projects_vsssl/ARKAVIDIA/plan2/01_analisis_tema_arkavidia.md) | [Analisis Subtema Community Impact](file:///d:/projects_vsssl/ARKAVIDIA/plan2/06_ide_community_impact.md)

---
## 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **PilahWarga AI**
- **Tagline:** *Kopilot Verifikasi Pemilahan Sampah Rumah Tangga & Akuntansi Bank Sampah Berbasis Gotong Royong RT/RW*
- **Ringkasan:** **PilahWarga AI** adalah asisten berbasis visi komputer ringan dan pencatatan deterministik untuk membantu pengurus sukarelawan Bank Sampah Unit (BSU) serta warga RT/RW memverifikasi kesiapan pemilahan sampah anorganik sebelum penyetoran dan menimbang-catat tabungan sampah secara akuntabel. Warga atau petugas meja timbang memotret keranjang sampah terpilah melalui aplikasi web ringan (PWA); model visi mengidentifikasi perkiraan kategori material (misalnya PET bening, HDPE, kardus kering, kaleng aluminium) beserta indikasi kontaminasi visual yang terlihat di permukaan (sisa cairan, minyak, atau tutup/label yang masih menempel) lalu memberikan panduan koreksi praktis sesuai aturan pengepul lokal. Sistem menerapkan kendali manusia penuh (*Human-in-the-Loop*): saldo tabungan rupiah tidak pernah dicairkan atau dicatat otomatis oleh AI tanpa konfirmasi berat timbangan dan verifikasi visual langsung oleh pengurus BSU, sekaligus menghasilkan rekap agregat pasokan bersih mingguan agar posisi tawar BSU terhadap pengepul/bank sampah induk meningkat.

## 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Indonesia menghadapi persoalan timbulan sampah nasional berskala puluhan juta ton per tahun yang sebagian besar masih berakhir di TPA sistem terbuka atau tidak terkelola optimal `[ASUMSI — angka spesifik KLHK/SIPSN perlu diverifikasi melalui sumber resmi karena akses web tidak tersedia saat penyusunan]`. Di banyak kelurahan perkotaan dan pinggiran kota, pemerintah daerah dan komunitas mengandalkan **Bank Sampah Unit (BSU)** tingkat RT/RW yang dikelola secara sukarela oleh ibu-ibu PKK atau Karang Taruna. Namun di lapangan, banyak BSU mengalami mati suri setelah 6–12 bulan beroperasi `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa banyak BSU tingkat RT/RW tidak aktif atau menolak setoran rutin warga?* Karena pengurus sukarela mengalami kelelahan operasional dan sering merugi saat hasil setoran ditolak atau dipotong harganya oleh pengepul induk.
  2. *Mengapa setoran BSU sering ditolak atau dipotong harga oleh pengepul?* Karena sebagian besar sampah dari warga masih tercampur grade-nya (misal botol PET bercampur tutup PP/label PVC atau masih berisi sisa minuman manis/minyak) sehingga dianggap terkontaminasi.
  3. *Mengapa warga menyetor sampah yang masih tercampur atau belum bersih?* Karena standar pemilahan pengepul berbeda-beda antarwilayah (misal ada pengepul yang menerima gelas plastik utuh, ada yang mewajibkan buang cincin leher botol) dan warga tidak mendapat umpan balik instan di rumah sebelum berangkat ke BSU.
  4. *Mengapa pengurus BSU tidak memeriksa satu per satu dan mencatatnya dengan rapi di hari penimbangan?* Karena dalam 2–3 jam jam buka BSU akhir pekan, antrean puluhan warga menumpuk di satu meja sempit sementara pencatatan masih memakai buku tulis kertas dan kalkulator manual.
  5. *Akar Masalah Sistemik:* Ketiadaan jembatan informasi pra-setor yang adaptif terhadap standar pengepul lokal serta ketiadaan alat bantu verifikasi dan pembukuan berfriksi rendah bagi pengurus sukarelawan non-teknis `[HIPOTESIS]`.

## 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Pengurus BSU):** *Ibu Rini (46 tahun, Sekretaris Bank Sampah RT 03/RW 07 — Persona Hipotesis)*, menggunakan ponsel Android RAM 3–4 GB, mencatat setoran 40–60 KK tiap Sabtu pagi di buku tulis bergaris, kerap kesulitan mencari selisih catatan saat rekap bulanan dan sering terpaksa membongkar ulang karung warga di siang hari agar tidak ditolak pengepul.
- **Persona Hipotesis 2 (Warga Nasabah):** *Bapak Hendra (38 tahun, Warga RT 03 — Persona Hipotesis)*, berniat menyetor botol plastik dan kardus rumah tangga tetapi sering bingung apakah wadah plastik bekas makanan berminyak masih laku atau justru mengotori satu karung setoran.

| Dimensi Evaluasi | Buku Tulis & Kalkulator (*Status Quo* Non-AI) | Aplikasi Bank Sampah Konvensional (Input Form Manual) | Tempat Sampah Pintar IoT (*Smart Bin*) | **PilahWarga AI** (Pendekatan HCAI) |
|---|---|---|---|---|
| **Pra-Verifikasi di Rumah Warga** | Tidak ada; salah pilah baru ketahuan di lokasi BSU `[HIPOTESIS]`. | Tidak ada; hanya berisi tabel harga statis. | Memerlukan perangkat keras mahal per titik (tidak layak untuk BSU RT). | Cek foto pra-setor di ponsel warga terhadap aturan lokal pengepul `[TARGET]`. |
| **Beban Klerikal Hari Penimbangan** | Tinggi; tulis nama, kategori, berat, hitung manual. | Sedang-tinggi; mengetik dropdown berkali-kali dengan tangan berdebu. | Tidak cocok untuk penimbangan curah kiloan warga. | Foto keranjang -> draf kategori -> input angka timbangan & ketuk konfirmasi `[TARGET]`. |
| **Biaya Perangkat Keras Tambahan** | Nyaris Rp 0 (kertas & pulpen). | Ponsel Android standar. | Sangat tinggi (jutaan rupiah per unit + pemeliharaan) `[ASUMSI]`. | Rp 0 perangkat baru; cukup ponsel Android pengurus/warga yang sudah ada `[ASUMSI]`. |
| **Risiko Kesalahan & Sengketa Saldo** | Buku rusak/hilang atau salah jumlah manual. | Salah pilih kategori di menu teks kecil. | Mekanisme macet di lingkungan lembap/berdebu. | Audit trail foto + konfirmasi berat manual oleh pengurus sebelum saldo masuk `[TARGET]`. |

## 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomatisasi pengenalan jenis material kemasan yang terlihat di permukaan foto dan pencocokan terhadap daftar standar pengepul lokal, tetapi **pengurus BSU memegang hak veto mutlak** atas grade final dan berat timbangan.
- **Human-in-the-Loop (HITL) & Reject-by-Default:**
  - Sistem **menolak menebak** (*reject-by-default*) jika foto terlalu gelap, buram, atau tumpukan sampah terlalu padat/bertumpuk sehingga bagian dalam tidak terlihat: antarmuka meminta *"Foto dari atas dengan jarak lebih dekat atau sebar di atas alas agar jenis plastik terlihat"*.
  - Sistem secara eksplisit menyatakan bahwa **visi kamera hanya mengevaluasi permukaan yang tampak**; bau tengik, kelembapan di dalam kardus tertutup, atau bagian bawah karung **bukan** sesuatu yang bisa dideteksi kamera dan wajib diperiksa fisik oleh pengurus.
- **Bukan Pengganti Timbangan Fisik:** Sistem tidak mengestimasi berat (gram/kilogram) dari foto 2D karena densitas plastik gepeng vs utuh sangat bervariasi. Berat tetap dibaca dari timbangan fisik BSU dan dimasukkan secara eksplisit oleh pengurus.

## 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat:** Warga/pengurus mengambil foto keranjang sampah melalui PWA browser di ponsel.
  2. **Titik Pemrosesan Pertama & Prapemrosesan Lokal:** Sebelum diunggah, skrip browser klien melakukan pemotongan/kompresi gambar (resolusi maks 1024px) dan pemburaman wajah (*client-side face blur* berbasis deteksi wajah ringan di browser jika wajah warga tidak sengaja masuk bingkai). **Kejujuran Teknis:** Pemburaman klien hanya memproses area wajah yang terdeteksi model lokal; latar belakang rumah atau pelat kendaraan yang terlalu kecil/miring bisa saja tidak terdeteksi dan tetap ikut terkirim bersama foto sampah.
  3. **Pengiriman ke Server & API Pihak Ketiga:** Foto terkompresi dikirim melalui HTTPS/TLS ke backend aplikasi, lalu diteruskan ke API Vision-Language Model (VLM) komersial untuk klasifikasi material permukaan dan pengecekan kontaminasi visual. **Data tidak bersifat "on-device sepenuhnya"**; citra keluar dari perangkat menuju server backend dan infrastruktur API VLM pihak ketiga (yang berpotensi berada di luar wilayah Indonesia sehingga memerlukan pemenuhan syarat transfer data lintas negara).
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (VLM):* Mengenali objek kemasan (misal botol PET, kaleng, kardus), mendeteksi keberadaan tutup/label/cairan permukaan yang tampak, dan menyusun kalimat panduan koreksi.
  - *Deterministik (Mesin Aturan & Ledger SQL):* Mencocokkan tag material dengan aturan spesifik Bank Sampah Induk lokal (misal `PET_CLEAN` = Rp X/kg, `PET_DIRTY` = Tolak/Turun Grade), menghitung `Nominal = Berat_Input_Pengurus * Harga_Grade_Terkonfirmasi`, dan mencatat transaksi ke buku besar relasional (PostgreSQL/SQLite) dengan penguncian transaksi (*ACID*).
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang untuk selaras dengan prinsip UU PDP No. 27/2022: pengumpulan data warga dibatasi (*data minimization*: cukup nama/ID anggota BSU tanpa NIK), persetujuan (*explicit consent*) diperoleh dari warga saat mendaftar menjadi nasabah BSU termasuk pemberitahuan bahwa foto sampah diproses di cloud, dan foto mentah dijadwalkan hapus otomatis dalam 30 hari setelah setoran diverifikasi (bukan *zero retention* karena log transaksi numerik disimpan untuk audit buku tabungan). Belum diaudit secara hukum formal; perlu penyusunan DPIA (*Data Protection Impact Assessment*) dan perjanjian pemrosesan data vendor sebelum peluncuran publik.
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Oklusi Tumpukan:* Botol bersih di atas menutupi plastik kotor di bawah -> Mitigasi: peringatan wajib di UI bahwa AI hanya memeriksa lapisan atas; pengurus wajib memeriksa fisik saat menuang ke keranjang timbang.
  - *Mode Kegagalan 2 — Kemasan Tanpa Label/Rusak:* Plastik PP vs HDPE putih mirip secara visual -> Mitigasi: model memberi opsi 2 kandidat teratas ("Kemungkinan HDPE atau PP — cek kode segitiga nomor 2/5 di dasar wadah") alih-alih memilih satu secara gegabah.
  - *Rencana Evaluasi Sebelum Produksi:* Uji coba terukur pada minimal 200 sampel foto sampah rumah tangga Indonesia (kondisi pencahayaan teras rumah dan meja BSU) dengan pengukuran *precision/recall* per kategori dan matriks kebingungan (*confusion matrix*) bersama pengurus BSU nyata.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Rencana model produksi menggunakan VLM multimodal kelas ringan (misal seri *Gemini Flash* atau *GPT-4o-mini* — **perlu diverifikasi ulang ketersediaan, versi aktif, dan tarif resmi per 2026-12-01 karena akses pencarian web tidak tersedia saat penyusunan**).

## 6) Kelayakan Hackathon 24 Jam ITB
Untuk menghindari kegagalan demo akibat kendala jaringan auditorium ITB maupun cakupan yang terlalu lebar, pembangunan MVP 24 jam dipisahkan secara tegas:

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Pemindaian Foto Sampah + Deteksi Kontaminasi & Panduan Lokal** | **LIVE** | Menggunakan kamera laptop/ponsel pada PWA (React/Next.js) memanggil VLM API secara langsung menggunakan sampel properti nyata (botol PET bertutup & berlabel vs bersih, kardus kering vs berminyak). |
| **Aturan Grade Pengepul + Input Timbangan & Buku Tabungan BSU** | **LIVE** | Backend FastAPI/Node + SQLite lokal menghitung nilai rupiah secara deterministik, memperbarui saldo nasabah, dan mencetak ringkasan agregat BSU. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Mode *Offline Demo Toggle* dengan 8 foto pra-proses terindeks lokal dan aturan deterministik lokal sehingga alur verifikasi pengurus hingga pembukuan tetap berjalan mulus tanpa internet. |
| **Integrasi Notifikasi WhatsApp ke Nasabah** | **SIMULASI** | Ditampilkan via panel pratinjau pesan WhatsApp (*Webhook Mock*) di layar kedua untuk menghindari risiko pemblokiran nomor sandbox Meta saat demo panggung. |
| **Daya Pikat Demo Panggung** | Tinggi & Taktil | Juri dapat langsung meletakkan 2 botol (satu masih ada sisa kopi & tutup, satu sudah bilas bersih) di depan kamera; sistem memandu warga memperbaiki botol pertama dan pengurus mengonfirmasi timbangan hingga saldo bertambah seketika. |

## 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** Alih-alih membebani ibu-ibu pengurus BSU atau memotong tabungan receh warga, layanan ditawarkan secara **B2B/B2G** kepada **Bank Sampah Induk (BSI) kota/kabupaten, pengepul besar/offtaker daur ulang, atau program EPR (*Extended Producer Responsibility*) / CSR perusahaan barang konsumsi** yang membutuhkan pasokan material terpilah bersih dan terprediksi volumenya. Harga langganan per BSU: **`Rp 150.000 / BSU / bulan`** `[HIPOTESIS]`.
- **Unit Economics Jujur (Skala 1 BSU = 60 KK aktif, 4 setor/KK/bln = 240 setoran, rata-rata 2 foto/setoran = 480 panggilan VLM/bln `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* Input VLM `$0,10 / 1M token` (1.000 token/foto = `$0,00010`), Output VLM `$0,40 / 1M token` (300 token/foto = `$0,00012`) -> `$0,00022 × Rp 16.000 = Rp 3,52 / foto`. Pesan WA Utility `$0,020 × Rp 16.000 = Rp 320 / pesan`.
  - **1. Biaya Inferensi AI:** `480 × Rp 3,52` = **`Rp 1.690 / BSU / bulan`** (`Rp 1.689,60`) `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (Skenario Konservatif WA Utility):** `240 setoran × Rp 320` = **`Rp 76.800 / BSU / bulan`** `[ASUMSI]`. *(Catatan: Jika warga mengecek struk lewat PWA atau mengirim pesan dulu sehingga masuk jendela layanan 24 jam, biaya WA dapat ditekan jauh lebih rendah).*
  - **3. Biaya Hosting, DB & Storage Foto (30 hari):** **`Rp 8.000 / BSU / bulan`** `[ASUMSI]`.
  - **4. Biaya Operasional & Dukungan Onboarding Pengurus:** **`Rp 15.000 / BSU / bulan`** `[ASUMSI]`.
  - **Total COGS Operasional:** `Rp 1.690 + Rp 76.800 + Rp 8.000 + Rp 15.000` = **`Rp 101.490 / BSU / bulan`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(150.000 - 1.690) / 150.000` = **`98,87%`** *(tidak merepresentasikan profitabilitas riil)*.
    - *Margin Kotor Operasional Sebenarnya (dengan WA Utility penuh):* `(150.000 - 101.490) / 150.000` = `48.510 / 150.000` = **`32,34%`** `[ASUMSI]`.
    - *(Sebagai pembanding efisiensi kanal: jika notifikasi WA dibatasi hanya 60 rekap bulanan per KK = Rp 19.200 dan struk harian via PWA, total COGS turun menjadi Rp 43.890 dan Margin Kotor Operasional menjadi 70,74% `[ASUMSI]` — belum termasuk CAC dan pajak).*
- **Potensi Dampak Sosial (SDG):**
  - **SDG 12 (Konsumsi & Produksi yang Bertanggung Jawab):** Meningkatkan rasio penerimaan material daur ulang bersih dari rumah tangga ke industri daur ulang `[TARGET]`.
  - **SDG 11 (Kota & Pemukiman Berkelanjutan):** Mengurangi beban TPA melalui penguatan operasional BSU tingkat RT/RW dengan target adopsi bertahap (misal 10 BSU percontohan di satu kecamatan pada tahun pertama, bukan klaim jutaan KK sekaligus) `[TARGET]`.

## 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Kuat karena menyasar friksi riil di meja timbang BSU (penolakan pengepul akibat kontaminasi tersembunyi dan beban catat manual), bukan sekadar membuat gamifikasi poin daur ulang tanpa koneksi ke rantai pengepul. *Yang harus dibuktikan ke juri:* Data wawancara/observasi nyata pengurus BSU lokal mengenai alasan utama penolakan pengepul dan waktu pencatatan harian.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan aturan lokal pengepul yang dinamis ke dalam umpan balik visual dengan kontrol ketat pengurus atas timbangan fisik. *Yang harus dibuktikan ke juri:* Bagaimana alur UX tetap cepat di meja timbang yang ramai tanpa membuat antrean justru lebih lambat dari buku tulis.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas antara VLM (klasifikasi permukaan & kontaminasi) dan SQL/Rule Engine (harga & saldo), serta *reject-by-default* pada foto buram/bertumpuk. *Yang harus dibuktikan ke juri:* Akurasi pemilahan pada sampah rumah tangga Indonesia yang penyok, basah, atau berdebu (uji sampel terukur).
- **Kelayakan Bisnis & Keberlanjutan (15%):** Tidak memajaki warga miskin/pengurus sukarela; memposisikan offtaker/EPR/Bank Sampah Induk sebagai pembayar yang memang diuntungkan oleh pasokan bersih, dengan transparansi biaya WA vs PWA. *Yang harus dibuktikan ke juri:* Minat awal (LoI/wawancara) dari minimal 1 Bank Sampah Induk atau pengepul mitra.
- **Potensi Dampak Transformasional (15%):** Menyelamatkan keberlangsungan institusi BSU eksisting agar tidak mati suri dan menaikkan nilai jual material warga. *Yang harus dibuktikan ke juri:* Estimasi pengurangan tingkat penolakan pengepul pada skenario uji coba.
- **Kualitas Penyampaian & UX (10%):** Demo panggung langsung menggunakan botol dan kardus fisik sangat mudah dipahami audiens non-teknis sekalipun. *Yang harus dibuktikan ke juri:* Antarmuka kontras tinggi berhuruf besar yang nyaman dipakai pengurus berusia paruh baya di luar ruangan yang silau.
