# LAPORAN AKHIR PROYEK MACHINE LEARNING

## SI-REKTA: Sistem Informasi Rekomendasi Dosen Pembimbing Tugas Akhir Berbasis TF-IDF dan Cosine Similarity Menggunakan Data Riwayat Bimbingan dan Publikasi Ilmiah

---

**Mata Kuliah:** Machine Learning (DSI61133) - Semester 5  
**Dosen Pengampu:**
1. Febby Apri Wenando, S.Kom., M.Eng., Ph.D.
2. Aina Hubby Aziira, S.Kom., M.Eng.

**Disusun Oleh (Kelompok 5):**
- Farrel Ghufran Rahman (2411521009)
- Fuadi Dhiyaulhaq (2411522001)
- Rafa Gian Atthari (2411522014)

**Departemen Sistem Informasi**  
**Fakultas Teknologi Informasi**  
**Universitas Andalas**  
**Padang, Desember 2026**

---

## KATA PENGANTAR

Puji syukur ke hadirat Allah Subhanahu Wa Ta'ala karena atas rahmat dan karunia-Nya, tim penyusun dapat menyelesaikan Laporan Akhir Proyek Machine Learning berjudul *"SI-REKTA: Sistem Informasi Rekomendasi Dosen Pembimbing Tugas Akhir Berbasis TF-IDF dan Cosine Similarity Menggunakan Data Riwayat Bimbingan dan Publikasi Ilmiah"* tepat pada waktunya.

Laporan ini mendokumentasikan seluruh proses pengembangan proyek akhir mata kuliah Machine Learning (DSI61133) di Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas. Isi laporan mencakup identifikasi permasalahan, analisis dan pra-pemrosesan dataset, perancangan serta pengembangan model Machine Learning, arsitektur dan integrasi ke dalam aplikasi web, hingga evaluasi kinerja dan analisis keterbatasan sistem berdasarkan implementasi aktual pada repositori proyek.

Tim penyusun mengucapkan terima kasih kepada Bapak Febby Apri Wenando, S.Kom., M.Eng., Ph.D. dan Ibu Aina Hubby Aziira, S.Kom., M.Eng. selaku dosen pengampu atas bimbingan dan masukan selama proses pengerjaan proyek. Tim menyadari laporan ini masih memiliki ruang perbaikan, sehingga kritik dan saran yang membangun tetap diharapkan untuk pengembangan sistem lebih lanjut.

Padang, Desember 2026  
Kelompok 5 - Tim Pengembang SI-REKTA

---

## RINGKASAN EKSEKUTIF

Mahasiswa tingkat akhir Departemen Sistem Informasi (DSI) Universitas Andalas kerap mengalami kendala saat mencari calon dosen pembimbing tugas akhir yang sesuai dengan rencana topik penelitian. Informasi keahlian 17 dosen sebenarnya tersedia pada arsip riwayat bimbingan tugas akhir dan daftar publikasi ilmiah, tetapi masih harus ditelusuri serta dibandingkan secara manual satu per satu.

SI-REKTA dikembangkan sebagai aplikasi web rekomendasi berbasis konten (content-based filtering) yang menyatukan kedua sumber data tersebut. Setelah melewati tahapan Data Cleaning, Data Standardization, Text Preprocessing dengan kamus Hybrid Domain-Specific Academic Stopwords tanpa stemming, dan Data Integration, diperoleh 1.317 baris relasi dosen dan dokumen yang terdiri atas 707 relasi bimbingan tugas akhir (dari 623 judul TA bersih) dan 610 publikasi ilmiah untuk 17 dosen pada 4 Kelompok Keahlian. Pembagian data dilakukan secara berkelompok (group-aware) berbasis judul unik dengan proporsi uji 20% (`RANDOM_STATE = 42`), menghasilkan 1.186 baris data training dan 131 baris data testing (113 judul TA unik) dengan nol irisan judul identik.

Model menggunakan `TfidfVectorizer` dengan `ngram_range=(1, 2)`, `sublinear_tf=True`, `min_df=1`, `smooth_idf=True`, dan `norm="l2"`, yang menghasilkan 8.332 fitur (2.776 unigram dan 5.556 bigram). Vektor dokumen training milik setiap dosen dirata-ratakan (mean pooling) lalu dinormalisasi L2 untuk membentuk matriks profil berukuran `17 x 8.332`. Saat mahasiswa memasukkan judul tugas akhir (6 sampai 30 kata), sistem menghitung Cosine Similarity terhadap 17 profil dosen dan menampilkan tiga rekomendasi teratas beserta kata kunci yang cocok. Pengujian independen pada 113 judul TA testing menggunakan pustaka `ranx` menghasilkan **Hit Rate@3 sebesar 79,65%**, **Recall@3 sebesar 75,22%**, dan **MRR@3 sebesar 0,6136 (61,36%)**. Model diintegrasikan ke dalam arsitektur web menggunakan React, TypeScript, Tailwind CSS, FastAPI, SQLAlchemy, dan MySQL (`sirekta_db`).

---

## DAFTAR ISI

1. [BAB I PENDAHULUAN](#bab-i-pendahuluan)
   - 1.1 Latar Belakang Permasalahan
   - 1.2 Identifikasi Masalah
   - 1.3 Tujuan Pengembangan dan Kebutuhan Solusi
   - 1.4 Ruang Lingkup dan Batasan Proyek
2. [BAB II DATASET, KARAKTERISTIK DATA, DAN PRA-PEMROSESAN](#bab-ii-dataset-karakteristik-data-dan-pra-pemrosesan)
   - 2.1 Sumber dan Deskripsi Dataset
   - 2.2 Analisis Eksplorasi dan Karakteristik Data (EDA)
   - 2.3 Tahapan Pra-pemrosesan Data
   - 2.4 Strategi Pembagian Data (Group-Aware Train-Test Split)
3. [BAB III METODOLOGI DAN PENGEMBANGAN MODEL MACHINE LEARNING](#bab-iii-metodologi-dan-pengembangan-model-machine-learning)
   - 3.1 Kerangka Kerja Pengembangan
   - 3.2 Pemilihan Algoritma dan Alasan Teknis
   - 3.3 Pembobotan TF-IDF dan Konfigurasi Parameter
   - 3.4 Pembentukan Vektor Profil 17 Dosen dan Pemeringkatan
   - 3.5 Penyimpanan Artefak Model (Model Storage)
4. [BAB IV ARSITEKTUR SISTEM INFORMASI DAN INTEGRASI MODEL](#bab-iv-arsitektur-sistem-informasi-dan-integrasi-model)
   - 4.1 Arsitektur Sistem Informasi SI-REKTA
   - 4.2 Perancangan Basis Data (`sirekta_db`)
   - 4.3 Mekanisme Integrasi Model ke Backend (FastAPI)
   - 4.4 Implementasi Antarmuka Pengguna (Frontend)
5. [BAB V HASIL EVALUASI, ANALISIS PERFORMA, DAN PEMBAHASAN](#bab-v-hasil-evaluasi-analisis-performa-dan-pembahasan)
   - 5.1 Skenario dan Metrik Evaluasi
   - 5.2 Hasil Evaluasi Kuantitatif
   - 5.3 Analisis Mendalam dan Interpretasi Hasil
   - 5.4 Studi Kasus Pengujian Kueri Nyata
   - 5.5 Keterbatasan Model dan Sistem
   - 5.6 Manfaat Solusi terhadap Permasalahan
6. [BAB VI PENUTUP](#bab-vi-penutup)
   - 6.1 Kesimpulan
   - 6.2 Saran Pengembangan Selanjutnya
7. [DAFTAR PUSTAKA](#daftar-pustaka)
8. [LAMPIRAN](#lampiran)

---

## DAFTAR TABEL

- Tabel 1.1 Pemetaan Kebutuhan Fungsional dan Non-Fungsional SI-REKTA
- Tabel 2.1 Struktur Kolom Dataset Sumber (`Judul_TA.csv` dan `Publikasi_Dosen.csv`)
- Tabel 2.2 Ringkasan Hasil Data Cleaning dan Text Preprocessing
- Tabel 2.3 Rekonsiliasi Pembagian Data Training dan Testing
- Tabel 3.1 Hyperparameter `TfidfVectorizer` pada Model SI-REKTA
- Tabel 3.2 Parameter Terpelajari dan Artefak Model SI-REKTA
- Tabel 3.3 Simulasi Perhitungan Nyata TF-IDF pada Satu Judul Publikasi Asli
- Tabel 4.1 Daftar Tabel Relasional pada Database `sirekta_db`
- Tabel 4.2 Daftar Endpoint REST API pada Backend FastAPI
- Tabel 5.1 Ringkasan Hasil Evaluasi Resmi Model pada 113 Judul TA Testing
- Tabel 5.2 Hasil Uji Kualitatif pada Empat Kueri Nyata
- Tabel 5.3 Pemetaan Manfaat Solusi terhadap Permasalahan Awal

## DAFTAR GAMBAR

- Gambar 2.1 Distribusi Dokumen Training (Riwayat TA dan Publikasi) per 17 Dosen DSI
- Gambar 4.1 Diagram Arsitektur Empat Komponen SI-REKTA
- Gambar 4.2 Diagram Entity-Relationship (ERD) Ringkas Database `sirekta_db`
- Gambar 4.3 Diagram Alur Kerja Offline dan Real-Time SI-REKTA
- Gambar 4.4 Tangkapan Layar Antarmuka SI-REKTA (Beranda, Cari Dosen, Profil Dosen, Informasi)
- Gambar 5.1 Grafik Perbandingan Metrik Evaluasi Model SI-REKTA (`Hit Rate@3`, `Recall@3`, `MRR@3`)

---

# BAB I PENDAHULUAN

## 1.1 Latar Belakang Permasalahan

Penentuan dosen pembimbing merupakan tahap awal yang penting dalam penyusunan tugas akhir mahasiswa. Kesesuaian antara topik penelitian yang diajukan mahasiswa dengan bidang keahlian dosen pembimbing membantu proses bimbingan berjalan lebih terarah, baik dari sisi metodologi penelitian maupun kedalaman domain teknis.

Di Departemen Sistem Informasi (DSI) Fakultas Teknologi Informasi Universitas Andalas, informasi mengenai rekam jejak akademik dosen sebenarnya sudah tersedia melalui situs resmi jurusan dan repositori karya ilmiah, terutama dalam bentuk arsip riwayat bimbingan tugas akhir serta daftar publikasi ilmiah dosen. Pada pengumpulan data proyek ini, tercatat 625 baris data riwayat tugas akhir dan 614 baris data publikasi ilmiah yang tersebar pada 17 dosen tetap DSI dalam empat Kelompok Keahlian, yaitu Rekayasa Data dan Business Intelligence (RDBI), System Development (SD), System Enterprise (SE), serta Tata Kelola Infrastruktur Teknologi Informasi (TKITI).

Meskipun data tersebut tersedia, belum ada sarana yang memetakannya sebagai acuan pencocokan topik secara terpusat. Mahasiswa tingkat akhir harus membuka profil masing-masing dosen, membaca ratusan judul tugas akhir dan artikel ilmiah, lalu membandingkannya secara manual dengan rencana judul tugas akhir yang ingin diajukan. Kondisi ini membuat proses penjajakan dosen pembimbing memakan waktu dan rentan kurang akurat apabila mahasiswa belum mengenal seluruh fokus riset dari 17 dosen yang ada.

## 1.2 Identifikasi Masalah

Berdasarkan kondisi faktual di atas, permasalahan yang ingin diselesaikan melalui proyek ini dirumuskan menjadi tiga poin utama:

1. **Pencarian masih manual.** Mahasiswa harus menelusuri riwayat bimbingan tugas akhir dan publikasi ilmiah dari 17 dosen satu per satu pada sumber yang terpisah.
2. **Perbandingan membutuhkan waktu.** Membaca serta membandingkan ratusan judul tugas akhir dan publikasi untuk menyimpulkan fokus keahlian setiap dosen tidak efisien dilakukan secara manual.
3. **Belum ada rekomendasi terpusat berbasis topik.** Belum tersedia sistem pencocokan otomatis yang dapat menerima rencana judul tugas akhir mahasiswa lalu menyarankan kandidat dosen pembimbing yang relevan secara langsung.

## 1.3 Tujuan Pengembangan dan Kebutuhan Solusi

Proyek SI-REKTA (Sistem Rekomendasi Dosen Pembimbing Tugas Akhir) dikembangkan untuk mencapai tiga tujuan berikut:

1. **Integrasi data akademik.** Menggabungkan data riwayat bimbingan tugas akhir dan publikasi ilmiah dari 17 dosen DSI ke dalam satu basis data dan representasi profil keahlian yang terstruktur.
2. **Rekomendasi dosen berbasis kemiripan topik.** Menghasilkan tiga rekomendasi calon dosen pembimbing teratas (Top-3) berdasarkan kemiripan teks judul tugas akhir masukan mahasiswa terhadap profil dosen menggunakan TF-IDF dan Cosine Similarity.
3. **Penelusuran informasi dosen.** Menyediakan antarmuka web yang memudahkan mahasiswa melihat kata kunci keahlian, riwayat bimbingan tugas akhir, dan publikasi ilmiah setiap dosen secara terpusat.

Untuk memenuhi tujuan tersebut, kebutuhan sistem dirinci pada Tabel 1.1.

**Tabel 1.1 Pemetaan Kebutuhan Fungsional dan Non-Fungsional SI-REKTA**

| Kategori | Kebutuhan | Implementasi pada SI-REKTA |
|---|---|---|
| Fungsional | Validasi dan input rencana judul TA | Formulir pencarian di halaman `/cari` dengan validasi panjang judul 6 sampai 30 kata. |
| Fungsional | Pemeringkatan Top-3 dosen relevan | Perhitungan Cosine Similarity terhadap 17 profil dosen disertai daftar kata kunci yang cocok. |
| Fungsional | Penelusuran direktori dan profil dosen | Halaman `/dosen` (filter KK, pencarian, pengurutan) dan halaman profil `/dosen/:slug` berisi riwayat TA dan publikasi lengkap. |
| Fungsional | Akses pedoman TA dan riwayat pencarian | Halaman `/pedoman` (pratinjau dan unduh PDF) serta halaman `/history` tersimpan di `localStorage` browser. |
| Fungsional | Transparansi metodologi dan evaluasi | Halaman `/informasi` yang menyinkronkan metadata model dari `GET /api/info`. |
| Non-Fungsional | Aturan *Zero Score Exposure* (SRS) | Skor Cosine Similarity mentah hanya dipakai di internal backend untuk pengurutan dan tidak ditampilkan ke pengguna agar tidak disalahartikan sebagai persentase kelayakan. |
| Non-Fungsional | Privasi dan tata kelola data | Sistem tidak menampilkan data kontak pribadi dosen (NIP, nomor telepon, email pribadi) dan tidak menyimpan akun atau data pribadi mahasiswa. |
| Non-Fungsional | Responsivitas antarmuka | Tata letak adaptif mulai dari layar seluler (`375px`) hingga desktop tanpa overflow horizontal. |

## 1.4 Ruang Lingkup dan Batasan Proyek

Agar ekspektasi pengguna sesuai dengan kapasitas sistem, ruang lingkup SI-REKTA ditetapkan sebagai berikut:

1. Sistem mencakup 17 dosen tetap Departemen Sistem Informasi Universitas Andalas yang memiliki data pada korpus publikasi dan riwayat bimbingan.
2. SI-REKTA hanya memberikan rekomendasi calon dosen pembimbing berdasarkan kemiripan teks dan tidak menetapkan dosen pembimbing secara resmi.
3. Sistem tidak memeriksa kuota bimbingan ataupun menjamin kesediaan dosen untuk menerima mahasiswa. Penetapan akhir tetap mengikuti ketentuan dan prosedur resmi Departemen Sistem Informasi.

---

# BAB II DATASET, KARAKTERISTIK DATA, DAN PRA-PEMROSESAN

## 2.1 Sumber dan Deskripsi Dataset

SI-REKTA menggunakan pendekatan *dual-source dataset* yang bersumber dari dua berkas CSV di direktori `docs/`:

1. **`docs/Judul_TA.csv`** (pemisah kolom titik koma `;`): berisi 625 baris awal data riwayat bimbingan tugas akhir lulusan DSI.
2. **`docs/Publikasi_Dosen.csv`** (pemisah kolom koma `,`): berisi 614 baris awal data judul publikasi ilmiah 17 dosen tetap DSI.

Struktur kolom kedua dataset tersebut diringkas pada Tabel 2.1.

**Tabel 2.1 Struktur Kolom Dataset Sumber**

| Dataset | Kolom Utama | Peran dalam SI-REKTA |
|---|---|---|
| `Judul_TA.csv` | `judul_ta`, `pembimbing_1`, `pembimbing_2`, `tahun`, `nama_mahasiswa`, `nim` | `judul_ta` dipakai sebagai teks pelatihan dan pengujian model; `pembimbing_1` dan `pembimbing_2` dipetakan ke 17 dosen; metadata mahasiswa dan tahun ditampilkan di halaman profil dosen. |
| `Publikasi_Dosen.csv` | `nama_dosen`, `kelompok_keahlian`, `judul_publikasi`, `tahun` | `judul_publikasi` memperkaya profil keahlian dosen pada data training; `kelompok_keahlian` memetakan dosen ke 4 KK (RDBI, SD, SE, TKITI). |

## 2.2 Analisis Eksplorasi dan Karakteristik Data (EDA)

Pemeriksaan eksplorasi pada `docs/SIREKTA.ipynb` (Bab 3, Cell 9-25) menemukan beberapa karakteristik penting pada data mentah yang memengaruhi keputusan pra-pemrosesan dan pemodelan:

1. **Nilai kosong berformat placeholder.** Pada `Judul_TA.csv`, terdapat 458 sel pada kolom `pembimbing_1` dan `pembimbing_2` yang berisi tanda strip (`"-"`) sebagai penanda kosong, serta 2 baris judul TA yang sama sekali tidak memiliki pembimbing pertama maupun pembimbing kedua.
2. **Ketidakseragaman penulisan nama dosen.** Penulisan nama pembimbing pada `Judul_TA.csv` memiliki banyak variasi singkatan gelar, spasi, dan ejaan dibandingkan nama baku pada `Publikasi_Dosen.csv` (misalnya `"Prof. Surya Afnarius, P.Hd"` dan `"Prof.Surya Afnarius,Ph.D"` untuk `"Prof. Surya Afnarius, Ph.D."`). Terdapat pula 7 variasi nama pembimbing dari luar daftar 17 dosen tetap DSI.
3. **Derau struktural pada judul publikasi.** Ditemukan 2 judul publikasi yang masih ditempeli ekor sitasi jurnal, volume, dan nomor halaman (seperti `. Dinamisia: ..., 6 (2), 294-304`), 1 baris artefak pecahan akronim jurnal tanpa tahun (`"JMKSP"`), 1 duplikat publikasi tersembunyi setelah ekor sitasi dibersihkan, serta 2 judul terlalu generik (`"Perancangan Sistem"` dan `"Implementasi Sistem"`) yang tidak menyisakan kata topik setelah stopword dibuang. Di sisi lain, judul satu kata yang sah dan bertahun jelas seperti `"GIS"` milik Prof. Surya Afnarius harus tetap dijaga.
4. **Satu judul TA dapat memiliki dua pembimbing.** Relasi antara judul TA dan dosen bersifat *many-to-many*, sehingga satu judul TA yang dibimbing oleh dua dosen DSI menghasilkan dua relasi dosen-dokumen.
5. **Ketimpangan jumlah dokumen antar dosen.** Sebaran dokumen training antar 17 dosen sangat tidak merata, dengan rasio maksimum terhadap minimum mencapai `188 : 8` (23,5 banding 1). Dosen dengan dokumen training terbanyak adalah Ricky Akbar, M.Kom. (188 dokumen: 125 TA + 63 publikasi) dan Prof. Surya Afnarius, Ph.D. (152 dokumen: 70 TA + 82 publikasi). Sebaliknya, tiga dosen hanya memiliki data publikasi tanpa riwayat bimbingan TA (*publikasi-only*), yaitu Nisa Dwi Angresti, M.Kom. (8 publikasi), Hafzatin Nurlatifa, M.Eng. (10 publikasi), dan Febby Apri Wenando, M.Eng., Ph.D. (48 publikasi). Distribusi lengkap 17 dosen ditampilkan pada Gambar 2.1.

![Distribusi Dokumen Training per 17 Dosen DSI](report_assets/distribusi_dokumen_dosen.png)  
*Gambar 2.1 Distribusi Dokumen Training (Riwayat TA dan Publikasi Ilmiah) per 17 Dosen DSI.*

## 2.3 Tahapan Pra-pemrosesan Data

Berdasarkan temuan EDA, pra-pemrosesan data pada `docs/SIREKTA.ipynb` (Cell 27-42) dijalankan dalam empat tahap terurut:

1. **Data Cleaning (Cell 28):**
   - Menormalisasi tanda `"-"` dan string kosong pada kolom identitas pembimbing menjadi `NaN` standar (458 sel).
   - Mengeluarkan 2 baris TA yang tidak memiliki pembimbing 1 maupun pembimbing 2, menyisakan **623 baris TA bersih**.
   - Memotong ekor sitasi jurnal/halaman pada 2 judul publikasi menggunakan ekspresi reguler.
   - Menghapus 1 entri artefak akronim jurnal tanpa tahun (`"JMKSP"`) sambil mempertahankan judul topik sah `"GIS"`, lalu menghapus 1 duplikat publikasi (*case-insensitive*) pada dosen yang sama, menghasilkan 612 baris publikasi sementara.
2. **Data Standardization (Cell 30):**
   - Menyeragamkan seluruh variasi nama pada `pembimbing_1` dan `pembimbing_2` menggunakan kamus alias eksplisit ke 17 nama baku dosen pada `Publikasi_Dosen.csv`.
   - Memecah setiap pasangan judul TA dan pembimbing yang valid menjadi satu baris relasi. Pembimbing dari luar daftar 17 dosen tidak dipaksakan dipetakan. Tahap ini menghasilkan **707 relasi dosen-TA**.
3. **Text Preprocessing (Cell 32-34):**
   - Melakukan *case folding* (huruf kecil), penghapusan URL, penggantian tanda baca atau simbol dengan spasi, serta perapian spasi ganda.
   - Menerapkan penyaringan kata henti khusus bernama **Hybrid Domain-Specific Academic Stopwords** dalam tiga lapisan: (a) preposisi dan konjungsi dwibahasa Indonesia-Inggris (*dan, di, pada, for, with, of*), (b) kata templat prosedural judul skripsi (*pembangunan, perancangan, rancang bangun, implementasi, analisis, berbasis, studi kasus*), dan (c) nama entitas lokasi/institusi serta istilah payung jurusan (*sistem, informasi, universitas, andalas, padang, dinas, pt*).
   - **Sengaja tidak menerapkan stemming maupun terjemahan otomatis.** Judul di bidang sistem informasi mencampur istilah bahasa Indonesia dan bahasa Inggris (*clustering, framework, database, intelligence, enterprise architecture*). Pemotongan imbuhan (*stemming*) berisiko memotong istilah teknis tersebut secara keliru (*over-stemming*) dan merusak makna istilah bidang.
   - Mengeluarkan 2 judul publikasi yang tidak menyisakan token topik setelah filter stopword (`"Perancangan Sistem"` dan `"Implementasi Sistem"`), menghasilkan **610 publikasi bersih**.
4. **Data Integration (Cell 36-42):**
   - Menggabungkan secara vertikal 707 relasi TA dan 610 publikasi ke dalam satu tabel berkolom `nama_dosen`, `judul_dokumen`, `jenis_dokumen`, dan `teks_dokumen`. Pemeriksaan duplikasi pada `(nama_dosen, judul_dokumen, jenis_dokumen)` menghasilkan 0 duplikasi tambahan, sehingga dataset akhir `Dataset_SI_REKTA_Preprocessed.csv` berjumlah **1.317 baris relasi** (dengan 1.043 teks dokumen unik gabungan).

Ringkasan dampak setiap tahap pembersihan disajikan pada Tabel 2.2.

**Tabel 2.2 Ringkasan Hasil Data Cleaning dan Text Preprocessing**

| Sumber Data | Baris Awal | Pengurangan / Pembersihan | Hasil Bersih |
|---|---:|---|---:|
| `Judul_TA.csv` | 625 | 2 baris tanpa pembimbing dihapus (623 TA bersih); pemetaan pembimbing 1 & 2 ke 17 dosen DSI | 707 relasi dosen-TA (593 judul unik) |
| `Publikasi_Dosen.csv` | 614 | 2 ekor sitasi dipotong; 1 artefak `"JMKSP"`, 1 duplikat, 2 judul generik dihapus | 610 publikasi bersih |
| **Dataset Terintegrasi** | **1.239** | Penggabungan vertikal (0 duplikasi lintas relasi) | **1.317 baris relasi (17 dosen)** |

## 2.4 Strategi Pembagian Data (Group-Aware Train-Test Split)

Untuk mencegah kebocoran data (*data leakage*), pembagian data training dan testing (Cell 46-48) dirancang dengan empat aturan ketat:

1. **Identitas kelompok berbasis teks judul (`id_dokumen`):** Dibentuk dari `teks_dokumen` bersih tanpa nama dosen, sehingga satu judul TA dengan dua pembimbing selalu berada pada subset yang sama.
2. **Seluruh publikasi masuk training:** Sebanyak 610 publikasi dipertahankan di data training karena publikasi berfungsi memperkaya profil dosen, sedangkan target pengujian SI-REKTA adalah kueri judul TA mahasiswa.
3. **Pengecualian judul TA yang identik dengan publikasi:** Dari 593 judul TA unik, sebanyak 31 judul memiliki teks bersih yang identik dengan judul publikasi dosen sehingga otomatis ditempatkan di training. Tersisa 562 kandidat judul TA unik untuk dibagi dengan target proporsi testing 20% (`PROPORSI_TEST = 0.20`, `RANDOM_STATE = 42`).
4. **Jaminan minimal satu TA training per dosen:** Pemilihan 113 judul TA testing (20,11% dari 562 kandidat) memastikan setiap dosen yang memiliki riwayat TA tetap menyisakan minimal satu judul TA pada data training.

Hasil akhir pembagian data dan rekonsiliasi jumlah baris matriks diringkas pada Tabel 2.3.

**Tabel 2.3 Rekonsiliasi Pembagian Data Training dan Testing**

| Subset | Judul TA Unik | Baris Relasi TA | Publikasi | Total Baris Matriks TF-IDF |
|---|---:|---:|---:|---|
| Training (`df_train`) | 480 | 576 | 610 | `1.186 x 8.332` |
| Testing (`df_test`) | 113 | 131 | 0 | `131 x 8.332` |
| **Total Terintegrasi** | **593** | **707** | **610** | **1.317 baris (0 irisan judul)** |

---

# BAB III METODOLOGI DAN PENGEMBANGAN MODEL MACHINE LEARNING

## 3.1 Kerangka Kerja Pengembangan

Pengembangan model SI-REKTA mengikuti alur sistematis yang mengacu pada tahapan CRISP-ML(Q) (Studer et al., 2021), mulai dari perumusan masalah dan analisis kebutuhan sistem, eksplorasi serta pembersihan data, pembagian data bebas kebocoran, ekstraksi fitur TF-IDF dan pembentukan profil dosen, evaluasi menggunakan pustaka `ranx`, penyimpanan artefak model, hingga integrasi ke aplikasi web berbasis FastAPI dan React.

## 3.2 Pemilihan Algoritma dan Alasan Teknis

SI-REKTA dikategorikan sebagai sistem temu balik informasi (*Information Retrieval*) sekaligus sistem rekomendasi berbasis konten (*Content-Based Filtering*). Model dibangun dengan kombinasi **TF-IDF** untuk representasi teks dan **Cosine Similarity** untuk pemeringkatan kemiripan. Empat pertimbangan teknis mendasari pemilihan metode ini:

1. **Sifat data berbasis teks.** Masukan utama sistem berupa judul TA dan judul publikasi tanpa data rating atau interaksi historis mahasiswa, sehingga metode *collaborative filtering* tidak relevan.
2. **Kesesuaian dengan skala data.** Pada korpus berukuran 1.186 dokumen training untuk 17 kelas dosen, representasi vektor TF-IDF (Salton & Buckley, 1988) dapat dilatih cepat tanpa memerlukan GPU dan tidak mudah mengalami *overfitting* seperti model *deep learning* berparameter besar pada data kecil.
3. **Tahan terhadap perbedaan panjang teks.** Cosine Similarity mengukur sudut arah antar vektor (Manning et al., 2008), sehingga judul masukan yang pendek (6-30 kata) dapat dibandingkan secara proporsional terhadap profil dosen yang merangkum puluhan hingga ratusan judul.
4. **Keterjelasan hasil.** Irisan fitur berbobot TF-IDF antara kueri mahasiswa dan profil dosen dapat diekstrak langsung menjadi daftar `kata_kunci_cocok`, sehingga mahasiswa memahami alasan mengapa suatu dosen direkomendasikan.

## 3.3 Pembobotan TF-IDF dan Konfigurasi Parameter

Pada `docs/SIREKTA.ipynb` (Cell 54), objek `TfidfVectorizer` dari scikit-learn (Pedregosa et al., 2011) di-fit **per baris dokumen training** (`df_train["teks_dokumen"]`, sebanyak 1.186 baris), bukan pada teks gabungan 17 dosen di `daftar_profil_dosen.csv`. Pelatihan per dokumen diperlukan agar nilai *Inverse Document Frequency* (IDF) mencerminkan kelangkaan kata secara akurat di seluruh korpus judul: kata yang muncul di banyak judul mendapat bobot kecil, sedangkan istilah khas bidang mendapat bobot besar.

Perhitungan bobot setiap fitur $t$ pada dokumen $d$ mengikuti rumus implementasi scikit-learn:

$$\text{tf}_{\text{sub}}(t, d) = \begin{cases} 1 + \ln(\text{tf}(t, d)) & \text{jika } \text{tf}(t, d) > 0 \\ 0 & \text{jika } \text{tf}(t, d) = 0 \end{cases}$$

$$\text{idf}(t) = \ln\!\left(\frac{1 + N}{1 + \text{df}(t)}\right) + 1$$

$$w(t, d) = \frac{\text{tf}_{\text{sub}}(t, d) \times \text{idf}(t)}{\sqrt{\sum_{k} \left(\text{tf}_{\text{sub}}(k, d) \times \text{idf}(k)\right)^2}}$$

dengan $N = 1.186$ merupakan jumlah dokumen training dan $\text{df}(t)$ adalah jumlah dokumen training yang mengandung fitur $t$. Pada implementasi scikit-learn, TF tidak dibagi total kata dokumen di awal karena penyetaraan panjang dokumen sudah ditangani langsung oleh normalisasi L2 (`norm="l2"`).

Daftar hyperparameter yang digunakan disajikan pada Tabel 3.1, sedangkan parameter terpelajari dan artefak hasil pelatihan diringkas pada Tabel 3.2.

**Tabel 3.1 Hyperparameter `TfidfVectorizer` pada Model SI-REKTA**

| Parameter | Nilai | Sumber Pengaturan | Penjelasan |
|---|---|---|---|
| `lowercase` | `True` | Eksplisit (Cell 54) | Menyeragamkan seluruh teks ke huruf kecil sebelum tokenisasi. |
| `ngram_range` | `(1, 2)` | Eksplisit (Cell 54) | Membentuk fitur unigram (1 kata) dan bigram (frasa 2 kata berurutan) seperti `"machine learning"` atau `"mobile gis"`. |
| `min_df` | `1` | Eksplisit (Cell 54) | Mempertahankan seluruh istilah yang muncul minimal 1 kali pada data training agar topik khas dosen berdokumen sedikit tidak terbuang. |
| `sublinear_tf` | `True` | Eksplisit (Cell 54) | Meredam pengulangan kata dalam satu judul menggunakan skala $1 + \ln(\text{tf})$. |
| `norm` | `"l2"` | Eksplisit (Cell 54) | Menormalisasi panjang Euclidean vektor dokumen menjadi 1 agar judul panjang dan pendek setara. |
| `smooth_idf` | `True` | Bawaan scikit-learn | Menambahkan 1 pada pembilang dan penyebut IDF untuk mencegah pembagian nol serta menghaluskan bobot kata langka. |
| `max_df` | `1.0` | Bawaan scikit-learn | Tidak memangkas batas atas frekuensi dokumen di vectorizer karena penyaringan stopword telah ditangani pada tahap Text Preprocessing. |
| `use_idf` | `True` | Bawaan scikit-learn | Mengaktifkan pembobotan IDF lintas seluruh dokumen training. |
| `max_features` | `None` | Bawaan scikit-learn | Mempertahankan seluruh 8.332 kosakata training tanpa pemotongan fitur. |
| `stop_words` | `None` | Bawaan scikit-learn | Menggunakan kamus kustom Hybrid Academic Stopwords di tahap preprocessing, bukan stopword bawaan bahasa Inggris. |

**Tabel 3.2 Parameter Terpelajari dan Artefak Model SI-REKTA**

| Artefak / Parameter | Dimensi / Isi | Lokasi Berkas |
|---|---|---|
| `vocabulary_` | 8.332 fitur (2.776 unigram + 5.556 bigram) | `model/vectorizer.joblib` |
| `idf_` | Vektor bobot IDF berdimensi 8.332 ($N = 1.186$) | `model/vectorizer.joblib` |
| `X_profil_dosen` | Matriks sparse profil 17 dosen (`17 x 8.332`) | `model/matriks_tfidf_profil_dosen.npz` |
| Daftar urutan profil | 17 baris ringkasan dosen (urutan baris 0-16) | `model/daftar_profil_dosen.csv` / `.json` |
| Metadata model | Konfigurasi parameter, statistik split, dan hasil evaluasi | `model/metadata_model.json` |

## 3.4 Pembentukan Vektor Profil 17 Dosen dan Pemeringkatan

Setelah matriks dokumen training `X_train_dokumen` berukuran `1.186 x 8.332` terbentuk, vektor profil masing-masing dosen dihitung melalui dua langkah (Cell 54):

1. **Mean Pooling:** Seluruh baris vektor dokumen training milik dosen ke-$j$ diambil lalu dirata-ratakan per kolom fitur, menghasilkan vektor rata-rata $\bar{v}_j$.
2. **Normalisasi L2 Ulang:** Vektor $\bar{v}_j$ dinormalisasi L2 sekali lagi (`normalize(...)`) sehingga setiap dari 17 baris profil memiliki panjang Euclidean bernilai 1. Langkah ini penting untuk mengatasi ketimpangan jumlah dokumen antar dosen (misalnya 8 dokumen vs 188 dokumen).

Sebagai ilustrasi perhitungan nyata dari model aktual SI-REKTA, Tabel 3.3 menampilkan bobot untuk judul publikasi milik Husnil Kamil, M.T., yaitu *"Pengembangan Fasilitas Bimbingan Akademik Online pada Portal Akademik Universitas Andalas"*, yang setelah Text Preprocessing menjadi `"fasilitas bimbingan akademik online portal akademik"` (6 kata, dengan kata `akademik` muncul 2 kali, membentuk 10 fitur aktif dari 8.332 kolom).

**Tabel 3.3 Simulasi Perhitungan Nyata TF-IDF pada Satu Judul Publikasi Asli**

| Fitur (N-Gram 1,2) | TF Mentah | Sublinear TF | df (dari 1.186) | IDF | TF x IDF | Vektor Dokumen (÷ 21,4469) | Bobot Profil Final Husnil Kamil |
|---|---:|---:|---:|---:|---:|---:|---:|
| `akademik` | 2 | 1,6931 | 10 | 5,6813 | 9,6193 | 0,4485 | 0,1165 |
| `fasilitas bimbingan` | 1 | 1,0000 | 2 | 6,9806 | 6,9806 | 0,3255 | 0,0419 |
| `bimbingan akademik` | 1 | 1,0000 | 2 | 6,9806 | 6,9806 | 0,3255 | 0,0419 |
| `akademik online` | 1 | 1,0000 | 2 | 6,9806 | 6,9806 | 0,3255 | 0,0419 |
| `online portal` | 1 | 1,0000 | 3 | 6,6929 | 6,6929 | 0,3121 | 0,0601 |
| `portal akademik` | 1 | 1,0000 | 3 | 6,6929 | 6,6929 | 0,3121 | 0,0601 |
| `bimbingan` | 1 | 1,0000 | 5 | 6,2874 | 6,2874 | 0,2932 | 0,0506 |
| `portal` | 1 | 1,0000 | 5 | 6,2874 | 6,2874 | 0,2932 | 0,0564 |
| `fasilitas` | 1 | 1,0000 | 15 | 5,3066 | 5,3066 | 0,2474 | 0,0785 |
| `online` | 1 | 1,0000 | 22 | 4,9437 | 4,9437 | 0,2305 | 0,0444 |

Saat inferensi, judul masukan mahasiswa diubah menjadi vektor kueri $q$ melalui `vectorizer.transform(...)`, lalu dibandingkan terhadap setiap vektor profil dosen $p_j$ menggunakan Cosine Similarity:

$$\text{Cosine Similarity}(q, p_j) = \frac{q \cdot p_j}{\|q\|_2 \, \|p_j\|_2} = \sum_{i=1}^{8332} q_i \, p_{j,i}$$

Karena baik $q$ maupun $p_j$ telah dinormalisasi L2 ($\|q\|_2 = \|p_j\|_2 = 1$), perhitungan kemiripan cukup berupa perkalian titik (*dot product*) antar fitur yang sama-sama aktif. Seluruh 17 skor diurutkan dari terbesar ke terkecil untuk mengambil tiga dosen teratas.

## 3.5 Penyimpanan Artefak Model (Model Storage)

Pada tahap *Model Storage* (Cell 74-76), seluruh komponen hasil training diekspor ke folder `model/` dan diverifikasi ulang menggunakan `assert` untuk menjamin kesesuaian dimensi matriks (`17 x 8.332`), jumlah kosakata (`8.332`), serta urutan nama dosen antara `matriks_tfidf_profil_dosen.npz` dan `daftar_profil_dosen.csv`. Penyimpanan ini memungkinkan backend memuat model secara langsung tanpa mengulang proses pelatihan.

---

# BAB IV ARSITEKTUR SISTEM INFORMASI DAN INTEGRASI MODEL

## 4.1 Arsitektur Sistem Informasi SI-REKTA

SI-REKTA dibangun sebagai aplikasi web *client-server* yang memisahkan antarmuka pengguna, layanan API dan mesin inferensi Machine Learning, serta basis data relasional. Hubungan keempat komponen utama digambarkan pada Gambar 4.1.

```mermaid
flowchart LR
    U["Mahasiswa (Browser Desktop / Mobile)"] --> FE["1. Frontend Web\nReact + TypeScript + Vite + Tailwind CSS"]
    FE -- "HTTP JSON\nPOST /api/recommend\nGET /api/dosen, /api/info" --> BE["2. Backend REST API\nFastAPI + SQLAlchemy"]
    BE --> ML["3. Recommender Engine\nbersihkan_teks + vectorizer.joblib\nmatriks_tfidf_profil_dosen.npz\nCosine Similarity (17 x 8.332)"]
    BE --> DB["4. Database Relasional\nMySQL (sirekta_db)\n10 Tabel 3NF"]
```

*Gambar 4.1 Diagram Arsitektur Empat Komponen SI-REKTA.*

## 4.2 Perancangan Basis Data (`sirekta_db`)

Database `sirekta_db` dirancang dalam bentuk normal ketiga (3NF) dengan 10 tabel relasional yang dibentuk secara otomatis melalui skrip `generate_sql.py` dan berkas `sirekta.sql`. Skema relasi dan jumlah baris terverifikasi diringkas pada Tabel 4.1 dan Gambar 4.2.

**Tabel 4.1 Daftar Tabel Relasional pada Database `sirekta_db`**

| Nama Tabel | Jumlah Baris | Fungsi Utama |
|---|---:|---|
| `kelompok_keahlian` | 4 | Master 4 Kelompok Keahlian DSI (TKITI, SD, RDBI, SE). |
| `dosen` | 17 | Master 17 dosen tetap DSI yang tercakup dalam model. |
| `profil_dosen` | 17 | Ringkasan jumlah TA, jumlah publikasi, dan penanda `is_publikasi_only`. |
| `kata_kunci_dosen` | 136 | Top-8 kata kunci keahlian per dosen yang diekstrak otomatis dari bobot TF-IDF tertinggi (`17 x 8`). |
| `tugas_akhir` | 623 | Data judul tugas akhir bersih beserta tahun, nama mahasiswa, dan NIM. |
| `bimbingan_ta` | 707 | Tabel relasi *many-to-many* antara `tugas_akhir` dan `dosen` beserta posisi pembimbing (1 atau 2). |
| `publikasi` | 610 | Data judul publikasi ilmiah bersih beserta tahun terbit. |
| `publikasi_dosen` | 610 | Tabel relasi antara `publikasi` dan `dosen`. |
| `dokumen_pedoman` | 2 | Metadata dokumen PDF pedoman tugas akhir untuk pratinjau dan unduhan. |
| `model_versi` | 1 | Metadata versi model aktif beserta metrik evaluasi (`0,7965`, `0,7522`, `0,6136`). |

```mermaid
erDiagram
    KELOMPOK_KEAHLIAN ||--o{ DOSEN : memiliki
    DOSEN ||--|| PROFIL_DOSEN : memiliki
    DOSEN ||--o{ KATA_KUNCI_DOSEN : memiliki
    DOSEN ||--o{ BIMBINGAN_TA : membimbing
    TUGAS_AKHIR ||--o{ BIMBINGAN_TA : dibimbing_oleh
    DOSEN ||--o{ PUBLIKASI_DOSEN : menulis
    PUBLIKASI ||--o{ PUBLIKASI_DOSEN : ditulis_oleh
```

*Gambar 4.2 Diagram Entity-Relationship (ERD) Ringkas Database `sirekta_db`.*

## 4.3 Mekanisme Integrasi Model ke Backend (FastAPI)

Integrasi model Machine Learning ke backend diimplementasikan pada `backend/app/recommender.py`, `backend/app/preprocessor.py`, dan `backend/app/main.py`:

1. **Pemuatan model satu kali saat startup (`lifespan`):** Fungsi `recommender_engine.load()` dipanggil pada *lifespan* FastAPI agar `vectorizer.joblib`, `matriks_tfidf_profil_dosen.npz`, dan `metadata_model.json` dimuat sekali ke memori. Dengan cara ini, setiap permintaan rekomendasi tidak perlu membaca ulang berkas dari disk.
2. **Konsistensi preprocessing:** Fungsi `bersihkan_teks` pada `backend/app/preprocessor.py` menggunakan kamus `STOPWORDS` yang identik dengan Cell 33 `docs/SIREKTA.ipynb` agar representasi teks kueri sama dengan data training.
3. **Validasi, *low confidence*, dan *Zero Score Exposure*:** Saat menerima `POST /api/recommend`, backend memvalidasi panjang judul (6-30 kata), menghitung 17 skor Cosine Similarity, lalu menandai `is_low_confidence = True` apabila skor teratas di bawah `0,05` atau tidak ada fitur kueri yang dikenali di kamus. Skor mentah (`raw_score`) hanya dipakai di internal backend dan tidak diteruskan pada skema respons publik `LecturerCardResponse`. Sebagai gantinya, backend mengirimkan peringkat `#1` sampai `#3`, maksimal 5 `kata_kunci_cocok`, serta metadata dosen dari MySQL.

Alur kerja offline dan real-time digambarkan pada Gambar 4.3, dan daftar endpoint API disajikan pada Tabel 4.2.

```mermaid
flowchart TB
    subgraph OFF["Alur Offline (Pelatihan Model)"]
        O1["Judul_TA.csv & Publikasi_Dosen.csv"] --> O2["Cleaning, Standardization, Preprocessing & Integration"]
        O2 --> O3["Group-Aware Split 80/20"]
        O3 --> O4["Fit TF-IDF (1.186 x 8.332) + Mean Pooling + L2 Norm"]
        O4 --> O5["Simpan vectorizer.joblib & matriks_tfidf_profil_dosen.npz"]
    end
    subgraph RT["Alur Real-Time (Inferensi Web)"]
        R1["Input Judul TA (6-30 kata)"] --> R2["POST /api/recommend & Validasi"]
        R2 --> R3["bersihkan_teks + vectorizer.transform"]
        R3 --> R4["Cosine Similarity vs 17 Profil"]
        R4 --> R5["Ambil Detail Dosen dari MySQL -> Tampil Top-3"]
    end
    O5 -.-> R3
```

*Gambar 4.3 Diagram Alur Kerja Offline dan Real-Time SI-REKTA.*

**Tabel 4.2 Daftar Endpoint REST API pada Backend FastAPI**

| Metode & Endpoint | Fungsi | Sumber Data |
|---|---|---|
| `POST /api/recommend` | Memvalidasi judul, menjalankan `recommender_engine.recommend`, dan mengembalikan Top-3 dosen beserta kata kunci cocok. | Artefak Model + MySQL |
| `GET /api/dosen` | Mengembalikan daftar 17 dosen, KK, jumlah TA/publikasi, dan 8 kata kunci keahlian. | MySQL |
| `GET /api/dosen/{id}/documents` | Mengembalikan profil lengkap dosen beserta seluruh daftar riwayat bimbingan TA dan publikasinya. | MySQL |
| `GET /api/info` | Mengembalikan metadata model aktif, jumlah fitur TF-IDF, statistik dataset, dan metrik evaluasi. | Artefak Model + MySQL |
| `GET /api/documents` & `/stream` / `/download` | Menampilkan daftar, pratinjau langsung (*inline*), dan unduhan dokumen PDF pedoman TA. | MySQL + `docs/` |

## 4.4 Implementasi Antarmuka Pengguna (Frontend)

Antarmuka web dibangun menggunakan React, TypeScript, Vite, dan Tailwind CSS dengan navigasi History API ringan (`frontend/src/App.tsx` dan `frontend/src/utils/lecturerSlug.ts`) yang mendukung tujuh rute aktif:

1. **Beranda (`/`):** Menampilkan pengantar sistem, ringkasan 17 dosen, 707 riwayat bimbingan TA, 610 publikasi, pratinjau evaluasi model, alur cara kerja, dan tiga contoh judul cepat.
2. **Cari Dosen (`/cari`):** Menyediakan formulir input judul dengan penghitung kata waktu nyata (6-30 kata), tampilan kartu rekomendasi Top-3 beserta `kata_kunci_cocok`, peringatan *low confidence* bila skor sangat rendah, dan tabel perbandingan ringkas. State pencarian dipertahankan saat pengguna membuka profil dosen lalu kembali.
3. **Daftar Dosen (`/dosen`):** Direktori 17 dosen dengan pencarian nama/kata kunci, filter 4 Kelompok Keahlian, dan pengurutan (Nama A-Z, Riwayat TA Terbanyak, Publikasi Terbanyak).
4. **Profil Detail Dosen (`/dosen/:slug`):** Halaman khusus berbasis slug nama dosen (contoh: `/dosen/prof-surya-afnarius`) yang menampilkan ringkasan karya, fokus kata kunci keahlian, sorotan kata kunci cocok bila dibuka dari hasil pencarian, serta tab dan pencarian internal untuk menelusuri seluruh riwayat bimbingan TA dan publikasi ilmiah.
5. **Dokumen Pedoman (`/pedoman`):** Pratinjau dan unduhan dokumen panduan tugas akhir jurusan.
6. **Riwayat Pencarian (`/history`):** Menyimpan riwayat kueri dan hasil Top-3 secara lokal pada `localStorage` browser pengguna.
7. **Informasi Sistem (`/informasi`):** Menyajikan transparansi metodologi, arsitektur, pengaturan TF-IDF, hasil evaluasi dari `GET /api/info`, serta manfaat dan batasan sistem.

> **[Tempat Tangkapan Layar — Gambar 4.4]:** *Sertakan screenshot langsung dari aplikasi SI-REKTA (`http://localhost:5173`) saat konversi ke dokumen akhir: (a) Halaman Beranda, (b) Hasil Pencarian Top-3 di `/cari`, (c) Halaman Profil Dosen `/dosen/prof-surya-afnarius`, dan (d) Tampilan responsif mobile `375px`.*

---

# BAB V HASIL EVALUASI, ANALISIS PERFORMA, DAN PEMBAHASAN

## 5.1 Skenario dan Metrik Evaluasi

Evaluasi kinerja model dilakukan secara *offline* pada `docs/SIREKTA.ipynb` (Cell 65-70) terhadap **113 judul TA unik** dari subset testing yang sama sekali tidak digunakan saat pembentukan kamus TF-IDF maupun profil dosen. Pengujian menggunakan pustaka evaluasi temu balik informasi `ranx` (Bassani, 2022) dengan struktur *Query Relevance Judgments* (`Qrels`) dan hasil pemeringkatan (`Run`). Seluruh dosen yang tercatat sebagai pembimbing pada suatu judul uji (baik satu maupun dua pembimbing) diperlakukan sebagai label dosen relevan.

Tiga metrik evaluasi Top-3 digunakan:

1. **Hit Rate@3:** Mengukur proporsi judul uji yang berhasil menempatkan minimal satu dosen pembimbing aslinya di dalam 3 rekomendasi teratas.
2. **Recall@3:** Mengukur rata-rata proporsi dosen pembimbing asli yang berhasil ditemukan di dalam Top-3 dibandingkan total dosen pembimbing relevan pada judul tersebut.
3. **MRR@3 (Mean Reciprocal Rank@3):** Mengukur rata-rata kebalikan peringkat ($1/\text{rank}$) dari dosen relevan pertama yang muncul di Top-3 (peringkat 1 bernilai `1,00`, peringkat 2 bernilai `0,50`, peringkat 3 bernilai `0,33`, di luar Top-3 bernilai `0`).

## 5.2 Hasil Evaluasi Kuantitatif

Hasil pengujian resmi model SI-REKTA pada 113 judul TA independen disajikan pada Tabel 5.1 dan Gambar 5.1.

**Tabel 5.1 Ringkasan Hasil Evaluasi Resmi Model pada 113 Judul TA Testing**

| Metrik Evaluasi | Nilai Resmi (`ranx`) | Persentase | Interpretasi Ringkas |
|---|---:|---:|---|
| Hit Rate@3 | 0,7965 | 79,65% | Sekitar 90 dari 113 judul uji berhasil menemukan minimal satu pembimbing asli di Top-3. |
| Recall@3 | 0,7522 | 75,22% | Rata-rata 75,22% dari seluruh dosen pembimbing relevan berhasil tertangkap di Top-3. |
| MRR@3 | 0,6136 | 61,36% | Dosen relevan pertama yang ditemukan umumnya menempati peringkat #1 atau #2. |

![Hasil Evaluasi Model SI-REKTA pada 113 Judul TA Independen](report_assets/evaluasi_model_top3.png)  
*Gambar 5.1 Grafik Perbandingan Metrik Evaluasi Model SI-REKTA (`Hit Rate@3`, `Recall@3`, `MRR@3`).*

## 5.3 Analisis Mendalam dan Interpretasi Hasil

Hasil kuantitatif pada Tabel 5.1 memberikan beberapa temuan penting bila dianalisis lebih dalam terhadap karakteristik data dan tujuan SI-REKTA:

1. **Kinerja penemuan kandidat sudah memadai sebagai alat bantu awal.** Nilai Hit Rate@3 sebesar `79,65%` menunjukkan bahwa hampir 4 dari 5 judul tugas akhir baru yang belum pernah dilihat model dapat langsung diarahkan ke minimal satu dosen yang secara historis memang membimbing topik tersebut. Untuk tujuan penjajakan awal mahasiswa (bukan penetapan otomatis), angka ini sudah jauh lebih terarah dibandingkan penelusuran manual terhadap 17 dosen.
2. **Selisih antara Hit Rate@3 (`79,65%`) dan Recall@3 (`75,22%`).** Perbedaan sebesar 4,43 poin persentase terjadi karena sebagian judul tugas akhir memiliki dua dosen pembimbing (pembimbing 1 dan pembimbing 2). Apabila pada satu judul uji hanya satu dari dua pembimbing aslinya yang masuk ke dalam Top-3, kueri tersebut dihitung berhasil penuh (`1,00`) pada Hit Rate@3, tetapi bernilai `0,50` pada Recall@3. Selisih yang relatif tipis ini menunjukkan bahwa pada mayoritas kasus berhasil, model mampu menangkap sebagian besar pembimbing relevan.
3. **Kualitas urutan peringkat pada MRR@3 (`0,6136`).** Dengan Hit Rate@3 sebesar `0,7965`, rata-rata kontribusi *reciprocal rank* untuk kueri yang berhasil (*conditional MRR*) berada di kisaran `0,6136 / 0,7965 = 0,77`. Nilai `0,77` terletak di antara peringkat #1 (`1,00`) dan peringkat #2 (`0,50`), yang berarti ketika model menemukan dosen yang tepat, dosen tersebut lebih sering muncul di urutan #1 atau #2 daripada di urutan #3.
4. **Analisis penyebab kasus meleset (~20,35% judul uji).** Sekitar 23 judul dari 113 judul uji belum menempatkan pembimbing aslinya di Top-3. Berdasarkan karakteristik korpus SI-REKTA, penyebab utamanya meliputi tiga faktor:
   - *Topik lintas bidang atau umum:* Judul yang banyak memakai istilah umum seperti pengembangan aplikasi web atau manajemen administrasi cenderung cocok dengan banyak dosen sekaligus, sehingga pembimbing aslinya tergeser ke peringkat #4 atau #5.
   - *Pembimbingan di luar topik dominan historis:* Pada praktik di jurusan, seorang dosen kadang membimbing tugas akhir pada topik baru atau menjadi pembimbing kedua dengan pertimbangan kuota dan ketersediaan, bukan semata kemiripan kata dengan publikasi terdahulu.
   - *Perbedaan istilah leksikal (out-of-vocabulary dan sinonim):* Judul uji yang memakai istilah baru atau padanan bahasa yang berbeda dari data training (misalnya singkatan berbeda atau istilah bahasa Inggris vs Indonesia yang belum pernah muncul bersama) tidak menyumbang bobot pada Cosine Similarity.

## 5.4 Studi Kasus Pengujian Kueri Nyata

Untuk memverifikasi perilaku model di luar data testing secara kualitatif, dilakukan pengujian langsung melalui `recommender_engine` pada empat kueri berbeda: tiga kueri dari domain Sistem Informasi yang berbeda dan satu kueri di luar domain Sistem Informasi untuk menguji mekanisme *low confidence*. Hasil pengujian diringkas pada Tabel 5.2.

**Tabel 5.2 Hasil Uji Kualitatif pada Empat Kueri Nyata**

| No | Judul Masukan | Status *Low Confidence* | Rekomendasi Top-3 (dan Kata Kunci Cocok) |
|---|---|---|---|
| 1 | *Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat Berbasis Android* | Tidak (`False`) | **#1** Prof. Surya Afnarius, Ph.D. (`gis`, `mobile`, `wisata`, `mobile gis`, `gis wisata`)<br>**#2** Husnil Kamil, M.T. (`mobile`, `android`, `wisata`)<br>**#3** Fajril Akbar, M.Sc. (`gis`, `mobile`, `wisata`, `gis wisata`, `mobile gis`) |
| 2 | *Analisis Sentimen Opini Publik Mengenai Kebijakan Kampus Menggunakan Algoritma Machine Learning* | Tidak (`False`) | **#1** Febby Apri Wenando, M.Eng., Ph.D. (`learning`, `machine learning`, `machine`, `algoritma`, `sentimen`)<br>**#2** Ullya Mega Wahyuni, M.Kom. (`learning`, `machine learning`, `machine`)<br>**#3** Hasdi Putra, M.T. (`learning`, `machine learning`, `machine`, `algoritma`, `kebijakan`) |
| 3 | *Perancangan Enterprise Architecture Sistem Informasi Pelayanan Rumah Sakit Menggunakan TOGAF ADM* | Tidak (`False`) | **#1** Adi Arga Arifnur, M.Kom. (`rumah sakit`, `sakit`, `rumah`, `enterprise architecture`, `togaf`)<br>**#2** Ricky Akbar, M.Kom. (`enterprise`, `pelayanan`, `rumah sakit`, `sakit`, `rumah`)<br>**#3** Dwi Welly Sukma Nirad, M.T. (`rumah`, `rumah sakit`, `sakit`) |
| 4 | *Pengaruh Pemberian Pupuk Organik Cair Terhadap Pertumbuhan Tanaman Cabai Merah di Lahan Kering* | **Ya (`True`)** | Peringatan keyakinan rendah aktif (skor teratas internal `< 0,05`, yaitu `0,0452`). Kata cocok hanya berasal dari istilah umum pengabdian masyarakat (`organik`, `tanaman`, `pupuk organik`). |

Dari Tabel 5.2 terlihat tiga hal penting:
- **Efektivitas bigram `(1, 2)`:** Pada Kasus 1, 2, dan 3, frasa dua kata seperti `mobile gis`, `gis wisata`, `machine learning`, dan `enterprise architecture` terdeteksi langsung sebagai pembeda utama bidang dosen.
- **Keadilan bagi dosen *publikasi-only*:** Pada Kasus 2, Febby Apri Wenando, M.Eng., Ph.D. yang memiliki `0` riwayat TA dan hanya profil berbasis publikasi (48 artikel) tetap berhasil menempati peringkat #1. Hal ini membuktikan bahwa penggabungan sumber publikasi dan normalisasi L2 pada profil dosen bekerja efektif mengatasi *cold-start* bagi dosen yang belum memiliki riwayat bimbingan TA.
- **Kepekaan terhadap domain dan batas leksikal:** Pada Kasus 3, peringkat #3 muncul karena irisan domain objek penelitian (`rumah sakit`), bukan metode `togaf`. Sementara pada Kasus 4, ambang batas `top_score < 0,05` berhasil menangkap kueri di luar domain Sistem Informasi dan menampilkan peringatan kepada pengguna.

## 5.5 Keterbatasan Model dan Sistem

Berdasarkan evaluasi kuantitatif dan pengujian kualitatif, SI-REKTA memiliki empat keterbatasan utama:

1. **Ketergantungan pada kecocokan leksikal.** TF-IDF hanya mengenali kata dan frasa yang terdapat dalam 8.332 fitur training. Istilah baru (*out-of-vocabulary*) atau sinonim yang berbeda ejaan belum dapat dipetakan secara semantik.
2. **Ketimpangan cakupan kosakata antar dosen.** Meskipun normalisasi L2 menyamakan skala panjang vektor profil, dosen dengan sedikit dokumen (seperti 8-10 publikasi) tetap memiliki cakupan fitur aktif yang lebih sempit (minimal 124 fitur aktif) dibandingkan dosen berdokumen banyak (maksimal 2.171 fitur aktif).
3. **Tidak mempertimbangkan faktor non-topik.** Sistem belum memuat informasi kuota bimbingan, beban kerja aktif, status cuti/studi lanjut, atau kesediaan dosen untuk menerima mahasiswa.
4. **Sifat rekomendasi sebagai rujukan awal.** Nilai evaluasi pada data uji tidak menjamin seluruh rekomendasi selalu sesuai dengan preferensi mahasiswa maupun keputusan final komisi tugas akhir.

## 5.6 Manfaat Solusi terhadap Permasalahan

Keterkaitan antara permasalahan awal pada Bab I dan manfaat nyata yang dihasilkan SI-REKTA dirangkum pada Tabel 5.3.

**Tabel 5.3 Pemetaan Manfaat Solusi terhadap Permasalahan Awal**

| Permasalahan Awal (Bab I) | Manfaat Solusi SI-REKTA bagi Mahasiswa |
|---|---|
| Pencarian riwayat TA dan publikasi 17 dosen masih manual pada sumber terpisah. | **Informasi dosen lebih terpusat:** Mahasiswa dapat menelusuri riwayat bimbingan TA, publikasi ilmiah, dan kata kunci keahlian seluruh 17 dosen dalam satu aplikasi web (`/dosen` dan `/dosen/:slug`). |
| Perbandingan banyak judul untuk memahami keahlian tiap dosen membutuhkan waktu lama. | **Memudahkan penelusuran keahlian dosen:** Ekstraksi Top-8 kata kunci TF-IDF per dosen dan fitur pencarian internal pada halaman profil mempercepat pemahaman fokus riset tiap dosen. |
| Belum ada alat pencocokan otomatis berbasis rencana topik TA. | **Mempermudah pencarian calon pembimbing:** Cukup memasukkan rencana judul (6-30 kata) pada `/cari`, mahasiswa langsung memperoleh tiga kandidat dosen teratas beserta kata kunci yang cocok. |

---

# BAB VI PENUTUP

## 6.1 Kesimpulan

Berdasarkan seluruh tahapan perancangan, pengembangan model, integrasi sistem, dan evaluasi yang telah dilaksanakan, dapat disimpulkan hal-hal berikut:

1. Penggabungan dua sumber data akademik dosen DSI Universitas Andalas (`Judul_TA.csv` dan `Publikasi_Dosen.csv`) melalui tahapan Data Cleaning, Data Standardization, Text Preprocessing dengan Hybrid Domain-Specific Academic Stopwords tanpa stemming, dan Data Integration berhasil membentuk dataset bersih berjumlah 1.317 baris relasi (707 relasi TA dari 623 judul bersih dan 610 publikasi ilmiah) untuk 17 dosen tetap pada 4 Kelompok Keahlian.
2. Model rekomendasi berbasis TF-IDF N-Gram `(1, 2)` dengan `sublinear_tf=True`, `smooth_idf=True`, dan normalisasi L2 yang di-fit pada 1.186 dokumen training menghasilkan 8.332 fitur serta matriks profil keahlian 17 dosen berukuran `17 x 8.332` melalui *mean pooling* dan normalisasi L2.
3. Pengujian independen menggunakan pustaka `ranx` pada 113 judul TA testing yang bebas kebocoran data menunjukkan performa **Hit Rate@3 sebesar 79,65%**, **Recall@3 sebesar 75,22%**, dan **MRR@3 sebesar 0,6136 (61,36%)**.
4. Model berhasil diintegrasikan ke dalam aplikasi web SI-REKTA (React, TypeScript, Tailwind CSS, FastAPI, SQLAlchemy, dan MySQL `sirekta_db`) dengan fitur pencarian Top-3, kata kunci cocok, halaman profil detail dosen (`/dosen/:slug`), pedoman TA, riwayat lokal, serta halaman transparansi metodologi.

## 6.2 Saran Pengembangan Selanjutnya

Untuk meningkatkan kualitas SI-REKTA pada pengembangan berikutnya, disarankan tiga langkah konkret berikut:

1. **Pembaruan korpus secara berkala.** Menambahkan mekanisme pembaruan data riwayat TA dan publikasi dosen setiap semester diikuti pelatihan ulang artefak model agar topik penelitian terbaru dan perubahan daftar dosen tetap terakomodasi.
2. **Eksplorasi representasi semantik.** Melakukan eksperimen pembanding menggunakan *word/sentence embeddings* multibahasa (seperti *multilingual sentence transformers*) atau pendekatan hibrida leksikal-semantik untuk mengurangi keterbatasan *out-of-vocabulary* dan sinonim istilah.
3. **Integrasi data operasional jurusan.** Apabila diadopsi secara resmi oleh Departemen Sistem Informasi, sistem dapat dilengkapi informasi ketersediaan atau status kuota bimbingan dosen secara terintegrasi dengan sistem akademik jurusan.

---

# DAFTAR PUSTAKA

Bassani, E. (2022). ranx: A blazing-fast Python library for ranking evaluation and comparison. In *Advances in Information Retrieval: 44th European Conference on IR Research (ECIR 2022)*, Part II (pp. 259-264). Springer. https://doi.org/10.1007/978-3-030-99739-7_30

Manning, C. D., Raghavan, P., & Schütze, H. (2008). *Introduction to Information Retrieval*. Cambridge University Press.

Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M., & Duchesnay, E. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research*, 12(85), 2825-2830.

Salton, G., & Buckley, C. (1988). Term-weighting approaches in automatic text retrieval. *Information Processing & Management*, 24(5), 513-523. https://doi.org/10.1016/0306-4573(88)90021-0

Studer, S., Bui, T. B., Drescher, C., Hanuschkin, A., Winkler, L., Peters, S., & Müller, K.-R. (2021). Towards CRISP-ML(Q): A machine learning process model with quality assurance methodology. *Machine Learning and Knowledge Extraction*, 3(2), 392-413. https://doi.org/10.3390/make3020020

---

# LAMPIRAN

## Lampiran A - Tautan Repositori dan Berkas Proyek

- **Repositori GitHub:** https://github.com/accfd/SI-REKTA
- **Notebook Eksperimen & Evaluasi:** `docs/SIREKTA.ipynb`
- **Artefak Model:** `model/vectorizer.joblib`, `model/matriks_tfidf_profil_dosen.npz`, `model/daftar_profil_dosen.csv`, `model/metadata_model.json`
- **Skrip Pembangkit Basis Data:** `generate_sql.py` dan `sirekta.sql`
- **Kode Backend:** `backend/app/main.py`, `backend/app/recommender.py`, `backend/app/preprocessor.py`, `backend/app/models.py`
- **Kode Frontend:** `frontend/src/App.tsx`, `frontend/src/pages/` (`BerandaPage.tsx`, `CariDosenPage.tsx`, `DaftarDosenPage.tsx`, `ProfilDosenPage.tsx`, `DokumenPedomanPage.tsx`, `HistoryPage.tsx`, `InformasiPage.tsx`)

## Lampiran B - Ringkasan `model/metadata_model.json`

```json
{
  "nama_model": "SI-REKTA",
  "metode_pembobotan": "TF-IDF",
  "metode_pemeringkatan": "Cosine Similarity",
  "jumlah_dosen": 17,
  "jumlah_fitur_tfidf": 8332,
  "bentuk_matriks_profil": [17, 8332],
  "random_state": 42,
  "proporsi_target_testing_judul_ta": 0.2,
  "jumlah_publikasi_training": 610,
  "jumlah_publikasi_testing": 0,
  "jumlah_judul_ta_training": 480,
  "jumlah_judul_ta_testing": 113,
  "jumlah_kueri_evaluasi": 113,
  "metrik_evaluasi": {
    "Hit Rate@3": 0.7965,
    "Recall@3": 0.7522,
    "MRR@3": 0.6136
  }
}
```

## Lampiran C - Pembagian Kontribusi Anggota Kelompok 5

| Anggota (NIM) | Peran & Kontribusi Utama |
|---|---|
| Farrel Ghufran Rahman (`2411521009`) | Pengolahan dataset, pengembangan & evaluasi model (`SIREKTA.ipynb`), serta penyusunan Draft Paper. |
| Fuadi Dhiyaulhaq (`2411522001`) | Perancangan & integrasi sistem web (Backend FastAPI, MySQL `sirekta_db`, Frontend React), demonstrasi sistem, serta penyusunan Final Report. |
| Rafa Gian Atthari (`2411522014`) | Analisis kebutuhan, penyusunan materi metodologi & solusi presentasi, serta penyusunan Draft Paper. |
