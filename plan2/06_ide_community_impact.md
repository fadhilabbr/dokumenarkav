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

Setiap solusi subtema **Community Impact** telah dipisahkan menjadi dokumen mandiri agar mudah dibaca, dibandingkan, dan dikembangkan ke tahap Preliminary:

| ID | Nama Solusi | Tagline | Berkas Mandiri |
|---|---|---|---|
| **CI-01** | [**PilahWarga AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_pilahwarga_ai.md) | *Kopilot Verifikasi Pemilahan Sampah Rumah Tangga & Akuntansi Bank Sampah Berbasis Gotong Royong RT/RW* | `plan_community_impact_pilahwarga_ai.md` |
| **CI-02** | [**TilikDana AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_tilikdana_ai.md) | *Kopilot Audit Partisipatif Nota Belanja & Kesesuaian RAB untuk Badan Permusyawaratan Desa (BPD), BUMDes, dan Koperasi Non-Teknis* | `plan_community_impact_tilikdana_ai.md` |
| **CI-03** | [**PantauFasum AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_pantaufasum_ai.md) | *Triase Bukti Terstruktur, Penggabungan Laporan Duplikat & Rute Kewenangan Kerusakan Fasilitas Umum Komunitas* | `plan_community_impact_pantaufasum_ai.md` |
| **CI-04** | [**TaniKawal AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_tanikawal_ai.md) | *Kopilot Observasi Hama Lintas-Petak & Penjadwalan Gilir Irigasi Berbasis Kelompok Tani (Poktan/P3A)* | `plan_community_impact_tanikawal_ai.md` |
| **CI-05** | [**DapurGotong AI**](file:///d:/projects_vsssl/ARKAVIDIA/plan2/plan_community_impact_dapurgotong_ai.md) | *Kopilot Logistik Dapur Umum, Pemenuhan Kebutuhan Rentan & Akuntabilitas Donasi Warga Saat Krisis Lokal* | `plan_community_impact_dapurgotong_ai.md` |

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
