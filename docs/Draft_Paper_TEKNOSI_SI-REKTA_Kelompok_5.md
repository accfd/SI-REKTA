# Sistem Pendukung Keputusan Rekomendasi Pembimbing Tugas Akhir Berbasis TF-IDF dan Cosine Similarity untuk Mengatasi Cold-Start

Fuadi Dhiyaulhaq a,\*, Farrel Ghufran Rahman a, Rafa Gian Atthari a

a Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas, Padang, Indonesia

---

**Informasi Artikel**  
Sejarah Artikel: Diterima Redaksi: 00 Desember 2026 | Revisi Akhir: 00 Desember 2026 | Diterbitkan Online: 00 Desember 2026

**Kata Kunci:** Decision Support System, Sistem Rekomendasi Pembimbing, Content-Based Filtering, TF-IDF N-Gram, Cosine Similarity, Cold-Start

**Korespondensi**  
E-mail: fuadidhiyaulhaq@student.unand.ac.id\*

---

## ABSTRACT

Selecting an appropriate thesis supervisor requires aligning a student's proposed research topic with a lecturer's academic track record. Although thesis archives and lecturer publication lists at the Department of Information Systems, Universitas Andalas are publicly accessible on the departmental website, they are not structured as an automated matching tool. Consequently, final-year students often choose supervisors based on personal assumptions or peer recommendations, while newly appointed lecturers with zero thesis supervision history face a severe cold-start barrier. This study develops and evaluates SI-REKTA, a web-based decision support system for initial thesis supervisor recommendation powered by text mining. The corpus integrates 707 supervision records (from 593 unique thesis titles) and 610 scientific publications across 17 permanent lecturers into 1,317 deduplicated documents processed with hybrid domain-specific academic stopwords without stemming. A group-aware split (20% test ratio, random state 42) prevents data leakage across co-supervised titles, yielding 1,186 training rows and 113 independent test queries. Lecturer profiles are constructed using TF-IDF N-Gram (1,2) with sublinear term frequency, mean pooling, and L2 normalization across 8,332 features, then ranked via Cosine Similarity. Independent ranking evaluation using ranx achieves a Hit Rate@3 of 79.65% (90 of 113 queries), Recall@3 of 75.22%, and MRR@3 of 0.6136 (Conditional MRR of 0.7704), placing all metrics within the indicative "Good" benchmark range. Integrated into a four-component web architecture with low-confidence alerts and Zero Score Exposure, SI-REKTA mitigates cold-start bias for publication-only lecturers and provides transparent early decision support.

## ABSTRAK

Pemilihan dosen pembimbing tugas akhir memerlukan kesesuaian antara rencana topik penelitian mahasiswa dan rekam jejak akademik dosen. Meskipun arsip tugas akhir dan daftar publikasi 17 dosen tetap Departemen Sistem Informasi Universitas Andalas tersedia terbuka pada website resmi departemen, informasi tersebut belum terpetakan sebagai alat pencocokan topik otomatis. Akibatnya, mahasiswa tingkat akhir kerap menentukan calon pembimbing berdasarkan perkiraan pribadi atau rekomendasi teman, sementara dosen baru tanpa riwayat bimbingan tugas akhir mengalami hambatan cold-start. Penelitian ini merancang, mengembangkan, dan mengevaluasi SI-REKTA, yaitu sistem pendukung keputusan berbasis web untuk rekomendasi awal calon pembimbing tugas akhir dengan dukungan penambangan teks. Korpus penelitian menggabungkan 707 catatan bimbingan (dari 593 judul tugas akhir unik) dan 610 publikasi ilmiah menjadi 1.317 dokumen bersih tanpa duplikasi menggunakan daftar stopword akademik hibrida tanpa stemming. Pembagian data berkelompok (proporsi uji 20%, random state 42) mencegah kebocoran data pada judul berpembimbing ganda, menghasilkan 1.186 dokumen latih dan 113 kueri judul uji independen. Profil keahlian 17 dosen dibangun menggunakan TF-IDF N-Gram (1, 2) dengan sublinear TF, mean pooling, dan normalisasi L2 pada 8.332 fitur, lalu diperingkat melalui Cosine Similarity. Pengujian independen dengan pustaka ranx menghasilkan Hit Rate@3 sebesar 79,65% (90 dari 113 judul uji), Recall@3 sebesar 75,22%, dan MRR@3 sebesar 0,6136 (Conditional MRR sebesar 0,7704), sehingga seluruh metrik berada pada kategori indikatif Baik terhadap acuan literatur. Terintegrasi dalam aplikasi web empat komponen dengan peringatan keyakinan rendah dan kebijakan Zero Score Exposure, SI-REKTA mengatasi kendala cold-start dosen berstatus publikasi saja sekaligus mendukung penjajakan awal pembimbing secara transparan.

---

# PENDAHULUAN

Penentuan dosen pembimbing tugas akhir memengaruhi arah metodologis, ketajaman perumusan masalah, dan kelancaran penyelesaian studi mahasiswa tingkat akhir. Pada Departemen Sistem Informasi (DSI), Fakultas Teknologi Informasi, Universitas Andalas, data rekam jejak akademik 17 dosen tetap sebenarnya telah tersedia secara terbuka pada website resmi departemen dalam bentuk arsip judul tugas akhir dan halaman profil publikasi masing-masing dosen. Namun, seluruh informasi tersebut masih tersaji sebagai daftar teks terpisah dan belum terhubung ke dalam suatu sistem pendukung keputusan (*Decision Support System*) yang mampu mencocokkan rencana judul mahasiswa dengan bidang keahlian dosen secara otomatis. Karena menelusuri ratusan judul tugas akhir dan publikasi dari 17 halaman dosen secara manual menyita waktu, pada praktiknya banyak mahasiswa mengajukan calon pembimbing berdasarkan perkiraan pribadi, kedekatan di kelas, atau rekomendasi teman.

Analisis awal terhadap data historis DSI memperlihatkan dua tantangan struktural yang memperumit pencocokan berbasis data. Pertama, terdapat kondisi *cold-start* yang nyata: tiga dari 17 dosen tetap belum memiliki riwayat bimbingan tugas akhir sama sekali (0 judul bimbingan), padahal ketiganya aktif menerbitkan publikasi ilmiah (antara 8 hingga 48 artikel). Jika pemetaan keahlian hanya bertumpu pada arsip bimbingan tugas akhir, dosen baru akan terus tersisih dari daftar rekomendasi. Kedua, distribusi jumlah riwayat bimbingan antar dosen sangat timpang, berkisar dari 1 hingga 132 judul bimbingan per dosen (rasio ketimpangan dokumen latih mencapai 23,5 : 1 antara dosen berdokumen terbanyak dan tersedikit), sementara 610 publikasi ilmiah tersebar lintas empat Kelompok Keahlian, yaitu Sistem Data (SD), Rekayasa Data dan Business Intelligence (RD-BI), Sistem Enterprise (SE), serta Tata Kelola dan Infrastruktur Teknologi Informasi (TK-ITI). Kondisi ini menuntut rancangan sistem pendukung keputusan berbasis penambangan teks (*text mining*) yang tetap adil bagi dosen berdokumen sedikit dan mudah dioperasikan mahasiswa.

## Tinjauan Pustaka dan Posisi Penelitian

Pencocokan topik penelitian dengan kepakaran akademisi telah banyak dikaji pada ranah temu kembali informasi (*Information Retrieval*) dan sistem rekomendasi akademik. Penelitian oleh de Campos et al. [1] membandingkan metode temu kembali informasi dan klasifikasi pembelajaran mesin pada pencarian pakar akademik dengan dataset PMSC-UGR dan CORD-19; temuannya menunjukkan bahwa pendekatan temu kembali informasi berbasis profil teks cenderung lebih stabil dan sesuai dibanding klasifikasi diskrit ketika jumlah kandidat pakar banyak dan sebaran dokumen tidak seimbang. Sebelumnya, Cifariello et al. [2] mengembangkan sistem WISER yang memadukan BM25, penautan entitas (*entity linking*), dan graf pengetahuan pada 977 pakar akademik, menghasilkan MRR sebesar 0,459 dibandingkan 0,437 untuk BM25 dan 0,347 untuk TF-IDF dasar.

Upaya lain memanfaatkan fitur multidimensi dan metadata publik untuk memperkaya profil akademisi. Jin et al. [3] mengusulkan kerangka Mul-RSR yang menggabungkan representasi teks Doc2Vec, jejaring sosial ko-penulisan, dan indikator akademik melalui arsitektur *Multi-Layer Perceptron* dan mekanisme *attention* pada data ResearchGate. Sementara itu, Sakib et al. [4] membahas secara khusus hambatan *cold-start* pada rekomendasi literatur ilmiah dan membuktikan bahwa integrasi metadata kontekstual publik dalam pendekatan hibrida mampu meningkatkan ketepatan rekomendasi tanpa terhalang data tertutup. Pada tugas penugasan penelaah (*reviewer assignment*) yang strukturnya sangat dekat dengan pemilihan pembimbing karena melibatkan pencocokan naskah terhadap tiga pakar relevan, Bagheri et al. [5] menggabungkan graf pengetahuan, model bahasa besar (*Large Language Models*), dan kemiripan *Cosine-Jaccard* pada 663 makalah dan 524 penelaah; studi tersebut memperoleh MRR terbaik sebesar 0,7857, sementara metode pembanding TF-IDF *Cosine* sudah mencapai MRR sebesar 0,6958 dengan kompleksitas jauh lebih ringan.

Perbandingan antara model bahasa pralatih (*transformer*) dan pembobotan leksikal juga menjadi perhatian utama literatur mutakhir. Zhu et al. [6] menerapkan BERT pada rekomendasi hibah penelitian NIH dan melaporkan peningkatan Recall@1 menjadi 0,81 dibandingkan 0,69 pada TF-IDF, sedangkan Jeong et al. [7] mengombinasikan BERT dengan *Graph Convolutional Networks* untuk rekomendasi sitasi dengan capaian Recall@5 sebesar 0,6736 pada dataset AAN dan 0,4864 pada FullTextPeerRead. Pada konten pendidikan digital, Li et al. [8] mengevaluasi *embedding* model bahasa pralatih dan graf pengetahuan dengan hasil Recall@3 sebesar 0,95 sampai 0,96 pada skenario satu item relevan per kueri. Di sisi lain, Tang et al. [9] meneliti rekomendasi pakar dengan jumlah kandidat terbatas (sekitar 15 kandidat per kueri) menggunakan *Factorization Machines* dan metrik Hit@K serta MRR, sedangkan Hadhiatma et al. [10] dan Wang et al. [11] mengevaluasi rekomendasi makalah ilmiah berskala besar pada dataset DBLP dengan capaian MRR@5 sebesar 0,5378 [11] dan Recall@25 sebesar 0,359 [10].

Dari sisi metodologi pengujian, Zangerle dan Bauer [12] serta Castells dan Moffat [13] menegaskan bahwa metrik evaluasi sistem rekomendasi harus disesuaikan dengan tugas pemeringkatan, bukan akurasi klasifikasi tunggal. Fan et al. [14] lebih lanjut mengingatkan bahwa protokol pembagian data yang kurang cermat dapat menimbulkan kebocoran informasi (*data leakage*) dan angka evaluasi yang tidak realistis pada kondisi nyata. Sintesis perbandingan delapan studi terdahulu beserta posisi penelitian SI-REKTA dirangkum pada Tabel 1.

**Tabel 1. Perbandingan Sintesis Penelitian Terdahulu dan Posisi Penelitian SI-REKTA**

| Penulis dan Tahun | Pendekatan dan Sumber Data | Metrik Utama | Celah dan Keterbatasan |
|---|---|---|---|
| Cifariello et al. (2019) [2] | BM25, *entity linking*, dan graf pada 977 pakar (publikasi) | MRR (0,459; TF-IDF 0,347) | Hanya memakai satu sumber publikasi; belum diuji pada bimbingan TA dwibahasa |
| Jeong et al. (2020) [7] | BERT dan GCN pada dataset AAN dan FullTextPeerRead | Recall@5 (0,486-0,674) | Memerlukan sumber daya komputasi tinggi dan kurang transparan per kata kunci |
| Tang et al. (2020) [9] | *Attentional Factorization Machines* (~15 kandidat/kueri) | Hit@K, MRR | Domain tanya-jawab komunitas, tidak menangani *cold-start* dosen baru |
| Sakib et al. (2021) [4] | Hibrida CBF-CF dengan metadata publik pada CiteSeer | Precision, Recall, MRR | Fokus pada rekomendasi makalah, belum diintegrasikan ke sistem web keputusan |
| Zhu et al. (2023) [6] | BERT vs TF-IDF pada rekomendasi hibah NIH | Recall@1, MRR | Memerlukan korpus besar berbahasa Inggris dan GPU untuk inferensi |
| Li et al. (2023) [8] | *Pre-trained LM* dan graf pada konten pendidikan | Recall@3 (0,95-0,96), MRR | Skenario satu label relevan per kueri; belum menangani multi-pembimbing |
| de Campos et al. (2024) [1] | Perbandingan IR vs klasifikasi ML pada PMSC-UGR dan CORD-19 | P@K, MAP, MRR | Fokus evaluasi *offline*, belum disertai antarmuka pendukung keputusan |
| Bagheri et al. (2025) [5] | Graf pengetahuan, LLM, dan *Cosine-Jaccard* (524 penelaah) | MRR (0,786; TF-IDF 0,696) | Arsitektur berat untuk skala departemen; belum membedah kasus gagal web |
| **SI-REKTA (Penelitian Ini)** | **TF-IDF N-Gram (1, 2), *mean pooling*, L2, *Cosine* pada korpus gabungan TA + publikasi (17 dosen)** | **HR@3, Recall@3, MRR@3, *Conditional MRR*** | **Mengatasi *cold-start*, split *group-aware* anti-kebocoran, integrasi web DSS + audit kasus gagal** |

Berdasarkan sintesis pada Tabel 1, teridentifikasi tiga celah penelitian (*research gap*) yang menjadi pijakan penelitian ini. Pertama, sebagian besar studi pencarian pakar dan rekomendasi pembimbing masih bergantung pada satu sumber data saja (hanya publikasi atau hanya riwayat bimbingan), sehingga belum menuntaskan masalah *cold-start* pada dosen baru di lingkungan departemen dengan rasio ketimpangan dokumen tinggi. Kedua, pada dataset tugas akhir Indonesia yang bersifat dwibahasa (*code-mixing* Indonesia dan istilah teknis Inggris) dan memuat judul berpembimbing ganda, pembagian data acak biasa rentan menimbulkan kebocoran data, sementara penggunaan *stemming* maupun daftar *stopword* generik berisiko merusak istilah teknis dan akronim Sistem Informasi. Ketiga, masih sedikit penelitian yang tidak hanya berhenti pada pengujian model di buku catatan eksperimen, melainkan menuntaskan integrasi model ke dalam sistem pendukung keputusan berbasis web dengan kebijakan keterbacaan antarmuka (*Zero Score Exposure* dan peringatan keyakinan rendah) sekaligus membedah kasus gagalnya secara kritis.

Sejalan dengan celah tersebut, penelitian ini menetapkan tiga tujuan utama: (1) mengumpulkan, membersihkan, dan mengintegrasikan data riwayat bimbingan tugas akhir serta publikasi ilmiah 17 dosen tetap DSI ke dalam korpus dan basis data terpadu yang mengatasi kendala *cold-start* dosen baru; (2) merancang dan mengevaluasi model rekomendasi berbasis TF-IDF N-Gram (1, 2) dan *Cosine Similarity* menggunakan pembagian data berkelompok bebas kebocoran data serta metrik pemeringkatan Top-3 (Hit Rate@3, Recall@3, dan MRR@3); serta (3) mengintegrasikan model ke dalam sistem pendukung keputusan berbasis web SI-REKTA yang transparan melalui tampilan kata kunci kecocokan, peringatan keyakinan rendah, dan *Zero Score Exposure*, lalu mengkaji performa dan kasus gagalnya secara mendalam.

---

# METODE

Pengembangan SI-REKTA mengikuti alur 12 tahapan proyek pembelajaran mesin yang selaras dengan siklus CRISP-ML(Q) [15], mencakup empat fase berurutan: analisis kebutuhan dan persiapan data, pemodelan dan evaluasi, perancangan basis data dan integrasi sistem web, serta pengujian antarmuka pengguna. Seluruh rangkaian tahapan tersebut diperlihatkan pada Gambar 1.

![Alur Tahapan Pengembangan Proyek SI-REKTA](report_assets/gambar_3_1_alur_12_tahapan.png)  
*Gambar 1. Alur Tahapan Pengembangan Proyek SI-REKTA.*

## Sumber Data dan Pra-pemrosesan

Data penelitian dihimpun langsung dari dua sumber terbuka pada website resmi Departemen Sistem Informasi Universitas Andalas, yaitu arsip riwayat bimbingan tugas akhir dan daftar publikasi ilmiah 17 dosen tetap. Pada data mentah tugas akhir, tercatat 625 baris awal. Tahap pembersihan data (*Data Cleaning*) menghapus 2 baris kosong dan memisahkan kolom pembimbing yang memuat lebih dari satu dosen (*exploding* multi-pembimbing), menghasilkan 623 baris valid yang memuat 593 judul tugas akhir unik dan 707 catatan relasi bimbingan (setelah menyaring 31 baris dosen luar DSI atau non-aktif agar hanya mencakup 17 dosen tetap). Sementara itu, pada data mentah publikasi ilmiah yang berisi 614 baris awal, pembersihan nilai kosong dan duplikasi menyisakan 610 judul publikasi valid yang tersebar pada empat Kelompok Keahlian.

Tahap kedua adalah penyeragaman data (*Data Standardization*) untuk memetakan variasi penulisan nama, singkatan, dan gelar akademik dosen pada kedua sumber ke dalam 17 nama baku kanonik agar tidak terjadi pemecahan profil untuk orang yang sama. Tahap ketiga adalah pra-pemrosesan teks (*Text Preprocessing*) yang menerapkan penyeragaman huruf kecil (*case folding*), penghapusan tanda baca dan angka berdiri sendiri, normalisasi spasi, serta penyaringan menggunakan daftar *Hybrid Domain-Specific Academic Stopwords*. Daftar penyaring ini memadukan *stopword* umum bahasa Indonesia dan Inggris dengan kata generik struktur judul skripsi yang tidak membedakan kepakaran (seperti "pembangunan", "perancangan", "implementasi", "aplikasi", "sistem", "informasi", "berbasis", "studi", "kasus", dan nama lokasi administratif umum).

Pada tahap pra-pemrosesan teks, proses *stemming* secara sengaja tidak diterapkan. Judul tugas akhir dan publikasi bidang Sistem Informasi banyak mencampurkan istilah teknis bahasa Inggris, akronim, dan kata serapan (*code-mixing*) seperti "enterprise architecture", "clustering", "machine learning", "mobile gis", "togaf", dan "cobit". Penerapan algoritma *stemming* bahasa Indonesia pada teks dwibahasa berisiko memotong imbuhan istilah teknis secara keliru (misalnya mengubah kata serapan menjadi bentuk dasar yang kehilangan makna domain) dan menurunkan ketepatan pencocokan frasa bigram. Tahap keempat adalah integrasi data (*Data Integration*) yang menggabungkan kedua tabel bersih ke dalam empat kolom seragam (nama dosen, judul dokumen, jenis dokumen, dan teks dokumen bersih) serta memeriksa duplikasi komposit. Hasil integrasi membentuk tepat 1.317 baris dokumen bersih dengan 0 duplikasi. Ringkasan statistik dataset dari kondisi mentah hingga terintegrasi disajikan pada Tabel 2.

**Tabel 2. Ringkasan Statistik Dataset SI-REKTA**

| Sumber Data | Baris Awal | Baris Valid | Dokumen Terintegrasi | Keterangan |
|---|---:|---:|---:|---|
| Riwayat Tugas Akhir | 625 | 623 | 707 catatan bimbingan | Berasal dari 593 judul TA unik (pembimbing tunggal dan ganda) |
| Publikasi Ilmiah Dosen | 614 | 610 | 610 judul publikasi | Mencakup seluruh 17 dosen pada 4 Kelompok Keahlian (SD, RD-BI, SE, TK-ITI) |
| **Total Korpus Terpadu** | **1.239** | **1.233** | **1.317 baris bersih** | **0 nilai kosong, 0 duplikasi, 3 dosen berstatus publikasi saja** |

## Pembagian Data Berkelompok (Group-Aware Split)

Protokol pembagian data latih (*training*) dan data uji (*testing*) dirancang khusus untuk menghindari dua sumber kebocoran data (*data leakage*) yang kerap terjadi pada sistem rekomendasi akademik [14]. Pertama, karena satu judul tugas akhir dapat dibimbing oleh dua dosen sekaligus, pemisahan acak per baris berisiko menempatkan pasangan pembimbing pertama di data latih dan pembimbing kedua di data uji untuk judul yang sama persis. Kedua, terdapat 31 judul tugas akhir yang teks bersihnya identik dengan judul artikel publikasi ilmiah dosen pembimbingnya.

Untuk mengatasi kedua risiko tersebut, pembagian data dilakukan secara berkelompok (*group-aware split*) berbasis identitas judul bersih dengan proporsi uji target 20% dan nilai acak tetap (*random state*) 42. Seluruh 610 publikasi ilmiah dipertahankan 100% pada subset latih sebagai pengetahuan profil riset dosen. Dari 593 judul tugas akhir unik, 31 judul yang identik dengan publikasi dikunci di subset latih, sehingga menyisakan 562 kandidat judul tugas akhir yang diacak secara deterministik untuk mengambil 113 judul uji (20,11% dari kandidat) yang mencakup 131 relasi bimbingan (95 judul berpembimbing tunggal dan 18 judul berpembimbing ganda). Validasi otomatis memastikan tepat 0 irisan judul identik antara 1.186 baris data latih dan 131 baris data uji. Rekonsiliasi pembagian data disajikan pada Tabel 3.

**Tabel 3. Rekonsiliasi Pembagian Data Training dan Testing**

| Subset Data | Judul TA Unik | Relasi Bimbingan TA | Publikasi Ilmiah | Total Baris Matriks |
|---|---:|---:|---:|---:|
| Data Latih (*Training*) | 480 | 576 | 610 | 1.186 |
| Data Uji (*Testing*) | 113 | 131 | 0 | 131 |
| **Total Terintegrasi** | **593** | **707** | **610** | **1.317 (0 irisan judul)** |

## Pemodelan TF-IDF N-Gram dan Profil Dosen

Penetapan pendekatan pemodelan mempertimbangkan empat karakteristik utama masalah: ukuran korpus yang relatif ringkas (1.186 dokumen latih), ketimpangan jumlah dokumen antar dosen hingga 23,5 : 1, teks judul pendek dwibahasa kaya akronim teknis, serta kebutuhan keterjelasan kata kunci bagi pengguna sistem pendukung keputusan. Pendekatan klasifikasi terawasi (*Multinomial Naive Bayes* dan SVM) kurang sesuai karena peluang awal kelas cenderung memihak dosen senior yang memiliki 125 sampai 188 dokumen latih dibandingkan dosen baru dengan 8 sampai 10 dokumen, sejalan dengan temuan de Campos et al. [1] bahwa metode temu kembali informasi lebih tahan terhadap ketimpangan profil pakar. Sementara itu, model *transformer* seperti IndoBERT berisiko memecah akronim teknis Inggris melalui tokenisasi sub-kata, sedangkan *Sentence-BERT* menghasilkan vektor padat 768 dimensi yang sulit diterjemahkan menjadi daftar kata kunci kecocokan bagi mahasiswa serta membutuhkan sumber daya komputasi tinggi tanpa GPU.

Oleh karena itu, SI-REKTA menggunakan model ruang vektor (*Vector Space Model*) berbasis TF-IDF N-Gram (1, 2) yang dipadukan dengan *mean pooling*, normalisasi L2, dan *Cosine Similarity* [16]. Pelatihan *TfidfVectorizer* dilakukan pada 1.186 dokumen latih (bukan pada teks gabungan 17 profil) agar bobot keunikan kata (*Inverse Document Frequency*) mencerminkan sebaran istilah lintas dokumen, sehingga menghasilkan tepat 8.332 fitur yang terdiri atas 2.776 unigram dan 5.556 bigram. Rincian konfigurasi *hyperparameter* disajikan pada Tabel 4.

**Tabel 4. Konfigurasi Hyperparameter TfidfVectorizer SI-REKTA**

| Parameter | Nilai | Keterangan Teknis |
|---|---|---|
| lowercase | True | Menyeragamkan seluruh karakter ke huruf kecil sebelum tokenisasi |
| ngram_range | (1, 2) | Mengekstrak 2.776 kata tunggal (unigram) dan 5.556 frasa dua kata (bigram) |
| min_df | 1 | Mempertahankan istilah unik minimal 1 kemunculan bagi dosen berdokumen sedikit |
| max_df | 1.0 | Tidak memangkas batas atas karena *stopword* akademik sudah disaring sebelumnya |
| sublinear_tf | True | Meredam dominasi pengulangan kata dalam satu judul dengan skala logaritmik |
| smooth_idf | True | Mencegah pembagian nol dan menghaluskan bobot istilah langka |
| norm | "l2" | Menyamakan panjang vektor dokumen dan profil dosen ke norma satuan 1 |

Secara matematis, bobot TF-IDF sublinear untuk istilah $t$ pada dokumen latih $d$ dalam koleksi $N = 1.186$ dokumen dihitung melalui Persamaan (1):

$$
w_{d,t} = \left(1 + \ln(\text{tf}_{d,t})\right) \times \left(\ln\left(\frac{1 + N}{1 + \text{df}_t}\right) + 1\right) \quad (1)
$$

Setiap vektor dokumen kemudian dinormalisasi L2. Selanjutnya, vektor profil mentah untuk dosen $p$ dibentuk sebagai rata-rata vektor seluruh dokumen latih milik dosen tersebut (*mean pooling*) pada himpunan $D_p$ sesuai Persamaan (2):

$$
\mathbf{v}_p = \frac{1}{|D_p|} \sum_{d \in D_p} \mathbf{x}_d \quad (2)
$$

Agar dosen dengan 8 dokumen memiliki peluang peringkat setara dengan dosen berdokumen 188, vektor profil $\mathbf{v}_p$ dinormalisasi ulang dengan norma L2 sesuai Persamaan (3), membentuk matriks profil terlatih berukuran $17 \times 8.332$:

$$
\hat{\mathbf{v}}_p = \frac{\mathbf{v}_p}{\|\mathbf{v}_p\|_2} \quad (3)
$$

Ketika mahasiswa memasukkan rencana judul tugas akhir, teks dibersihkan melalui modul pra-pemrosesan yang sama, ditransformasikan menjadi vektor kueri $\mathbf{q}$ bernorma L2, dan dihitung kemiripannya terhadap seluruh 17 profil dosen menggunakan *Cosine Similarity* pada Persamaan (4):

$$
\text{sim}(\mathbf{q}, \hat{\mathbf{v}}_p) = \frac{\mathbf{q} \cdot \hat{\mathbf{v}}_p}{\|\mathbf{q}\|_2 \|\hat{\mathbf{v}}_p\|_2} \quad (4)
$$

Seluruh 17 dosen diurutkan secara menurun berdasarkan nilai kemiripan tersebut dan tiga dosen teratas (Top-3) dikembalikan sebagai rekomendasi utama bersama daftar kata kunci dengan kontribusi bobot tertinggi pada irisan fitur kueri dan profil dosen.

## Integrasi Sistem Pendukung Keputusan Web

Agar model pemeringkatan dapat dimanfaatkan langsung oleh mahasiswa dan departemen, artefak model (vectorizer.joblib dan matriks_tfidf_profil_dosen.npz, berukuran total sekitar 154 KB untuk inti inferensi) diintegrasikan ke dalam arsitektur sistem pendukung keputusan berbasis web empat komponen sebagaimana ditunjukkan pada Gambar 2.

![Diagram Arsitektur Empat Komponen SI-REKTA](report_assets/gambar_4_1_arsitektur_sirekta.png)  
*Gambar 2. Diagram Arsitektur Empat Komponen SI-REKTA.*

Lapisan antarmuka dibangun menggunakan React, TypeScript, Vite, dan Tailwind CSS dengan tujuh halaman aktif (Beranda, Pencarian Rekomendasi, Direktori Dosen, Profil Detail Dosen, Dokumen Pedoman TA, Riwayat Pencarian, dan Informasi Sistem). Lapisan layanan *backend* menggunakan FastAPI dan SQLAlchemy yang memuat artefak model sekali saat peladen dimulai untuk menjaga waktu respons di kisaran milidetik pada CPU standar. Lapisan penyimpanan menggunakan basis data relasional MySQL (sirekta_db) berisi 10 tabel berstruktur *Third Normal Form* (3NF) yang menyimpan profil 17 dosen, empat Kelompok Keahlian, 707 riwayat bimbingan, 610 publikasi, 136 kata kunci keahlian ringkasan, serta pedoman tugas akhir.

Pada sisi desain sistem pendukung keputusan, diterapkan tiga aturan proteksi pengguna. Pertama, validasi panjang masukan kueri antara 6 hingga 30 kata agar pengguna tidak memasukkan kueri terlalu singkat yang miskin konteks maupun terlalu panjang menyerupai abstrak. Kedua, peringatan keyakinan rendah (*low confidence alert*) yang aktif otomatis apabila skor internal tertinggi berada di bawah ambang 0,05, menandakan topik kueri kemungkinan berada di luar ruang lingkup Sistem Informasi. Ketiga, kebijakan *Zero Score Exposure*, yaitu menyembunyikan angka skor *Cosine Similarity* mentah dari antarmuka pengguna dan menggantinya dengan urutan peringkat Top-3, lencana sumber profil, serta kata kunci kecocokan agar mahasiswa tidak salah menafsirkan nilai vektor ruang dimensi tinggi yang lazim berada pada rentang 0,10 hingga 0,40.

## Protokol dan Metrik Evaluasi

Evaluasi kuantitatif dijalankan secara independen terhadap 113 judul tugas akhir uji menggunakan pustaka pemeringkatan ranx [17] dengan himpunan relevansi (*Qrels*) berupa dosen pembimbing historis asli pada tiap judul uji. Sesuai panduan evaluasi sistem rekomendasi berbasis pemeringkatan [12], [13], penelitian ini menggunakan tiga metrik utama pada batas $K = 3$ ditambah satu metrik kondisional, yaitu *Hit Rate@3* pada Persamaan (5), *Recall@3* pada Persamaan (6), *Mean Reciprocal Rank@3* (*MRR@3*) pada Persamaan (7), dan *Conditional MRR* pada Persamaan (8).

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

Metrik akurasi klasifikasi dan *Precision@3* tidak dipilih karena secara matematis kurang selaras dengan struktur data: setiap judul tugas akhir hanya memiliki satu atau dua pembimbing asli, sehingga pada judul berpembimbing tunggal nilai maksimum *Precision@3* tetap terkunci di 33,33% meskipun pembimbing yang tepat sudah menempati peringkat pertama.

---

# HASIL

## Profil Korpus Latih 17 Dosen

Integrasi 576 catatan bimbingan tugas akhir latih dan 610 publikasi ilmiah menghasilkan 1.186 dokumen latih yang mewakili seluruh 17 dosen tetap DSI. Sebaran jumlah dokumen latih per dosen diperlihatkan pada Gambar 3. Terlihat jelas ketimpangan volume dokumen dari 8 dokumen pada dosen berdokumen tersedikit hingga 188 dokumen pada dosen berdokumen terbanyak (rasio 23,5 : 1), yang turut tercermin pada jumlah fitur aktif bukan nol per profil dosen mulai dari 124 hingga 2.171 fitur dalam ruang 8.332 dimensi. Meski demikian, tiga dosen yang memiliki 0 riwayat bimbingan tugas akhir (Febby Apri Wenando, M.Eng., Ph.D. dengan 48 publikasi; Hafzatin Nurlatifa, M.Eng. dengan 10 publikasi; dan Nisa Dwi Angresti, M.Kom. dengan 8 publikasi) tetap terbentuk utuh sebagai vektor profil bernorma L2 sama dengan 1 bersama 14 dosen lainnya.

![Distribusi Dokumen Training per 17 Dosen DSI](report_assets/distribusi_dokumen_dosen.png)  
*Gambar 3. Distribusi Dokumen Training per 17 Dosen DSI.*

## Evaluasi Kuantitatif Peringkat Top-3

Pengujian resmi menggunakan pustaka ranx terhadap 113 judul tugas akhir uji independen (mencakup 131 relasi bimbingan: 95 judul berpembimbing tunggal dan 18 judul berpembimbing ganda) menghasilkan capaian Hit Rate@3 sebesar 0,7965 (79,65%), Recall@3 sebesar 0,7522 (75,22%), dan MRR@3 sebesar 0,6136 (61,36%), dengan nilai Conditional MRR sebesar 0,7704. Ringkasan lengkap hasil metrik beserta distribusi posisi kemunculan pembimbing relevan pertama disajikan pada Tabel 5 dan divisualisasikan pada Gambar 4.

**Tabel 5. Hasil Evaluasi Kuantitatif dan Distribusi Peringkat pada 113 Judul Uji**

| Indikator Evaluasi | Nilai / Jumlah | Proporsi | Keterangan Eksperimen |
|---|---:|---:|---|
| Hit Rate@3 | 0,7965 | 79,65% | 90 dari 113 judul uji menempatkan minimal 1 pembimbing asli di Top-3 |
| Recall@3 | 0,7522 | 75,22% | Rata-rata proporsi seluruh pembimbing relevan yang tertangkap di Top-3 |
| MRR@3 | 0,6136 | 61,36% | Kualitas posisi kemunculan pertama pembimbing relevan di Top-3 |
| Conditional MRR@3 | 0,7704 | 77,04% | Rata-rata kebalikan peringkat khusus pada 90 judul yang tepat sasaran |
| Peringkat #1 (Tepat Pertama) | 53 judul | 46,90% | Pembimbing relevan pertama langsung muncul di kartu teratas |
| Peringkat #2 | 24 judul | 21,24% | Pembimbing relevan pertama muncul pada rekomendasi kedua |
| Peringkat #3 | 13 judul | 11,50% | Pembimbing relevan pertama muncul pada rekomendasi ketiga |
| Di Luar Top-3 (*Miss*) | 23 judul | 20,35% | Belum menempatkan pembimbing historis dalam 3 besar |
| Subkelompok 1 Pembimbing (95 judul) | 74 tepat / 21 meleset | 77,89% hit | Nilai HR@3 dan Recall@3 identik pada subkelompok ini |
| Subkelompok 2 Pembimbing (18 judul) | 6 dua-duanya, 10 satu, 2 meleset | 88,89% hit | 16 dari 18 judul menangkap minimal 1 pembimbing di Top-3 |

![Perbandingan Metrik Evaluasi Model SI-REKTA](report_assets/evaluasi_model_top3.png)  
*Gambar 4. Perbandingan Metrik Evaluasi Model SI-REKTA.*

Rincian pada Tabel 5 memperlihatkan bahwa dari 90 judul uji yang berhasil masuk Top-3, sebanyak 77 judul (85,56%) langsung menempatkan pembimbing aslinya pada peringkat #1 atau #2, sedangkan hanya 13 judul yang berada di peringkat #3. Konsentrasi pada dua posisi teratas inilah yang mendorong nilai *Conditional MRR* mencapai 0,7704.

## Pengujian Kualitatif pada Sistem Pendukung Keputusan Web

Selain pengujian kuantitatif pada data uji, dilakukan pengujian kualitatif langsung pada halaman pencarian aplikasi web SI-REKTA menggunakan empat contoh judul uji: tiga judul lintas bidang Sistem Informasi (Mobile GIS, Machine Learning, dan Enterprise Architecture TOGAF) serta satu judul di luar domain Sistem Informasi (pertanian cabai merah). Rangkuman hasil pengujian disajikan pada Tabel 6.

**Tabel 6. Hasil Pengujian Kualitatif Empat Kasus pada Antarmuka Web SI-REKTA**

| Kasus | Topik Judul Masukan | *Low Confidence* | Rekomendasi Top-3 dan Kata Kunci Kecocokan |
|---|---|---|---|
| 1 | Pembangunan Aplikasi Mobile GIS Wisata Sejarah Provinsi Sumatera Barat Berbasis Android | Tidak | #1 Prof. Surya Afnarius, Ph.D. (gis, mobile, wisata, mobile gis, gis wisata); #2 Husnil Kamil, M.T. (mobile, android, wisata); #3 Fajril Akbar, M.Sc. (gis, mobile, wisata, mobile gis) |
| 2 | Analisis Sentimen Opini Publik Mengenai Kebijakan Kampus Menggunakan Algoritma Machine Learning | Tidak | #1 Febby Apri Wenando, M.Eng., Ph.D. (learning, machine learning, algoritma, sentimen); #2 Ullya Mega Wahyuni, M.Kom. (learning, machine learning); #3 Hasdi Putra, M.T. (machine learning, algoritma, kebijakan) |
| 3 | Perancangan Enterprise Architecture Sistem Informasi Pelayanan Rumah Sakit Menggunakan TOGAF ADM | Tidak | #1 Adi Arga Arifnur, M.Kom. (rumah sakit, enterprise architecture, togaf); #2 Ricky Akbar, M.Kom. (enterprise, pelayanan, rumah sakit); #3 Dwi Welly Sukma Nirad, M.T. (rumah, rumah sakit, sakit) |
| 4 | Pengaruh Pemberian Pupuk Organik Cair Terhadap Pertumbuhan Tanaman Cabai Merah di Lahan Kering | Ya (Aktif) | Banner peringatan aktif (skor internal tertinggi 0,0452 < 0,05); kata cocok hanya berupa istilah umum kegiatan pengabdian (organik, tanaman, pupuk organik) |

Dua tangkapan layar utama dari pengujian web diperlihatkan pada Gambar 5 dan Gambar 6. Pada Gambar 5 (Kasus 2), sistem menempatkan Febby Apri Wenando, M.Eng., Ph.D. yang berstatus 0 riwayat bimbingan tugas akhir (berlencana "Profil dari publikasi") tepat pada peringkat #1 berkat kecocokan bigram "machine learning" serta kata kunci "algoritma" dan "sentimen". Sementara itu, pada Gambar 6 (Kasus 4), sistem secara otomatis memunculkan peringatan kuning "Hasil Kurang Meyakinkan" karena skor kemiripan internal tertinggi hanya 0,0452 (di bawah ambang batas 0,05), tanpa menampilkan angka mentah kepada pengguna sesuai aturan *Zero Score Exposure*.

![Pengujian Kasus Machine Learning dengan Mitigasi Cold-Start](report_assets/gambar_5_3_kasus2_ml_coldstart.png)  
*Gambar 5. Pengujian Kasus Machine Learning dengan Mitigasi Cold-Start.*

![Peringatan Keyakinan Rendah pada Kueri di Luar Domain](report_assets/gambar_5_5_kasus4_low_confidence.png)  
*Gambar 6. Peringatan Keyakinan Rendah pada Kueri di Luar Domain.*

---

# PEMBAHASAN

## Interpretasi Performa dan Perbandingan Benchmark Literatur

Capaian Hit Rate@3 sebesar 79,65% berarti sembilan dari sepuluh pencarian pada data uji telah menampilkan sekurang-kurangnya satu pembimbing relevan di tiga posisi teratas, atau lebih dari empat kali lebih terarah dibandingkan peluang tebakan acak 3 dari 17 dosen (17,65% untuk judul berpembimbing tunggal). Selisih eksak sebesar 4,43 poin persentase antara Hit Rate@3 (79,65%) dan Recall@3 (75,22%) tidak berasal dari kegagalan model secara umum, melainkan dari struktur label ganda pada 18 judul uji berpembimbing dua. Sebanyak 10 dari 18 judul tersebut berhasil menangkap satu pembimbing di Top-3 sehingga memperoleh skor 1,00 pada Hit Rate@3, tetapi 0,50 pada Recall@3 (kontribusi selisih tepat $10 \times 0,5 / 113 = 4,43\%$). Temuan ini menegaskan bahwa pada sistem rekomendasi pembimbing dengan kemungkinan dua pengampu, pembacaan Hit Rate@3 perlu selalu didampingi Recall@3 agar kelengkapan rekomendasi terbaca utuh.

Untuk menempatkan hasil eksperimen dalam konteks literatur ilmiah, tim menyusun tinjauan literatur sistematis (*Systematic Literature Review*) mengacu pada protokol PRISMA 2020 [18] terhadap 15 studi rekomendasi berbasis pemeringkatan [2], [5], [7]–[11]. Sintesis rentang indikatif dan posisi capaian SI-REKTA dirangkum pada Tabel 7.

**Tabel 7. Perbandingan Capaian SI-REKTA terhadap Benchmark Literatur (SLR)**

| Metrik | Rentang Rendah | Rentang Cukup | Rentang Baik | Rentang Sangat Baik | Capaian SI-REKTA | Kategori Indikatif |
|---|---|---|---|---|---:|---|
| Hit Rate@3 | < 0,40 | 0,40-0,60 | 0,60-0,80 | > 0,80 | 0,7965 | Baik (batas atas) |
| Recall@3 | < 0,40 | 0,40-0,60 | 0,60-0,80 | > 0,80 | 0,7522 | Baik |
| MRR@3 | < 0,30 | 0,30-0,50 | 0,50-0,70 | > 0,70 | 0,6136 | Baik |

Ketiga metrik SI-REKTA menempati kategori indikatif "Baik", dengan Hit Rate@3 hanya terpaut 0,0035 dari ambang "Sangat Baik". Sebagai pembanding langsung pada domain pencarian pakar dan penugasan penelaah berbasis teks, capaian MRR@3 sebesar 0,6136 berada di atas baseline TF-IDF (0,347) dan metode graf WISER (0,459) pada Cifariello et al. [2], melampaui MRR@5 sebesar 0,5378 pada Wang et al. [11], serta sebanding dengan baseline TF-IDF *Cosine* (0,6958) pada Bagheri et al. [5]. Pada metrik kelengkapan, Recall@3 sebesar 0,7522 melampaui Recall@5 pada Jeong et al. [7] (0,4864-0,6736) dan Recall@25 pada Hadhiatma et al. [10] (0,359), meskipun berada di bawah Li et al. [8] (0,95-0,96) yang hanya menguji satu item relevan per kueri. Sesuai peringatan metodologis Krichene dan Rendle [19] serta Castells dan Moffat [13], pembandingan ini tetap dibaca secara indikatif karena perbedaan ukuran kandidat (17 dosen di SI-REKTA berbanding ratusan hingga ribuan kandidat pada korpus terbuka), batas $K$, dan definisi relevansi.

## Efektivitas Mitigasi Cold-Start dan Kebijakan Zero Score Exposure

Integrasi 610 publikasi ilmiah bersama mekanisme *mean pooling* dan normalisasi L2 terbukti efektif menanggulangi kendala *cold-start*. Tanpa data publikasi, ketiga dosen yang belum memiliki catatan bimbingan tugas akhir akan memperoleh vektor nol dan tidak pernah muncul pada daftar rekomendasi. Melalui normalisasi L2, panjang vektor profil dosen dengan 8 atau 48 publikasi disetarakan dengan dosen senior berdokumen 188, sehingga kecocokan spesifik pada istilah kunci dan bigram langsung menentukan peringkat. Bukti nyata terlihat pada Kasus 2 (Gambar 5), di mana dosen berstatus publikasi saja berhasil meraih peringkat #1 karena fokus publikasinya selaras dengan topik "machine learning" dan "sentimen".

Dari sudut pandang perancangan sistem pendukung keputusan, kebijakan *Zero Score Exposure* memberi nilai tambah praktis yang jarang dibahas pada studi algoritmik murni. Dalam ruang fitur 8.332 dimensi dengan teks kueri pendek 6-30 kata, nilai *Cosine Similarity* yang sangat relevan secara topik lazim berada di rentang 0,15 hingga 0,35. Jika angka tersebut ditampilkan sebagai persentase kemiripan (misalnya "18%"), mahasiswa berisiko mengira dosen tersebut tidak kompeten dan mengabaikan rekomendasi yang sebenarnya tepat. Dengan menyembunyikan skor mentah, menyajikan peringkat Top-3 bersama kata kunci kecocokan yang dapat diverifikasi langsung pada halaman profil detail dosen, serta memagari kueri di luar domain memakai peringatan keyakinan rendah (ambang 0,05), antarmuka mendorong pengguna mengambil keputusan berdasarkan bukti rekam jejak akademik, bukan persepsi angka persentase.

## Analisis Kasus Gagal (23 dari 113 Judul Uji)

Sebanyak 23 dari 113 judul uji (20,35%) belum menempatkan pembimbing historisnya di dalam Top-3. Pemeriksaan manual terhadap 23 kasus tersebut mengungkapkan dua pola utama yang berbeda secara mendasar, yang keduanya diuji langsung pada antarmuka web SI-REKTA.

Pola pertama adalah persaingan ketat pada topik populer tepat di batas Top-3, sebagaimana tercermin pada judul uji *"Penerapan Business Intelligence Berbasis Dashboard Dengan Fitur Clustering Untuk Analisis dan Visualisasi Data Tingkat Publikasi Dosen di Politeknik Negeri Padang (PNP)"* dengan pembimbing historis Dwi Welly Sukma Nirad, M.T. (Gambar 7). Pada hasil pencarian, pembimbing historis tersebut menempati peringkat #4 dengan skor internal 0,1072, tepat tergeser oleh tiga dosen lain yang juga aktif di bidang *Business Intelligence* dan *dashboard*, yaitu Rahmatika Pratama Santi, M.T. (0,2982), Hasdi Putra, M.T. (0,1757), dan Ricky Akbar, M.Kom. (0,1620). Pergeseran tipis ini terjadi karena lebih dari tiga dosen di DSI memiliki kepadatan bobot TF-IDF tinggi pada istilah "business intelligence", "dashboard", dan "clustering". Jika mahasiswa hanya terpaku pada tiga kartu teratas pada topik ramai seperti ini, dosen kompeten di peringkat #4 atau #5 berisiko terlewat dan usulan bimbingan dapat menumpuk pada tiga dosen teratas. Sebagai tindak lanjut pada versi berjalan, mahasiswa dapat melengkapi pencarian melalui halaman Direktori Dosen dengan filter Kelompok Keahlian, sedangkan pada pengembangan lanjutan penambahan opsi tampilan Top-5 dan informasi kuota bimbingan dapat membantu pemerataan distribusi.

![Pengujian Kasus Gagal pada Topik Business Intelligence](report_assets/gambar_5_6_gagal1_bi_pnp.png)  
*Gambar 7. Pengujian Kasus Gagal pada Topik Business Intelligence.*

Pola kedua adalah pengaruh faktor kontekstual non-teks di luar isi judul, yang tampak pada judul uji *"Pembangunan Sistem Informasi Pencatatan Disiplin Kegiatan Siswa pada Pondok Pesantren Modern Nurul Ikhlas Padang Panjang Berbasis Web"* dengan pembimbing historis Hasdi Putra, M.T. Pada pengujian antarmuka, pembimbing historisnya berada di peringkat #10 (skor internal 0,0245), sedangkan posisi Top-3 diisi oleh Husnil Kamil, M.T. (0,0688), Ricky Akbar, M.Kom. (0,0638), dan Haris Suryamen, M.Sc. (0,0509). Berdasarkan teks judul, istilah aktif seperti "web", "pencatatan", "kegiatan", dan "siswa" memang paling dekat dengan rekam jejak ketiga dosen yang padat di pengembangan aplikasi web operasional, sedangkan korpus teks Hasdi Putra, M.T. didominasi topik *business intelligence*, *data*, dan *dashboard*. Selisih peringkat yang jauh ini memperlihatkan bahwa penetapan pembimbing pada data historis tidak semata-mata ditentukan oleh kemiripan kata pada judul, melainkan juga dipengaruhi kedekatan konteks objek penelitian (institusi pendidikan Islam dan pondok pesantren), pertimbangan personal mahasiswa, maupun pemerataan beban bimbingan departemen yang tidak terekam di vektor teks. Apabila keluaran model diperlakukan sebagai keputusan mutlak, pertimbangan non-teks yang bernilai di lingkungan akademik berisiko terabaikan. Oleh karena itu, SI-REKTA secara tegas diposisikan sebagai sistem pendukung keputusan penjajakan awal, sedangkan penetapan resmi tetap melalui konsultasi mahasiswa bersama dosen dan komisi tugas akhir.

## Keterbatasan Penelitian dan Implikasi Praktis

Di luar dua pola kasus gagal di atas, penelitian ini mencatat beberapa keterbatasan teknis dan operasional. Secara teknis, pencocokan berbasis kesamaan kata pada TF-IDF belum mampu mengenali sinonim berbeda ejaan (misalnya "pembelajaran mesin" terhadap "machine learning") maupun istilah baru di luar 8.332 fitur latih (*Out-of-Vocabulary*). Ketiadaan koreksi salah ketik otomatis juga membuat kesalahan ejaan pada kata kunci inti dapat menurunkan kualitas peringkat. Selain itu, meskipun normalisasi L2 telah menyamakan panjang vektor profil, dosen dengan 8-10 dokumen tetap memiliki cakupan kosakata lebih sempit (minimal 124 fitur aktif) dibandingkan dosen berdokumen banyak (hingga 2.171 fitur aktif), serta kata objek penelitian yang sering muncul seperti "rumah sakit" pada Kasus 3 (Tabel 6) terkadang mengalahkan bobot istilah metode teknis. Secara operasional, sistem belum terhubung dengan kuota bimbingan aktif, status cuti atau kesediaan dosen, maupun alur persetujuan resmi koordinator tugas akhir, dan data korpus saat ini masih bersifat statis hingga dilakukan pembaruan berkala.

Meskipun demikian, implikasi praktis SI-REKTA bagi DSI cukup jelas: mahasiswa memperoleh akses cepat terhadap rekam jejak terpadu 17 dosen untuk menyusun daftar pendek calon pembimbing berbasis bukti, dosen baru tanpa riwayat bimbingan mulai mendapatkan visibilitas adil berdasarkan publikasinya, dan departemen memperoleh fondasi modul pendukung keputusan yang ringan dioperasikan pada infrastruktur server standar.

---

# KESIMPULAN

Penelitian ini telah merancang, mengevaluasi, dan mengimplementasikan SI-REKTA sebagai sistem pendukung keputusan berbasis web untuk rekomendasi awal calon pembimbing tugas akhir di Departemen Sistem Informasi Universitas Andalas. Menjawab tujuan pertama, pengumpulan, pembersihan, penyeragaman nama kanonik, pra-pemrosesan teks dengan *Hybrid Domain-Specific Academic Stopwords* tanpa *stemming*, dan integrasi dua sumber data resmi departemen menghasilkan 1.317 dokumen bersih tanpa duplikasi (707 catatan bimbingan dari 593 judul tugas akhir unik dan 610 publikasi ilmiah) pada basis data relasional 10 tabel 3NF, yang sekaligus mengatasi kendala *cold-start* bagi tiga dosen berstatus publikasi saja.

Menjawab tujuan kedua, pemodelan TF-IDF N-Gram (1, 2) dengan *sublinear TF*, *mean pooling*, normalisasi L2, dan *Cosine Similarity* yang dilatih pada 1.186 dokumen dengan pembagian berkelompok bebas kebocoran data mencapai Hit Rate@3 sebesar 79,65% (90 dari 113 judul uji), Recall@3 sebesar 75,22%, dan MRR@3 sebesar 0,6136 (Conditional MRR 0,7704) pada evaluasi independen ranx. Seluruh metrik tersebut berada pada kategori indikatif "Baik" terhadap acuan benchmark literatur, dengan 77 dari 90 judul tepat menempatkan pembimbing aslinya pada peringkat #1 atau #2, sementara 23 kasus di luar Top-3 terutama dipicu oleh persaingan topik ramai di batas Top-3 dan faktor kontekstual non-teks di luar judul. Menjawab tujuan ketiga, model telah terintegrasi tuntas ke dalam aplikasi web empat komponen (React, FastAPI, MySQL, dan artefak model ringan) yang dilengkapi validasi masukan 6-30 kata, tampilan kata kunci kecocokan, peringatan keyakinan rendah, serta aturan *Zero Score Exposure*.

Kontribusi ilmiah dan praktis penelitian ini terletak pada pembuktian berbasis data atas penggabungan korpus tugas akhir dan publikasi ilmiah untuk memitigasi *cold-start* pada rasio ketimpangan dokumen 23,5 : 1, penerapan protokol pembagian data berkelompok anti-kebocoran pada judul berpembimbing ganda, serta rancangan utuh sistem pendukung keputusan akademik berbasis web disertai pembedahan kritis kasus gagal. Untuk pengembangan selanjutnya, disarankan empat langkah terukur: (1) membangun pendekatan hibrida TF-IDF dengan model bahasa dwibahasa disertai koreksi salah ketik dan kamus sinonim untuk menangani istilah *Out-of-Vocabulary*; (2) menyediakan fitur pembaruan korpus berkala setiap semester dan pelatihan ulang otomatis guna menjaga kesegaran profil dosen; (3) menambahkan opsi perluasan tampilan Top-5 pada halaman pencarian agar topik yang diminati banyak dosen tidak terpotong di peringkat ketiga; serta (4) mengintegrasikan SI-REKTA sebagai modul resmi pada sistem informasi akademik DSI yang terhubung dengan kuota bimbingan dosen disertai evaluasi keberlanjutan (*sustainability*) bersama mahasiswa dan pengelola departemen.

---

# UCAPAN TERIMA KASIH

Penulis mengucapkan terima kasih kepada Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas atas keterbukaan data arsip tugas akhir dan profil publikasi ilmiah dosen pada website resmi departemen, serta kepada dosen pengampu mata kuliah Machine Learning (DSI61133) atas arahan metodologis selama perancangan, pengujian, dan penyusunan artikel ini.

---

# DAFTAR PUSTAKA

[1] L. M. de Campos, J. M. Fernández-Luna, J. F. Huete, F. J. Ribadas-Pena, and N. Bolaños, "Information Retrieval and Machine Learning Methods for Academic Expert Finding," *Algorithms*, vol. 17, no. 2, Art. no. 51, Jan. 2024, doi: 10.3390/a17020051.

[2] P. Cifariello, P. Ferragina, and M. Ponza, "WISER: A semantic approach for expert finding in academia based on entity linking," *Information Systems*, vol. 82, pp. 1-16, May 2019, doi: 10.1016/j.is.2018.12.003.

[3] H. Jin, P. Zhang, H. Dong, M. Shao, and Y. Zhu, "Personalized Scholar Recommendation Based on Multi-Dimensional Features," *Applied Sciences*, vol. 11, no. 18, Art. no. 8664, Sep. 2021, doi: 10.3390/app11188664.

[4] N. Sakib, R. B. Ahmad, M. Ahsan, M. A. Based, K. Haruna, J. Haider, and S. Gurusamy, "A Hybrid Personalized Scientific Paper Recommendation Approach Integrating Public Contextual Metadata," *IEEE Access*, vol. 9, pp. 83080-83091, Jun. 2021, doi: 10.1109/ACCESS.2021.3086964.

[5] F. Bagheri, D. Buscaldi, and D. R. Recupero, "Leveraging knowledge graphs and LLMs for content-based reviewer assignment," *Journal of Intelligent Information Systems*, vol. 64, no. 1, pp. 349-377, 2025, doi: 10.1007/s10844-025-01004-9.

[6] J. Zhu, B. G. Patra, H. Wu, and A. Yaseen, "A novel NIH research grant recommender using BERT," *PLoS ONE*, vol. 18, no. 1, Art. no. e0278636, Jan. 2023, doi: 10.1371/journal.pone.0278636.

[7] C. Jeong, S. Jang, H. Shin, E. Park, and S. Choi, "A context-aware citation recommendation model with BERT and graph convolutional networks," *Scientometrics*, vol. 124, no. 3, pp. 1907-1922, Sep. 2020, doi: 10.1007/s11192-020-03561-y.

[8] X. Li, A. Henriksson, M. Duneld, J. Nouri, and Y. Wu, "Evaluating Embeddings from Pre-Trained Language Models and Knowledge Graphs for Educational Content Recommendation," *Future Internet*, vol. 16, no. 1, Art. no. 12, Dec. 2023, doi: 10.3390/fi16010012.

[9] W. Tang, T. Lu, D. Li, H. Gu, and N. Gu, "Hierarchical Attentional Factorization Machines for Expert Recommendation in Community Question Answering," *IEEE Access*, vol. 8, pp. 35331-35343, Feb. 2020, doi: 10.1109/ACCESS.2020.2974893.

[10] A. Hadhiatma, A. Azhari, and Y. Suyanto, "A Scientific Paper Recommendation Framework Based on Multi-Topic Communities and Modified PageRank," *IEEE Access*, vol. 11, pp. 25303-25317, Mar. 2023, doi: 10.1109/ACCESS.2023.3251189.

[11] W. W. Wang, T. Tang, F. Xia, Z. Gong, Z. Chen, and H. Liu, "Collaborative Filtering With Network Representation Learning for Citation Recommendation," *IEEE Transactions on Big Data*, vol. 8, no. 5, pp. 1233-1246, Oct. 2022, doi: 10.1109/TBDATA.2020.3034976.

[12] E. Zangerle and C. Bauer, "Evaluating recommender systems: Survey and framework," *ACM Computing Surveys*, vol. 55, no. 8, Art. no. 170, Dec. 2022, doi: 10.1145/3556536.

[13] P. Castells and A. Moffat, "Offline recommender system evaluation: Challenges and new directions," *AI Magazine*, vol. 43, no. 2, pp. 225-238, Jun. 2022, doi: 10.1002/aaai.12051.

[14] Y.-C. Fan, Y. Ji, J. Zhang, and A. Sun, "Our Model Achieves Excellent Performance on MovieLens: What Does It Mean?," *ACM Transactions on Information Systems*, vol. 42, no. 6, Art. no. 159, Nov. 2024, doi: 10.1145/3675163.

[15] S. Studer et al., "Towards CRISP-ML(Q): A machine learning process model with quality assurance methodology," *Machine Learning and Knowledge Extraction*, vol. 3, no. 2, pp. 392-413, Apr. 2021, doi: 10.3390/make3020020.

[16] G. Salton and C. Buckley, "Term-weighting approaches in automatic text retrieval," *Information Processing & Management*, vol. 24, no. 5, pp. 513-523, 1988, doi: 10.1016/0306-4573(88)90021-0.

[17] E. Bassani, "ranx: A Blazing-Fast Python Library for Ranking Evaluation and Comparison," in *Advances in Information Retrieval (ECIR 2022)*, Part II, Cham: Springer, 2022, pp. 259-264, doi: 10.1007/978-3-030-99739-7_30.

[18] M. J. Page et al., "The PRISMA 2020 statement: an updated guideline for reporting systematic reviews," *BMJ*, vol. 372, Art. no. n71, Mar. 2021, doi: 10.1136/bmj.n71.

[19] W. Krichene and S. Rendle, "On sampled metrics for item recommendation," *Communications of the ACM*, vol. 65, no. 12, pp. 75-83, Dec. 2022, doi: 10.1145/3535335.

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

**Farrel Ghufran Rahman** adalah mahasiswa program sarjana pada Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas (NIM 2411521009). Minat riset dan pengembangannya berfokus pada evaluasi model temu kembali informasi, perancangan antarmuka web modern, pengalaman pengguna, dan integrasi aplikasi sistem informasi.

**Rafa Gian Atthari** adalah mahasiswa program sarjana pada Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas (NIM 2411522014). Minat riset dan pengembangannya mencakup pra-pemrosesan teks bahasa Indonesia, penambangan teks (*text mining*), pengembangan model pembelajaran mesin, dan perancangan arsitektur sistem informasi.
