# SYSTEMATIC LITERATURE REVIEW
## BENCHMARK EVALUASI SISTEM REKOMENDASI DOSEN PEMBIMBING TUGAS AKHIR SI-REKTA MENGGUNAKAN HIT RATE@K, RECALL@K, DAN MRR@K

Disusun untuk mendukung pengembangan **SI-REKTA (Sistem Rekomendasi Dosen Pembimbing Tugas Akhir)**  
Departemen Sistem Informasi, Fakultas Teknologi Informasi, Universitas Andalas  
Padang, 2026

---

## GLOSARIUM

| Istilah | Pengertian |
|---|---|
| **Information Retrieval (IR)** | Bidang yang mempelajari cara menemukan dokumen atau informasi relevan dari sekumpulan data berdasarkan suatu kueri. |
| **Recommender System** | Sistem yang menyusun dan menyampaikan saran item, dokumen, atau individu berdasarkan kebutuhan dan karakteristik pengguna. |
| **Hit Rate@K (HR@K)** | Proporsi kueri yang memperoleh setidaknya satu hasil relevan pada K peringkat teratas. Setiap kueri bernilai 1 jika ada hasil relevan dan 0 jika tidak. |
| **Recall@K** | Proporsi seluruh dokumen relevan yang berhasil ditemukan di antara K hasil teratas. Metrik ini penting ketika satu kueri memiliki lebih dari satu hasil relevan. |
| **MRR@K** | Rata-rata nilai kebalikan dari peringkat hasil relevan pertama dalam batas K. Nilai yang semakin tinggi menunjukkan hasil relevan pertama cenderung muncul di posisi lebih atas. |
| **Top-K** | Sejumlah K hasil dengan peringkat tertinggi yang ditampilkan sistem. Top-3 berarti tiga hasil rekomendasi teratas. |
| **Qrels** | Kumpulan penilaian relevansi yang menyimpan pasangan kueri dan dokumen beserta label relevansinya sebagai acuan evaluasi. |
| **Run** | Kumpulan hasil sistem yang berisi dokumen kandidat dan skor pemeringkatan untuk setiap kueri. |
| **TF-IDF** | *Term Frequency-Inverse Document Frequency*, yaitu metode pembobotan kata berdasarkan frekuensi kemunculannya dalam dokumen dan kelangkaannya dalam koleksi. |
| **Cosine Similarity** | Ukuran kemiripan dua vektor berdasarkan sudut di antara keduanya. Dalam representasi TF-IDF, nilai yang lebih tinggi menunjukkan kemiripan teks yang lebih besar. |
| **Relevance Judgment** | Penilaian yang menentukan apakah suatu dokumen dianggap relevan terhadap sebuah kueri. |
| **Multiple Relevant Documents** | Kondisi ketika satu kueri memiliki lebih dari satu dokumen yang dinilai relevan, seperti satu judul tugas akhir dengan dua pembimbing. |

---

# BAB 1: PENDAHULUAN

## 1.1 Latar Belakang

Penentuan dosen pembimbing tugas akhir merupakan bagian penting dalam proses akademik karena kesesuaian antara topik penelitian dan kompetensi pembimbing dapat memengaruhi kualitas arahan serta kelancaran penyelesaian tugas akhir. Pemilihan yang hanya mengandalkan perkiraan atau pertimbangan manual berpotensi menimbulkan ketidaksesuaian bidang keahlian. Sejumlah penelitian mengenai pemilihan pembimbing dan pencarian pakar akademik menunjukkan bahwa informasi mengenai rekam jejak penelitian dapat dimanfaatkan untuk membantu proses pencocokan tersebut (Zhang et al., 2015; Ray, 2007; Husain et al., 2019).

Sistem rekomendasi berbasis Information Retrieval dapat membantu proses ini dengan membandingkan topik yang diajukan mahasiswa terhadap profil keahlian dosen. Profil tersebut dapat dibentuk dari publikasi ilmiah maupun riwayat pembimbingan. SI-REKTA menerapkan pendekatan *content-based* dengan TF-IDF untuk merepresentasikan teks dan Cosine Similarity untuk menghitung tingkat kemiripan antara judul tugas akhir dan profil dosen. Pemanfaatan teks publikasi memberikan sumber informasi tambahan untuk menggambarkan bidang penelitian dosen, sedangkan riwayat tugas akhir menyediakan informasi mengenai pengalaman pembimbingan.

Penilaian sistem rekomendasi berbasis pemeringkatan tidak cukup dilakukan dengan melihat apakah sebuah prediksi benar atau salah sebagaimana pada klasifikasi. Evaluasi juga perlu mempertimbangkan apakah hasil relevan muncul di dalam sejumlah rekomendasi teratas, seberapa banyak hasil relevan yang berhasil ditemukan, dan seberapa tinggi posisi hasil relevan pertama. Oleh karena itu, tinjauan ini memusatkan perhatian pada tiga metrik, yaitu Hit Rate@K, Recall@K, dan Mean Reciprocal Rank (MRR@K). Pemilihan metrik tersebut sejalan dengan kajian evaluasi sistem rekomendasi dan pencarian informasi yang menekankan pentingnya kesesuaian metrik dengan tujuan sistem (Zangerle & Bauer, 2022; Castells & Moffat, 2022).

Tantangan dalam menetapkan benchmark adalah bahwa nilai metrik dipengaruhi oleh karakteristik data, jumlah kandidat, jumlah dokumen relevan untuk setiap kueri, serta batas K yang digunakan. Dengan demikian, nilai dari dua penelitian tidak selalu dapat dibandingkan secara langsung apabila protokol evaluasinya berbeda. Kajian mengenai evaluasi offline juga memperingatkan bahwa perbedaan prosedur pengujian dapat menghasilkan kesimpulan yang menyesatkan (Krichene & Rendle, 2022; Fan et al., 2024).

## 1.2 Tujuan Tinjauan Literatur

Tinjauan literatur ini bertujuan mengidentifikasi nilai aktual Hit Rate@K, Recall@K, dan MRR@K yang dilaporkan dalam penelitian terdahulu; memahami konteks data dan metode yang melatarbelakangi nilai tersebut; serta menyusun rentang pembanding yang dapat membantu menginterpretasikan hasil evaluasi SI-REKTA. Benchmark yang dihasilkan diposisikan sebagai acuan perbandingan, bukan sebagai ambang kelayakan universal.

## 1.3 Research Questions

- **RQ1:** Berapa nilai Hit Rate@K yang diperoleh penelitian terdahulu pada sistem rekomendasi berbasis ranking, dan bagaimana rentang nilainya digunakan untuk menilai tingkat keberhasilan sistem?
- **RQ2:** Berapa nilai Recall@K yang diperoleh penelitian terdahulu, dan bagaimana tingkat kelengkapan rekomendasi dikategorikan berdasarkan hasil evaluasi tersebut?
- **RQ3:** Berapa nilai Mean Reciprocal Rank (MRR@K) yang diperoleh penelitian terdahulu, dan bagaimana nilai tersebut menggambarkan kualitas posisi hasil rekomendasi?

---

# BAB 2: METODOLOGI SYSTEMATIC LITERATURE REVIEW

## 2.1 Protokol PRISMA

Tinjauan ini menggunakan PRISMA 2020 sebagai pedoman pelaporan proses identifikasi, penyaringan, penilaian kelayakan, dan penetapan artikel yang disertakan. Pedoman PRISMA membantu penulis menjelaskan secara transparan alasan pemilihan studi dan tahapan yang ditempuh dalam tinjauan sistematis (Page et al., 2021).

## 2.2 Strategi Penelusuran Literatur

Penelusuran dilakukan melalui Scopus, Web of Science, IEEE Xplore, ACM Digital Library, SpringerLink, ScienceDirect, dan Google Scholar. Kata kunci disusun dengan menggabungkan istilah mengenai pencarian pakar, rekomendasi pembimbing, sistem rekomendasi, serta metrik evaluasi ranking:
- `("expert finding" OR "expert recommendation" OR "supervisor recommendation") AND ("hit rate" OR "recall" OR "MRR" OR "mean reciprocal rank") AND ("ranking" OR "information retrieval")`
- `("recommender system" OR "recommendation system") AND ("Hit Rate@K" OR "Recall@K" OR "MRR@K") AND ("academic" OR "scholarly")`
- `("TF-IDF" OR "cosine similarity") AND ("thesis" OR "dissertation" OR "supervisor") AND ("recommendation")`
- `("session-based recommendation" OR "top-N recommendation") AND ("hit rate" OR "MRR") AND ("evaluation")`

Rentang publikasi mencakup tahun 2015–2026 dengan penekanan pada penelitian tahun 2020–2026. Literatur yang lebih lama dipakai sebagai landasan konseptual dan pembanding dasar.

## 2.3 Kriteria Inklusi dan Eksklusi

Kriteria inklusi mencakup artikel *peer-reviewed* yang melaporkan nilai numerik sekurang-kurangnya satu dari tiga metrik target, membahas sistem berbasis ranking atau rekomendasi Top-N, serta menyediakan informasi metode dan hasil eksperimen. Kriteria eksklusi mencakup artikel yang hanya melaporkan metrik non-ranking, tidak menyajikan hasil numerik, merupakan duplikat, atau tidak memenuhi persyaratan indeksasi yang ditetapkan.

## 2.4 Hasil Seleksi Artikel

Matriks 15 studi pada Bab 3 merangkum literatur pembanding yang dipetakan untuk memahami rentang nilai Hit Rate@K, Recall@K, dan MRR@K lintas domain akademik dan sistem rekomendasi berbasis ranking.

---

# BAB 3: HASIL DAN PEMBAHASAN

## 3.1 Matriks Sintesis Literatur

**Tabel 3.1 Matriks Awal Sintesis Literatur**

| No | Referensi dan Publikasi | Data dan Pendekatan | Metrik serta Hasil yang Dilaporkan | Keterkaitan dan Catatan |
|---:|---|---|---|---|
| 1 | Ludewig & Jannach (2018), *User Modeling and User-Adapted Interaction* | Dataset RSC15, TMALL, dan CLEF; algoritma rekomendasi sesi (SMF, S-SKNN). | HR@20 = 0,713; MRR@20 = 0,309 pada RSC15; HR@3 sekitar 0,414 pada S-SKNN. | Relevan sebagai pembanding ranking, namun domain e-commerce. |
| 2 | Ludewig et al. (2020), *User Modeling and User-Adapted Interaction* | Membandingkan 12 algoritma rekomendasi sesi (KNN dan neural). | HR@K dan MRR@K; metode sederhana dapat menyamai atau melampaui metode neural. | Menunjukkan kompleksitas model tidak selalu menjamin evaluasi lebih tinggi. |
| 3 | Cifariello et al. (2019), *Information Systems* | Dataset TU (977 pakar, 1.266 kueri); BM25, entity linking, profil graf (WISER). | MRR = 0,459 (WISER), 0,437 (BM25), baseline TF-IDF = 0,347. | Sangat dekat pada pencarian pakar akademik berbasis profil publikasi. |
| 4 | Tang et al. (2020), *IEEE Access* | Stack Overflow dan Math (~15 kandidat per kueri); factorization machines + attention. | Hit@K (K=1–15) dan peningkatan relatif 13,8% pada MRR. | Jumlah kandidat mendekati 17 dosen SI-REKTA. |
| 5 | Wang et al. (2020), *IEEE Transactions on Big Data* | DBLP dan APS; collaborative filtering + network representation learning. | MRR@5 = 0,5378; MRR@10 = 0,5531; Recall@10 = 0,2452 pada DBLP. | Relevan untuk evaluasi rekomendasi dokumen akademik. |
| 6 | Haruna et al. (2017), *PLoS ONE* | CiteSeer; collaborative filtering berbasis sitasi. | Recall, F1, MAP, dan MRR meningkat dibanding baseline. | Literatur dasar rekomendasi makalah ilmiah. |
| 7 | Sakib et al. (2021), *IEEE Access* | CiteSeer (30 kueri uji); hybrid content-based dan collaborative filtering. | Precision, Recall, F1, MAP, dan MRR. | Konteks rekomendasi publikasi ilmiah relevan dengan data riset dosen. |
| 8 | Bagheri et al. (2025), *Journal of Intelligent Information Systems* | 663 makalah, 524 reviewer (3 reviewer relevan per makalah); knowledge graph, LLM, Cosine-Jaccard. | MRR terbaik = 0,7857; baseline TF-IDF Cosine = 0,6958. | Sangat relevan: penugasan reviewer, profil publikasi, dan baseline TF-IDF Cosine. |
| 9 | Jeong et al. (2020), *Scientometrics* | AAN (973 kueri) dan FullTextPeerRead (2.559 kueri); BERT + GCN. | Recall@5 = 0,6736 dan Recall@10 = 0,7109 (AAN); Recall@5 = 0,4864 (FullTextPeerRead). | Mendukung kajian Recall@K pada tugas multi-relevan. |
| 10 | Li et al. (2023), *Future Internet* | Konten pendidikan digital; embedding bahasa + knowledge graph. | Recall@3 = 0,96 (kuis) dan 0,95 (pertanyaan); MRR = 0,87 dan 0,86. | Pembanding Top-3 dengan kandidat terbatas dan satu relevan per kueri. |
| 11 | Liu et al. (2025), *Scientometrics* | Jaringan sitasi 190.381 artikel dan 1.500 kueri uji; jaringan sitasi + LLM. | Recall@20 = 0,76 (angka Hit@K pada bahan awal perlu verifikasi naskah primer). | Relevan pada rekomendasi literatur akademik skala besar. |
| 12 | Zhu et al. (2023), *PLoS ONE* | Publikasi dan hibah NIH; BERT vs TF-IDF, BM25, doc2vec, Naive Bayes. | Recall@1 = 0,81 (BERT) dan 0,69 (TF-IDF); MRR = 0,93 dan 0,86. | Pembanding representasi teks dan baseline TF-IDF di domain riset. |
| 13 | Hadhiatma et al. (2023), *IEEE Access* | DBLP (200 kueri, korpus besar); komunitas multi-topik + Modified PageRank. | Recall@25 = 0,359; Recall@50 = 0,437; MRR@50 = 0,145. | Menunjukkan kandidat sangat besar menurunkan metrik ranking. |
| 14 | Shehzad & Jannach (2024), *LNCS* | 8 model GNN vs KNN dan sequential rules pada 3 dataset sesi. | Evaluasi menggunakan MRR dan Hit Rate. | Pembanding metodologis (prosiding/seri konferensi). |
| 15 | Bojorque et al. (2026), *Algorithms* | MovieLens 1M; model linear, random forest, matrix factorization, GNN. | Recall@10 = 0,7458 untuk MF-BPR. | Pembanding umum sistem rekomendasi (domain film, K=10). |

## 3.2 Pembahasan Berdasarkan Research Questions

### 3.2.1 RQ1: Benchmark Hit Rate@K
Hit Rate@K menilai proporsi kueri yang memperoleh sekurang-kurangnya satu hasil relevan pada K peringkat teratas:
$$\text{HR@}K = \frac{1}{|Q|} \sum_{q \in Q} \mathbb{I}(|\text{Top}K(q) \cap G(q)| > 0)$$

### 3.2.2 RQ2: Benchmark Recall@K
Recall@K menilai proporsi seluruh dokumen relevan yang berhasil ditemukan pada K peringkat teratas:
$$\text{Recall@}K = \frac{1}{|Q|} \sum_{q \in Q} \frac{|\text{Top}K(q) \cap G(q)|}{|G(q)|}$$

### 3.2.3 RQ3: Benchmark MRR@K
Mean Reciprocal Rank mengukur rata-rata kebalikan posisi hasil relevan pertama dalam batas K:
$$\text{MRR@}K = \frac{1}{|Q|} \sum_{q \in Q} \text{RR}(q)$$

## 3.3 Sintesis Benchmark dan Posisi Hasil SI-REKTA

**Tabel 3.2 Sintesis Rentang Benchmark Awal untuk Top-3**

| Metrik | Rendah | Cukup | Baik | Sangat Baik |
|---|---|---|---|---|
| **Hit Rate@3** | < 0,40 | 0,40–0,60 | 0,60–0,80 | > 0,80 |
| **Recall@3** | < 0,40 | 0,40–0,60 | 0,60–0,80 | > 0,80 |
| **MRR@3** | < 0,30 | 0,30–0,50 | 0,50–0,70 | > 0,70 |

Hasil evaluasi resmi model SI-REKTA pada 113 judul TA uji independen (17 kandidat dosen, cutoff Top-3) adalah **Hit Rate@3 sebesar 0,7965 (79,65%)**, **Recall@3 sebesar 0,7522 (75,22%)**, dan **MRR@3 sebesar 0,6136 (61,36%)**. Berdasarkan rentang interpretatif pada Tabel 3.2, ketiga metrik tersebut berada pada kategori **"Baik"**, dengan Hit Rate@3 berada tepat di batas atas rentang "Baik" mendekati kategori "Sangat Baik". Interpretasi ini bersifat indikatif dan tetap harus dibaca bersama konteks jumlah kandidat (17 dosen), jumlah kueri (113 judul uji), serta cutoff Top-3.

## 3.4 Implikasi dan Keterbatasan Benchmark

1. Label pembimbing historis dipakai sebagai *ground truth*, namun dosen yang tidak tercatat pada riwayat lama tidak otomatis tidak kompeten pada topik terkait.
2. Jumlah pembimbing relevan per kueri (1 atau 2 dosen) memengaruhi Recall@3, sehingga Hit Rate@3, Recall@3, dan MRR@3 perlu dibaca bersama.
3. Nilai pada cutoff K dan jumlah kandidat yang berbeda tidak dapat dibandingkan secara langsung tanpa memperhatikan protokol evaluasi masing-masing studi.

---

# BAB 4: KESIMPULAN

Berdasarkan sintesis literatur, ketiga metrik evaluasi (Hit Rate@3, Recall@3, dan MRR@3) saling melengkapi untuk menilai keberhasilan pencarian awal, kelengkapan pembimbing relevan, dan ketepatan urutan peringkat pada sistem rekomendasi pembimbing tugas akhir. Hasil evaluasi akhir SI-REKTA (**Hit Rate@3 = 79,65%**, **Recall@3 = 75,22%**, **MRR@3 = 61,36%**) berada pada kategori **"Baik"** secara indikatif terhadap rentang benchmark literatur.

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

Sheridan, P. J., Ahmed, Z., & Farooque, A. A. (2025). A Fisher's Exact Test Justification of the TF-IDF Term-Weighting Scheme. *The American Statistician*, 80, 146–156. https://doi.org/10.1080/00031305.2025.2539241

Tang, W., Lu, T., Li, D., Gu, H., & Gu, N. (2020). Hierarchical Attentional Factorization Machines for Expert Recommendation in Community Question Answering. *IEEE Access*, 8, 35331–35343. https://doi.org/10.1109/access.2020.2974893

Venkatesan, V. K., Mahesh, T. R., Batyuk, A. Y., Barna, A., & Havrysh, B. (2023). High-Performance Artificial Intelligence Recommendation of Quality Research Papers Using Effective Collaborative Approach. *Systems*, 11(2), 81. https://doi.org/10.3390/systems11020081

Wang, W. W., Tang, T., Xia, F., Gong, Z., Chen, Z., & Liu, H. (2020). Collaborative Filtering With Network Representation Learning for Citation Recommendation. *IEEE Transactions on Big Data*, 8, 1233–1246. https://doi.org/10.1109/tbdata.2020.3034976

Zangerle, E., & Bauer, C. (2022). Evaluating recommender systems: Survey and framework. *ACM Computing Surveys*, 55. https://doi.org/10.1145/3556536

Zhang, M., Liu, Z., Sun, J., & Silva, T. (2015). A research analytics framework-supported recommendation approach for supervisor selection. *British Journal of Educational Technology*, 47, 403–420. https://doi.org/10.1111/bjet.12244

Zhu, J., Patra, B. G., Wu, H., & Yaseen, A. S. (2023). A novel NIH research grant recommender using BERT. *PLoS ONE*, 18, e0278636. https://doi.org/10.1371/journal.pone.0278636
