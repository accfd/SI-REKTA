import React, { useState, useEffect } from 'react';
import {
  AlertCircle,
  Target,
  Layers,
  Cpu,
  Database,
  BarChart3,
  ShieldAlert,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  Globe,
  Server,
  HardDrive,
  GitBranch,
  Workflow,
  GraduationCap,
  Building2,
  Sliders,
  RefreshCw,
} from 'lucide-react';
import type { ModelInfo } from '../types';
import { api } from '../services/api';

interface InformasiPageProps {
  setActiveTab?: (tab: string) => void;
}

const SECTION_LINKS = [
  { id: 'masalah-tujuan', label: 'Masalah & Tujuan' },
  { id: 'arsitektur', label: 'Arsitektur' },
  { id: 'alur-kerja', label: 'Alur Kerja' },
  { id: 'metode-ml', label: 'Metode ML' },
  { id: 'dataset', label: 'Dataset' },
  { id: 'evaluasi', label: 'Evaluasi' },
  { id: 'integrasi', label: 'Integrasi SI' },
  { id: 'manfaat-batasan', label: 'Manfaat & Batasan' },
];

const PROBLEMS = [
  {
    title: 'Pencarian Masih Manual',
    desc: 'Mahasiswa harus membuka dan membaca riwayat bimbingan serta publikasi 17 dosen satu per satu.',
  },
  {
    title: 'Perbandingan Membutuhkan Waktu',
    desc: 'Mahasiswa perlu membandingkan banyak judul TA dan publikasi untuk memahami bidang keahlian setiap dosen.',
  },
  {
    title: 'Belum Ada Rekomendasi Terpusat',
    desc: 'Belum tersedia alat pencocokan otomatis yang membantu mahasiswa menemukan dosen berdasarkan rencana topik TA.',
  },
];

const GOALS = [
  {
    title: 'Integrasi Data Akademik',
    desc: 'Menggabungkan data riwayat bimbingan TA dan publikasi ilmiah dosen dalam satu sistem.',
  },
  {
    title: 'Rekomendasi Dosen',
    desc: 'Menampilkan tiga dosen dengan tingkat kemiripan tertinggi berdasarkan judul atau topik TA yang dimasukkan mahasiswa.',
  },
  {
    title: 'Penelusuran Informasi Dosen',
    desc: 'Memberikan akses ke kata kunci keahlian, riwayat bimbingan TA, dan publikasi dosen.',
  },
];

const OFFLINE_STEPS = [
  {
    no: '1',
    title: 'Pengumpulan Data',
    desc: 'Mengambil data riwayat bimbingan TA dan publikasi ilmiah dosen dari sumber data jurusan.',
  },
  {
    no: '2',
    title: 'Pembersihan dan Persiapan Data',
    desc: 'Membersihkan data kosong, memotong ekor sitasi jurnal, menyeragamkan penulisan nama dosen, dan menyusun relasi dokumen.',
  },
  {
    no: '3',
    title: 'Text Preprocessing',
    desc: 'Mengubah huruf ke kecil, menghapus tanda baca, dan menyaring kata henti akademik sebelum pembentukan fitur.',
  },
  {
    no: '4',
    title: 'Pembentukan Fitur TF-IDF',
    desc: 'Mengubah dokumen teks training menjadi representasi angka berdasarkan bobot kata tunggal dan frasa dua kata.',
  },
  {
    no: '5',
    title: 'Pembentukan Profil Keahlian Dosen',
    desc: 'Merata-ratakan vektor dokumen training milik setiap dosen lalu menerapkan normalisasi L2 untuk membentuk 17 vektor profil.',
  },
];

const REALTIME_STEPS = [
  {
    no: '1',
    title: 'Input Judul TA',
    desc: 'Mahasiswa memasukkan judul atau rencana topik TA (6 sampai 30 kata).',
  },
  {
    no: '2',
    title: 'Preprocessing Teks',
    desc: 'Sistem membersihkan dan menyaring teks masukan dengan aturan yang sama seperti saat pelatihan.',
  },
  {
    no: '3',
    title: 'Transformasi TF-IDF',
    desc: 'Teks diubah menjadi vektor fitur menggunakan kamus dan bobot IDF dari data training.',
  },
  {
    no: '4',
    title: 'Hitung Cosine Similarity',
    desc: 'Vektor masukan dibandingkan terhadap seluruh 17 vektor profil keahlian dosen.',
  },
  {
    no: '5',
    title: 'Urutkan Top-3',
    desc: 'Sistem mengurutkan nilai kemiripan dan menampilkan tiga rekomendasi dosen teratas.',
  },
];

const TFIDF_SETTINGS = [
  {
    param: 'lowercase',
    value: 'True',
    source: 'Diatur di notebook',
    note: 'Menyeragamkan seluruh teks menjadi huruf kecil.',
  },
  {
    param: 'ngram_range',
    value: '(1, 2)',
    source: 'Diatur di notebook',
    note: 'Mengambil unigram (1 kata) dan bigram (frasa 2 kata berurutan).',
  },
  {
    param: 'min_df',
    value: '1',
    source: 'Diatur di notebook',
    note: 'Mempertahankan istilah yang muncul minimal pada 1 dokumen training.',
  },
  {
    param: 'sublinear_tf',
    value: 'True',
    source: 'Diatur di notebook',
    note: 'Meredam pengulangan kata dalam satu judul dengan skala logaritmik 1 + ln(tf).',
  },
  {
    param: 'norm',
    value: 'l2',
    source: 'Diatur di notebook',
    note: 'Menyamakan panjang vektor dokumen ke skala 1 agar judul panjang dan pendek setara.',
  },
  {
    param: 'smooth_idf',
    value: 'True',
    source: 'Bawaan scikit-learn',
    note: 'Mencegah pembagian nol dan menghaluskan bobot kata yang jarang muncul.',
  },
  {
    param: 'max_df',
    value: '1.0',
    source: 'Bawaan scikit-learn',
    note: 'Tidak membatasi ambang atas frekuensi dokumen di vectorizer karena stopword disaring terpisah.',
  },
  {
    param: 'use_idf',
    value: 'True',
    source: 'Bawaan scikit-learn',
    note: 'Mengaktifkan pembobotan keunikan kata lintas seluruh dokumen training.',
  },
];

const DATA_PROCESSING_ITEMS = [
  {
    title: 'Data Cleaning',
    desc: 'Mengubah tanda "-" menjadi nilai kosong, mengeluarkan 2 baris TA tanpa pembimbing, memotong ekor sitasi jurnal pada judul publikasi, menghapus artefak "JMKSP" sambil menjaga judul sah seperti "GIS", dan menghapus duplikasi.',
  },
  {
    title: 'Data Standardization',
    desc: 'Menyeragamkan variasi penulisan nama pembimbing 1 dan 2 melalui daftar alias agar sesuai dengan 17 nama baku dosen DSI.',
  },
  {
    title: 'Text Preprocessing',
    desc: 'Mengubah huruf menjadi kecil, menghapus URL dan tanda baca, serta merapikan spasi sebelum masuk ke tahap penyaringan kata.',
  },
  {
    title: 'Hybrid Academic Stopwords (3 Lapisan)',
    desc: 'Menyaring kata hubung bahasa Indonesia dan Inggris, kata templat judul skripsi (seperti pembangunan atau perancangan), serta nama institusi dan istilah umum jurusan.',
  },
  {
    title: 'Tanpa Stemming',
    desc: 'Bentuk asli kata dipertahankan agar istilah teknologi berbahasa Indonesia maupun Inggris tidak rusak akibat pemotongan imbuhan.',
  },
  {
    title: 'Data Integration',
    desc: 'Menggabungkan 707 relasi bimbingan TA dan 610 publikasi ilmiah secara vertikal menjadi 1.317 baris relasi dosen dan dokumen.',
  },
];

const INTEGRATION_FLOW = [
  {
    step: '1',
    actor: 'Frontend',
    action: 'Mahasiswa mengisi judul TA pada halaman Cari Dosen (/cari).',
  },
  {
    step: '2',
    actor: 'Frontend -> Backend',
    action: 'Frontend mengirim permintaan POST /api/recommend berisi judul masukan.',
  },
  {
    step: '3',
    actor: 'Backend API',
    action: 'FastAPI memvalidasi panjang judul (6 sampai 30 kata) melalui fungsi validasi_judul.',
  },
  {
    step: '4',
    actor: 'Recommender Engine',
    action: 'Mesin menjalankan preprocessing, transformasi TF-IDF (vectorizer.joblib), dan Cosine Similarity terhadap matriks profil 17 x 8.332.',
  },
  {
    step: '5',
    actor: 'Recommender Engine',
    action: 'Model memilih tiga dosen dengan nilai Cosine Similarity tertinggi beserta kata kunci yang cocok. Skor mentah hanya dipakai secara internal.',
  },
  {
    step: '6',
    actor: 'Backend + MySQL',
    action: 'Backend mengambil nama lengkap, kelompok keahlian, jumlah dokumen, dan kata kunci keahlian dosen dari database sirekta_db.',
  },
  {
    step: '7',
    actor: 'Frontend',
    action: 'Halaman rekomendasi menampilkan tiga dosen teratas beserta kata kunci yang cocok kepada mahasiswa.',
  },
  {
    step: '8',
    actor: 'Frontend + Backend + MySQL',
    action: 'Mahasiswa dapat membuka profil dosen (/dosen/:slug) yang memanggil GET /api/dosen/{id}/documents untuk melihat riwayat TA dan publikasinya.',
  },
];

function formatNumberId(value: number): string {
  return value.toLocaleString('id-ID');
}

function formatDecimalId(value: number, fractionDigits = 2): string {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

export const InformasiPage: React.FC<InformasiPageProps> = ({ setActiveTab }) => {
  const [info, setInfo] = useState<ModelInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState<number>(0);

  useEffect(() => {
    let active = true;

    api
      .getModelInfo()
      .then((data) => {
        if (!active) return;
        setInfo(data);
        setErrorMsg(null);
      })
      .catch((err) => {
        if (!active) return;
        console.error('Gagal mengambil metadata model dari /api/info:', err);
        setErrorMsg(
          'Data langsung dari server (/api/info) sedang tidak dapat dijangkau. Halaman menampilkan data terverifikasi dari metadata model.'
        );
      })
      .finally(() => {
        if (!active) return;
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const handleRetry = () => {
    setLoading(true);
    setErrorMsg(null);
    setReloadTick((prev) => prev + 1);
  };

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Nilai terverifikasi dari API GET /api/info dengan fallback resmi dari metadata_model.json dan sirekta.sql
  const jumlahDosen = info?.jumlah_dosen ?? 17;
  const jumlahFitur = info?.jumlah_fitur_tfidf ?? 8332;
  const totalTa = info?.total_riwayat_ta ?? 623;
  const totalPub = info?.total_publikasi ?? 610;
  const hitRate = info?.hit_rate_at_3 ?? 79.65;
  const recallAt3 = info?.recall_at_3 ?? 75.22;

  // Backend GET /api/info mengembalikan mrr_at_3 dibulatkan 2 desimal (0.61),
  // sedangkan metadata_model.json menyimpan 4 desimal (0.6136).
  const apiMrr = info?.mrr_at_3;
  const mrrDecimal =
    apiMrr !== undefined ? (apiMrr > 1 ? apiMrr / 100 : apiMrr) : 0.6136;
  const mrrPercent = Math.round(mrrDecimal * 10000) / 100;
  const mrrExactLabel =
    apiMrr !== undefined && Math.abs(mrrDecimal - 0.61) < 0.005
      ? '0,6136 (61,36%)'
      : `${formatDecimalId(mrrDecimal, 4)} (${formatDecimalId(mrrPercent, 2)}%)`;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* A. Header halaman */}
      <header className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200/70">
              Informasi Sistem
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              Transparansi dan Metodologi SI-REKTA
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Kenali data, metode Machine Learning, dan proses kerja SI-REKTA dalam memberikan rekomendasi dosen pembimbing berdasarkan topik tugas akhir.
            </p>
          </div>

          {setActiveTab && (
            <button
              type="button"
              onClick={() => setActiveTab('cari')}
              className="inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-xs transition-colors shrink-0 cursor-pointer"
            >
              <span>Buka Halaman Rekomendasi</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <nav
          aria-label="Navigasi bagian halaman informasi"
          className="flex flex-wrap items-center gap-2 pt-4 border-t border-stone-100"
        >
          {SECTION_LINKS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-stone-700 bg-stone-50 hover:bg-brand-50 hover:text-brand-700 border border-stone-200/80 hover:border-brand-200 transition-colors cursor-pointer"
            >
              <span className="text-[10px] font-bold text-stone-400">{idx + 1}.</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </header>

      {/* Status sinkronisasi API */}
      {loading && (
        <div className="flex items-center justify-center space-x-2 py-2 text-xs text-stone-500">
          <div className="w-4 h-4 border-2 border-brand-600 border-t-transparent rounded-full animate-spin" />
          <span>Memuat metadata model dari API (/api/info)...</span>
        </div>
      )}

      {errorMsg && !loading && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-start space-x-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white border border-amber-300 text-amber-800 font-semibold text-xs hover:bg-amber-100/60 transition-colors self-start sm:self-auto cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Coba Lagi</span>
          </button>
        </div>
      )}

      {/* B. Permasalahan dan tujuan */}
      <section id="masalah-tujuan" className="scroll-mt-6 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Permasalahan */}
          <div className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-5">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-copper-700 font-bold text-xs uppercase tracking-wider">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>Permasalahan</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-stone-900">
                Data Tersedia, Namun Belum Terpetakan
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                Mahasiswa tingkat akhir kesulitan menemukan dosen pembimbing yang sesuai dengan topik TA karena informasi keahlian dosen pada arsip riwayat TA dan publikasi di website DSI belum terpetakan sebagai acuan pencocokan topik.
              </p>
            </div>

            <div className="space-y-3">
              {PROBLEMS.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start space-x-3"
                >
                  <span className="w-6 h-6 rounded-lg bg-copper-100 text-copper-800 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-stone-900">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tujuan */}
          <div className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-5">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-brand-700 font-bold text-xs uppercase tracking-wider">
                <Target className="w-4 h-4 shrink-0" />
                <span>Tujuan Pengembangan</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-stone-900">
                Mempermudah Pencarian Dosen Pembimbing Berdasarkan Topik TA
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed">
                SI-REKTA mengintegrasikan data akademik dosen untuk membantu mahasiswa menemukan calon pembimbing berdasarkan kesesuaian topik tugas akhir.
              </p>
            </div>

            <div className="space-y-3">
              {GOALS.map((item, idx) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-brand-50/40 border border-brand-100 flex items-start space-x-3"
                >
                  <span className="w-6 h-6 rounded-lg bg-brand-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-stone-900">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Solusi dan arsitektur sistem */}
      <section
        id="arsitektur"
        className="scroll-mt-6 bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-6"
      >
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center space-x-2 text-brand-700 font-bold text-xs uppercase tracking-wider">
            <Layers className="w-4 h-4 shrink-0" />
            <span>Solusi dan Arsitektur Sistem</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-stone-900">
            Empat Komponen Utama SI-REKTA
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            SI-REKTA memanfaatkan data akademik dosen yang sudah tersedia untuk membentuk profil keahlian setiap dosen, lalu menyajikannya melalui empat komponen yang saling terhubung.
          </p>
        </div>

        {/* Diagram Arsitektur 4 Komponen */}
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-3 items-stretch">
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 flex flex-col justify-between space-y-3">
              <div>
                <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 border border-brand-100 flex items-center justify-center mb-3">
                  <Globe className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">1. Frontend</h3>
                <p className="text-xs font-semibold text-brand-700 mt-0.5">
                  React, TypeScript, Vite, Tailwind CSS
                </p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Menerima input judul TA dari mahasiswa, menampilkan tiga rekomendasi dosen, membuka profil dosen, dan menyimpan riwayat pencarian di browser.
                </p>
              </div>
              <div className="pt-2 border-t border-stone-200/80 text-[11px] font-mono text-stone-500">
                /cari, /dosen, /dosen/:slug
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 flex flex-col justify-between space-y-3">
              <div>
                <div className="w-9 h-9 rounded-xl bg-copper-50 text-copper-700 border border-copper-100 flex items-center justify-center mb-3">
                  <Server className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">2. Backend API</h3>
                <p className="text-xs font-semibold text-copper-700 mt-0.5">
                  FastAPI &amp; SQLAlchemy
                </p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Menerima permintaan dari frontend, memvalidasi judul, memanggil proses rekomendasi, dan mengambil data dosen dari database.
                </p>
              </div>
              <div className="pt-2 border-t border-stone-200/80 text-[11px] font-mono text-stone-500">
                /api/recommend, /api/dosen, /api/info
              </div>
            </div>
          </div>

          {/* Penghubung visual */}
          <div className="flex lg:flex-col items-center justify-center gap-1 py-1 text-stone-400">
            <ArrowDown className="w-5 h-5 lg:hidden" />
            <ArrowRight className="w-5 h-5 hidden lg:block" />
            <span className="text-[11px] font-semibold text-stone-500 text-center">
              Terhubung ke
            </span>
          </div>

          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-5 rounded-2xl bg-brand-50/50 border border-brand-200/80 flex flex-col justify-between space-y-3">
              <div>
                <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center mb-3">
                  <Cpu className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">3. Recommender Engine</h3>
                <p className="text-xs font-semibold text-brand-700 mt-0.5">
                  TF-IDF &amp; Cosine Similarity
                </p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Memuat artefak <code>vectorizer.joblib</code> dan <code>matriks_tfidf_profil_dosen.npz</code> di memori untuk menghitung kemiripan topik.
                </p>
              </div>
              <div className="pt-2 border-t border-brand-200/70 text-[11px] font-mono text-brand-800">
                Matriks {jumlahDosen} x {formatNumberId(jumlahFitur)}
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 flex flex-col justify-between space-y-3">
              <div>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center mb-3">
                  <HardDrive className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-stone-900">4. Database</h3>
                <p className="text-xs font-semibold text-emerald-700 mt-0.5">
                  MySQL (sirekta_db)
                </p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Menyimpan data {jumlahDosen} dosen, 4 kelompok keahlian, kata kunci keahlian, riwayat bimbingan TA, publikasi ilmiah, pedoman, dan versi model.
                </p>
              </div>
              <div className="pt-2 border-t border-stone-200/80 text-[11px] font-mono text-stone-500">
                10 tabel relasional
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Alur kerja sistem */}
      <section
        id="alur-kerja"
        className="scroll-mt-6 bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-8"
      >
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center space-x-2 text-copper-700 font-bold text-xs uppercase tracking-wider">
            <GitBranch className="w-4 h-4 shrink-0" />
            <span>Alur Kerja Sistem</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-stone-900">
            Pengembangan Model (Offline) dan Proses Rekomendasi (Real-Time)
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Pembentukan model dilakukan secara terpisah di tahap pelatihan (offline), sedangkan saat aplikasi digunakan mahasiswa, sistem langsung memakai artefak model yang sudah tersimpan.
          </p>
        </div>

        {/* 1. Offline */}
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 text-brand-800 border border-brand-200/70 text-xs font-bold">
            <span>Alur 1: Proses Pengembangan Model (Offline)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {OFFLINE_STEPS.map((item, idx) => (
              <div key={item.no} className="relative flex flex-col">
                <div className="flex-1 p-4 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-lg bg-brand-600 text-white text-xs font-bold flex items-center justify-center">
                      {item.no}
                    </span>
                    {idx < OFFLINE_STEPS.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-stone-300 hidden md:block" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-stone-900 pt-1">{item.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
                {idx < OFFLINE_STEPS.length - 1 && (
                  <div className="flex justify-center py-1 md:hidden text-stone-300">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 2. Real-time */}
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-copper-50 text-copper-800 border border-copper-200/70 text-xs font-bold">
            <span>Alur 2: Proses Rekomendasi (Real-Time)</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {REALTIME_STEPS.map((item, idx) => (
              <div key={item.no} className="relative flex flex-col">
                <div className="flex-1 p-4 rounded-2xl bg-copper-50/40 border border-copper-200/70 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="w-6 h-6 rounded-lg bg-copper-600 text-white text-xs font-bold flex items-center justify-center">
                      {item.no}
                    </span>
                    {idx < REALTIME_STEPS.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-copper-300 hidden md:block" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-stone-900 pt-1">{item.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
                {idx < REALTIME_STEPS.length - 1 && (
                  <div className="flex justify-center py-1 md:hidden text-copper-300">
                    <ArrowDown className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Metode Machine Learning */}
      <section
        id="metode-ml"
        className="scroll-mt-6 bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-6"
      >
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center space-x-2 text-brand-700 font-bold text-xs uppercase tracking-wider">
            <Cpu className="w-4 h-4 shrink-0" />
            <span>Metode Machine Learning</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-stone-900">
            Metode yang Digunakan
          </h2>
        </div>

        {/* Dua metode utama */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-stone-900">
              TF-IDF (Term Frequency-Inverse Document Frequency)
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              TF-IDF digunakan untuk mengubah teks menjadi representasi angka. Setiap kata diberi bobot berdasarkan frekuensi kemunculannya dalam dokumen dan tingkat keunikannya terhadap kumpulan dokumen.
            </p>
            <p className="text-xs text-stone-500 leading-relaxed pt-1">
              Pada SI-REKTA, TF-IDF dipelajari dari dokumen training dan menghasilkan {formatNumberId(jumlahFitur)} fitur (2.776 kata tunggal dan 5.556 frasa dua kata).
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-stone-900">
              Cosine Similarity
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Cosine Similarity digunakan untuk menghitung tingkat kemiripan antara vektor teks judul TA mahasiswa dan profil keahlian dosen. Semakin tinggi nilainya, semakin mirip kedua teks tersebut berdasarkan representasi fitur yang digunakan.
            </p>
            <p className="text-xs text-stone-500 leading-relaxed pt-1">
              Nilai kemiripan berada pada rentang 0 sampai 1 dan dipakai untuk menyusun peringkat 17 dosen dari yang paling relevan.
            </p>
          </div>
        </div>

        {/* Alasan pemilihan metode */}
        <div className="p-5 rounded-2xl bg-brand-50/40 border border-brand-100 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-stone-900">
            Alasan Pemilihan Metode
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>Data utama SI-REKTA berupa teks, yaitu judul TA dan judul publikasi ilmiah.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>TF-IDF sesuai untuk mengubah teks menjadi fitur numerik yang dapat dibandingkan.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>Cosine Similarity dapat mengukur kemiripan arah vektor tanpa bergantung langsung pada panjang teks.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>Kombinasi kedua metode dapat digunakan untuk mengurutkan dosen berdasarkan kemiripan topik.</span>
            </li>
          </ul>
        </div>

        {/* Pengaturan TF-IDF */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-stone-800 font-bold text-sm">
            <Sliders className="w-4 h-4 text-brand-600 shrink-0" />
            <h3>Pengaturan TF-IDF</h3>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-stone-200">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200 text-xs font-bold text-stone-700">
                  <th className="py-3 px-4 w-36">Parameter</th>
                  <th className="py-3 px-4 w-24">Nilai</th>
                  <th className="py-3 px-4 w-44">Sumber Pengaturan</th>
                  <th className="py-3 px-4">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">
                {TFIDF_SETTINGS.map((row) => (
                  <tr key={row.param} className="hover:bg-stone-50/70 transition-colors">
                    <td className="py-2.5 px-4 font-mono font-semibold text-brand-800 whitespace-nowrap">
                      {row.param}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-copper-700 whitespace-nowrap">
                      {row.value}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-stone-500 whitespace-nowrap">
                      {row.source}
                    </td>
                    <td className="py-2.5 px-4 text-stone-600 leading-relaxed">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            Catatan: pada <code>docs/SIREKTA.ipynb</code>, lima parameter pertama ditulis secara eksplisit saat inisialisasi <code>TfidfVectorizer</code>, sedangkan tiga parameter terakhir aktif mengikuti bawaan scikit-learn dan tercatat di <code>model/metadata_model.json</code>.
          </p>
        </div>
      </section>

      {/* F. Dataset dan pengolahan data */}
      <section
        id="dataset"
        className="scroll-mt-6 bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-6"
      >
        <div className="max-w-3xl space-y-2">
          <div className="flex items-center space-x-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
            <Database className="w-4 h-4 shrink-0" />
            <span>Dataset dan Pengolahan Data</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-stone-900">
            Statistik Data Terverifikasi dan Tahap Pengolahan
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Seluruh angka berikut berasal dari hasil pemeriksaan <code>docs/SIREKTA.ipynb</code>, <code>model/metadata_model.json</code>, database <code>sirekta_db</code>, dan endpoint <code>GET /api/info</code>.
          </p>
        </div>

        {/* Kartu statistik utama */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/70">
            <div className="text-2xl font-black text-emerald-900">{jumlahDosen}</div>
            <div className="text-xs font-bold text-emerald-800 mt-1">Dosen Tetap DSI</div>
            <p className="text-[11px] text-stone-600 mt-1">4 Kelompok Keahlian: RDBI, SD, SE, TKITI.</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-brand-50/60 border border-brand-200/70">
            <div className="text-2xl font-black text-brand-900">{formatNumberId(totalTa)}</div>
            <div className="text-xs font-bold text-brand-800 mt-1">Judul TA Bersih</div>
            <p className="text-[11px] text-stone-600 mt-1">Membentuk 707 relasi pembimbing 1 dan 2.</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-copper-50/60 border border-copper-200/70">
            <div className="text-2xl font-black text-copper-900">{formatNumberId(totalPub)}</div>
            <div className="text-xs font-bold text-copper-800 mt-1">Publikasi Ilmiah</div>
            <p className="text-[11px] text-stone-600 mt-1">Seluruh publikasi masuk ke data training.</p>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-stone-200/90">
            <div className="text-2xl font-black text-stone-900">1.317</div>
            <div className="text-xs font-bold text-stone-800 mt-1">Baris Relasi Dokumen</div>
            <p className="text-[11px] text-stone-600 mt-1">707 relasi TA + 610 publikasi (136 kata kunci).</p>
          </div>
        </div>

        {/* Rincian pembagian data yang sudah direkonsiliasi */}
        <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-3">
          <h3 className="text-sm font-bold text-stone-900">
            Rincian Pembagian Data Training dan Testing
          </h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Satu judul TA dapat memiliki dua pembimbing, sehingga jumlah baris relasi berbeda dari jumlah judul unik. Dari 707 relasi TA ke 17 dosen DSI terdapat 593 judul TA unik (31 judul identik dengan publikasi sehingga otomatis masuk training, dan 562 kandidat dibagi dengan target testing 20%):
          </p>
          <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
            <table className="w-full text-left border-collapse min-w-[520px] text-xs">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200 font-bold text-stone-700">
                  <th className="py-2.5 px-3.5">Subset</th>
                  <th className="py-2.5 px-3.5">Judul TA Unik</th>
                  <th className="py-2.5 px-3.5">Baris Relasi TA</th>
                  <th className="py-2.5 px-3.5">Publikasi</th>
                  <th className="py-2.5 px-3.5">Total Baris Matriks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-stone-700">
                <tr>
                  <td className="py-2.5 px-3.5 font-semibold text-stone-900">Training</td>
                  <td className="py-2.5 px-3.5">480</td>
                  <td className="py-2.5 px-3.5">576</td>
                  <td className="py-2.5 px-3.5">610</td>
                  <td className="py-2.5 px-3.5 font-mono font-semibold text-brand-800">
                    1.186 x {formatNumberId(jumlahFitur)}
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3.5 font-semibold text-stone-900">Testing</td>
                  <td className="py-2.5 px-3.5">113</td>
                  <td className="py-2.5 px-3.5">131</td>
                  <td className="py-2.5 px-3.5">0</td>
                  <td className="py-2.5 px-3.5 font-mono font-semibold text-copper-700">
                    131 x {formatNumberId(jumlahFitur)}
                  </td>
                </tr>
                <tr className="bg-stone-50/70 font-semibold">
                  <td className="py-2.5 px-3.5 text-stone-900">Total Terintegrasi</td>
                  <td className="py-2.5 px-3.5">593</td>
                  <td className="py-2.5 px-3.5">707</td>
                  <td className="py-2.5 px-3.5">610</td>
                  <td className="py-2.5 px-3.5 font-mono text-stone-900">1.317 baris (0 irisan)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Proses pengolahan data */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-stone-900">Tahapan Pengolahan Data</h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
            Tahapan ini membersihkan teks, menyeragamkan nama dosen, mengurangi kata yang tidak relevan, dan menggabungkan informasi dari kedua sumber data.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DATA_PROCESSING_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5"
              >
                <div className="text-[11px] font-bold text-brand-700">Tahap {idx + 1}</div>
                <h4 className="text-sm font-bold text-stone-900">{item.title}</h4>
                <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Evaluasi model */}
      <section
        id="evaluasi"
        className="scroll-mt-6 bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center space-x-2 text-copper-700 font-bold text-xs uppercase tracking-wider">
              <BarChart3 className="w-4 h-4 shrink-0" />
              <span>Evaluasi Model</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              Hasil Pengujian pada 113 Judul TA Independen
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Pengujian dilakukan terhadap 113 judul TA unik yang tidak digunakan saat pelatihan (target proporsi test 20%, <code>RANDOM_STATE = 42</code>) menggunakan library <code>ranx</code>.
            </p>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-stone-100 text-stone-700 border border-stone-200 self-start shrink-0">
            ranx • Top-3
          </span>
        </div>

        {/* Kartu + Progress bar metrik */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-brand-50/60 border border-brand-200/80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-stone-900">Hit Rate@3</h3>
                <span className="text-2xl sm:text-3xl font-extrabold text-brand-700">
                  {formatDecimalId(hitRate, 2)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white border border-brand-100 overflow-hidden mt-3">
                <div
                  className="h-full rounded-full bg-brand-600"
                  style={{ width: `${Math.min(100, Math.max(0, hitRate))}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Mengukur persentase judul TA pengujian yang memiliki setidaknya satu dosen relevan di tiga rekomendasi teratas.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-copper-50/60 border border-copper-200/80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-stone-900">Recall@3</h3>
                <span className="text-2xl sm:text-3xl font-extrabold text-copper-700">
                  {formatDecimalId(recallAt3, 2)}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white border border-copper-100 overflow-hidden mt-3">
                <div
                  className="h-full rounded-full bg-copper-500"
                  style={{ width: `${Math.min(100, Math.max(0, recallAt3))}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Mengukur seberapa banyak dosen yang relevan berhasil ditemukan dalam tiga rekomendasi teratas dibandingkan seluruh dosen relevan yang menjadi acuan.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-stone-900">MRR@3</h3>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700">
                    {formatDecimalId(mrrDecimal, 2)}
                  </span>
                  <span className="block text-[11px] font-semibold text-emerald-700">
                    {mrrExactLabel}
                  </span>
                </div>
              </div>
              <div className="h-2 rounded-full bg-white border border-emerald-100 overflow-hidden mt-3">
                <div
                  className="h-full rounded-full bg-emerald-600"
                  style={{ width: `${Math.min(100, Math.max(0, mrrPercent))}%` }}
                />
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Mengukur posisi dosen relevan pertama yang muncul dalam daftar tiga rekomendasi. Semakin tinggi nilainya, semakin baik posisi rekomendasi relevan tersebut.
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 bg-stone-50 border border-stone-200/80 rounded-2xl p-4 leading-relaxed">
          Catatan evaluasi: nilai tersebut menunjukkan kinerja model pada 113 judul pengujian yang digunakan. Hasil ini bukan jaminan bahwa setiap rekomendasi selalu sesuai dengan penilaian mahasiswa atau keputusan pembimbingan di departemen.
        </p>
      </section>

      {/* H. Integrasi model dengan sistem informasi */}
      <section
        id="integrasi"
        className="scroll-mt-6 bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div className="max-w-3xl space-y-2">
            <div className="flex items-center space-x-2 text-brand-700 font-bold text-xs uppercase tracking-wider">
              <Workflow className="w-4 h-4 shrink-0" />
              <span>Integrasi Model dengan Sistem Informasi</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              Alur Permintaan End-to-End Saat Sistem Digunakan
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Urutan berikut menggambarkan proses aktual di kode SI-REKTA dari saat mahasiswa mengirim judul TA hingga membuka profil dosen.
            </p>
          </div>

          {setActiveTab && (
            <button
              type="button"
              onClick={() => setActiveTab('cari')}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200/80 transition-colors self-start sm:self-auto cursor-pointer shrink-0"
            >
              <span>Uji Alur di Halaman Cari Dosen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Diagram 8 langkah */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {INTEGRATION_FLOW.map((item) => (
            <div
              key={item.step}
              className="p-4 rounded-2xl bg-stone-50 border border-stone-200/90 flex flex-col justify-between space-y-2"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-6 h-6 rounded-lg bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {item.step}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-white border border-stone-200 text-[10px] font-bold text-stone-600 truncate">
                    {item.actor}
                  </span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">{item.action}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* I. Manfaat dan batasan sistem */}
      <section id="manfaat-batasan" className="scroll-mt-6 space-y-6">
        {/* Manfaat */}
        <div className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-5">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-brand-700 font-bold text-xs uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Manfaat Sistem</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              Manfaat SI-REKTA bagi Mahasiswa dan Departemen
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-brand-50/40 border border-brand-100 space-y-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-stone-900">Bagi Mahasiswa</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>Mempercepat pencarian calon dosen pembimbing.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>Membantu membandingkan keahlian dosen dengan topik TA.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <span>Memudahkan penelusuran riwayat bimbingan dan publikasi.</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-copper-50/40 border border-copper-100 space-y-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-copper-600 text-white flex items-center justify-center shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-stone-900">Bagi Departemen</h3>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-stone-700 leading-relaxed">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-copper-600 shrink-0 mt-0.5" />
                  <span>Membantu mahasiswa memanfaatkan data akademik yang sudah tersedia.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-copper-600 shrink-0 mt-0.5" />
                  <span>Menyediakan informasi keahlian dosen dalam bentuk yang lebih mudah ditelusuri.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-copper-600 shrink-0 mt-0.5" />
                  <span>Menjadi alat bantu awal dalam proses pencarian calon pembimbing.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Batasan */}
        <div className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs space-y-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-rose-600 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>Batasan Sistem</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-stone-900">
              Hal yang Perlu Diperhatikan Pengguna
            </h2>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
            <li className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>Rekomendasi didasarkan pada kemiripan teks antara judul TA masukan dan data judul dosen.</span>
            </li>
            <li className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>Kualitas rekomendasi bergantung pada kelengkapan dan kualitas data yang tersedia.</span>
            </li>
            <li className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>Sistem belum mempertimbangkan kuota dan ketersediaan dosen untuk menerima bimbingan.</span>
            </li>
            <li className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start space-x-2.5">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>Hasil rekomendasi tidak menggantikan keputusan resmi dan ketentuan Departemen Sistem Informasi.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* J. Penutup halaman */}
      <footer className="bg-stone-100/80 border border-stone-200/90 rounded-3xl p-5 sm:p-6 text-center">
        <p className="text-sm sm:text-base font-medium text-stone-700 max-w-3xl mx-auto leading-relaxed">
          SI-REKTA membantu mahasiswa menemukan calon dosen pembimbing berdasarkan kesesuaian topik tugas akhir dengan data keahlian dosen yang sudah tersedia.
        </p>
      </footer>
    </div>
  );
};
