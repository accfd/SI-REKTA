# LAPORAN AKHIR PROYEK MACHINE LEARNING

## Pembangunan Sistem Rekomendasi Dosen Pembimbing Tugas Akhir Berbasis *Content-Based Filtering* Menggunakan Metode TF-IDF dan Cosine Similarity di Departemen Sistem Informasi Universitas Andalas

---

**Mata Kuliah:** Machine Learning (DSI61133) - Semester 5  
**Dosen Pengampu:**
1. Febby Apri Wenando, S.Kom., M.Eng., Ph.D.
2. Aina Hubby Aziira, S.Kom., M.Eng.

**Disusun Oleh (Kelompok 5):**
- Fuadi Dhiyaulhaq (2411522001) - Ketua
- Farrel Ghufran Rahman (2411521009) - Anggota
- Rafa Gian Atthari (2411522014) - Anggota

**Departemen Sistem Informasi**  
**Fakultas Teknologi Informasi**  
**Universitas Andalas**  
**Padang, Desember 2026**

---

## KATA PENGANTAR

Alhamdulillah 'ala kulli hal, puji syukur penulis panjatkan ke hadirat Allah SWT atas rahmat dan karunia-Nya sehingga laporan akhir proyek mata kuliah Machine Learning (DSI61133) yang berjudul *"Pembangunan Sistem Rekomendasi Dosen Pembimbing Tugas Akhir Berbasis Content-Based Filtering Menggunakan Metode TF-IDF dan Cosine Similarity di Departemen Sistem Informasi Universitas Andalas"* dapat diselesaikan dengan baik. Laporan ini disusun untuk memenuhi tugas akhir mata kuliah sekaligus mendokumentasikan secara sistematis seluruh tahapan pengembangan sistem SI-REKTA.

Laporan ini memuat rangkaian pengembangan proyek secara menyeluruh, mulai dari identifikasi permasalahan pemilihan calon pembimbing tugas akhir, eksplorasi dan pra-pemrosesan data riwayat bimbingan serta publikasi ilmiah 17 dosen DSI, perancangan dan pemodelan TF-IDF dengan Cosine Similarity, integrasi model ke dalam aplikasi web berbasis FastAPI, MySQL, dan React, hingga evaluasi kinerja dan analisis hasil pengujian.

Penyusunan proyek dan laporan ini tidak lepas dari dukungan berbagai pihak. Oleh karena itu, penulis menyampaikan terima kasih kepada Bapak Febby Apri Wenando, S.Kom., M.Eng., Ph.D., selaku dosen pengampu sebelum UTS, serta Ibu Aina Hubby Aziira, S.Kom., M.Eng., selaku dosen pengampu setelah UTS atas bimbingan, arahan, dan masukan selama pengerjaan proyek. Ucapan terima kasih juga disampaikan kepada Departemen Sistem Informasi Fakultas Teknologi Informasi Universitas Andalas atas ketersediaan arsip data akademik, kepada orang tua dan keluarga atas doa serta dukungan yang tiada henti, dan kepada seluruh anggota Kelompok 5 (Fuadi Dhiyaulhaq, Farrel Ghufran Rahman, serta Rafa Gian Atthari) atas kerja sama dan komitmen dari awal hingga laporan ini selesai.

Penulis menyadari bahwa laporan ini masih memiliki keterbatasan dalam penyajian maupun isi, sehingga kritik dan saran yang membangun sangat diharapkan demi perbaikan di masa mendatang. Semoga laporan ini dapat memberikan manfaat bagi mahasiswa, civitas akademika, serta pengembangan layanan informasi di Departemen Sistem Informasi Universitas Andalas.

Padang, Desember 2026  
Kelompok 5

---

## RINGKASAN EKSEKUTIF

Mahasiswa tingkat akhir Departemen Sistem Informasi (DSI) Universitas Andalas menghadapi kendala dalam menemukan calon dosen pembimbing tugas akhir yang sesuai dengan rencana topik penelitian. Data rekam jejak 17 dosen tetap DSI sebenarnya tersedia secara terbuka pada website resmi DSI (halaman arsip tugas akhir dan halaman profil publikasi masing-masing dosen), tetapi belum terpetakan sebagai alat pencocokan topik. Karena penelusuran manual pada 17 halaman dosen menyita waktu, pada praktiknya banyak mahasiswa menentukan calon pembimbing berdasarkan perkiraan pribadi atau rekomendasi teman. Kondisi tersebut melatarbelakangi pengembangan SI-REKTA sebagai sistem rekomendasi berbasis konten (*content-based filtering*).

SI-REKTA mengintegrasikan dua sumber data dari website resmi DSI, yaitu data riwayat bimbingan tugas akhir dan data publikasi ilmiah dosen. Melalui tahapan Data Cleaning, Data Standardization, Text Preprocessing dengan kamus Hybrid Domain-Specific Academic Stopwords tanpa stemming, dan Data Integration, diperoleh 1.317 baris data terpadu yang terdiri atas 707 catatan bimbingan TA (dari 593 judul unik yang terpetakan ke 17 dosen) dan 610 publikasi ilmiah pada 4 Kelompok Keahlian. Pembagian data dilakukan secara berkelompok (*group-aware*) berbasis judul unik dengan proporsi uji 20% dan nilai pengacakan tetap (*random state*) sebesar 42, menghasilkan 1.186 data training dan 131 data testing (113 judul unik) dengan 0 irisan judul identik. Model dibangun menggunakan TfidfVectorizer N-Gram (1, 2), pembobotan TF sublinear, penghalusan IDF, *mean pooling*, dan normalisasi L2 hingga membentuk 8.332 fitur serta matriks profil 17 x 8.332 yang dibandingkan memakai Cosine Similarity.

Model yang telah dilatih kemudian diintegrasikan ke dalam aplikasi web SI-REKTA dengan arsitektur empat komponen, yaitu antarmuka pengguna (React, TypeScript, Vite, Tailwind CSS), layanan REST API (FastAPI dan SQLAlchemy), mesin rekomendasi in-memory, serta basis data relasional MySQL (sirekta_db) berbentuk 3NF yang terdiri atas 10 tabel. Aplikasi menyediakan tujuh halaman aktif yang mencakup formulir pencarian dengan validasi 6-30 kata, tampilan rekomendasi Top-3 beserta kata kunci kecocokan, halaman Daftar Dosen, halaman profil detail dosen, dokumen pedoman TA, riwayat pencarian lokal, peringatan *low confidence*, serta penerapan aturan *Zero Score Exposure*.

Pengujian independen pada 113 judul TA uji menggunakan pustaka ranx menghasilkan Hit Rate@3 sebesar 79,65% (tepat 90 dari 113 judul uji masuk Top-3), Recall@3 sebesar 75,22%, dan MRR@3 sebesar 0,6136 (*Conditional MRR* 0,7704). Berdasarkan kajian benchmark SLR terhadap 15 studi literatur, seluruh capaian tersebut masuk kategori indikatif "Baik". Pengujian kualitatif pada aplikasi web juga membuktikan bahwa penggabungan data publikasi mampu mengatasi kondisi *cold-start* bagi tiga dosen berstatus *publikasi-only*, sehingga SI-REKTA layak dimanfaatkan mahasiswa sebagai alat bantu penjajakan awal calon dosen pembimbing secara cepat dan objektif.

**Kata Kunci:** *Sistem Rekomendasi, Content-Based Filtering, TF-IDF, Cosine Similarity, Dosen Pembimbing, Tugas Akhir*

---

## GLOSARIUM ISTILAH TEKNIS

| Istilah | Pengertian dalam Konteks SI-REKTA |
|---|---|
| **Content-Based Filtering** | Pendekatan rekomendasi yang mencocokkan isi teks masukan pengguna dengan profil teks kandidat tanpa memerlukan data rating pengguna lain. |
| **TF-IDF** | *Term Frequency-Inverse Document Frequency*, metode pembobotan teks yang memberi bobot tinggi pada istilah yang muncul dalam dokumen sekaligus jarang muncul pada dokumen lain. |
| **N-Gram (1, 2)** | Ekstraksi fitur teks yang menggabungkan kata tunggal (*unigram*) dan pasangan dua kata berurutan (*bigram*), seperti "machine learning" atau "mobile gis". |
| **Sublinear TF** | Transformasi logaritmik $1 + \ln(\text{tf})$ pada frekuensi kemunculan kata agar pengulangan kata dalam satu judul tidak langsung mendominasi bobot. |
| **Normalisasi L2** | Penyetaraan panjang Euclidean setiap vektor menjadi bernilai 1 agar perbandingan tidak dipengaruhi panjang judul atau banyaknya dokumen dosen. |
| **Mean Pooling** | Teknik merata-ratakan seluruh vektor dokumen training milik satu dosen per kolom fitur untuk membentuk satu vektor profil keahlian dosen. |
| **Cosine Similarity** | Algoritma pengukuran kemiripan berdasarkan kosinus sudut antara dua vektor dengan rentang nilai 0 sampai 1 pada bobot non-negatif. |
| **Group-Aware Split** | Pembagian data training dan testing berdasarkan identitas kelompok judul unik (id_dokumen) agar satu judul TA dengan dua pembimbing tidak terpecah ke dua subset berbeda. |
| **Data Leakage** | Kebocoran informasi dari data testing ke proses pelatihan (misalnya judul yang sama muncul di training dan testing) yang membuat evaluasi tidak objektif. |
| **Out-of-Vocabulary (OOV)** | Istilah pada judul masukan mahasiswa yang tidak pernah muncul di data training sehingga tidak masuk ke dalam 8.332 fitur kamus model. |
| **Zero Score Exposure** | Aturan rancangan SI-REKTA (SRS) yang menyembunyikan skor Cosine Similarity mentah dari tampilan pengguna dan hanya menampilkan peringkat #1 sampai #3 beserta kata kunci cocok. |
| **Stemming** | Proses pemotongan imbuhan kata menjadi bentuk dasar; sengaja tidak dipakai pada SI-REKTA karena korpus dwibahasa berisiko mengalami pemotongan keliru (*over-stemming*) pada istilah teknis bahasa Inggris. |
| **Cold-Start** | Kondisi dosen baru yang belum memiliki riwayat bimbingan tugas akhir (0 TA) sehingga profil keahliannya dibentuk dari data publikasi ilmiah. |
| **Hit Rate@3 (HR@3)** | Proporsi judul uji yang berhasil menempatkan minimal satu dosen pembimbing asli pada tiga rekomendasi teratas. |
| **Recall@3** | Proporsi keseluruhan dosen pembimbing relevan yang berhasil tertangkap pada tiga rekomendasi teratas, penting untuk judul dengan dua pembimbing. |
| **Mean Reciprocal Rank@3 (MRR@3)** | Rata-rata nilai kebalikan dari peringkat pembimbing relevan pertama pada tiga rekomendasi teratas (1,00 di #1, 0,50 di #2, dan 0,33 di #3). |
| **Conditional MRR** | Rasio MRR@3 dibagi Hit Rate@3 yang mengukur kualitas posisi peringkat khusus pada kueri uji yang berhasil masuk Top-3. |
| **Low Confidence** | Peringatan keyakinan rendah yang aktif secara otomatis apabila skor Cosine Similarity tertinggi berada di bawah ambang batas 0,05. |
| **Third Normal Form (3NF)** | Bentuk normal ketiga pada perancangan basis data relasional untuk mencegah duplikasi data dan menjaga konsistensi relasi antar tabel. |

---

## DAFTAR ISI

1. [BAB I PENDAHULUAN](#bab-i-pendahuluan)
   - 1.1 Latar Belakang Permasalahan
   - 1.2 Identifikasi Masalah
   - 1.3 Tujuan Pengembangan
   - 1.4 Analisis Kebutuhan Solusi
   - 1.5 Ruang Lingkup dan Batasan Proyek
2. [BAB II DATASET DAN PRA-PEMROSESAN DATA](#bab-ii-dataset-dan-pra-pemrosesan-data)
   - 2.1 Sumber dan Deskripsi Dataset
   - 2.2 Analisis Eksplorasi Data
     - 2.2.1 Eksplorasi Dataset Tugas Akhir
     - 2.2.2 Eksplorasi Dataset Publikasi Dosen
   - 2.3 Tahapan Pra-pemrosesan Data
     - 2.3.1 Data Cleaning
     - 2.3.2 Data Standardization
     - 2.3.3 Text Preprocessing dan Hybrid Academic Stopwords
     - 2.3.4 Data Integration
   - 2.4 Pembagian Data Training dan Testing
3. [BAB III METODOLOGI DAN PENGEMBANGAN MODEL](#bab-iii-metodologi-dan-pengembangan-model)
   - 3.1 Kerangka Kerja Pengembangan
   - 3.2 Pemilihan Algoritma Pemodelan
   - 3.3 Konfigurasi TF-IDF dan Pembentukan Profil Dosen
   - 3.4 Simulasi Perhitungan Rekomendasi
   - 3.5 Penyimpanan dan Verifikasi Artefak Model
4. [BAB IV ARSITEKTUR DAN INTEGRASI SISTEM](#bab-iv-arsitektur-dan-integrasi-sistem)
   - 4.1 Arsitektur Sistem Informasi SI-REKTA
   - 4.2 Perancangan Basis Data dan Kata Kunci Keahlian
     - 4.2.1 Perancangan Basis Data Relasional
     - 4.2.2 Ekstraksi Otomatis Kata Kunci Keahlian Dosen
   - 4.3 Integrasi Model ke Layanan Backend
   - 4.4 Implementasi Antarmuka Pengguna
5. [BAB V EVALUASI DAN PEMBAHASAN](#bab-v-evaluasi-dan-pembahasan)
   - 5.1 Metode dan Metrik Evaluasi Model
   - 5.2 Hasil Evaluasi dan Analisis Performa
     - 5.2.1 Analisis Performa Hit Rate@3
     - 5.2.2 Analisis Performa Recall@3
     - 5.2.3 Analisis Performa MRR@3
   - 5.3 Pengujian Kualitatif pada Sistem
   - 5.4 Analisis Kasus Gagal dan Keterbatasan Model
   - 5.5 Manfaat Solusi terhadap Permasalahan
6. [BAB VI PENUTUP](#bab-vi-penutup)
   - 6.1 Kesimpulan
   - 6.2 Saran Pengembangan Selanjutnya
7. [DAFTAR PUSTAKA](#daftar-pustaka)
8. [LAMPIRAN](#lampiran)

## DAFTAR TABEL

- Tabel 1.1 Kebutuhan Fungsional dan Non-Fungsional SI-REKTA
- Tabel 2.1 Struktur Kolom Dataset Sumber
- Tabel 2.2 Contoh Hasil Sebelum dan Sesudah Text Preprocessing
- Tabel 2.3 Contoh Lima Baris Hasil Integrasi Dataset SI-REKTA
- Tabel 2.4 Rekonsiliasi Pembagian Data Training dan Testing
- Tabel 2.5 Distribusi Dokumen Training 17 Dosen DSI
- Tabel 3.1 Perbandingan Pendekatan Algoritma Pemodelan
- Tabel 3.2 Konfigurasi Parameter TfidfVectorizer Model SI-REKTA
- Tabel 3.3 Pembobotan TF-IDF dan Normalisasi L2 Vektor Kueri
- Tabel 3.4 Perhitungan Cosine Similarity Tiga Dosen Teratas
- Tabel 3.5 Spesifikasi Artefak Model yang Disimpan
- Tabel 4.1 Struktur 10 Tabel Relasional Database sirekta_db
- Tabel 4.2 Daftar Endpoint REST API Backend SI-REKTA
- Tabel 4.3 Daftar 7 Rute Aktif Antarmuka Web SI-REKTA
- Tabel 5.1 Ringkasan Hasil Evaluasi pada 113 Judul Uji
- Tabel 5.2 Rentang Benchmark Hit Rate@3 dan Posisi SI-REKTA
- Tabel 5.3 Rentang Benchmark Recall@3 dan Posisi SI-REKTA
- Tabel 5.4 Rentang Benchmark MRR@3 dan Posisi SI-REKTA
- Tabel 5.5 Hasil Pengujian Kualitatif Empat Contoh Judul

## DAFTAR GAMBAR

- Gambar 2.1 Distribusi Publikasi Ilmiah Awal per Dosen DSI
- Gambar 2.2 Distribusi Dokumen Training per 17 Dosen DSI
- Gambar 3.1 Alur Dua Belas Tahapan Pengembangan SI-REKTA
- Gambar 4.1 Diagram Arsitektur Empat Komponen SI-REKTA
- Gambar 4.2 Diagram Entity-Relationship Database sirekta_db
- Gambar 4.3 Sequence Diagram Alur Rekomendasi SI-REKTA
- Gambar 4.4 Tampilan Halaman Beranda SI-REKTA
- Gambar 4.5 Tampilan Halaman Pencarian dan Rekomendasi Top-3
- Gambar 4.6 Tampilan Halaman Direktori Dosen SI-REKTA
- Gambar 4.7 Tampilan Halaman Profil Detail Dosen SI-REKTA
- Gambar 4.8 Tampilan Halaman Dokumen Pedoman Tugas Akhir
- Gambar 4.9 Tampilan Halaman Riwayat Pencarian SI-REKTA
- Gambar 4.10 Tampilan Halaman Informasi Sistem SI-REKTA
- Gambar 5.1 Grafik Perbandingan Metrik Evaluasi SI-REKTA
- Gambar 5.2 Hasil Pengujian Kasus 1 Topik Mobile GIS
- Gambar 5.3 Hasil Pengujian Kasus 2 Topik Machine Learning
- Gambar 5.4 Hasil Pengujian Kasus 3 Topik TOGAF ADM
- Gambar 5.5 Tampilan Peringatan Keyakinan Rendah Kasus 4
- Gambar 5.6 Kasus Gagal 1 pada Topik Business Intelligence
- Gambar 5.7 Kasus Gagal 2 Topik Sistem Informasi Pesantren

---

# BAB I PENDAHULUAN

## 1.1 Latar Belakang Permasalahan

Pemilihan dosen pembimbing tugas akhir (TA) merupakan tahap awal yang berpengaruh terhadap kelancaran penelitian mahasiswa tingkat akhir. Kesesuaian antara topik tugas akhir dan bidang keahlian dosen pembimbing membantu proses perumusan masalah, pemilihan metode, dan validasi teknis agar tetap terarah.

Di Departemen Sistem Informasi (DSI) Fakultas Teknologi Informasi Universitas Andalas, data rekam jejak akademik dosen sebenarnya sudah tersedia secara terbuka pada website resmi DSI (halaman arsip tugas akhir serta halaman profil masing-masing dosen). Berdasarkan hasil pengumpulan data dalam proyek ini, tercatat 625 baris riwayat bimbingan tugas akhir dan 614 baris publikasi ilmiah yang tersebar pada 17 dosen tetap DSI dalam empat Kelompok Keahlian (KK), yaitu Rekayasa Data dan Business Intelligence (RDBI), System Development (SD), System Enterprise (SE), serta Tata Kelola Infrastruktur Teknologi Informasi (TKITI).

Meskipun data akademik tersebut tersedia, informasi keahlian dosen belum terpetakan dalam satu alat pencocokan berbasis topik. Apabila ingin mencocokkan topik secara manual, mahasiswa harus membuka halaman riwayat bimbingan dan daftar publikasi 17 dosen satu per satu lalu membaca ratusan judul. Karena proses tersebut menyita waktu, pada praktiknya mahasiswa sering menentukan calon pembimbing berdasarkan perkiraan pribadi atau informasi dari teman tanpa menelusuri kesesuaian rekam jejak riset dosen secara sistematis.

## 1.2 Identifikasi Masalah

Berdasarkan kondisi lapangan di atas, terdapat tiga permasalahan utama yang melatarbelakangi pengembangan SI-REKTA:

1. Penelusuran kesesuaian bidang keahlian secara manual mengharuskan mahasiswa membuka riwayat bimbingan TA dan daftar publikasi 17 dosen satu per satu.
2. Membandingkan ratusan hingga lebih dari seribu judul dokumen untuk memahami bidang keahlian tiap dosen menyita waktu, sehingga pada praktiknya banyak mahasiswa akhirnya mengajukan calon pembimbing berdasarkan perkiraan pribadi atau rekomendasi teman.
3. Belum tersedia sistem rekomendasi terpusat yang dapat mencocokkan rencana judul TA mahasiswa ke kandidat dosen pembimbing secara otomatis.

## 1.3 Tujuan Pengembangan

SI-REKTA dikembangkan untuk menjawab ketiga permasalahan tersebut dengan tujuan berikut:

1. Mengintegrasikan data riwayat bimbingan tugas akhir dan publikasi ilmiah 17 dosen DSI ke dalam satu basis data relasional serta matriks profil keahlian.
2. Membangun model rekomendasi berbasis TF-IDF dan Cosine Similarity yang menyaring tiga calon dosen pembimbing teratas (Top-3) secara cepat dan objektif berdasarkan kemiripan teks rencana judul tugas akhir mahasiswa.
3. Menyediakan aplikasi web sistem rekomendasi terpusat yang menghubungkan hasil rekomendasi maupun direktori dosen ke halaman profil detail dosen agar mahasiswa dapat memeriksa daftar riwayat bimbingan tugas akhir dan publikasi ilmiah tiap dosen, dilengkapi fitur pendukung berupa kata kunci keahlian, dokumen pedoman TA, dan riwayat pencarian.

## 1.4 Analisis Kebutuhan Solusi

Berdasarkan tujuan pengembangan tersebut, diturunkan kebutuhan fungsional dan non-fungsional SI-REKTA beserta implementasi aktualnya pada Tabel 1.1.

**Tabel 1.1 Kebutuhan Fungsional dan Non-Fungsional SI-REKTA**

| Kategori | Kebutuhan | Implementasi Aktual di SI-REKTA |
|---|---|---|
| Fungsional | Validasi dan input rencana judul TA | Formulir pada halaman pencarian dengan penghitung kata waktu nyata dan validasi 6-30 kata di frontend maupun backend (validasi_judul). |
| Fungsional | Pemeringkatan Top-3 dan penjelasan kata kunci | RecommenderEngine menghitung Cosine Similarity terhadap 17 profil dan mengekstrak maksimal 5 kata kunci cocok. |
| Fungsional | Direktori dan profil detail dosen | Halaman direktori dosen (pencarian, filter 4 KK, pengurutan) dan halaman profil dosen (riwayat TA, posisi pembimbing pertama maupun kedua, dan publikasi lengkap). |
| Fungsional | Akses pedoman TA dan riwayat pencarian | Halaman dokumen pedoman (pratinjau dan unduh PDF) serta halaman riwayat yang tersimpan pada localStorage browser. |
| Fungsional | Transparansi metodologi dan evaluasi | Halaman informasi sistem yang memuat penjelasan metodologi dan menyinkronkan metadata dari layanan API. |
| Non-Fungsional | *Zero Score Exposure* (SRS) | Skor Cosine Similarity mentah hanya dipakai di internal backend untuk pengurutan dan tidak ditampilkan ke pengguna. |
| Non-Fungsional | Privasi data | Tidak menampilkan NIP, nomor telepon, atau email pribadi dosen, serta tidak memerlukan akun login mahasiswa. |
| Non-Fungsional | Responsivitas antarmuka | Tata letak adaptif mulai layar seluler (375px) hingga desktop tanpa overflow horizontal. |

## 1.5 Ruang Lingkup dan Batasan Proyek

Agar pengembangan sistem tetap terarah dan sesuai sasaran, ruang lingkup serta batasan proyek SI-REKTA ditetapkan sebagai berikut:

1. Model mencakup 17 dosen tetap Departemen Sistem Informasi Universitas Andalas yang tercatat pada dataset publikasi dan riwayat bimbingan.
2. SI-REKTA bersifat alat bantu rekomendasi awal berbasis kemiripan teks dan tidak menetapkan dosen pembimbing secara resmi.
3. Sistem tidak memeriksa kuota bimbingan ataupun menjamin kesediaan dosen untuk menerima mahasiswa; keputusan akhir tetap mengikuti mekanisme resmi Departemen Sistem Informasi.
4. Sistem berasumsi masukan pengguna berupa rencana judul atau topik tugas akhir yang relevan dengan bidang Sistem Informasi serta ditulis dengan ejaan yang benar tanpa salah ketik (*typo*). Meskipun sistem menerapkan validasi panjang 6 hingga 30 kata dan penanda keyakinan rendah, sistem belum dilengkapi koreksi ejaan otomatis sehingga ketepatan rekomendasi tetap bergantung pada kualitas teks masukan.

---

# BAB II DATASET DAN PRA-PEMROSESAN DATA

## 2.1 Sumber dan Deskripsi Dataset

SI-REKTA menggunakan dua sumber dataset yang dikumpulkan dari website resmi Departemen Sistem Informasi (DSI) Fakultas Teknologi Informasi Universitas Andalas, lalu disusun menjadi dua berkas CSV. Berkas pertama adalah Judul_TA.csv (pemisah titik koma ";") yang memuat 625 baris awal data riwayat bimbingan tugas akhir lulusan DSI dari halaman arsip tugas akhir (https://si.fti.unand.ac.id/penelitian/tugas-akhir). Berkas kedua adalah Publikasi_Dosen.csv (pemisah koma ",") yang berisi 614 baris awal data publikasi ilmiah milik 17 dosen tetap DSI dari halaman profil masing-masing dosen pada portal resmi DSI (https://si.fti.unand.ac.id/[nama-dosen]). Rincian kolom utama dan penggunaannya disajikan pada Tabel 2.1.

**Tabel 2.1 Struktur Kolom Dataset Sumber**

| Dataset | Kolom Utama | Kegunaan dalam Sistem |
|---|---|---|
| Judul_TA.csv | judul_ta, pembimbing_1, pembimbing_2, tahun, nama_mahasiswa, nim | judul_ta dipakai untuk pelatihan dan pengujian model; pembimbing_1 dan pembimbing_2 dipetakan ke 17 dosen; metadata mahasiswa serta tahun ditampilkan pada profil dosen. |
| Publikasi_Dosen.csv | nama_dosen, kelompok_keahlian, judul_publikasi, tahun | judul_publikasi memperkaya profil keahlian dosen pada data training; kelompok_keahlian memetakan 4 KK (RD-BI, SD, SE, TK-ITI). |

## 2.2 Analisis Eksplorasi Data

Sebelum tahap pra-pemrosesan dan pemodelan dijalankan, dilakukan analisis eksplorasi secara terpisah terhadap kedua sumber dataset, yaitu Judul_TA.csv dan Publikasi_Dosen.csv. Pemisahan ini memudahkan pemetaan kondisi data mentah pada masing-masing berkas yang menjadi dasar aturan pembersihan data, standardisasi nama dosen, dan validasi masukan sistem.

### 2.2.1 Eksplorasi Dataset Tugas Akhir

Pemeriksaan awal pada Judul_TA.csv difokuskan pada kelengkapan kolom, nilai kosong (NaN), penanda strip ("-"), dan baris tugas akhir yang tidak mencantumkan pembimbing menggunakan cuplikan kode berikut:

<table><tr><td><pre>jumlah_strip = df_ta.apply(lambda col: col.astype(str).str.strip().eq("-").sum())
&#160;
ringkasan_ta = pd.DataFrame({
    "Tipe Data": df_ta.dtypes.astype(str),
    "Jumlah Nilai Terisi": df_ta.notna().sum(),
    "Jumlah Missing (NaN)": df_ta.isna().sum(),
    "Persentase Missing (%)": (df_ta.isna().mean() * 100).round(2),
    "Jumlah Tanda '-'": jumlah_strip,
    "Persentase '-' (%)": (jumlah_strip / len(df_ta) * 100).round(2)
})
&#160;
mask_p1_kosong = df_ta["pembimbing_1"].isna() | df_ta["pembimbing_1"].astype(str).str.strip().isin(["", "-"])
mask_p2_kosong = df_ta["pembimbing_2"].isna() | df_ta["pembimbing_2"].astype(str).str.strip().isin(["", "-"])
ta_tanpa_pembimbing = df_ta[mask_p1_kosong &amp; mask_p2_kosong]</pre></td></tr></table>

**Hasil eksekusi pemeriksaan kelengkapan dataset tugas akhir:**
<table><tr><td><pre>Judul_TA.csv (625 baris, 8 kolom, 0 duplikasi baris utuh)
- pembimbing_1 : 1 NaN (0.16%), 1 tanda '-' (0.16%), 623 isian (24 variasi nama dosen)
- pembimbing_2 : 0 NaN (0.00%), 457 tanda '-' (73.12%), 168 isian (18 variasi nama dosen)
- Baris TA tanpa pembimbing 1 maupun pembimbing 2: 2 baris (no 248 dan no 254)</pre></td></tr></table>

Selanjutnya, dilakukan penelusuran terhadap variasi penulisan nama pembimbing serta distribusi panjang kata pada 625 judul tugas akhir melalui kode berikut:

<table><tr><td><pre>for kolom in ["pembimbing_1", "pembimbing_2"]:
    nama = df_ta[kolom].fillna("").astype(str).str.strip()
    nama = nama[~nama.isin(["", "-"])]
    print(f"{kolom}: {nama.nunique()} variasi nama pembimbing dan {len(nama)} isian")
&#160;
word_count_ta = df_ta["judul_ta"].fillna("").astype(str).str.split().str.len()
print("Statistik jumlah kata pada judul tugas akhir:")
display(word_count_ta.describe().to_frame("Jumlah Kata"))</pre></td></tr></table>

**Hasil eksekusi pemeriksaan variasi nama pembimbing dan panjang kata judul TA:**
<table><tr><td><pre>pembimbing_1: 24 variasi nama pembimbing dan 623 isian
  Contoh variasi: "Prof. Surya Afnarius, Ph.D" (59), "Prof. Surya Afnarius, PhD" (11),
                  "Ricky Akbar, M.Kom" (145), "Husnil Kamil, MT" (93)
pembimbing_2: 18 variasi nama pembimbing dan 168 isian
  Contoh variasi: "Rahmatika Pratama S, MT" (17), "Rahmatika Pratama, MT" (4),
                  "Jefril Ramadoni,M.Kom" (4)
&#160;
Statistik jumlah kata pada judul tugas akhir (625 judul):
count   625.000000
mean     16.596800
std       3.978386
min       6.000000
25%      14.000000
50%      16.000000
75%      19.000000
max      30.000000</pre></td></tr></table>

Temuan pada Judul_TA.csv menjadi landasan langsung bagi tiga tahapan berikutnya. Pertama, adanya 458 tanda strip "-" pada kolom pembimbing (1 pada kolom pembimbing pertama dan 457 pada kolom pembimbing kedua) serta 2 baris TA tanpa pembimbing mendasari tahap Data Cleaning pada Subbab 2.3.1 agar tanda strip dinormalisasi menjadi nilai kosong standar (NaN) dan baris tanpa pembimbing dikeluarkan. Kedua, ditemukannya 24 variasi ejaan pada kolom pembimbing pertama dan 18 variasi pada kolom pembimbing kedua, termasuk perbedaan gelar ("Ph.D" dan "PhD", "MT" dan "M.T.", "M.Kom" dan "M.Kom."), salah ketik spasi ("Jefril Ramadoni,M.Kom"), serta 7 variasi nama dari luar 17 dosen tetap DSI, menjadi dasar penyusunan kamus alias pada tahap Data Standardization di Subbab 2.3.2.

Ketiga, distribusi panjang judul pada 625 tugas akhir menunjukkan panjang minimum 6 kata, kuartil bawah 14 kata, median 16 kata, rata-rata 16,60 kata (simpangan baku 3,98 kata), kuartil atas 19 kata, dan panjang maksimum 30 kata. Rentang panjang 6 hingga 30 kata tersebut dijadikan dasar aturan validasi masukan judul 6-30 kata pada formulir antarmuka web dan fungsi validasi judul di sisi backend. Selain itu, karena satu judul TA dapat memiliki 1 atau 2 dosen pembimbing, data TA membentuk relasi *many-to-many* yang pada tahap standardisasi berkembang menjadi lebih dari satu baris relasi dosen dan dokumen.

### 2.2.2 Eksplorasi Dataset Publikasi Dosen

Pemeriksaan kelengkapan kolom pada Publikasi_Dosen.csv dijalankan dengan cuplikan kode berikut:

<table><tr><td><pre>ringkasan_pub = pd.DataFrame({
    "Tipe Data": df_pub.dtypes.astype(str),
    "Jumlah Nilai Terisi": df_pub.notna().sum(),
    "Jumlah Missing": df_pub.isna().sum(),
    "Persentase Missing (%)": (df_pub.isna().mean() * 100).round(2)
})
display(ringkasan_pub)
print(f"Jumlah baris: {len(df_pub)}")
print(f"Jumlah kolom: {df_pub.shape[1]}")
print(f"Duplikasi seluruh baris: {df_pub.duplicated().sum()}")
print(f"Jumlah dosen unik pada dataset publikasi: {df_pub['nama_dosen'].nunique()}")</pre></td></tr></table>

**Hasil eksekusi pemeriksaan kelengkapan dataset publikasi dosen:**
<table><tr><td><pre>Publikasi_Dosen.csv (614 baris, 5 kolom, 0 duplikasi baris utuh)
- nama_dosen, kelompok_keahlian, judul_publikasi : 0 NaN (614 terisi)
- tahun                                          : 37 NaN (6.03%)
- Jumlah dosen unik pada dataset publikasi       : 17 dosen</pre></td></tr></table>

Selanjutnya, dilakukan pemeriksaan terhadap statistik panjang kata judul publikasi, baris dengan panjang judul ekstrem 1 kata, serta judul yang masih ditempeli ekor sitasi jurnal dan nomor halaman menggunakan kode berikut:

<table><tr><td><pre>word_count_pub = df_pub["judul_publikasi"].fillna("").astype(str).str.split().str.len()
print("Statistik jumlah kata pada judul publikasi:")
display(word_count_pub.describe().to_frame("Jumlah Kata"))
&#160;
# Periksa judul ekstrem 1 kata (membedakan topik sah vs artefak nama jurnal).
display(df_pub[word_count_pub == 1][["no", "nama_dosen", "judul_publikasi", "tahun"]])
&#160;
# Deteksi judul yang masih tertempel ekor sitasi jurnal dan halaman.
pola_sitasi_eda = r"\.\s+[^.]+,\s*\d+\s*\(\d+\),\s*\d+\s*[-–]\s*\d+\s*$"
pub_bersitasi = df_pub[df_pub["judul_publikasi"].fillna("").str.contains(pola_sitasi_eda, regex=True)]
print(f"Judul publikasi yang masih tertempel metadata sitasi jurnal/halaman: {len(pub_bersitasi)} baris")
display(pub_bersitasi[["no", "nama_dosen", "judul_publikasi", "tahun"]])</pre></td></tr></table>

**Hasil eksekusi pemeriksaan panjang kata, judul 1 kata, dan ekor sitasi publikasi:**
<table><tr><td><pre>Statistik jumlah kata pada judul publikasi (614 judul):
count   614.000000
mean     12.894137
std       4.372933
min       1.000000
25%      10.000000
50%      13.000000
75%      16.000000
max      27.000000
&#160;
Pemeriksaan judul publikasi 1 kata (2 baris):
- no 39  | Prof. Surya Afnarius, Ph.D. | GIS   | tahun: 2017
- no 354 | Jefril Rahmadoni, M.Kom.    | JMKSP | tahun: NaN
&#160;
Judul publikasi yang masih tertempel metadata sitasi jurnal/halaman (2 baris):
- no 96  | Febby Apri Wenando, M.Eng., Ph.D. | Pelatihan Penggunaan Aplikasi Zoom Untuk Pembelajaran Daring ...
- no 319 | Jefril Rahmadoni, M.Kom.          | Isu Global Manajemen Pembiayaan Pendidikan di SD Indonesian ... </pre></td></tr></table>

Hasil pemeriksaan di atas melandasi langsung aturan pembersihan pada tahap Data Cleaning (Subbab 2.3.1) dan Text Preprocessing (Subbab 2.3.3). Pada temuan judul 1 kata, baris "JMKSP" yang tidak bertahun dikenali sebagai artefak pecahan akronim jurnal sehingga dikeluarkan, sedangkan judul "GIS" yang bertahun 2017 merupakan topik sah sehingga tetap dipertahankan. Pada temuan ekor sitasi, dua judul milik Febby Apri Wenando, M.Eng., Ph.D. (no 96) dan Jefril Rahmadoni, M.Kom. (no 319) dipotong ekor sitasinya agar nama jurnal tidak mencemari kamus TF-IDF; setelah pemotongan tersebut, satu baris duplikat tersembunyi turut terdeteksi dan dihapus. Selain itu, dua judul umum ("Perancangan Sistem" dan "Implementasi Sistem") akan tersaring keluar secara otomatis pada tahap Text Preprocessing karena seluruh katanya termasuk stopword akademik.

Dari sisi sebaran per dosen, jumlah publikasi ilmiah milik 17 dosen tetap DSI tidak merata sebagaimana ditunjukkan pada Gambar 2.1. Perbedaan jumlah dokumen yang cukup lebar antar dosen ini menjadi salah satu pertimbangan utama penerapan normalisasi panjang vektor L2 pada tahap pemodelan di Bab III agar dosen dengan jumlah publikasi lebih sedikit tetap memiliki peluang peringkat yang seimbang.

![Distribusi Jumlah Publikasi Ilmiah per Dosen pada Tahap EDA](report_assets/eda_publikasi_per_dosen.png)  
*Gambar 2.1 Distribusi Publikasi Ilmiah Awal per Dosen DSI.*

## 2.3 Tahapan Pra-pemrosesan Data

Seluruh tahap pra-pemrosesan dijalankan secara deterministik dalam empat langkah terurut berikut.

### 2.3.1 Data Cleaning

Pembersihan placeholder, penghapusan baris tanpa pembimbing, serta pemotongan ekor sitasi jurnal dijalankan melalui cuplikan kode berikut:

<table><tr><td><pre># 1. Rapikan spasi dan konversi placeholder '-' / string kosong menjadi NaN standar.
for kolom in ["judul_ta", "pembimbing_1", "pembimbing_2"]:
    ta_work[kolom] = ta_work[kolom].apply(lambda x: x.strip() if isinstance(x, str) else x)
    ta_work[kolom] = ta_work[kolom].replace({"": np.nan, "-": np.nan})
&#160;
# 2. Keluarkan baris TA tanpa judul atau tanpa pembimbing sama sekali.
ta_work = ta_work.dropna(subset=["judul_ta"])
mask_ta_tanpa_pembimbing = ta_work["pembimbing_1"].isna() &amp; ta_work["pembimbing_2"].isna()
ta_work = ta_work[~mask_ta_tanpa_pembimbing].reset_index(drop=True)
&#160;
# 3. Bersihkan ekor sitasi jurnal, volume, dan halaman pada judul publikasi.
pola_sitasi = re.compile(r"\.\s+[^.]+,\s*\d+\s*\(\d+\),\s*\d+\s*[-–]\s*\d+\s*$")</pre></td></tr></table>

**Hasil eksekusi tahap pembersihan data:**
<table><tr><td><pre>Baris TA awal                                      : 625
Placeholder '-' pada pembimbing dinormalisasi ke NaN: 458
Baris TA tanpa pembimbing yang dikeluarkan         : 2
Baris TA bersih tersisa                            : 623
------------------------------------------------------------
Baris publikasi awal                               : 614
Judul publikasi yang dibersihkan ekor sitasinya    : 2
Baris artefak nama jurnal ('JMKSP') dikeluarkan    : 1
Duplikat publikasi tersembunyi yang dihapus        : 1
Baris publikasi bersih tersisa                     : 612
Verifikasi judul topik 1 kata 'GIS' tetap terjaga  : True</pre></td></tr></table>

Melalui tahap ini, tanda strip "-" tidak lagi terbaca sebagai nama pembimbing, ekor sitasi jurnal dihapus agar nama jurnal tidak masuk ke kamus TF-IDF, artefak "JMKSP" dibuang, sedangkan judul topik sah "GIS" tetap terjaga.

### 2.3.2 Data Standardization

Nama pembimbing pada data tugas akhir dicocokkan terhadap 17 nama baku dosen pada data publikasi menggunakan fungsi standardisasi nama sebagai berikut:

<table><tr><td><pre>daftar_dosen = set(pub_work["nama_dosen"].dropna().astype(str).str.strip().unique())
baris_ta = []
&#160;
for indeks, baris in ta_work.iterrows():
    for kolom in ["pembimbing_1", "pembimbing_2"]:
        nama_baku = standardisasi_nama(baris[kolom])
        if nama_baku is not None and nama_baku in daftar_dosen:
            baris_ta.append({
                "nama_dosen": nama_baku,
                "judul_dokumen": baris["judul_ta"],
                "jenis_dokumen": "tugas_akhir"
            })</pre></td></tr></table>

**Hasil eksekusi tahap standardisasi nama dosen:**
<table><tr><td><pre>Relasi dokumen tugas akhir yang cocok : 707
Dokumen publikasi yang dipertahankan : 612
Variasi nama pembimbing tidak cocok  : 7</pre></td></tr></table>

Karena kolom pembimbing pertama dan pembimbing kedua sama-sama dipetakan sebagai baris terpisah untuk masing-masing dosen, 623 judul TA bersih yang terpetakan ke 17 dosen tetap DSI (sebanyak 593 judul TA unik) berkembang menjadi 707 catatan bimbingan dosen-TA. Tujuh variasi nama pembimbing dari luar daftar 17 dosen tidak dipaksakan masuk agar profil keahlian tetap sesuai dengan dosen tetap departemen.

### 2.3.3 Text Preprocessing dan Hybrid Academic Stopwords

Pembersihan teks judul dilakukan dengan menyusun tiga kelompok stopword akademik (kata hubung, kata prosedural skripsi, dan istilah umum institusi) lalu memproses setiap judul melalui fungsi pembersihan teks sebagai berikut:

<table><tr><td><pre>ACADEMIC_STOPWORDS = {
    # 1. Preposisi, Konjungsi &amp; Kata Hubung (ID &amp; EN)
    "dan", "di", "ke", "dari", "pada", "untuk", "dengan", "dalam", "yang",
    "terhadap", "tentang", "atau", "oleh", "sebagai", "ini", "itu", "bagi",
    "of", "in", "the", "and", "for", "on", "with", "by", "at", "to", "from",
    "as", "an", "a", "is", "are", "into", "through", "about", "via", "towards",
&#160;
    # 2. Templat Prosedural &amp; Kata Kerja Skripsi (ID &amp; EN)
    "pembangunan", "rancang", "bangun", "pengembangan", "pembuatan", "perancangan",
    "penerapan", "implementasi", "analisis", "analisa", "evaluasi", "pemodelan",
    "menggunakan", "metode", "berbasis", "studi", "kasus", "fitur", "aplikasi",
    "using", "based", "study", "case", "analysis", "approach", "implementation",
    "development", "evaluation", "design", "review",
&#160;
    # 3. Entitas Institusi, Lokasi, dan Istilah Umum Jurusan
    "sistem", "informasi", "system", "information",
    "universitas", "andalas", "unand", "fakultas", "teknologi", "jurusan", "departemen",
    "padang", "kota", "provinsi", "sumatera", "barat", "indonesia",
    "dinas", "pt", "cv", "kantor", "instansi"
}
&#160;
def bersihkan_teks(teks):
    teks = str(teks).lower()
    teks = re.sub(r"https?://\S+|www\.\S+", " ", teks)
    teks = re.sub(r"[^\w\s]", " ", teks, flags=re.UNICODE).replace("_", " ")
    tokens = [t for t in teks.split() if t not in ACADEMIC_STOPWORDS and len(t) &gt; 1]
    return " ".join(tokens)</pre></td></tr></table>

**Tabel 2.2 Contoh Hasil Sebelum dan Sesudah Text Preprocessing**

| Jenis | Judul Asli (judul_dokumen) | Teks Bersih (teks_dokumen) |
|---|---|---|
| Publikasi | *Pengembangan Fasilitas Bimbingan Akademik Online pada Portal Akademik Universitas Andalas* | fasilitas bimbingan akademik online portal akademik |
| Tugas Akhir | *Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat Berbasis Android* | mobile gis wisata sejarah android |
| Publikasi | *Perancangan Sistem* dan *Implementasi Sistem* | *(kosong, dikeluarkan dari korpus sehingga tersisa 610 publikasi)* |

Penyaringan tiga kelompok stopword akademik di atas menyisakan kata topik yang benar-benar membedakan bidang keahlian dosen. Stemming sengaja tidak digunakan karena korpus mencampur istilah bahasa Indonesia dan bahasa Inggris (*clustering*, *framework*, *database*, *intelligence*), sehingga pemotongan imbuhan berisiko memotong istilah teknis tersebut secara keliru (*over-stemming*).

### 2.3.4 Data Integration

Data tugas akhir dan publikasi ilmiah yang telah dibersihkan kemudian digabungkan menjadi satu tabel terpadu bebas duplikasi menggunakan potongan kode berikut:

<table><tr><td><pre>kolom_utama = ["nama_dosen", "judul_dokumen", "jenis_dokumen", "teks_dokumen"]
df_sirekta = pd.concat(
    [ta_dokumen[kolom_utama], publikasi_dokumen[kolom_utama]],
    ignore_index=True
).drop_duplicates(
    subset=["nama_dosen", "judul_dokumen", "jenis_dokumen"]
).reset_index(drop=True)</pre></td></tr></table>

**Hasil eksekusi tahap integrasi data:**
<table><tr><td><pre>Jumlah baris sebelum pemeriksaan duplikasi: 1317
Jumlah duplikasi yang dihapus             : 0
Ukuran dataset akhir                      : 1317 baris x 4 kolom</pre></td></tr></table>

Penggabungan kedua sumber data tersebut menghasilkan 1.317 baris data terpadu (707 catatan bimbingan dari 593 judul TA unik dan 610 publikasi ilmiah) tanpa nilai kosong maupun duplikasi, lalu hasilnya disimpan ke Dataset_SI_REKTA_Preprocessed.csv. Contoh lima baris hasil integrasi (tiga baris awal data tugas akhir dan dua baris awal data publikasi ilmiah) yang memperlihatkan struktur empat kolom terpadu disajikan pada Tabel 2.3.

**Tabel 2.3 Contoh Lima Baris Hasil Integrasi Dataset SI-REKTA**

| Nama Dosen | Judul Dokumen | Jenis Dokumen | Teks Dokumen Bersih |
|---|---|---|---|
| Prof. Surya Afnarius, Ph.D. | Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat | tugas_akhir | mobile gis wisata sejarah |
| Prof. Surya Afnarius, Ph.D. | Pembangunan Aplikasi Mobile Geographic Information system Hotel di Sumatera Barat | tugas_akhir | mobile geographic hotel |
| Prof. Surya Afnarius, Ph.D. | Pembangunan Aplikasi Mobile Gis Pariwisata : Event di Provinsi Sumatera Barat | tugas_akhir | mobile gis pariwisata event |
| Prof. Surya Afnarius, Ph.D. | Developing web-based and mobile-based GIS for places of worship information to support halal tourism: A case study in Bukittinggi, Indonesia | publikasi | developing web mobile gis places worship support halal tourism bukittinggi |
| Prof. Surya Afnarius, Ph.D. | Development of GIS for buildings in the customary village of minangkabau koto gadang, west Sumatra, Indonesia | publikasi | gis buildings customary village minangkabau koto gadang west sumatra |

## 2.4 Pembagian Data Training dan Testing

Untuk menjamin evaluasi bebas kebocoran data (*data leakage*), tahap pembagian data memisahkan subset training dan testing berdasarkan identitas dokumen (teks judul bersih tanpa nama dosen) melalui kode berikut:

<table><tr><td><pre>PROPORSI_TEST = 0.20
RANDOM_STATE = 42
rng = np.random.default_rng(RANDOM_STATE)
&#160;
# Hindari judul TA testing yang identik dengan judul publikasi pada training.
id_publikasi = set(data_publikasi["id_dokumen"].unique())
id_ta_unik = set(data_ta["id_dokumen"].unique())
kandidat_ta = np.array(sorted(id_ta_unik - id_publikasi), dtype=object)
rng.shuffle(kandidat_ta)
&#160;
# Validasi ketat bebas data leakage
assert len(set(df_train["id_dokumen"]).intersection(set(df_test["id_dokumen"]))) == 0
assert (df_test["jenis_dokumen"] == "publikasi").sum() == 0</pre></td></tr></table>

**Hasil eksekusi tahap pembagian data:**
<table><tr><td><pre>Jumlah seluruh judul TA unik                  : 593
Judul TA identik dengan publikasi (training)  : 31
Jumlah kandidat judul TA testing              : 562
Target judul TA testing                       : 113
Jumlah relasi TA training                     : 576
Jumlah relasi TA testing                      : 131
Judul TA unik training                        : 480
Judul TA unik testing                         : 113
Jumlah publikasi pada training                : 610
Jumlah seluruh dokumen training               : 1186
Irisan judul identik train-test               : 0
Proporsi testing dari kandidat TA             : 20.11%</pre></td></tr></table>

**Tabel 2.4 Rekonsiliasi Pembagian Data Training dan Testing**

| Subset | Judul TA Unik | Baris Relasi TA | Publikasi | Total Baris Matriks TF-IDF |
|---|---:|---:|---:|---|
| Training (df_train) | 480 | 576 | 610 | 1.186 x 8.332 |
| Testing (df_test) | 113 | 131 | 0 | 131 x 8.332 |
| **Total Terintegrasi** | **593** | **707** | **610** | **1.317 baris (0 irisan judul)** |

Aturan *group-aware* menjaga agar judul TA dengan dua pembimbing tidak terpecah antara training dan testing, sekaligus mencegah 31 judul TA yang sama dengan publikasi masuk ke data uji. Seluruh pemeriksaan validasi otomatis lolos dengan 0 irisan judul identik.

Setelah seluruh data dibersihkan, nama dosen disamakan ke 17 nama baku, dan dipisahkan menjadi 1.186 dokumen training, sebaran jumlah dokumen latih antar dosen memperlihatkan ketimpangan yang nyata. Jumlah dokumen training berkisar dari 8 dokumen (Nisa Dwi Angresti, M.Kom.) hingga 188 dokumen (Ricky Akbar, M.Kom.) dengan rasio 23,5 : 1, serta terdapat 3 dosen berstatus *publikasi-only* karena belum memiliki riwayat bimbingan TA pada dataset. Rincian jumlah dokumen training untuk seluruh 17 dosen disajikan pada Tabel 2.5.

**Tabel 2.5 Distribusi Dokumen Training 17 Dosen DSI**

| No | Nama Dosen | KK | TA (Training) | Publikasi | Total Training | Status |
|---:|---|---|---:|---:|---:|---|
| 1 | Adi Arga Arifnur, M.Kom. | TK-ITI | 3 | 20 | 23 | TA + Publikasi |
| 2 | Afriyanti Dwi Kartika, S.Pd., M.T. | SD | 13 | 32 | 45 | TA + Publikasi |
| 3 | Aina Hubby Aziira, M.Eng. | RD-BI | 6 | 6 | 12 | TA + Publikasi |
| 4 | Dwi Welly Sukma Nirad, M.T. | SD | 22 | 26 | 48 | TA + Publikasi |
| 5 | Fajril Akbar, M.Sc. | TK-ITI | 63 | 70 | 133 | TA + Publikasi |
| 6 | Febby Apri Wenando, M.Eng., Ph.D. | RD-BI | 0 | 48 | 48 | Publikasi-only |
| 7 | Hafizah Hanim, M.Kom. | SE | 4 | 25 | 29 | TA + Publikasi |
| 8 | Hafzatin Nurlatifa, M.Eng. | SD | 0 | 10 | 10 | Publikasi-only |
| 9 | Haris Suryamen, M.Sc. | SE | 57 | 32 | 89 | TA + Publikasi |
| 10 | Hasdi Putra, M.T. | TK-ITI | 56 | 38 | 94 | TA + Publikasi |
| 11 | Husnil Kamil, M.T. | SD | 82 | 28 | 110 | TA + Publikasi |
| 12 | Jefril Rahmadoni, M.Kom. | SE | 13 | 56 | 69 | TA + Publikasi |
| 13 | Nisa Dwi Angresti, M.Kom. | SD | 0 | 8 | 8 | Publikasi-only |
| 14 | Prof. Surya Afnarius, Ph.D. | RD-BI | 70 | 82 | 152 | TA + Publikasi |
| 15 | Rahmatika Pratama Santi, M.T. | RD-BI | 42 | 43 | 85 | TA + Publikasi |
| 16 | Ricky Akbar, M.Kom. | SE | 125 | 63 | 188 | TA + Publikasi |
| 17 | Ullya Mega Wahyuni, M.Kom. | SE | 20 | 23 | 43 | TA + Publikasi |
| | **Total** | **4 KK** | **576** | **610** | **1.186** | **17 Dosen** |

Untuk memperjelas perbandingan proporsi antara dokumen riwayat TA dan publikasi ilmiah pada masing-masing dosen, sebaran data pada Tabel 2.5 divisualisasikan pada Gambar 2.2.

![Distribusi Dokumen Training per 17 Dosen DSI](report_assets/distribusi_dokumen_dosen.png)  
*Gambar 2.2 Distribusi Dokumen Training per 17 Dosen DSI.*

Berdasarkan pola batang bertumpuk pada Gambar 2.2, konsentrasi dokumen latih terlihat kuat pada empat dosen dengan koleksi di atas 100 dokumen, yaitu Ricky Akbar, M.Kom. (188 dokumen), Prof. Surya Afnarius, Ph.D. (152 dokumen), Fajril Akbar, M.Sc. (133 dokumen), dan Husnil Kamil, M.T. (110 dokumen). Keempat dosen tersebut menyumbang 583 dari 1.186 dokumen training atau sekitar 49,16% dari keseluruhan korpus latih. Di sisi lain, penggabungan 610 publikasi ilmiah memberi tambahan informasi topik yang besar bagi dosen dengan riwayat bimbingan tugas akhir masih sedikit, seperti Adi Arga Arifnur, M.Kom. (3 TA dan 20 publikasi), Hafizah Hanim, M.Kom. (4 TA dan 25 publikasi), dan Jefril Rahmadoni, M.Kom. (13 TA dan 56 publikasi). Bagi tiga dosen berstatus *publikasi-only*, yaitu Febby Apri Wenando, M.Eng., Ph.D. (48 publikasi), Hafzatin Nurlatifa, M.Eng. (10 publikasi), dan Nisa Dwi Angresti, M.Kom. (8 publikasi), korpus publikasi menjadi sumber utama pembentuk profil keahlian agar seluruh 17 dosen tetap terwakili di dalam model.

Ketimpangan volume dokumen dengan rasio 23,5 : 1 serta keberadaan tiga dosen tanpa riwayat bimbingan tugas akhir membawa implikasi langsung pada perancangan model di Bab III. Apabila digunakan algoritma klasifikasi terawasi biasa seperti *Multinomial Naive Bayes* atau SVM, peluang awal kelas (*class prior*) berisiko memihak keempat dosen berdokumen terbanyak dan menyingkirkan dosen baru berdokumen sedikit. Oleh karena itu, temuan distribusi pada Tabel 2.5 dan Gambar 2.2 menjadi landasan pemilihan pendekatan *Content-Based Filtering* berbasis TF-IDF N-Gram (1, 2) yang dipadukan dengan *mean pooling* dan normalisasi L2. Penyetaraan panjang vektor seluruh 17 profil dosen ke nilai 1 membuat ketepatan kecocokan istilah topik menjadi penentu utama peringkat rekomendasi, tidak semata-mata banyaknya jumlah dokumen historis.

---

# BAB III METODOLOGI DAN PENGEMBANGAN MODEL

## 3.1 Kerangka Kerja Pengembangan

Pengembangan SI-REKTA dilaksanakan mengikuti 12 tahapan proyek Machine Learning yang selaras dengan siklus pengembangan CRISP-ML(Q) (Studer et al., 2021), mulai dari tahap *Problem Identification* hingga *User Interface Implementation*. Rangkaian kedua belas tahapan tersebut dikelompokkan ke dalam empat fase utama sebagaimana diperlihatkan pada Gambar 3.1.

![Alur Dua Belas Tahapan Pengembangan Proyek SI-REKTA](report_assets/gambar_3_1_alur_12_tahapan.png)  
*Gambar 3.1 Alur Dua Belas Tahapan Pengembangan SI-REKTA.*

Setiap tahapan pada Gambar 3.1 dipetakan secara langsung ke dalam bab-bab laporan ini. Tahap 1 dan 2 (*Problem Identification* dan *System Requirements Analysis*) dibahas pada Bab I untuk merumuskan permasalahan, tujuan, kebutuhan fungsional dan non-fungsional, serta batasan sistem. Tahap 3 hingga 5 (*Data Analysis*, *Data Preprocessing*, dan *Data Processing Procedures*) dibahas pada Bab II melalui eksplorasi dua sumber dataset, empat langkah pra-pemrosesan, serta prosedur pembagian data *group-aware* bebas kebocoran. Tahap 6, 7, dan 9 (*Machine Learning Algorithm Selection*, *Model Development*, dan *Model Storage*) dibahas pada Bab III, sedangkan Tahap 10 hingga 12 (*Information System Design*, *Model Integration into the System*, dan *User Interface Implementation*) didokumentasikan pada Bab IV. Adapun Tahap 8 (*Model Evaluation*) dibahas secara rinci pada Bab V melalui pengujian independen, studi kasus kueri nyata, dan analisis keterbatasan model.

Agar seluruh eksperimen dan sistem dapat direplikasi dengan hasil yang identik, seluruh proses dijalankan menggunakan bahasa Python dengan pustaka utama pandas, NumPy, SciPy, scikit-learn, joblib, dan ranx untuk pemodelan, serta FastAPI, SQLAlchemy, MySQL, React, TypeScript, dan Vite untuk aplikasi web. Urutan reproduksi sistem secara penuh dimulai dari menjalankan notebook pelatihan dengan nilai pengacakan tetap 42 untuk menghasilkan artefak model, dilanjutkan dengan menjalankan skrip pembangkit basis data untuk mengisi 10 tabel pada MySQL, lalu menjalankan layanan backend FastAPI dan antarmuka frontend React.

## 3.2 Pemilihan Algoritma Pemodelan

SI-REKTA merupakan sistem pencarian dan pemeringkatan (*Information Retrieval*) berbasis konten teks yang mencocokkan rencana judul tugas akhir mahasiswa terhadap profil keahlian 17 dosen tetap DSI. Sebelum menetapkan TF-IDF N-Gram (1, 2) dan Cosine Similarity, empat kandidat pendekatan pemodelan dibandingkan berdasarkan lima kriteria utama proyek sebagaimana disajikan pada Tabel 3.1.

**Tabel 3.1 Perbandingan Pendekatan Algoritma Pemodelan**

| Kriteria Evaluasi | Supervised Classifier (Multinomial Naive Bayes dan SVM) | Monolingual Transformer (IndoBERT) | Dense Semantic Embedding (Sentence-BERT) | Vector Space Model: TF-IDF N-Gram (1,2) dan Cosine Similarity (Dipilih) |
|---|---|---|---|---|
| Penanganan teks dwibahasa ID dan EN | Terbatas pada token diskrit tanpa menangkap konteks frasa dua kata. | Kurang sesuai karena dilatih pada korpus bahasa Indonesia umum sehingga kesulitan pada istilah IT bahasa Inggris. | Mampu menangkap kesamaan makna semantik lintas bahasa. | Luwes memproses judul campuran bahasa Indonesia dan istilah teknis bahasa Inggris secara alami. |
| Pemahaman akronim dan istilah IT spesifik (COBIT, TOGAF, AHP, TOPSIS, ERP) | Rentan kehilangan bobot ketika akronim jarang muncul pada kelas tertentu. | Akronim teknis berisiko terpecah menjadi potongan sub-kata (*subword tokenization*). | Akronim teknis spesifik kurang terpetakan baik karena dilatih pada teks umum. | Presisi tinggi: akronim dan frasa N-gram (1, 2) dikenali utuh dengan bobot IDF tinggi. |
| Keterjelasan kata kunci cocok | Hanya menghasilkan probabilitas kelas tanpa daftar kata kunci pencocokan langsung. | Bersifat *black-box* sehingga vektor laten sulit diterjemahkan menjadi alasan kata kunci. | Bersifat *black-box* (vektor padat 768 dimensi tidak dapat diiris per kata kunci). | Transparan: dimensi fitur dapat diiris langsung untuk menampilkan kata kunci yang cocok. |
| Keadilan dosen berdokumen sedikit (*cold-start* dan rasio 23,5 : 1) | Rentan bias popularitas karena ketimpangan dokumen latih (188 berbanding 8 dokumen). | Membutuhkan data latih besar dan rentan *overfitting* pada dosen berdokumen sedikit. | Skor jarak padat lebih sulit dikalibrasi untuk ambang batas keyakinan rendah. | Adil: normalisasi L2 menyetarakan panjang vektor seluruh 17 dosen menjadi bernilai 1. |
| Efisiensi komputasi pada server CPU | Sangat ringan dan cepat di CPU. | Berat, membutuhkan GPU, dan latensi inferensi lebih tinggi. | Berat, berkas model ratusan MB dan lambat tanpa GPU. | Sangat ringan (~154 KB berkas vectorizer dan matriks profil, total ~328 KB seluruh artefak), inferensi milidetik di CPU. |

Berdasarkan perbandingan pada Tabel 3.1, tiga keluarga algoritma alternatif tidak dipilih untuk implementasi SI-REKTA. IndoBERT tidak dipilih karena judul tugas akhir mahasiswa Sistem Informasi banyak mencampurkan bahasa Indonesia dan istilah teknis bahasa Inggris (*code-mixing*, seperti "supply chain management", "customer relationship management", atau "enterprise architecture") beserta akronim seperti COBIT, TOGAF, dan AHP; mekanisme tokenisasi sub-kata pada model monolingual Indonesia berisiko memecah istilah teknis tersebut hingga mengaburkan topik aslinya. Sentence-BERT juga tidak dipilih karena representasi vektor padat 768 dimensi bersifat *black-box* sehingga tidak dapat memunculkan kata kunci cocok yang transparan bagi mahasiswa, di samping kebutuhan memori dan komputasi yang terlalu berat untuk server web tanpa GPU.

Sementara itu, pendekatan Supervised Classifier seperti Multinomial Naive Bayes dan SVM memperlakukan 17 dosen sebagai kelas target diskrit. Dengan ketimpangan jumlah dokumen training sebesar 23,5 : 1 antara dosen berdokumen terbanyak (188 dokumen) dan dosen berdokumen paling sedikit (8 dokumen publikasi tanpa riwayat bimbingan TA), peluang awal (*prior probability*) cenderung membiaskan prediksi ke dosen senior dan menyisihkan dosen baru.

Berdasarkan pertimbangan tersebut, TF-IDF N-Gram (1, 2) dengan *mean pooling*, normalisasi L2, dan Cosine Similarity dipilih sebagai metode utama SI-REKTA. Pendekatan ini sesuai dengan karakteristik teks judul pendek dwibahasa dan akronim teknologi, memenuhi kebutuhan keterjelasan kata kunci bagi mahasiswa, menjaga keadilan bagi dosen berdokumen sedikit melalui normalisasi L2, serta ringan diintegrasikan pada server backend CPU (Salton & Buckley, 1988; Manning et al., 2008).

## 3.3 Konfigurasi TF-IDF dan Pembentukan Profil Dosen

Pada tahap pelatihan model, TfidfVectorizer dari pustaka scikit-learn (Pedregosa et al., 2011) dilatih per baris dokumen training, tidak dari teks gabungan 17 dosen pada daftar profil dosen, agar nilai IDF mencerminkan sebaran kata pada 1.186 judul dengan cuplikan kode berikut:

<table><tr><td><pre>tfidf_vectorizer = TfidfVectorizer(
    lowercase=True,
    ngram_range=(1, 2),
    min_df=1,
    sublinear_tf=True,
    norm="l2"
)
&#160;
# Pelajari kosakata dan bobot IDF hanya dari dokumen training.
X_train_dokumen = tfidf_vectorizer.fit_transform(df_train["teks_dokumen"])
X_test_dokumen = tfidf_vectorizer.transform(df_test["teks_dokumen"])
&#160;
# Hitung vektor profil sebagai rata-rata vektor dokumen training per dosen (mean pooling) lalu L2 norm.
nama_dosen_model = profil_dosen["nama_dosen"].tolist()
vektor_profil = []
for nama_dosen in nama_dosen_model:
    indeks = np.flatnonzero(df_train["nama_dosen"].to_numpy() == nama_dosen)
    vektor_rata = X_train_dokumen[indeks].mean(axis=0)
    vektor_profil.append(np.asarray(vektor_rata).ravel())
&#160;
X_profil_dosen = normalize(vstack([csr_matrix(v.reshape(1, -1)) for v in vektor_profil]))</pre></td></tr></table>

**Hasil eksekusi tahap pembobotan TF-IDF dan pembentukan profil dosen:**
<table><tr><td><pre>Ukuran matriks dokumen training : (1186, 8332)
Ukuran matriks dokumen testing  : (131, 8332)
Ukuran matriks profil dosen     : (17, 8332)
Jumlah fitur/kosakata TF-IDF    : 8332
Seluruh fitur TF-IDF dipelajari dari data training.</pre></td></tr></table>

Hasil pelatihan membentuk 8.332 fitur yang terdiri atas 2.776 unigram dan 5.556 bigram. Pembentukan profil melalui *mean pooling* yang diikuti normalisasi L2 menyetarakan panjang vektor seluruh 17 dosen menjadi bernilai 1, sehingga dosen dengan 8-10 dokumen tetap memiliki peluang peringkat yang setara dengan dosen yang memiliki 150-188 dokumen. Rincian seluruh parameter TfidfVectorizer beserta sumber pengaturannya disajikan pada Tabel 3.2.

**Tabel 3.2 Konfigurasi Parameter TfidfVectorizer Model SI-REKTA**

| Parameter | Nilai | Sumber | Penjelasan |
|---|---|---|---|
| lowercase | True | Diatur manual | Menyeragamkan teks ke huruf kecil sebelum tokenisasi. |
| ngram_range | (1, 2) | Diatur manual | Mengekstrak kata tunggal (unigram) dan frasa dua kata (bigram). |
| min_df | 1 | Diatur manual | Mempertahankan istilah minimal 1 kemunculan agar topik khas dosen berdokumen sedikit tidak hilang. |
| sublinear_tf | True | Diatur manual | Meredam pengulangan kata dalam satu judul memakai $1 + \ln(\text{tf})$. |
| norm | "l2" | Diatur manual | Menyamakan panjang vektor dokumen ke skala 1 (sekaligus menggantikan pembagian total kata pada TF buku teks). |
| smooth_idf | True | Bawaan scikit-learn | Menggunakan $\ln((1+N)/(1+\text{df})) + 1$ untuk mencegah pembagian nol dan menghaluskan bobot kata langka. |
| max_df | 1.0 | Bawaan scikit-learn | Tidak memangkas batas atas frekuensi karena stopword akademik sudah disaring di Text Preprocessing. |
| use_idf | True | Bawaan scikit-learn | Mengaktifkan pembobotan keunikan kata lintas 1.186 dokumen training. |

## 3.4 Simulasi Perhitungan Rekomendasi

Rumus pembobotan scikit-learn dan kemiripan kosinus yang berjalan pada SI-REKTA adalah:

$$
\text{tf}_{\text{sub}}(t, d) = 1 + \ln(\text{tf}(t, d)), \quad \text{idf}(t) = \ln\!\left(\frac{1 + N}{1 + \text{df}(t)}\right) + 1, \quad \text{Cosine}(q, p_j) = \frac{q \cdot p_j}{\|q\|_2 \, \|p_j\|_2} = \sum_{i=1}^{8332} q_i \, p_{j,i}
$$

Untuk menggambarkan cara kerja model dari awal hingga menghasilkan tiga rekomendasi teratas, dilakukan simulasi perhitungan langsung menggunakan artefak model terlatih ($N = 1.186$ dokumen training dan 8.332 fitur) terhadap satu judul rencana tugas akhir mahasiswa yang memenuhi aturan 6 hingga 30 kata, yaitu *"Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat Berbasis Android"* (11 kata).

Pada langkah pertama, teks masukan dibersihkan melalui fungsi Text Preprocessing. Enam kata yang termasuk dalam kamus *Academic Stopwords* ("pembangunan", "aplikasi", "provinsi", "sumatera", "barat", dan "berbasis") dibuang sehingga tersisa 5 kata bersih, yaitu "mobile gis wisata sejarah android".

Pada langkah kedua, ekstraksi N-Gram (1, 2) memecah teks bersih tersebut menjadi 9 kandidat fitur yang terdiri atas 5 unigram ("mobile", "gis", "wisata", "sejarah", "android") dan 4 bigram ("mobile gis", "gis wisata", "wisata sejarah", "sejarah android"). Dari kesembilan kandidat tersebut, 6 fitur terdaftar dalam kamus 8.332 fitur model ("gis wisata", "mobile gis", "android", "wisata", "gis", dan "mobile"), sedangkan 3 kandidat lain ("sejarah", "wisata sejarah", dan "sejarah android") tidak pernah muncul pada data training (*Out-of-Vocabulary*) sehingga diabaikan.

Pada langkah ketiga, keenam fitur aktif diberi bobot TF-IDF lalu dinormalisasi L2 untuk membentuk vektor kueri $q$. Karena tiap fitur muncul 1 kali pada judul masukan, nilai Sublinear TF seluruh fitur adalah $1 + \ln(1) = 1,0000$. Sebagai contoh pada bigram "gis wisata" yang muncul pada 6 dari 1.186 dokumen training ($\text{df} = 6$), nilai IDF dihitung sebagai $\ln((1 + 1.186)/(1 + 6)) + 1 = 6,1333$. Panjang norm L2 dari keenam nilai $\text{TF} \times \text{IDF}$ tersebut adalah:

$$
\|q_{\text{mentah}}\|_2 = \sqrt{6,1333^2 + 4,9881^2 + 4,9011^2 + 4,4957^2 + 3,7225^2 + 2,9317^2} = 11,3658
$$

Setiap nilai $\text{TF} \times \text{IDF}$ kemudian dibagi dengan 11,3658 agar vektor kueri bernorm 1. Rincian pembobotan keenam fitur aktif kueri disajikan pada Tabel 3.3.

**Tabel 3.3 Pembobotan TF-IDF dan Normalisasi L2 Vektor Kueri**

| Fitur Aktif (N-Gram 1,2) | TF Mentah | Sublinear TF | df (dari 1.186) | IDF | TF x IDF | Vektor Kueri L2 (÷ 11,3658) |
|---|---:|---:|---:|---:|---:|---:|
| gis wisata | 1 | 1,0000 | 6 | 6,1333 | 6,1333 | 0,5396 |
| mobile gis | 1 | 1,0000 | 21 | 4,9881 | 4,9881 | 0,4389 |
| android | 1 | 1,0000 | 23 | 4,9011 | 4,9011 | 0,4312 |
| wisata | 1 | 1,0000 | 35 | 4,4957 | 4,4957 | 0,3955 |
| gis | 1 | 1,0000 | 77 | 3,7225 | 3,7225 | 0,3275 |
| mobile | 1 | 1,0000 | 171 | 2,9317 | 2,9317 | 0,2579 |

Pada langkah keempat, vektor kueri q (1 x 8.332) dibandingkan terhadap seluruh 17 vektor profil dosen pada matriks profil (17 x 8.332) sehingga dihasilkan 17 skor Cosine Similarity secara serentak, yaitu satu skor kemiripan untuk masing-masing dosen. Karena baik vektor kueri maupun seluruh 17 vektor profil dosen sama-sama sudah dinormalisasi L2 (panjang = 1), penyebut ||q||<sub>2</sub> ||p<sub>j</sub>||<sub>2</sub> bernilai 1 sehingga setiap skor dihitung langsung melalui penjumlahan hasil perkalian titik q<sub>i</sub> × p<sub>j,i</sub> pada 6 fitur yang aktif. Rincian perkalian titik untuk tiga dosen dengan skor tertinggi dari ke-17 hasil perbandingan tersebut ditampilkan pada Tabel 3.4.

**Tabel 3.4 Perhitungan Cosine Similarity Tiga Dosen Teratas**

| Fitur Aktif | q<sub>i</sub> | Prof. Surya Afnarius (p<sub>1</sub>) | q<sub>i</sub> × p<sub>1</sub> | Husnil Kamil (p<sub>2</sub>) | q<sub>i</sub> × p<sub>2</sub> | Fajril Akbar (p<sub>3</sub>) | q<sub>i</sub> × p<sub>3</sub> |
|---|---:|---:|---:|---:|---:|---:|---:|
| gis wisata | 0,5396 | 0,0753 | 0,0406 | 0,0000 | 0,0000 | 0,0248 | 0,0134 |
| mobile gis | 0,4389 | 0,1745 | 0,0766 | 0,0000 | 0,0000 | 0,0237 | 0,0104 |
| android | 0,4312 | 0,0000 | 0,0000 | 0,0947 | 0,0408 | 0,0107 | 0,0046 |
| wisata | 0,3955 | 0,2397 | 0,0948 | 0,0102 | 0,0040 | 0,0365 | 0,0144 |
| gis | 0,3275 | 0,3617 | 0,1185 | 0,0000 | 0,0000 | 0,1298 | 0,0425 |
| mobile | 0,2579 | 0,3189 | 0,0822 | 0,2654 | 0,0685 | 0,0906 | 0,0234 |
| **Total Skor Cosine** | | | **0,4128** | | **0,1133** | | **0,1087** |

Pada langkah kelima, seluruh 17 skor kemiripan dosen diurutkan dari terbesar ke terkecil. Dari 17 kandidat yang dihitung, 14 dosen memperoleh skor positif (mulai dari 0,4128 hingga 0,0047) dan 3 dosen memperoleh skor 0,0000 karena tidak memiliki irisan pada keenam fitur aktif kueri. Setelah pengurutan, sistem memilih tiga dosen teratas (Top-3) sebagai rekomendasi, yaitu peringkat #1 Prof. Surya Afnarius, Ph.D. (0,4128), peringkat #2 Husnil Kamil, M.T. (0,1133), dan peringkat #3 Fajril Akbar, M.Sc. (0,1087), sedangkan peringkat #4 Haris Suryamen, M.Sc. (0,0656) berada tepat di bawah batas Top-3. Prof. Surya Afnarius unggul jauh karena memiliki bobot profil tinggi pada lima fitur sekaligus, termasuk dua bigram spesifik ("gis wisata" dan "mobile gis"), sedangkan Husnil Kamil menempati peringkat kedua karena bobot kuat pada "mobile" dan "android". Saat hasil dikirim ke antarmuka web mahasiswa, aturan *Zero Score Exposure* menyembunyikan angka skor mentah tersebut dan hanya menampilkan peringkat #1 sampai #3 beserta kata kunci yang cocok.

## 3.5 Penyimpanan dan Verifikasi Artefak Model

Pada tahap penyimpanan model, seluruh artefak diekspor ke folder penyimpanan model lalu diverifikasi ulang secara otomatis agar dimensi dan urutan baris dosen tetap identik menggunakan kode berikut:

<table><tr><td><pre>joblib.dump(tfidf_vectorizer, DIREKTORI_MODEL / "vectorizer.joblib", compress=3)
save_npz(DIREKTORI_MODEL / "matriks_tfidf_profil_dosen.npz", X_profil_dosen)
profil_dosen.to_csv(DIREKTORI_MODEL / "daftar_profil_dosen.csv", index=False, encoding="utf-8-sig")
&#160;
# Verifikasi muat ulang artefak
assert matriks_profil_tersimpan.shape == X_profil_dosen.shape
assert daftar_profil_tersimpan["nama_dosen"].tolist() == nama_dosen_model
assert len(vectorizer_tersimpan.get_feature_names_out()) == X_profil_dosen.shape[1]</pre></td></tr></table>

Rincian kelima berkas artefak model yang dihasilkan beserta ukuran dan fungsinya disajikan pada Tabel 3.5.

**Tabel 3.5 Spesifikasi Artefak Model yang Disimpan**

| Nama Berkas | Ukuran Aktual | Isi dan Fungsi |
|---|---:|---|
| vectorizer.joblib | 79.441 byte (~77,6 KB) | Objek TfidfVectorizer terlatih (kamus 8.332 fitur dan vektor bobot IDF). |
| matriks_tfidf_profil_dosen.npz | 78.206 byte (~76,4 KB) | Matriks sparse profil keahlian 17 dosen (17 x 8.332). |
| daftar_profil_dosen.csv | 87.393 byte (~85,3 KB) | Daftar urutan 17 dosen (baris 0-16) dan teks profil audit. |
| daftar_profil_dosen.json | 88.843 byte (~86,8 KB) | Versi JSON daftar profil yang dibaca oleh generate_sql.py. |
| metadata_model.json | 2.012 byte (~2,0 KB) | Konfigurasi parameter, statistik split, dan metrik evaluasi resmi. |

Pemeriksaan muat ulang artefak setelah ekspor berperan penting menjaga konsistensi antara hasil pelatihan dan layanan produksi. Melalui verifikasi otomatis tersebut, dimensi matriks profil dipastikan tetap berukuran 17 x 8.332 dan urutan baris 0 sampai 16 pada matriks sparse selalu identik dengan urutan nama 17 dosen pada daftar profil, sehingga tidak terjadi kekeliruan pemetaan nama dosen saat proses inferensi berjalan di backend.

---

# BAB IV ARSITEKTUR DAN INTEGRASI SISTEM

## 4.1 Arsitektur Sistem Informasi SI-REKTA

SI-REKTA dibangun sebagai aplikasi web *client-server* yang terdiri atas empat komponen utama sebagaimana ditunjukkan pada Gambar 4.1.

![Diagram Arsitektur Empat Komponen SI-REKTA](report_assets/gambar_4_1_arsitektur_sirekta.png)  
*Gambar 4.1 Diagram Arsitektur Empat Komponen SI-REKTA.*

Seperti terlihat pada Gambar 4.1, setiap komponen memiliki tanggung jawab yang terpisah namun saling terhubung. Lapisan Frontend (React, TypeScript, Vite, dan Tailwind CSS) menangani tampilan antarmuka pada browser desktop maupun seluler, memeriksa panjang masukan secara langsung, dan mengirimkan permintaan HTTP JSON ke server. Lapisan Backend REST API (FastAPI dan SQLAlchemy) menerima permintaan tersebut, menjalankan validasi ulang di sisi server, meneruskan teks judul ke mesin rekomendasi, lalu memperkaya hasil peringkat dosen dengan data lengkap dari basis data. Modul *Recommender Engine* memuat artefak model terlatih (vectorizer.joblib dan matriks_tfidf_profil_dosen.npz) satu kali ke memori saat server menyala agar proses transformasi TF-IDF dan perhitungan Cosine Similarity berjalan cepat tanpa pelatihan ulang. Sementara itu, basis data relasional MySQL (sirekta_db) menyimpan seluruh data terstruktur dalam 10 tabel bentuk normal ketiga (3NF), mulai dari profil 17 dosen, 136 kata kunci keahlian, riwayat bimbingan TA, publikasi ilmiah, hingga berkas pedoman.

Pemilihan arsitektur *client-server* yang memisahkan antarmuka, layanan API, modul model, dan basis data didasarkan pada dua kebutuhan teknis. Pertama, pembaruan artefak model atau data semester baru dapat dilakukan di sisi backend dan basis data tanpa perlu mengubah kode antarmuka frontend. Kedua, isolasi proses inferensi di sisi server menjamin kepatuhan terhadap aturan *Zero Score Exposure*, karena skor Cosine Similarity mentah hanya diproses secara internal di backend dan tidak pernah dikirim ke browser pengguna.

## 4.2 Perancangan Basis Data dan Kata Kunci Keahlian

### 4.2.1 Perancangan Basis Data Relasional

Skema basis data sirekta_db dirancang dalam bentuk normal ketiga (3NF) dengan 10 tabel relasional yang dibangkitkan otomatis melalui skrip generate_sql.py ke berkas sirekta.sql. Rincian nama tabel, jumlah baris, kunci relasi, dan fungsi tiap tabel disajikan pada Tabel 4.1.

**Tabel 4.1 Struktur 10 Tabel Relasional Database sirekta_db**

| Tabel | Baris | Kunci Utama (PK) & Relasi (FK) | Fungsi |
|---|---:|---|---|
| kelompok_keahlian | 4 | PK id_kk | Master 4 KK DSI (TKITI, SD, RDBI, SE). |
| dosen | 17 | PK id_dosen, FK id_kk | Master 17 dosen tetap DSI dalam model. |
| profil_dosen | 17 | PK id_profil, FK id_dosen (UNIQUE) | Jumlah TA, publikasi, dan penanda is_publikasi_only. |
| kata_kunci_dosen | 136 | PK id_kata_kunci, FK id_dosen | Top-8 kata kunci TF-IDF per dosen (17 x 8). |
| tugas_akhir | 623 | PK id_ta | Judul TA bersih, tahun, nama mahasiswa, NIM. |
| bimbingan_ta | 707 | PK id_bimbingan, FK id_ta, id_dosen | Relasi *many-to-many* TA dan posisi pembimbing (pertama atau kedua). |
| publikasi | 610 | PK id_publikasi | Judul publikasi bersih dan tahun terbit. |
| publikasi_dosen | 610 | PK id_relasi, FK id_publikasi, id_dosen | Relasi publikasi terhadap dosen. |
| dokumen_pedoman | 2 | PK id_dokumen | Metadata berkas PDF pedoman tugas akhir. |
| model_versi | 1 | PK id_versi | Versi model aktif dan metrik evaluasi resmi. |

Kesepuluh tabel pada Tabel 4.1 terbagi ke dalam empat kelompok fungsi utama. Kelompok pertama adalah tabel master kelompok_keahlian dan dosen yang menyimpan identitas dasar 4 Kelompok Keahlian serta 17 dosen tetap DSI. Kelompok kedua adalah tabel profil_dosen dan kata_kunci_dosen yang menyimpan ringkasan statistik dan topik keahlian tiap dosen. Kelompok ketiga mencakup tabel karya akademik beserta tabel penghubungnya, yaitu tugas_akhir, bimbingan_ta, publikasi, dan publikasi_dosen. Kelompok keempat terdiri atas tabel dokumen_pedoman dan model_versi untuk menyimpan metadata berkas pedoman tugas akhir serta versi dan hasil evaluasi model yang sedang aktif.

Keterhubungan antar entitas utama beserta kardinalitas relasinya diperlihatkan melalui Diagram Entity-Relationship (ERD) pada Gambar 4.2.

![Diagram Entity-Relationship Database sirekta_db](report_assets/gambar_4_2_erd_sirekta_db.png)  
*Gambar 4.2 Diagram Entity-Relationship Database sirekta_db.*

Penerapan bentuk normal ketiga (3NF) pada Gambar 4.2 mencegah redundansi data dan menjaga konsistensi relasi antar entitas. Satu Kelompok Keahlian berelasi satu-ke-banyak terhadap beberapa dosen, sedangkan setiap dosen berelasi satu-ke-satu dengan profil_dosen untuk menyimpan jumlah bimbingan TA, jumlah publikasi, dan penanda dosen berstatus *publikasi-only*. Relasi *many-to-many* antara dosen dan tugas akhir dipecah melalui tabel penghubung bimbingan_ta sehingga satu judul TA pada tabel tugas_akhir (623 baris) tetap tersimpan satu kali meskipun memiliki dua dosen pembimbing (707 baris relasi bimbingan beserta posisi pembimbing pertama atau kedua). Pola pemecahan serupa diterapkan pada tabel publikasi dan publikasi_dosen (610 baris).

Meskipun data akademik SI-REKTA saat ini bersifat semi-statis karena diperbarui per semester, penggunaan basis data relasional MySQL tetap dipilih dibandingkan pembacaan berkas CSV atau JSON secara langsung. Selain menyesuaikan sifat relasi *many-to-many* antar tabel melalui kunci asing tanpa duplikasi, basis data relasional memudahkan backend API mengambil data parsial secara terindeks, misalnya saat membuka halaman profil satu dosen beserta daftar karya bimbingan dan publikasinya tanpa perlu memindai seluruh berkas mentah berulang kali. Pemisahan penyimpanan data aplikasi (profil dosen, pedoman tugas akhir, dan versi model) dari artefak model Machine Learning juga menyiapkan fondasi yang siap diperluas apabila sistem kelak dilengkapi fitur dinamis seperti pengelolaan data oleh admin departemen atau pemantauan kuota bimbingan.

### 4.2.2 Ekstraksi Otomatis Kata Kunci Keahlian Dosen

Berbeda dengan tabel tugas akhir dan publikasi yang berasal langsung dari berkas CSV, tabel kata_kunci_dosen dibuat khusus agar mahasiswa dapat melihat gambaran cepat bidang keahlian tiap dosen pada halaman direktori dan halaman profil tanpa harus membaca puluhan judul terlebih dahulu. Apabila daftar kata kunci tersebut diisi secara manual, hasilnya berisiko subjektif dan tidak sejalan dengan profil teks yang dipelajari model. Oleh karena itu, skrip pembangkit basis data mengekstrak secara otomatis delapan fitur berbobot TF-IDF tertinggi untuk masing-masing dari 17 dosen (total 136 baris) langsung dari matriks profil dosen menggunakan cuplikan kode berikut:

<table><tr><td><pre>for i, nama in enumerate(model_dosen_list):
    row = mat[i].toarray().ravel()
    top_indices = np.argsort(row)[::-1]
    cur_kw = []
    for idx in top_indices:
        word = feature_names[idx]
        if all(t in stopwords_id for t in word.split()):
            continue
        cur_kw.append((word, round(float(row[idx]), 4)))
        if len(cur_kw) &gt;= 8:
            break
    keywords_per_dosen[nama] = cur_kw</pre></td></tr></table>

Pada kode di atas, setiap baris profil dosen pada matriks TF-IDF diurutkan dari bobot tertinggi ke terendah, melewati kata atau frasa yang seluruh tokennya termasuk stopword, lalu mengambil maksimal delapan fitur teratas beserta bobotnya. Ke-136 kata kunci yang tersimpan di basis data tersebut hanya dipakai untuk menampilkan ringkasan bidang keahlian pada antarmuka pengguna; saat proses rekomendasi berlangsung, perhitungan Cosine Similarity tetap membandingkan judul mahasiswa terhadap seluruh 8.332 fitur pada artefak model.

## 4.3 Integrasi Model ke Layanan Backend

Artefak model dimuat satu kali ke memori saat server FastAPI menyala melalui siklus hidup aplikasi (*lifespan*). Alur permintaan rekomendasi (POST /api/recommend) dari antarmuka pengguna hingga respons server diperlihatkan pada Gambar 4.3.

![Sequence Diagram Alur Permintaan Rekomendasi SI-REKTA](report_assets/gambar_4_3_sequence_rekomendasi.png)  
*Gambar 4.3 Sequence Diagram Alur Rekomendasi SI-REKTA.*

Proses inferensi pada modul mesin rekomendasi yang menangani pembersihan teks, transformasi vektor, perhitungan kemiripan kosinus, dan pemeriksaan keyakinan rendah dijalankan melalui cuplikan kode berikut:
<table><tr><td><pre>teks_bersih = bersihkan_teks(judul)
vektor_input = self.vectorizer.transform([teks_bersih])
query_nonzeros = vektor_input.nonzero()[1]
kata_kunci_kueri = [self.feature_names[idx] for idx in query_nonzeros]
&#160;
# Hitung Cosine Similarity terhadap seluruh 17 profil dosen
skor = cosine_similarity(vektor_input, self.matrix).ravel()
sorted_indices = np.argsort(skor)[::-1]
&#160;
top_score = skor[sorted_indices[0]] if len(sorted_indices) &gt; 0 else 0
is_low_confidence = bool(top_score &lt; 0.05 or len(query_nonzeros) == 0)</pre></td></tr></table>

Mekanisme di atas memproses kueri menggunakan transformasi vektor tanpa melatih ulang model, lalu mengaktifkan penanda keyakinan rendah (*low confidence*) apabila skor tertinggi berada di bawah 0,05 atau tidak ada fitur yang cocok. Aturan *Zero Score Exposure* juga diterapkan pada lapisan API dengan tidak menyertakan skor kemiripan mentah dalam skema respons publik.

**Tabel 4.2 Daftar Endpoint REST API Backend SI-REKTA**

| Metode & Endpoint | Fungsi | Sumber Data |
|---|---|---|
| POST /api/recommend | Validasi judul (6-30 kata), inferensi Top-3, kata kunci cocok, dan pengayaan metadata dosen. | Artefak Model + MySQL |
| GET /api/dosen | Mengembalikan daftar 17 dosen, KK, jumlah TA dan publikasi, serta 8 kata kunci keahlian. | MySQL |
| GET /api/dosen/{dosen_id}/documents | Mengembalikan seluruh daftar riwayat bimbingan TA dan publikasi untuk halaman profil dosen. | MySQL |
| GET /api/info | Mengembalikan metadata model aktif, jumlah fitur, statistik dataset, dan hasil evaluasi. | Artefak Model + MySQL |
| GET /api/documents (beserta stream dan download) | Daftar, pratinjau *inline* PDF, dan unduhan dokumen pedoman TA. | MySQL dan berkas PDF |

## 4.4 Implementasi Antarmuka Pengguna

Antarmuka web dibangun menggunakan React, TypeScript, Vite, dan Tailwind CSS dengan navigasi History API ringan untuk mengelola seluruh rute halaman dan slug profil dosen.

**Tabel 4.3 Daftar 7 Rute Aktif Antarmuka Web SI-REKTA**

| Rute URL | Komponen Halaman | Fitur Utama |
|---|---|---|
| / | BerandaPage.tsx | Hero pengantar, ringkasan statistik (17 dosen, 707 riwayat bimbingan TA, 610 publikasi), pratinjau evaluasi Top-3, alur kerja, dan 3 contoh judul cepat. |
| /cari | CariDosenPage.tsx | Input judul dengan validasi 6-30 kata, kartu Top-3 beserta kata kunci cocok, peringatan *low confidence*, tabel perbandingan, dan navigasi ke profil dosen sambil menjaga state hasil pencarian. |
| /dosen | DaftarDosenPage.tsx | Direktori 17 dosen dengan pencarian nama dan kata kunci, filter 4 KK, pengurutan (Nama, TA, Publikasi), serta klik kartu langsung ke halaman profil dosen. |
| /dosen/:slug | ProfilDosenPage.tsx | Halaman khusus profil dosen (contoh: /dosen/prof-surya-afnarius), sorotan kata kunci cocok, tab dan pencarian internal seluruh riwayat TA serta publikasi, dan tombol salin tautan. |
| /pedoman | DokumenPedomanPage.tsx | Pratinjau PDF langsung di browser dan unduhan pedoman tugas akhir. |
| /history | HistoryPage.tsx | Riwayat pencarian lokal (localStorage), fitur cari ulang judul, hapus satuan maupun semua riwayat, dan tautan ke profil dosen. |
| /informasi | InformasiPage.tsx | Transparansi 6 bagian utama (Permasalahan, Tujuan, Solusi, Metode ML, Hasil Evaluasi dari GET /api/info, serta Manfaat dan Batasan). |

Tampilan halaman Beranda SI-REKTA diperlihatkan pada Gambar 4.4.

![Tampilan Halaman Beranda SI-REKTA](report_assets/gambar_4_4_beranda.png)  
*Gambar 4.4 Tampilan Halaman Beranda SI-REKTA.*

Halaman Beranda menyajikan pengantar fungsi sistem beserta ringkasan statistik data yang digunakan, meliputi 17 dosen tetap, 707 catatan bimbingan dari 593 judul tugas akhir unik, dan 610 publikasi ilmiah. Pada halaman ini juga ditampilkan pratinjau hasil evaluasi model Top-3, alur singkat cara kerja rekomendasi, serta tiga contoh judul cepat yang dapat langsung dicoba pengguna menuju halaman pencarian.

Halaman utama untuk memasukkan rencana judul dan melihat hasil rekomendasi Top-3 ditunjukkan pada Gambar 4.5.

![Tampilan Halaman Pencarian dan Hasil Rekomendasi Top-3 SI-REKTA](report_assets/gambar_4_5_cari_top3.png)  
*Gambar 4.5 Tampilan Halaman Pencarian dan Rekomendasi Top-3.*

Pengguna memasukkan rencana judul tugas akhir pada formulir yang dilengkapi penghitung kata waktu nyata dan validasi batas 6 hingga 30 kata. Setelah kueri diproses, halaman menampilkan tiga kartu dosen teratas beserta daftar kata kunci yang cocok dan tabel perbandingan tanpa memunculkan skor mentah sesuai aturan *Zero Score Exposure*. Apabila kueri berada di luar domain Sistem Informasi atau memiliki tingkat kecocokan sangat rendah, sistem menampilkan pesan peringatan *low confidence*.

Untuk menelusuri daftar seluruh dosen tetap DSI secara mandiri, pengguna dapat membuka halaman Direktori Dosen sebagaimana terlihat pada Gambar 4.6.

![Tampilan Halaman Direktori Dosen SI-REKTA](report_assets/gambar_4_6_direktori_dosen.png)  
*Gambar 4.6 Tampilan Halaman Direktori Dosen SI-REKTA.*

Halaman Direktori Dosen memuat kartu profil ringkas seluruh 17 dosen DSI lengkap dengan Kelompok Keahlian, jumlah riwayat bimbingan TA, jumlah publikasi, dan ringkasan kata kunci keahlian. Pengguna dapat mencari dosen berdasarkan nama atau kata kunci, menyaring berdasarkan empat Kelompok Keahlian, serta mengurutkan daftar menurut nama, jumlah bimbingan TA, atau jumlah publikasi. Setiap kartu dosen dapat diklik untuk langsung membuka halaman profil detail dosen bersangkutan.

Tampilan halaman Profil Detail Dosen yang diakses melalui URL berbasis slug diperlihatkan pada Gambar 4.7.

![Tampilan Halaman Profil Detail Dosen SI-REKTA](report_assets/gambar_4_7_profil_dosen.png)  
*Gambar 4.7 Tampilan Halaman Profil Detail Dosen SI-REKTA.*

Halaman ini menampilkan identitas akademik dosen, Kelompok Keahlian, delapan kata kunci keahlian utama hasil ekstraksi TF-IDF, serta tombol salin tautan untuk berbagi halaman profil. Apabila halaman dibuka dari hasil pencarian rekomendasi, kata kunci yang cocok dengan judul masukan mahasiswa ikut disorot agar keterkaitannya mudah diamati. Di bagian bawah tersedia tab dan pencarian internal untuk menelusuri seluruh riwayat bimbingan TA beserta posisi pembimbingnya maupun daftar lengkap publikasi ilmiah dosen.

Akses terhadap berkas acuan tugas akhir departemen disediakan pada halaman Dokumen Pedoman Tugas Akhir seperti pada Gambar 4.8.

![Tampilan Halaman Dokumen Pedoman Tugas Akhir SI-REKTA](report_assets/gambar_4_8_pedoman.png)  
*Gambar 4.8 Tampilan Halaman Dokumen Pedoman Tugas Akhir.*

Halaman ini menampilkan daftar dokumen resmi panduan tugas akhir dan pedoman topik tugas akhir Departemen Sistem Informasi. Pengguna dapat membaca isi berkas PDF secara langsung melalui pratinjau di dalam browser atau mengunduh berkas tersebut ke perangkat lokal.

Pencatatan kueri yang pernah dicoba pengguna ditampilkan pada halaman Riwayat Pencarian sebagaimana tampak pada Gambar 4.9.

![Tampilan Halaman Riwayat Pencarian SI-REKTA](report_assets/gambar_4_9_history.png)  
*Gambar 4.9 Tampilan Halaman Riwayat Pencarian SI-REKTA.*

Seluruh riwayat pencarian disimpan secara lokal pada penyimpanan browser (localStorage) tanpa memerlukan akun login. Melalui halaman ini, mahasiswa dapat menjalankan ulang pencarian terhadap judul sebelumnya, menghapus riwayat secara satuan maupun sekaligus, serta membuka kembali halaman profil dosen dari hasil rekomendasi terdahulu.

Terakhir, penjelasan mengenai cara kerja model dan evaluasi sistem disajikan pada halaman Informasi Sistem seperti ditunjukkan pada Gambar 4.10.

![Tampilan Halaman Informasi Sistem SI-REKTA](report_assets/gambar_4_10_informasi.png)  
*Gambar 4.10 Tampilan Halaman Informasi Sistem SI-REKTA.*

Halaman Informasi Sistem dibagi menjadi enam bagian utama, yaitu Permasalahan, Tujuan, Solusi, Metode Machine Learning, Hasil Evaluasi, serta Manfaat dan Batasan. Nilai metrik evaluasi dan metadata model pada bagian Hasil Evaluasi disinkronkan langsung dari endpoint GET /api/info sehingga informasi yang dilihat pengguna selalu sesuai dengan artefak model yang aktif di server.

---

# BAB V EVALUASI DAN PEMBAHASAN

## 5.1 Metode dan Metrik Evaluasi Model

Evaluasi resmi dijalankan menggunakan 113 judul TA unik dari data testing yang tidak pernah dipakai saat pelatihan. Karena SI-REKTA merupakan sistem pemeringkatan yang menghasilkan tiga kandidat dosen teratas, evaluasi kinerja menggunakan metrik pemeringkatan pada batas Top-3 (@3), yaitu Hit Rate@3, Recall@3, dan Mean Reciprocal Rank@3 (MRR@3). Hit Rate@3 dipilih untuk mengukur seberapa sering minimal satu dosen pembimbing asli berhasil masuk ke dalam tiga rekomendasi teratas sebagai indikator keberhasilan penjajakan awal mahasiswa. Recall@3 dipilih untuk mengukur proporsi keseluruhan pembimbing relevan yang tertangkap di Top-3, mengingat sebagian judul tugas akhir memiliki dua dosen pembimbing. Sementara itu, MRR@3 digunakan untuk menilai kualitas urutan peringkat, yaitu seberapa tinggi posisi pembimbing relevan pertama yang muncul (bernilai 1,00 pada peringkat #1, 0,50 pada peringkat #2, dan 0,33 pada peringkat #3).

Secara matematis, dengan himpunan seluruh kueri uji dilambangkan Q, daftar K rekomendasi teratas untuk kueri q dilambangkan TopK(q), himpunan dosen pembimbing asli untuk kueri q dilambangkan G(q), dan posisi kemunculan pertama dosen relevan pada daftar peringkat dilambangkan rank(q), formulasi ketiga metrik tersebut dituliskan sebagai berikut:

$$
\text{HR@}K = \frac{1}{|Q|} \sum_{q \in Q} \mathbb{I}\left(|\text{Top}K(q) \cap G(q)| > 0\right)
$$

$$
\text{Recall@}K = \frac{1}{|Q|} \sum_{q \in Q} \frac{|\text{Top}K(q) \cap G(q)|}{|G(q)|}
$$

$$
\text{MRR@}K = \frac{1}{|Q|} \sum_{q \in Q} \text{RR}(q), \quad \text{dengan } \text{RR}(q) = \begin{cases} \dfrac{1}{\text{rank}(q)} & \text{jika } \text{rank}(q) \le K \\ 0 & \text{jika tidak ditemukan} \end{cases}
$$

Pada persamaan Hit Rate@K, fungsi indikator bernilai 1 apabila irisan TopK(q) dan G(q) tidak kosong serta bernilai 0 apabila tidak ada satu pun pembimbing relevan yang masuk daftar Top-K. Pada penelitian ini batas K ditetapkan sama dengan 3 sesuai jumlah kartu rekomendasi yang ditampilkan oleh SI-REKTA.

Metrik akurasi klasifikasi (*accuracy*) dan Precision@3 tidak digunakan dalam evaluasi ini. Akurasi klasifikasi kurang tepat karena sistem bertugas mengurutkan kandidat dosen, bukan memprediksi satu kelas tunggal. Adapun Precision@3 menghasilkan penalti struktural pada dataset SI-REKTA sebab setiap judul tugas akhir hanya memiliki satu atau dua dosen pembimbing asli. Untuk judul dengan satu pembimbing, meskipun model menempatkan pembimbing yang tepat pada peringkat #1, nilai maksimal Precision@3 secara matematis tetap terbatas pada 33,33% (1 dari 3 rekomendasi) atau 66,67% (2 dari 3 rekomendasi) untuk judul dengan dua pembimbing, sehingga tidak mencerminkan ketepatan rekomendasi yang sebenarnya.

Pengujian ketiga metrik tersebut dijalankan memakai pustaka ranx (Bassani, 2022) dengan *Query Relevance Judgments* (Qrels, bernilai 1 untuk setiap dosen pembimbing asli pada judul uji) dan Run (skor Cosine Similarity seluruh 17 dosen) melalui potongan kode berikut:

<table><tr><td><pre>from ranx import Qrels, Run, evaluate
from sklearn.metrics.pairwise import cosine_similarity
&#160;
qrels_dict = {
    str(baris["id_dokumen"]): {
        str(nama_dosen): 1 for nama_dosen in baris["dosen_relevan"]
    }
    for _, baris in label_testing.iterrows()
}
qrels = Qrels(qrels_dict)
&#160;
run_dict = {}
for _, baris in label_testing.iterrows():
    id_kueri = str(baris["id_dokumen"])
    vektor_kueri = tfidf_vectorizer.transform([baris["teks_dokumen"]])
    skor = cosine_similarity(vektor_kueri, X_profil_dosen).ravel()
    run_dict[id_kueri] = {
        str(nama_dosen): float(nilai_skor)
        for nama_dosen, nilai_skor in zip(nama_dosen_model, skor)
    }
&#160;
run = Run(run_dict, name="TF-IDF_Cosine_Similarity")
hasil_metrik_ranx = evaluate(
    qrels, run, ["hit_rate@3", "recall@3", "mrr@3"],
    return_mean=True, save_results_in_run=True
)</pre></td></tr></table>

**Hasil eksekusi evaluasi model menggunakan ranx:**
<table><tr><td><pre>Jumlah kueri judul TA unik yang dievaluasi: 113
Jumlah dosen kandidat pada setiap kueri  : 17
Hasil evaluasi menggunakan ranx:
&#160;
       Metrik   Nilai
0  Hit Rate@3  0.7965
1    Recall@3  0.7522
2       MRR@3  0.6136</pre></td></tr></table>

## 5.2 Hasil Evaluasi dan Analisis Performa

Ringkasan nilai ketiga metrik hasil pengujian pada 113 judul TA independen disajikan pada Tabel 5.1.

**Tabel 5.1 Ringkasan Hasil Evaluasi pada 113 Judul Uji**

| Metrik Evaluasi | Nilai Resmi | Persentase | Arti Praktis |
|---|---:|---:|---|
| **Hit Rate@3** | 0,7965 | **79,65%** | Tepat 90 dari 113 judul uji berhasil menempatkan minimal 1 dosen pembimbing asli di Top-3. |
| **Recall@3** | 0,7522 | **75,22%** | Rata-rata 75,22% dari seluruh dosen pembimbing relevan berhasil tertangkap di Top-3. |
| **MRR@3** | 0,6136 | **61,36%** | Dari 90 kueri yang tepat, 77 kueri (85,56%) menempatkan pembimbing relevan pada peringkat #1 atau #2. |

Perbandingan capaian ketiga metrik pada Tabel 5.1 divisualisasikan pada Gambar 5.1.

![Hasil Evaluasi Model SI-REKTA pada 113 Judul TA Independen](report_assets/evaluasi_model_top3.png)  
*Gambar 5.1 Grafik Perbandingan Metrik Evaluasi SI-REKTA.*

Penelusuran rinci terhadap seluruh 113 kueri judul TA uji menunjukkan distribusi posisi kemunculan pembimbing relevan pertama yang terkonsentrasi pada peringkat atas: tepat 53 judul (46,90%) menempatkan pembimbing aslinya pada peringkat #1, 24 judul (21,24%) pada peringkat #2, dan 13 judul (11,50%) pada peringkat #3, sehingga total 90 judul (79,65%) berhasil masuk Top-3 sementara 23 judul sisanya (20,35%) berada di luar Top-3. Untuk memposisikan capaian ketiga metrik tersebut terhadap penelitian terdahulu secara terukur, tim pengembang menyusun kajian *Systematic Literature Review* (SLR) yang mengacu pada protokol PRISMA 2020 (Page et al., 2021) terhadap 15 studi literatur terkait pencarian pakar, penugasan reviewer, dan sistem rekomendasi berbasis pemeringkatan (Zangerle & Bauer, 2022; Castells & Moffat, 2022). Rincian lengkap matriks 15 studi tersedia pada dokumen SLR yang ditautkan pada bagian Lampiran, sedangkan analisis performa beserta rentang benchmark indikatif tiap metrik dibahas secara terpisah pada Subbab 5.2.1 hingga 5.2.3.

### 5.2.1 Analisis Performa Hit Rate@3

Nilai Hit Rate@3 sebesar 0,7965 (79,65%) membuktikan bahwa tepat 90 dari 113 judul tugas akhir uji berhasil menemukan minimal satu pembimbing historisnya di tiga rekomendasi teratas. Apabila dibandingkan dengan pemilihan acak 3 dari 17 dosen yang hanya memberi peluang sekitar 17,6% untuk judul dengan satu pembimbing, capaian SI-REKTA lebih dari empat kali lipat lebih terarah untuk tahap penjajakan awal calon pembimbing. Rentang benchmark interpretatif Hit Rate@3 hasil sintesis SLR beserta posisi capaian SI-REKTA dirangkum pada Tabel 5.2.

**Tabel 5.2 Rentang Benchmark Hit Rate@3 dan Posisi SI-REKTA**

| Rentang HR@3 | Kategori Indikatif | Makna dalam Rekomendasi | Posisi SI-REKTA |
|---|---|---|---|
| < 0,40 | Rendah | Sistem sering gagal menemukan pembimbing historis pada tiga hasil teratas. | - |
| 0,40-0,60 | Cukup | Sistem menemukan pembimbing pada sebagian kueri, tetapi masih banyak yang meleset. | - |
| 0,60-0,80 | **Baik** | Sebagian besar kueri memperoleh sekurang-kurangnya satu dosen relevan di Top-3. | **0,7965 (batas atas)** |
| > 0,80 | Sangat Baik | Hampir seluruh kueri memperoleh minimal satu dosen relevan di Top-3. | - |

Berdasarkan Tabel 5.2, capaian Hit Rate@3 SI-REKTA sebesar 0,7965 berada tepat di batas atas kategori "Baik" dan hanya terpaut 0,0035 dari kategori "Sangat Baik". Sebagai pembanding literatur, Ludewig dan Jannach (2018) melaporkan HR@3 di kisaran 0,414 pada algoritma S-SKNN untuk rekomendasi berbasis sesi, sedangkan Tang et al. (2020) menunjukkan bahwa evaluasi Hit@K sangat relevan pada skenario pencarian pakar dengan jumlah kandidat terbatas (sekitar 15 kandidat per kueri, mendekati 17 dosen pada SI-REKTA).

### 5.2.2 Analisis Performa Recall@3

Nilai Recall@3 sebesar 0,7522 (75,22%) terpaut 4,43 poin persentase dari Hit Rate@3 (79,65%). Perbedaan tersebut dijelaskan secara eksak oleh komposisi label uji: dari 113 judul uji yang mencakup 131 relasi pembimbingan, terdapat 95 judul dengan satu pembimbing (74 tepat di Top-3 dan 21 meleset) serta 18 judul dengan dua pembimbing (6 judul menemukan kedua pembimbing sekaligus di Top-3, 10 judul menemukan satu dari dua pembimbing, dan 2 judul meleset). Kesepuluh judul berpengampu ganda yang baru menangkap satu pembimbing tersebut memperoleh skor 1,00 pada Hit Rate@3 tetapi 0,50 pada Recall@3, sehingga menghasilkan selisih eksak sebesar 5/113 atau 4,43 poin persentase. Rentang benchmark interpretatif Recall@3 dari kajian SLR disajikan pada Tabel 5.3.

**Tabel 5.3 Rentang Benchmark Recall@3 dan Posisi SI-REKTA**

| Rentang Recall@3 | Kategori Indikatif | Makna dalam Rekomendasi | Posisi SI-REKTA |
|---|---|---|---|
| < 0,40 | Rendah | Sebagian besar pembimbing relevan belum berhasil ditemukan di Top-3. | - |
| 0,40-0,60 | Cukup | Sebagian pembimbing ditemukan, tetapi kelengkapan rekomendasi masih terbatas. | - |
| 0,60-0,80 | **Baik** | Sebagian besar pembimbing historis berhasil ditangkap pada Top-3. | **0,7522** |
| > 0,80 | Sangat Baik | Hampir seluruh pembimbing relevan berhasil ditemukan pada Top-3. | - |

Berdasarkan Tabel 5.3, capaian Recall@3 sebesar 0,7522 berada mantap pada kategori "Baik". Dalam literatur rekomendasi akademik dengan lebih dari satu item relevan, Jeong et al. (2020) melaporkan Recall@5 sebesar 0,6736 pada dataset AAN dan 0,4864 pada FullTextPeerRead, sedangkan Hadhiatma et al. (2023) melaporkan Recall@25 sebesar 0,359 pada korpus DBLP berskala besar. Adapun Li et al. (2023) memang memperoleh Recall@3 sebesar 0,95-0,96 pada konten pendidikan, tetapi pengujian tersebut hanya memiliki satu item relevan per kueri sehingga secara struktural lebih mudah mencapai kelengkapan penuh dibanding skenario satu atau dua pembimbing pada SI-REKTA.

### 5.2.3 Analisis Performa MRR@3

Nilai MRR@3 sebesar 0,6136 (61,36%) menunjukkan bahwa pembimbing relevan pertama umumnya muncul di peringkat awal. Dari 90 judul uji yang berhasil masuk Top-3, sebanyak 53 judul langsung menempatkan pembimbing aslinya pada peringkat #1 dan 24 judul pada peringkat #2 (total 77 dari 90 judul tepat, atau 85,56%), sementara hanya 13 judul yang berada pada peringkat #3. Apabila dihitung melalui rasio *Conditional MRR* (MRR@3 dibagi Hit Rate@3), diperoleh nilai 0,7704 yang menegaskan bahwa ketika model menemukan dosen relevan, posisi kemunculan pertamanya cenderung langsung berada sangat dekat dengan peringkat #1. Rentang benchmark interpretatif MRR@3 dari kajian SLR dirangkum pada Tabel 5.4.

**Tabel 5.4 Rentang Benchmark MRR@3 dan Posisi SI-REKTA**

| Rentang MRR@3 | Kategori Indikatif | Makna dalam Rekomendasi | Posisi SI-REKTA |
|---|---|---|---|
| < 0,30 | Rendah | Hasil relevan pertama jarang muncul pada posisi awal rekomendasi. | - |
| 0,30-0,50 | Cukup | Hasil relevan ditemukan, tetapi sering berada pada posisi peringkat bawah. | - |
| 0,50-0,70 | **Baik** | Hasil relevan pertama cenderung muncul pada posisi awal (peringkat #1 atau #2). | **0,6136** |
| > 0,70 | Sangat Baik | Hasil relevan pertama umumnya berada sangat dekat dengan peringkat #1. | - |

Berdasarkan Tabel 5.4, capaian MRR@3 sebesar 0,6136 berada kuat di kategori "Baik". Pada domain pencarian pakar dan rekomendasi akademik berbasis profil publikasi, Cifariello et al. (2019) melaporkan MRR sebesar 0,347 untuk baseline TF-IDF dan 0,459 untuk metode WISER (977 kandidat), Wang et al. (2020) mencatat MRR@5 sebesar 0,5378 pada dataset DBLP, serta Bagheri et al. (2025) melaporkan MRR sebesar 0,6958 untuk baseline TF-IDF Cosine dan 0,7857 untuk pendekatan graf dan LLM (524 reviewer). Meski seluruh ketiga metrik SI-REKTA masuk kategori "Baik", seluruh pembandingan literatur pada Tabel 5.2 sampai Tabel 5.4 tetap diposisikan sebagai acuan indikatif dan bukan ambang kelayakan universal, karena nilai metrik dipengaruhi oleh jumlah kandidat (17 dosen di SI-REKTA dibanding ratusan hingga ribuan kandidat pada studi lain), jumlah pembimbing relevan per kueri, serta perbedaan batas cutoff K (Krichene & Rendle, 2022).

## 5.3 Pengujian Kualitatif pada Sistem

Setelah evaluasi kuantitatif pada 113 judul uji di Subbab 5.2, dilakukan pengujian kualitatif langsung melalui halaman pencarian aplikasi web SI-REKTA untuk menginterpretasikan perilaku model saat sudah terintegrasi penuh, mulai dari istilah TF-IDF yang dikenali, urutan Top-3, kata kunci kecocokan, penanda profil publikasi, hingga aktivasi peringatan *low confidence*. Empat contoh judul (3 judul lintas bidang Sistem Informasi dan 1 judul di luar domain Sistem Informasi) diuji langsung dan dirangkum pada Tabel 5.5.

**Tabel 5.5 Hasil Pengujian Kualitatif Empat Contoh Judul**

| No | Judul Masukan | *Low Confidence* | Rekomendasi Top-3 dan Kata Kunci Cocok |
|---|---|---|---|
| 1 | *Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat Berbasis Android* | Tidak | **#1** Prof. Surya Afnarius, Ph.D. (gis, mobile, wisata, mobile gis, gis wisata)<br>**#2** Husnil Kamil, M.T. (mobile, android, wisata)<br>**#3** Fajril Akbar, M.Sc. (gis, mobile, wisata, gis wisata, mobile gis) |
| 2 | *Analisis Sentimen Opini Publik Mengenai Kebijakan Kampus Menggunakan Algoritma Machine Learning* | Tidak | **#1** Febby Apri Wenando, M.Eng., Ph.D. (learning, machine learning, machine, algoritma, sentimen)<br>**#2** Ullya Mega Wahyuni, M.Kom. (learning, machine learning, machine)<br>**#3** Hasdi Putra, M.T. (learning, machine learning, machine, algoritma, kebijakan) |
| 3 | *Perancangan Enterprise Architecture Sistem Informasi Pelayanan Rumah Sakit Menggunakan TOGAF ADM* | Tidak | **#1** Adi Arga Arifnur, M.Kom. (rumah sakit, sakit, rumah, enterprise architecture, togaf)<br>**#2** Ricky Akbar, M.Kom. (enterprise, pelayanan, rumah sakit, sakit, rumah)<br>**#3** Dwi Welly Sukma Nirad, M.T. (rumah, rumah sakit, sakit) |
| 4 | *Pengaruh Pemberian Pupuk Organik Cair Terhadap Pertumbuhan Tanaman Cabai Merah di Lahan Kering* | **Ya (Aktif)** | Peringatan keyakinan rendah aktif (skor teratas internal 0,0452 < 0,05). Kata cocok hanya berasal dari istilah umum kegiatan pengabdian masyarakat (organik, tanaman, pupuk organik). |

Tampilan hasil pengujian rekomendasi untuk Kasus 1 pada topik Mobile GIS diperlihatkan pada Gambar 5.2.

![Hasil Pengujian Rekomendasi Kasus 1 Topik Mobile GIS](report_assets/gambar_5_2_kasus1_mobile_gis.png)  
*Gambar 5.2 Hasil Pengujian Kasus 1 Topik Mobile GIS.*

Pada Kasus 1, model mengenali frasa bigram spesifik seperti "mobile gis" dan "gis wisata" selain kata tunggal "gis", "mobile", "wisata", dan "android". Kemunculan frasa tersebut langsung menempatkan Prof. Surya Afnarius, Ph.D. pada peringkat #1 diikuti Husnil Kamil, M.T. di peringkat #2 dan Fajril Akbar, M.Sc. di peringkat #3, membuktikan bahwa ekstraksi N-Gram (1, 2) menjaga makna frasa teknis secara tepat.

Selanjutnya, hasil pengujian rekomendasi untuk Kasus 2 pada topik Analisis Sentimen Machine Learning ditunjukkan pada Gambar 5.3.

![Hasil Pengujian Rekomendasi Kasus 2 Topik Machine Learning](report_assets/gambar_5_3_kasus2_ml_coldstart.png)  
*Gambar 5.3 Hasil Pengujian Kasus 2 Topik Machine Learning.*

Pada Kasus 2, Febby Apri Wenando, M.Eng., Ph.D. yang memiliki 0 riwayat bimbingan TA training dan 48 publikasi ilmiah (ditandai lencana Profil dari publikasi pada antarmuka) berhasil menempati peringkat #1 berkat kecocokan kata kunci "machine learning", "algoritma", dan "sentimen". Hasil ini membuktikan bahwa penggabungan data publikasi ilmiah bersama normalisasi L2 mampu mengatasi kendala *cold-start* bagi dosen berstatus *publikasi-only* sehingga tidak tergeser oleh dosen berdokumen bimbingan banyak.

Pengujian Kasus 3 pada topik Enterprise Architecture berbasis TOGAF ADM ditampilkan pada Gambar 5.4.

![Hasil Pengujian Rekomendasi Kasus 3 Topik Enterprise Architecture TOGAF](report_assets/gambar_5_4_kasus3_togaf_rs.png)  
*Gambar 5.4 Hasil Pengujian Kasus 3 Topik TOGAF ADM.*

Pada Kasus 3, kecocokan istilah metode "enterprise architecture" dan "togaf" menempatkan Adi Arga Arifnur, M.Kom. secara tepat pada peringkat #1 serta Ricky Akbar, M.Kom. pada peringkat #2. Di sisi lain, terlihat pula perilaku pembobotan leksikal di mana kemunculan frasa objek penelitian ("rumah sakit") ikut mengangkat Dwi Welly Sukma Nirad, M.T. ke peringkat #3 meskipun fokus utamanya bukan TOGAF, yang sekaligus menjadi bahan analisis keterbatasan model pada Subbab 5.4.

Terakhir, pengujian Kasus 4 menggunakan judul di luar domain Sistem Informasi ditampilkan pada Gambar 5.5.

![Tampilan Peringatan Keyakinan Rendah pada Pengujian Kasus 4 di Luar Domain](report_assets/gambar_5_5_kasus4_low_confidence.png)  
*Gambar 5.5 Tampilan Peringatan Keyakinan Rendah Kasus 4.*

Pada Kasus 4, skor Cosine Similarity tertinggi internal hanya mencapai 0,0452 (di bawah ambang batas 0,05) sehingga sistem secara otomatis menampilkan banner peringatan kuning bertuliskan Hasil Kurang Meyakinkan. Mekanisme ini melindungi pengguna agar tidak keliru mengikuti rekomendasi yang hanya terbentuk dari kecocokan kata umum kebetulan seperti "organik", "tanaman", dan "pupuk organik". Keempat pengujian kualitatif tersebut melengkapi temuan kuantitatif pada Subbab 5.2 sekaligus mengantarkan pada analisis 23 kasus gagal serta keterbatasan model pada Subbab 5.4.

## 5.4 Analisis Kasus Gagal dan Keterbatasan Model

Sebanyak 20,35% atau tepat 23 dari 113 judul uji belum menempatkan pembimbing historisnya pada Top-3. Untuk membedah akar penyebab, dampak, serta tindak lanjutnya secara konkret, dua contoh representatif dari ke-23 kasus tersebut (mewakili pola persaingan topik ramai di batas Top-3 dan pola faktor kontekstual non-teks di luar korpus judul) diuji langsung pada antarmuka pencarian SI-REKTA.

Kasus gagal pertama menguji judul *"Penerapan Business Intelligence Berbasis Dashboard Dengan Fitur Clustering Untuk Analisis dan Visualisasi Data Tingkat Publikasi Dosen di Politeknik Negeri Padang (PNP)"* yang pembimbing historis aslinya adalah Dwi Welly Sukma Nirad, M.T., sebagaimana ditampilkan pada Gambar 5.6.

![Hasil Pengujian Kasus Gagal 1 pada Topik Business Intelligence](report_assets/gambar_5_6_gagal1_bi_pnp.png)  
*Gambar 5.6 Kasus Gagal 1 pada Topik Business Intelligence.*

Pada hasil pengujian Gambar 5.6, pembimbing historisnya (Dwi Welly Sukma Nirad, M.T.) berada pada peringkat #4 dengan skor internal 0,1072 sehingga tepat tergeser dari tiga rekomendasi teratas yang ditempati oleh Rahmatika Pratama Santi, M.T. (0,2982), Hasdi Putra, M.T. (0,1757), dan Ricky Akbar, M.Kom. (0,1620). Pergeseran tipis tersebut terjadi karena di Departemen Sistem Informasi terdapat lebih dari tiga dosen yang aktif membimbing bidang *Business Intelligence* dan *dashboard*, sementara ketiga dosen di Top-3 memiliki kepadatan bobot TF-IDF lebih tinggi pada frasa "business intelligence", "dashboard", dan "clustering". Apabila mahasiswa hanya berhenti pada tiga kartu rekomendasi untuk topik yang diminati banyak dosen, calon pembimbing relevan di peringkat #4 atau #5 berisiko terlewat dan pengajuan usulan bimbingan dapat menumpuk pada segelintir dosen teratas. Sebagai langkah konkret pada sistem saat ini, mahasiswa diarahkan melengkapi hasil Top-3 dengan menelusuri halaman Direktori Dosen menggunakan filter Kelompok Keahlian, sedangkan pada pengembangan selanjutnya sistem dapat menambahkan opsi perluasan tampilan Top-5 serta integrasi informasi kuota bimbingan agar distribusi calon pembimbing lebih merata.

Kasus gagal kedua menguji judul *"Pembangunan Sistem Informasi Pencatatan Disiplin Kegiatan Siswa pada Pondok Pesantren Modern Nurul Ikhlas Padang Panjang Berbasis Web"* yang pembimbing historis aslinya adalah Hasdi Putra, M.T., sebagaimana diperlihatkan pada Gambar 5.7.

![Hasil Pengujian Kasus Gagal 2 pada Topik Sistem Informasi Pesantren](report_assets/gambar_5_7_gagal2_pesantren_web.png)  
*Gambar 5.7 Kasus Gagal 2 Topik Sistem Informasi Pesantren.*

Pada hasil pengujian Gambar 5.7, pembimbing historisnya (Hasdi Putra, M.T.) berada pada peringkat #10 dengan skor internal 0,0245, sedangkan tiga rekomendasi teratas ditempati oleh Husnil Kamil, M.T. (0,0688), Ricky Akbar, M.Kom. (0,0638), dan Haris Suryamen, M.Sc. (0,0509). Secara leksikal, kata kunci aktif judul seperti "web", "pencatatan", "kegiatan", dan "siswa" mengarah kuat pada profil dosen yang rekam jejaknya padat di pengembangan aplikasi web operasional, sementara korpus teks historis Hasdi Putra, M.T. lebih dominan pada topik *business intelligence*, *data*, dan *dashboard*. Perbedaan peringkat yang cukup jauh ini mengindikasikan adanya faktor kontekstual di luar teks judul dalam pemilihan pembimbing di masa lalu, seperti kesesuaian latar belakang atau kedekatan konteks objek penelitian (institusi pendidikan Islam dan pondok pesantren), pertimbangan personal mahasiswa, rekomendasi teman, maupun pemerataan beban bimbingan departemen yang tidak terekam dalam vektor TF-IDF. Jika rekomendasi berbasis teks diperlakukan sebagai keputusan tunggal, pertimbangan kontekstual non-teks yang bernilai secara akademik maupun sosial berpotensi terabaikan. Oleh karena itu, SI-REKTA secara tegas diposisikan sebagai alat bantu penjajakan awal (dinyatakan pula pada catatan akademik di bagian bawah antarmuka), sementara keputusan akhir tetap melalui konsultasi mahasiswa bersama dosen terkait dan komisi tugas akhir; pada pengembangan lanjutan, profil dosen juga dapat diperkaya dengan tag minat riset yang dapat diperbarui langsung oleh dosen.

Selain dua pola pada Gambar 5.6 dan Gambar 5.7, model SI-REKTA masih memiliki sejumlah keterbatasan teknis dan operasional lain. Secara teknis, sifat pencocokan leksikal pada TF-IDF belum mengenali sinonim berbeda ejaan maupun istilah baru di luar 8.332 fitur training (*Out-of-Vocabulary*), dan ketiadaan koreksi ejaan otomatis membuat salah ketik (*typo*) pada kata kunci utama berisiko menurunkan ketepatan rekomendasi. Ketimpangan jumlah dokumen antar dosen juga masih menyisakan perbedaan cakupan kosakata, sebab dosen dengan 8-10 dokumen memiliki minimal 124 fitur aktif dibandingkan dosen berdokumen banyak yang mencapai 2.171 fitur aktif, di samping efek dominasi istilah objek penelitian seperti kata "rumah sakit" pada Kasus 3 Tabel 5.5. Secara operasional, karena sistem hanya mengolah kemiripan teks judul, SI-REKTA tidak memantau kuota bimbingan, kesediaan dosen, maupun penetapan resmi komisi tugas akhir.

## 5.5 Manfaat Solusi terhadap Permasalahan

Pertama, untuk mengatasi kendala penelusuran manual pada 17 halaman dosen yang sebelumnya menyulitkan mahasiswa hingga kerap berujung pada pemilihan berdasarkan perkiraan, SI-REKTA mengintegrasikan 707 catatan bimbingan (dari 593 judul tugas akhir unik) dan 610 publikasi ilmiah ke dalam satu basis data relasional MySQL serta matriks profil keahlian terpadu. Dengan integrasi tersebut, mahasiswa tidak lagi perlu membuka banyak daftar terpisah hanya untuk memahami fokus riset setiap dosen.

Kedua, terhadap permasalahan lamanya waktu yang dibutuhkan untuk membandingkan ratusan hingga lebih dari seribu judul dokumen secara manual, SI-REKTA menggunakan model pemeringkatan berbasis TF-IDF dan Cosine Similarity yang menyaring tiga calon pembimbing teratas dalam hitungan detik sehingga mahasiswa tidak lagi sekadar bergantung pada perkiraan pribadi atau rekomendasi teman. Capaian evaluasi resmi pada 113 judul uji independen berupa Hit Rate@3 sebesar 79,65% (tepat 90 dari 113 judul uji masuk Top-3), Recall@3 sebesar 75,22% (menangkap sebagian besar pembimbing relevan pada judul berpengampu tunggal maupun ganda), serta MRR@3 sebesar 0,6136 (*Conditional MRR* 0,7704) membuktikan efektivitas rekomendasi tersebut, sementara penggabungan data publikasi ilmiah memastikan dosen baru tanpa riwayat bimbingan TA tetap terwakili secara adil.

Ketiga, untuk menjawab belum tersedianya sistem rekomendasi terpusat yang mencocokkan rencana judul tugas akhir secara otomatis, SI-REKTA menyediakan aplikasi web terpadu dengan tujuh halaman aktif yang menghubungkan hasil rekomendasi Top-3 dan halaman Daftar Dosen langsung ke halaman profil detail dosen. Melalui tampilan riwayat bimbingan, publikasi ilmiah, kata kunci kecocokan tanpa memaparkan skor mentah (*Zero Score Exposure*), dokumen pedoman tugas akhir, serta riwayat pencarian lokal, mahasiswa memperoleh dasar pertimbangan yang transparan dan terarah sebelum mengajukan usulan pembimbing secara resmi kepada Departemen Sistem Informasi.

---

# BAB VI PENUTUP

## 6.1 Kesimpulan

Berdasarkan hasil pengembangan, integrasi sistem, dan evaluasi yang telah dilakukan, diperoleh tiga kesimpulan utama yang menjawab tujuan penelitian sebagai berikut:

1. Data riwayat bimbingan tugas akhir dan publikasi ilmiah milik 17 dosen tetap Departemen Sistem Informasi berhasil dikumpulkan, dibersihkan, dan diintegrasikan ke dalam satu basis data relasional (sirekta_db) serta matriks profil keahlian terpadu, mencakup 707 catatan bimbingan (dari 593 judul TA unik) dan 610 publikasi ilmiah. Integrasi ini menyatukan rekam jejak dosen yang sebelumnya tersebar sekaligus memastikan tiga dosen baru tanpa riwayat bimbingan TA tetap memiliki profil keahlian dari publikasinya.
2. Model rekomendasi berbasis TF-IDF N-Gram (1, 2) dan Cosine Similarity berhasil menyaring tiga calon dosen pembimbing teratas (Top-3) secara cepat dan objektif. Pada pengujian independen terhadap 113 judul TA uji, model mencapai Hit Rate@3 sebesar 79,65% (tepat 90 dari 113 judul uji masuk Top-3), Recall@3 sebesar 75,22%, dan MRR@3 sebesar 0,6136 (*Conditional MRR* 0,7704), yang seluruhnya berada pada kategori indikatif "Baik" berdasarkan benchmark SLR 15 studi; adapun 23 kasus di luar Top-3 terutama dipicu oleh persaingan topik ramai di batas Top-3, faktor kontekstual di luar teks judul, dan keterbatasan pencocokan leksikal.
3. Model berhasil diintegrasikan ke dalam aplikasi web terpusat SI-REKTA yang menghubungkan hasil rekomendasi Top-3 dan halaman Daftar Dosen langsung ke halaman profil detail setiap dosen, dilengkapi kata kunci kecocokan, dokumen pedoman tugas akhir, riwayat pencarian, peringatan *low confidence*, serta penerapan *Zero Score Exposure*. SI-REKTA dapat dimanfaatkan mahasiswa tingkat akhir sebagai alat bantu penjajakan awal calon dosen pembimbing yang transparan sebelum pengajuan resmi ke departemen.

## 6.2 Saran Pengembangan Selanjutnya

Berdasarkan keterbatasan sistem dan temuan evaluasi pada Bab V, beberapa saran yang dapat diterapkan untuk pengembangan SI-REKTA selanjutnya adalah sebagai berikut:

1. Menyediakan fitur pembaruan data riwayat tugas akhir dan publikasi ilmiah setiap semester disertai pelatihan ulang model, mengingat profil keahlian dan kata kunci TF-IDF saat ini masih bergantung pada data historis statis serta masih terdapat perbedaan cakupan kosakata antar dosen (124 hingga 2.171 fitur aktif).
2. Menambahkan fitur koreksi ejaan otomatis serta mengembangkan pendekatan hibrida TF-IDF dengan model bahasa dwibahasa, mengingat pencocokan berdasarkan kesamaan kata pada TF-IDF belum mengenali sinonim berbeda ejaan, istilah baru di luar 8.332 fitur pelatihan (*Out-of-Vocabulary*), maupun salah ketik (*typo*) pada masukan pengguna.
3. Menambahkan opsi tampilan lebih dari tiga kandidat (misalnya Top-5) pada halaman pencarian, mengingat analisis kasus gagal pada topik yang diminati banyak dosen (seperti *Business Intelligence*) memperlihatkan bahwa pembimbing relevan dapat tergeser tipis ke peringkat #4 atau #5 tepat di bawah batas Top-3.
4. Mendiskusikan kelayakan operasional dan keberlanjutan (*sustainability*) penerapan SI-REKTA bersama pihak Departemen Sistem Informasi, agar sistem yang saat ini terbatas pada pencocokan teks judul dapat diintegrasikan sebagai modul resmi pada sistem pengajuan tugas akhir yang terhubung dengan ketersediaan kuota bimbingan dosen serta alur persetujuan koordinator tugas akhir.

---

# DAFTAR PUSTAKA

Bagheri, F., Buscaldi, D., & Recupero, D. R. (2025). Leveraging knowledge graphs and LLMs for content-based reviewer assignment. *Journal of Intelligent Information Systems*, 64(1), 349-377. https://doi.org/10.1007/s10844-025-01004-9

Bassani, E. (2022). ranx: A blazing-fast Python library for ranking evaluation and comparison. In *Advances in Information Retrieval: 44th European Conference on IR Research (ECIR 2022)*, Part II (pp. 259-264). Springer. https://doi.org/10.1007/978-3-030-99739-7_30

Castells, P., & Moffat, A. (2022). Offline recommender system evaluation: Challenges and new directions. *AI Magazine*, 43, 225-238. https://doi.org/10.1002/aaai.12051

Cifariello, P., Ferragina, P., & Ponza, M. (2019). WISER: A semantic approach for expert finding in academia based on entity linking. *Information Systems*, 82, 1-16. https://doi.org/10.1016/j.is.2018.12.003

Hadhiatma, A., Azhari, A., & Suyanto, Y. (2023). A Scientific Paper Recommendation Framework Based on Multi-Topic Communities and Modified PageRank. *IEEE Access*, 11, 25303-25317. https://doi.org/10.1109/ACCESS.2023.3251189

Jeong, C., Jang, S., Shin, H., Park, E., & Choi, S. (2020). A context-aware citation recommendation model with BERT and graph convolutional networks. *Scientometrics*, 124, 1907-1922. https://doi.org/10.1007/s11192-020-03561-y

Krichene, W., & Rendle, S. (2022). On sampled metrics for item recommendation. *Communications of the ACM*, 65, 75-83. https://doi.org/10.1145/3535335

Li, X., Henriksson, A., Duneld, M., Nouri, J., & Wu, Y. (2023). Evaluating Embeddings from Pre-Trained Language Models and Knowledge Graphs for Educational Content Recommendation. *Future Internet*, 16(1), 12. https://doi.org/10.3390/fi16010012

Ludewig, M., & Jannach, D. (2018). Evaluation of session-based recommendation algorithms. *User Modeling and User-Adapted Interaction*, 28, 331-390. https://doi.org/10.1007/s11257-018-9209-6

Manning, C. D., Raghavan, P., & Schütze, H. (2008). *Introduction to Information Retrieval*. Cambridge University Press.

Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T., Mulrow, C. D., Shamseer, L., Tetzlaff, J., Akl, E. A., Brennan, S., Chou, R., Glanville, J., Grimshaw, J., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E., Mayo-Wilson, E., McDonald, S., ... Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. *BMJ*, 372, n71. https://doi.org/10.1136/bmj.n71

Pedregosa, F., Varoquaux, G., Gramfort, A., Michel, V., Thirion, B., Grisel, O., Blondel, M., Prettenhofer, P., Weiss, R., Dubourg, V., Vanderplas, J., Passos, A., Cournapeau, D., Brucher, M., Perrot, M., & Duchesnay, E. (2011). Scikit-learn: Machine learning in Python. *Journal of Machine Learning Research*, 12(85), 2825-2830.

Salton, G., & Buckley, C. (1988). Term-weighting approaches in automatic text retrieval. *Information Processing & Management*, 24(5), 513-523. https://doi.org/10.1016/0306-4573(88)90021-0

Studer, S., Bui, T. B., Drescher, C., Hanuschkin, A., Winkler, L., Peters, S., & Müller, K.-R. (2021). Towards CRISP-ML(Q): A machine learning process model with quality assurance methodology. *Machine Learning and Knowledge Extraction*, 3(2), 392-413. https://doi.org/10.3390/make3020020

Tang, W., Lu, T., Li, D., Gu, H., & Gu, N. (2020). Hierarchical Attentional Factorization Machines for Expert Recommendation in Community Question Answering. *IEEE Access*, 8, 35331-35343. https://doi.org/10.1109/ACCESS.2020.2974893

Wang, W. W., Tang, T., Xia, F., Gong, Z., Chen, Z., & Liu, H. (2020). Collaborative Filtering With Network Representation Learning for Citation Recommendation. *IEEE Transactions on Big Data*, 8, 1233-1246. https://doi.org/10.1109/TBDATA.2020.3034976

Zangerle, E., & Bauer, C. (2022). Evaluating recommender systems: Survey and framework. *ACM Computing Surveys*, 55(8), Article 170. https://doi.org/10.1145/3556536

---

# LAMPIRAN

## Daftar Tautan Repositori dan Artefak Proyek SI-REKTA

Seluruh dataset awal, hasil pra-pemrosesan, notebook pelatihan dan evaluasi, kajian literatur (SLR), artefak model, berkas basis data, serta kode sumber aplikasi web SI-REKTA tersedia secara terbuka pada repositori GitHub proyek dengan rincian tautan lengkap sebagai berikut:

| Komponen | Tautan GitHub Lengkap | Keterangan |
|---|---|---|
| Repositori Utama SI-REKTA | https://github.com/accfd/SI-REKTA | Repositori utama seluruh kode, data, model, dan dokumentasi proyek Kelompok 5. |
| Dataset Awal Riwayat Tugas Akhir | https://github.com/accfd/SI-REKTA/blob/main/docs/Judul_TA.csv | Data mentah 625 baris riwayat bimbingan TA dari website resmi DSI. |
| Dataset Awal Publikasi Ilmiah Dosen | https://github.com/accfd/SI-REKTA/blob/main/docs/Publikasi_Dosen.csv | Data mentah 614 baris publikasi ilmiah 17 dosen tetap DSI. |
| Dataset Terintegrasi Hasil Pra-pemrosesan | https://github.com/accfd/SI-REKTA/blob/main/docs/Dataset_SI_REKTA_Preprocessed.csv | Dataset bersih hasil integrasi (1.317 baris: 707 catatan bimbingan dan 610 publikasi). |
| Notebook Pelatihan dan Evaluasi Model | https://github.com/accfd/SI-REKTA/blob/main/docs/SIREKTA.ipynb | Alur lengkap EDA, pra-pemrosesan, pemodelan TF-IDF, dan evaluasi ranx. |
| Dokumen Systematic Literature Review | https://github.com/accfd/SI-REKTA/blob/main/docs/SIREKTA_SLR.md | Kajian benchmark 15 studi literatur untuk Hit Rate@K, Recall@K, dan MRR@K. |
| Dokumen Spesifikasi Kebutuhan Perangkat Lunak | https://github.com/accfd/SI-REKTA/blob/main/docs/SIREKTA_SRS.md | Spesifikasi kebutuhan fungsional, non-fungsional, dan aturan Zero Score Exposure. |
| Artefak TF-IDF Vectorizer | https://github.com/accfd/SI-REKTA/blob/main/model/vectorizer.joblib | Objek TfidfVectorizer terlatih berisi kamus 8.332 fitur dan bobot IDF. |
| Artefak Matriks Profil 17 Dosen | https://github.com/accfd/SI-REKTA/blob/main/model/matriks_tfidf_profil_dosen.npz | Matriks sparse 17 x 8.332 hasil mean pooling dan normalisasi L2. |
| Daftar Profil Dosen Format CSV | https://github.com/accfd/SI-REKTA/blob/main/model/daftar_profil_dosen.csv | Urutan indeks 17 dosen dan ringkasan jumlah dokumen training dalam CSV. |
| Daftar Profil Dosen Format JSON | https://github.com/accfd/SI-REKTA/blob/main/model/daftar_profil_dosen.json | Referensi pemetaan indeks baris profil dosen untuk layanan backend. |
| Metadata dan Metrik Resmi Model | https://github.com/accfd/SI-REKTA/blob/main/model/metadata_model.json | Ringkasan konfigurasi model, random state 42, dan hasil evaluasi ranx. |
| Skrip Pembangkit Basis Data | https://github.com/accfd/SI-REKTA/blob/main/generate_sql.py | Skrip Python pembangkit 10 tabel 3NF dan ekstraksi 136 kata kunci dosen. |
| Berkas SQL Database MySQL | https://github.com/accfd/SI-REKTA/blob/main/sirekta.sql | Skema dan data lengkap basis data relasional sirekta_db (10 tabel 3NF). |
| Kode Sumber Backend FastAPI | https://github.com/accfd/SI-REKTA/tree/main/backend/app | Layanan REST API, modul preprocessor, RecommenderEngine, dan model SQLAlchemy. |
| Kode Sumber Frontend React dan TypeScript | https://github.com/accfd/SI-REKTA/tree/main/frontend/src | Implementasi tujuh halaman aktif antarmuka web SI-REKTA dan layanan API. |
| Direktori Aset Gambar Laporan | https://github.com/accfd/SI-REKTA/tree/main/docs/report_assets | Seluruh 20 berkas gambar PNG (grafik, diagram 300 DPI, dan tangkapan layar web). |
