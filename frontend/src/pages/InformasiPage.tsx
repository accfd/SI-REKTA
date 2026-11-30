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
  Sliders,
  RefreshCw,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ModelInfo } from '../types';
import { api } from '../services/api';

interface InformasiPageProps {
  setActiveTab?: (tab: string) => void;
}

interface TextItem {
  title: string;
  desc: string;
}

type Tone = 'brand' | 'copper';

const SECTION_LINKS = [
  { id: 'permasalahan', no: 'I', label: 'Permasalahan' },
  { id: 'tujuan', no: 'II', label: 'Tujuan' },
  { id: 'solusi', no: 'III', label: 'Solusi' },
  { id: 'metode-ml', no: 'IV', label: 'Metode ML' },
  { id: 'evaluasi', no: 'V', label: 'Hasil Evaluasi' },
  { id: 'manfaat', no: 'VI', label: 'Manfaat & Ruang Lingkup' },
];

const PROBLEMS: TextItem[] = [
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

const GOALS: TextItem[] = [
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

const OFFLINE_STEPS: TextItem[] = [
  {
    title: 'Pengumpulan Data',
    desc: 'Mengambil data riwayat bimbingan TA dan publikasi ilmiah dosen dari sumber data jurusan.',
  },
  {
    title: 'Pembersihan dan Persiapan Data',
    desc: 'Membersihkan data kosong, memotong ekor sitasi jurnal, menyeragamkan nama dosen, dan menyusun relasi dokumen.',
  },
  {
    title: 'Text Preprocessing',
    desc: 'Mengubah huruf menjadi kecil, menghapus tanda baca, dan menyaring kata henti akademik.',
  },
  {
    title: 'Pembentukan Fitur TF-IDF',
    desc: 'Mengubah dokumen training menjadi angka berdasarkan bobot kata tunggal dan frasa dua kata.',
  },
  {
    title: 'Pembentukan Profil Keahlian Dosen',
    desc: 'Merata-ratakan vektor dokumen milik setiap dosen, lalu dinormalisasi L2 menjadi 17 vektor profil.',
  },
];

const REALTIME_STEPS: TextItem[] = [
  {
    title: 'Input Judul TA',
    desc: 'Mahasiswa memasukkan judul atau rencana topik TA (6 sampai 30 kata).',
  },
  {
    title: 'Preprocessing Teks',
    desc: 'Teks masukan dibersihkan dengan aturan yang sama seperti saat pelatihan.',
  },
  {
    title: 'Transformasi TF-IDF',
    desc: 'Teks diubah menjadi vektor memakai kamus dan bobot IDF dari data training.',
  },
  {
    title: 'Hitung Cosine Similarity',
    desc: 'Vektor masukan dibandingkan dengan 17 vektor profil keahlian dosen.',
  },
  {
    title: 'Urutkan Top-3',
    desc: 'Nilai kemiripan diurutkan dan tiga dosen teratas ditampilkan.',
  },
];

const INTEGRATION_FLOW = [
  {
    actor: 'Frontend',
    action: 'Mahasiswa mengisi judul TA pada halaman Cari Dosen (/cari).',
  },
  {
    actor: 'Frontend ke Backend',
    action: 'Frontend mengirim permintaan POST /api/recommend berisi judul masukan.',
  },
  {
    actor: 'Backend API',
    action: 'FastAPI memeriksa panjang judul (6 sampai 30 kata) melalui fungsi validasi_judul.',
  },
  {
    actor: 'Recommender Engine',
    action: 'Teks diproses, diubah dengan vectorizer.joblib, lalu dihitung Cosine Similarity terhadap matriks profil dosen.',
  },
  {
    actor: 'Recommender Engine',
    action: 'Tiga dosen dengan nilai tertinggi dipilih beserta kata kunci yang cocok. Skor mentah hanya dipakai di internal sistem.',
  },
  {
    actor: 'Backend + MySQL',
    action: 'Backend mengambil nama, kelompok keahlian, jumlah dokumen, dan kata kunci keahlian dosen dari sirekta_db.',
  },
  {
    actor: 'Frontend',
    action: 'Halaman rekomendasi menampilkan tiga dosen teratas beserta kata kunci yang cocok.',
  },
  {
    actor: 'Frontend + Backend',
    action: 'Mahasiswa dapat membuka profil dosen (/dosen/:slug) yang memanggil GET /api/dosen/{id}/documents untuk melihat riwayat TA dan publikasi.',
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
    note: 'Menyamakan panjang vektor dokumen agar judul panjang dan pendek setara.',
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
    note: 'Tidak membatasi frekuensi dokumen karena stopword sudah disaring terpisah.',
  },
  {
    param: 'use_idf',
    value: 'True',
    source: 'Bawaan scikit-learn',
    note: 'Mengaktifkan pembobotan keunikan kata di seluruh dokumen training.',
  },
];

const DATA_PROCESSING_ITEMS: TextItem[] = [
  {
    title: 'Data Cleaning',
    desc: 'Mengubah tanda "-" menjadi nilai kosong, mengeluarkan 2 baris TA tanpa pembimbing, memotong ekor sitasi jurnal, menghapus artefak "JMKSP" (judul sah seperti "GIS" tetap dijaga), dan menghapus duplikasi.',
  },
  {
    title: 'Data Standardization',
    desc: 'Menyeragamkan variasi penulisan nama pembimbing 1 dan 2 melalui daftar alias agar sesuai dengan 17 nama baku dosen DSI.',
  },
  {
    title: 'Text Preprocessing',
    desc: 'Mengubah huruf menjadi kecil, menghapus URL dan tanda baca, lalu merapikan spasi.',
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
    desc: 'Menggabungkan 707 relasi bimbingan TA dan 610 publikasi ilmiah menjadi 1.317 baris relasi dosen dan dokumen.',
  },
];

const BENEFITS: TextItem[] = [
  {
    title: 'Informasi Dosen Lebih Terpusat',
    desc: 'Mahasiswa dapat mengakses informasi riwayat bimbingan TA dan publikasi ilmiah dosen dalam satu sistem tanpa harus mencarinya secara terpisah.',
  },
  {
    title: 'Mempermudah Pencarian Calon Pembimbing',
    desc: 'Mahasiswa dapat memperoleh tiga rekomendasi dosen berdasarkan kemiripan judul atau topik TA yang dimasukkan.',
  },
  {
    title: 'Memudahkan Penelusuran Keahlian Dosen',
    desc: 'Mahasiswa dapat melihat kata kunci keahlian, riwayat bimbingan TA, dan publikasi dosen untuk mempertimbangkan kesesuaiannya dengan topik TA.',
  },
];

const LIMITATIONS: TextItem[] = [
  {
    title: 'Hanya Memberikan Rekomendasi',
    desc: 'SI-REKTA membantu menemukan calon dosen pembimbing, tetapi tidak menentukan dosen pembimbing secara resmi.',
  },
  {
    title: 'Berdasarkan Kemiripan Teks',
    desc: 'Rekomendasi dihasilkan berdasarkan kemiripan teks antara judul atau topik TA mahasiswa dan informasi keahlian dosen menggunakan TF-IDF dan Cosine Similarity.',
  },
  {
    title: 'Tidak Menjamin Kesediaan Dosen',
    desc: 'Dosen yang muncul dalam hasil rekomendasi belum tentu bersedia atau tersedia untuk membimbing mahasiswa.',
  },
];

const TONE_STYLES: Record<Tone, { badge: string; card: string; arrow: string; pill: string }> = {
  brand: {
    badge: 'bg-brand-600 text-white',
    card: 'bg-stone-50 border-stone-200/90',
    arrow: 'text-stone-300',
    pill: 'bg-brand-50 text-brand-800 border-brand-200/70',
  },
  copper: {
    badge: 'bg-copper-600 text-white',
    card: 'bg-copper-50/40 border-copper-200/70',
    arrow: 'text-copper-300',
    pill: 'bg-copper-50 text-copper-800 border-copper-200/70',
  },
};

function formatNumberId(value: number): string {
  return value.toLocaleString('id-ID');
}

function formatDecimalId(value: number, fractionDigits = 2): string {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  });
}

interface SectionHeaderProps {
  no: string;
  icon: LucideIcon;
  eyebrowClass: string;
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  no,
  icon: Icon,
  eyebrowClass,
  eyebrow,
  title,
  description,
}) => (
  <div className="max-w-3xl space-y-2">
    <div className={`flex items-center space-x-2 font-bold text-xs uppercase tracking-wider ${eyebrowClass}`}>
      <Icon className="w-4 h-4 shrink-0" />
      <span>
        {no}. {eyebrow}
      </span>
    </div>
    <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 tracking-tight">{title}</h2>
    {description && <p className="text-sm text-stone-600 leading-relaxed">{description}</p>}
  </div>
);

interface SubHeadingProps {
  label: string;
  icon: LucideIcon;
  title: string;
  description?: React.ReactNode;
}

const SubHeading: React.FC<SubHeadingProps> = ({ label, icon: Icon, title, description }) => (
  <div className="space-y-1">
    <div className="flex items-center space-x-2">
      <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 text-[11px] font-bold border border-stone-200">
        {label}
      </span>
      <Icon className="w-4 h-4 text-stone-500 shrink-0" />
      <h3 className="text-base font-bold text-stone-900">{title}</h3>
    </div>
    {description && <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">{description}</p>}
  </div>
);

interface FlowStepsProps {
  steps: TextItem[];
  tone: Tone;
}

const FlowSteps: React.FC<FlowStepsProps> = ({ steps, tone }) => {
  const style = TONE_STYLES[tone];
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
      {steps.map((item, idx) => (
        <div key={item.title} className="flex flex-col">
          <div className={`flex-1 p-4 rounded-2xl border space-y-1.5 ${style.card}`}>
            <div className="flex items-center justify-between">
              <span
                className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${style.badge}`}
              >
                {idx + 1}
              </span>
              {idx < steps.length - 1 && (
                <ArrowRight className={`w-4 h-4 hidden md:block ${style.arrow}`} />
              )}
            </div>
            <h4 className="text-sm font-bold text-stone-900 pt-1">{item.title}</h4>
            <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
          </div>
          {idx < steps.length - 1 && (
            <div className={`flex justify-center py-1 md:hidden ${style.arrow}`}>
              <ArrowDown className="w-4 h-4" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

interface NumberedListProps {
  items: TextItem[];
  badgeClass: string;
}

const NumberedList: React.FC<NumberedListProps> = ({ items, badgeClass }) => (
  <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
    {items.map((item, idx) => (
      <li key={item.title} className="flex items-start space-x-3">
        <span
          className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 ${badgeClass}`}
        >
          {idx + 1}
        </span>
        <div>
          <h3 className="text-sm font-bold text-stone-900">{item.title}</h3>
          <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">{item.desc}</p>
        </div>
      </li>
    ))}
  </ol>
);

const SECTION_CARD = 'scroll-mt-6 bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/90 shadow-xs';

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

  // Nilai dari API GET /api/info dengan fallback terverifikasi dari metadata_model.json dan sirekta.sql
  const jumlahDosen = info?.jumlah_dosen ?? 17;
  const jumlahFitur = info?.jumlah_fitur_tfidf ?? 8332;
  const totalTa = info?.total_riwayat_ta ?? 623;
  const totalPub = info?.total_publikasi ?? 610;
  const hitRate = info?.hit_rate_at_3 ?? 79.65;
  const recallAt3 = info?.recall_at_3 ?? 75.22;

  // GET /api/info membulatkan mrr_at_3 menjadi 2 desimal (0.61),
  // sedangkan metadata_model.json menyimpan 4 desimal (0.6136).
  const apiMrr = info?.mrr_at_3;
  const mrrDecimal = apiMrr !== undefined ? (apiMrr > 1 ? apiMrr / 100 : apiMrr) : 0.6136;
  const mrrPercent = Math.round(mrrDecimal * 10000) / 100;
  const mrrExactLabel =
    apiMrr !== undefined && Math.abs(mrrDecimal - 0.61) < 0.005
      ? '0,6136 (61,36%)'
      : `${formatDecimalId(mrrDecimal, 4)} (${formatDecimalId(mrrPercent, 2)}%)`;

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Header halaman */}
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
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-4 border-t border-stone-100"
        >
          {SECTION_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="flex items-center space-x-2 px-3 py-2 rounded-xl text-left text-xs font-semibold text-stone-700 bg-stone-50 hover:bg-brand-50 hover:text-brand-700 border border-stone-200/80 hover:border-brand-200 transition-colors cursor-pointer"
            >
              <span className="text-[11px] font-extrabold text-brand-600 w-6 shrink-0">{item.no}</span>
              <span className="leading-tight">{item.label}</span>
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

      {/* I. Permasalahan */}
      <section id="permasalahan" className={`${SECTION_CARD} space-y-6`}>
        <SectionHeader
          no="I"
          icon={AlertCircle}
          eyebrowClass="text-copper-700"
          eyebrow="Permasalahan"
          title="Data Tersedia, Namun Belum Terpetakan"
          description="Mahasiswa tingkat akhir kesulitan menemukan dosen pembimbing yang sesuai dengan topik TA karena informasi keahlian dosen pada arsip riwayat TA dan publikasi di website DSI belum terpetakan sebagai acuan pencocokan topik."
        />
        <div className="pt-5 border-t border-stone-100">
          <NumberedList items={PROBLEMS} badgeClass="bg-copper-100 text-copper-800" />
        </div>
      </section>

      {/* II. Tujuan */}
      <section id="tujuan" className={`${SECTION_CARD} space-y-6`}>
        <SectionHeader
          no="II"
          icon={Target}
          eyebrowClass="text-brand-700"
          eyebrow="Tujuan"
          title="Mempermudah Pencarian Dosen Pembimbing Berdasarkan Topik TA"
          description="SI-REKTA mengintegrasikan data akademik dosen untuk membantu mahasiswa menemukan calon pembimbing berdasarkan kesesuaian topik tugas akhir."
        />
        <div className="pt-5 border-t border-stone-100">
          <NumberedList items={GOALS} badgeClass="bg-brand-600 text-white" />
        </div>
      </section>

      {/* III. Solusi yang Dikembangkan */}
      <section id="solusi" className={`${SECTION_CARD} space-y-8`}>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <SectionHeader
            no="III"
            icon={Layers}
            eyebrowClass="text-brand-700"
            eyebrow="Solusi yang Dikembangkan"
            title="Sistem Rekomendasi Berbasis Web dengan Model Machine Learning"
            description="SI-REKTA memanfaatkan data akademik yang sudah ada untuk membentuk profil keahlian setiap dosen. Profil ini dipakai model untuk mencocokkan topik TA mahasiswa, lalu hasilnya ditampilkan melalui aplikasi web."
          />
          {setActiveTab && (
            <button
              type="button"
              onClick={() => setActiveTab('cari')}
              className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200/80 transition-colors self-start sm:self-auto cursor-pointer shrink-0"
            >
              <span>Coba di Halaman Cari Dosen</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* A. Arsitektur dan komponen utama */}
        <div className="space-y-4">
          <SubHeading
            label="A"
            icon={Layers}
            title="Arsitektur dan Komponen Utama Sistem"
            description="Frontend menerima input mahasiswa dan meneruskannya ke Backend API. Backend memanggil Recommender Engine untuk menghitung kemiripan, lalu melengkapi hasilnya dengan data dosen dari database."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 flex flex-col justify-between space-y-3">
              <div>
                <div className="w-9 h-9 rounded-xl bg-brand-50 text-brand-700 border border-brand-100 flex items-center justify-center mb-3">
                  <Globe className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-stone-900">1. Frontend</h4>
                <p className="text-xs font-semibold text-brand-700 mt-0.5">React, TypeScript, Vite, Tailwind CSS</p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Menerima judul TA, menampilkan tiga rekomendasi, membuka profil dosen, dan menyimpan riwayat pencarian di browser.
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
                <h4 className="text-sm font-bold text-stone-900">2. Backend API</h4>
                <p className="text-xs font-semibold text-copper-700 mt-0.5">FastAPI &amp; SQLAlchemy</p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Menerima permintaan, memeriksa judul, memanggil proses rekomendasi, dan mengambil data dosen dari database.
                </p>
              </div>
              <div className="pt-2 border-t border-stone-200/80 text-[11px] font-mono text-stone-500">
                /api/recommend, /api/dosen, /api/info
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-brand-50/50 border border-brand-200/80 flex flex-col justify-between space-y-3">
              <div>
                <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center mb-3">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-stone-900">3. Recommender Engine</h4>
                <p className="text-xs font-semibold text-brand-700 mt-0.5">TF-IDF &amp; Cosine Similarity</p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Memuat <code>vectorizer.joblib</code> dan <code>matriks_tfidf_profil_dosen.npz</code> saat server berjalan untuk menghitung kemiripan topik.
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
                <h4 className="text-sm font-bold text-stone-900">4. Database</h4>
                <p className="text-xs font-semibold text-emerald-700 mt-0.5">MySQL (sirekta_db)</p>
                <p className="text-xs text-stone-600 mt-2 leading-relaxed">
                  Menyimpan data {jumlahDosen} dosen, kelompok keahlian, kata kunci, riwayat bimbingan TA, publikasi, pedoman, dan versi model.
                </p>
              </div>
              <div className="pt-2 border-t border-stone-200/80 text-[11px] font-mono text-stone-500">
                10 tabel relasional
              </div>
            </div>
          </div>
        </div>

        {/* B. Alur pengembangan model */}
        <div className="space-y-4 pt-6 border-t border-stone-100">
          <SubHeading
            label="B"
            icon={GitBranch}
            title="Alur Pengembangan Model (Offline)"
            description="Model dibentuk sekali di tahap pelatihan. Hasilnya disimpan sebagai artefak yang nanti dipakai aplikasi."
          />
          <FlowSteps steps={OFFLINE_STEPS} tone="brand" />
        </div>

        {/* C. Alur rekomendasi */}
        <div className="space-y-4 pt-6 border-t border-stone-100">
          <SubHeading
            label="C"
            icon={Cpu}
            title="Alur Rekomendasi (Real-Time)"
            description="Saat mahasiswa mencari dosen, sistem langsung memakai artefak model yang sudah tersimpan tanpa melatih ulang."
          />
          <FlowSteps steps={REALTIME_STEPS} tone="copper" />
        </div>

        {/* D. Integrasi model dengan sistem informasi */}
        <div className="space-y-4 pt-6 border-t border-stone-100">
          <SubHeading
            label="D"
            icon={Workflow}
            title="Integrasi Model dengan Sistem Informasi"
            description="Urutan berikut sesuai dengan kode SI-REKTA, mulai dari mahasiswa mengirim judul TA sampai membuka profil dosen."
          />
          <ol className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-3">
            {INTEGRATION_FLOW.map((item, idx) => (
              <li
                key={`${item.actor}-${idx}`}
                className="flex items-start space-x-3 py-2.5 border-b border-stone-100 last:border-b-0 lg:[&:nth-last-child(2)]:border-b-0"
              >
                <span className="w-6 h-6 rounded-lg bg-brand-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0 space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-stone-100 border border-stone-200 text-[10px] font-bold text-stone-600">
                    {item.actor}
                  </span>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed break-words">{item.action}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* IV. Metode Machine Learning */}
      <section id="metode-ml" className={`${SECTION_CARD} space-y-8`}>
        <SectionHeader
          no="IV"
          icon={Cpu}
          eyebrowClass="text-brand-700"
          eyebrow="Metode Machine Learning"
          title="TF-IDF dan Cosine Similarity"
          description="Bagian ini menjelaskan metode yang dipakai, pengaturannya, dan cara data diolah sampai siap digunakan model."
        />

        {/* A. Dua metode utama */}
        <div className="space-y-4">
          <SubHeading label="A" icon={Cpu} title="Metode yang Digunakan" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-2">
              <h4 className="text-sm sm:text-base font-bold text-stone-900">
                TF-IDF (Term Frequency-Inverse Document Frequency)
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                TF-IDF digunakan untuk mengubah teks menjadi representasi angka. Setiap kata diberi bobot berdasarkan frekuensi kemunculannya dalam dokumen dan tingkat keunikannya terhadap kumpulan dokumen.
              </p>
              <p className="text-xs text-stone-500 leading-relaxed pt-1">
                Model memakai unigram dan bigram sehingga menghasilkan {formatNumberId(jumlahFitur)} fitur (2.776 kata tunggal dan 5.556 frasa dua kata).
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-2">
              <h4 className="text-sm sm:text-base font-bold text-stone-900">Cosine Similarity</h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Cosine Similarity digunakan untuk menghitung tingkat kemiripan antara vektor teks judul TA mahasiswa dan profil keahlian dosen. Semakin tinggi nilainya, semakin mirip kedua teks tersebut berdasarkan representasi fitur yang digunakan.
              </p>
              <p className="text-xs text-stone-500 leading-relaxed pt-1">
                Nilainya berada di rentang 0 sampai 1 dan dipakai untuk mengurutkan {jumlahDosen} dosen dari yang paling relevan.
              </p>
            </div>
          </div>
        </div>

        {/* B. Alasan pemilihan */}
        <div className="space-y-4 pt-6 border-t border-stone-100">
          <SubHeading label="B" icon={CheckCircle2} title="Alasan Pemilihan Metode" />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-stone-700 leading-relaxed">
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
              <span>Cosine Similarity mengukur kemiripan arah vektor tanpa bergantung langsung pada panjang teks.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              <span>Kombinasi keduanya dapat dipakai untuk mengurutkan dosen berdasarkan kemiripan topik.</span>
            </li>
          </ul>
        </div>

        {/* C. Pengaturan TF-IDF */}
        <div className="space-y-4 pt-6 border-t border-stone-100">
          <SubHeading label="C" icon={Sliders} title="Pengaturan TF-IDF" />
          <div className="overflow-x-auto rounded-2xl border border-stone-200">
            <table className="w-full text-left border-collapse min-w-[560px]">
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
                    <td className="py-2.5 px-4 font-mono font-semibold text-brand-800 whitespace-nowrap">{row.param}</td>
                    <td className="py-2.5 px-4 font-mono text-copper-700 whitespace-nowrap">{row.value}</td>
                    <td className="py-2.5 px-4 text-xs text-stone-500 whitespace-nowrap">{row.source}</td>
                    <td className="py-2.5 px-4 text-stone-600 leading-relaxed">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-stone-500 leading-relaxed">
            Lima parameter pertama ditulis langsung saat inisialisasi <code>TfidfVectorizer</code> di <code>docs/SIREKTA.ipynb</code>. Tiga parameter terakhir mengikuti bawaan scikit-learn dan tercatat di <code>model/metadata_model.json</code>.
          </p>
        </div>

        {/* D. Dataset dan pengolahan data */}
        <div className="space-y-5 pt-6 border-t border-stone-100">
          <SubHeading
            label="D"
            icon={Database}
            title="Dataset dan Pengolahan Data"
            description={
              <>
                Angka berikut diambil dari <code>docs/SIREKTA.ipynb</code>, <code>model/metadata_model.json</code>, database <code>sirekta_db</code>, dan endpoint <code>GET /api/info</code>.
              </>
            }
          />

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
              <p className="text-[11px] text-stone-600 mt-1">Seluruhnya masuk ke data training.</p>
            </div>
            <div className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-stone-200/90">
              <div className="text-2xl font-black text-stone-900">1.317</div>
              <div className="text-xs font-bold text-stone-800 mt-1">Baris Relasi Dokumen</div>
              <p className="text-[11px] text-stone-600 mt-1">707 relasi TA + 610 publikasi. Tersedia 136 kata kunci.</p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-stone-900">Pembagian Data Training dan Testing</h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Satu judul TA bisa memiliki dua pembimbing, jadi jumlah baris relasi berbeda dari jumlah judul unik. Dari 707 relasi TA terdapat 593 judul unik. Sebanyak 31 judul sama dengan judul publikasi sehingga tetap di training, dan 562 judul sisanya dibagi dengan target testing 20%.
            </p>
            <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
              <table className="w-full text-left border-collapse min-w-[520px] text-xs">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200 font-bold text-stone-700">
                    <th className="py-2.5 px-3.5">Subset</th>
                    <th className="py-2.5 px-3.5">Judul TA Unik</th>
                    <th className="py-2.5 px-3.5">Baris Relasi TA</th>
                    <th className="py-2.5 px-3.5">Publikasi</th>
                    <th className="py-2.5 px-3.5">Ukuran Matriks</th>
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
                    <td className="py-2.5 px-3.5 text-stone-900">Total</td>
                    <td className="py-2.5 px-3.5">593</td>
                    <td className="py-2.5 px-3.5">707</td>
                    <td className="py-2.5 px-3.5">610</td>
                    <td className="py-2.5 px-3.5 font-mono text-stone-900">1.317 baris (0 irisan judul)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-stone-900">Tahapan Pengolahan Data</h4>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Tahapan ini membersihkan teks, menyeragamkan nama dosen, mengurangi kata yang tidak relevan, dan menggabungkan dua sumber data.
            </p>
            <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1">
              {DATA_PROCESSING_ITEMS.map((item, idx) => (
                <li key={item.title} className="flex items-start space-x-3 py-2.5 border-b border-stone-100">
                  <span className="w-6 h-6 rounded-lg bg-brand-50 text-brand-700 border border-brand-100 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div>
                    <h5 className="text-sm font-bold text-stone-900">{item.title}</h5>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* V. Hasil Evaluasi */}
      <section id="evaluasi" className={`${SECTION_CARD} space-y-6`}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
          <SectionHeader
            no="V"
            icon={BarChart3}
            eyebrowClass="text-copper-700"
            eyebrow="Hasil Evaluasi"
            title="Pengujian pada 113 Judul TA Independen"
            description={
              <>
                Model diuji dengan 113 judul TA unik yang tidak dipakai saat pelatihan (target testing 20%, <code>RANDOM_STATE = 42</code>) menggunakan library <code>ranx</code>.
              </>
            }
          />
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-stone-100 text-stone-700 border border-stone-200 self-start shrink-0">
            ranx • Top-3
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl bg-brand-50/60 border border-brand-200/80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-stone-900">Hit Rate@3</h3>
                <span className="text-2xl sm:text-3xl font-extrabold text-brand-700">{formatDecimalId(hitRate, 2)}%</span>
              </div>
              <div className="h-2 rounded-full bg-white border border-brand-100 overflow-hidden mt-3">
                <div className="h-full rounded-full bg-brand-600" style={{ width: `${Math.min(100, Math.max(0, hitRate))}%` }} />
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Persentase judul TA pengujian yang memiliki minimal satu dosen relevan di tiga rekomendasi teratas.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-copper-50/60 border border-copper-200/80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-stone-900">Recall@3</h3>
                <span className="text-2xl sm:text-3xl font-extrabold text-copper-700">{formatDecimalId(recallAt3, 2)}%</span>
              </div>
              <div className="h-2 rounded-full bg-white border border-copper-100 overflow-hidden mt-3">
                <div className="h-full rounded-full bg-copper-500" style={{ width: `${Math.min(100, Math.max(0, recallAt3))}%` }} />
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Seberapa banyak dosen relevan yang berhasil ditemukan di tiga rekomendasi teratas dibandingkan seluruh dosen relevan.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-stone-900">MRR@3</h3>
                <div className="text-right">
                  <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700">{formatDecimalId(mrrDecimal, 2)}</span>
                  <span className="block text-[11px] font-semibold text-emerald-700">{mrrExactLabel}</span>
                </div>
              </div>
              <div className="h-2 rounded-full bg-white border border-emerald-100 overflow-hidden mt-3">
                <div className="h-full rounded-full bg-emerald-600" style={{ width: `${Math.min(100, Math.max(0, mrrPercent))}%` }} />
              </div>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              Melihat posisi dosen relevan pertama di daftar tiga rekomendasi. Semakin tinggi nilainya, semakin atas posisinya.
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-600 bg-stone-50 border border-stone-200/80 rounded-2xl p-4 leading-relaxed">
          Catatan: nilai ini menunjukkan kinerja model pada 113 judul pengujian. Hasil ini bukan jaminan bahwa setiap rekomendasi selalu sesuai dengan penilaian mahasiswa atau keputusan pembimbingan di departemen.
        </p>
      </section>

      {/* VI. Manfaat dan Ruang Lingkup Sistem */}
      <section id="manfaat" className={`${SECTION_CARD} space-y-6`}>
        <SectionHeader
          no="VI"
          icon={GraduationCap}
          eyebrowClass="text-brand-700"
          eyebrow="Manfaat dan Ruang Lingkup"
          title="Manfaat bagi Mahasiswa dan Batasan Sistem"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* A. Manfaat bagi Mahasiswa */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-stone-900">A. Manfaat bagi Mahasiswa</h3>
            </div>
            <div className="space-y-3">
              {BENEFITS.map((item) => (
                <div key={item.title} className="p-4 rounded-2xl bg-brand-50/40 border border-brand-100 flex items-start space-x-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* B. Batasan Sistem */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-stone-900">B. Batasan Sistem</h3>
            </div>
            <div className="space-y-3">
              {LIMITATIONS.map((item) => (
                <div key={item.title} className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-start space-x-3">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-stone-900">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Penutup halaman */}
      <footer className="bg-stone-100/80 border border-stone-200/90 rounded-3xl p-5 sm:p-6 text-center">
        <p className="text-sm sm:text-base font-medium text-stone-700 max-w-3xl mx-auto leading-relaxed">
          SI-REKTA membantu mahasiswa menemukan calon dosen pembimbing berdasarkan kesesuaian topik tugas akhir dengan data keahlian dosen yang sudah tersedia.
        </p>
      </footer>
    </div>
  );
};
