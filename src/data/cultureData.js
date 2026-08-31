export const quizQuestions = [
  {
    id: 1,
    question:
      "Secara etimologis, sebutan nama suku 'Bakumpai' memiliki arti...",
    options: [
      "Suku yang pandai menganyam rotan hutan",
      "Masyarakat yang memiliki banyak rumput (tepian sungai)",
      "Penjelajah sungai dan lautan luas",
      "Ksatria pelindung Huma Betang",
    ],
    correct: 1,
    explanation:
      "Bakumpai berasal dari kata 'Ba' (memiliki) dan 'Kumpai' (rumput), merujuk pada masyarakat tepian sungai Barito yang banyak ditumbuhi rumput air.",
  },
  {
    id: 2,
    question:
      "Prinsip dasar 'Belom Bahadat' dalam kebudayaan Dayak mengajarkan manusia untuk...",
    options: [
      "Hanya mementingkan kelompoknya sendiri tanpa aturan",
      "Hidup beradat yang memegang sikap sembah kepada Tuhan, hormat pada alam, dan sopan kepada sesama",
      "Menghindari musyawarah saat terjadi konflik antarwarga",
      "Membalas perbuatan buruk orang lain dengan perbuatan serupa",
    ],
    correct: 1,
    explanation:
      "Belom Bahadat adalah filosofi hidup beradat memanusiakan manusia dengan 3 pilar: hormat pada Tuhan, alam/lingkungan, dan sesama insan.",
  },
  {
    id: 3,
    question:
      "Dalam fabel 'Terperangkap dalam Mulut Kera', pesan apa yang disampaikan burung Pipit kepada Itik terkait etos kerja?",
    options: [
      "Pemuda sejati harus pasif dan menikmati warisan orang tua",
      "Generasi muda harus mampu berinovasi menciptakan hal baru di samping menjaga tradisi luhur",
      "Boleh mengambil hak orang lain tanpa izin asalkan tidak ketahuan",
      "Cukup berdiam diri saat menghadapi masalah besar",
    ],
    correct: 1,
    explanation:
      "Pipit menasihati agar generasi muda berpikiran maju, memiliki daya inovasi kerja mandiri, dan tidak hanya bersikap pasif mau enaknya saja.",
  },
  {
    id: 4,
    question:
      "Kearifan lingkungan (eco-wisdom) yang tercermin dalam fabel 'Kisah Burung Ranggang Tutup' adalah...",
    options: [
      "Memburu burung langka untuk dijadikan pajangan sangkar",
      "Membiarkan burung Ranggang Tutup hidup bebas karena perannya vital dalam penyerbukan buah di hutan",
      "Menebang seluruh pohon tempat bersarang burung",
      "Mengutamakan keuntungan berburu dibanding kelestarian hutan",
    ],
    correct: 1,
    explanation:
      "Masyarakat Dayak menganggap Burung Ranggang Tutup berjasa bagi kesuburan hutan sehingga dilarang diburu demi menjaga keseimbangan alam.",
  },
];

export const fablesData = {
  fabel1: {
    id: "fabel1",
    title: "Terperangkap dalam Mulut Kera",
    characters:
      "Kera Tua (Kikir & Menghina), Itik (Pelanggar Izin & Pendendam), Burung Pipit (Bijak, Inovatif, Ibu Penyayang)",
    quote1: {
      label: "Kutipan Olok-olok Kera:",
      text: '"Hussst jubilah! Dasar tidak malu, mandi di tepian orang tidak minta izin. Sayap seperti kayu sebidang, patuk seperti sendok, mata seperti kutu busuk tidak pantas mandi di tepianku!"',
    },
    quote2: {
      label: "Nasihat Pipit tentang Inovasi:",
      text: '"Pemuda yang berpikiran maju baru akan puas bila ia mampu menciptakan yang baru di samping menjaga peninggalan orang dahulu."',
    },
    moralValues: [
      {
        title: "Hindari Olok-olok Fisik",
        desc: "Mengejek kekurangan fisik orang lain adalah perbuatan tercela yang hanya memicu masalah baru.",
      },
      {
        title: "Adab Meminta Izin",
        desc: "Menghormati hak orang lain dengan selalu meminta izin sebelum memakai barang/tempat milik orang lain.",
      },
      {
        title: "Inovasi & Etos Kerja",
        desc: "Generasi muda harus berdaya cipta, produktif berkarya, dan tidak hanya bersikap pasif.",
      },
      {
        title: "Berdamai & Anti-Dendam",
        desc: "Membalas ejekan dengan kejahatan hanya akan memperpanjang lingkaran kehancuran.",
      },
      {
        title: "Ketenangan Berpikir",
        desc: "Menghadapi masalah pelik dengan kepala dingin dan kasih sayang yang tulus.",
      },
    ],
  },
  fabel2: {
    id: "fabel2",
    title: "Kisah Burung Ranggang Tutup",
    characters:
      "Ranggang Tutup (Pemimpin Adil & Penjaga Alam), Anggang (Iri Dengki), Tupai & Darakuku (Kolaboratif)",
    quote1: {
      label: "Kutipan Keseimbangan Alam:",
      text: '"Ranggang Tutup adalah burung liar yang tidak diburu, sebab jika bunyi Ranggang Tutup tidak terdengar lagi berarti buah-buahan tidak terjadi."',
    },
    quote2: {
      label: "Kutipan Musyawarah Mufakat:",
      text: '"Semua marga satwa berkumpul mengadakan sidang... Sekali lagi marga satwa itu merembuk mencari jalan keluarnya. Dengan kata mufakat terbuhul kata sepakat."',
    },
    moralValues: [
      {
        title: "Pelestarian Ekosistem (Eco-Wisdom)",
        desc: "Menjaga satwa penyerbuk tanaman agar ketersediaan pangan dan rantai makanan di hutan tetap lestari.",
      },
      {
        title: "Menolak Sifat Iri Dengki",
        desc: "Iri hati atas terpilihnya pemimpin yang adil hanya membawa prasangka buruk dan memecah belah komunitas.",
      },
      {
        title: "Mendahulukan Kepentingan Umum",
        desc: "Pemimpin sejati mengutamakan kesejahteraan dan kemakmuran rakyat di atas kepentingan pribadi.",
      },
      {
        title: "Musyawarah dalam Mengatasi Krisis",
        desc: "Mengutamakan rembuk bersama dan dialog damai untuk menemukan solusi permasalahan bersama.",
      },
      {
        title: "Semangat Gotong Royong",
        desc: "Bekerja sama bahu-membahu (berat sama dipikul, ringan sama dijinjing) demi tujuan luhur bersama.",
      },
    ],
  },
};
