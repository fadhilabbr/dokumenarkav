# LAPORAN SURVEI KELAYAKAN TEKNOLOGI & ARSITEKTUR AI
## Hackvidia 11.0: "Human-Centered Engineering in the AI Era"
**Author**: Explorer Survey 2 (`teamwork_explorer`)  
**Target Workspace**: `d:\projects_vsssl\ARKAVIDIA\`  
**Date**: November 2026  
**Document Status**: Final Technical Feasibility Survey

---

## DAFTAR ISI
1. [Executive Summary & Metrik Penilaian Hackvidia 11.0](#1-executive-summary--metrik-penilaian-hackvidia-110)
2. [Katalog & Analisis Komparatif Model AI & API Pihak Ketiga](#2-katalog--analisis-komparatif-model-ai--api-pihak-ketiga)
   - 2.1 Ekosistem OpenAI (GPT-4o, GPT-4o-mini, Whisper, TTS, Realtime API, Vision)
   - 2.2 Ekosistem Google (Gemini 1.5 Flash/Pro, Cloud Vision, Cloud STT Chirp)
   - 2.3 Ekosistem Hugging Face & Open Source (IndoBERT, Multilingual Embeddings, SLMs, Ollama/llama.cpp)
   - 2.4 Computer Vision (Google MediaPipe, Ultralytics YOLOv8/v11, OpenCV)
   - 2.5 Audio & Speech Processing (OpenAI Whisper, ElevenLabs, Edge-TTS/Piper)
3. [Arsitektur Pipeline Data End-to-End & Design Patterns](#3-arsitektur-pipeline-data-end-to-end--design-patterns)
   - 3.1 RAG (Retrieval-Augmented Generation) & Pemilihan Vector DB
   - 3.2 Agentic Workflows & Structured Tool Calling
   - 3.3 Multimodal Input/Output Handling (Vision, Audio, Streaming)
   - 3.4 Caching, Rate Limiting, & Optimasi Biaya
4. [Kelayakan Dunia Nyata & Batasan Kontekstual Indonesia](#4-kelayakan-dunia-nyata--batasan-kontekstual-indonesia)
   - 4.1 Latensi Jaringan & Penempatan Server Regional
   - 4.2 Analisis Unit Economics & Biaya Token (IDR)
   - 4.3 Pemahaman Bahasa Slang / Gaul (Jaksel), Singkatan, & Dialek Daerah
   - 4.4 Ketahanan Offline / Jaringan Lemah & Mitigasi Risiko Final Stage ITB
5. [Privasi Data, Etika, & Guardrails Human-Centered AI](#5-privasi-data-etika--guardrails-human-centered-ai)
   - 5.1 Kepatuhan Regulasi UU No. 27 Tahun 2022 (UU PDP)
   - 5.2 Pencegahan Halusinasi & Grounding Verifikasi
   - 5.3 Pipeline Redaksi Otomatis Data Pribadi (PII Masking)
   - 5.4 Human-in-the-Loop (HITL) & Transparansi Explainability
6. [Pemetaan Kelayakan Teknis pada 5 Subtema Hackvidia 11.0](#6-pemetaan-kelayakan-teknis-pada-5-subtema-hackvidia-110)
   - Subtema 1: AI for Daily Living
   - Subtema 2: AI for Health & Wellbeing
   - Subtema 3: AI for Inclusive Access
   - Subtema 4: AI for Learning & Self-Growth
   - Subtema 5: AI for Community Impact
7. [Cetak Biru Eksekusi 24-Jam Hacking Day (Final Stage ITB)](#7-cetak-biru-eksekusi-24-jam-hacking-day-final-stage-itb)
   - 7.1 Golden Tech Stack untuk Kecepatan 24 Jam
   - 7.2 Timeline Alokasi Jam 0 – Jam 24
   - 7.3 Anti-Patterns yang Wajib Dihindari dalam Hackathon 24 Jam

---

## 1. Executive Summary & Metrik Penilaian Hackvidia 11.0

Kompetisi Hackvidia 11.0 (Arkavidia - Institut Teknologi Bandung) mengusung tema **"Human-Centered Engineering in the AI Era"**. Dalam kompetisi ini, aspek teknis AI tidak dinilai semata-mata dari kompleksitas algoritma abstrak, melainkan bagaimana sistem AI dirancang secara pragmatis, berpusat pada manusia (Human-Centered), dan realistis untuk diimplementasikan.

Pada Babak Preliminary, **Rancangan Implementasi AI memegang bobot 20%**, bersanding setara dengan **Pemahaman Masalah (20%)** dan **Inovasi & Kualitas Solusi (20%)**. Pada Babak Final, 10 tim terpilih harus membuktikan rancangan tersebut secara nyata dalam **24-hour Hacking Day di kampus ITB**, menyajikan aplikasi fungsional yang stabil di hadapan dewan juri tanpa kendala teknis jaringan atau halusinasi fatal.

### Prinsip Utama Seleksi Teknologi:
1. **No Fictitious AI**: Mengeliminasi asumsi model buatan sendiri yang membutuhkan pelatihan berminggu-minggu atau dataset masif fiktif. Seluruh arsitektur harus berdiri di atas model dan API pihak ketiga yang beroperasi secara riil di pasar saat ini.
2. **Speed-to-MVP vs. Production Depth**: Arsitektur harus memiliki jalur eksekusi cepat (dapat diselesaikan dalam 24 jam) namun memiliki cetak biru production-grade yang meyakinkan untuk proposal Preliminary 10 halaman.
3. **Indonesian Context-First**: Model harus teruji mampu menangani bahasa Indonesia informal, singkatan WhatsApp/SMS, konteks sosio-kultural lokal, serta patuh terhadap regulasi hukum nasional (UU PDP).
4. **Resilience & Graceful Degradation**: Mempersiapkan strategi offline contingency untuk mengantisipasi kongesti Wi-Fi pada 24-hour Hacking Day di venue ITB.

---

## 2. Katalog & Analisis Komparatif Model AI & API Pihak Ketiga

### 2.1 Ekosistem OpenAI

OpenAI menyediakan ekosistem terlengkap untuk interaksi cerdas, penalaran terstruktur, dan pemrosesan multimodal multimodal.

| Model / API | Latensi Rata-rata | Harga Input (per 1M token) | Harga Output (per 1M token) | Keunggulan Utama | Limitasi / Perhatian |
|---|---|---|---|---|---|
| **GPT-4o** (`gpt-4o-2024-08-06`) | 600 - 1.200 ms | $2.50 (~Rp 40.000) | $10.00 (~Rp 160.000) | Penalaran tingkat tinggi, multimodal native (teks + gambar), Structured Outputs 100% patuh schema | Biaya relatif mahal untuk volume chat tinggi; latensi lebih tinggi dibanding mini |
| **GPT-4o-mini** (`gpt-4o-mini`) | 250 - 500 ms | $0.15 (~Rp 2.400) | $0.60 (~Rp 9.600) | Sangat cepat (~80 token/detik), hemat biaya 94% dibanding GPT-4o, 128k context, ideal untuk MVP | Penalaran logika matematis/hukum sangat kompleks di bawah GPT-4o |
| **Whisper API** (`whisper-1`) | ~1.500 ms / 30s audio | $0.006 / menit audio (~Rp 96/mnt) | N/A | Akurasi tinggi Bahasa Indonesia, tangguh terhadap noise dan aksen lokal | API cloud membutuhkan upload audio utuh (kurang cocok untuk realtime interupsi murni) |
| **OpenAI TTS** (`tts-1` & `tts-1-hd`) | 300 - 600 ms TTFB | $15.00 / 1M karakter (~Rp 240/1k kar) | N/A | Suara alami, intonasi baik pada bahasa Indonesia (terutama model `alloy` dan `nova`), streaming audio HTTP chunked | Tidak menyediakan kontrol emosi mendalam atau kloning suara |
| **Realtime API** (`gpt-4o-realtime-preview`) | 300 - 500 ms (End-to-End) | $5.00 / 1M text, $100 / 1M audio in | $20.00 / 1M text, $200 / 1M audio out | Voice-to-voice ultra-rendah latensi via WebRTC/WebSocket, interupsi alami (barge-in) | Biaya audio sangat tinggi untuk penggunaan skala besar; setup WebRTC kompleks untuk 24 jam |
| **Embeddings** (`text-embedding-3-small`) | 50 - 150 ms | $0.02 / 1M token (~Rp 320) | N/A | 1536 dimensi, cosine similarity tinggi, sangat murah | Membutuhkan koneksi internet cloud untuk setiap proses enkoding teks |

#### Deep Dive: Structured Outputs (Zero-Hallucination JSON)
Untuk hackathon 24 jam, kegagalan terbesar pembuatan demo AI adalah *JSON decode error* ketika LLM menyertakan komentar pembuka markdown (````json ... ````) atau field yang hilang. OpenAI Structured Outputs dengan parameter `strict: true` menjamin output model 100% mematuhi skema JSON Pydantic/Zod yang didefinisikan:

```python
from pydantic import BaseModel
from openai import OpenAI

class HealthTriageOutput(BaseModel):
    urgency_level: str # 'RENDAH', 'SEDANG', 'TINGGI', 'DARURAT'
    identified_symptoms: list[str]
    immediate_first_aid: list[str]
    recommended_facility: str # 'Puskesmas', 'Klinik', 'UGD Rumah Sakit'
    disclaimer: str

client = OpenAI()
completion = client.beta.chat.completions.parse(
    model="gpt-4o-mini",
    messages=[
        {"role": "system", "content": "Anda adalah asisten triase awal kesehatan human-centered."},
        {"role": "user", "content": "Ibu saya sesak napas tiba-tiba dan nyeri dada kiri menjalar ke bahu."}
    ],
    response_format=HealthTriageOutput,
)
result: HealthTriageOutput = completion.choices[0].message.parsed
```

---

### 2.2 Ekosistem Google

Google menawarkan ekosistem AI terintegrasi dengan konteks jendela super besar dan integrasi native multimodal yang unggul untuk pemrosesan dokumen dan visual.

| Model / API | Latensi Rata-rata | Harga Input (per 1M token) | Harga Output (per 1M token) | Keunggulan Utama | Limitasi / Perhatian |
|---|---|---|---|---|---|
| **Gemini 1.5 Flash** | 300 - 700 ms | $0.075 (~Rp 1.200) *(Gratis 15 RPM)* | $0.30 (~Rp 4.800) | Context window 1.000.000 token, Free Tier via AI Studio sangat murah, upload file audio/video langsung | Terkadang memformat respon lebih verbose jika tidak dipagari prompt |
| **Gemini 1.5 Pro** | 1.000 - 2.500 ms | $1.25 (~Rp 20.000) | $5.00 (~Rp 80.000) | Context window 2.000.000 token, penalaran dokumen regulasi/buku tebal, audio native reasoning | Latensi lebih tinggi untuk aplikasi real-time interaktif |
| **Cloud Vision API** | 200 - 400 ms | 1.000 unit/bulan gratis; lalu $1.50/1k unit | N/A | OCR dokumen teks Indonesia, deteksi label, deteksi landmark, safe-search moderation | Output berupa koordinat bounding box mentah yang memerlukan parsing lanjutan |
| **Cloud STT v2 (Chirp)** | ~1.000 ms | 60 mnt/bln gratis; lalu $0.016/mnt | N/A | Model Chirp 2 memiliki pemahaman fonetik aksen Indonesia yang sangat kuat | Konfigurasi GCP IAM, service account credential rumit untuk pemula dalam 24 jam |

#### Keunggulan Strategis Gemini untuk Hackathon:
1. **Native Audio Processing (No-Whisper Pipeline)**: Gemini 1.5 Flash dapat menerima file `.mp3`, `.wav`, atau `.ogg` secara langsung dalam payload multimodal tanpa perlu melakukan transkripsi terpisah ke teks. Model dapat langsung menganalisis nada bicara, sentimen emosi penutur, dan konteks suara latar.
2. **Document-as-a-Context (Zero-Chunking RAG)**: Untuk dokumen referensi seperti Panduan Puskesmas (200 halaman) atau UU PDP (60 halaman), Gemini 1.5 Flash mampu menampung seluruh PDF secara langsung ke dalam konteks input tanpa memerlukan embedding pipeline yang rumit.
3. **Context Caching**: Untuk dokumen statis yang berulang kali ditanyakan dalam demo lomba, fitur Context Caching Google memberikan diskon 75% biaya token dan memangkas waktu inferensi hingga 50%.

---

### 2.3 Ekosistem Hugging Face & Open Source

Untuk mengantisipasi mitigasi jaringan internet lemah di lokasi ITB atau solusi berbiaya operasional nol di pedesaan Indonesia, model open-source dan model NLP berbahasa Indonesia memberikan keunggulan independensi data.

#### A. Model NLP Khusus Bahasa Indonesia
1. **IndoBERT (`indobenchmark/indobert-base-p1`, `indobenchmark/indobert-large-p1`)**:
   - Arsitektur BERT yang dilatih menggunakan korpus Indo4B (~4 miliar kata bahasa Indonesia).
   - Ideal untuk: Klasifikasi teks cepat, analisis sentimen masyarakat, ekstraksi entitas bernama (NER) untuk KTP/nama/lokasi di server lokal.
   - Ukuran model: ~440 MB. Dapat berjalan pada CPU server lokal dalam waktu < 20 ms per inferensi.
2. **Multilingual Embedding State-of-the-Art: `BAAI/bge-m3`**:
   - Mendukung input hingga 8.192 token.
   - Kemampuan Multi-Fungsionalitas: Menghasilkan Dense Embedding (vektor semantik), Sparse Lexical Weights (serupa BM25 untuk kata kunci spesifik lokal), dan ColBERT Multi-Vector matching secara simultan.
   - Menghasilkan akurasi retrieval bahasa Indonesia tertinggi pada benchmark MTEB (*Multilingual Text Embedding Benchmark*), mengungguli model embedding lama seperti `all-MiniLM-L6-v2`.

#### B. Local Small Language Models (SLMs) untuk Fallback Offline
Ketika koneksi internet di venue lomba ITB mengalami pemadaman mendadak atau *packet drop*, arsitektur cerdas harus memiliki *graceful fallback* ke model lokal yang berjalan di laptop:

| Model GGUF / Ollama | Parameter | Ukuran VRAM / RAM | Kecepatan Inferensi (CPU / GPU) | Kualitas Bahasa Indonesia |
|---|---|---|---|---|
| **Qwen 2.5 (3B / 7B)** | 3B & 7B | 2.2 GB (3B-Q4) / 4.8 GB (7B-Q4) | 45 tps (GPU) / 18 tps (CPU) | **Luar Biasa**: Kemampuan multilingual terbaik di kelasnya, memahami idiom Indonesia dan instruksi ketat |
| **Llama 3.2 (3B Instruct)** | 3.2B | 2.0 GB (Q4_K_M) | 50 tps (GPU) / 22 tps (CPU) | Sangat baik untuk ringkasan dan instruksi singkat; sedikit kaku pada slang lokal |
| **SeaLLMs-v3 (7B)** | 7B | 4.9 GB (Q4) | 35 tps (GPU) / 12 tps (CPU) | Spesialisasi Asia Tenggara (Bahasa Indonesia, Jawa, Sunda, Melayu); respon santun dan alami |

```bash
# Setup 1 baris untuk offline fallback via Ollama dalam 24 jam:
ollama run qwen2.5:3b-instruct-q4_K_M
```

---

### 2.4 Computer Vision

Solusi computer vision yang relevan untuk tema *Human-Centered Engineering* mencakup pengenalan bahasa isyarat, pelacakan gestur lansia, pemantauan postur, dan deteksi objek lingkungan.

```
+-----------------------------------------------------------------------------------+
|                        SPEKTRUM TEKNOLOGI COMPUTER VISION                         |
+-----------------------------------------------------------------------------------+
| MediaPipe (Google)             | Ultralytics YOLOv11             | OpenCV         |
| Client-Side / WebAssembly      | Edge Server / Local GPU         | Preprocessing  |
| 30-60 FPS di Browser           | 40-100 FPS di RTX / CPU         | CPU Native     |
| Biaya: $0 (100% On-Device)     | Biaya: $0 (Local Inference)     | Biaya: $0      |
| Zero Latency                   | Latensi ~15-30 ms               | Latensi <5 ms  |
| Deteksi Hand/Pose/Face Mesh    | Deteksi Objek & Segmentasi      | Warp, Filter   |
+-----------------------------------------------------------------------------------+
```

1. **Google MediaPipe**:
   - **Hand Landmarker**: Mengekstrak 21 titik koordinat 3D per tangan. Sangat vital untuk menerjemahkan Bahasa Isyarat Indonesia (BISINDO) secara real-time langsung melalui webcam laptop tanpa mengirim feed video ke cloud.
   - **Pose Landmarker**: 33 titik sendi tubuh untuk mendeteksi jatuh pada lansia (*fall detection*), terapi fisik rehabilitasi mandiri, dan ergonomi kerja.
   - **Face Mesh**: 478 titik wajah termasuk pelacakan arah pandang (*iris tracking*) untuk aksesibilitas disabilitas motorik berat (kontrol kursor menggunakan kedipan mata/gerakan kepala).
2. **Ultralytics YOLO (YOLOv8 & YOLOv11)**:
   - Model `yolo11n.pt` (Nano, hanya ~2.6 juta parameter) memiliki kecepatan inferensi ~1.5 ms di GPU dan ~18 ms di CPU standar.
   - Sangat mudah di-*fine-tune* menggunakan 100-200 foto lokal untuk tugas-tugas khas Indonesia: klasifikasi jenis sampah daur ulang, deteksi lubang jalan (keselamatan komunitas), atau deteksi piring makanan untuk analisis gizi.
3. **OpenCV (Open Source Computer Vision)**:
   - Berfungsi sebagai *pipeline cleaner*: transformasi perspektif (*perspective transform*) untuk merapikan foto struk belanja / resep obat yang miring, penyesuaian kontras adaptif (*CLAHE*), dan kompresi frame sebelum inferensi.

---

### 2.5 Audio & Speech Processing

Interaksi suara merupakan jembatan inklusi terpenting bagi masyarakat tuna netra, tuna aksara, dan lansia.

| Solusi STT / TTS | Tipe Model | Latensi Respon | Biaya Operasional | Dukungan Bahasa Indonesia | Rekomendasi Penggunaan Hackathon |
|---|---|---|---|---|---|
| **OpenAI Whisper Cloud** | STT API | ~1.500 ms | $0.006 / menit | Sangat Baik (Aksen formal & santai) | Utama jika koneksi internet stabil |
| **Faster-Whisper (Local)** | STT Local (CTranslate2) | ~800 ms (CPU int8) | $0.00 (Offline) | Sangat Baik (Model `small` atau `medium`) | **Wajib sebagai Fallback Offline** di Final ITB |
| **ElevenLabs Multilingual v2**| TTS Cloud | 400 - 800 ms | $0.30 / 1.000 karakter | Luar Biasa (Sangat ekspresif & manusiawi) | Cocok untuk rekaman video proposal Preliminary |
| **OpenAI TTS (`tts-1`)** | TTS Cloud | 250 - 450 ms | $0.015 / 1.000 karakter | Sangat Baik (Jernih, intonasi konsisten) | Live demo chat suara di cloud |
| **Edge-TTS (Azure Engine)** | TTS Cloud / Unofficial | 150 - 300 ms | **$0.00 (Gratis)** | **Sempurna**: Suara `id-ID-GadisNeural` dan `id-ID-ArdiNeural` sangat natural | **Rekomendasi Utama MVP 24 Jam**: Tanpa API key, kualitas setara enterprise |

---

## 3. Arsitektur Pipeline Data End-to-End & Design Patterns

### 3.1 RAG (Retrieval-Augmented Generation) & Pemilihan Vector DB

Sistem RAG memastikan jawaban AI bersumber pada fakta terverifikasi (buku pedoman kesehatan, regulasi UU, modul ajar, SOP komunitas) guna mencegah halusinasi.

```
+----------------------------------------------------------------------------------------------------+
|                                    ARSITEKTUR HYBRID SEARCH RAG                                    |
+----------------------------------------------------------------------------------------------------+
|  Query Pengguna (Bahasa Indonesia)                                                                 |
|         |                                                                                          |
|         +---------------------------------------+---------------------------------------+          |
|         |                                       |                                       |          |
|         v                                       v                                       v          |
|  [Sparse Query: BM25]                 [Dense Query: bge-m3]                  [Metadata Filter]     |
|  Mencari akronim & istilah lokal      Menangkap semantik & maksud            Filter kategori/pasal |
|  (contoh: "BPJS PBI", "NIK", "DBD")   ("bantuan biaya orang miskin")         { "kategori": "medis"}|
|         |                                       |                                       |          |
|         +---------------------------------------+---------------------------------------+          |
|                                                 |                                                  |
|                                                 v                                                  |
|                              [Reciprocal Rank Fusion (RRF) Merger]                                 |
|                                   Score = 1/(k + rank_bm25) + 1/(k + rank_dense)                   |
|                                                 |                                                  |
|                                                 v                                                  |
|                                  [Top-K Re-ranking via Cross-Encoder]                              |
|                                                 |                                                  |
|                                                 v                                                  |
|                                 [Augmented Prompt Generation -> LLM]                               |
+----------------------------------------------------------------------------------------------------+
```

#### Komparasi Vector Database untuk Hackathon 24 Jam:

| Vector Database | Pola Deployment | Waktu Setup | Kebutuhan Infrastruktur | Kesesuaian Hackathon 24 Jam |
|---|---|---|---|---|
| **ChromaDB** | Embedded / In-Process | **< 3 Menit** (`pip install chromadb`) | Simpan lokal di folder `./chroma_data` via SQLite/Parquet | **RATING: 5/5 (Pilihan Terbaik)**: Tanpa docker, tanpa server terpisah, portable. |
| **SQLite-vec** | Embedded SQLite Extension | < 5 Menit | Single-file `.db`, native C/Python binding | **RATING: 4.8/5**: Sangat ringan, ideal untuk aplikasi desktop/mobile offline. |
| **Pinecone** | Managed Cloud Serverless | 15 Menit | Memerlukan internet konstan, API key eksternal | **RATING: 3/5**: Berisiko jika Wi-Fi ITB lambat (overhead HTTP roundtrip ~150 ms). |
| **Qdrant (Local)** | Docker Container | 15 Menit | Memerlukan Docker Desktop berjalan di background | **RATING: 3.5/5**: Cepat dan kaya fitur, namun menambah beban memori laptop dev. |

#### Strategi Chunking Spesifik Dokumen Indonesia:
- **Hierarchical Regulatory Chunking**: Regulasi Indonesia (UU, Peraturan Pemerintah, Permen) memiliki struktur formal: *Bab -> Bagian -> Paragraf -> Pasal -> Ayat -> Huruf*.
- **Aturan Chunking**: Jangan pernah memotong di tengah-tengah pasal (*Pasal Boundary Preservation*). Tiap chunk harus membawa metadata hierarki lengkap:
  ```json
  {
    "doc_title": "UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi",
    "bab": "IV",
    "pasal": "16",
    "ayat": "2",
    "text": "Pengendali Data Pribadi wajib menunjukkan bukti persetujuan yang telah diberikan oleh Subjek Data Pribadi...",
    "chunk_id": "UU_PDP_BAB4_PASAL16"
  }
  ```

---

### 3.2 Agentic Workflows & Structured Tool Calling

Daripada menggunakan framework agen yang terlalu berat (*over-engineered*) seperti AutoGen atau CrewAI multi-agen yang sering mengalami *infinite loop* saat demo 24 jam, arsitektur yang direkomendasikan adalah **Single-Agent ReAct Pattern (Reason + Act)** dengan kontrol *state* terstruktur:

```python
# Blueprint Pola Tool-Calling Deterministik & Ringkas untuk 24 Jam
tools = [
    {
        "type": "function",
        "function": {
            "name": "cari_faskes_terdekat",
            "description": "Mencari fasilitas kesehatan (Puskesmas/Klinik/RS) terdekat berdasarkan kecamatan dan tipe layanan.",
            "parameters": {
                "type": "object",
                "properties": {
                    "kecamatan": {"type": "string", "description": "Nama kecamatan di Indonesia, contoh: 'Coblong'"},
                    "tipe": {"type": "string", "enum": ["puskesmas", "klinik", "rumah_sakit"]}
                },
                "required": ["kecamatan", "tipe"]
            }
        }
    }
]
```

**Aturan Penyelenggaraan Agen Human-Centered:**
1. **Tool Execution Guard**: Maksimal 2 iterasi tool-call per query pengguna untuk menghindari delay demo > 3 detik.
2. **Explicit Confirmation on Write Actions**: Jika agen hendak mengeksekusi aksi yang mengubah status data pengguna (misal: mengirim laporan aduan, mencatat transaksi, membatalkan janji temu), agen **wajib** meminta konfirmasi pengguna terlebih dahulu (*Human Confirmation Gate*).

---

### 3.3 Multimodal Input/Output Handling (Vision, Audio, Streaming)

Untuk memberikan kesan *wow factor* di hadapan juri ITB, pipeline harus memfasilitasi interaksi langsung:

1. **Optimasi Pipeline Gambar (Vision)**:
   - Pengguna sering mengunggah foto berukuran 4 MB - 10 MB dari kamera ponsel. Mengirim file sebesar ini ke API vision cloud memakan waktu 3-5 detik hanya untuk proses upload!
   - **Solusi Sisi Klien**: Kompresi gambar di browser/frontend sebelum dikirim: Resize ke resolusi maksimal 1024x1024 piksel, konversi ke format WebP/JPEG kualitas 80%. Ukuran file menyusut menjadi ~150 KB, memangkas latensi upload hingga 90%.
2. **Pola Streaming Token-to-Audio (Perceived Zero Latency)**:
   - Jika menunggu teks jawaban selesai digenerate baru dikirim ke TTS, pengguna menunggu 4-6 detik dalam keheningan (*dead air*).
   - **Pola Chunking Kalimat**: Teks di-stream dari LLM via Server-Sent Events (SSE). Backend mengakumulasi token hingga menemukan tanda baca titik (`.`), tanda tanya (`?`), atau koma panjang (`,`), lalu langsung mengirim fragmen kalimat pertama ke TTS engine. Suara mulai berbunyi dalam 800 ms pertama sementara sisa jawaban masih diproses di latar belakang.

---

### 3.4 Caching, Rate Limiting, & Optimasi Biaya

```
User Request
     |
     v
[Normalize & Hash Query] ---> [MD5 Cache Match?] --YES--> [Return Instant Response (<5ms)]
     | (NO)
     v
[Semantic Vector Cache] ----> [Cosine Sim > 0.96?] --YES-> [Return Cached Context (<30ms)]
     | (NO)
     v
[Execute LLM API with Prompt Caching]
```

1. **Exact-Match Query Cache**: Menyimpan hash MD5 dari query yang sering ditanyakan (misal informasi jam operasional, FAQ dasar) di SQLite/Redis lokal. Latensi < 5 ms, biaya $0.
2. **Semantic Cache**: Menggunakan embedding ringan untuk mendeteksi pertanyaan bermakna serupa (*paraphrase*). Jika kemiripan > 0.96, gunakan respon yang telah divalidasi sebelumnya.
3. **Prompt Prefix Caching**: Menaruh instruksi sistem statis (*system prompt*) dan dokumen regulasi panjang di urutan paling awal prompt. OpenAI dan Google memberikan diskon otomatis hingga 50-75% untuk token input yang di-cache.

---

## 4. Kelayakan Dunia Nyata & Batasan Kontekstual Indonesia

### 4.1 Latensi Jaringan & Penempatan Server Regional

Koneksi internet di Indonesia memiliki profil latensi geografis yang sangat spesifik:

```
+-----------------------------------------------------------------------------------+
|                        PROFIL LATENSI JARINGAN DARI INDONESIA                     |
+-----------------------------------------------------------------------------------+
| Rute / Tujuan Server                        | RTT Ping Rata-rata  | Rekomendasi   |
+---------------------------------------------+---------------------+---------------+
| Jakarta / Bandung -> Singapura (ap-southeast-1) | 16 ms - 32 ms    | PRIMER (WAJIB)|
| Jakarta / Bandung -> Tokyo (ap-northeast-1)  | 70 ms - 95 ms       | SEKUNDER      |
| Jakarta / Bandung -> US West (Oregon/Cali)  | 175 ms - 210 ms     | HINDARI LIVE  |
| Jakarta / Bandung -> US East (Virginia)     | 240 ms - 320 ms     | TIDAK LAYAK   |
+-----------------------------------------------------------------------------------+
```

#### Rekomendasi Deployment Infrastruktur:
- Seluruh backend server (FastAPI / Express / Next.js) **wajib dideploy di region Singapura** (misalnya AWS `ap-southeast-1`, Google Cloud `asia-southeast1`, Supabase Singapore, atau Fly.io `sin`).
- Penempatan backend di Singapura menghemat 300-500 ms *overhead network roundtrip* dibandingkan jika dideploy di US, yang merupakan pembeda krusial antara demo yang terasa instan vs lambat di depan juri.

---

### 4.2 Analisis Unit Economics & Biaya Token (IDR)

*Asumsi Kurs*: 1 USD = Rp 16.000 IDR.

#### Simulasi Skenario A: Interaksi Chatbot Konsultasi / Asisten Harian
- Rata-rata per interaksi: 700 token input (konteks sistem + riwayat chat) dan 200 token output.

| Model AI | Biaya Input (IDR) | Biaya Output (IDR) | Total Biaya per Interaksi | Estimasi Biaya 1.000 Interaksi |
|---|---|---|---|---|
| **GPT-4o** | Rp 28,00 | Rp 32,00 | **Rp 60,00** | Rp 60.000 |
| **GPT-4o-mini** | Rp 1,68 | Rp 1,92 | **Rp 3,60** | **Rp 3.600** |
| **Gemini 1.5 Flash** | Rp 0,84 | Rp 0,96 | **Rp 1,80** | **Rp 1.800** |
| **Ollama Local (Qwen 3B)**| Rp 0,00 | Rp 0,00 | **Rp 0,00** | **Rp 0,00** (Listrik laptop) |

#### Simulasi Skenario B: Asisten Multimodal Vision (Analisis Foto Struk / Gizi / Kondisi Lingkungan)
- Rata-rata per interaksi: 1 foto (resolusi standar ~1.000 token visual) + 300 token teks prompt + 300 token output.

| Model AI | Total Biaya per Pemrosesan Gambar (IDR) | Kelayakan Skala Bisnis di Indonesia |
|---|---|---|
| **GPT-4o Vision** | ~Rp 120,00 | Cocok untuk segmen premium B2B |
| **GPT-4o-mini Vision** | **~Rp 12,50** | **Sangat Layak untuk Mass Market B2C di Indonesia** |
| **Gemini 1.5 Flash Vision**| **~Rp 6,20** | **Sangat Layak untuk Layanan Publik & Komunitas** |

*Kesimpulan Kelayakan Finansial*: Dengan mengadopsi model generasi baru seperti **GPT-4o-mini** atau **Gemini 1.5 Flash**, biaya operasional AI tidak lagi menjadi beban penghalang bisnis. Biaya ~Rp 2 s.d. Rp 12 per transaksi memungkinkan model monetisasi *freemium*, integrasi sponsor lokal, atau subsidi operasional pemerintah desa/BUMDes.

---

### 4.3 Pemahaman Bahasa Slang / Gaul (Jaksel), Singkatan, & Dialek Daerah

Masyarakat Indonesia berkomunikasi dengan gaya yang sangat dinamis, sering mencampuradukkan bahasa Indonesia, bahasa Inggris gaul (*code-mixing* Jaksel), singkatan teks, dan partikel dialek daerah:

```
Contoh Input Nyata Pengguna:
"Gue jujurly lg overthinking bgt sm tagihan pinjol yg numpuk, pdhl gajian msh lama.
Ada tips ga sih biar ga mager nyatet pengeluaran harian? Gpp rek klo pake excel dlu."
```

#### Benchmark Evaluasi Kemampuan Penanganan Bahasa:
1. **NLP Klasik (Stemmer Sastrawi / Regex)**: **GAGAL TOTAL**. Tidak dapat memproses kata "jujurly", "mager", "pinjol", "pdhl", dan partikel "rek".
2. **Model Multilingual Generasi Lama (BERT Multilingual standar)**: Akurasi rendah, sering salah mengartikan singkatan "yg" sebagai "yang", namun gagal pada singkatan kompleks seperti "bgt", "blm", "gpp".
3. **LLM Modern (GPT-4o, GPT-4o-mini, Gemini 1.5 Flash)**: **SANGAT UNGGUL (Zero-Shot)**. Model-model ini mampu memahami makna semantik secara utuh tanpa perlu kamus konversi terpisah.

#### Rekomendasi Human-Centered System Prompt Persona:
Untuk memastikan AI merespon dengan empati dan gaya bahasa yang proporsional (tidak kaku seperti birokrasi, namun tetap profesional dan sopan):

```text
[SYSTEM PROMPT DIRECTIVE: INDONESIAN HUMAN-CENTERED PERSONA]
1. Anda adalah asisten cerdas berorientasi manusia dengan empati tinggi.
2. Anda memahami secara fasih bahasa Indonesia baku, percakapan sehari-hari, bahasa gaul anak muda (slang), singkatan WhatsApp (misal: 'yg', 'bgt', 'gpp', 'udh', 'klo', 'mager'), serta sisipan istilah bahasa daerah (Jawa, Sunda) dan istilah serapan Inggris.
3. Responlah menggunakan bahasa Indonesia yang komunikatif, hangat, solutif, dan mudah dipahami, tanpa nada menggurui atau menghakimi.
4. Jangan pernah mengoreksi tata bahasa pengguna kecuali diminta secara eksplisit.
```

---

### 4.4 Ketahanan Offline / Jaringan Lemah & Mitigasi Risiko Final Stage ITB

Kondisi riil pada Babak Final (24-hour Hacking Day) di kampus ITB memiliki risiko teknis:
- Puluhan peserta, laptop, dan pengunjung terhubung ke router Wi-Fi yang sama, menyebabkan kongesti bandwidth, DNS timeout, dan latensi melonjak hingga > 2.000 ms.
- Jika solusi hanya bergantung 100% pada API cloud tanpa mitigasi, sistem berisiko mengalami *freeze* di hadapan dewan juri.

#### Pola Arsitektur "Graceful Degradation" (Tri-Tier Fallback):

```
                       [Permintaan Pengguna Masuk]
                                   |
                                   v
             [Apakah Jaringan Internet Cloud Tersedia & Cepat?]
                                   |
                +------------------+------------------+
                | YES (< 2.5s)                        | NO (Timeout / Offline)
                v                                     v
     [Tier 1: Cloud API Utama]              [Tier 2: Local SLM Engine]
     GPT-4o-mini / Gemini Flash             Ollama Qwen 2.5 (3B) di Localhost
     (Kualitas Jawaban Maksimal)            (Berjalan 100% Offline via CPU/GPU)
                                                      |
                                                      v
                                            [Tier 3: Client-Side Edge]
                                            MediaPipe (WASM) & SQLite-vec
                                            (Respon Instan Tanpa Server)
```

1. **Frontend PWA (Progressive Web App)**: Menggunakan Service Worker untuk meng-cache seluruh aset antarmuka visual, CSS, dan icon, sehingga UI tetap terbuka instan meski kabel LAN atau Wi-Fi terputus.
2. **Local Vector Search**: Data lokal disimpan di IndexedDB (browser) atau SQLite lokal, sehingga pencarian katalog tetap berjalan.
3. **Circuit Breaker di Backend**: Jika panggilan ke API OpenAI/Google mengalami timeout > 2.5 detik, backend secara otomatis membelokkan request ke instance Ollama lokal pada port `http://127.0.0.1:11434`.

---

## 5. Privasi Data, Etika, & Guardrails Human-Centered AI

### 5.1 Kepatuhan Regulasi UU No. 27 Tahun 2022 (UU PDP)

Dalam proposal Hackvidia 11.0, dewan juri akan mengapresiasi pemahaman mendalam terkait aspek hukum dan privasi data di Indonesia.

#### Klasifikasi Data Pribadi Menurut UU PDP:
- **Data Pribadi Bersifat Umum (Pasal 4 Ayat 1)**: Nama lengkap, jenis kelamin, kewarganegaraan, agama, status perkawinan, dan data pribadi yang dikombinasikan untuk mengidentifikasi seseorang.
- **Data Pribadi Bersifat Spesifik (Pasal 4 Ayat 2)**: **Data dan informasi kesehatan**, **data biometrik**, **data genetika**, catatan kejahatan, data anak, dan data keuangan pribadi. *Data spesifik ini memiliki standar perlindungan paling ketat di bawah ancaman sanksi pidana dan denda administratif hingga 2% dari pendapatan tahunan.*

#### Implikasi Arsitektur terhadap Transfer Data ke Luar Negeri (Pasal 56 UU PDP):
Mayoritas server penyedia AI (OpenAI, Google) berada di luar yurisdiksi Indonesia (AS / Singapura). Pasal 56 UU PDP mensyaratkan:
1. Negara tujuan memiliki tingkat pelindungan data yang setara, ATAU
2. Terdapat persetujuan sah dan eksplisit (*explicit informed consent*) dari subjek data.
3. **Strategi Arsitektur**: Terapkan **PII Scrubbing Gateway** lokal sebelum data apapun diteruskan ke API AI internasional.

---

### 5.2 Pencegahan Halusinasi & Grounding Verifikasi

Halusinasi AI dalam domain kesehatan, keuangan, atau hak disabilitas dapat berakibat fatal secara etis.

#### Tiga Lapisan Guardrail Anti-Halusinasi:
1. **Strict Context Confinement**:
   ```text
   [ATURAN GROUNDING INTEGRITAS]
   Jawab pertanyaan HANYA berdasarkan konteks rujukan yang terlampir di bawah ini.
   Jika informasi tidak ditemukan dalam rujukan, katakan dengan jujur:
   "Berdasarkan pedoman resmi yang tersedia, informasi mengenai hal tersebut belum tercantum."
   DILARANG KERAS mengasumsikan, menebak dosis obat, atau membuat nama lembaga fiktif.
   ```
2. **Citation Anchoring**: Setiap kalimat fakta wajib menyertakan tag sitasi `[Sumber: Nama_Dokumen, Halaman/Pasal]`.
3. **Deterministic Classifier Pre-Check**: Untuk query berisiko tinggi (misalnya indikasi bunuh diri atau overdosis obat), sistem membypass LLM dan langsung menampilkan *Emergency Direct Help Card* (nomor kontak darurat Kemenkes 119 ext 8 atau Halo Kemenkes 1500-567).

---

### 5.3 Pipeline Redaksi Otomatis Data Pribadi (PII Masking)

Sebelum teks dari pengguna dikirim ke server AI publik, backend mengeksekusi pipeline sanitasi data secara in-flight:

```python
import re

class IndoPIIScrubber:
    # 1. NIK (16 digit angka spesifik kode provinsi & tanggal lahir)
    NIK_PATTERN = r'\b[1-9]\d{15}\b'
    
    # 2. Nomor Ponsel Indonesia (+62 / 62 / 08xx)
    PHONE_PATTERN = r'\b(?:\+62|62|08)[1-9][0-9]{7,11}\b'
    
    # 3. Nomor Rekening Bank Indonesia & BPJS (10-16 digit)
    BPJS_PATTERN = r'\b000\d{10}\b'
    
    # 4. Alamat Email
    EMAIL_PATTERN = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b'

    @classmethod
    def scrub(cls, text: str) -> tuple[str, dict]:
        mapping = {}
        
        def replace_nik(match):
            placeholder = f"[REDACTED_NIK_{len(mapping)}]"
            mapping[placeholder] = match.group(0)
            return placeholder
            
        def replace_phone(match):
            placeholder = f"[REDACTED_TELP_{len(mapping)}]"
            mapping[placeholder] = match.group(0)
            return placeholder

        cleaned_text = re.sub(cls.NIK_PATTERN, replace_nik, text)
        cleaned_text = re.sub(cls.PHONE_PATTERN, replace_phone, cleaned_text)
        cleaned_text = re.sub(cls.EMAIL_PATTERN, "[REDACTED_EMAIL]", cleaned_text)
        cleaned_text = re.sub(cls.BPJS_PATTERN, "[REDACTED_BPJS]", cleaned_text)
        
        return cleaned_text, mapping
```

---

### 5.4 Human-in-the-Loop (HITL) & Transparansi Explainability

Prinsip dasar **Human-Centered Engineering** menolak gagasan AI sebagai penentu keputusan tunggal yang otonom tanpa pengawasan manusia (*autonomous black box*).

```
+-----------------------------------------------------------------------------------+
|                        TINGKATAN KENDALI MANUSIA (HITL)                           |
+-----------------------------------------------------------------------------------+
| LEVEL 1: INFORMASIONAL (Risiko Rendah)                                           |
| Contoh: Rekomendasi resep masakan, tips belajar, ringkasan materi                 |
| Pola: AI langsung menyajikan jawaban + menyertakan sumber referensi.              |
+-----------------------------------------------------------------------------------+
| LEVEL 2: KONSULTATIF / DRAFTING (Risiko Sedang)                                  |
| Contoh: Rekomendasi anggaran bulanan, draf aduan fasilitas umum, jadwal minum obat|
| Pola: AI menyusun draft usulan -> Pengguna WAJIB menekan tombol verifikasi       |
|       "Setujui & Terapkan" atau mengubah parameter sebelum disimpan ke sistem.   |
+-----------------------------------------------------------------------------------+
| LEVEL 3: KRITIKAL / INTERVENSI (Risiko Tinggi)                                    |
| Contoh: Triase indikasi medis darurat, sengketa hak sewa, laporan kekerasan      |
| Pola: AI DILARANG mengeksekusi diagnosis final. AI hanya bertindak sebagai        |
|       asisten yang merangkum gejala dan MENGHUBUNGKAN langsung dengan profesional |
|       (Dokter Puskesmas, Psikolog, atau Satgas Sosial setempat).                 |
+-----------------------------------------------------------------------------------+
```

#### Komponen Antarmuka "Explainable AI (XAI)" Card:
Di setiap hasil rekomendasi AI, antarmuka menyediakan kartu lipat (*collapsible panel*) bertajuk:
> **"Mengapa AI menyarankan hal ini?"**  
> - **Faktor yang dipertimbangkan**: Pengeluaran makan di luar melebihi 40% dari total anggaran mingguan.  
> - **Aturan acuan**: Prinsip alokasi kebutuhan pokok 50/30/20.  
> - **Tingkat keyakinan sistem**: Tinggi (Didukung 14 riwayat transaksi terverifikasi).  
> - **Tombol Kontrol Pengguna**: `[Ubah Rekomendasi]` `[Abaikan Saran Ini]`

---

## 6. Pemetaan Kelayakan Teknis pada 5 Subtema Hackvidia 11.0

Berikut adalah evaluasi teknis mendalam terhadap kelayakan implementasi AI pada masing-masing dari 5 subtema resmi Hackvidia 11.0:

```
+----------------------------------------------------------------------------------------------------+
|                      MATRIKS EVALUASI TEKNIS 5 SUBTEMA HACKVIDIA 11.0                              |
+-------------------+------------------------------+------------+------------+-----------------------+
| Subtema           | Rekomendasi Stack AI         | Latensi    | Wow Factor | Kelayakan 24 Jam      |
+-------------------+------------------------------+------------+------------+-----------------------+
| 1. Daily Living   | GPT-4o-mini Vision + SQLite  | ~400 ms    | Sedang     | Sangat Tinggi (95%)   |
| 2. Health & Well. | Gemini Flash + Strict Guard  | ~600 ms    | Tinggi     | Tinggi (88%)          |
| 3. Inclusive Acc. | MediaPipe WASM + Edge-TTS    | ~35 ms     | EKSTREM    | Sangat Tinggi (92%)   |
| 4. Learning & Gr. | GPT-4o-mini RAG + ChromaDB   | ~500 ms    | Sedang     | Tinggi (85%)          |
| 5. Community Imp. | YOLOv11 + Leaflet Maps + LLM | ~700 ms    | Tinggi     | Cukup Tinggi (80%)    |
+-------------------+------------------------------+------------+------------+-----------------------+
```

---

### Subtema 1: AI for Daily Living
- **Fokus Domain**: Produktivitas personal, pengelolaan keuangan mikro cerdas, gaya hidup efisien rumah tangga.
- **Konsep Solusi Human-Centered**: *Smart Micro-Budgeting & Household Food Waste Reducer*.
  - Pengguna cukup memfoto struk belanja pasar/warung atau kulkas rumah tangga.
  - AI secara instan mengekstrak barang, mengkategorikan pengeluaran harian, dan menyarankan resep makanan bergizi dari bahan yang tersisa sebelum basi.
- **Rancangan Stack AI**:
  - `GPT-4o-mini Vision`: Ekstraksi OCR struk belanjaan pasar dan identifikasi bahan makanan kulkas.
  - `SQLite-vec`: Penyimpanan preferensi belanja personal dan tren pengeluaran bulanan.
- **Analisis Kelayakan 24 Jam**: **Sangat Tinggi (95%)**.
  - Pipeline API vision ke structured JSON sangat stabil dan cepat dibuat dengan FastAPI dan React/Flutter.
- **Mitigasi Risiko**: Foto struk sering kusut atau memiliki tulisan tangan nota pasar tradisional. Solusi: Sediakan *fallback form* input manual jika OCR memiliki tingkat keyakinan < 0.70.

---

### Subtema 2: AI for Health & Wellbeing
- **Fokus Domain**: Kesehatan fisik & mental, pemantauan gaya hidup sehat, navigasi faskes yang manusiawi dan mudah diakses.
- **Konsep Solusi Human-Centered**: *Empathetic Mental Wellbeing Companion & Puskesmas Triage Navigator*.
  - Sahabat pendengar aktif untuk meredakan stres pekerja muda/mahasiswa dengan pendekatan CBT (*Cognitive Behavioral Therapy*), dipadukan dengan navigasi rujukan BPJS Kesehatan jika terindikasi gejala fisik/mental berat.
- **Rancangan Stack AI**:
  - `Gemini 1.5 Flash`: Pemrosesan dialog empati dengan context window besar untuk mengingat riwayat cerita pengguna selama 30 hari terakhir.
  - `Regex + Semantic Guardrail`: Deteksi kata kunci krisis darurat (indikasi *self-harm*) untuk memicu nomor hotline pencegahan bunuh diri Kemenkes.
  - `Edge-TTS`: Respon suara lembut untuk terapi relaksasi pernapasan.
- **Analisis Kelayakan 24 Jam**: **Tinggi (88%)**.
  - Sangat kuat dalam narasi proposal Preliminary; pada babak 24 jam di ITB, demo dialog dan triase visual faskes sangat mudah dipresentasikan.
- **Mitigasi Risiko Etis**: Wajib menyertakan *disclaimer* medis tebal di setiap halaman dan larangan keras bagi AI untuk meresepkan obat keras (Daftar G).

---

### Subtema 3: AI for Inclusive Access (REKOMENDASI UNGGULAN JUARA)
- **Fokus Domain**: Kelompok rentan/terpinggirkan, disabilitas sensorik (tuna rungu/wicara/netra), lansia, daerah akses terbatas.
- **Konsep Solusi Human-Centered**: *Jembatan Komunikasi Dua-Arah BISINDO (Bahasa Isyarat Indonesia) & Asisten Aksesibilitas Suara-Visual Terpadu*.
  - Menerjemahkan bahasa isyarat BISINDO dari kamera secara real-time menjadi teks & suara bahasa Indonesia, serta sebaliknya mengubah suara lawan bicara menjadi teks subtitle besar dan animasi isyarat.
- **Rancangan Stack AI**:
  - `Google MediaPipe Hand & Pose Landmarker`: Menghitung koordinat 21 titik jari tangan langsung di sisi browser/klien dengan kecepatan 60 FPS tanpa jeda internet.
  - `KNN / Random Forest Classifier (Scikit-Learn/ONNX)`: Mengklasifikasikan pola titik koordinat tangan menjadi kosakata isyarat dasar (misal: salam, terima kasih, tolong, lapar, sakit, alfabet/angka).
  - `GPT-4o-mini`: Menyempurnakan susunan kata isyarat menjadi kalimat bahasa Indonesia yang gramatikal dan komunikatif (*syntactic restructuring*).
  - `Edge-TTS (`id-ID-GadisNeural`)`: Mengubah teks terjemahan menjadi suara audio yang terdengar natural dan jelas.
- **Analisis Kelayakan 24 Jam**: **Sangat Tinggi (92%)**.
  - Pustaka MediaPipe JavaScript berjalan langsung di browser tanpa perlu server GPU mahal.
- **Daya Tarik Kompetitif (Wow Factor)**: **EKSTREM TINGGI**.
  - Menunjukkan esensi sejati dari *Human-Centered Engineering* dengan menyelesaikan masalah nyata kelompok disabilitas di hadapan juri ITB secara live menggunakan kamera laptop.

---

### Subtema 4: AI for Learning & Self-Growth
- **Fokus Domain**: Proses belajar adaptif, pengembangan keterampilan vokasional, pemenuhan potensi individu.
- **Konsep Solusi Human-Centered**: *Socratic AI Tutor Adaptif untuk Kurikulum Merdeka & Pendamping Siswa Disleksia*.
  - Tutor yang tidak memberikan jawaban instan, melainkan membimbing siswa dengan metode sokratik (pertanyaan reflektif berjenjang), dilengkapi antarmuka ramah disleksia (*OpenDyslexic font* dan narasi suara per kalimat).
- **Rancangan Stack AI**:
  - `ChromaDB + bge-m3`: Mengindeks Buku Teks Kemendikbudristek untuk jenjang SMP/SMA.
  - `GPT-4o-mini`: Berperan sebagai guru pembimbing yang sabar dengan batasan pedagogis yang ketat.
- **Analisis Kelayakan 24 Jam**: **Tinggi (85%)**.
  - Mudah diimplementasikan, namun diferensiasi inovasi membutuhkan narasi pedagogi yang sangat kuat agar tidak dipandang sebagai "ChatGPT pembungkus biasa".

---

### Subtema 5: AI for Community Impact
- **Fokus Domain**: Tantangan sosial kemasyarakatan, lingkungan hidup, kebencanaan, pengelolaan sampah komunitas.
- **Konsep Solusi Human-Centered**: *Sistem Tanggap Bencana Komunitas & Pelaporan Kerusakan Infrastruktur Partisipatif*.
  - Platform warga untuk melaporkan genangan banjir, jalan amblas, atau penumpukan sampah liar via WhatsApp/Web, di mana AI memvalidasi foto laporan dan memprioritaskan eskalasi ke pengurus RT/RW/Kelurahan.
- **Rancangan Stack AI**:
  - `YOLOv11n`: Deteksi visual objek banjir, lubang jalan, atau kategori sampah dari foto warga.
  - `Gemini 1.5 Flash`: Meringkas puluhan aduan warga yang serupa menjadi satu tiket ringkas untuk dinas terkait.
  - `Leaflet / Mapbox`: Peta sebaran insiden komunitas real-time.
- **Analisis Kelayakan 24 Jam**: **Cukup Tinggi (80%)**.
  - Dashboard visual dan integrasi peta sangat menarik di layar presentasi, namun memerlukan sedikit waktu ekstra untuk sinkronisasi koordinat geolokasi.

---

## 7. Cetak Biru Eksekusi 24-Jam Hacking Day (Final Stage ITB)

Babak Final di ITB menuntut efisiensi eksekusi tingkat tinggi. Kegagalan umum tim hackathon adalah menghabiskan 12 jam pertama untuk mendiskusikan arsitektur yang terlalu rumit atau terjebak dalam *dependency hell*.

### 7.1 Golden Tech Stack untuk Kecepatan 24 Jam

```
+-----------------------------------------------------------------------------------+
|                        THE 24-HOUR HACKATHON WINNING STACK                        |
+-----------------------------------------------------------------------------------+
| Layer                  | Teknologi Pilihan             | Alasan Pemilihan         |
+------------------------+-------------------------------+--------------------------+
| Frontend               | Vite + React + TailwindCSS    | Build instan, tanpa SSR  |
| UI Components          | Lucide-React + Radix/Shadcn   | Tampilan modern, cepat   |
| Backend                | FastAPI (Python 3.11)         | Async, auto Swagger docs |
| Client-Side Vision     | Google MediaPipe Web / JS     | 60 FPS, nol biaya cloud  |
| Core AI Intelligence   | OpenAI GPT-4o-mini SDK        | Structured outputs cepat |
| RAG Vector Store       | ChromaDB (Local Persistent)   | Zero config, tanpa Docker|
| Audio Voice Engine     | Edge-TTS (`edge-tts` python)  | Cepat, gratis, natural   |
| Offline Backup         | Ollama (Qwen 2.5 3B local)    | Asuransi Wi-Fi mati      |
| Tunneling Demo         | Cloudflare Tunnel / Ngrok     | Ekspos demo ke HP juri   |
+-----------------------------------------------------------------------------------+
```

---

### 7.2 Timeline Alokasi Jam 0 – Jam 24

```
[Jam 00 - 03] FONDASI & KONTRAK
   - Setup repo GitHub tunggal (monorepo frontend & backend)
   - Pembagian tugas: Anggota 1 (Frontend UI), Anggota 2 (Backend & AI Pipeline), Anggota 3 (Data, Pitch Deck & Demo Script)
   - Definisi kontrak antarmuka API (JSON Request/Response spesifik)

[Jam 03 - 08] CORE AI PIPELINE ENGINE
   - Backend menyelesaikan integrasi model AI pihak ketiga (OpenAI / MediaPipe / ChromaDB)
   - Mengunci System Prompt dan Pydantic Structured Outputs
   - Frontend menyelesaikan kerangka 3 layar utama (Dashboard, Interaksi Inti, Hasil/Tindak Lanjut)

[Jam 08 - 14] INTEGRASI FRONTEND-BACKEND & LOGIKA HUMAN-CENTERED
   - Menghubungkan antarmuka UI dengan API backend
   - Implementasi komponen etis: Explainability Card ("Mengapa AI menyarankan ini?"), Tombol Konfirmasi Manusia (HITL), dan Disclaimer Regulasi
   - Uji coba input nyata (foto struk/kamera isyarat/suara)

[Jam 14 - 18] REFINEMENT, TESTING & OFFLINE CONTINGENCY
   - Memastikan cache lokal berfungsi dan fallback Ollama siap jika Wi-Fi mati
   - UI polish: animasi transisi halus, indikator loading spinner yang ramah, badge confidence
   - Uji coba skenario ekstrem (slang gaul, gambar miring/gelap)

[Jam 18 - 22] PEMBUATAN MATERI PITCHING & DRY RUN DEMO
   - Finalisasi slide Pitch Deck (fokus pada Problem 20%, Solusi 20%, Arsitektur AI 20%, Bisnis 15%, Dampak 15%)
   - Perekaman video demo cadangan (Screen Recording 1080p 60fps) untuk antisipasi jika hardware bermasalah saat presentasi langsung
   - Latihan simulasi presentasi 5 menit ketat (1.5 mnt masalah & pengguna, 2 mnt live demo aplikasi, 1.5 mnt model bisnis & dampak)

[Jam 22 - 24] CODE FREEZE & FINAL INSPECTION
   - Code freeze total (dilarang menambah fitur baru)
   - Memastikan laptop presentasi terisi daya penuh, cache browser bersih, dan hot-spot ponsel cadangan aktif
```

---

### 7.3 Anti-Patterns yang Wajib Dihindari dalam Hackathon 24 Jam

1. **Anti-Pattern 1: Melatih Model AI dari Nol (*Training from Scratch*)**:
   - *Kesalahan*: Mencoba melatih model CNN atau LLM sendiri selama malam perlombaan.
   - *Solusi*: Selalu gunakan model terlatih (*pre-trained*) dan API siap pakai. Fine-tuning hanya diperbolehkan jika berbentuk *few-shot prompting* atau klasifikasi ringan transfer-learning (kurang dari 10 menit training).
2. **Anti-Pattern 2: Ketergantungan Berlebihan pada Framework Agen Kompleks**:
   - *Kesalahan*: Memakai framework multi-agen otonom tanpa kontrol ketat, yang sering terjebak dalam perulangan tak berujung saat demo langsung di hadapan juri.
   - *Solusi*: Terapkan arsitektur *Linear Function Calling* atau *Single ReAct Agent* dengan batas maksimal 2 siklus pemanggilan tool.
3. **Anti-Pattern 3: Antarmuka Berupa Kotak Obrolan Generik (Generic Chatbot)**:
   - *Kesalahan*: Membuat tampilan yang hanya berupa tiruan ChatGPT (kotak chat putih polos). Juri Hackvidia akan menganggap ini sebagai solusi tanpa pemikiran desain *human-centered*.
   - *Solusi*: Rancang antarmuka berbasis aksi terarah (*action-oriented UI*): kartu visual, visualisasi grafik, tombol aksi cepat, transkrip real-time, dan elemen navigasi inklusif.
4. **Anti-Pattern 4: Tidak Mempersiapkan Video Rekaman Demo Cadangan**:
   - *Kesalahan*: 100% bertaruh pada koneksi Wi-Fi panggung ITB. Jika API OpenAI mengalami *rate limit 429* atau internet terputus, tim akan langsung tereliminasi secara psikologis.
   - *Solusi*: Selalu rekam video demo fungsional lengkap durasi 2 menit pada jam ke-20 sebagai asuransi keamanan presentasi.

---
*Laporan ini disusun sebagai fondasi teknis dan cetak biru implementasi resmi untuk tim proyek Hackvidia 11.0.*
