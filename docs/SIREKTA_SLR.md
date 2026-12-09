# SYSTEMATIC LITERATURE REVIEW
# BENCHMARK EVALUASI SISTEM REKOMENDASI DOSEN PEMBIMBING TUGAS AKHIR SI-REKTA MENGGUNAKAN HIT RATE@K, RECALL@K, DAN MRR@K

Disusun untuk mendukung pengembangan  
SI-REKTA (Sistem Rekomendasi Dosen Pembimbing Tugas Akhir)

**DEPARTEMEN SISTEM INFORMASI**  
**FAKULTAS TEKNOLOGI INFORMASI**  
**UNIVERSITAS ANDALAS**  
**2026**

---

# GLOSARIUM

| Istilah | Definisi |
| --- | --- |
| Information Retrieval (IR) | Bidang yang mempelajari cara menemukan dokumen atau informasi relevan dari sekumpulan data berdasarkan suatu kueri. |
| Recommender System | Sistem yang menyusun dan menyampaikan saran item, dokumen, atau individu berdasarkan kebutuhan dan karakteristik pengguna. |
| Hit Rate@K (HR@K) | Proporsi kueri yang memperoleh setidaknya satu hasil relevan pada K peringkat teratas. Setiap kueri bernilai 1 jika ada hasil relevan dan 0 jika tidak. |
| Recall@K | Proporsi seluruh dokumen relevan yang berhasil ditemukan di antara K hasil teratas. Metrik ini penting ketika satu kueri memiliki lebih dari satu hasil relevan. |
| MRR@K | Rata-rata nilai kebalikan dari peringkat hasil relevan pertama dalam batas K. Nilai yang semakin tinggi menunjukkan hasil relevan pertama cenderung muncul di posisi lebih atas. |
| Top-K | Sejumlah K hasil dengan peringkat tertinggi yang ditampilkan sistem. Top-3 berarti tiga hasil rekomendasi teratas. |
| Qrels | Kumpulan penilaian relevansi yang menyimpan pasangan kueri dan dokumen beserta label relevansinya sebagai acuan evaluasi. |
| Run | Kumpulan hasil sistem yang berisi dokumen kandidat dan skor pemeringkatan untuk setiap kueri. |
| TF-IDF | Term Frequency–Inverse Document Frequency, yaitu metode pembobotan kata berdasarkan frekuensi kemunculannya dalam dokumen dan kelangkaannya dalam koleksi. |
| Cosine Similarity | Ukuran kemiripan dua vektor berdasarkan sudut di antara keduanya. Dalam representasi TF-IDF, nilai yang lebih tinggi menunjukkan kemiripan teks yang lebih besar. |
| Relevance Judgment | Penilaian yang menentukan apakah suatu dokumen dianggap relevan terhadap sebuah kueri. |
| Multiple Relevant Documents | Kondisi ketika satu kueri memiliki lebih dari satu dokumen yang dinilai relevan, seperti satu judul tugas akhir dengan dua pembimbing. |

---

# BAB 1: PENDAHULUAN

## 1.1 Latar Belakang

Penentuan dosen pembimbing tugas akhir merupakan bagian penting dalam proses akademik karena kesesuaian antara topik penelitian dan kompetensi pembimbing dapat memengaruhi kualitas arahan serta kelancaran penyelesaian tugas akhir. Pemilihan yang hanya mengandalkan perkiraan atau pertimbangan manual berpotensi menimbulkan ketidaksesuaian bidang keahlian. Sejumlah penelitian mengenai pemilihan pembimbing dan pencarian pakar akademik menunjukkan bahwa informasi mengenai rekam jejak penelitian dapat dimanfaatkan untuk membantu proses pencocokan tersebut (Zhang et al., 2015; Ray, 2007; Husain et al., 2019).

Sistem rekomendasi berbasis Information Retrieval dapat membantu proses ini dengan membandingkan topik yang diajukan mahasiswa terhadap profil keahlian dosen. Profil tersebut dapat dibentuk dari publikasi ilmiah maupun riwayat pembimbingan. SI-REKTA menerapkan pendekatan content-based dengan TF-IDF untuk merepresentasikan teks dan Cosine Similarity untuk menghitung tingkat kemiripan antara judul tugas akhir dan profil dosen. Pemanfaatan teks publikasi memberikan sumber informasi tambahan untuk menggambarkan bidang penelitian dosen, sedangkan riwayat tugas akhir menyediakan informasi mengenai pengalaman pembimbingan.

Penilaian sistem rekomendasi berbasis pemeringkatan tidak cukup dilakukan dengan melihat apakah sebuah prediksi benar atau salah sebagaimana pada klasifikasi. Evaluasi juga perlu mempertimbangkan apakah hasil relevan muncul di dalam sejumlah rekomendasi teratas, seberapa banyak hasil relevan yang berhasil ditemukan, dan seberapa tinggi posisi hasil relevan pertama. Oleh karena itu, tinjauan ini memusatkan perhatian pada tiga metrik, yaitu Hit Rate@K, Recall@K, dan Mean Reciprocal Rank (MRR@K). Pemilihan metrik tersebut sejalan dengan kajian evaluasi sistem rekomendasi dan pencarian informasi yang menekankan pentingnya kesesuaian metrik dengan tujuan sistem (Zangerle & Bauer, 2022; Castells & Moffat, 2022).

Tantangan dalam menetapkan benchmark adalah bahwa nilai metrik dipengaruhi oleh karakteristik data, jumlah kandidat, jumlah dokumen relevan untuk setiap kueri, serta batas K yang digunakan. Dengan demikian, nilai dari dua penelitian tidak selalu dapat dibandingkan secara langsung apabila protokol evaluasinya berbeda. Kajian mengenai evaluasi offline juga memperingatkan bahwa perbedaan prosedur pengujian dapat menghasilkan kesimpulan yang menyesatkan (Krichene & Rendle, 2022; Fan et al., 2024).

## 1.2 Tujuan Tinjauan Literatur

Tinjauan literatur ini bertujuan mengidentifikasi nilai aktual Hit Rate@K, Recall@K, dan MRR@K yang dilaporkan dalam penelitian terdahulu; memahami konteks data dan metode yang melatarbelakangi nilai tersebut; serta menyusun rentang pembanding empiris yang dapat membantu menginterpretasikan hasil evaluasi SI-REKTA. Benchmark yang dihasilkan diposisikan sebagai acuan perbandingan, bukan sebagai ambang kelayakan universal.

## 1.3 Research Questions

- **RQ1** — Berapa nilai Hit Rate@K yang diperoleh penelitian terdahulu pada sistem rekomendasi berbasis ranking, dan bagaimana rentang nilainya digunakan untuk menilai tingkat keberhasilan sistem?
- **RQ2** — Berapa nilai Recall@K yang diperoleh penelitian terdahulu, dan bagaimana tingkat kelengkapan rekomendasi dikategorikan berdasarkan hasil evaluasi tersebut?
- **RQ3** — Berapa nilai Mean Reciprocal Rank (MRR@K) yang diperoleh penelitian terdahulu, dan bagaimana nilai tersebut menggambarkan kualitas posisi hasil rekomendasi?

---

# BAB 2: METODOLOGI SYSTEMATIC LITERATURE REVIEW

## 2.1 Protokol PRISMA

Tinjauan ini menggunakan PRISMA 2020 sebagai pedoman pelaporan proses identifikasi, penyaringan, penilaian kelayakan, dan penetapan artikel yang disertakan. Pedoman PRISMA membantu penulis menjelaskan secara transparan alasan pemilihan studi dan tahapan yang ditempuh dalam tinjauan sistematis (Page et al., 2021).

## 2.2 Strategi Penelusuran Literatur

Bahan awal menyebutkan bahwa penelusuran dilakukan melalui Scopus, Web of Science, IEEE Xplore, ACM Digital Library, SpringerLink, ScienceDirect, dan Google Scholar. Kata kunci disusun dengan menggabungkan istilah mengenai pencarian pakar, rekomendasi pembimbing, sistem rekomendasi, serta metrik evaluasi ranking. Contoh string pencarian yang digunakan atau dapat ditelusuri kembali adalah:

- `("expert finding" OR "expert recommendation" OR "supervisor recommendation") AND ("hit rate" OR "recall" OR "MRR" OR "mean reciprocal rank") AND ("ranking" OR "information retrieval")`
- `("recommender system" OR "recommendation system") AND ("Hit Rate@K" OR "Recall@K" OR "MRR@K") AND ("academic" OR "scholarly")`
- `("TF-IDF" OR "cosine similarity") AND ("thesis" OR "dissertation" OR "supervisor") AND ("recommendation")`
- `("session-based recommendation" OR "top-N recommendation") AND ("hit rate" OR "MRR") AND ("evaluation")`

Rentang publikasi yang disebutkan dalam bahan awal adalah 2015–2026, dengan penekanan pada penelitian tahun 2020–2026. Literatur yang lebih lama dapat dipakai sebagai landasan konseptual, tetapi sebaiknya tidak dicampurkan dengan kelompok utama apabila kriteria akhir membatasi tahun publikasi.

## 2.3 Kriteria Inklusi dan Eksklusi

Kriteria inklusi yang digunakan dalam bahan awal mencakup artikel jurnal peer-reviewed yang melaporkan nilai numerik sekurang-kurangnya satu dari tiga metrik target, membahas sistem berbasis ranking atau rekomendasi Top-N, serta menyediakan informasi metode dan hasil eksperimen. Kriteria eksklusi mencakup artikel yang hanya melaporkan metrik non-ranking, tidak menyajikan hasil numerik, merupakan duplikat, atau tidak memenuhi persyaratan indeksasi yang telah ditetapkan.

Untuk memenuhi persyaratan minimal Scopus Q2, status kuartil setiap jurnal harus diperiksa berdasarkan sumber resmi dan dicatat bersama tahun pemeringkatan serta kategori bidangnya. Label kuartil yang hanya berupa estimasi tidak cukup untuk menyatakan artikel telah memenuhi kriteria. Artikel prosiding konferensi juga harus dipisahkan dari kelompok jurnal apabila protokol tinjauan secara khusus mensyaratkan artikel jurnal.

## 2.4 Hasil Seleksi Artikel

Bahan hasil pencarian yang diberikan memuat beberapa angka seleksi yang belum konsisten. Pada satu bagian dicantumkan ringkasan “Retrieved 1M, Eligible 307, Included 104”, sedangkan narasi lain menyebut lebih dari 200 artikel ditemukan, 104 artikel ditelaah lebih lanjut, 35 artikel memenuhi kelayakan, dan 15 artikel dimasukkan dalam sintesis akhir. Karena angka-angka tersebut tidak selaras dan tidak disertai log pencarian yang dapat diperiksa, jumlah final pada diagram PRISMA belum dapat dinyatakan secara pasti.

Matriks 15 studi dalam Bab 3 karena itu diperlakukan sebagai daftar literatur awal yang dipetakan oleh bahan Consensus, bukan sebagai bukti bahwa seluruh studi telah lolos verifikasi Scopus Q1/Q2 dan kriteria jurnal. Jumlah akhir serta diagram PRISMA perlu disusun kembali berdasarkan catatan pencarian, penghapusan duplikasi, dan pemeriksaan teks lengkap.

---

# BAB 3: HASIL DAN PEMBAHASAN

## 3.1 Matriks Sintesis Literatur

Matriks berikut merangkum 15 studi yang tercantum dalam bahan awal. Parafrasa ini mempertahankan informasi penelitian dan angka yang tersedia, tetapi tidak menganggap seluruh nilai kuartil sebagai status terverifikasi. Sejumlah penelitian digunakan sebagai pembanding metodologis karena memiliki konteks berbeda dari rekomendasi dosen pembimbing.

**Tabel 3.1 Matriks awal sintesis literatur**

| No. | Referensi dan publikasi | Data dan pendekatan | Metrik serta hasil yang dilaporkan | Keterkaitan dan catatan |
| --- | --- | --- | --- | --- |
| 1 | Ludewig & Jannach (2018), “Evaluation of session-based recommendation algorithms”; User Modeling and User-Adapted Interaction. | Dataset RSC15, TMALL, dan CLEF. Membandingkan algoritma rekomendasi berbasis sesi, termasuk SMF dan S-SKNN. | HR@K dan MRR@K (K=1, 3, 5, 10, 20). Pada RSC15, HR@20 dilaporkan 0,713 dan MRR@20 0,309; HR@3 sekitar 0,414 pada S-SKNN. | Memberi gambaran bahwa hasil rekomendasi sangat dipengaruhi dataset dan batas K. Relevan sebagai pembanding ranking, tetapi domainnya e-commerce. |
| 2 | Ludewig et al. (2020), “Empirical analysis of session-based recommendation algorithms”; User Modeling and User-Adapted Interaction. | Membandingkan 12 algoritma rekomendasi sesi pada beberapa dataset, termasuk pendekatan KNN dan neural. | HR@K dan MRR@K dilaporkan. Bahan awal menyatakan metode sederhana dapat menyamai atau melampaui metode neural, tetapi tidak mencantumkan angka per metrik. | Berguna untuk memahami bahwa kompleksitas model tidak selalu menjamin nilai evaluasi lebih tinggi. Angka rinci perlu diambil dari artikel asli. |
| 3 | Cifariello et al. (2019), “WISER: A semantic approach for expert finding in academia based on entity linking”; Information Systems. | Dataset TU dengan 977 pakar dan 1.266 kueri. Menggabungkan BM25, entity linking, dan profil berbasis graf. | MRR tanpa cutoff dilaporkan 0,459 untuk konfigurasi WISER dan 0,437 untuk BM25; baseline TF-IDF disebut 0,347. | Sangat dekat dari sisi pencarian pakar akademik dan pemanfaatan profil publikasi. MRR tanpa cutoff tidak identik dengan MRR@3. |
| 4 | Tang et al. (2020), “Hierarchical Attentional Factorization Machines for Expert Recommendation in Community Question Answering”; IEEE Access. | Dataset Stack Overflow dan Math; sekitar 15 kandidat per kueri. Menggunakan factorization machines dan attention. | Menguji Hit@K untuk K=1 sampai 15 serta MRR. Bahan awal melaporkan peningkatan relatif 13,8% pada MRR dibanding baseline, tanpa angka absolut. | Menarik karena jumlah kandidat mendekati 17 dosen SI-REKTA. Namun domainnya tanya-jawab komunitas, bukan akademik. |
| 5 | Wang et al. (2020), “Collaborative Filtering With Network Representation Learning for Citation Recommendation”; IEEE Transactions on Big Data. | Dataset DBLP dan APS; menggunakan collaborative filtering dan network representation learning. | MRR@5=0,5378; MRR@10=0,5531; Recall@10=0,2452 pada DBLP. | Relevan untuk evaluasi rekomendasi dokumen akademik. Perlu memperhatikan jumlah kandidat dan definisi relevansi pada dataset. |
| 6 | Haruna et al. (2017), “A collaborative approach for research paper recommender system”; PLoS ONE. | Dataset CiteSeer; pendekatan collaborative filtering berbasis sitasi. | Menggunakan Recall, F1, MAP, dan MRR. Bahan awal menyebut MRR meningkat dibanding baseline, tetapi tidak memberikan nilai numerik per cutoff. | Berguna sebagai literatur dasar rekomendasi makalah ilmiah, tetapi terbit sebelum rentang prioritas 2020–2026. |
| 7 | Sakib et al. (2021), “A Hybrid Personalized Scientific Paper Recommendation Approach Integrating Public Contextual Metadata”; IEEE Access. | Dataset CiteSeer dengan 30 kueri uji; menggabungkan content-based filtering dan collaborative filtering. | Menggunakan Precision, Recall, F1, MAP, dan MRR. Bahan awal tidak menyediakan nilai MRR numerik per cutoff. | Konteks rekomendasi publikasi ilmiah relevan dengan penggunaan data riset dosen. Angka harus diperiksa di artikel asli. |
| 8 | Bagheri et al. (2025), “Leveraging knowledge graphs and LLMs for content-based reviewer assignment”; Journal of Intelligent Information Systems. | 663 makalah dan 524 reviewer, dengan tiga reviewer relevan per makalah. Menggabungkan knowledge graph, LLM, serta kemiripan Cosine-Jaccard. | MRR terbaik dilaporkan 0,7857; baseline TF-IDF Cosine disebut 0,6958. P@3 juga dilaporkan dalam sumber, tetapi bukan fokus SLR ini. | Sangat relevan karena penugasan reviewer, profil publikasi, tiga kandidat relevan, dan baseline TF-IDF Cosine. Pastikan apakah MRR memakai cutoff. |
| 9 | Jeong et al. (2020), “A context-aware citation recommendation model with BERT and graph convolutional networks”; Scientometrics. | Dataset AAN (973 kueri) dan FullTextPeerRead (2.559 kueri); model BERT dan GCN. | Recall@5=0,6736 dan Recall@10=0,7109 pada AAN. Pada FullTextPeerRead, Recall@5=0,4864 dan Recall@10=0,5291. | Mendukung kajian Recall@K pada tugas dengan lebih dari satu dokumen relevan. Hasil antardataset menunjukkan pengaruh karakteristik data. |
| 10 | Li et al. (2023), “Evaluating Embeddings from Pre-Trained Language Models and Knowledge Graphs for Educational Content Recommendation”; Future Internet. | Konten pendidikan digital dalam tiga mata pelajaran; membandingkan embedding bahasa dan knowledge graph. | Recall@3 dilaporkan 0,96 untuk kuis dan 0,95 untuk pertanyaan belajar; MRR masing-masing 0,87 dan 0,86. | Menjadi pembanding Top-3, tetapi hasil tinggi perlu dibaca bersama kondisi satu relevan per kueri dan jumlah kandidat terbatas. |
| 11 | Liu et al. (2025), “Academic literature recommendation in large-scale citation networks enhanced by large language models”; Scientometrics. | Jaringan sitasi skala besar dengan 190.381 artikel dan 1.500 kueri uji; menggunakan jaringan sitasi dan embedding LLM. | Bahan awal mencatat Hit@1=0,85; Hit@5=0,44; Hit@10=0,28 serta Recall@20=0,76. Urutan Hit@K tersebut perlu diverifikasi karena nilai kumulatif Hit Rate umumnya tidak menurun ketika K bertambah. | Relevan dari sisi rekomendasi literatur akademik, tetapi angka Hit@K tidak boleh digunakan sebagai benchmark sebelum diperiksa pada naskah asli. |
| 12 | Zhu et al. (2023), “A novel NIH research grant recommender using BERT”; PLoS ONE. | Data publikasi dan hibah penelitian NIH; membandingkan BERT dengan TF-IDF, BM25, doc2vec, dan Naive Bayes. | Recall@1 sebesar 0,81 untuk BERT dan 0,69 untuk TF-IDF; MRR masing-masing 0,93 dan 0,86. | Berguna untuk membandingkan representasi teks dan baseline TF-IDF dalam domain riset akademik. MRR yang dilaporkan perlu diperiksa apakah dibatasi K. |
| 13 | Hadhiatma et al. (2023), “A Scientific Paper Recommendation Framework Based on Multi-Topic Communities and Modified PageRank”; IEEE Access. | Dataset DBLP; subset 200 kueri dan korpus paper berukuran besar. Menggunakan komunitas multi-topik dan Modified PageRank. | Recall@25=0,359; Recall@50=0,437; MRR@50=0,145 pada konfigurasi subset yang dicantumkan. | Menunjukkan bahwa kandidat dalam jumlah sangat besar dapat menurunkan metrik ranking. Nilai K jauh lebih besar dari Top-3 SI-REKTA. |
| 14 | Shehzad & Jannach (2024), “GNN-based session recommendation comparison”; Lecture Notes in Computer Science. | Membandingkan delapan model GNN dengan pendekatan KNN dan sequential rules pada tiga dataset sesi. | Menggunakan MRR dan Hit Rate. Bahan awal tidak menyediakan nilai numerik. | Dapat menjadi pembanding metodologis, tetapi tercatat sebagai prosiding/seri konferensi, bukan artikel jurnal; tidak boleh dihitung sebagai jurnal Q1/Q2. |
| 15 | Bojorque et al. (2026), “Classical ML vs. GNN for recommendation”; Algorithms. | Dataset MovieLens 1M; membandingkan model linear, random forest, matrix factorization, dan GNN. | Recall@10=0,7458 untuk MF-BPR; sumber juga mencantumkan Hit Rate@K sebagai metrik, tetapi tidak memberikan nilainya. | Berguna sebagai pembanding umum sistem rekomendasi, tetapi domain film dan K=10 berbeda dari SI-REKTA. |

Catatan matriks: keterangan kuartil yang terdapat dalam bahan asal sebagian besar ditandai sebagai estimasi. Status Q1/Q2 setiap jurnal wajib diverifikasi melalui Scopus atau SCImago/SJR untuk tahun dan bidang yang relevan. Selain itu, studi nomor 14 merupakan publikasi konferensi/seri prosiding, sehingga tidak memenuhi kriteria artikel jurnal apabila protokol akhir hanya menerima jurnal. Sejumlah studi tahun 2017–2019 dapat dipertahankan sebagai literatur dasar, tetapi perlu dipisahkan dari kelompok studi utama 2020–2026.

## 3.2 Pembahasan Berdasarkan Research Questions

### 3.2.1 RQ1: Benchmark Hit Rate@K

Hit Rate@K digunakan untuk menilai proporsi kueri yang memperoleh sekurang-kurangnya satu hasil relevan pada daftar K teratas. Untuk setiap kueri, nilainya 1 apabila minimal satu hasil relevan ditemukan dan 0 apabila tidak ada hasil relevan. Nilai akhir merupakan rata-rata seluruh kueri.

$$
\text{HR@}K = \frac{1}{|Q|} \sum_{q \in Q} \mathbb{I}\left(|\text{Top}K(q) \cap G(q)| > 0\right)
$$

Dalam SI-REKTA, Hit Rate@3 menunjukkan bagian judul tugas akhir pada data testing yang memperoleh setidaknya satu dosen yang tercatat sebagai pembimbing dalam tiga rekomendasi pertama. Metrik ini menjawab apakah sistem setidaknya berhasil menampilkan satu pembimbing historis yang sesuai.

Studi rekomendasi berbasis sesi oleh Ludewig dan Jannach melaporkan HR@20 sebesar 0,713 pada dataset RSC15, sedangkan HR@3 pada konfigurasi S-SKNN dicatat sekitar 0,414 dalam bahan awal. Tang et al. mengevaluasi Hit@K pada rentang K=1 hingga 15 untuk rekomendasi pakar dengan jumlah kandidat yang relatif terbatas. Bahan awal juga mencatat hasil Hit@K dari Liu et al. (2025), tetapi urutan nilainya perlu diverifikasi karena Hit Rate kumulatif pada satu run dan kumpulan kueri seharusnya tidak menurun ketika K diperbesar.

Hit Rate@K tidak memiliki ambang universal yang berlaku bagi semua sistem. Nilainya bergantung pada banyaknya kandidat, jumlah hasil yang ditampilkan, jumlah dokumen relevan, dan metode pembentukan kueri. Oleh sebab itu, perbandingan paling kuat dilakukan dengan penelitian yang memiliki karakteristik kandidat dan cutoff yang mendekati SI-REKTA.

**Tabel 3.2 Rentang interpretasi awal Hit Rate@3**

| Rentang HR@3 | Interpretasi awal | Makna dalam rekomendasi |
| --- | --- | --- |
| < 0,40 | Rendah | Sistem relatif sering gagal menemukan pembimbing historis pada tiga hasil teratas. |
| 0,40–0,60 | Cukup | Sistem menemukan pembimbing pada sebagian kueri, tetapi masih banyak kueri yang belum memperoleh hasil relevan. |
| 0,60–0,80 | Baik | Sebagian besar kueri memperoleh sekurang-kurangnya satu dosen relevan. |
| > 0,80 | Sangat baik | Hampir seluruh kueri memperoleh minimal satu dosen relevan dalam Top-3. |

Rentang tersebut merupakan interpretasi awal berdasarkan sintesis yang tersedia, bukan standar resmi. Nilai yang tinggi pada sistem dengan 17 kandidat tidak dapat langsung disamakan dengan nilai pada sistem dengan ribuan kandidat.

### 3.2.2 RQ2: Benchmark Recall@K

Recall@K menilai bagian dari seluruh dokumen relevan yang berhasil dimunculkan pada K peringkat teratas. Tidak seperti Hit Rate, Recall memperhitungkan jumlah keseluruhan dokumen relevan untuk setiap kueri. Dengan demikian, metrik ini dapat membedakan kueri yang hanya menemukan satu dari dua pembimbing dengan kueri yang berhasil menemukan keduanya.

$$
\text{Recall@}K = \frac{1}{|Q|} \sum_{q \in Q} \frac{|\text{Top}K(q) \cap G(q)|}{|G(q)|}
$$

Sebagai ilustrasi, jika satu judul tugas akhir memiliki dua pembimbing dan hanya satu yang muncul dalam Top-3, Recall@3 untuk kueri tersebut adalah 1/2 atau 0,50. Jika kedua pembimbing ditemukan, nilainya 1,00. Sifat ini menjadikan Recall@3 penting bagi SI-REKTA karena label relevansi dapat berisi satu atau dua dosen.

Dalam bahan literatur, Li et al. (2023) melaporkan Recall@3 sebesar 0,96 dan 0,95 pada dua jenis konten pendidikan. Jeong et al. (2020) melaporkan Recall@5 sebesar 0,6736 dan Recall@10 sebesar 0,7109 pada dataset AAN, sedangkan pada FullTextPeerRead nilainya lebih rendah. Hadhiatma et al. (2023) melaporkan Recall@25 sebesar 0,359 dan Recall@50 sebesar 0,437 pada subset DBLP. Liu et al. (2025) disebut memperoleh Recall@20 sebesar 0,76.

Variasi hasil tersebut memperlihatkan bahwa Recall dipengaruhi oleh ukuran K, jumlah hasil relevan per kueri, dan karakteristik korpus. Nilai Recall yang tinggi pada situasi satu relevan per kueri tidak selalu sebanding dengan nilai pada sistem yang harus menemukan beberapa item relevan sekaligus. Perbedaan ini perlu diperhatikan ketika membandingkan penelitian lain dengan SI-REKTA.

**Tabel 3.3 Rentang interpretasi awal Recall@3**

| Rentang Recall@3 | Interpretasi awal | Makna dalam rekomendasi |
| --- | --- | --- |
| < 0,40 | Rendah | Sebagian besar pembimbing yang menjadi label relevansi belum ditemukan. |
| 0,40–0,60 | Cukup | Sebagian pembimbing berhasil ditemukan, tetapi kelengkapannya masih terbatas. |
| 0,60–0,80 | Baik | Sebagian besar pembimbing historis dapat ditemukan pada Top-3. |
| > 0,80 | Sangat baik | Hampir seluruh pembimbing yang tercatat berhasil ditemukan. |

Rentang di atas adalah kategori interpretatif awal, bukan standar universal. Untuk SI-REKTA, jumlah pembimbing relevan per judul dan batas tiga rekomendasi perlu diperhitungkan saat membaca hasilnya.

### 3.2.3 RQ3: Benchmark MRR@K

Mean Reciprocal Rank mengukur rata-rata kebalikan posisi hasil relevan pertama pada setiap kueri. Jika hasil relevan pertama muncul pada peringkat pertama, reciprocal rank bernilai 1; jika muncul pada peringkat kedua bernilai 0,5; dan jika muncul pada peringkat ketiga bernilai sekitar 0,333. Kueri yang tidak menemukan hasil relevan dalam batas K diberi nilai 0.

$$
\text{MRR@}K = \frac{1}{|Q|} \sum_{q \in Q} \text{RR}(q), \quad \text{dengan } \text{RR}(q) = \begin{cases} \dfrac{1}{\text{rank}(q)} & \text{jika } \text{rank}(q) \le K \\ 0 & \text{jika tidak ditemukan} \end{cases}
$$

Pada SI-REKTA, MRR@3 mengukur seberapa awal dosen yang tercatat sebagai pembimbing muncul dalam urutan tiga rekomendasi. Metrik ini tidak mengukur berapa banyak pembimbing yang ditemukan; fokusnya adalah posisi pembimbing relevan pertama.

Cifariello et al. (2019) melaporkan MRR sebesar 0,459 untuk pendekatan WISER dan 0,437 untuk BM25, sedangkan baseline TF-IDF disebut menghasilkan 0,347. Bagheri et al. (2025) melaporkan MRR 0,7857 untuk konfigurasi terbaik dan 0,6958 untuk baseline TF-IDF Cosine pada tugas penugasan reviewer. Wang et al. (2020) melaporkan MRR@5 sebesar 0,5378 dan MRR@10 sebesar 0,5531. Nilai-nilai tersebut memberi konteks pembanding, tetapi cutoff, jumlah kandidat, dan jumlah relevan perlu diperiksa sebelum perbandingan langsung.

Studi dengan ribuan kandidat dapat memperoleh MRR lebih rendah daripada sistem dengan belasan kandidat karena peluang menemukan item relevan pada peringkat awal berbeda. Oleh sebab itu, interpretasi MRR harus mempertimbangkan jumlah kandidat dan protokol evaluasi, bukan hanya membandingkan nilai absolut.

**Tabel 3.4 Rentang interpretasi awal MRR@3**

| Rentang MRR@3 | Interpretasi awal | Makna dalam rekomendasi |
| --- | --- | --- |
| < 0,30 | Rendah | Hasil relevan pertama jarang muncul pada posisi teratas. |
| 0,30–0,50 | Cukup | Hasil relevan pertama ditemukan, tetapi sering berada pada posisi yang lebih rendah. |
| 0,50–0,70 | Baik | Hasil relevan pertama cenderung muncul pada posisi awal. |
| > 0,70 | Sangat baik | Hasil relevan pertama umumnya berada sangat dekat dengan peringkat pertama. |

Rentang tersebut merupakan interpretasi sintesis awal, bukan standar resmi atau batas kelayakan yang berlaku umum.

## 3.3 Sintesis Benchmark dan Posisi Hasil SI-REKTA

Berdasarkan bahan literatur yang tersedia, rentang interpretatif untuk ketiga metrik dapat diringkas sebagai berikut. Pengelompokan ini dimaksudkan sebagai alat bantu membaca hasil, bukan sebagai standar universal. Keabsahan rentang perlu diperkuat dengan verifikasi artikel primer dan pemilihan studi pembanding yang memiliki protokol pengujian serupa.

**Tabel 3.5 Sintesis rentang benchmark awal**

| Metrik | Rendah | Cukup | Baik | Sangat baik |
| --- | --- | --- | --- | --- |
| Hit Rate@3 | < 0,40 | 0,40–0,60 | 0,60–0,80 | > 0,80 |
| Recall@3 | < 0,40 | 0,40–0,60 | 0,60–0,80 | > 0,80 |
| MRR@3 | < 0,30 | 0,30–0,50 | 0,50–0,70 | > 0,70 |

Hasil evaluasi resmi pada notebook SI-REKTA terhadap 113 judul TA uji independen adalah Hit Rate@3 sebesar 0,7965 (79,65%), Recall@3 sebesar 0,7522 (75,22%), dan MRR@3 sebesar 0,6136 (61,36%). Dengan menggunakan rentang interpretatif awal di atas, ketiga nilai tersebut berada pada kategori “baik”. Nilai Hit Rate@3 berada dekat batas atas rentang “baik”, sedangkan Recall@3 dan MRR@3 juga berada di dalam rentang yang sama.

Interpretasi tersebut bersifat indikatif. SI-REKTA menggunakan 17 kandidat dosen dan 113 kueri uji unik dengan cutoff Top-3, sedangkan studi pembanding menggunakan jumlah kandidat, dataset, dan batas K yang beragam. Perbandingan yang lebih kuat perlu memprioritaskan penelitian dengan jumlah kandidat yang mendekati 17, jumlah relevan per kueri yang sebanding, dan cutoff K yang sama atau dapat disesuaikan secara metodologis.

## 3.4 Implikasi dan Keterbatasan Benchmark

Pertama, riwayat pembimbingan dipakai sebagai ground truth, tetapi label historis tidak selalu mewakili seluruh dosen yang secara akademik sesuai dengan suatu topik. Dosen yang tidak tercatat sebagai pembimbing untuk suatu judul tidak otomatis tidak relevan. Kondisi ini dapat membuat sistem dinilai kurang tepat apabila sebenarnya terdapat dosen lain yang kompeten, tetapi tidak tercatat dalam riwayat data.

Kedua, jumlah dokumen relevan per kueri memengaruhi Recall. Pada judul dengan dua pembimbing, sistem harus menemukan keduanya untuk memperoleh Recall penuh. Hit Rate cukup mencatat keberhasilan ketika salah satu ditemukan, sedangkan MRR hanya memperhitungkan posisi pembimbing relevan pertama. Karena itu, ketiga metrik memberikan sudut pandang yang berbeda dan perlu dibaca bersama.

Ketiga, nilai pada cutoff yang berbeda tidak boleh dibandingkan secara langsung tanpa penyesuaian. HR@3, Recall@3, dan MRR@3 tidak identik dengan HR@10, Recall@20, atau MRR tanpa cutoff. Jumlah kandidat dan aturan pemilihan kandidat juga perlu dijelaskan.

Keempat, nilai kuartil pada matriks awal masih berupa estimasi dan perlu diverifikasi. Satu studi dalam matriks merupakan publikasi konferensi, sementara beberapa studi yang lebih lama dapat berfungsi sebagai literatur dasar tetapi tidak memenuhi prioritas tahun 2020–2026. Oleh sebab itu, daftar tersebut belum dapat diklaim sebagai 15 jurnal Scopus Q1/Q2 yang telah lolos verifikasi.

Kelima, nilai Hit@K yang dikutip dari Liu et al. (2025) perlu diperiksa kembali pada artikel asli. Jika Hit@K dihitung secara kumulatif pada run yang sama, nilai pada cutoff yang lebih besar semestinya tidak lebih rendah daripada cutoff yang lebih kecil. Ketidaksesuaian tersebut mengindikasikan kemungkinan perbedaan definisi metrik, kesalahan transkripsi, atau kesalahan pembacaan hasil.

---

# BAB 4: KESIMPULAN

## 4.1 Kesimpulan Berdasarkan Research Questions

Berdasarkan sintesis awal, Hit Rate@K digunakan untuk melihat seberapa sering sistem menampilkan sekurang-kurangnya satu hasil relevan dalam sejumlah rekomendasi teratas. Dalam SI-REKTA, Hit Rate@3 menggambarkan persentase judul tugas akhir yang memperoleh minimal satu dosen pembimbing historis pada tiga rekomendasi pertama.

Recall@K melengkapi Hit Rate dengan mengukur seberapa banyak seluruh dokumen relevan yang berhasil ditemukan. Metrik ini sangat penting dalam SI-REKTA karena satu judul tugas akhir dapat memiliki dua pembimbing. Keberhasilan menemukan satu pembimbing belum berarti seluruh pembimbing yang tercatat telah ditemukan.

MRR@K menilai posisi hasil relevan pertama. Nilai yang lebih tinggi menunjukkan bahwa dosen relevan cenderung muncul pada peringkat yang lebih awal. MRR tidak menggambarkan jumlah seluruh pembimbing yang ditemukan, sehingga perlu dibaca bersama Recall@K dan Hit Rate@K.

Hasil evaluasi SI-REKTA (Hit Rate@3 79,65%, Recall@3 75,22%, dan MRR@3 61,36%) berada pada kategori “baik” jika dibandingkan secara indikatif dengan rentang benchmark awal yang disusun dari bahan literatur. Kesimpulan ini belum dapat diperlakukan sebagai penilaian final sebelum artikel primer, kuartil jurnal, dan kesetaraan protokol evaluasi diverifikasi.

## 4.2 Keterbatasan Tinjauan Literatur

Tinjauan awal masih memiliki beberapa keterbatasan. Pertama, catatan jumlah artikel pada tahapan PRISMA belum konsisten. Kedua, status kuartil sejumlah jurnal belum dibuktikan melalui sumber pemeringkatan resmi. Ketiga, tidak semua artikel melaporkan nilai metrik dengan cutoff yang sama, dan sebagian hanya mencantumkan MRR tanpa batas K. Keempat, domain penelitian beragam, mulai dari rekomendasi sesi, sitasi, konten pendidikan, pencarian pakar, hingga penugasan reviewer. Perbedaan domain dan ukuran kandidat dapat memengaruhi nilai metrik.

Selain itu, sejumlah angka yang dicantumkan dalam hasil penelusuran awal belum diperiksa kembali secara langsung pada tabel atau persamaan artikel primer. Karena itu, hasil sintesis dan klasifikasi benchmark masih bersifat awal dan memerlukan verifikasi sebelum digunakan sebagai bukti final dalam laporan akademik.

## 4.3 Rekomendasi Penelitian Selanjutnya

Penelitian selanjutnya perlu memverifikasi kembali semua artikel melalui halaman penerbit, DOI, dan sumber pemeringkatan Scopus/SJR. Catatan pencarian perlu disimpan agar jumlah artikel pada diagram PRISMA dapat direproduksi. Studi yang dijadikan pembanding utama sebaiknya memiliki jumlah kandidat, jumlah kueri, cutoff K, dan jumlah dokumen relevan per kueri yang mendekati kondisi SI-REKTA.

Untuk memperkuat validitas evaluasi, label pembimbing historis dapat ditinjau bersama pihak akademik atau pakar bidang keilmuan. Langkah ini membantu mengidentifikasi kemungkinan dosen lain yang relevan tetapi tidak tercatat sebagai pembimbing pada data historis. Pengujian dengan beberapa pembagian data juga dapat dipertimbangkan agar hasil tidak hanya bergantung pada satu pembagian training-testing.

---

# DAFTAR PUSTAKA

Bagheri, F., Buscaldi, D., & Recupero, D. R. (2025). Leveraging knowledge graphs and LLMs for content-based reviewer assignment. *Journal of Intelligent Information Systems*, 64, 349–377. https://doi.org/10.1007/s10844-025-01004-9

Bassani, E., & Romelli, L. (2022). ranx.fuse: A Python Library for Metasearch. *Proceedings of the ACM International Conference on Information and Knowledge Management*, 4808–4812. https://doi.org/10.1145/3511808.3557207

Beel, J., Gipp, B., Langer, S., & Breitinger, C. (2015). Research-paper recommender systems: A literature survey. *International Journal on Digital Libraries*, 17, 305–338. https://doi.org/10.1007/s00799-015-0156-0

Castells, P., & Moffat, A. (2022). Offline recommender system evaluation: Challenges and new directions. *AI Magazine*, 43, 225–238. https://doi.org/10.1002/aaai.12051

Cifariello, P., Ferragina, P., & Ponza, M. (2019). WISER: A semantic approach for expert finding in academia based on entity linking. *Information Systems*, 82, 1–16. https://doi.org/10.1016/j.is.2018.12.003

de Campos, L. M., Fernández-Luna, J. M., Huete, J. F., Ribadas, F. J., & Bolaños, N. (2024). Information Retrieval and Machine Learning Methods for Academic Expert Finding. *Algorithms*, 17(2), 51. https://doi.org/10.3390/a17020051

Fan, Y.-C., Ji, Y., Zhang, J., & Sun, A. (2024). Our Model Achieves Excellent Performance on MovieLens: What Does It Mean? *ACM Transactions on Information Systems*, 42. https://doi.org/10.1145/3675163

Hadhiatma, A., Azhari, A., & Suyanto, Y. (2023). A Scientific Paper Recommendation Framework Based on Multi-Topic Communities and Modified PageRank. *IEEE Access*, 11, 25303–25317. https://doi.org/10.1109/access.2023.3251189

Haruna, K., Ismail, M. A., Damiasih, D., Sutopo, J., & Herawan, T. (2017). A collaborative approach for research paper recommender system. *PLoS ONE*, 12, e0184516. https://doi.org/10.1371/journal.pone.0184516

Husain, O., Salim, N. B., Alias, R. A., Abdelsalam, S., & Hassan, A. (2019). Expert Finding Systems: A Systematic Review. *Applied Sciences*, 9, 4250. https://doi.org/10.3390/app9204250

Jeong, C., Jang, S., Park, E., & Choi, S. (2020). A context-aware citation recommendation model with BERT and graph convolutional networks. *Scientometrics*, 124, 1907–1922. https://doi.org/10.1007/s11192-020-03561-y

Jin, H., Zhang, P., Dong, H., Shao, M., & Zhu, Y. (2021). Personalized Scholar Recommendation Based on Multi-Dimensional Features. *Applied Sciences*, 11, 8664. https://doi.org/10.3390/app11188664

Krichene, W., & Rendle, S. (2022). On sampled metrics for item recommendation. *Communications of the ACM*, 65, 75–83. https://doi.org/10.1145/3535335

Li, X., Henriksson, A., Duneld, M., Nouri, J., & Wu, Y. (2023). Evaluating Embeddings from Pre-Trained Language Models and Knowledge Graphs for Educational Content Recommendation. *Future Internet*, 16(1), 12. https://doi.org/10.3390/fi16010012

Liu, K., Zhang, Y. T., Pan, R., Gao, T., & Wang, H. (2025). Academic literature recommendation in large-scale citation networks enhanced by large language models. *Scientometrics*, 130, 5143–5169. https://doi.org/10.1007/s11192-025-05420-0

Ludewig, M., & Jannach, D. (2018). Evaluation of session-based recommendation algorithms. *User Modeling and User-Adapted Interaction*, 28, 331–390. https://doi.org/10.1007/s11257-018-9209-6

Ludewig, M., Mauro, N., Latifi, S., & Jannach, D. (2020). Empirical analysis of session-based recommendation algorithms. *User Modeling and User-Adapted Interaction*, 31, 149–181. https://doi.org/10.1007/s11257-020-09277-1

Menon, A. P., Davis, T. J., Hegde, M., Näpflin, N. C., Anjum, A., Barman, S. A., DeBlasio, D., Eranti, P., Nebel, J., Mojica, N. S., Shome, S., Welch, L. R., Kilpatrick, A. M., & Rahman, F. (2026). Quantifying domain-specific relevance of computational biology Wikipedia articles using TF-IDF and cosine similarity. *Bioinformatics*, 42. https://doi.org/10.1093/bioinformatics/btag278

Page, M. J., McKenzie, J. E., Bossuyt, P. M., Boutron, I., Hoffmann, T., Mulrow, C. D., Shamseer, L., Tetzlaff, J., Akl, E. A., Brennan, S., Chou, R., Glanville, J., Grimshaw, J., Hróbjartsson, A., Lalu, M. M., Li, T., Loder, E., Mayo-Wilson, E., McDonald, S., ... Moher, D. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. *BMJ*, 372, n71. https://doi.org/10.1136/bmj.n71

Ray, S. (2007). Selecting a doctoral dissertation supervisor: Analytical hierarchy approach to the multiple criteria problem. *International Journal of Doctoral Studies*, 2, 23–32. https://doi.org/10.28945/55

Sakib, N., Ahmad, R. B., & Haruna, K. (2020). A Collaborative Approach Toward Scientific Paper Recommendation Using Citation Context. *IEEE Access*, 8, 51246–51255. https://doi.org/10.1109/access.2020.2980589

Sakib, N., Ahmad, R. B., Ahsan, M., Based, M. A., Haruna, K., Haider, J., & Gurusamy, S. (2021). A Hybrid Personalized Scientific Paper Recommendation Approach Integrating Public Contextual Metadata. *IEEE Access*, 9, 83080–83091. https://doi.org/10.1109/access.2021.3086964

Sheridan, P. J., Ahmed, Z., & Farooque, A. A. (2025). A Fisher’s Exact Test Justification of the TF–IDF Term-Weighting Scheme. *The American Statistician*, 80, 146–156. https://doi.org/10.1080/00031305.2025.2539241

Tang, W., Lu, T., Li, D., Gu, H., & Gu, N. (2020). Hierarchical Attentional Factorization Machines for Expert Recommendation in Community Question Answering. *IEEE Access*, 8, 35331–35343. https://doi.org/10.1109/access.2020.2974893

Venkatesan, V. K., Mahesh, T. R., Batyuk, A. Y., Barna, A., & Havrysh, B. (2023). High-Performance Artificial Intelligence Recommendation of Quality Research Papers Using Effective Collaborative Approach. *Systems*, 11(2), 81. https://doi.org/10.3390/systems11020081

Wang, W. W., Tang, T., Xia, F., Gong, Z., Chen, Z., & Liu, H. (2020). Collaborative Filtering With Network Representation Learning for Citation Recommendation. *IEEE Transactions on Big Data*, 8, 1233–1246. https://doi.org/10.1109/tbdata.2020.3034976

Zangerle, E., & Bauer, C. (2022). Evaluating recommender systems: Survey and framework. *ACM Computing Surveys*, 55. https://doi.org/10.1145/3556536

Zhang, M., Liu, Z., Sun, J., & Silva, T. (2015). A research analytics framework-supported recommendation approach for supervisor selection. *British Journal of Educational Technology*, 47, 403–420. https://doi.org/10.1111/bjet.12244

Zhu, J., Patra, B. G., Wu, H., & Yaseen, A. S. (2023). A novel NIH research grant recommender using BERT. *PLoS ONE*, 18, e0278636. https://doi.org/10.1371/journal.pone.0278636

Павлюк, Д. Н., & Жучкова, С. В. (2025). Choosing to succeed? Insights into doctoral students’ supervisor selection and its outcomes. *PLoS ONE*, 20, e0328471. https://doi.org/10.1371/journal.pone.0328471
