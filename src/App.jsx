import React, { useState } from "react";

// ==================== DATA SILSILAH & KUIS ====================
const genealogyTree = {
  root: {
    name: "Rumpun Induk: Dayak Ngaju (Tanah Dayak)",
    desc: "Akar leluhur utama yang mendiami kawasan sungai Kahayan, Kapuas, dan Barito.",
    branches: [
      {
        name: "Suku Dayak Bakumpai",
        status: "Subetnis Utama di DAS Barito (Mayoritas Muslim)",
        origin:
          "Bermula dari Lebu Bakumpai (Ulu Benteng, Marabahan), menyebar ke Buntok, Muara Teweh, hingga Puruk Cahu (Murung Raya) & diaspora ke Long Iram (Kaltim).",
        highlight: true,
      },
      {
        name: "Suku Dayak Mengkatip (Mangkatip / Bara Dia)",
        status: "Subetnis Saudara Serumpun",
        origin:
          "Mendiami bekas Distrik Mangkatip di sebelah utara (hulu) wilayah Bakumpai.",
        highlight: false,
      },
      {
        name: "Suku Dayak Berangas (Baraki)",
        status: "Subetnis Hilir",
        origin:
          "Mendiami muara/hilir sungai Barito berbatasan dengan wilayah Banjarmasin.",
        highlight: false,
      },
      {
        name: "Dayak Siang, Murung & Ot Danum",
        status: "Kerabat Pedalaman Hulu Barito",
        origin:
          "Mendiami kawasan hulu Gunung Bondang dan hulu Murung yang terhubung melalui ikatan perkawinan adat.",
        highlight: false,
      },
    ],
  },
};

const historicalFigures = [
  {
    id: "wangkang",
    name: "Garis Silsilah Panglima Wangkang",
    lineage: "Damang Kendet (Pambakal Kendet) ➔ Panglima Wangkang",
    role: "Panglima Perang Barito & Perang Banjar",
    desc: "Damang Kendet adalah tetua Bakumpai di Barito Kuala yang menurunkan Panglima Wangkang, ksatria Dayak Bakumpai gagah perkasa yang memimpin perlawanan bersenjata melawan kolonial Belanda pada abad ke-19.",
    badge: "Garis Ksatria DAS Barito",
  },
  {
    id: "surapati",
    name: "Garis Silsilah Tumenggung Surapati",
    lineage: "Leluhur Dayak Siang-Murung & Dayak Bakumpai",
    role: "Panglima Perang Barito (Penenggelam Kapal Onrust)",
    desc: "Tokoh pejuang besar keturunan bangsawan Dayak pedalaman yang meneruskan kepemimpinan Pangeran Antasari. Bersama laskar Dayak, beliau berhasil menenggelamkan kapal perang Belanda Onrust di Lalutong Tuwur (Barito Utara).",
    badge: "Panglima Perang Sungai",
  },
  {
    id: "ulama",
    name: "Garis Keilmuan & Datu-Datu Bakumpai",
    lineage: "Datu Marabahan ➔ KH. Hasan Basri (Tokoh Ulama Nasional)",
    role: "Ulama & Penjaga Adat Belom Bahadat",
    desc: "Marabahan sebagai pusat kediaman Dayak Bakumpai melahirkan silsilah ulama besar yang mengintegrasikan ajaran tauhid Islam dengan etika adat Belom Bahadat dan falsafah Huma Betang.",
    badge: "Garis Keagamaan & Adat",
  },
];

const quizGenealogy = [
  {
    id: 1,
    question:
      "Berdasarkan silsilah etnolinguistik dan sejarahnya, Suku Dayak Bakumpai merupakan keturunan langsung dari...",
    options: [
      "Suku Dayak Kenyah dari Kalimantan Utara",
      "Suku Dayak Ngaju dari Tanah Dayak",
      "Suku Dayak Iban dari Kalimantan Barat",
      "Suku Kutai pesisir",
    ],
    correct: 1,
    explanation:
      "Secara silsilah dan bahasa, Suku Dayak Bakumpai adalah subetnis langsung dari rumpun Dayak Ngaju yang mengalami persebaran di sepanjang DAS Barito.",
  },
  {
    id: 2,
    question:
      "Kampung asal tertua tempat bermulanya silsilah orang Dayak Bakumpai di daerah Marabahan dikenal dengan nama...",
    options: [
      "Lebu Bakumpai (Ulu Benteng)",
      "Tumbang Anoi",
      "Lalutong Tuwur",
      "Long Iram",
    ],
    correct: 0,
    explanation:
      "Pusat awal pemukiman Dayak Bakumpai bermula dari salah satu kampung tertua yang disebut 'Lebu Bakumpai' di wilayah Ulu Benteng, Marabahan.",
  },
  {
    id: 3,
    question:
      "Panglima perang Dayak Bakumpai yang merupakan putra dari pejuang Damang Kendet dalam sejarah Perang Barito adalah...",
    options: [
      "Tumenggung Surapati",
      "Panglima Batur",
      "Panglima Wangkang",
      "Pangeran Hidayatullah",
    ],
    correct: 2,
    explanation:
      "Panglima Wangkang adalah putra dari Damang Kendet (Pambakal Kendet), tokoh pejuang besar berdarah Dayak Bakumpai di wilayah Barito Kuala.",
  },
  {
    id: 4,
    question:
      "Sistem kekeluargaan dalam silsilah Dayak Bakumpai menganut sistem bilateral/parental. Hal ini berarti...",
    options: [
      "Garis keturunan hanya dihitung dari pihak ayah",
      "Garis keturunan hanya dihitung dari pihak ibu",
      "Garis keturunan diakui secara seimbang dari pihak ayah maupun pihak ibu",
      "Garis keturunan ditentukan oleh harta warisan saja",
    ],
    correct: 2,
    explanation:
      "Sistem bilateral (parental) mengakui dan menghormati silsilah ikatan darah dari pihak ayah dan ibu secara setara, selaras dengan semangat kesetaraan Huma Betang.",
  },
];

// ==================== APLIKASI UTAMA ====================
export default function App() {
  const [activeFigure, setActiveFigure] = useState(historicalFigures[0].id);
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isQuizDone, setIsQuizDone] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const curQ = quizGenealogy[currentQIdx];
  const activeFigData = historicalFigures.find((f) => f.id === activeFigure);

  const handleSelectAnswer = (idx) => {
    if (isAnswered) return;
    setSelectedOpt(idx);
    setIsAnswered(true);
    if (idx === curQ.correct) {
      setQuizScore((prev) => prev + 25);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIdx < quizGenealogy.length - 1) {
      setCurrentQIdx((prev) => prev + 1);
      setSelectedOpt(null);
      setIsAnswered(false);
    } else {
      setIsQuizDone(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentQIdx(0);
    setQuizScore(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setIsQuizDone(false);
  };

  const handleCopyDraft = () => {
    const draftText = `[RANCANGAN STRUKTUR INFOGRAFIS: SILSILAH SUKU DAYAK BAKUMPAI]
Judul: Menelusuri Pohon Silsilah & Garis Keturunan Dayak Bakumpai di DAS Barito

1. POHON INDUK (ROOT):
   - Rumpun Induk: Dayak Ngaju (Tanah Dayak).
   - Subetnis Serumpun: Dayak Bakumpai, Dayak Mengkatip, Dayak Berangas, Dayak Siang-Murung.

2. PUSAT ASAL & JALUR MIGRASI:
   - Asal Mula: Lebu Bakumpai (Ulu Benteng, Marabahan).
   - Jalur Sungai Barito: Menyisir ke Buntok (Barsel), Muara Teweh (Barut), Puruk Cahu (Mura), hingga Long Iram (Kaltim).
   - Arti Nama: Ba (memiliki) + Kumpai (rumput tepian sungai).

3. GARIS SILSILAH TOKOH PEJUANG & LELUHUR:
   - Damang Kendet ➔ Panglima Wangkang (Ksatria Perang Barito).
   - Tumenggung Surapati (Garis Dayak Siang & Bakumpai - Penenggelam Kapal Perang Onrust).
   - Datu Marabahan ➔ KH. Hasan Basri (Garis Ulama & Penjaga Adat).

4. SISTEM KEKERABATAN & NILAI HUMA BETANG:
   - Sistem Bilateral: Mengakui garis keturunan ayah dan ibu secara setara.
   - Tradisi Bubuhan: Ikatan kekeluargaan serumpun yang menjunjung musyawarah mufakat & gotong royong.

5. AKSI NYATA GENERASI MUDA:
   - Menghormati silsilah keluarga dan tetua adat.
   - Menjaga kerukunan antarwarga sekolah tanpa membeda-bedakan latar belakang suku/agama.

Dibuat oleh: [Nama Siswa / Kelompok] - Kelas: [Kelas]`;

    navigator.clipboard.writeText(draftText).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  return (
    <div className="min-h-screen bg-stone-50 text-gray-800 font-sans antialiased">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div
              style={{ backgroundColor: "#8E1616", color: "#ffffff" }}
              className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg shadow-md"
            >
              🌳
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-gray-900 leading-tight">
                E-Modul Genealogi Mulok
              </h1>
              <p className="text-xs text-amber-600 font-semibold tracking-wide">
                Silsilah Suku Dayak Bakumpai
              </p>
            </div>
          </div>
          <nav className="flex items-center space-x-2 sm:space-x-5 text-xs sm:text-sm font-semibold text-gray-700">
            <a
              href="#pohon"
              className="hidden lg:inline hover:text-red-700 transition"
            >
              Pohon Silsilah
            </a>
            <a
              href="#migrasi"
              className="hidden md:inline hover:text-red-700 transition"
            >
              Jalur Migrasi
            </a>
            <a
              href="#tokoh"
              className="hidden md:inline hover:text-red-700 transition"
            >
              Tokoh
            </a>
            <a
              href="#kekerabatan"
              className="hidden lg:inline hover:text-red-700 transition"
            >
              Kekerabatan
            </a>
            <a href="#kuis" className="hover:text-red-700 transition">
              Kuis
            </a>

            {/* TOMBOL INFOGRAFIS DENGAN WARNA & TEKS KONTRAS */}
            <a
              href="#tugas"
              style={{ backgroundColor: "#8E1616", color: "#ffffff" }}
              className="px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-xl font-bold shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-200 flex items-center gap-1.5 border border-red-950 no-underline"
            >
              <span>📊</span>
              <span className="text-white font-bold">Proyek Infografis</span>
            </a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950 text-white py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <span>📜 Kajian Genealogi & Sejarah Dayak Kalimantan Tengah</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Menelusuri{" "}
            <span className="text-amber-400">Silsilah & Asal-Usul</span> Suku
            Dayak Bakumpai
          </h2>
          <p className="max-w-3xl mx-auto text-gray-300 text-sm sm:text-base leading-relaxed">
            Menyingkap akar garis keturunan dari rumpun induk{" "}
            <strong>Dayak Ngaju</strong>, jejak diaspora di sepanjang tepian
            Sungai Barito, garis silsilah para ksatria pejuang, serta falsafah
            kekerabatan <em>Huma Betang</em>.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <a
              href="#pohon"
              className="px-6 py-3 rounded-xl bg-amber-500 text-stone-950 font-bold hover:bg-amber-400 shadow-lg transition"
            >
              Eksplorasi Pohon Silsilah ➔
            </a>
            <a
              href="#kuis"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold transition"
            >
              Uji Pengetahuan Silsilah
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 1: POHON SILSILAH ETNIS (GENEALOGY TREE) */}
      <section id="pohon" className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-red-800 font-bold text-xs uppercase tracking-widest">
            Bagian 1
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Pohon Silsilah Etnis & Hubungan Serumpun
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Bagan pertalian darah dan rumpun kekerabatan suku Dayak Bakumpai
            dengan subetnis Dayak lainnya.
          </p>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-md">
          {/* Root Card */}
          <div className="p-5 bg-gradient-to-r from-red-900 to-stone-900 text-white rounded-2xl shadow-md text-center max-w-md mx-auto mb-8 border border-red-800">
            <span className="text-xs uppercase font-bold text-amber-300 tracking-wider">
              Akar Leluhur Teratas
            </span>
            <h3 className="text-lg font-extrabold mt-1">
              {genealogyTree.root.name}
            </h3>
            <p className="text-xs text-stone-300 mt-1">
              {genealogyTree.root.desc}
            </p>
          </div>

          <div className="text-center text-red-800 font-bold text-lg -mt-4 mb-6">
            ↓ Percabangan Subetnis Serumpun ↓
          </div>

          {/* Branches Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {genealogyTree.root.branches.map((branch, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition ${
                  branch.highlight
                    ? "bg-amber-50/80 border-amber-400 ring-2 ring-amber-300/60 shadow-sm"
                    : "bg-stone-50 border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4
                    className={`font-bold text-sm ${branch.highlight ? "text-amber-900" : "text-gray-900"}`}
                  >
                    {branch.name}
                  </h4>
                  {branch.highlight && (
                    <span className="px-2 py-0.5 bg-amber-200 text-amber-900 rounded text-[10px] font-bold">
                      Fokus Kajian
                    </span>
                  )}
                </div>
                <span className="inline-block text-xs font-semibold text-red-800 mb-1">
                  {branch.status}
                </span>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {branch.origin}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: ASAL MULA & JALUR DIASPORA DAS BARITO */}
      <section id="migrasi" className="bg-stone-100 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-700 font-bold text-xs uppercase tracking-widest">
              Bagian 2
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
              Jejak Asal Mula & Garis Persebaran Geografis
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Dari Lebu Bakumpai di muara hingga pedalaman hulu Barito dan
              Mahakam.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-lg mb-3">
                  1
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">
                  Lebu Bakumpai (Ulu Benteng)
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Pusat awal pemukiman leluhur bermula di <em>Lebu Bakumpai</em>{" "}
                  (sekitar Ulu Benteng, Marabahan). Wilayah tepian sungai yang
                  banyak ditumbuhi rumput air (*kumpai*) menjadi cikal bakal
                  penamaan suku ini.
                </p>
              </div>
              <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md mt-4 inline-block">
                Titik Awal Silsilah
              </span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-red-100 text-red-800 flex items-center justify-center font-bold text-lg mb-3">
                  2
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">
                  Penyisiran ke Hulu Kalteng
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Melalui jalur transportasi sungai menggunakan *jukung*,
                  generasi Bakumpai menyisir ke hulu Sungai Barito mendiami
                  Buntok (Barito Selatan), Muara Teweh (Barito Utara), hingga
                  Puruk Cahu (Murung Raya).
                </p>
              </div>
              <span className="text-[11px] font-bold text-red-800 bg-red-50 px-2.5 py-1 rounded-md mt-4 inline-block">
                Ekspansi DAS Barito
              </span>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-lg mb-3">
                  3
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">
                  Diaspora ke Mahakam (Kaltim)
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Sebagian kelompok keluarga Dayak Bakumpai melakukan perjalanan
                  melintasi Pegunungan Muller menuju hulu Sungai Mahakam dan
                  mendirikan komunitas di{" "}
                  <strong>Long Iram (Kutai Barat)</strong>.
                </p>
              </div>
              <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md mt-4 inline-block">
                Jejak Keturunan di Kaltim
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GARIS SILSILAH TOKOH HISTORIS */}
      <section id="tokoh" className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-red-800 font-bold text-xs uppercase tracking-widest">
            Bagian 3
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Garis Keturunan Tokoh Pejuang & Ulama
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Pilih garis silsilah tokoh di bawah ini untuk melihat peranan
            penting mereka dalam sejarah Kalimantan.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {historicalFigures.map((fig) => (
            <button
              key={fig.id}
              onClick={() => setActiveFigure(fig.id)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
                activeFigure === fig.id
                  ? "bg-red-800 text-white shadow-md"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
              }`}
            >
              {fig.name}
            </button>
          ))}
        </div>

        {/* Active Figure Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-md">
          <div className="border-b border-gray-100 pb-4 mb-6 flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="px-2.5 py-1 bg-amber-100 text-amber-900 rounded-md text-xs font-bold">
                {activeFigData.badge}
              </span>
              <h3 className="text-xl font-extrabold text-gray-900 mt-2">
                {activeFigData.name}
              </h3>
              <p className="text-xs text-red-800 font-bold mt-0.5">
                Peran: {activeFigData.role}
              </p>
            </div>
            <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 text-right">
              <span className="text-[10px] text-gray-400 block uppercase font-bold">
                Silsilah / Kekerabatan:
              </span>
              <span className="text-xs font-bold text-gray-800">
                {activeFigData.lineage}
              </span>
            </div>
          </div>

          <div className="p-5 bg-stone-50 rounded-2xl border border-stone-200">
            <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Riwayat & Jasa Historis:
            </h4>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
              {activeFigData.desc}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: SISTEM KEKERABATAN BILATERAL & HUMA BETANG */}
      <section id="kekerabatan" className="bg-stone-100 py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-amber-700 font-bold text-xs uppercase tracking-widest">
              Bagian 4
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
              Sistem Kekerabatan & Ikatan Bubuhan
            </h2>
            <p className="text-gray-600 text-sm mt-2">
              Bagaimana masyarakat Dayak Bakumpai menjaga persaudaraan, silsilah
              garis keturunan, dan hukum adat.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center space-x-3 mb-3">
                <span className="w-8 h-8 rounded-lg bg-red-100 text-red-800 flex items-center justify-center font-bold">
                  ⚖
                </span>
                <h3 className="font-bold text-gray-900 text-base">
                  Sistem Kekerabatan Bilateral (Parental)
                </h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Masyarakat Dayak Bakumpai memperhitungkan garis keturunan dari{" "}
                <strong>pihak ayah dan pihak ibu secara setara</strong>.
              </p>
              <ul className="space-y-1.5 text-xs text-gray-700">
                <li>
                  • Hak waris dan kedudukan keluarga diakui adil bagi laki-laki
                  maupun perempuan.
                </li>
                <li>
                  • Melambangkan kesetaraan gender yang selaras dengan prinsip
                  hidup rumah adat <em>Huma Betang</em>.
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center space-x-3 mb-3">
                <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  🤝
                </span>
                <h3 className="font-bold text-gray-900 text-base">
                  Konsep "Bubuhan" & Tradisi Gotong Royong
                </h3>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                <em>Bubuhan</em> adalah ikatan kekeluargaan besar serumpun yang
                didasarkan pada pertalian darah leluhur yang sama.
              </p>
              <ul className="space-y-1.5 text-xs text-gray-700">
                <li>
                  • Segala urusan pernikahan adat (*Pelek Rujin Pangawin*) dan
                  hajatan diputuskan bersama secara musyawarah.
                </li>
                <li>
                  • Memegang teguh prinsip <em>"Handep"</em> atau gotong royong
                  tolong-menolong tanpa membeda-bedakan.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: KUIS INTERAKTIF SILSILAH */}
      <section id="kuis" className="bg-stone-900 py-16 px-4 text-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold uppercase">
              Uji Pemahaman Genealogi
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
              Kuis Silsilah & Asal-Usul Dayak Bakumpai
            </h2>
            <p className="text-stone-400 text-xs sm:text-sm mt-1">
              Jawab pertanyaan berikut untuk mengevaluasi pemahaman Anda
              mengenai garis keturunan dan tokoh leluhur.
            </p>
          </div>

          {!isQuizDone ? (
            <div className="bg-stone-800 border border-stone-700 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div>
                <div className="flex justify-between items-center text-xs text-amber-400 font-bold mb-3">
                  <span>
                    Pertanyaan {currentQIdx + 1} dari {quizGenealogy.length}
                  </span>
                  <span>Skor: {quizScore}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-gray-100 mb-4 leading-snug">
                  {curQ.question}
                </h3>

                <div className="space-y-3">
                  {curQ.options.map((opt, idx) => {
                    let btnStyle =
                      "bg-stone-700/60 border-stone-600 text-stone-200 hover:bg-stone-700";
                    if (isAnswered) {
                      if (idx === curQ.correct) {
                        btnStyle =
                          "bg-emerald-900/80 border-emerald-500 text-emerald-200 font-bold";
                      } else if (idx === selectedOpt) {
                        btnStyle =
                          "bg-rose-900/80 border-rose-500 text-rose-200";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelectAnswer(idx)}
                        disabled={isAnswered}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition flex items-center space-x-3 ${btnStyle}`}
                      >
                        <span className="w-6 h-6 rounded-lg bg-stone-800 text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`mt-4 p-4 rounded-xl text-xs sm:text-sm leading-relaxed border ${
                      selectedOpt === curQ.correct
                        ? "bg-emerald-900/40 border-emerald-600 text-emerald-300"
                        : "bg-rose-900/40 border-rose-600 text-rose-300"
                    }`}
                  >
                    <strong className="block mb-0.5">
                      {selectedOpt === curQ.correct
                        ? "✅ Jawaban Tepat!"
                        : "❌ Jawaban Kurang Tepat."}
                    </strong>
                    {curQ.explanation}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-stone-700 flex justify-end">
                {isAnswered && (
                  <button
                    onClick={handleNextQuestion}
                    className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition"
                  >
                    {currentQIdx < quizGenealogy.length - 1
                      ? "Pertanyaan Berikutnya ➔"
                      : "Lihat Hasil Akhir"}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-stone-800 border border-stone-700 rounded-3xl p-8 text-center space-y-4">
              <div className="text-4xl">🏆</div>
              <h3 className="text-2xl font-bold text-white">
                Evaluasi Silsilah Selesai!
              </h3>
              <p className="text-stone-300 text-sm">
                Skor Anda:{" "}
                <strong className="text-amber-400 text-2xl">{quizScore}</strong>{" "}
                / 100 poin. Pemahaman Anda tentang silsilah dan identitas suku
                Dayak Bakumpai sangat baik!
              </p>
              <button
                onClick={handleRestartQuiz}
                className="px-6 py-2.5 rounded-xl bg-red-800 text-white font-bold text-xs hover:bg-red-900 transition"
              >
                Ulangi Kuis 🔄
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: TUGAS PROYEK INFOGRAFIS SILSILAH */}
      <section id="tugas" className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-red-800 font-bold text-xs uppercase tracking-widest">
            Tugas Proyek Siswa
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
            Pembuatan Infografis Silsilah
          </h2>
          <p className="text-gray-600 text-sm mt-2">
            Rancang bagan pohon silsilah edukatif mengenai asal-usul dan garis
            keturunan suku Dayak Bakumpai.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b pb-3">
              Petunjuk Pengerjaan Proyek
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-gray-700">
              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 rounded-full bg-red-100 text-red-800 flex items-center justify-center font-bold text-xs shrink-0">
                  1
                </span>
                <p>
                  <strong>Tema Utama:</strong>{" "}
                  <em>
                    "Pohon Silsilah, Jalur Diaspora, & Tokoh Pejuang Suku Dayak
                    Bakumpai di DAS Barito"
                  </em>
                  .
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 rounded-full bg-red-100 text-red-800 flex items-center justify-center font-bold text-xs shrink-0">
                  2
                </span>
                <p>
                  <strong>Elemen Wajib Infografis:</strong>
                  <br />• Bagan Akar Rumpun (Dayak Ngaju ➔ Bakumpai &
                  Mengkatip).
                  <br />• Jalur Peta Persebaran (Marabahan ➔ Barsel ➔ Barut ➔
                  Murung Raya).
                  <br />• Profil Silsilah 1 Tokoh Ksatria (misal: Damang Kendet
                  & Panglima Wangkang atau Tumenggung Surapati).
                  <br />• Nilai Kekerabatan Bilateral & Huma Betang.
                </p>
              </div>

              <div className="flex items-start space-x-3">
                <span className="w-6 h-6 rounded-full bg-red-100 text-red-800 flex items-center justify-center font-bold text-xs shrink-0">
                  3
                </span>
                <p>
                  <strong>Aplikasi Desain:</strong> Canva, Figma, CorelDraw,
                  atau gambar tangan rapi di kertas gambar A3.
                </p>
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-bold text-amber-900">
                  Draf Struktur Konten Infografis Silsilah
                </h4>
                <p className="text-[11px] text-amber-700">
                  Salin draf teks panduan bagan silsilah untuk desain Anda.
                </p>
              </div>
              <button
                onClick={handleCopyDraft}
                className="px-3.5 py-2 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs hover:bg-amber-400 transition"
              >
                {isCopied ? "✔ Draf Tersalin!" : "📋 Salin Draf Teks"}
              </button>
            </div>
          </div>

          <div className="bg-stone-50 p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">
                📊 Rubrik Penilaian
              </h3>
              <ul className="space-y-3 text-xs text-gray-600">
                <li className="p-2.5 bg-white rounded-xl border border-gray-200">
                  <strong className="text-gray-900 block mb-0.5">
                    Ketepatan Silsilah & Data (40%)
                  </strong>
                  Akurasi bagan pohon keturunan dari Ngaju ke Bakumpai serta
                  jalur DAS Barito.
                </li>
                <li className="p-2.5 bg-white rounded-xl border border-gray-200">
                  <strong className="text-gray-900 block mb-0.5">
                    Kreativitas Visual Bagan (35%)
                  </strong>
                  Kerapian bagan genealogi, hierarki visual panah silsilah, dan
                  estetika motif Dayak.
                </li>
                <li className="p-2.5 bg-white rounded-xl border border-gray-200">
                  <strong className="text-gray-900 block mb-0.5">
                    Pesan Nilai Kekerabatan (25%)
                  </strong>
                  Kesesuaian penerapan prinsip Huma Betang dan kekeluargaan di
                  sekolah.
                </li>
              </ul>
            </div>
            <div className="text-[11px] text-gray-500 text-center mt-4">
              Kumpulkan karya infografis dalam format JPG/PDF kepada guru Muatan
              Lokal.
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-stone-400 text-xs py-8 border-t border-stone-800">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-2">
          <p className="text-stone-300 font-semibold">
            Media Pembelajaran Interaktif Genealogi & Sejarah Dayak Bakumpai
          </p>
          <p>
            Kurikulum Muatan Lokal Kalimantan Tengah 2024 & Kajian Silsilah DAS
            Barito.
          </p>
        </div>
      </footer>
    </div>
  );
}
