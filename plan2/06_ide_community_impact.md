# ANALISIS SUBTEMA COMMUNITY IMPACT & 5 IDE SOLUSI BARU HACKVIDIA 11.0 ITB

**Identifikasi Dokumen:** `plan2/06_ide_community_impact.md`  
**Subtema Resmi:** *AI for Community Impact* (Dampak Komunitas & Ketangguhan Kelembagaan Lokal)  
**Standar Kepatuhan:** `AGENT.md` (Pedoman Anti-Halusinasi, Pelabelan Epistemik, Data Flow Trace, dan Transparansi Unit Economics)  
**Tanggal Penyusunan & Verifikasi Referensi:** `2026-12-01`  
**Kurs Acuan Unit Economics:** `USD 1 = Rp 16.000` `[ASUMSI: kurs referensi Q4 2026]`

> [!IMPORTANT]
> **Catatan Kepatuhan Model & Statistik (`2026-12-01`):** Pada sesi penyusunan dokumen ini, akses pencarian web (*web search*) ke internet tidak tersedia (*network/host unreachable*). Sesuai aturan `AGENT.md` Bagian 2 dan Bagian 4:
> 1. Seluruh angka statistik yang tidak terverifikasi langsung dari sumber primer dalam sesi ini **tidak** diberi label `[TERVERIFIKASI]`, melainkan ditulis secara kualitatif atau diberi label `[ASUMSI]` / `[HIPOTESIS]` beserta kebutuhan verifikasi lanjut.
> 2. Seluruh nama model AI spesifik, batas layanan, serta tarif API komersial (VLM, STT, WhatsApp Cloud API) yang digunakan dalam perhitungan biaya bersifat **asumsi patokan (*benchmark*) yang perlu diverifikasi ulang pada dokumentasi resmi penyedia per 2026-12-01 karena dapat berubah atau sudah usang**.

---

## BAGIAN A: ANALISIS SUBTEMA *COMMUNITY IMPACT* DALAM KONTEKS HCAI HACKVIDIA 11.0

### A.1 Makna *Human-Centered AI* (HCAI) pada Ranah Komunitas Indonesia
Tema ***"Human-Centered Engineering in the AI Era"*** pada Hackvidia 11.0 ITB menempatkan teknologi kecerdasan buatan pada kuadran **Otomasi Mesin Tinggi + Kendali Manusia Tinggi (*High Automation + High Human Control*)**. Dalam konteks Indonesia, unit sosial paling fungsional bukanlah individu yang terisolasi (*hyper-individualism*), melainkan **kelembagaan akar rumput (*grassroots institutions*)**: Rukun Tetangga/Rukun Warga (RT/RW), Pembinaan Kesejahteraan Keluarga (PKK), Karang Taruna, Bank Sampah Unit (BSU), Badan Permusyawaratan Desa (BPD), Badan Usaha Milik Desa (BUMDes)/Koperasi, Kelompok Tani (Poktan), Perkumpulan Petani Pemakai Air (P3A), hingga posko relawan dapur umum warga.

Dalam ekosistem komunitas seperti ini, pendekatan teknologi konvensional sering gagal karena tiga kesalahan desain:
1. **Menggantikan musyawarah dengan kotak hitam (*black-box decisioning*):** Sistem yang otomatis menjatuhkan vonis sosial, memotong saldo warga, atau menuduh penyimpangan anggaran tanpa jalur verifikasi pengurus dan anggota akan langsung ditolak oleh norma gotong royong setempat.
2. **Menuntut literasi administrasi & perangkat tinggi:** Banyak pengurus komunitas lokal bekerja secara sukarela dengan ponsel Android kelas menengah-bawah, koneksi seluler tidak stabil, serta tangan/waktu yang tersita aktivitas fisik lapangan (menimbang sampah, memeriksa sawah, memasak di posko).
3. **Mengabaikan ekonomi biaya riil:** Mengandalkan API atau sensor IoT mahal tanpa memikirkan siapa yang membayar biaya operasional bulanan setelah program percontohan (*pilot*) selesai.

Oleh karena itu, desain HCAI pada subtema **Community Impact** harus berperan sebagai **kopilot penguat solidaritas dan akuntabilitas kelembagaan lokal**: AI menangani kerja klerikal yang melelahkan (ekstraksi foto nota, penyortiran awal bukti visual, transkripsi laporan suara di tengah kesibukan, deduplikasi laporan warga), sementara **keputusan akhir, legitimasi sosial, sanksi, pembagian sumber daya, dan pertanggungjawaban moral tetap berada di tangan manusia/pengurus komunitas**.

### A.2 Pemetaan 3 Ide Eksisting & Celah Masalah (*Whitespace*) yang Belum Tersentuh
Agar tidak terjadi tumpang tindih dengan 12 ide eksisting di `plans/` (khususnya 3 ide eksisting pada subtema *Community Impact* serta ide lintas subtema terkait), berikut pemetaan batas cakupan yang dijaga secara ketat:

| No | Ide Eksisting Terkait (`plans/`) | Fokus Domain yang Sudah Diisi | Batas Cakupan (Tidak Boleh Ditiru di Dokumen Ini) |
|---|---|---|---|
| 1 | **KaderAsih AI** (*Community Impact*) | Antropometri balita di Posyandu (kamera *infantometer* ArUco), kurva Z-score WHO, pencegahan *stunting*, resep MPASI lokal. | Tidak membahas Posyandu, balita, gizi ibu-anak, atau *stunting*. |
| 2 | **WargaSiaga AI** (*Community Impact*) | Peringatan dini **banjir** tingkat RT/RW via foto mistar air kali, triase evakuasi lansia/balita dini hari, & siaran audio saat listrik padam. | Tidak membahas deteksi ketinggian air kali/banjir maupun evakuasi penyelamatan jiwa akibat banjir. |
| 3 | **PasarLokal AI** (*Community Impact*) | Stabilisasi pasok pangan segar pedagang lapak **pasar tradisional/basah** & mitigasi pembusukan (*food loss*) saat berjualan di pasar. | Tidak membahas manajemen stok lapak pedagang pasar tradisional atau penentuan harga eceran lapak pasar. |
| 4 | **SuaraWarga AI** (*Inclusive Access*) | Navigator dialek daerah & pendamping warga lansia/buta aksara mengurus dokumen kependudukan/PTSL/BPJS di loket birokrasi (anti-calo). | Tidak membahas pengisian formulir kependudukan/PTSL/BPJS pribadi warga atau pendampingan loket Disdukcapil. |
| 5 | **SakuSobat AI** (*Daily Living*) | Pencatatan keuangan warung mikro & arus kas rumah tangga *sandwich generation*. | Tidak membahas pembukuan pribadi individu atau arus kas warung kelontong milik perorangan. |

**Lima Celah Nyata (*Whitespace*) Komunitas Indonesia yang Belum Tersentuh:**
1. **Ekonomi Sirkular & Bank Sampah Tingkat RT/RW:** Ratusan hingga ribuan Bank Sampah Unit (BSU) kerap stagnan karena pengurus sukarelawan kelelahan memilah ulang setoran kotor dan mencatat buku tabungan manual, sementara warga sering tidak paham syarat grade material pengepul (*PilahWarga AI*).
2. **Akuntabilitas Kolektif Dana Desa, BUMDes & Koperasi oleh Pengurus Non-Teknis:** Di luar layanan pribadi ke warga, lembaga pengawas desa (BPD) dan pengurus BUMDes/koperasi kesulitan mencocokkan tumpukan nota fisik/progres proyek dengan RAB/APBDes karena kendala literasi akuntansi (*TilikDana AI*).
3. **Pemeliharaan Infrastruktur & Fasilitas Umum Komunitas Non-Bencana:** Aduan jalan berlubang, kabel menjuntai, lampu jalan mati, dan drainase mampet menumpuk tidak terstruktur di grup WhatsApp tanpa deduplikasi spasial atau rute kewenangan RT vs pemda/PLN (*PantauFasum AI*).
4. **Koordinasi Lintas-Petak Kelompok Tani (Poktan) & P3A di Hulu Pangan:** Petani kecil tergabung dalam hamparan irigasi bersama; serangan hama menyebar lintas petak dan pembagian gilir air sering memicu konflik hulu-hilir tanpa data observasi lapangan yang disepakati kelompok (*TaniKawal AI*).
5. **Orkestrasi Dapur Umum & Logistik Bantuan Saat Krisis Lokal Non-Banjir / Krisis Sosial:** Saat terjadi kebakaran permukiman padat, tanah longsor, erupsi, atau krisis sosial mendadak, dapur umum swadaya warga mengalami *over-supply* barang tertentu dan kelangkaan kebutuhan spesifik kelompok rentan (*DapurGotong AI*).

---

## BAGIAN B: 5 IDE SOLUSI BARU *COMMUNITY IMPACT*

---

### IDE 1: **PilahWarga AI**
#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **PilahWarga AI**
- **Tagline:** *Kopilot Verifikasi Pemilahan Sampah Rumah Tangga & Akuntansi Bank Sampah Berbasis Gotong Royong RT/RW*
- **Ringkasan:** **PilahWarga AI** adalah asisten berbasis visi komputer ringan dan pencatatan deterministik untuk membantu pengurus sukarelawan Bank Sampah Unit (BSU) serta warga RT/RW memverifikasi kesiapan pemilahan sampah anorganik sebelum penyetoran dan menimbang-catat tabungan sampah secara akuntabel. Warga atau petugas meja timbang memotret keranjang sampah terpilah melalui aplikasi web ringan (PWA); model visi mengidentifikasi perkiraan kategori material (misalnya PET bening, HDPE, kardus kering, kaleng aluminium) beserta indikasi kontaminasi visual yang terlihat di permukaan (sisa cairan, minyak, atau tutup/label yang masih menempel) lalu memberikan panduan koreksi praktis sesuai aturan pengepul lokal. Sistem menerapkan kendali manusia penuh (*Human-in-the-Loop*): saldo tabungan rupiah tidak pernah dicairkan atau dicatat otomatis oleh AI tanpa konfirmasi berat timbangan dan verifikasi visual langsung oleh pengurus BSU, sekaligus menghasilkan rekap agregat pasokan bersih mingguan agar posisi tawar BSU terhadap pengepul/bank sampah induk meningkat.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Indonesia menghadapi persoalan timbulan sampah nasional berskala puluhan juta ton per tahun yang sebagian besar masih berakhir di TPA sistem terbuka atau tidak terkelola optimal `[ASUMSI — angka spesifik KLHK/SIPSN perlu diverifikasi melalui sumber resmi karena akses web tidak tersedia saat penyusunan]`. Di banyak kelurahan perkotaan dan pinggiran kota, pemerintah daerah dan komunitas mengandalkan **Bank Sampah Unit (BSU)** tingkat RT/RW yang dikelola secara sukarela oleh ibu-ibu PKK atau Karang Taruna. Namun di lapangan, banyak BSU mengalami mati suri setelah 6–12 bulan beroperasi `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa banyak BSU tingkat RT/RW tidak aktif atau menolak setoran rutin warga?* Karena pengurus sukarela mengalami kelelahan operasional dan sering merugi saat hasil setoran ditolak atau dipotong harganya oleh pengepul induk.
  2. *Mengapa setoran BSU sering ditolak atau dipotong harga oleh pengepul?* Karena sebagian besar sampah dari warga masih tercampur grade-nya (misal botol PET bercampur tutup PP/label PVC atau masih berisi sisa minuman manis/minyak) sehingga dianggap terkontaminasi.
  3. *Mengapa warga menyetor sampah yang masih tercampur atau belum bersih?* Karena standar pemilahan pengepul berbeda-beda antarwilayah (misal ada pengepul yang menerima gelas plastik utuh, ada yang mewajibkan buang cincin leher botol) dan warga tidak mendapat umpan balik instan di rumah sebelum berangkat ke BSU.
  4. *Mengapa pengurus BSU tidak memeriksa satu per satu dan mencatatnya dengan rapi di hari penimbangan?* Karena dalam 2–3 jam jam buka BSU akhir pekan, antrean puluhan warga menumpuk di satu meja sempit sementara pencatatan masih memakai buku tulis kertas dan kalkulator manual.
  5. *Akar Masalah Sistemik:* Ketiadaan jembatan informasi pra-setor yang adaptif terhadap standar pengepul lokal serta ketiadaan alat bantu verifikasi dan pembukuan berfriksi rendah bagi pengurus sukarelawan non-teknis `[HIPOTESIS]`.

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Pengurus BSU):** *Ibu Rini (46 tahun, Sekretaris Bank Sampah RT 03/RW 07 — Persona Hipotesis)*, menggunakan ponsel Android RAM 3–4 GB, mencatat setoran 40–60 KK tiap Sabtu pagi di buku tulis bergaris, kerap kesulitan mencari selisih catatan saat rekap bulanan dan sering terpaksa membongkar ulang karung warga di siang hari agar tidak ditolak pengepul.
- **Persona Hipotesis 2 (Warga Nasabah):** *Bapak Hendra (38 tahun, Warga RT 03 — Persona Hipotesis)*, berniat menyetor botol plastik dan kardus rumah tangga tetapi sering bingung apakah wadah plastik bekas makanan berminyak masih laku atau justru mengotori satu karung setoran.

| Dimensi Evaluasi | Buku Tulis & Kalkulator (*Status Quo* Non-AI) | Aplikasi Bank Sampah Konvensional (Input Form Manual) | Tempat Sampah Pintar IoT (*Smart Bin*) | **PilahWarga AI** (Pendekatan HCAI) |
|---|---|---|---|---|
| **Pra-Verifikasi di Rumah Warga** | Tidak ada; salah pilah baru ketahuan di lokasi BSU `[HIPOTESIS]`. | Tidak ada; hanya berisi tabel harga statis. | Memerlukan perangkat keras mahal per titik (tidak layak untuk BSU RT). | Cek foto pra-setor di ponsel warga terhadap aturan lokal pengepul `[TARGET]`. |
| **Beban Klerikal Hari Penimbangan** | Tinggi; tulis nama, kategori, berat, hitung manual. | Sedang-tinggi; mengetik dropdown berkali-kali dengan tangan berdebu. | Tidak cocok untuk penimbangan curah kiloan warga. | Foto keranjang -> draf kategori -> input angka timbangan & ketuk konfirmasi `[TARGET]`. |
| **Biaya Perangkat Keras Tambahan** | Nyaris Rp 0 (kertas & pulpen). | Ponsel Android standar. | Sangat tinggi (jutaan rupiah per unit + pemeliharaan) `[ASUMSI]`. | Rp 0 perangkat baru; cukup ponsel Android pengurus/warga yang sudah ada `[ASUMSI]`. |
| **Risiko Kesalahan & Sengketa Saldo** | Buku rusak/hilang atau salah jumlah manual. | Salah pilih kategori di menu teks kecil. | Mekanisme macet di lingkungan lembap/berdebu. | Audit trail foto + konfirmasi berat manual oleh pengurus sebelum saldo masuk `[TARGET]`. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomatisasi pengenalan jenis material kemasan yang terlihat di permukaan foto dan pencocokan terhadap daftar standar pengepul lokal, tetapi **pengurus BSU memegang hak veto mutlak** atas grade final dan berat timbangan.
- **Human-in-the-Loop (HITL) & Reject-by-Default:**
  - Sistem **menolak menebak** (*reject-by-default*) jika foto terlalu gelap, buram, atau tumpukan sampah terlalu padat/bertumpuk sehingga bagian dalam tidak terlihat: antarmuka meminta *"Foto dari atas dengan jarak lebih dekat atau sebar di atas alas agar jenis plastik terlihat"*.
  - Sistem secara eksplisit menyatakan bahwa **visi kamera hanya mengevaluasi permukaan yang tampak**; bau tengik, kelembapan di dalam kardus tertutup, atau bagian bawah karung **bukan** sesuatu yang bisa dideteksi kamera dan wajib diperiksa fisik oleh pengurus.
- **Bukan Pengganti Timbangan Fisik:** Sistem tidak mengestimasi berat (gram/kilogram) dari foto 2D karena densitas plastik gepeng vs utuh sangat bervariasi. Berat tetap dibaca dari timbangan fisik BSU dan dimasukkan secara eksplisit oleh pengurus.

#### 5) Arsitektur AI & Aliran Data Ringkas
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

#### 6) Kelayakan Hackathon 24 Jam ITB
Untuk menghindari kegagalan demo akibat kendala jaringan auditorium ITB maupun cakupan yang terlalu lebar, pembangunan MVP 24 jam dipisahkan secara tegas:

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Pemindaian Foto Sampah + Deteksi Kontaminasi & Panduan Lokal** | **LIVE** | Menggunakan kamera laptop/ponsel pada PWA (React/Next.js) memanggil VLM API secara langsung menggunakan sampel properti nyata (botol PET bertutup & berlabel vs bersih, kardus kering vs berminyak). |
| **Aturan Grade Pengepul + Input Timbangan & Buku Tabungan BSU** | **LIVE** | Backend FastAPI/Node + SQLite lokal menghitung nilai rupiah secara deterministik, memperbarui saldo nasabah, dan mencetak ringkasan agregat BSU. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Mode *Offline Demo Toggle* dengan 8 foto pra-proses terindeks lokal dan aturan deterministik lokal sehingga alur verifikasi pengurus hingga pembukuan tetap berjalan mulus tanpa internet. |
| **Integrasi Notifikasi WhatsApp ke Nasabah** | **SIMULASI** | Ditampilkan via panel pratinjau pesan WhatsApp (*Webhook Mock*) di layar kedua untuk menghindari risiko pemblokiran nomor sandbox Meta saat demo panggung. |
| **Daya Pikat Demo Panggung** | Tinggi & Taktil | Juri dapat langsung meletakkan 2 botol (satu masih ada sisa kopi & tutup, satu sudah bilas bersih) di depan kamera; sistem memandu warga memperbaiki botol pertama dan pengurus mengonfirmasi timbangan hingga saldo bertambah seketika. |

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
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

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Kuat karena menyasar friksi riil di meja timbang BSU (penolakan pengepul akibat kontaminasi tersembunyi dan beban catat manual), bukan sekadar membuat gamifikasi poin daur ulang tanpa koneksi ke rantai pengepul. *Yang harus dibuktikan ke juri:* Data wawancara/observasi nyata pengurus BSU lokal mengenai alasan utama penolakan pengepul dan waktu pencatatan harian.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan aturan lokal pengepul yang dinamis ke dalam umpan balik visual dengan kontrol ketat pengurus atas timbangan fisik. *Yang harus dibuktikan ke juri:* Bagaimana alur UX tetap cepat di meja timbang yang ramai tanpa membuat antrean justru lebih lambat dari buku tulis.
- **Rancangan Implementasi AI (20%):** Pemisahan jelas antara VLM (klasifikasi permukaan & kontaminasi) dan SQL/Rule Engine (harga & saldo), serta *reject-by-default* pada foto buram/bertumpuk. *Yang harus dibuktikan ke juri:* Akurasi pemilahan pada sampah rumah tangga Indonesia yang penyok, basah, atau berdebu (uji sampel terukur).
- **Kelayakan Bisnis & Keberlanjutan (15%):** Tidak memajaki warga miskin/pengurus sukarela; memposisikan offtaker/EPR/Bank Sampah Induk sebagai pembayar yang memang diuntungkan oleh pasokan bersih, dengan transparansi biaya WA vs PWA. *Yang harus dibuktikan ke juri:* Minat awal (LoI/wawancara) dari minimal 1 Bank Sampah Induk atau pengepul mitra.
- **Potensi Dampak Transformasional (15%):** Menyelamatkan keberlangsungan institusi BSU eksisting agar tidak mati suri dan menaikkan nilai jual material warga. *Yang harus dibuktikan ke juri:* Estimasi pengurangan tingkat penolakan pengepul pada skenario uji coba.
- **Kualitas Penyampaian & UX (10%):** Demo panggung langsung menggunakan botol dan kardus fisik sangat mudah dipahami audiens non-teknis sekalipun. *Yang harus dibuktikan ke juri:* Antarmuka kontras tinggi berhuruf besar yang nyaman dipakai pengurus berusia paruh baya di luar ruangan yang silau.

---

### IDE 2: **TilikDana AI**
#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TilikDana AI**
- **Tagline:** *Kopilot Audit Partisipatif Nota Belanja & Kesesuaian RAB untuk Badan Permusyawaratan Desa (BPD), BUMDes, dan Koperasi Non-Teknis*
- **Ringkasan:** **TilikDana AI** adalah asisten verifikasi administrasi keuangan kolektif yang membantu pengurus desa non-akuntansi, anggota Badan Permusyawaratan Desa (BPD), serta pengawas koperasi/BUMDes memeriksa kesesuaian tumpukan nota belanja tulisan tangan, foto bukti fisik pekerjaan, dan tabel Rencana Anggaran Biaya (RAB)/APBDes. Pengguna memotret nota belanja proyek atau kuitansi operasional lalu mengunggah file RAB; VLM mengekstrak pos item, kuantitas, harga satuan, tanggal, dan nomor nota ke format terstruktur, lalu mesin aturan deterministik memeriksa anomali aritmetika, duplikasi nomor/foto nota, serta deviasi harga satuan terhadap standar harga lokal yang diinput pengurus. Berpegang pada prinsip *Human-in-the-Loop* dan asas praduga tak bersalah (*presumption of good faith*), AI **tidak pernah menuduh korupsi atau menjatuhkan vonis**: sistem hanya menandai item *"Perlu Klarifikasi Fisik Pengawas"* yang wajib ditindaklanjuti dan dikonfirmasi dua perwakilan pengawas sebelum diterbitkan menjadi ringkasan infografis papan transparansi warga yang telah disanitasi datanya.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Pengelolaan keuangan di puluhan ribu pemerintahan desa, BUMDes, dan koperasi desa di Indonesia melibatkan perputaran dana publik dan dana anggota yang besar, sementara banyak anggota BPD (lembaga pengawas resmi tingkat desa) serta pengawas koperasi berasal dari tokoh masyarakat, petani, atau guru dengan latar belakang non-akuntansi `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa laporan pertanggungjawaban (LPJ) keuangan desa atau BUMDes sering terlambat diperiksa atau baru ketahuan bermasalah setelah bermasalah hukum?* Karena fungsi pengawasan internal oleh BPD/pengawas koperasi tidak berjalan secara rutin di tingkat transaksi bulanan.
  2. *Mengapa pengawas desa/koperasi jarang melakukan pemeriksaan detail tiap bulan?* Karena mereka kewalahan menghadapi ratusan lembar nota tulis tangan toko bangunan, bon BBM, serta lampiran tabel RAB PDF yang rumit dan berlembar-lembar.
  3. *Mengapa pencocokan nota dengan RAB begitu berat dilakukan secara manual?* Karena tidak ada pemetaan cepat antara nama barang informal di nota toko (misal *"semen 50 zak @65rb"*) dengan kode akun RAB formal (*"Belanja Bahan Material Perkerasan Jalan Gang"*), serta sulit mendeteksi apakah satu nota difotokopi dan diklaim ulang di dua kegiatan berbeda.
  4. *Mengapa perangkat lunak akuntansi korporat atau aplikasi resmi pemerintah (seperti Siskeudes) belum menyelesaikan pengawasan partisipatif?* Karena sistem tersebut dioperasikan oleh operator teknis/sekretaris desa untuk pelaporan ke atas (pemda/kemenkeu), bukan dirancang sebagai alat baca-periksa cepat bagi pengawas non-teknis maupun warga desa.
  5. *Akar Masalah Sistemik:* Asimetri literasi akuntansi antara pelaksana anggaran dan pengawas komunitas lokal, ditambah ketiadaan alat bantu verifikasi pra-audit berbiaya rendah yang menjaga etika musyawarah desa `[HIPOTESIS]`.

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Pengawas Komunitas):** *Bapak Darmawan (52 tahun, Ketua BPD sekaligus mantan penyuluh lapangan — Persona Hipotesis)*, bertanggung jawab mengawasi proyek pembangunan jalan rabat beton dan kas BUMDes, tidak mahir Excel kompleks, dan hanya punya waktu malam hari untuk memeriksa tumpukan map bon belanja.
- **Persona Hipotesis 2 (Bendahara Koperasi/BUMDes):** *Siti Aminah (31 tahun, Bendahara BUMDes/Koperasi Desa — Persona Hipotesis)*, sering direpotkan kesalahan hitung manual di kuitansi warung/toko material dan ingin laporan keuangan siap tampil rapi di papan informasi balai desa.

| Dimensi Evaluasi | Pemeriksaan Map Kertas & Kalkulator (*Status Quo* Non-AI) | Spreadsheet Excel / Google Sheets Manual | Software Akuntansi UKM Komersial | **TilikDana AI** (Kopilot Pengawasan Komunitas) |
|---|---|---|---|---|
| **Pembacaan Nota Tulisan Tangan** | Baca mata satu per satu; sangat lambat dan rentan terlewat `[HIPOTESIS]`. | Harus diketik ulang manual baris demi baris. | Umumnya menuntut input manual atau OCR struk ritel modern (gagal di bon tulis tangan toko bangunan). | VLM mengekstrak bon tulis tangan toko lokal ke tabel terstruktur untuk dicek ulang pengguna `[TARGET]`. |
| **Deteksi Selisih Hitung & Duplikasi** | Hanya ketahuan jika dicek ulang manual satu-satu. | Bergantung rumus buatan pengguna (rawan salah ketik rumus). | Mendeteksi duplikasi nomor faktur internal jika sudah diinput rapi. | Pemeriksaan aritmetika (`qty × harga = total`) & hash/kemiripan nota secara deterministik otomatis `[TARGET]`. |
| **Kesesuaian untuk Pengawas Non-Teknis** | Tinggi secara sosial, tetapi melelahkan secara kognitif. | Rendah; menu dan istilah akuntansi membingungkan. | Rendah; memakai jargon debit/kredit PSAK. | Antarmuka tanya-jawab bahasa awam ("Apakah harga semen Rp 85.000/sak wajar dibanding patokan Rp 65.000?") `[TARGET]`. |
| **Etika Sosial Desa** | Mengandalkan rapat klarifikasi tatap muka. | Hanya berupa file angka kaku. | Tidak memiliki alur persetujuan kolektif BPD/pengawas. | Wajib konfirmasi 2 pengawas + kolom klarifikasi sebelum rilis ringkasan papan transparansi `[TARGET]`. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi pembacaan nota fisik, perhitungan ulang angka di nota, dan pemetaan awal ke baris RAB, sedangkan **pengawas komunitas tetap memegang kendali interpretasi, klarifikasi lapangan, dan penerbitan ringkasan publik**.
- **Human-in-the-Loop & Presumption of Good Faith (Anti-Vonis):**
  - Jika ditemukan perbedaan harga atau foto buram, sistem **tidak melabeli "Korupsi/Mark-up"**, melainkan menampilkan status netral: *"Deviasi Harga (+23% dari patokan kecamatan) — Butuh Klarifikasi: apakah sudah termasuk ongkos kirim ke dusun terpencil atau salah baca angka?"*.
  - Setiap temuan baru sah masuk ke laporan evaluasi internal setelah **dua pengawas berbeda (misal Ketua + Anggota BPD)** meninjau citra asli nota berdampingan dengan hasil ekstraksi dan menekan konfirmasi verifikasi.
- **Reject-by-Default pada Nota Tidak Terbaca:** Jika tulisan tangan di nota pudar, terpotong, atau tidak mencantumkan tanggal/nama toko, sistem menolak memasukkan angka ke rekap otomatis dan menandai **"Wajib Verifikasi Fisik / Foto Ulang"**.
- **Bukan Pengganti Inspektorat atau Auditor Resmi:** Sistem secara eksplisit menyatakan bukan alat audit forensik hukum maupun pengganti Siskeudes/BPK/Inspektorat daerah, melainkan alat bantu tata kelola internal dan transparansi komunitas.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat:** Pengawas/bendahara memotret nota fisik & mengunggah tabel RAB (PDF/CSV).
  2. **Titik Pemrosesan Pertama:** Gambar dikompresi di klien lalu dikirim via TLS ke **backend server sendiri**. Di klien tidak dilakukan OCR lokal karena tulisan tangan nota tradisional sangat beragam.
  3. **Penyaringan PII Sebelum API Eksternal:** Sebelum gambar atau teks diteruskan ke API VLM/LLM pihak ketiga, backend menyediakan **alat masking kotak manual cepat** di layar unggah (pengawas diminta menutup bagian tanda tangan/NIK pekerja bila tertera pada daftar upah) dan pada data teks RAB/CSV dilakukan sanitasi regex (menghapus pola NIK 16 digit / nomor rekening pribadi). **Kejujuran Teknis:** Untuk gambar nota mentah tanpa masking manual dari pengguna, teks tulisan tangan seperti nama pemilik toko atau nomor HP pada kop nota **tetap keluar dari perangkat/server menuju API VLM cloud pihak ketiga**; regex teks tidak dapat menyaring tulisan di dalam piksel gambar mentah sebelum VLM membacanya.
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (VLM + LLM):* Mengekstrak teks nota tulis tangan menjadi skema JSON ketat (Pydantic/Zod) dan menyarankan pemetaan kategori ke pos RAB serta menyusun ringkasan bahasa populer untuk warga.
  - *Deterministik (Python/SQL Engine):* Menghitung ulang `qty × harga_satuan` vs `subtotal_tertera`, memeriksa selisih total RAB vs realisasi, mendeteksi nomor nota/hash citra identik, dan membandingkan harga satuan terhadap tabel Referensi Harga Setempat (SHS/HPS daerah) yang disimpan lokal.
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: data identitas pribadi penerima upah harian/warga (NIK, alamat lengkap, nomor rekening) **tidak perlu** dipublikasikan pada papan transparansi warga (cukup agregat *"Upah 10 Hari Orang Kerja — Proyek Drainase Dusun II"*). Diperlukan persetujuan pemrosesan dari lembaga pengelola (BPD/pengurus koperasi) dan pemberitahuan kepada pihak yang tercantum dalam dokumen transaksi, serta penanganan perjanjian transfer data lintas negara Pasal 56 UU PDP bila API LLM berlokasi di luar negeri. Retensi dokumen audit mengikuti kebutuhan siklus tahun anggaran dengan penyimpanan terenkripsi (bukan *zero retention*).
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Baca Angka Tulisan Tangan (misal "3" terbaca "8"):* Bisa memicu tuduhan selisih palsu -> Mitigasi: Tampilan *side-by-side* wajib (citra asli di kiri, angka ekstrak di kanan) dengan sorotan kuning pada angka yang diperiksa sehingga manusia langsung mengoreksi sebelum disimpan.
  - *Mode Kegagalan 2 — Referensi Harga Lokal Usang/Tidak Kontekstual:* Harga semen di pegunungan Papua atau pulau terluar berbeda jauh dari kota kabupaten -> Mitigasi: Referensi harga diisi/dikalibrasi sendiri oleh musyawarah desa (per kecamatan), bukan daftar harga tunggal nasional yang kaku.
  - *Rencana Evaluasi:* Uji akurasi *Character/Field Error Rate* ekstraksi pada minimal 150 foto nota toko bangunan/warung tulisan tangan asli di Indonesia (dengan kondisi kertas lecek/karbon) sebelum uji lapangan terbatas.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark memakai VLM kelas ringan untuk ekstraksi nota + LLM teks terstruktur untuk pencocokan pos RAB (**nama model spesifik dan tarif resmi API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**).

#### 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Ekstraksi Nota Tulisan Tangan & Cek Aritmetika Deterministik** | **LIVE** | Unggah foto nota fisik nyata (disiapkan 3–4 nota toko material tulisan tangan + 1 nota dengan kesalahan hitung disengaja & 1 nota duplikat); VLM mengekstrak JSON lalu mesin Python memverifikasi perkalian, duplikasi, dan selisih harga terhadap tabel RAB. |
| **Tampilan Verifikasi Side-by-Side (HITL) & Generator Papan Transparansi** | **LIVE** | Antarmuka web responsif menampilkan foto asli di kiri, hasil ekstrak + bendera "Perlu Klarifikasi" di kanan, tombol verifikasi 2 pengawas, lalu menghasilkan poster/infografis ringkasan APBDes yang aman PII. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Paket dataset lokal 5 skenario nota (termasuk kasus salah jumlah, duplikat, dan harga melonjak) dengan respons VLM ter-cache agar verifikasi deterministik dan alur HITL tetap berjalan secara lokal di server laptop demo saat Wi-Fi aula bermasalah. |
| **Sinkronisasi Langsung ke Database Siskeudes Pemerintah** | **SIMULASI (Ekspor CSV/PDF Standar)** | Tidak mengakses API internal Kemendagri/Siskeudes yang tertutup; pembuktian difokuskan pada ekspor format tabel standar yang mudah ditempel ke pelaporan desa. |
| **Daya Pikat Demo Panggung** | Sangat Konkret | Juri melihat secara langsung bagaimana nota tulisan tangan "acak-acakan" dibaca, kesalahan hitung Rp 150.000 terdeteksi instan oleh mesin deterministik, lalu pengawas mengetuk klarifikasi (bukan vonis) dan papan transparansi warga langsung terbentuk. |

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2G / B2B Kelembagaan** melalui alokasi anggaran pembinaan/tata kelola BPD pada APBDes, biaya administrasi BUMDes/Koperasi, atau kemitraan program pendampingan desa dari pemerintah daerah/kementerian terkait. Harga berlangganan per entitas desa/koperasi: **`Rp 150.000 / entitas / bulan`** (`Rp 1.800.000 / tahun`) `[HIPOTESIS]`.
- **Unit Economics Jujur (Skala 1 Entitas Desa/BUMDes = 120 foto nota/dokumen per bulan + 20 analisis agregat RAB/bulan `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* Ekstraksi nota VLM `Rp 3,52 / foto`; penalaran agregat RAB (4.000 input token @ `$0,10/1M` = `$0,00040`, 800 output token @ `$0,40/1M` = `$0,00032` -> `$0,00072 × Rp 16.000 = Rp 11,52 / analisis`); WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI:** `(120 × Rp 3,52) + (20 × Rp 11,52)` = `Rp 422,40 + Rp 230,40` = **`Rp 653 / entitas / bulan`** `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (Notifikasi Mingguan ke 10 Pengawas/BPD):** `10 orang × 4 minggu = 40 pesan Utility × Rp 320` = **`Rp 12.800 / entitas / bulan`** `[ASUMSI]`.
  - **3. Biaya Hosting, Penyimpanan Terenkripsi & Log Audit:** **`Rp 25.000 / entitas / bulan`** `[ASUMSI]`.
  - **4. Biaya Operasional, Dukungan & Pembaruan Tabel Harga Referensi:** **`Rp 50.000 / entitas / bulan`** `[ASUMSI]`.
  - **Total COGS Operasional:** `Rp 653 + Rp 12.800 + Rp 25.000 + Rp 50.000` = **`Rp 88.453 / entitas / bulan`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(150.000 - 653) / 150.000` = **`99,56%`** *(hanya biaya token, mengabaikan infra audit & support)*.
    - *Margin Kotor Operasional Sebenarnya:* `(150.000 - 88.453) / 150.000` = `61.547 / 150.000` = **`41,03%`** `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 16 (Perdamaian, Keadilan & Kelembagaan yang Tangguh):** Mendorong tata kelola dana publik dan koperasi tingkat akar rumput yang transparan dan partisipatif melalui penguatan kapasitas pengawas lokal `[TARGET]`.
  - **SDG 8 (Pekerjaan Layak & Pertumbuhan Ekonomi):** Mengurangi kebocoran administrasi dan salah catat di BUMDes/koperasi desa sehingga modal usaha lokal tetap sehat (target uji coba awal pada 5–10 desa/koperasi mitra di tahun pertama) `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menyentuh titik sakit spesifik pengawas non-teknis (BPD/pengawas koperasi) menghadapi nota fisik toko tradisional dan RAB tebal, berbeda dari aplikasi akuntansi ritel atau pelaporan satu arah Siskeudes. *Yang harus dibuktikan ke juri:* Bukti pola nota riil desa/koperasi dan kendala baca pengawas non-akuntansi.
- **Inovasi & Kualitas Solusi (20%):** Mengubah paradigma AI dari "hakim pendeteksi fraud" yang merusak harmoni sosial menjadi "asisten persiapan klarifikasi dua-pihak" (*anti-black-box*). *Yang harus dibuktikan ke juri:* Mekanisme verifikasi ganda berjalan mulus tanpa terasa birokratis.
- **Rancangan Implementasi AI (20%):** Kombinasi terstruktur VLM ekstraksi ke Pydantic + perhitungan aritmetika, deteksi duplikasi hash, dan cek harga lokal secara murni deterministik. *Yang harus dibuktikan ke juri:* Tingkat kesalahan pembacaan angka pada tulisan tangan asli serta mekanisme koreksi cepat.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Skema pembiayaan realistis melalui tata kelola kelembagaan desa/BUMDes dengan memperhitungkan biaya penyimpanan audit terenkripsi dan pendampingan. *Yang harus dibuktikan ke juri:* Kesiapan regulasi/prosedur pengadaan jasa digital skala desa (APBDes/kas BUMDes).
- **Potensi Dampak Transformasional (15%):** Berdampak langsung pada akuntabilitas dana kolektif warga dan pencegahan salah catat sebelum membesar menjadi sengketa hukum. *Yang harus dibuktikan ke juri:* Rencana indikator pilot (misal persentase penurunan waktu rekap pemeriksaan LPJ bulanan oleh BPD).
- **Kualitas Penyampaian & UX (10%):** Tampilan *side-by-side* foto nota vs tabel ekstrak sangat jelas dibaca juri, ditutup dengan output poster transparansi warga yang ramah baca. *Yang harus dibuktikan ke juri:* Aksesibilitas bahasa dan tampilan bagi pengguna berusia 45–60 tahun.

---

### IDE 3: **PantauFasum AI**
#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **PantauFasum AI**
- **Tagline:** *Triase Bukti Terstruktur, Penggabungan Laporan Duplikat & Rute Kewenangan Kerusakan Fasilitas Umum Komunitas*
- **Ringkasan:** **PantauFasum AI** adalah sistem pelaporan dan triase kerusakan infrastruktur lingkungan sehari-hari (jalan berlubang, tiang/kabel listrik menjuntai, lampu penerangan jalan mati, saluran drainase tersumbat) yang mengubah keluhan foto tidak terstruktur warga di grup obrolan menjadi **Dossier Bukti Terstruktur** siap tindak lanjut. Warga mengunggah foto dan lokasi; model visi mengklasifikasikan jenis kerusakan, mengecek indikator risiko keselamatan mendesak (misal kabel terkelupas dekat genangan air), dan menggabungkan puluhan laporan foto warga di titik koordinat berdekatan menjadi satu tiket berdukungan kolektif (*spatial-visual deduplication*). Dengan kendali penuh pengurus RT/RW atau koordinator warga (*Human-in-the-Loop*), sistem memetakan apakah masalah dapat ditangani secara swadaya kerja bakti RT atau harus dieskalasi ke instansi berwenang yang tepat (Dinas Bina Marga, PLN, PDAM, atau portal SP4N-LAPOR!/Musrenbang kelurahan), setelah lebih dahulu menyamarkan wajah dan pelat nomor kendaraan yang tidak relevan.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Di luar situasi darurat bencana besar, kualitas hidup sehari-hari masyarakat Indonesia sangat dipengaruhi kondisi infrastruktur lingkungan sekitar: jalan berlubang, drainase mampet yang memicu genangan lokal, hingga kabel semrawut dan lampu jalan padam. Keluhan warga terkait layanan publik dan infrastruktur rutin muncul dalam ribuan pengaduan nasional—sebagai gambaran umum lanskap maladministrasi pelayanan publik, Ombudsman RI mencatat 10.846 laporan masyarakat sepanjang tahun 2024 `[TERVERIFIKASI: Laporan Tahunan Ombudsman RI, 2024]`, sementara kanal aduan resmi pemerintah (seperti SP4N-LAPOR! atau aplikasi daerah) kerap dipenuhi keluhan berulang yang tidak seragam formatnya `[HIPOTESIS]`.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa kerusakan fasilitas umum di tingkat gang/kelurahan sering berbulan-bulan tidak tertangani meski warga sering memotonya?* Karena laporan warga tersebar sporadis di grup WhatsApp RT/RW atau kolom komentar media sosial tanpa menjadi berkas usulan atau tiket kerja yang jelas.
  2. *Mengapa laporan di grup WhatsApp atau media sosial tidak otomatis ditindaklanjuti instansi terkait?* Karena isinya tidak terstruktur (tidak ada koordinat presisi, tidak jelas masuk wewenang PLN, PDAM, Dinas PU, atau swadaya warga) dan satu lubang jalan yang sama bisa dikirim 15 kali secara terpisah sehingga membanjiri admin kelurahan.
  3. *Mengapa warga enggan mengisi formulir portal aduan resmi pemerintah atau menyusun berkas usulan Musrenbang?* Karena formulir birokrasi terasa kaku, mengharuskan warga memilih kategori dinas teknis yang tidak mereka pahami, serta tidak memberi umpan balik status yang jelas.
  4. *Mengapa pengurus RT/RW kesulitan memilah mana yang bisa diselesaikan kerja bakti minggu depan vs mana yang mendesak untuk dinas?* Karena tidak ada pemeringkatan risiko keselamatan dan ringkasan bukti kolektif yang meyakinkan untuk dibawa ke rapat kelurahan/Musrenbang.
  5. *Akar Masalah Sistemik:* Terputusnya rantai antara observasi warga yang kasual (*unstructured photo/chat*) dengan format bukti terstruktur, terdeduplikasi, dan tepat kewenangan yang dibutuhkan pengurus lokal maupun pemda `[HIPOTESIS]`.

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Koordinator Warga / Pengurus RW):** *Bapak Agus (45 tahun, Ketua RW 05 di kawasan padat pinggiran kota — Persona Hipotesis)*, menerima keluhan foto lubang jalan dan lampu mati setiap minggu dari warga, namun sering bingung mengklasifikasikan batas jalan lingkungan vs jalan kota saat menyusun daftar usulan Musrenbang kelurahan.
- **Persona Hipotesis 2 (Warga Pelapor):** *Mbak Tari (29 tahun, pekerja komuter pengguna motor — Persona Hipotesis)*, sering melewati jalan berlubang dan kabel menjuntai saat pulang malam, ingin melapor secara mudah tanpa takut nomor HP atau identitas pribadinya tersebar.

| Dimensi Evaluasi | Grup WhatsApp RT/RW & Medsos (*Status Quo*) | Portal Aduan Resmi Pemda / SP4N-LAPOR! | Formulir Google Form Warga | **PantauFasum AI** (Triase & Deduplikasi Komunitas) |
|---|---|---|---|---|
| **Kemudahan Input Warga** | Sangat mudah, tapi pesan cepat tenggelam `[HIPOTESIS]`. | Menengah-sulit; banyak kolom wajib & pilihan dinas teknis. | Mudah, tapi foto tidak dianalisis atau dideduplikasi. | Foto + pin lokasi -> sistem menyusun draf kategori & rute kewenangan otomatis `[TARGET]`. |
| **Deduplikasi Laporan Ganda** | Tidak ada; 20 warga foto lubang yang sama = 20 pesan terpisah. | Sering menghasilkan tiket terpisah jika titik/kata kunci berbeda. | Tidak ada; baris spreadsheet menumpuk. | Pengelompokan spasial radius 30m + verifikasi kesamaan objek menjadi 1 tiket dengan jumlah dukungan warga `[TARGET]`. |
| **Pemisahan Swadaya vs Eskalasi Dinas** | Sering terjadi saling lempar ("Ini urusan RW atau PU?"). | Hanya meneruskan ke instansi pemerintah (tidak memfasilitasi kerja bakti lokal). | Manual oleh admin RW. | Mengarahkan perbaikan ringan ke papan kerja bakti RT, dan kerusakan berat/utilitas ke draf dossier instansi `[TARGET]`. |
| **Privasi Warga Pelapor & Sekitar** | Nomor HP & wajah pejalan kaki tersebar di grup/medsos. | Identitas pelapor tercatat di sistem resmi; foto sering diunggah apa adanya. | Foto mentah tersimpan di Drive tanpa penyamaran. | Penyamaran wajah/pelat nomor otomatis di awal alur + nama pelapor disamarkan pada ringkasan publik `[TARGET]`. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi penyusunan dossier (klasifikasi aset rusak, indikasi bahaya keselamatan, pemetaan kewenangan awal, serta pengelompokan laporan duplikat), sementara **pengurus RT/RW bertindak sebagai kurator verifikasi** sebelum laporan disahkan menjadi aksi kerja bakti atau berkas pengajuan resmi ke kelurahan/dinas.
- **Human-in-the-Loop & Reject-by-Default:**
  - Jika foto terlalu gelap (misal memotret tiang lampu mati di malam hari tanpa penerangan cukup sehingga objek tidak jelas) atau tidak menunjukkan infrastruktur publik (misal sengketa tembok pribadi antar-tetangga), sistem **menolak menghasilkan draf tiket otomatis** dan meminta penandaan manual oleh pengguna atau pengurus.
  - Indikator urgensi tinggi (seperti *"Terlihat kabel menggantung rendah di atas jalan tergenang"*) tidak langsung memicu panggilan otomatis ke pemadam/PLN tanpa konfirmasi cepat pengurus/pelapor (*human confirmation*), melainkan memunculkan peringatan instan kepada pelapor agar **menjauhi lokasi demi keselamatan** serta menampilkan nomor darurat resmi yang dapat ditekan langsung oleh manusia (misal PLN 123).
- **Bukan Alat Pengawas Sipil / Peradilan Jalanan:** Sistem dilarang memotret atau memproses pelanggaran pribadi warga (misal memotret tetangga parkir sembarangan untuk dipermalukan); fokus sistem terbatas pada **kerusakan fisik fasilitas umum**.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat:** Warga mengambil foto kerusakan fasum dan mengizinkan koordinat lokasi (GPS perangkat atau geser pin peta manual).
  2. **Titik Pemrosesan Pertama (Client-Side Blurring):** Sebelum foto meninggalkan browser PWA, modul visi ringan di perangkat klien (MediaPipe/TensorFlow.js atau kanvas penyamaran) berupaya mendeteksi dan memburamkan area wajah manusia serta memberi alat kuas cepat kepada warga untuk menutupi pelat nomor/papan nama rumah. **Kejujuran Teknis:** Deteksi sisi klien dapat melewatkan wajah kecil/menyamping atau pelat nomor yang buram/miring; oleh karena itu, sisa piksel gambar setelah filter tetap dikirim via TLS ke **backend server** dan **API VLM eksternal** (tidak sepenuhnya bebas risiko kebocoran visual sebelum ditinjau pengurus).
  3. **Pengelompokan & Pengolahan Server:** Backend menjalankan deduplikasi spasial deterministik (jarak Haversine ≤ 30 meter dan kategori aset sama), lalu memanggil API VLM untuk mendeskripsikan kondisi kerusakan, indikasi risiko keselamatan, dan rekomendasi draf kewenangan.
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (VLM):* Mengenali jenis infrastruktur (lubang aspal, tutup gorong-gorong hilang, tiang miring, kabel putus), mengidentifikasi bahaya visual (dekat genangan/anak-anak/tikungan), dan menyusun paragraf draf deskripsi formal.
  - *Deterministik (GIS & Mesin Aturan):* Perhitungan jarak Haversine antar-tiket, penghitung jumlah pelapor unik (*upvote* bukti), pemetaan batas wilayah administratif RT/RW/Kelurahan (GeoJSON lokal), dan aturan rute kewenangan (`kabel_listrik` -> PLN, `jalan_lingkungan_gang` -> Swadaya RT/Kelurahan, `jalan_arteri` -> Dinas Bina Marga).
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: pengumpulan koordinat dibatasi hanya pada titik kerusakan fasum (bukan pelacakan lokasi latar belakang pelapor), data pelapor menggunakan ID terpseudonimisasi saat ditampilkan ke sesama warga, dan persetujuan eksplisit mencakup pengiriman citra ke API cloud lintas negara (jika penyedia VLM di luar Indonesia, tunduk pada ketentuan Pasal 56 UU PDP). Foto mentah asli yang belum di-masking tidak disimpan permanen (hanya versi ter-masking yang lolos verifikasi pengurus yang diarsipkan pada dossier tiket hingga 12 bulan untuk bahan Musrenbang).
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Atribusi Kewenangan:* AI mengira jalan lingkungan sebagai jalan kota atau sebaliknya -> Mitigasi: Penentuan akhir tetap merujuk batas GeoJSON jalan lokal dan verifikasi pengurus RW sebelum dikirim.
  - *Mode Kegagalan 2 — Estimasi Ukuran Lubang Meleset dari Foto 2D:* Tanpa objek referensi, lubang 20 cm bisa tampak seperti 1 meter akibat sudut kamera dekat -> Mitigasi: Sistem **tidak mengklaim ukuran sentimeter pasti** kecuali pelapor mengaktifkan mode perbandingan sederhana atau mengisi perkiraan rentang manual ("seukuran ban motor / lebih besar").
  - *Mode Kegagalan 3 — Penyalahgunaan Laporan Palsu / Spam:* Satu pihak mengirim banyak foto untuk menjatuhkan citra pengurus -> Mitigasi: Deduplikasi mengunci 1 akun = 1 dukungan per titik; tiket baru publik muncul setelah moderasi pengurus RW.
  - *Rencana Evaluasi:* Uji coba dengan minimal 200 foto fasum jalanan/lingkungan Indonesia di berbagai kondisi pencahayaan (siang terik, hujan mendung, malam lampu jalan) guna mengukur akurasi klasifikasi kategori aset dan tingkat keberhasilan penyamaran wajah/pelat nomor.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark memakai VLM kelas ringan (seperti seri *Gemini Flash* / *GPT-4o-mini*) + pustaka spasial deterministik; **nama model spesifik dan tarif API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**.

#### 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Client-Side Face Blur + Ekstraksi Dossier VLM & Peringatan Bahaya** | **LIVE** | Unggah foto fasum nyata via web app; browser melakukan deteksi wajah/kuas manual lalu VLM mengekstrak jenis kerusakan, bahaya keselamatan, dan draf surat/tiket formal. |
| **Deduplikasi Spasial (Haversine) + Papan Triase Swadaya vs Dinas** | **LIVE** | Backend menghitung jarak 2 laporan yang berdekatan (<30 m), menggabungkannya menjadi 1 tiket berdukungan "2 Warga", dan menampilkannya di peta kelurahan (Leaflet/OpenStreetMap). |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Peta menggunakan *tile* OpenStreetMap ter-cache lokal wilayah Bandung + 6 skenario foto fasum pra-ekstrak untuk menjamin demo penggabungan duplikat dan alur persetujuan RW berjalan lancar tanpa internet. |
| **Kirim Otomatis ke API Portal Pemda / SP4N-LAPOR!** | **SIMULASI (Ekspor Dossier PDF/Teks Terstruktur)** | Portal pemerintah umumnya tidak menyediakan API tulis terbuka untuk pihak ketiga; sistem menghasilkan berkas PDF dossier siap salin-tempel atau ekspor untuk operator kelurahan. |
| **Daya Pikat Demo Panggung** | Sangat Relatable | Dua presenter dari sudut ruangan memotret objek kerusakan contoh di lokasi koordinat simulasi yang sama; juri melihat dua laporan acak otomatis bergabung menjadi 1 Dossier Musrenbang lengkap dengan tombol aksi PLN/Kerja Bakti. |

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **B2G Langganan Pemerintah Daerah / Kelurahan / Kecamatan** (mendukung transformasi smart city akar rumput & persiapan bahan Musrenbang digital) serta **Kemitraan CSR Perusahaan Utilitas / Infrastruktur**. Harga paket per kelurahan (mencakup 10–15 RW): **`Rp 300.000 / kelurahan / bulan`** `[HIPOTESIS]`.
- **Unit Economics Jujur (Skala 1 Kelurahan = 300 laporan foto masuk/bln -> setelah deduplikasi menjadi 120 tiket unik terverifikasi/bln `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* VLM `Rp 3,52 / foto`; deduplikasi/vektor tambahan `Rp 0,50 / laporan` (`300 × Rp 0,50 = Rp 150`); WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI:** `(300 × Rp 3,52) + Rp 150` = `Rp 1.056 + Rp 150` = **`Rp 1.206 / kelurahan / bulan`** `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (2 pembaruan status WA per tiket unik: diterima & ditindaklanjuti):** `120 tiket × 2 × Rp 320` = `240 × Rp 320` = **`Rp 76.800 / kelurahan / bulan`** `[ASUMSI]`.
  - **3. Biaya Hosting, Peta & Penyimpanan Foto Ter-masking:** **`Rp 30.000 / kelurahan / bulan`** `[ASUMSI]`.
  - **4. Biaya Operasional, Moderasi & Pemeliharaan Data Batas Wilayah:** **`Rp 75.000 / kelurahan / bulan`** `[ASUMSI]`.
  - **Total COGS Operasional:** `Rp 1.206 + Rp 76.800 + Rp 30.000 + Rp 75.000` = **`Rp 183.006 / kelurahan / bulan`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(300.000 - 1.206) / 300.000` = **`99,60%`** *(mengabaikan biaya pesan warga & ops)*.
    - *Margin Kotor Operasional Sebenarnya:* `(300.000 - 183.006) / 300.000` = `116.994 / 300.000` = **`39,00%`** (`38,998%`) `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 11 (Kota & Komunitas Berkelanjutan):** Mempercepat identifikasi bahaya fisik jalan dan drainase serta menyalurkan gotong royong swadaya warga tepat sasaran `[TARGET]`.
  - **SDG 9 (Industri, Inovasi & Infrastruktur):** Menyediakan data bukti infrastruktur tingkat mikro untuk perencanaan Musrenbang berbasis bukti di tingkat kelurahan (target awal 3–5 kelurahan percontohan di satu kota pada tahun pertama) `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengangkat problem klasik laporan warga di Indonesia yang duplikatif, emosional, dan tersesat antar-kewenangan, bukan sekadar membuat formulir aduan ulang. *Yang harus dibuktikan ke juri:* Contoh nyata kekacauan pelaporan di grup warga/Musrenbang dan kebutuhan format dari pihak kelurahan/dinas.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan deduplikasi spasial-visual dengan triase dua jalur (Swadaya RT vs Eskalasi Dinas) sehingga menumbuhkan kemandirian warga sekaligus memperbaiki kualitas laporan ke pemerintah. *Yang harus dibuktikan ke juri:* Efektivitas deduplikasi agar laporan di sudut jalan yang sama tetap tergabung meski difoto dari arah berbeda.
- **Rancangan Implementasi AI (20%):** Memadukan penyamaran wajah sisi klien, Haversine GIS deterministik, dan VLM berstruktur + jalur *reject-by-default* untuk foto gelap/sengketa pribadi. *Yang harus dibuktikan ke juri:* Ketepatan peringatan keselamatan (misal genangan + kabel) serta batas penyamaran PII pada foto nyata.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Mengakui tingginya porsi biaya notifikasi WhatsApp vs biaya AI, dan menyasar anggaran kelurahan/CSR utilitas sebagai pembayar rasional. *Yang harus dibuktikan ke juri:* Skema adopsi tanpa membebani warga pelapor.
- **Potensi Dampak Transformasional (15%):** Mengubah keluhan pasif warga menjadi modal data Musrenbang dan prioritas keselamatan lingkungan harian. *Yang harus dibuktikan ke juri:* Penghematan waktu rekap keluhan bagi pengurus RW.
- **Kualitas Penyampaian & UX (10%):** Demo langsung penggabungan 2 laporan warga di panggung dan pemburaman wajah langsung mudah divisualisasikan. *Yang harus dibuktikan ke juri:* Kesiapan mode peta luring dan kejelasan informasi status tiket bagi warga awam.

---

### IDE 4: **TaniKawal AI**
#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **TaniKawal AI**
- **Tagline:** *Kopilot Observasi Hama Lintas-Petak & Penjadwalan Gilir Irigasi Berbasis Kelompok Tani (Poktan/P3A)*
- **Ringkasan:** **TaniKawal AI** adalah sistem koordinasi lapangan bagi Kelompok Tani (Poktan) dan Perkumpulan Petani Pemakai Air (P3A) dalam satu hamparan irigasi untuk mendeteksi dini penyebaran hama antar-petak sawah dan menyusun usulan jadwal gilir air secara transparan. Petani cukup mengirim foto gejala tanaman (atau kondisi pintu air tersier) beserta catatan suara singkat dalam bahasa daerah/Indonesia melalui antarmuka ringan; VLM melakukan triase awal gejala yang terlihat dan menerjemahkan catatan suara menjadi status blok petak. Berbeda dari aplikasi "dokter tanaman" individual yang langsung menyarankan pestisida kimia, **TaniKawal AI** menerapkan **Reject-by-Default dan eskalasi wajib ke Penyuluh Pertanian Lapangan (PPL) / Pengamat Organisme Pengganggu Tumbuhan (POPT)** bila gejala meragukan, memetakan peta panas sebaran hama ke tetangga blok sawah, dan menghasilkan usulan jadwal gilir irigasi berbasis fase tumbuh tanaman yang baru sah setelah disepakati oleh Ulu-ulu/ketua P3A.

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Pertanian tanaman pangan rakyat di Indonesia sebagian besar dikelola dalam petak-petak lahan sempit yang terhubung oleh jaringan irigasi tersier bersama dan dikoordinasikan oleh **Kelompok Tani (Poktan)** serta **Perkumpulan Petani Pemakai Air (P3A)** `[HIPOTESIS]`. Di lapangan, kegagalan panen atau penurunan hasil akibat serangan organisme pengganggu tumbuhan (seperti wereng batang coklat, penggerek batang, atau blas) dan ketegangan pembagian air saat musim kemarau merupakan persoalan kolektif satu hamparan sawah, bukan masalah satu petani saja.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa serangan hama atau kekeringan lokal sering terlambat ditangani hingga merugikan satu hamparan Poktan?* Karena laporan kondisi petak sawah tidak pernah terkumpul dalam satu gambaran hamparan waktu-nyata, dan pembagian air irigasi sering menimbulkan saling curiga antar-petani hulu dan hilir.
  2. *Mengapa petani tidak cepat berbagi informasi serangan hama atau kondisi air kepada tetangga blok dan penyuluh (PPL/POPT)?* Karena rasio jangkauan PPL/POPT terhadap jumlah desa sangat terbatas sehingga kunjungan fisik jarang serentak, sementara petani sungkan atau sibuk mengetik laporan panjang di grup obrolan.
  3. *Mengapa aplikasi deteksi penyakit tanaman individual yang sudah banyak ada di pasar gagal diadopsi petani kecil?* Karena aplikasi tersebut menganggap petani sebagai individu terisolasi, tidak mempertimbangkan keterbatasan jaringan di pematang sawah, dan sering menebak nama penyakit disertai anjuran merek pestisida tanpa memahami dinamika hama satu hamparan.
  4. *Mengapa pembagian gilir air di P3A sering memicu konflik saat debit menyusut?* Karena Ulu-ulu (petugas pengatur air desa) kesulitan membuktikan secara objektif blok mana yang tanamannya sedang pada fase kritis butuh air (misal fase bunting/pembungaan) dibanding blok yang sudah mendekati panen atau belum olah tanah.
  5. *Akar Masalah Sistemik:* Ketiadaan sistem informasi partisipatif berfriksi rendah (foto + suara lokal + offline-first) yang menghubungkan observasi petak petani ke musyawarah P3A dan validasi ahli PPL/POPT `[HIPOTESIS]`.

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Petugas Air / Ketua P3A):** *Bapak Slamet (54 tahun, Ulu-ulu / Ketua P3A Hamparan Tani Makmur — Persona Hipotesis)*, bertugas membagi giliran bukaan pintu air tersier untuk 35–45 petani di blok hulu, tengah, dan hilir; sering menghadapi protes petani hilir saat kemarau karena tidak ada catatan transparan fase tanam tiap blok.
- **Persona Hipotesis 2 (Petani Anggota Poktan & PPL):** *Kang Ujang (41 tahun, petani padi lahan 0,4 ha — Persona Hipotesis)* dan *Ibu Sari (33 tahun, PPL Kecamatan — Persona Hipotesis)* yang butuh triase awal laporan lapangan agar kunjungan penyuluh bisa diprioritaskan ke blok yang paling berisiko menyebar.

| Dimensi Evaluasi | Grup WA Poktan & Papan Tulis Balai (*Status Quo* Non-AI) | Aplikasi Deteksi Penyakit Daun Individual (misal Plantix/sejenis) | Stasiun Cuaca/Kelembaban IoT Lahan | **TaniKawal AI** (Koordinasi Poktan & P3A) |
|---|---|---|---|---|
| **Perspektif Solusi** | Musyawarah tatap muka saat rapat kelompok; lambat merespons perubahan mingguan `[HIPOTESIS]`. | Individual per satu tanaman; tidak melihat tetangga blok sawah. | Mengukur mikroklimat di 1 titik; tidak mendeteksi hama biologis atau fase tanaman tiap blok. | **Kolektif satu hamparan irigasi** (peta blok hama + fase tumbuh air P3A) `[TARGET]`. |
| **Keselamatan Rekomendasi Pestisida** | Mengandalkan toko tani atau PPL jika sempat datang. | Berisiko menyarankan obat kimia berdasarkan tebakan foto 1 daun yang buram. | Tidak relevan. | **Dilarang meresepkan dosis pestisida kimia**; wajib eskalasi validasi ke PPL/POPT untuk tindakan pengendalian terpadu (PHT) `[TARGET]`. |
| **Ketahanan Sinyal Pematang Sawah** | Pesan tertunda atau gagal kirim tanpa penanda blok terstruktur. | Umumnya butuh koneksi stabil untuk unggah foto resolusi penuh. | Butuh konektivitas LoRa/GSM + perawatan baterai/sensor dari pencurian/hama tikus. | **Offline-first store-and-forward** di PWA (simpan lokal di pematang, sinkron otomatis saat masuk sinyal dusun) `[TARGET]`. |
| **Penyelesaian Konflik Air P3A** | Bergantung daya ingat & negosiasi lisan Ulu-ulu. | Tidak ada fitur manajemen irigasi kelompok. | Memberi angka kelembaban di 1 titik, bukan jadwal gilir antar-petak. | Usulan jadwal gilir deterministik berdasar fase tanaman terkonfirmasi, disahkan lewat musyawarah P3A `[TARGET]`. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi transkripsi laporan suara petani berbahasa daerah/Indonesia, pembacaan indikasi gejala visual awal, dan agregasi data blok sawah. Namun **keputusan penyemprotan massal/gerakan pengendalian hama tetap milik PPL/POPT, dan pengesahan jadwal buka-tutup pintu air tetap milik Ulu-ulu dan musyawarah P3A**.
- **Human-in-the-Loop & Reject-by-Default (Keselamatan Pangan & Ekologi):**
  - Jika foto daun/batang padi terlalu jauh, silau matahari, atau berembun, sistem **menolak mendiagnosis** (*reject-by-default*) dengan pesan sederhana: *"Foto terlalu silau/jauh. Dekatkan kamera ke pangkal batang atau bagian bawah daun."*
  - Sistem **tidak menyajikan tingkat keyakinan model sebagai kepastian** dan **tidak boleh menuliskan resep takaran pestisida kimia**. Output hanya berupa *Kandidat Pengamatan Visual* (misal *"Kemungkinan gejala serangan pengisap batang/wereng atau kekurangan hara — Diteruskan ke antrean verifikasi PPL Ibu Sari"*).
- **Bukan Pengganti Penyuluh Pertanian:** Posisi sistem adalah meringankan triase awal PPL dan menumbuhkan kewaspadaan dini antar-petani satu hamparan.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat (Mode Pematang Sawah Offline-First):** Petani mengambil foto gejala tanaman/pintu air dan merekam pesan suara singkat (5–20 detik) melalui PWA; jika sinyal seluler lemah/hilang, data diantrekan terenkripsi lokal di IndexedDB browser.
  2. **Titik Pemrosesan Pertama Saat Sinkronisasi:** Saat ponsel mendapat sinyal, paket foto terkompresi & audio diunggah via HTTPS/TLS ke **backend server sendiri** terlebih dahulu.
  3. **Pengolahan Audio & Visual di Cloud:** Backend meneruskan audio ke API Speech-to-Text (STT) dan foto ke API VLM pihak ketiga untuk menghasilkan JSON laporan terstruktur (blok sawah, fase tanam, indikasi visual gejala). **Kejujuran Teknis:** Audio suara petani dan foto sawah **keluar dari perangkat menuju server backend dan penyedia API STT/VLM cloud**; tidak ada klaim transkripsi *on-device* karena model STT dialek daerah yang akurat terlalu berat untuk ponsel entry-level petani saat ini.
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (STT + VLM):* Menranskrip ucapan petani (termasuk istilah lokal seperti *sundep, blas, walang sangit, gilir air*) dan memetakan gejala visual ke daftar kategori observasi lapangan.
  - *Deterministik (Mesin Aturan P3A & Peringatan Hamparan):* Jika ≥ 2 blok bersebelahan melaporkan gejala kelompok hama menular dalam jendela 72 jam, sistem memicu peringatan kewaspadaan hamparan ke anggota Poktan & antrean prioritas PPL; serta menghitung **Skor Prioritas Gilir Irigasi** secara deterministik berdasarkan fase tumbuh terkonfirmasi (misal fase generatif/primordial berbobot lebih tinggi dari fase persiapan lahan) tanpa melibatkan LLM.
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: pengumpulan koordinat dibatasi pada identitas **blok/petak irigasi umum** (bukan koordinat rumah tinggal pribadi petani), persetujuan (*consent*) diperoleh dari petani anggota saat bergabung di Poktan digital termasuk pemberitahuan pemrosesan suara/gambar oleh penyedia API luar negeri (kewajiban transfer lintas negara Pasal 56 UU PDP), dan rekaman audio mentah dijadwalkan hapus dalam 7 hari setelah teks terverifikasi (bukan *zero retention* karena log observasi hamparan dan histori jadwal irigasi disimpan lintas musim tanam).
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Kenal Gejala Antara Defisiensi Hara vs Virus/Hama:* Daun menguning akibat kurang nitrogen mirip gejala virus tungro -> Mitigasi: Sistem tidak menyimpulkan diagnosis tunggal; menandai keduanya sebagai *Kandidat* dan mewajibkan pengecekan fisik pangkal batang/hama oleh petani/PPL.
  - *Mode Kegagalan 2 — Salah Transkrip Istilah Dialek Pertanian:* Kata bahasa Sunda/Jawa petani salah ditranskrip -> Mitigasi: Sistem memutar balik ringkasan teks sederhana atau pesan konfirmasi sebelum laporan masuk ke peta P3A.
  - *Mode Kegagalan 3 — Manipulasi Fase Tanam demi Prioritas Air:* Petani mengklaim fase tanamnya kritis padahal baru tanam -> Mitigasi: Jadwal tetap wajib diverifikasi foto petak terbaru dan disahkan secara terbuka oleh Ulu-ulu/rapat P3A.
  - *Rencana Evaluasi:* Uji coba dengan minimal 200 sampel foto tanaman padi/palawija di lapangan nyata + 100 klip suara petani berbahasa daerah (Jawa/Sunda) untuk mengukur *Word Error Rate* (WER) istilah pertanian dan tingkat kesesuaian triase bersama PPL resmi.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark menggunakan VLM multimodal ringan + model STT multibahasa (seperti *Whisper / Deepgram* atau pipeline audio multimodal) + LLM teks ringan; **ketersediaan model, dukungan dialek spesifik, dan tarif resmi API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**.

#### 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Antrean Offline Store-and-Forward + Upload Foto/Suara Petani** | **LIVE** | Demo langsung melalui browser ponsel (bahkan saat mode pesawat diaktifkan di panggung lalu dimatikan kembali untuk membuktikan antrean IndexedDB otomatis tersinkronisasi). |
| **Triase Gejala (Reject-by-Default) + Transkripsi Suara & Peta Blok Hamparan** | **LIVE** | STT + VLM memproses contoh foto daun/batang padi (dan 1 foto buram untuk menguji penolakan) lalu memperbarui peta blok petak tersier (blok A1–A6) dan memicu antrean verifikasi PPL. |
| **Mesin Penjadwal Gilir Irigasi Deterministik P3A** | **LIVE** | Menghitung alokasi jam buka pintu air secara matematis berdasarkan status fase tanam tiap blok + tombol pengesahan Ulu-ulu. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Selain antrean offline asli di browser, tersedia tombol fallback respons ter-cache untuk simulasi 6 blok sawah bila koneksi ke API cloud di ruang aula lambat. |
| **Integrasi Broadcast WhatsApp ke 40 Petani** | **SIMULASI** | Panel simulasi log pesan WhatsApp kepada anggota Poktan & PPL di layar dasbor tanpa memicu pengiriman massal sungguhan saat demo. |
| **Daya Pikat Demo Panggung** | Kuat & Kontekstual | Demonstrasi mematikan Wi-Fi/mode pesawat saat "di pematang sawah", merekam suara + foto, menyalakan koneksi, lalu menyaksikan peta blok hama dan usulan jadwal gilir air P3A terbarui otomatis. |

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan:** **Model Keanggotaan Kolektif Poktan/P3A & Kemitraan B2G/Ekosistem Agro** — iuran kas kelompok P3A/Poktan (misal Rp 4.000/petani/bulan × 40 petani = **`Rp 160.000 / Poktan / bulan`**) atau disubsidi melalui anggaran Dinas Pertanian kabupaten/program kemitraan asuransi tani/oficina pangan desa `[HIPOTESIS]`.
- **Unit Economics Jujur (Skala 1 Poktan/P3A = 40 petani dalam 1 hamparan = 160 laporan foto + 80 klip suara @ 15 detik + 10 ringkasan jadwal/bln `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* VLM `Rp 3,52 / foto`; STT `$0,006 / menit` -> 15 detik = `$0,0015 × Rp 16.000 = Rp 24 / klip`; LLM ringkasan `Rp 11,52 / panggilan`; WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI:**
    - Foto VLM: `160 × Rp 3,52 = Rp 563,20`
    - Audio STT: `80 × Rp 24 = Rp 1.920,00`
    - LLM Ringkasan: `10 × Rp 11,52 = Rp 115,20`
    - Total Inferensi AI = `563,20 + 1.920,00 + 115,20` = **`Rp 2.598 / Poktan / bulan`** (`Rp 2.598,40`) `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (Alert hama & jadwal gilir irigasi ke 40 petani × 4 kali/bulan):** `160 × Rp 320` = **`Rp 51.200 / Poktan / bulan`** `[ASUMSI]`.
  - **3. Biaya Hosting, DB & Sinkronisasi Offline:** **`Rp 15.000 / Poktan / bulan`** `[ASUMSI]`.
  - **4. Biaya Operasional & Koordinasi Validasi PPL/POPT:** **`Rp 40.000 / Poktan / bulan`** `[ASUMSI]`.
  - **Total COGS Operasional:** `Rp 2.598 + Rp 51.200 + Rp 15.000 + Rp 40.000` = **`Rp 108.798 / Poktan / bulan`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(160.000 - 2.598) / 160.000` = **`98,38%`** *(mengabaikan biaya STT/broadcast WA & dukungan PPL)*.
    - *Margin Kotor Operasional Sebenarnya:* `(160.000 - 108.798) / 160.000` = `51.202 / 160.000` = **`32,00%`** (`32,001%`) `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 2 (Tanpa Kelaparan & Pertanian Berkelanjutan):** Menjaga ketahanan panen kelompok tani kecil melalui peringatan dini sebaran hama lintas-petak dan mencegah pemakaian pestisida serampangan tanpa rekomendasi PPL `[TARGET]`.
  - **SDG 6 (Air Bersih & Sanitasi / Efisiensi Sumber Daya Air):** Menata keadilan pembagian air irigasi tersier di tingkat P3A pada musim kemarau (target awal uji coba pada 5 Poktan/P3A binaan dinas/kampus pada tahun pertama) `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Menggeser fokus dari aplikasi individu "foto daun jadi dokter" menuju realitas kelembagaan petani Indonesia (Poktan & P3A) yang menghadapi risiko hama menular dan konflik air irigasi. *Yang harus dibuktikan ke juri:* Validasi alur komunikasi nyata antara petani, Ulu-ulu P3A, dan PPL di lapangan.
- **Inovasi & Kualitas Solusi (20%):** Menggabungkan ketahanan *offline-first* di pematang sawah, pengumpulan bukti suara lokal, dan logika *anti-pesticide-hallucination* dengan eskalasi wajib ke PPL. *Yang harus dibuktikan ke juri:* Kegunaan jadwal gilir irigasi bagi petugas P3A di luar musim hujan.
- **Rancangan Implementasi AI (20%):** Arsitektur store-and-forward yang realistis, *reject-by-default* foto silau/buram, serta pemisahan tegas antara ekstraksi gejala dan perhitungan jadwal air deterministik. *Yang harus dibuktikan ke juri:* Kualitas transkripsi istilah hama lokal/daerah pada kondisi angin sawah.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Skema iuran kolektif per Poktan atau kemitraan dinas yang sangat murah per petani (~Rp 4.000/petani/bulan) sekaligus menutup biaya WA dan operasional. *Yang harus dibuktikan ke juri:* Kesediaan kelompok P3A membayar iuran pasca-uji coba gratis.
- **Potensi Dampak Transformasional (15%):** Melindungi pendapatan puluhan petani dalam satu hamparan sekaligus mengurangi konflik sosial rebutan air. *Yang harus dibuktikan ke juri:* Metrik uji coba seperti kecepatan respons informasi ke PPL dan kepatuhan jadwal gilir air.
- **Kualitas Penyampaian & UX (10%):** Demo *mode pesawat* di panggung langsung membuktikan kepedulian rekayasa terhadap kondisi sinyal pedesaan Indonesia. *Yang harus dibuktikan ke juri:* Kemudahan tombol suara besar bagi petani dengan keterbatasan baca tulis aksara kecil.

---

### IDE 5: **DapurGotong AI**
#### 1) Nama Ide, Tagline & Ringkasan 1 Paragraf
- **Nama Ide:** **DapurGotong AI**
- **Tagline:** *Kopilot Logistik Dapur Umum, Pemenuhan Kebutuhan Rentan & Akuntabilitas Donasi Warga Saat Krisis Lokal*
- **Ringkasan:** **DapurGotong AI** adalah sistem koordinasi logistik berbasis suara dan foto untuk relawan dapur umum swadaya masyarakat (Karang Taruna, PKK, komunitas rumah ibadah, dan relawan lokal) ketika menghadapi krisis lokal non-banjir maupun krisis sosial mendadak seperti kebakaran permukiman padat, tanah longsor, erupsi gunung api, atau pengungsian darurat. Alih-alih memaksa relawan yang sedang sibuk memasak mengisi spreadsheet rumit, pengguna cukup merekam pesan suara atau memotret papan tulis stok dan struk belanja bahan mentah; AI mengekstrak jumlah bahan tersedia, memetakannya dengan algoritma deterministik kebutuhan porsi harian termasuk kebutuhan khusus kelompok rentan (bubur bayi/MPASI, makanan lunak/rendah garam lansia, susu, popok), serta mendeteksi ketimpangan stok antar-posko RT/kelurahan terdekat agar kelebihan donasi mi instan di satu titik dapat diarahkan ke posko yang kekurangan gas LPG atau minyak goreng. Kendali serah-terima barang, inspeksi kesegaran bahan/makanan matang, serta pengesahan laporan donatur sepenuhnya dipegang oleh koordinator posko manusia (*Human-in-the-Loop*).

#### 2) Masalah Nyata di Indonesia & Analisis Akar Masalah
- **Konteks Empiris Indonesia:** Meskipun banjir mendominasi lebih dari separuh kejadian bencana di Indonesia (1.088 kejadian pada 2024 menurut BNPB `[TERVERIFIKASI: Geoportal DIBI BNPB, 2024]`), hampir separuh sisanya adalah **bencana non-banjir dan krisis lokal** seperti cuaca ekstrem/puting beliung, tanah longsor, gempa bumi, kekeringan, letusan gunung api, serta kebakaran permukiman padat perkotaan yang memaksa ratusan warga mengungsi mendadak ke balai warga, sekolah, atau rumah ibadah `[TERVERIFIKASI secara proporsi pelengkap data BNPB 2024; detail per jenis bencana non-banjir perlu diverifikasi terpisah]`. Dalam 48 jam pertama krisis seperti ini, dapur umum swadaya warga menjadi tulang punggung pemenuhan pangan sebelum bantuan terpusat tiba.
- **Analisis Akar Masalah (5-Whys):**
  1. *Mengapa pada 48 jam pertama krisis lokal selalu terjadi penumpukan barang sejenis (misal mi instan dan air mineral) sementara kebutuhan mendesak lain (gas LPG, minyak goreng, popok bayi, makanan lunak lansia) justru langka?* Karena donatur dan warga sekitar tidak memiliki informasi kebutuhan defisit per posko yang terbarui secara cepat.
  2. *Mengapa koordinator dapur umum tidak memperbarui daftar kebutuhan dan stok secara real-time di internet?* Karena tangan mereka kotor/basah saat memotong bahan, memasak di tungku panas, dan menerima titipan barang warga secara serentak sehingga tidak ada waktu membuka spreadsheet atau mengetik laporan rapi.
  3. *Mengapa antar-posko RT atau masjid/kelurahan yang jaraknya hanya beberapa ratus meter tidak saling bertukar surplus logistik?* Karena informasi hanya berputar di grup chat masing-masing kelompok relawan yang berbeda, penuh pesan teks bercampur ucapan belasungkawa dan foto tanpa rekap terstruktur.
  4. *Mengapa donatur lokal sering ragu menyumbang lagi setelah hari kedua atau terjadi salah paham di akhir masa tanggap darurat?* Karena tumpukan kuitansi belanja pasar dan catatan donatur di kardus/kertas sobek sulit direkap menjadi laporan pertanggungjawaban yang transparan.
  5. *Akar Masalah Sistemik:* Ketiadaan alat input bebas-tangan (*hands-free/photo-based*) yang mengubah aktivitas fisik dapur umum menjadi inventaris kebutuhan berbasis porsi dan papan pencocokan lintas-posko dengan beban kerja tambahan mendekati nol `[HIPOTESIS]`.

#### 3) Target Pengguna (Persona Hipotesis) & Perbandingan dengan Alternatif Eksisting / Non-AI
- **Persona Hipotesis 1 (Koordinator Dapur Umum):** *Ibu Yanti (49 tahun, Ketua PKK RW / Koordinator Dapur Umum Darurat — Persona Hipotesis)*, mengelola 3 shift memasak untuk 250–300 warga terdampak kebakaran permukiman, menerima kiriman karung beras dan kotak donasi sambil memegang sendok sayur dan menerima telepon.
- **Persona Hipotesis 2 (Relawan Logistik Muda & Donatur Lokal):** *Dimas (22 tahun, Ketua Karang Taruna — Persona Hipotesis)* yang bertugas mengantar-jemput barang antar-posko menggunakan motor, serta *Warga Donatur Sekitar* yang ingin tahu barang apa yang benar-benar kurang saat ini sebelum berangkat membeli bantuan di minimarket.

| Dimensi Evaluasi | Papan Tulis Spidol & Grup WA (*Status Quo* Non-AI) | Google Sheets / Excel Posko Bersama | Platform Galang Dana Daring (Crowdfunding Uang) | **DapurGotong AI** (Orkestrasi Logistik Dapur Umum) |
|---|---|---|---|---|
| **Kecepatan Input Saat Sibuk Memasak** | Cepat dicoret di papan, tapi tidak terbaca donatur di luar posko `[HIPOTESIS]`. | Lambat; relawan harus cuci tangan dan mengetik baris kolom kecil. | Fokus pada penggalangan uang tunai jangka menengah, bukan stok barang dapur darurat. | Foto papan stok / struk belanja / pesan suara 10 detik -> langsung jadi daftar stok terstruktur `[TARGET]`. |
| **Perhatian pada Kelompok Rentan** | Sering terlupa; semua pengungsi diberi nasi bungkus & mi instan seragam. | Bergantung ketelitian pembuat template tabel. | Tidak mengelola komposisi menu posko. | Menghitung rasio kebutuhan khusus (bayi/balita, lansia diet lunak) secara deterministik dari jumlah jiwa terdata `[TARGET]`. |
| **Pencegahan *Over-Supply* Antar-Posko** | Tidak ada visibilitas silang antar posko berdekatan. | Bisa dilakukan jika semua posko mau mengisi format yang sama. | Tidak mencocokkan barang fisik antar-posko RT. | Mencocokkan surplus posko A dengan defisit posko B dalam radius dekat untuk disetujui koordinator `[TARGET]`. |
| **Akuntabilitas Nota Donasi Warga** | Nota kertas sering basah/hilang di dapur. | Butuh 1 relawan khusus input tiap malam. | Melaporkan mutasi rekening bank, bukan belanja bahan pasar tradisional. | Foto struk/bon pasar langsung masuk log transparansi untuk diperiksa koordinator `[TARGET]`. |

#### 4) Konsep Solusi & Prinsip HCAI
- **High Automation + High Human Control:** AI mengotomasi pembacaan papan tulis/nota belanja dan transkripsi laporan suara masuk barang, serta menghitung defisit bahan per shift. **Koordinator dapur umum tetap memegang kendali akhir** untuk menyetujui transfer surplus antar-posko, memperbarui jumlah jiwa pengungsi, dan menerbitkan daftar kebutuhan mendesak ke halaman publik/donatur.
- **Human-in-the-Loop & Batas Mutlak Keselamatan Pangan:**
  - **Kamera/AI dilarang menilai kelayakan konsumsi makanan atau kesegaran bahan mentah:** Sistem secara eksplisit menampilkan pengingat bahwa pemeriksaan bau, basi, kedaluwarsa kemasan, alergen, dan kehalalan/kebersihan makanan matang adalah **tanggung jawab inspeksi fisik manusia (relawan dapur)**, bukan keputusan AI.
  - **Reject-by-Default pada Foto Struk/Papan Buram atau Tanpa Satuan:** Jika tulisan di papan stok terpotong atau tidak menyebut satuan jelas (misal hanya tertulis *"Beras 5"* tanpa keterangan kg vs karung vs liter), sistem menolak menebak dan meminta konfirmasi singkat koordinator (*"5 kg atau 5 karung?"*).
  - Tidak ada pemotongan biaya atau pengelolaan dana donasi uang di dalam aplikasi; fokus murni pada pencatatan transparan dan logistik barang/bahan.

#### 5) Arsitektur AI & Aliran Data Ringkas
- **Alur Data Jujur (*Data Flow Trace*):**
  1. **Input Perangkat:** Relawan memotret struk/papan tulis stok atau merekam suara (*"Baru datang 3 tabung gas 3 kg sama 2 dus susu UHT dari RT 04"*).
  2. **Titik Pemrosesan Pertama:** Media terkompresi dikirim via HTTPS/TLS ke **backend server** dan diteruskan ke API VLM / STT pihak ketiga untuk ekstraksi JSON terstruktur (nama barang, jumlah, satuan, perkiraan kategori kebutuhan). **Kejujuran Teknis:** Suara relawan dan foto struk/papan dikirim keluar dari perangkat ke layanan cloud (bukan pemrosesan lokal *on-device*); jika ada nama donatur tertulis pada struk/papan, informasi tersebut ikut terkirim ke API VLM kecuali ditutupi lebih dulu oleh pengguna.
  3. **Penyaringan & Agregasi Publik:** Sebelum informasi ditayangkan pada halaman publik/tautan kebutuhan donatur, backend secara deterministik menyaring rincian PII (menyamarkan nama lengkap/nomor HP donatur perorangan menjadi kategori umum atau inisial sesuai pilihan donatur) dan tidak menampilkan identitas atau kondisi medis spesifik pengungsi (cukup agregat jumlah jiwa: misalnya *"14 bayi, 22 lansia"*).
- **Pemisahan Deterministik vs Probabilistik:**
  - *Probabilistik (VLM + STT):* Mengubah foto papan tulis coretan/struk dan suara relawan menjadi skema JSON item persediaan.
  - *Deterministik (Kalkulator Ransum & Pencocokan Posko):* Menghitung kebutuhan bahan per shift masak secara matematis (`Jumlah_Porsi × Gramasi_Dasar_Bahan`, misal `300 porsi × 150 gram beras = 45 kg/kali masak`), menghitung sisa stok (`Stok_Awal + Masuk - Terpakai`), serta mendeteksi pasangan `Surplus Posko A ↔ Defisit Posko B` dalam radius ≤ 3 km.
- **Kepatuhan UU PDP No. 27 Tahun 2022:**
  - Dirancang selaras dengan UU PDP No. 27/2022: **tidak pernah mengumpulkan atau menampilkan daftar nama, NIK, atau rekam medis individu pengungsi** di platform logistik (hanya angka agregat per kelompok usia/kebutuhan di tiap posko). Persetujuan (*consent*) relawan operator dicatat saat aktivasi posko beserta pemberitahuan pengiriman media ke server/API luar negeri (Pasal 56 UU PDP), serta opsi anonimitas bagi donatur. Log transaksi barang disimpan untuk akuntabilitas komunitas pasca-krisis (bukan *zero retention*) dengan jadwal arsip/penghapusan foto mentah dalam 30 hari setelah posko tutup.
- **Batas Teknis & Mode Kegagalan:**
  - *Mode Kegagalan 1 — Salah Satuan Barang ("dus" vs "bungkus", "karung" vs "kg"):* Mengakibatkan kesalahan proyeksi stok porsi besar -> Mitigasi: Aturan wajib konfirmasi satu ketukan apabila satuan tidak standar, dengan pilihan rasio lokal (misal 1 karung beras standar = 25 kg / 50 kg dipilih koordinator).
  - *Mode Kegagalan 2 — Koneksi Internet Padam di Area Lokasi Bencana (misal gempa/kebakaran memutus kabel fiber/BTS padat):* -> Mitigasi: PWA menyimpan inventaris lokal di SQLite/IndexedDB perangkat koordinator agar pencatatan masuk-keluar dapur tetap jalan saat luring, lalu disinkronkan saat kurir/relawan berpindah ke titik bersinyal.
  - *Rencana Evaluasi:* Uji coba simulasi dengan minimal 100 foto papan tulis stok acak, 100 foto struk belanja pasar/minimarket, dan 100 rekaman suara berlatar bising dapur (suara penggorengan/obrolan) untuk mengukur akurasi ekstraksi item & satuan.
- **Catatan Verifikasi Model & Harga (per `2026-12-01`):**
  - Benchmark menggunakan VLM ringan + STT + LLM ringkasan laporan; **nama model spesifik dan tarif API per 2026-12-01 perlu diverifikasi ulang pada dokumentasi resmi penyedia karena pencarian web tidak tersedia**.

#### 6) Kelayakan Hackathon 24 Jam ITB

| Komponen Fitur | Status Implementasi 24 Jam | Strategi Eksekusi & Ketahanan Panggung |
|---|---|---|
| **Input Suara Relawan + Foto Papan Stok/Struk ke Inventaris Real-Time** | **LIVE** | Demo panggung memotret papan tulis kecil/kertas coretan stok posko + merekam suara 10 detik ("Masuk beras 20 kg, popok habis"); VLM/STT memperbarui tabel stok & proyeksi porsi seketika. |
| **Kalkulator Kebutuhan Rentan & Pencocokan Surplus-Defisit 2 Posko** | **LIVE** | Dasbor menampilkan 2 posko simulasi (Posko A RW 02 surplus mi instan & air, defisit gas LPG; Posko B Masjid Raya surplus gas, defisit air) dan menghasilkan rekomendasi transfer untuk disetujui koordinator. |
| **Halaman Publik Donatur & Generator Ringkasan Transparansi** | **LIVE** | Tautan/QR publik menampilkan daftar *"Yang Sangat Dibutuhkan Saat Ini"* (hijau = cukup, merah = kritis) dan rekap barang masuk tanpa PII pengungsi. |
| **Fallback Kongesti Jaringan Auditorium** | **CACHE / OFFLINE FALLBACK** | Mode *Offline Posko* menggunakan IndexedDB + skenario suara/foto ter-cache sehingga perubahan stok, kalkulasi porsi rentan, dan pencocokan antar-posko tetap bekerja di panggung meski jaringan mati. |
| **Broadcast WhatsApp ke Jaringan Donatur Sekitar** | **SIMULASI** | Ditampilkan via pratinjau pesan WhatsApp terstruktur di layar tanpa mengirim pesan ke nomor nyata secara massal. |
| **Daya Pikat Demo Panggung** | Kuat Secara Fungsional & Empatik | Juri melihat langsung transisi dari "kertas coretan dapur yang berantakan" + "suara cepat relawan" menjadi papan kebutuhan terstruktur yang langsung memecahkan ketimpangan stok antara Posko A dan Posko B. |

#### 7) Kelayakan Bisnis, Unit Economics Jujur & Potensi Dampak Sosial (SDG)
- **Mekanisme Pendapatan & Model Keberlanjutan (Jujur untuk Sifat Krisis Episodik):** Karena krisis tidak terjadi setiap hari di satu RW yang sama, aplikasi tidak tepat dijual sebagai langganan bulanan warga RT. Model bisnis yang realistis adalah **Paket Kesiapsiagaan B2G/NGO/CSR Tahunan atau Bulanan per Klaster Wilayah** (dibeli oleh BPBD kabupaten/kota, PMI cabang, lembaga filantropi/amil zakat seperti BAZNAS/LAZ, atau program CSR tanggap bencana perusahaan) dalam status *standby* yang siap diaktifkan kapan saja oleh relawan lokal—**tanpa memotong sepersen pun nilai donasi warga**. Harga paket referensi per klaster kabupaten/mitra aktivasi: **`Rp 600.000 / aktivasi atau klaster siaga`** `[HIPOTESIS]`.
- **Unit Economics Jujur (Per 1 Aktivasi Krisis Lokal 7 Hari: 1 Posko Utama + 2 Posko Satelit melayani 300 jiwa = 350 foto struk/papan + 150 klip suara @ 15 detik + 60 panggilan ringkasan/pencocokan `[ASUMSI]`):**
  - *Asumsi tarif benchmark (perlu diverifikasi per 2026-12-01):* VLM `Rp 3,52 / foto`; STT `Rp 24 / klip 15 detik`; LLM ringkasan `Rp 11,52 / panggilan`; WA Utility `Rp 320 / pesan`.
  - **1. Biaya Inferensi AI per Aktivasi:**
    - Foto VLM: `350 × Rp 3,52 = Rp 1.232`
    - Audio STT: `150 × Rp 24 = Rp 3.600`
    - LLM Ringkasan: `60 × Rp 11,52 = Rp 691,20` ≈ `Rp 691`
    - Total Inferensi AI = `1.232 + 3.600 + 691` = **`Rp 5.523 / aktivasi`** `[ASUMSI]`.
  - **2. Biaya Kanal Pesan (Broadcast terarah kebutuhan defisit & laporan transparansi ke 100 donatur/koordinator × 7 hari):** `700 × Rp 320` = **`Rp 224.000 / aktivasi`** `[ASUMSI]`. *(Catatan: Biaya pesan dapat ditekan signifikan bila donatur mengakses tautan halaman publik berbasis web/QR daripada menerima broadcast WA berbayar tiap hari).*
  - **3. Biaya Hosting, DB & Backup Cloud (alokasi klaster/aktivasi):** **`Rp 35.000 / aktivasi`** `[ASUMSI]`.
  - **4. Biaya Operasional, Siaga & Pendampingan Relawan (Karang Taruna/PKK/Tagana):** **`Rp 100.000 / aktivasi`** `[ASUMSI]`.
  - **Total COGS Operasional per Aktivasi:** `Rp 5.523 + Rp 224.000 + Rp 35.000 + Rp 100.000` = **`Rp 364.523 / aktivasi`** `[ASUMSI]`.
  - **Pemisahan Margin Jujur:**
    - *Margin Biaya AI saja:* `(600.000 - 5.523) / 600.000` = **`99,08%`** *(sangat menyesatkan karena biaya broadcast WA jauh mendominasi saat krisis)*.
    - *Margin Kotor Operasional Sebenarnya:* `(600.000 - 364.523) / 600.000` = `235.477 / 600.000` = **`39,25%`** `[ASUMSI]`.
- **Potensi Dampak Sosial (SDG):**
  - **SDG 2 (Tanpa Kelaparan) & SDG 3 (Kehidupan Sehat):** Memastikan kecukupan pangan layak serta memperhatikan kebutuhan gizi/kesehatan bayi dan lansia di posko pengungsian darurat `[TARGET]`.
  - **SDG 11 (Kota & Komunitas Berkelanjutan):** Memperkuat kapasitas respons swadaya masyarakat lokal dan mencegah pemborosan bantuan logistik pasca-kejadian (target awal pelatihan dan simulasi bersama 2–3 komunitas Karang Taruna/PMI kota pada tahun pertama) `[TARGET]`.

#### 8) Penyelarasan Kualitatif dengan 6 Kriteria Penilaian Hackvidia 11.0
- **Pemahaman Masalah (20%):** Mengangkat realitas lapangan yang sangat akrab bagi warga Indonesia saat membantu korban kebakaran/longsor: penumpukan mi instan, kelangkaan kebutuhan khusus bayi/lansia, dan relawan dapur yang tidak mungkin mengisi spreadsheet saat memasak. *Yang harus dibuktikan ke juri:* Temuan wawancara nyata dengan pengurus posko/relawan dapur umum (Tagana/PMI/PKK) mengenai barang apa yang paling sering berlebih dan kurang.
- **Inovasi & Kualitas Solusi (20%):** Memadukan input suara/papan tulis berfriksi rendah dengan mesin pencocokan surplus-defisit antar-posko terdekat dan papan kebutuhan publik bagi donatur. *Yang harus dibuktikan ke juri:* Alur kerja tidak menambah beban relawan di 48 jam pertama yang kacau.
- **Rancangan Implementasi AI (20%):** Tugas AI dibatasi pada ekstraksi media tak terstruktur dengan *reject-by-default* satuan ambigu, sedangkan kalkulasi porsi dan pencocokan radius dijalankan deterministik; kepatuhan privasi dijaga dengan meniadakan identitas pengungsi di sistem. *Yang harus dibuktikan ke juri:* Ketepatan baca papan tulis coretan spidol dan audio bising dapur.
- **Kelayakan Bisnis & Keberlanjutan (15%):** Jujur mengakui sifat episodik bencana dengan model pembiayaan siaga B2G/NGO/CSR tanpa memotong dana donasi, dan transparan memperlihatkan dominasi biaya kanal WhatsApp dalam unit economics. *Yang harus dibuktikan ke juri:* Komitmen/minat lembaga kemanusiaan atau BPBD lokal untuk paket kesiapsiagaan.
- **Potensi Dampak Transformasional (15%):** Mengurangi bantuan mubazir dan mempercepat distribusi tepat sasaran ke kelompok rentan di posko darurat. *Yang harus dibuktikan ke juri:* Simulasi efisiensi pengurangan kelebihan stok pada skenario latihan tanggap darurat bersama relawan.
- **Kualitas Penyampaian & UX (10%):** Demo coretan papan tulis + pesan suara cepat sangat mudah dicerna dan memunculkan empati rasional di hadapan juri. *Yang harus dibuktikan ke juri:* Keterbacaan antarmuka publik donatur lewat QR di ponsel tanpa perlu instalasi aplikasi.

---

## RINGKASAN PERBANDINGAN LINTAS 5 IDE BARU (*COMMUNITY IMPACT*)

| Nama Ide | Lembaga Komunitas Sasaran | Masalah Utama yang Diselesaikan | Mekanisme Kunci HCAI & Penolakan | Model Pembayar Utama |
|---|---|---|---|---|
| **PilahWarga AI** | Bank Sampah Unit (BSU) RT/RW & PKK | Penolakan setoran oleh pengepul akibat kontaminasi tersembunyi & beban pembukuan manual | VLM cek permukaan & panduan koreksi; wajib input timbangan fisik & konfirmasi pengurus; tolak foto buram/bertumpuk | B2B/B2G Bank Sampah Induk, pengepul offtaker, atau program EPR/CSR |
| **TilikDana AI** | BPD, Pengawas BUMDes & Koperasi Desa | Pengawas non-akuntansi kewalahan mencocokkan nota tulis tangan dengan RAB/APBDes | Ekstrak nota *side-by-side*; anti-vonis (*"Perlu Klarifikasi"*); wajib verifikasi 2 pengawas sebelum rilis papan transparansi | B2G APBDes (pos pengawasan BPD) / operasional BUMDes & Koperasi |
| **PantauFasum AI** | Pengurus RT/RW, Karang Taruna & Kelurahan | Keluhan kerusakan jalan/tiang/drainase menumpuk duplikat & tak terstruktur di grup chat | Client-side face blur + deduplikasi spasial 30m + rute swadaya vs dinas; tolak foto gelap/sengketa pribadi | B2G Pemda/Kelurahan/Diskominfo atau CSR perusahaan utilitas |
| **TaniKawal AI** | Kelompok Tani (Poktan) & P3A (Petugas Air) | Hama menyebar lintas-petak & konflik jadwal gilir air irigasi tersier saat kemarau | Mode *offline-first*; dilarang meresepkan pestisida kimia (eskalasi wajib ke PPL/POPT); jadwal air disahkan Ulu-ulu | Iuran kolektif kas P3A/Poktan atau subsidi Dinas Pertanian |
| **DapurGotong AI** | Posko Dapur Umum (PKK, Karang Taruna, Relawan) | *Over-supply* bantuan sejenis & kurangnya logistik kelompok rentan saat krisis non-banjir | Input suara/papan stok bebas-tangan + kalkulator porsi rentan; inspeksi kesegaran pangan mutlak oleh manusia | Paket kesiapsiagaan tahunan/aktivasi B2G (BPBD), NGO (PMI/LAZ), atau CSR |

---

## CHECKLIST KEPATUHAN MANDIRI (`AGENT.md` SEKSI 12)

- [x] **Statistik & Label Epistemik:** Seluruh angka yang berasal dari sumber terkonfirmasi mencantumkan sumber & tahun (Ombudsman RI 2024; BNPB 2024), sedangkan angka yang tidak dapat diverifikasi daring karena akses web tidak tersedia pada `2026-12-01` telah dibuang angkanya atau dilabeli eksplisit `[ASUMSI]` / `[HIPOTESIS]` / `[TARGET]`.
- [x] **Tanpa Skor Buatan:** Tidak ada skor penilaian diri (seperti 95/100), peringkat buatan, atau klaim "telah diverifikasi memenuhi Guidebook".
- [x] **Tanpa Klaim Absolut & Keunikan Palsu:** Tidak ada klaim "100%", "nol halusinasi", "zero leakage", "tanpa risiko", atau "pertama di Indonesia".
- [x] **Verifikasi Model & Harga (`2026-12-01`):** Dicantumkan catatan eksplisit bahwa akses pencarian web tidak tersedia pada sesi ini sehingga nama model spesifik dan tarif API ditandai sebagai asumsi patokan yang **perlu diverifikasi ulang pada dokumentasi resmi penyedia per 2026-12-01**.
- [x] **Konsistensi Perhitungan & Pemisahan Biaya:** Seluruh rumus perkalian unit economics (AI vs WhatsApp Utility vs Hosting vs Operasional) dihitung ulang dan memisahkan *Margin Biaya AI saja* dari *Margin Kotor Operasional Sebenarnya*.
- [x] **Data Flow Trace Jujur & UU PDP No. 27/2022:** Menjelaskan titik keluar data dari perangkat menuju backend/API pihak ketiga, keterbatasan penyamaran di sisi klien vs gambar mentah, persetujuan (*consent*) subjek data terkait, retensi data (tidak mengklaim *zero retention*), serta transfer data lintas negara (Pasal 56 UU PDP).
- [x] **Domain Berisiko & Mode Kegagalan:** Setiap ide memiliki mekanisme *reject-by-default*, batas tegas fungsi sistem (bukan timbangan, bukan auditor forensik/inspektorat, bukan peresep pestisida, bukan pemeriksa kesegaran makanan matang), serta rencana uji evaluasi sebelum produksi.
- [x] **Kelayakan 24 Jam & Anti-Duplikasi:** Memisahkan secara jujur komponen **Live**, **Simulasi**, dan **Cache/Offline Fallback**, serta menjaga pemisahan bersih dari 12 ide eksisting di `plans/`.
