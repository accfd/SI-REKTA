# Pembangunan Sistem Rekomendasi Pemilihan Dosen Pembimbing Tugas Akhir Berbasis Content-Based Filtering Menggunakan TF-IDF dan Cosine Similarity

Fuadi Dhiyaulhaq a,\*, Farrel Ghufran Rahman a, Rafa Gian Atthari a

a Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas, Padang, Indonesia

---

**Informasi Artikel**  
Sejarah Artikel: Diterima Redaksi: 00 Desember 2026 | Revisi Akhir: 00 Desember 2026 | Diterbitkan Online: 00 Desember 2026

**Kata Kunci:** Sistem Pendukung Keputusan, Sistem Rekomendasi Pembimbing, Content-Based Filtering, TF-IDF N-Gram, Cosine Similarity, Cold-Start

**Korespondensi**  
E-mail: fuadidhiyaulhaq@student.unand.ac.id\*

---

## ABSTRACT

Selecting a thesis supervisor requires aligning a student's proposed research title with a lecturer's academic track record. Although thesis archives and publication lists for 17 permanent lecturers at the Department of Information Systems, Universitas Andalas are publicly available on the departmental website, they are not structured as an automated matching tool. As a result, final-year students often pick prospective supervisors based on personal assumptions or peer suggestions, while three newly appointed lecturers with zero thesis supervision records face a cold-start barrier. This study builds and evaluates SI-REKTA, a web-based decision support system for thesis supervisor recommendation using content-based filtering. The dataset combines 707 supervision records (from 593 unique thesis titles) and 610 scientific publications into 1,317 deduplicated documents cleaned with hybrid domain-specific academic stopwords without stemming. A group-aware split (20% test target, random state 42) prevents data leakage across co-supervised titles, producing 1,186 training rows and 113 independent test queries. Lecturer expertise profiles are constructed with TF-IDF N-Gram (1, 2), sublinear term frequency, mean pooling, and L2 normalization across 8,332 features, then ranked via Cosine Similarity. Independent evaluation using ranx achieves a Hit Rate@3 of 79.65% (90 of 113 queries), Recall@3 of 75.22%, and MRR@3 of 0.6136 (Conditional MRR of 0.7704), placing all three metrics within the indicative Good benchmark range. Deployed in a four-component web architecture with 6 to 30 word input validation, low-confidence warnings, and Zero Score Exposure, SI-REKTA gives students fast, transparent early guidance while keeping publication-only lecturers fairly represented.

## ABSTRAK

Pemilihan dosen pembimbing tugas akhir memerlukan kesesuaian antara rencana judul penelitian mahasiswa dan rekam jejak akademik dosen. Meskipun arsip tugas akhir dan daftar publikasi 17 dosen tetap Departemen Sistem Informasi Universitas Andalas tersedia terbuka pada website resmi departemen, data tersebut belum terpetakan sebagai alat pencocokan topik otomatis. Akibatnya, mahasiswa tingkat akhir kerap menentukan calon pembimbing berdasarkan perkiraan pribadi atau rekomendasi teman, sementara tiga dosen baru tanpa riwayat bimbingan tugas akhir menghadapi hambatan cold-start. Penelitian ini membangun dan mengevaluasi SI-REKTA, yaitu sistem pendukung keputusan berbasis web untuk rekomendasi pemilihan dosen pembimbing tugas akhir dengan pendekatan content-based filtering. Korpus penelitian menggabungkan 707 catatan bimbingan (dari 593 judul tugas akhir unik) dan 610 publikasi ilmiah menjadi 1.317 dokumen bersih tanpa duplikasi menggunakan daftar stopword akademik hibrida tanpa stemming. Pembagian data berkelompok (proporsi uji 20%, random state 42) mencegah kebocoran data pada judul berpembimbing ganda, menghasilkan 1.186 dokumen latih dan 113 kueri judul uji independen. Profil keahlian 17 dosen dibentuk menggunakan TF-IDF N-Gram (1, 2), sublinear TF, mean pooling, dan normalisasi L2 pada 8.332 fitur, lalu diperingkat melalui Cosine Similarity. Evaluasi independen memakai pustaka ranx menghasilkan Hit Rate@3 sebesar 79,65% (90 dari 113 judul uji), Recall@3 sebesar 75,22%, dan MRR@3 sebesar 0,6136 (Conditional MRR sebesar 0,7704), yang seluruhnya masuk kategori indikatif Baik terhadap acuan literatur. Diintegrasikan dalam aplikasi web empat komponen dengan validasi masukan 6 sampai 30 kata, peringatan keyakinan rendah, dan kebijakan Zero Score Exposure, SI-REKTA membantu penjajakan awal calon pembimbing secara cepat dan transparan sekaligus tetap mewakili dosen berstatus publikasi saja secara adil.

---

# 1. PENDAHULUAN

Penentuan dosen pembimbing tugas akhir berpengaruh langsung terhadap ketepatan metode penelitian, kualitas bimbingan, dan kelancaran penyelesaian studi mahasiswa tingkat akhir. Dalam ranah pencarian pakar akademik, pemanfaatan rekam jejak teks ilmiah telah terbukti membantu pencocokan topik penelitian dengan kepakaran akademisi secara lebih terukur [1], [2]. Pada Departemen Sistem Informasi (DSI), Fakultas Teknologi Informasi, Universitas Andalas, data rekam jejak akademik 17 dosen tetap sebenarnya telah tersedia secara terbuka pada website resmi departemen berupa halaman arsip judul tugas akhir dan halaman profil publikasi masing-masing dosen. Meskipun demikian, informasi tersebut masih tersebar pada halaman terpisah dan belum diolah menjadi sistem pendukung keputusan (*Decision Support System*) yang dapat mencocokkan rencana judul penelitian mahasiswa dengan profil keahlian dosen secara otomatis. Karena penelusuran manual pada 17 halaman dosen menyita banyak waktu, pada praktiknya mahasiswa sering memilih calon pembimbing berdasarkan perkiraan pribadi, kedekatan perkuliahan, atau saran teman.

Pemeriksaan awal terhadap arsip data DSI menunjukkan dua persoalan struktural yang perlu ditangani dalam perancangan model rekomendasi. Pertama, terdapat kendala *cold-start* pada tiga dari 17 dosen tetap yang belum memiliki riwayat bimbingan tugas akhir sama sekali (0 judul bimbingan), padahal ketiganya aktif memublikasikan artikel ilmiah dengan jumlah antara 8 hingga 48 publikasi. Kondisi *cold-start* pada entitas baru tersebut sejalan dengan temuan studi rekomendasi ilmiah terdahulu yang menekankan pentingnya integrasi metadata publik tambahan untuk membangun profil keahlian [3]. Apabila pemodelan hanya mengandalkan riwayat bimbingan tugas akhir, dosen baru akan terus terlewat dari hasil rekomendasi. Kedua, volume dokumen latih antar dosen sangat timpang, berkisar dari 8 dokumen pada dosen berdokumen tersedikit hingga 188 dokumen pada dosen berdokumen terbanyak (rasio 23,5 : 1), sementara 610 publikasi ilmiah tersebar pada empat Kelompok Keahlian, yaitu Sistem Data (SD), Rekayasa Data dan Business Intelligence (RD-BI), Sistem Enterprise (SE), serta Tata Kelola dan Infrastruktur Teknologi Informasi (TK-ITI).

Kajian literatur menunjukkan tiga celah penelitian yang melatarbelakangi studi ini. Sebagian besar sistem pencarian pakar dan penugasan penelaah akademik masih mengandalkan satu sumber data atau arsitektur berat berskala besar [2], [4] sehingga belum menuntaskan *cold-start* dosen baru di skala departemen dengan ketimpangan dokumen tinggi. Selain itu, judul tugas akhir Sistem Informasi di Indonesia banyak mencampurkan bahasa Indonesia dan istilah teknis bahasa Inggris (*code-mixing*) serta memuat judul berpembimbing ganda, sehingga pembagian data acak biasa rentan memicu kebocoran data (*data leakage*) [5] dan pemotongan imbuhan (*stemming*) berisiko merusak istilah teknis. Celah ketiga adalah masih terbatasnya penelitian yang menyelaraskan evaluasi pemeringkatan *offline* [6] dengan integrasi penuh ke sistem pendukung keputusan berbasis web beserta kebijakan keterbacaan antarmuka (*Zero Score Exposure* dan peringatan keyakinan rendah) sekaligus membedah kasus gagalnya secara kritis.

Berdasarkan permasalahan dan celah tersebut, penelitian ini menetapkan tiga tujuan utama. Pertama, mengumpulkan, membersihkan, dan mengintegrasikan data riwayat bimbingan tugas akhir serta publikasi ilmiah 17 dosen tetap DSI ke dalam korpus dan basis data relasional terpadu agar dosen tanpa riwayat bimbingan tetap terwakili. Kedua, membangun dan mengevaluasi model rekomendasi berbasis *Content-Based Filtering* menggunakan TF-IDF N-Gram (1, 2) dan *Cosine Similarity* dengan protokol pembagian data berkelompok bebas kebocoran data pada metrik pemeringkatan Top-3 (*Hit Rate@3*, *Recall@3*, dan *MRR@3*). Ketiga, mengintegrasikan model ke dalam aplikasi web SI-REKTA sebagai sistem pendukung keputusan awal pemilihan pembimbing tugas akhir yang transparan, lalu mengevaluasi perilaku sistem pada pengujian kualitatif dan kasus gagal.

---

# 2. TINJAUAN PUSTAKA

## 2.1 Sistem Pendukung Keputusan dan Rekomendasi Pakar Akademik

Sistem Pendukung Keputusan (*Decision Support System* / DSS) adalah sistem informasi terkomputerisasi yang membantu pengambil keputusan memecahkan masalah semi-terstruktur melalui pengolahan data dan pemodelan analitis, tanpa menggantikan kewenangan keputusan akhir manusia. Dalam lingkungan perguruan tinggi, pemilihan dosen pembimbing tugas akhir termasuk keputusan semi-terstruktur karena melibatkan faktor objektif berupa kesesuaian topik penelitian dengan kepakaran dosen sekaligus faktor administratif seperti kuota bimbingan dan persetujuan komisi tugas akhir.

Pada ranah sistem informasi akademik, pencarian pakar (*academic expert finding*) memetakan teks topik atau kebutuhan pengguna ke daftar akademisi berdasarkan jejak dokumen ilmiah mereka. Studi oleh de Campos et al. [1] membandingkan pendekatan temu kembali informasi (*Information Retrieval*) dan klasifikasi pembelajaran mesin pada pencarian pakar akademik menggunakan korpus PMSC-UGR dan CORD-19; hasilnya memperlihatkan bahwa metode temu kembali informasi berbasis profil teks lebih stabil dan sesuai dibanding klasifikasi kelas diskrit ketika jumlah kandidat banyak dan sebaran dokumen antar pakar tidak merata. Sebelumnya, Cifariello et al. [2] membangun sistem WISER dengan memadukan BM25, penautan entitas (*entity linking*), dan graf pengetahuan terhadap 977 pakar akademik, menghasilkan MRR sebesar 0,459 dibandingkan 0,437 pada BM25 dan 0,347 pada TF-IDF dasar. Di sisi lain, Jin et al. [7] mengusulkan kerangka Mul-RSR untuk rekomendasi peneliti pada ResearchGate dengan menggabungkan vektor teks Doc2Vec, jejaring ko-penulisan, dan indikator akademik melalui *Multi-Layer Perceptron* dan mekanisme *attention*.

## 2.2 Content-Based Filtering, TF-IDF N-Gram, dan Cosine Similarity

Sistem rekomendasi secara umum terbagi menjadi *Collaborative Filtering* (CF), *Content-Based Filtering* (CBF), dan pendekatan hibrida. Metode CF mengandalkan riwayat interaksi atau penilaian (*rating*) antarpengguna untuk menemukan pola kesamaan selera. Pada kasus pemilihan dosen pembimbing tugas akhir, mahasiswa hanya mengajukan rencana judul satu kali dan tidak tersedia matriks *rating* mahasiswa terhadap dosen, sehingga CF tidak dapat diterapkan secara langsung. Sebaliknya, CBF membandingkan fitur konten dari kueri teks masukan pengguna terhadap profil teks setiap kandidat dosen tanpa membutuhkan data *rating* pengguna lain.

Representasi teks klasik yang banyak digunakan dalam CBF adalah model ruang vektor (*Vector Space Model*) dengan pembobotan *Term Frequency-Inverse Document Frequency* (TF-IDF) dan ukuran kemiripan *Cosine Similarity* yang dirumuskan oleh Salton dan Buckley [8]. TF-IDF memberi bobot tinggi pada istilah yang sering muncul pada suatu dokumen namun jarang muncul di dokumen lain, sehingga kata teknis pembeda topik otomatis menonjol dibandingkan kata umum. Perluasan ke N-Gram (1, 2) menangkap kata tunggal (*unigram*) sekaligus pasangan dua kata berurutan (*bigram*) seperti "machine learning", "mobile gis", atau "enterprise architecture" yang maknanya hilang jika dipecah. Pada penugasan penelaah naskah ilmiah (*reviewer assignment*) terhadap 663 makalah dan 524 penelaah, Bagheri et al. [4] membandingkan pendekatan graf pengetahuan dan model bahasa besar (MRR 0,7857) terhadap baseline TF-IDF *Cosine* yang sudah mencapai MRR sebesar 0,6958 dengan kebutuhan komputasi jauh lebih ringan. Studi oleh Zhu et al. [9] pada rekomendasi hibah penelitian NIH juga membandingkan BERT (Recall@1 sebesar 0,81) dengan TF-IDF (Recall@1 sebesar 0,69), menunjukkan bahwa meski model bahasa pralatih unggul pada korpus besar berbahasa Inggris dengan dukungan GPU, TF-IDF tetap kompetitif dan transparan ketika ukuran korpus terbatas dan keterjelasan kata kunci dibutuhkan pengguna.

## 2.3 Tantangan Cold-Start dan Evaluasi Pemeringkatan Top-K

Kendala *cold-start* muncul ketika entitas baru belum memiliki riwayat interaksi historis sehingga gagal dikenali sistem. Pada konteks rekomendasi akademik, Sakib et al. [3] mengatasi *cold-start* dengan mengintegrasikan metadata kontekstual publik ke dalam skema hibrida, membuktikan bahwa pemanfaatan informasi publik tambahan mampu meningkatkan akurasi rekomendasi bagi entitas berdata minim. Prinsip yang sama relevan untuk departemen akademik: dosen baru yang belum pernah membimbing tugas akhir tetap memiliki rekam jejak publikasi ilmiah terbuka yang dapat digabungkan untuk membentuk profil keahlian.

Dari sisi evaluasi, Zangerle dan Bauer [6] serta Castells dan Moffat [10] menjelaskan bahwa sistem rekomendasi berbasis daftar peringkat (*Top-K*) harus dinilai dengan metrik pemeringkatan, bukan akurasi klasifikasi tunggal. Metrik *Hit Rate@K* mengukur proporsi kueri yang memperoleh minimal satu kandidat relevan pada $K$ peringkat teratas, *Recall@K* mengukur kelengkapan seluruh kandidat relevan yang tertangkap (penting saat satu judul memiliki dua pembimbing), dan *Mean Reciprocal Rank@K* (*MRR@K*) mengukur seberapa awal kandidat relevan pertama muncul. Adapun Fan et al. [5] menekankan pentingnya protokol pembagian data bebas kebocoran agar hasil pengujian *offline* mencerminkan kondisi penggunaan nyata, sementara Krichene dan Rendle [11] mengingatkan bahwa nilai metrik pemeringkatan dipengaruhi ukuran himpunan kandidat dan batas $K$ sehingga pembandingan lintas studi perlu dibaca secara indikatif.

## 2.4 Sintesis Penelitian Terdahulu dan Posisi Penelitian

Selain studi di atas, sejumlah penelitian lain memperkuat konteks evaluasi pemeringkatan pada domain akademik. Jeong et al. [12] menerapkan BERT dan *Graph Convolutional Networks* pada rekomendasi sitasi dengan hasil Recall@5 sebesar 0,6736 pada dataset AAN dan 0,4864 pada FullTextPeerRead. Tang et al. [13] mengevaluasi rekomendasi pakar menggunakan *Attentional Factorization Machines* pada sekitar 15 kandidat per kueri memakai metrik Hit@K dan MRR, ukuran kandidat yang sangat dekat dengan 17 dosen pada SI-REKTA. Li et al. [14] menguji *embedding* model bahasa pralatih dan graf pengetahuan pada konten pendidikan dengan Recall@3 sebesar 0,95 hingga 0,96 untuk satu item relevan per kueri. Sementara itu, Hadhiatma et al. [15] melaporkan Recall@25 sebesar 0,359 pada korpus DBLP menggunakan komunitas multi-topik dan *Modified PageRank*, sedangkan Wang et al. [16] mencatat MRR@5 sebesar 0,5378 pada DBLP dengan pemodelan representasi jaringan. Sintesis perbandingan delapan studi terdahulu dan posisi penelitian SI-REKTA disajikan pada Tabel 1.

**Tabel 1. Perbandingan Sintesis Penelitian Terdahulu dan Posisi Penelitian SI-REKTA**

| Penulis dan Tahun | Pendekatan dan Sumber Data | Metrik Utama | Celah dan Keterbatasan |
|---|---|---|---|
| Cifariello et al. (2019) [2] | BM25, *entity linking*, graf pada 977 pakar (publikasi) | MRR (0,459; TF-IDF 0,347) | Hanya memakai satu sumber publikasi; belum diuji pada bimbingan TA dwibahasa |
| Jeong et al. (2020) [12] | BERT dan GCN pada dataset AAN dan FullTextPeerRead | Recall@5 (0,486-0,674) | Komputasi berat dan tidak menampilkan kata kunci pencocokan langsung |
| Tang et al. (2020) [13] | *Attentional Factorization Machines* (~15 kandidat/kueri) | Hit@K, MRR | Domain tanya-jawab komunitas; tidak menangani *cold-start* dosen baru |
| Sakib et al. (2021) [3] | Hibrida CBF-CF dengan metadata publik pada CiteSeer | Precision, Recall, MRR | Fokus pada rekomendasi makalah; belum diintegrasikan ke sistem web DSS |
| Zhu et al. (2023) [9] | BERT vs TF-IDF pada rekomendasi hibah penelitian NIH | Recall@1, MRR | Membutuhkan korpus besar bahasa Inggris dan infrastruktur GPU |
| Li et al. (2023) [14] | *Pre-trained LM* dan graf pada konten pendidikan | Recall@3 (0,95-0,96), MRR | Satu label relevan per kueri; belum menguji skenario pembimbing ganda |
| de Campos et al. (2024) [1] | Perbandingan IR vs klasifikasi ML pada PMSC-UGR, CORD-19 | P@K, MAP, MRR | Evaluasi *offline* tanpa antarmuka pendukung keputusan bagi pengguna |
| Bagheri et al. (2025) [4] | Graf pengetahuan, LLM, *Cosine-Jaccard* (524 penelaah) | MRR (0,786; TF-IDF 0,696) | Arsitektur berat untuk skala departemen; tanpa pembedahan kasus gagal web |
| **SI-REKTA (Penelitian Ini)** | **CBF TF-IDF N-Gram (1, 2), *mean pooling*, L2, *Cosine* pada korpus gabungan TA + publikasi (17 dosen)** | **HR@3, Recall@3, MRR@3, *Conditional MRR*** | **Mitigasi *cold-start*, split *group-aware* anti-kebocoran, integrasi web DSS + audit kasus gagal** |

Berdasarkan Tabel 1, posisi penelitian ini terletak pada penggabungan korpus ganda (riwayat tugas akhir dan publikasi ilmiah) dengan normalisasi L2 untuk mengatasi *cold-start* pada ketimpangan 23,5 : 1, penggunaan *group-aware split* anti-kebocoran pada judul berpembimbing ganda, serta integrasi tuntas ke dalam sistem pendukung keputusan berbasis web dengan kebijakan *Zero Score Exposure* dan audit kasus gagal nyata.

---

# 3. METODE

## 3.1 Kerangka Kerja Pengembangan

Pengembangan SI-REKTA disusun dalam 12 tahapan proyek pembelajaran mesin yang selaras dengan siklus CRISP-ML(Q) [17]. Kedua belas tahapan tersebut dikelompokkan ke dalam empat fase, yaitu analisis masalah dan persiapan data, pemilihan algoritma dan pemodelan, perancangan basis data dan integrasi aplikasi web, serta evaluasi kuantitatif dan pengujian antarmuka pengguna, sebagaimana diperlihatkan pada Gambar 1.

![Alur Tahapan Pengembangan Proyek SI-REKTA](report_assets/gambar_3_1_alur_12_tahapan.png)  
*Gambar 1. Alur Tahapan Pengembangan Proyek SI-REKTA.*

## 3.2 Pengumpulan dan Pra-pemrosesan Data

### 3.2.1 Sumber dan Karakteristik Dataset

Data dikumpulkan dari dua sumber terbuka pada website resmi Departemen Sistem Informasi Universitas Andalas, yaitu arsip riwayat bimbingan tugas akhir dan halaman publikasi ilmiah 17 dosen tetap. Data mentah tugas akhir memuat 625 baris awal, sedangkan data mentah publikasi memuat 614 baris awal. Pemeriksaan awal menemukan variasi penulisan nama dan gelar dosen antar baris, keberadaan judul tugas akhir dengan dua dosen pembimbing dalam satu sel, 31 baris pembimbing luar DSI atau non-aktif, serta tiga dosen tetap yang belum memiliki riwayat bimbingan tugas akhir sama sekali. Ringkasan statistik kedua sumber data dari kondisi mentah hingga terintegrasi disajikan pada Tabel 2.

**Tabel 2. Ringkasan Statistik Dataset SI-REKTA**

| Sumber Data | Baris Awal | Baris Valid | Dokumen Terintegrasi | Keterangan |
|---|---:|---:|---:|---|
| Riwayat Tugas Akhir | 625 | 623 | 707 catatan bimbingan | Dari 593 judul TA unik (pembimbing tunggal dan ganda) |
| Publikasi Ilmiah Dosen | 614 | 610 | 610 judul publikasi | Mencakup seluruh 17 dosen pada 4 Kelompok Keahlian |
| **Total Korpus Terpadu** | **1.239** | **1.233** | **1.317 baris bersih** | **0 nilai kosong, 0 duplikasi, 3 dosen publikasi saja** |

### 3.2.2 Tahapan Pembersihan, Standardisasi, dan Pra-pemrosesan Teks

Pengolahan data dijalankan melalui empat tahap berurutan. Pertama, *Data Cleaning* menghapus 2 baris kosong pada arsip tugas akhir, memecah kolom pembimbing ganda menjadi satu baris per dosen (*exploding*), menyaring 31 baris dosen di luar 17 dosen tetap DSI, serta membuang 4 baris kosong atau duplikat pada data publikasi hingga tersisa 707 catatan bimbingan (dari 593 judul unik) dan 610 publikasi valid. Kedua, *Data Standardization* memetakan seluruh variasi ejaan nama, singkatan, dan gelar akademik ke 17 nama kanonik agar profil tiap dosen tidak terpecah.

Ketiga, *Text Preprocessing* melakukan penyeragaman huruf kecil (*case folding*), penghapusan tanda baca dan angka berdiri sendiri, perapian spasi ganda, serta penyaringan kata memakai daftar *Hybrid Domain-Specific Academic Stopwords*. Kamus penyaring ini memadukan *stopword* umum bahasa Indonesia dan Inggris dengan kata struktur judul skripsi yang tidak membedakan bidang keahlian, seperti "pembangunan", "perancangan", "implementasi", "aplikasi", "sistem", "informasi", "berbasis", "studi", "kasus", serta nama wilayah administratif umum. Tahap *stemming* sengaja tidak diterapkan karena judul tugas akhir dan publikasi Sistem Informasi bersifat dwibahasa dan sarat istilah teknis Inggris maupun akronim ("enterprise architecture", "clustering", "machine learning", "mobile gis", "togaf"). Penerapan algoritma *stemming* bahasa Indonesia pada korpus dwibahasa berisiko memotong imbuhan istilah teknis secara keliru (*over-stemming*) dan merusak makna frasa bigram. Keempat, *Data Integration* menyatukan kedua tabel ke dalam empat kolom seragam (nama dosen, judul dokumen, jenis dokumen, dan teks dokumen bersih) dan memastikan 0 duplikasi komposit pada total 1.317 baris. Empat contoh nyata hasil sebelum dan sesudah pra-pemrosesan teks ditampilkan pada Tabel 3.

**Tabel 3. Contoh Hasil Sebelum dan Sesudah Pra-pemrosesan Teks**

| Jenis | Judul Dokumen Asli | Teks Dokumen Bersih |
|---|---|---|
| Tugas Akhir | Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat | mobile gis wisata sejarah |
| Tugas Akhir | Pembangunan Aplikasi Mobile Gis Pariwisata : Event di Provinsi Sumatera Barat | mobile gis pariwisata event |
| Publikasi | Developing web-based and mobile-based GIS for places of worship information to support halal tourism: A case study in Bukittinggi, Indonesia | developing web mobile gis places worship support halal tourism bukittinggi |
| Publikasi | Development of GIS for buildings in the customary village of minangkabau koto gadang, west Sumatra, Indonesia | gis buildings customary village minangkabau koto gadang west sumatra |

## 3.3 Pembagian Data Berkelompok (Group-Aware Split)

Pembagian data latih dan data uji dirancang untuk menghindari dua bentuk kebocoran data (*data leakage*) [5]. Pertama, judul tugas akhir dengan dua pembimbing tidak boleh terpecah ke subset latih dan subset uji secara bersamaan. Kedua, terdapat 31 judul tugas akhir yang teks bersihnya identik dengan judul publikasi dosen pembimbingnya. Oleh karena itu, pembagian dilakukan secara berkelompok (*group-aware split*) berdasarkan identitas teks judul bersih dengan proporsi uji target 20% dan nilai pengacakan tetap (*random state*) 42.

Seluruh 610 publikasi ilmiah dan 31 judul tugas akhir yang identik dengan publikasi dikunci pada subset latih. Dari 562 kandidat judul tugas akhir tersisa, dipilih secara acak deterministik sebanyak 113 judul unik (20,11% dari kandidat) sebagai kueri uji yang mencakup 131 relasi bimbingan (95 judul berpembimbing tunggal dan 18 judul berpembimbing ganda). Pemeriksaan otomatis memastikan 0 irisan judul identik antara 1.186 dokumen latih dan 131 baris uji, sebagaimana dirangkum pada Tabel 4.

**Tabel 4. Rekonsiliasi Pembagian Data Training dan Testing**

| Subset Data | Judul TA Unik | Relasi Bimbingan TA | Publikasi Ilmiah | Total Baris Matriks |
|---|---:|---:|---:|---:|
| Data Latih (*Training*) | 480 | 576 | 610 | 1.186 |
| Data Uji (*Testing*) | 113 | 131 | 0 | 131 |
| **Total Terintegrasi** | **593** | **707** | **610** | **1.317 (0 irisan judul)** |

## 3.4 Pemilihan Algoritma dan Pemodelan Profil Dosen

### 3.4.1 Perbandingan Alternatif Algoritma

Sebelum menetapkan TF-IDF N-Gram (1, 2) dan *Cosine Similarity*, empat alternatif pendekatan pemodelan dibandingkan berdasarkan lima kriteria proyek: penanganan judul dwibahasa ID-EN, akurasi terhadap akronim teknis, keterjelasan kata kunci bagi pengguna, keadilan pada ketimpangan dokumen 23,5 : 1, serta efisiensi komputasi CPU. Ringkasan perbandingan disajikan pada Tabel 5.

**Tabel 5. Perbandingan Alternatif Pendekatan Pemodelan**

| Kriteria | Naive Bayes / SVM | IndoBERT | Sentence-BERT | TF-IDF N-Gram (1, 2) + Cosine (Dipilih) |
|---|---|---|---|---|
| Teks dwibahasa ID-EN | Token diskrit tanpa konteks frasa dua kata | Dilatih pada korpus Indonesia umum | Menangkap makna lintas bahasa | Memproses kata Indonesia dan istilah teknis Inggris secara alami |
| Akronim IT (TOGAF, COBIT, AHP) | Rentan hilang pada kelas minoritas | Rentan terpecah oleh *subword tokenization* | Kurang presisi pada akronim spesifik domain | Akronim dan frasa bigram terjaga utuh dengan bobot IDF tinggi |
| Keterjelasan kata kunci | Hanya probabilitas kelas | Bersifat *black-box* | Vektor padat 768 dimensi (*black-box*) | Irisan dimensi fitur langsung menampilkan kata kunci kecocokan |
| Keadilan ketimpangan 23,5 : 1 | Rentan bias *prior* ke dosen senior | Rentan *overfitting* pada dosen berdokumen sedikit | Kalibrasi ambang batas lebih sulit | Normalisasi L2 menyamakan panjang vektor seluruh 17 dosen |
| Efisiensi pada server CPU | Ringan dan cepat | Berat, membutuhkan GPU | Berkas ratusan MB, lambat di CPU | Sangat ringan (~154 KB artefak inti), inferensi milidetik |

Berdasarkan Tabel 5 dan temuan de Campos et al. [1], klasifikasi terawasi tidak dipilih karena peluang awal kelas cenderung memihak dosen senior, IndoBERT berisiko memecah akronim bahasa Inggris, dan *Sentence-BERT* tidak menyediakan penjelasan kata kunci langsung serta berat tanpa GPU. Oleh karena itu, model ruang vektor TF-IDF N-Gram (1, 2) dengan *mean pooling*, normalisasi L2, dan *Cosine Similarity* ditetapkan sebagai algoritma utama SI-REKTA [8].

### 3.4.2 Konfigurasi TF-IDF N-Gram dan Pembentukan Profil 17 Dosen

Pelatihan *TfidfVectorizer* dilakukan pada 1.186 dokumen latih (tidak pada teks gabungan 17 profil) agar bobot IDF mencerminkan kelangkaan istilah lintas dokumen, menghasilkan 8.332 fitur yang terdiri atas 2.776 unigram dan 5.556 bigram. Rincian parameter disajikan pada Tabel 6.

**Tabel 6. Konfigurasi Hyperparameter TfidfVectorizer SI-REKTA**

| Parameter | Nilai | Keterangan Teknis |
|---|---|---|
| lowercase | True | Menyeragamkan teks ke huruf kecil sebelum tokenisasi |
| ngram_range | (1, 2) | Mengekstrak 2.776 unigram dan 5.556 bigram |
| min_df | 1 | Mempertahankan istilah minimal 1 kemunculan bagi dosen berdokumen sedikit |
| max_df | 1,0 | Tidak memangkas batas atas karena *stopword* akademik sudah disaring |
| sublinear_tf | True | Meredam pengulangan kata dalam satu judul dengan skala logaritmik |
| smooth_idf | True | Mencegah pembagian nol dan menghaluskan bobot istilah langka |
| norm | l2 | Menyamakan panjang vektor dokumen dan profil dosen ke norma 1 |

Bobot TF-IDF sublinear untuk istilah $t$ pada dokumen latih $d$ dari $N = 1.186$ dokumen dihitung menggunakan Persamaan (1):

$$
w_{d,t} = \left(1 + \ln(\text{tf}_{d,t})\right) \times \left(\ln\left(\frac{1 + N}{1 + \text{df}_t}\right) + 1\right) \quad (1)
$$

Setelah setiap vektor dokumen $\mathbf{x}_d$ dinormalisasi L2, vektor profil mentah dosen $p$ dibentuk melalui *mean pooling* terhadap seluruh dokumen latih milik dosen tersebut pada himpunan $D_p$ sesuai Persamaan (2):

$$
\mathbf{v}_p = \frac{1}{|D_p|} \sum_{d \in D_p} \mathbf{x}_d \quad (2)
$$

Vektor profil $\mathbf{v}_p$ kemudian dinormalisasi ulang menggunakan norma L2 sesuai Persamaan (3) sehingga menghasilkan matriks profil terlatih berukuran $17 \times 8.332$ dengan panjang vektor seragam bernilai 1:

$$
\hat{\mathbf{v}}_p = \frac{\mathbf{v}_p}{\|\mathbf{v}_p\|_2} \quad (3)
$$

Saat pengguna memasukkan rencana judul tugas akhir, teks dibersihkan melalui modul pra-pemrosesan yang sama, ditransformasikan menjadi vektor kueri $\mathbf{q}$ bernorma L2, lalu dihitung kemiripannya terhadap seluruh 17 dosen menggunakan *Cosine Similarity* pada Persamaan (4):

$$
\text{sim}(\mathbf{q}, \hat{\mathbf{v}}_p) = \frac{\mathbf{q} \cdot \hat{\mathbf{v}}_p}{\|\mathbf{q}\|_2 \|\hat{\mathbf{v}}_p\|_2} \quad (4)
$$

Hasil perhitungan diurutkan menurun dan tiga dosen teratas dikembalikan beserta kata kunci kecocokan berdasar bobot kontribusi tertinggi pada irisan fitur kueri dan profil dosen.

## 3.5 Perancangan dan Integrasi Sistem Web SI-REKTA

Artefak model terlatih (berkas vectorizer.joblib dan matriks_tfidf_profil_dosen.npz dengan ukuran inti sekitar 154 KB, total sekitar 328 KB bersama berkas pendukung) diintegrasikan ke dalam arsitektur sistem pendukung keputusan berbasis web empat komponen seperti diperlihatkan pada Gambar 2.

![Diagram Arsitektur Empat Komponen SI-REKTA](report_assets/gambar_4_1_arsitektur_sirekta.png)  
*Gambar 2. Diagram Arsitektur Empat Komponen SI-REKTA.*

Antarmuka pengguna dibangun memakai React, TypeScript, Vite, dan Tailwind CSS dengan tujuh halaman aktif (Beranda, Pencarian Rekomendasi, Direktori Dosen, Profil Detail Dosen, Dokumen Pedoman TA, Riwayat Pencarian, dan Informasi Sistem). Layanan *backend* menggunakan FastAPI dan SQLAlchemy yang memuat artefak model satu kali saat server aktif untuk menjaga latensi inferensi pada kisaran milidetik di CPU standar.

Seluruh data akademik disimpan pada basis data relasional MySQL (sirekta_db) berstruktur *Third Normal Form* (3NF) berisi 10 tabel yang mengelola data 17 dosen, empat Kelompok Keahlian, 707 riwayat bimbingan, 610 publikasi, 136 kata kunci keahlian ringkasan, dan dokumen pedoman tugas akhir. Relasi antartabel basis data tersebut ditampilkan pada Gambar 3.

![Diagram Entity-Relationship Basis Data sirekta_db](report_assets/gambar_4_2_erd_sirekta_db.png)  
*Gambar 3. Diagram Entity-Relationship Basis Data sirekta_db.*

Untuk menjaga kualitas pengambilan keputusan pengguna, sistem menerapkan tiga aturan perlindungan antarmuka: validasi panjang masukan 6 sampai 30 kata agar kueri cukup informatif tanpa berlebih, aktivasi otomatis peringatan keyakinan rendah (*low confidence*) apabila skor kemiripan internal tertinggi di bawah ambang 0,05, serta kebijakan *Zero Score Exposure* yang menyembunyikan angka skor *Cosine Similarity* mentah dari layar pengguna dan menggantinya dengan peringkat #1 sampai #3, lencana sumber profil, serta daftar kata kunci kecocokan.

## 3.6 Protokol dan Metrik Evaluasi

Evaluasi kuantitatif dilakukan secara independen menggunakan pustaka pemeringkatan ranx [18] terhadap 113 judul tugas akhir uji dengan label relevansi (*Qrels*) berupa dosen pembimbing historis asli. Mengacu pada standar evaluasi sistem rekomendasi berbasis daftar peringkat [6], [10], metrik yang digunakan pada batas $K = 3$ adalah *Hit Rate@3* pada Persamaan (5), *Recall@3* pada Persamaan (6), *MRR@3* pada Persamaan (7), dan *Conditional MRR* pada Persamaan (8).

$$
\text{HR@}K = \frac{1}{|Q|} \sum_{q \in Q} \mathbb{I}\left(|R_q(K) \cap G_q| > 0\right) \quad (5)
$$

$$
\text{Recall@}K = \frac{1}{|Q|} \sum_{q \in Q} \frac{|R_q(K) \cap G_q|}{|G_q|} \quad (6)
$$

$$
\text{MRR@}K = \frac{1}{|Q|} \sum_{q \in Q} \text{RR}_q, \quad \text{RR}_q = \begin{cases} \dfrac{1}{\text{rank}_q} & \text{jika } \text{rank}_q \le K \\ 0 & \text{selainnya} \end{cases} \quad (7)
$$

$$
\text{Conditional MRR@}K = \frac{\text{MRR@}K}{\text{HR@}K} \quad (8)
$$

Akurasi klasifikasi dan *Precision@3* tidak digunakan karena setiap judul tugas akhir hanya memiliki satu atau dua dosen pembimbing asli, sehingga *Precision@3* pada judul berpembimbing tunggal secara matematis terkunci maksimal di 33,33% meskipun pembimbing yang tepat telah menempati peringkat pertama.

---

# 4. HASIL

## 4.1 Profil Korpus Latih 17 Dosen

Penggabungan 576 catatan bimbingan tugas akhir latih dan 610 publikasi ilmiah membentuk 1.186 dokumen latih yang mencakup seluruh 17 dosen tetap DSI lintas empat Kelompok Keahlian. Sebaran dokumen latih per Kelompok Keahlian dirangkum pada Tabel 7, sedangkan rincian proporsi dokumen tugas akhir dan publikasi per dosen divisualisasikan pada Gambar 4.

**Tabel 7. Ringkasan Sebaran Dokumen Latih per Kelompok Keahlian**

| Kelompok Keahlian (KK) | Jumlah Dosen | TA Latih | Publikasi | Total Dokumen Latih | Dosen Publikasi Saja |
|---|---:|---:|---:|---:|---:|
| Sistem Data (SD) | 5 | 117 | 104 | 221 | 2 |
| Rekayasa Data dan Business Intelligence (RD-BI) | 4 | 118 | 179 | 297 | 1 |
| Sistem Enterprise (SE) | 5 | 219 | 199 | 418 | 0 |
| Tata Kelola dan Infrastruktur TI (TK-ITI) | 3 | 122 | 128 | 250 | 0 |
| **Total DSI** | **17** | **576** | **610** | **1.186** | **3** |

![Distribusi Dokumen Training per 17 Dosen DSI](report_assets/distribusi_dokumen_dosen.png)  
*Gambar 4. Distribusi Dokumen Training per 17 Dosen DSI.*

Tabel 7 dan Gambar 4 memperlihatkan bahwa ketiga dosen berstatus publikasi saja tersebar pada KK Sistem Data (Hafzatin Nurlatifa, M.Eng. dengan 10 publikasi dan Nisa Dwi Angresti, M.Kom. dengan 8 publikasi) serta KK RD-BI (Febby Apri Wenando, M.Eng., Ph.D. dengan 48 publikasi). Jumlah fitur aktif bukan nol per profil dosen dalam ruang 8.332 dimensi berada pada rentang 124 hingga 2.171 fitur, sementara panjang vektor seluruh 17 profil telah disetarakan menjadi 1 melalui normalisasi L2.

## 4.2 Hasil Evaluasi Kuantitatif Peringkat Top-3

Pengujian independen menggunakan pustaka ranx terhadap 113 judul tugas akhir uji (131 relasi bimbingan: 95 judul berpembimbing tunggal dan 18 judul berpembimbing ganda) menghasilkan Hit Rate@3 sebesar 0,7965 (79,65%), Recall@3 sebesar 0,7522 (75,22%), MRR@3 sebesar 0,6136 (61,36%), serta Conditional MRR sebesar 0,7704. Rincian lengkap metrik dan distribusi posisi kemunculan pembimbing relevan pertama disajikan pada Tabel 8 dan Gambar 5.

**Tabel 8. Hasil Evaluasi Kuantitatif dan Distribusi Peringkat pada 113 Judul Uji**

| Indikator Evaluasi | Nilai / Jumlah | Proporsi | Keterangan Eksperimen |
|---|---:|---:|---|
| Hit Rate@3 | 0,7965 | 79,65% | 90 dari 113 judul uji menempatkan minimal 1 pembimbing asli di Top-3 |
| Recall@3 | 0,7522 | 75,22% | Rata-rata proporsi seluruh pembimbing relevan yang tertangkap di Top-3 |
| MRR@3 | 0,6136 | 61,36% | Kualitas posisi kemunculan pertama pembimbing relevan di Top-3 |
| Conditional MRR@3 | 0,7704 | 77,04% | Rata-rata kebalikan peringkat khusus pada 90 judul yang tepat sasaran |
| Peringkat #1 (Tepat Pertama) | 53 judul | 46,90% | Pembimbing relevan pertama langsung menempati kartu teratas |
| Peringkat #2 | 24 judul | 21,24% | Pembimbing relevan pertama muncul pada kartu kedua |
| Peringkat #3 | 13 judul | 11,50% | Pembimbing relevan pertama muncul pada kartu ketiga |
| Di Luar Top-3 (*Miss*) | 23 judul | 20,35% | Belum menempatkan pembimbing historis dalam 3 besar |
| Subkelompok 1 Pembimbing (95 judul) | 74 tepat / 21 meleset | 77,89% hit | Nilai HR@3 dan Recall@3 sama pada subkelompok ini |
| Subkelompok 2 Pembimbing (18 judul) | 6 dua-duanya, 10 satu, 2 meleset | 88,89% hit | 16 dari 18 judul menangkap minimal 1 pembimbing di Top-3 |

![Perbandingan Metrik Evaluasi Model SI-REKTA](report_assets/evaluasi_model_top3.png)  
*Gambar 5. Perbandingan Metrik Evaluasi Model SI-REKTA.*

Dari 90 judul uji yang berhasil masuk Top-3, sebanyak 77 judul (85,56%) langsung menempatkan pembimbing historisnya pada peringkat #1 atau #2, sedangkan 13 judul lainnya berada pada peringkat #3. Konsentrasi pada dua posisi teratas tersebut menjelaskan tingginya nilai Conditional MRR sebesar 0,7704.

## 4.3 Implementasi Antarmuka dan Pengujian Kualitatif Web

Seluruh tujuh halaman web SI-REKTA telah diimplementasikan dan diuji langsung menggunakan empat contoh judul masukan: tiga topik lintas bidang Sistem Informasi (Mobile GIS, Machine Learning, dan Enterprise Architecture TOGAF) serta satu judul di luar domain Sistem Informasi (pertanian cabai merah). Ringkasan hasil pengujian disajikan pada Tabel 9.

**Tabel 9. Hasil Pengujian Kualitatif Empat Kasus pada Antarmuka Web SI-REKTA**

| Kasus | Topik Judul Masukan | *Low Confidence* | Rekomendasi Top-3 dan Kata Kunci Kecocokan |
|---|---|---|---|
| 1 | Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat Berbasis Android | Tidak | #1 Prof. Surya Afnarius, Ph.D. (gis, mobile, wisata, mobile gis, gis wisata); #2 Husnil Kamil, M.T. (mobile, android, wisata); #3 Fajril Akbar, M.Sc. (gis, mobile, wisata, mobile gis) |
| 2 | Analisis Sentimen Opini Publik Mengenai Kebijakan Kampus Menggunakan Algoritma Machine Learning | Tidak | #1 Febby Apri Wenando, M.Eng., Ph.D. (learning, machine learning, algoritma, sentimen); #2 Ullya Mega Wahyuni, M.Kom. (learning, machine learning); #3 Hasdi Putra, M.T. (machine learning, algoritma, kebijakan) |
| 3 | Perancangan Enterprise Architecture Sistem Informasi Pelayanan Rumah Sakit Menggunakan TOGAF ADM | Tidak | #1 Adi Arga Arifnur, M.Kom. (rumah sakit, enterprise architecture, togaf); #2 Ricky Akbar, M.Kom. (enterprise, pelayanan, rumah sakit); #3 Dwi Welly Sukma Nirad, M.T. (rumah, rumah sakit, sakit) |
| 4 | Pengaruh Pemberian Pupuk Organik Cair Terhadap Pertumbuhan Tanaman Cabai Merah di Lahan Kering | Ya (Aktif) | Banner peringatan aktif (skor internal tertinggi 0,0452 < 0,05); kata cocok hanya berasal dari istilah umum kegiatan pengabdian (organik, tanaman, pupuk organik) |

Bukti visual pengujian Kasus 2 dan Kasus 4 pada antarmuka web ditampilkan pada Gambar 6 dan Gambar 7. Pada Gambar 6, Febby Apri Wenando, M.Eng., Ph.D. yang memiliki 0 riwayat bimbingan tugas akhir (ditandai lencana "Profil dari publikasi") menempati peringkat #1 berkat kecocokan bigram "machine learning" serta kata kunci "algoritma" dan "sentimen". Pada Gambar 7, sistem mengaktifkan peringatan kuning "Hasil Kurang Meyakinkan" secara otomatis karena skor internal tertinggi hanya 0,0452 (di bawah ambang batas 0,05) sambil tetap menjaga aturan *Zero Score Exposure*.

![Pengujian Kasus Machine Learning dengan Mitigasi Cold-Start](report_assets/gambar_5_3_kasus2_ml_coldstart.png)  
*Gambar 6. Pengujian Kasus Machine Learning dengan Mitigasi Cold-Start.*

![Peringatan Keyakinan Rendah pada Kueri di Luar Domain](report_assets/gambar_5_5_kasus4_low_confidence.png)  
*Gambar 7. Peringatan Keyakinan Rendah pada Kueri di Luar Domain.*

---

# 5. PEMBAHASAN

## 5.1 Interpretasi Performa dan Perbandingan Benchmark Literatur

Nilai Hit Rate@3 sebesar 79,65% menunjukkan bahwa 90 dari 113 judul uji berhasil menemukan sekurang-kurangnya satu dosen pembimbing asli pada tiga rekomendasi teratas. Apabila dibandingkan dengan pemilihan acak 3 dari 17 dosen yang hanya memberi peluang 17,65% untuk judul berpembimbing tunggal, capaian model SI-REKTA lebih dari empat kali lipat lebih terarah sebagai alat bantu penjajakan awal. Selisih eksak 4,43 poin persentase antara Hit Rate@3 (79,65%) dan Recall@3 (75,22%) bersumber dari 10 judul berpembimbing ganda yang baru menangkap satu dari dua pembimbingnya di Top-3; kesepuluh judul tersebut memperoleh skor 1,00 pada Hit Rate@3 tetapi 0,50 pada Recall@3 (selisih tepat $10 \times 0,5 / 113 = 4,43\%$).

Untuk membandingkan capaian tersebut dengan penelitian terdahulu, dilakukan tinjauan literatur sistematis (*Systematic Literature Review*) mengacu pada protokol PRISMA 2020 [19] terhadap 15 studi sistem rekomendasi berbasis pemeringkatan [2], [4], [12]–[16]. Sintesis rentang indikatif beserta posisi SI-REKTA dirangkum pada Tabel 10.

**Tabel 10. Perbandingan Capaian SI-REKTA terhadap Benchmark Literatur (SLR)**

| Metrik | Rentang Rendah | Rentang Cukup | Rentang Baik | Rentang Sangat Baik | Capaian SI-REKTA | Kategori Indikatif |
|---|---|---|---|---|---:|---|
| Hit Rate@3 | < 0,40 | 0,40-0,60 | 0,60-0,80 | > 0,80 | 0,7965 | Baik (batas atas) |
| Recall@3 | < 0,40 | 0,40-0,60 | 0,60-0,80 | > 0,80 | 0,7522 | Baik |
| MRR@3 | < 0,30 | 0,30-0,50 | 0,50-0,70 | > 0,70 | 0,6136 | Baik |

Seluruh ketiga metrik SI-REKTA masuk kategori indikatif "Baik", dengan Hit Rate@3 hanya terpaut 0,0035 dari kategori "Sangat Baik". Dibandingkan studi domain pencarian pakar dan rekomendasi akademik, MRR@3 sebesar 0,6136 berada di atas baseline TF-IDF (0,347) dan metode graf WISER (0,459) pada Cifariello et al. [2], melampaui MRR@5 sebesar 0,5378 pada Wang et al. [16], serta sebanding dengan baseline TF-IDF *Cosine* (0,6958) pada Bagheri et al. [4]. Pada kelengkapan rekomendasi, Recall@3 sebesar 0,7522 melampaui Recall@5 pada Jeong et al. [12] (0,4864-0,6736) dan Recall@25 pada Hadhiatma et al. [15] (0,359), walau berada di bawah Li et al. [14] (0,95-0,96) yang hanya memiliki satu item relevan per kueri. Mengikuti catatan metodologis Castells dan Moffat [10] serta Krichene dan Rendle [11], perbandingan ini tetap bersifat indikatif karena perbedaan jumlah kandidat (17 dosen di SI-REKTA dibanding ratusan hingga ribuan kandidat pada korpus terbuka), batas $K$, dan definisi relevansi.

## 5.2 Efektivitas Mitigasi Cold-Start dan Kebijakan Zero Score Exposure

Penggabungan 610 publikasi ilmiah bersama *mean pooling* dan normalisasi L2 mengatasi kendala *cold-start* secara nyata. Tanpa publikasi, ketiga dosen yang memiliki 0 catatan bimbingan tugas akhir akan memperoleh vektor nol dan tidak mungkin muncul pada daftar rekomendasi. Penyetaraan norma vektor menjadi 1 membuat dosen dengan 8 atau 48 publikasi memiliki peluang peringkat setara dengan dosen berdokumen 188 apabila istilah kueri cocok secara spesifik dengan publikasinya, sebagaimana terbukti pada Kasus 2 (Gambar 6).

Pada aspek antarmuka sistem pendukung keputusan, kebijakan *Zero Score Exposure* mencegah bias psikologis pengguna. Pada ruang 8.332 dimensi dengan teks kueri pendek 6 sampai 30 kata, nilai *Cosine Similarity* yang sudah sangat sesuai topik lazim berada di kisaran 0,15 hingga 0,35. Jika skor mentah ditampilkan sebagai persentase (misalnya "18%"), mahasiswa berisiko menganggap rekomendasi tersebut tidak akurat dan mengabaikan dosen yang sebenarnya tepat. Penyembunyian angka mentah, penyajian kata kunci kecocokan yang tertaut langsung ke halaman profil detail dosen, serta peringatan keyakinan rendah (ambang 0,05) mengarahkan mahasiswa menilai kesesuaian berdasarkan bukti rekam jejak akademik.

## 5.3 Analisis Kasus Gagal pada Data Uji

Sebanyak 23 dari 113 judul uji (20,35%) belum menempatkan pembimbing historisnya di Top-3. Pemeriksaan rinci terhadap 23 kasus tersebut mengidentifikasi dua pola kegagalan utama yang keduanya diuji langsung pada antarmuka pencarian SI-REKTA.

### 5.3.1 Pola Persaingan Topik Ramai di Batas Top-3

Pola pertama diwakili oleh judul uji *"Penerapan Business Intelligence Berbasis Dashboard Dengan Fitur Clustering Untuk Analisis dan Visualisasi Data Tingkat Publikasi Dosen di Politeknik Negeri Padang (PNP)"* dengan pembimbing historis Dwi Welly Sukma Nirad, M.T., sebagaimana ditampilkan pada Gambar 8.

![Pengujian Kasus Gagal 1 pada Topik Business Intelligence](report_assets/gambar_5_6_gagal1_bi_pnp.png)  
*Gambar 8. Pengujian Kasus Gagal 1 pada Topik Business Intelligence.*

Pada pengujian Gambar 8, pembimbing historis berada pada peringkat #4 dengan skor internal 0,1072, tergeser tipis oleh tiga dosen lain di bidang yang sama, yaitu Rahmatika Pratama Santi, M.T. (0,2982), Hasdi Putra, M.T. (0,1757), dan Ricky Akbar, M.Kom. (0,1620). Pergeseran ini terjadi karena di DSI terdapat lebih dari tiga dosen yang aktif membimbing topik *Business Intelligence* dan *dashboard*, sedangkan ketiga dosen di Top-3 memiliki kepadatan bobot TF-IDF lebih tinggi pada frasa "business intelligence", "dashboard", dan "clustering". Jika mahasiswa hanya berhenti pada tiga kartu rekomendasi untuk topik yang diminati banyak dosen, pembimbing kompeten di peringkat #4 atau #5 berisiko terlewat dan pengajuan usulan bimbingan dapat menumpuk pada segelintir dosen teratas. Pada versi aplikasi saat ini, mahasiswa dapat melengkapi pencarian melalui halaman Direktori Dosen dengan filter Kelompok Keahlian, sementara pada pengembangan berikutnya penambahan opsi tampilan Top-5 dan informasi kuota bimbingan dapat membantu pemerataan distribusi.

### 5.3.2 Pola Faktor Kontekstual Non-Teks di Luar Judul

Pola kedua diwakili oleh judul uji *"Pembangunan Sistem Informasi Pencatatan Disiplin Kegiatan Siswa pada Pondok Pesantren Modern Nurul Ikhlas Padang Panjang Berbasis Web"* dengan pembimbing historis Hasdi Putra, M.T., sebagaimana diperlihatkan pada Gambar 9.

![Pengujian Kasus Gagal 2 pada Topik Sistem Informasi Pesantren](report_assets/gambar_5_7_gagal2_pesantren_web.png)  
*Gambar 9. Pengujian Kasus Gagal 2 pada Topik Sistem Informasi Pesantren.*

Pada Gambar 9, pembimbing historis berada di peringkat #10 (skor internal 0,0245), sedangkan tiga posisi teratas ditempati oleh Husnil Kamil, M.T. (0,0688), Ricky Akbar, M.Kom. (0,0638), dan Haris Suryamen, M.Sc. (0,0509). Secara kata kunci, istilah "web", "pencatatan", "kegiatan", dan "siswa" memang paling dekat dengan rekam jejak ketiga dosen yang padat di pengembangan aplikasi web operasional, sementara korpus teks Hasdi Putra, M.T. didominasi topik *business intelligence*, *data*, dan *dashboard*. Perbedaan peringkat yang cukup jauh ini menunjukkan bahwa penetapan pembimbing di masa lalu juga dipengaruhi faktor kontekstual di luar teks judul, seperti kesesuaian latar belakang objek penelitian (institusi pendidikan Islam dan pondok pesantren), pertimbangan personal mahasiswa, maupun pemerataan beban bimbingan departemen yang tidak terekam pada vektor TF-IDF. Apabila hasil rekomendasi teks dianggap sebagai keputusan tunggal, faktor non-teks yang bernilai secara akademik dan sosial dapat terabaikan. Oleh karena itu, SI-REKTA diposisikan secara tegas sebagai alat bantu penjajakan awal, sedangkan penetapan resmi tetap melalui konsultasi mahasiswa bersama dosen dan komisi tugas akhir.

## 5.4 Keterbatasan Penelitian dan Implikasi Praktis

Selain dua pola kasus gagal di atas, terdapat beberapa keterbatasan teknis dan operasional yang perlu dicatat. Secara teknis, pencocokan berbasis kesamaan kata pada TF-IDF belum mengenali sinonim berbeda ejaan (seperti "pembelajaran mesin" terhadap "machine learning") maupun istilah baru di luar 8.332 fitur latih (*Out-of-Vocabulary*), dan ketiadaan koreksi salah ketik otomatis membuat kesalahan ejaan pada kata kunci utama dapat menurunkan ketepatan peringkat. Meskipun normalisasi L2 menyetarakan panjang vektor, dosen dengan 8 sampai 10 dokumen tetap memiliki cakupan kosakata lebih sempit (minimal 124 fitur aktif) dibandingkan dosen berdokumen banyak (hingga 2.171 fitur aktif), di samping kecenderungan istilah objek penelitian seperti "rumah sakit" pada Kasus 3 (Tabel 9) yang dapat mengalahkan bobot istilah metode. Secara operasional, sistem belum memantau kuota bimbingan, kesediaan dosen, maupun alur persetujuan resmi koordinator tugas akhir, serta korpus latih masih statis hingga diperbarui berkala.

Meskipun memiliki batasan tersebut, SI-REKTA memberi manfaat praktis langsung bagi ekosistem DSI: mahasiswa memperoleh pemetaan cepat terhadap rekam jejak terpadu 17 dosen dalam hitungan detik, dosen baru tanpa riwayat bimbingan memperoleh visibilitas adil melalui publikasinya, dan departemen memiliki fondasi modul pendukung keputusan ringan yang mudah dijalankan pada server standar.

---

# 6. KESIMPULAN

Penelitian ini telah membangun, mengevaluasi, dan mengintegrasikan SI-REKTA sebagai sistem pendukung keputusan berbasis web untuk rekomendasi pemilihan dosen pembimbing tugas akhir di Departemen Sistem Informasi Universitas Andalas. Menjawab tujuan pertama, pengumpulan, pembersihan, standardisasi 17 nama kanonik, pra-pemrosesan teks dengan *Hybrid Domain-Specific Academic Stopwords* tanpa *stemming*, dan integrasi data arsip tugas akhir serta publikasi ilmiah menghasilkan 1.317 dokumen bersih tanpa duplikasi (707 catatan bimbingan dari 593 judul unik dan 610 publikasi ilmiah) pada basis data relasional 10 tabel 3NF yang sekaligus mengatasi kendala *cold-start* bagi tiga dosen berstatus publikasi saja.

Menjawab tujuan kedua, model *Content-Based Filtering* berbasis TF-IDF N-Gram (1, 2), *sublinear TF*, *mean pooling*, normalisasi L2, dan *Cosine Similarity* yang dilatih pada 1.186 dokumen dengan pembagian data berkelompok bebas kebocoran data mencapai Hit Rate@3 sebesar 79,65% (90 dari 113 judul uji), Recall@3 sebesar 75,22%, dan MRR@3 sebesar 0,6136 (Conditional MRR sebesar 0,7704) pada evaluasi independen ranx. Seluruh metrik tersebut berada pada kategori indikatif "Baik" terhadap acuan benchmark literatur, dengan 77 dari 90 judul tepat menempatkan pembimbing aslinya pada peringkat #1 atau #2, sementara 23 kasus di luar Top-3 terutama dipicu oleh persaingan topik ramai di batas Top-3 dan faktor kontekstual non-teks di luar judul. Menjawab tujuan ketiga, model telah diintegrasikan ke dalam aplikasi web empat komponen (React, FastAPI, MySQL, dan artefak model ringan) dengan validasi masukan 6 sampai 30 kata, tampilan kata kunci kecocokan, peringatan keyakinan rendah, serta kebijakan *Zero Score Exposure*.

Kontribusi utama penelitian ini adalah pembuktian berbasis data atas penggabungan korpus tugas akhir dan publikasi ilmiah untuk memitigasi *cold-start* pada rasio ketimpangan dokumen 23,5 : 1, penerapan protokol pembagian data berkelompok anti-kebocoran pada judul berpembimbing ganda, serta implementasi utuh sistem pendukung keputusan akademik berbasis web disertai analisis kritis kasus gagal. Untuk pengembangan selanjutnya, disarankan empat langkah terukur: (1) mengembangkan pendekatan hibrida TF-IDF dengan model bahasa dwibahasa disertai koreksi ejaan otomatis dan kamus sinonim untuk menangani istilah *Out-of-Vocabulary*; (2) menambahkan mekanisme pembaruan data korpus setiap semester beserta pelatihan ulang model agar profil keahlian selalu mutakhir; (3) menyediakan opsi tampilan Top-5 pada halaman pencarian untuk topik yang diminati banyak dosen; serta (4) mengintegrasikan SI-REKTA sebagai modul resmi pada sistem informasi akademik DSI yang terhubung dengan kuota bimbingan dosen disertai evaluasi keberlanjutan (*sustainability*) bersama mahasiswa dan pengelola departemen.

---

# UCAPAN TERIMA KASIH

Penulis menyampaikan terima kasih kepada Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas atas keterbukaan arsip data tugas akhir dan daftar publikasi ilmiah dosen pada website resmi departemen, serta kepada dosen pengampu mata kuliah Machine Learning (DSI61133) atas bimbingan metodologis selama pengembangan sistem dan penyusunan artikel ini.

---

# DAFTAR PUSTAKA

[1] L. M. de Campos, J. M. Fernández-Luna, J. F. Huete, F. J. Ribadas-Pena, and N. Bolaños, "Information Retrieval and Machine Learning Methods for Academic Expert Finding," *Algorithms*, vol. 17, no. 2, Art. no. 51, Jan. 2024, doi: 10.3390/a17020051.

[2] P. Cifariello, P. Ferragina, and M. Ponza, "WISER: A semantic approach for expert finding in academia based on entity linking," *Information Systems*, vol. 82, pp. 1-16, May 2019, doi: 10.1016/j.is.2018.12.003.

[3] N. Sakib, R. B. Ahmad, M. Ahsan, M. A. Based, K. Haruna, J. Haider, and S. Gurusamy, "A Hybrid Personalized Scientific Paper Recommendation Approach Integrating Public Contextual Metadata," *IEEE Access*, vol. 9, pp. 83080-83091, Jun. 2021, doi: 10.1109/ACCESS.2021.3086964.

[4] F. Bagheri, D. Buscaldi, and D. R. Recupero, "Leveraging knowledge graphs and LLMs for content-based reviewer assignment," *Journal of Intelligent Information Systems*, vol. 64, no. 1, pp. 349-377, 2025, doi: 10.1007/s10844-025-01004-9.

[5] Y.-C. Fan, Y. Ji, J. Zhang, and A. Sun, "Our Model Achieves Excellent Performance on MovieLens: What Does It Mean?," *ACM Transactions on Information Systems*, vol. 42, no. 6, Art. no. 159, Nov. 2024, doi: 10.1145/3675163.

[6] E. Zangerle and C. Bauer, "Evaluating recommender systems: Survey and framework," *ACM Computing Surveys*, vol. 55, no. 8, Art. no. 170, Dec. 2022, doi: 10.1145/3556536.

[7] H. Jin, P. Zhang, H. Dong, M. Shao, and Y. Zhu, "Personalized Scholar Recommendation Based on Multi-Dimensional Features," *Applied Sciences*, vol. 11, no. 18, Art. no. 8664, Sep. 2021, doi: 10.3390/app11188664.

[8] G. Salton and C. Buckley, "Term-weighting approaches in automatic text retrieval," *Information Processing & Management*, vol. 24, no. 5, pp. 513-523, 1988, doi: 10.1016/0306-4573(88)90021-0.

[9] J. Zhu, B. G. Patra, H. Wu, and A. Yaseen, "A novel NIH research grant recommender using BERT," *PLoS ONE*, vol. 18, no. 1, Art. no. e0278636, Jan. 2023, doi: 10.1371/journal.pone.0278636.

[10] P. Castells and A. Moffat, "Offline recommender system evaluation: Challenges and new directions," *AI Magazine*, vol. 43, no. 2, pp. 225-238, Jun. 2022, doi: 10.1002/aaai.12051.

[11] W. Krichene and S. Rendle, "On sampled metrics for item recommendation," *Communications of the ACM*, vol. 65, no. 12, pp. 75-83, Dec. 2022, doi: 10.1145/3535335.

[12] C. Jeong, S. Jang, H. Shin, E. Park, and S. Choi, "A context-aware citation recommendation model with BERT and graph convolutional networks," *Scientometrics*, vol. 124, no. 3, pp. 1907-1922, Sep. 2020, doi: 10.1007/s11192-020-03561-y.

[13] W. Tang, T. Lu, D. Li, H. Gu, and N. Gu, "Hierarchical Attentional Factorization Machines for Expert Recommendation in Community Question Answering," *IEEE Access*, vol. 8, pp. 35331-35343, Feb. 2020, doi: 10.1109/ACCESS.2020.2974893.

[14] X. Li, A. Henriksson, M. Duneld, J. Nouri, and Y. Wu, "Evaluating Embeddings from Pre-Trained Language Models and Knowledge Graphs for Educational Content Recommendation," *Future Internet*, vol. 16, no. 1, Art. no. 12, Dec. 2023, doi: 10.3390/fi16010012.

[15] A. Hadhiatma, A. Azhari, and Y. Suyanto, "A Scientific Paper Recommendation Framework Based on Multi-Topic Communities and Modified PageRank," *IEEE Access*, vol. 11, pp. 25303-25317, Mar. 2023, doi: 10.1109/ACCESS.2023.3251189.

[16] W. W. Wang, T. Tang, F. Xia, Z. Gong, Z. Chen, and H. Liu, "Collaborative Filtering With Network Representation Learning for Citation Recommendation," *IEEE Transactions on Big Data*, vol. 8, no. 5, pp. 1233-1246, Oct. 2022, doi: 10.1109/TBDATA.2020.3034976.

[17] S. Studer et al., "Towards CRISP-ML(Q): A machine learning process model with quality assurance methodology," *Machine Learning and Knowledge Extraction*, vol. 3, no. 2, pp. 392-413, Apr. 2021, doi: 10.3390/make3020020.

[18] E. Bassani, "ranx: A Blazing-Fast Python Library for Ranking Evaluation and Comparison," in *Advances in Information Retrieval (ECIR 2022)*, Part II, Cham: Springer, 2022, pp. 259-264, doi: 10.1007/978-3-030-99739-7_30.

[19] M. J. Page et al., "The PRISMA 2020 statement: an updated guideline for reporting systematic reviews," *BMJ*, vol. 372, Art. no. n71, Mar. 2021, doi: 10.1136/bmj.n71.

---

# NOMENKLATUR

$w_{d,t}$ : bobot TF-IDF sublinear untuk istilah $t$ pada dokumen latih $d$  
$\text{tf}_{d,t}$ : frekuensi kemunculan istilah $t$ pada dokumen $d$  
$N$ : jumlah total dokumen pada subset latih ($N = 1.186$)  
$\text{df}_t$ : jumlah dokumen latih yang memuat istilah $t$  
$D_p$ : himpunan dokumen latih milik dosen $p$  
$\mathbf{x}_d$ : vektor TF-IDF bernorma L2 untuk dokumen latih $d$  
$\mathbf{v}_p$ : vektor profil mentah dosen $p$ hasil *mean pooling*  
$\hat{\mathbf{v}}_p$ : vektor profil dosen $p$ setelah normalisasi L2  
$\mathbf{q}$ : vektor TF-IDF bernorma L2 dari kueri rencana judul mahasiswa  
$\text{sim}(\mathbf{q}, \hat{\mathbf{v}}_p)$ : skor kemiripan kosinus (*Cosine Similarity*) antara kueri $\mathbf{q}$ dan profil dosen $p$  
$Q$ : himpunan seluruh kueri judul tugas akhir uji ($|Q| = 113$)  
$K$ : batas jumlah rekomendasi teratas yang dievaluasi ($K = 3$)  
$R_q(K)$ : himpunan $K$ dosen teratas yang direkomendasikan sistem untuk kueri $q$  
$G_q$ : himpunan dosen pembimbing historis asli (*ground truth*) pada kueri $q$  
$\mathbb{I}(\cdot)$ : fungsi indikator yang bernilai 1 jika kondisi terpenuhi dan 0 jika tidak  
$\text{rank}_q$ : posisi peringkat kemunculan pertama dosen relevan pada kueri $q$  
$\text{RR}_q$ : nilai kebalikan peringkat (*Reciprocal Rank*) untuk kueri $q$

---

# BIODATA PENULIS

**Fuadi Dhiyaulhaq** adalah mahasiswa program sarjana pada Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas (NIM 2411522001). Minat riset dan pengembangannya meliputi rekayasa basis data relasional, pengembangan layanan *backend*, sistem pendukung keputusan berbasis data, dan penerapan pembelajaran mesin pada sistem informasi akademik.

**Farrel Ghufran Rahman** adalah mahasiswa program sarjana pada Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas (NIM 2411521009). Minat riset dan pengembangannya meliputi evaluasi model temu kembali informasi, perancangan antarmuka web modern, pengalaman pengguna, dan integrasi aplikasi sistem informasi.

**Rafa Gian Atthari** adalah mahasiswa program sarjana pada Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas (NIM 2411522014). Minat riset dan pengembangannya meliputi pra-pemrosesan teks bahasa Indonesia, penambangan teks (*text mining*), pengembangan model pembelajaran mesin, dan perancangan arsitektur sistem informasi.
