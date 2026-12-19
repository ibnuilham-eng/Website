/* ==========================================================================
   BEM FAST UB 2027 — Kabinet Samasta Aksa
   Centralized Content & Structured Data + Live CMS Local Override Support
   ========================================================================== */

window.SAMASTA_DEFAULT_DATA = {
  meta: {
    orgName: "BEM FAST UB",
    orgFullName: "Badan Eksekutif Mahasiswa Fakultas Sains dan Teknologi Peternakan Universitas Brawijaya",
    cabinetName: "Kabinet Samasta Aksa",
    year: "2027",
    hashtag: "#SamastaAksa2027",
    taglineHtml: 'Menyatukan yang <span class="hl-blue">berbeda</span>, menguatkan yang <span class="hl-maroon">bersama</span>, untuk <span class="hl-gold">Peternakan Brawijaya</span>',
    heroTitle: "Portal Media Informasi Resmi BEM FAST UB",
    heroDesc: "Pusat informasi dan pelayanan Badan Eksekutif Mahasiswa Fakultas Sains dan Teknologi Peternakan Universitas Brawijaya (Kabinet Samasta Aksa 2027). Akses berita acara, struktur kabinet, lembaga kemahasiswaan, informasi kampus, serta layanan terpadu dalam satu pintu.",
    logoPath: "assets/img/logo-samasta-aksa.png",
    wordmarkPath: "assets/img/wordmark-samasta-aksa.png",
    folderIconPath: "assets/img/icon-folder-samasta.png",
    address: "Gedung Sekretariat Bersama LK FAST UB, Jl. Veteran, Kec. Lowokwaru, Kota Malang, Jawa Timur 65145",
    email: "bemfast@ub.ac.id",
    whatsapp: "+62 822-2333-2115",
    whatsappUrl: "https://wa.me/6282223332115",
    instagram: "@bemfastub",
    instagramUrl: "https://www.instagram.com/bemfastub/",
    tiktok: "@bemfast.ub",
    tiktokUrl: "https://www.tiktok.com/@bemfast.ub",
    youtube: "BEM FAST UB Official",
    youtubeUrl: "https://www.youtube.com/@bemfastub",
    linkedin: "BEM FAST Universitas Brawijaya",
    linkedinUrl: "https://www.linkedin.com/company/bem-fapet-ub/"
  },

  ticker: {
    badge: "INFO SERU 2027",
    items: [
      "Open Recruitment Staf Muda & Magang Kabinet Samasta Aksa 2027 resmi dibuka! Yuk gabung bareng kita!",
      "Mau ajukan Media Partner? Klik bagian Media Partner di halaman Layanan buat baca SOP & langsung isi SPS!",
      "Dialog Kandang 2027: Forum Aspirasi Mahasiswa, LSO, & Dekanat FAST UB digelar 28 Februari 2027.",
      "Butuh advokasi UKT atau ruang aman? Kanal Lapor FAST & P3 siap menemani kamu!"
    ],
    ctaLabel: "Cek Layanan →",
    ctaHref: "layanan.html"
  },

  nav: [
    { label: "Beranda", href: "index.html", id: "beranda" },
    {
      label: "Profile",
      href: "profil.html",
      id: "profil",
      children: [
        { label: "Filosofi Kabinet & Nama", desc: "Makna Samasta Aksa dari keberagaman satu poros", href: "profil.html#tentang" },
        { label: "Filosofi Logo", desc: "Bedah interaktif lengkung emas, insan intelektual & sayap", href: "profil.html#filosofi-logo" },
        { label: "Visi, Misi & Budaya Kerja", desc: "Humanis, Akuntabel, Disiplin, Inklusif & Responsif", href: "profil.html#visi-misi" }
      ]
    },
    { label: "Struktur", href: "struktur.html", id: "struktur" },
    { label: "Lembaga", href: "lembaga.html", id: "lembaga" },
    { label: "Berita Acara", href: "berita.html", id: "berita" },
    { label: "Informasi", href: "informasi.html", id: "informasi" },
    { label: "Layanan", href: "layanan.html", id: "layanan" },
    { label: "Open Recruitment", href: "recruitment.html", id: "recruitment" },
    { label: "Wall of Stars", href: "wall-of-star.html", id: "wall-of-star" }
  ],

  stats: [
    { value: "13", label: "BPI, Biro & Kementerian" },
    { value: "9", label: "UKM, Komunitas & DPM" },
    { value: "24/7", label: "Akses Portal & Tiket" },
    { value: "1.850+", label: "Warga FAST UB" }
  ],

  heroOrbit: {
    kicker: "KABINET",
    modelPath: "assets/models/samasta-aksa.glb",
    shape: "ellipse",
    radiusX: 590,
    radiusY: 188,
    rotation: -15,
    duration: 42,
    itemSize: 98,
    depth: 0.62,
    showPath: true,
    images: [
      {
        src: "assets/img/orbit/orbit-1.jpg",
        tag: "Advokesma",
        title: "Dialog Kandang 2027: Forum Aspirasi Mahasiswa & Dekanat FAST UB",
        alt: "Mahasiswa FAST UB berdiskusi dalam forum aspirasi Dialog Kandang 2027",
        href: "berita.html"
      },
      {
        src: "assets/img/orbit/orbit-2.jpg",
        tag: "Rispen",
        title: "Inovasi Smart Animal Industry & Riset Nutrisi Sapi Perah",
        alt: "Mahasiswa FAST UB menguji sensor IoT peternakan cerdas di kandang riset",
        href: "wall-of-star.html"
      },
      {
        src: "assets/img/orbit/orbit-3.jpg",
        tag: "Sosling",
        title: "Boer Village Project: Pembuatan Pakan Silase Bersama Peternak Mitra",
        alt: "Kolaborasi mahasiswa FAST UB dan peternak desa membuat pakan silase",
        href: "berita.html"
      },
      {
        src: "assets/img/orbit/orbit-4.jpg",
        tag: "Samasta Aksa",
        title: "Sinergi 13 Elemen BPI, Biro & Kementerian Kabinet Samasta Aksa",
        alt: "Diskusi kolaboratif pengurus BEM FAST UB Kabinet Samasta Aksa",
        href: "struktur.html"
      },
      {
        src: "assets/img/orbit/orbit-5.jpg",
        tag: "Klinik PKM",
        title: "Laboratorium Bioteknologi & Pengolahan Hasil Ternak FAST UB",
        alt: "Riset laboratorium mahasiswa Fakultas Sains dan Teknologi Peternakan UB",
        href: "informasi.html"
      },
      {
        src: "assets/img/orbit/orbit-6.jpg",
        tag: "Senora",
        title: "Pentas Apresiasi Seni, Musik Kampus & Budaya Mahasiswa FAST",
        alt: "Penampilan musik akustik dan budaya mahasiswa FAST UB di plaza kampus",
        href: "lembaga.html"
      },
      {
        src: "assets/img/orbit/orbit-7.jpg",
        tag: "Ekraf",
        title: "FAST Smart Farm Expo & Inkubasi Produk Olahan Ternak Mahasiswa",
        alt: "Bazar kewirausahaan produk susu dan yogurt mahasiswa FAST UB",
        href: "layanan.html"
      },
      {
        src: "assets/img/orbit/orbit-8.jpg",
        tag: "Solidaritas",
        title: "Semangat Sportivitas Kontingen Atlet & Suporter Warga FAST UB",
        alt: "Selebrasi sportivitas atlet mahasiswa dan suporter FAST UB",
        href: "wall-of-star.html"
      }
    ]
  },

  leadership: {
    president: {
      initials: "AR",
      role: "Presiden BEM FAST UB 2027",
      name: "MOCH.DWI PUTRA ",
      prodi: "S1 Peternakan • Angkatan 2024"
    },
    vicePresident: {
      initials: "KN",
      role: "Wakil Presiden BEM FAST UB 2027",
      name: "NAILY SA'IDAH",
      prodi: "S1 Peternakan • Angkatan 2024"
    },
    philosophyName: "SAMASTA AKSA hadir sebagai representasi dari keberagaman yang dipersatukan oleh satu poros perjuangan. Setiap individu adalah bagian penting yang memiliki peran dan makna tersendiri. Tidak ada langkah yang berdiri sendiri, sebab setiap kontribusi menjadi kekuatan yang saling terhubung dan melengkapi. Dengan menjadikan kebersamaan sebagai fondasi dan tujuan bersama sebagai arah, Samasta Aksa berkomitmen untuk tumbuh, bergerak, dan menciptakan kebermanfaatan melalui satu kesatuan yang utuh. Melalui semangat kebersamaan, kolaborasi, dan rasa memiliki, setiap elemen bergerak bersama, saling menguatkan, serta mengambil bagian dalam proses mewujudkan perubahan.",
    quote: "Tidak ada langkah yang berdiri sendiri! Di Samasta Aksa, setiap ide, suara, dan kontribusi warga Peternakan Brawijaya saling menguatkan demi perubahan yang nyata dan asyik dijalani bareng.",
    greetingTitle: "Sambutan Pimpinan Kabinet Samasta Aksa",
    greetingBody: "Selamat datang di portal resmi BEM FAST Universitas Brawijaya 2027. Ruang digital ini hadir untuk memudahkan sivitas akademika mengakses informasi kegiatan, struktur organisasi, direktori lembaga/UKM, serta pengajuan layanan mahasiswa secara terbuka dan ramah."
  },

  logoAnatomy: [
    {
      id: "gold-curve",
      num: 1,
      title: "Bentuk Lengkung Berwarna Emas",
      subtitle: "Perjalanan, Pertumbuhan & Transformasi Berkelanjutan",
      desc: "Bentuk lengkung berwarna emas merepresentasikan perjalanan, pertumbuhan, dan transformasi yang berkelanjutan. Alur yang dinamis menggambarkan bahwa kepemimpinan merupakan sebuah proses yang membutuhkan kemampuan beradaptasi, keteguhan, serta kebijaksanaan dalam menghadapi setiap tantangan. Warna emas melambangkan kemuliaan, nilai luhur, dan cita-cita tinggi yang menjadi landasan dalam membawa perubahan positif.",
      pos: { top: "24%", left: "49%" }
    },
    {
      id: "intellectual",
      num: 2,
      title: "Elemen Merah Berdiri (Insan Intelektual)",
      subtitle: "Pendidikan, Wawasan & Keberanian Berkarya",
      desc: "Merepresentasikan insan intelektual yang terus bertumbuh melalui ilmu pengetahuan. Bagian bawah melambangkan pendidikan, wawasan, dan landasan keilmuan, sedangkan bagian atas menggambarkan keberanian untuk bergerak, berkarya, dan memberikan kontribusi nyata.",
      pos: { top: "48%", left: "50%" }
    },
    {
      id: "wings-red-cream",
      num: 3,
      title: "Sayap Merah & Cream (Kesatuan & Kolaborasi)",
      subtitle: "Keberanian Aspirasi & Kebijaksanaan",
      desc: "Melambangkan kesatuan, kolaborasi, serta keseimbangan dalam sebuah kepemimpinan. Elemen merah merepresentasikan keberanian, semangat perjuangan, dan energi dalam menyuarakan aspirasi mahasiswa, sedangkan warna cream mencerminkan kebijaksanaan dan tanggung jawab. Kedua elemen tersebut menggambarkan BEM sebagai wadah yang menyatukan berbagai potensi untuk bergerak dan berkembang bersama.",
      pos: { top: "55%", left: "73%" }
    }
  ],

  visionMission: {
    vision: "Mewujudkan BEM FAST UB sebagai poros kesatuan yang inklusif dalam merangkul keberagaman, adaptif dan resilien dalam menjawab kebutuhan, serta profesional dalam mengoptimalkan fungsi organisasi.",
    missions: [
      {
        title: "Pelayanan Inklusif sesuai Kebutuhan Mahasiswa",
        desc: "Menghadirkan akses layanan kemahasiswaan, advokasi, media partner, dan ruang aman yang ramah serta setara untuk semua."
      },
      {
        title: "Pengembangan Prestatif sesuai Potensi Karier dan Ilmu",
        desc: "Mendorong mahasiswa FAST UB bertumbuh lewat riset, keprofesian, minat bakat, dan inkubasi bisnis."
      },
      {
        title: "Pergerakan Proaktif serta Konstruktif sesuai Aspirasi dan Isu Strategis",
        desc: "Mengawal isu ketahanan pangan, kebijakan peternakan, dan kebijakan kampus secara kritis dan solutif."
      },
      {
        title: "Pengabdian Kolaboratif sesuai Kebutuhan dan Potensi Masyarakat",
        desc: "Menjembatani ilmu peternakan dan aksi sosial-lingkungan secara langsung ke masyarakat mitra."
      },
      {
        title: "Pengendalian Profesional sesuai Kompetensi dan Fungsi Organisasi",
        desc: "Menjaga tata kelola internal kabinet yang transparan, tertib, akuntabel, dan kolaboratif."
      }
    ],
    coreValues: [
      { code: "01", name: "Humanis", desc: "Menghargai setiap individu, mendengarkan aspirasi tanpa menghakimi, serta menjaga hubungan organisasi yang sehat dan saling menghormati." },
      { code: "02", name: "Akuntabel", desc: "Bertanggung jawab dalam setiap pelaksanaan tugas melalui kejelasan penanggung jawab, ketepatan tenggat waktu, serta hasil kerja yang transparan dan dapat dipertanggungjawabkan." },
      { code: "03", name: "Disiplin", desc: "Membiasakan budaya kerja yang tertib, konsisten, dan berkomitmen terhadap prioritas, waktu, serta kualitas pelaksanaan tugas." },
      { code: "04", name: "Inklusif", desc: "Menciptakan lingkungan terbuka dan memberikan kesempatan setara bagi mahasiswa untuk memperoleh informasi, menyampaikan aspirasi, serta berpartisipasi aktif." },
      { code: "05", name: "Responsif", desc: "Peka terhadap kebutuhan dan permasalahan mahasiswa dengan memberikan tanggapan serta tindak lanjut secara cepat, tepat, dan komunikatif." }
    ]
  },

  ministries: [
    {
      id: "bpi",
      group: "Pimpinan Inti & Biro",
      short: "BPI",
      name: "BPI (Badan Pengurus Inti)",
      lead: "Presiden, Wakil Presiden, Sekretaris, Bendahara, PJMO",
      tagline: "Pengarah kebijakan strategis, pengawasan mutu, serta tata kelola internal kabinet.",
      units: ["Presiden", "Wakil Presiden", "Sekretaris", "Bendahara", "PJMO"],
      programs: ["Rapat Pleno & Koordinasi Kabinet", "Tata Kelola Administrasi & Keuangan", "Pengawasan Mutu Organisasi (PJMO)"],
      instagram: "@bemfastub"
    },
    {
      id: "kominfo",
      group: "Pimpinan Inti & Biro",
      short: "Biro Medinfo",
      name: "Kominfo (Biro Medinfo)",
      lead: "Ketua Biro & Wakil Ketua Biro Medinfo",
      tagline: "Garda terdepan citra visual, media digital, serta diseminasi informasi resmi BEM FAST UB.",
      units: ["Divisi Desain & Branding", "Divisi Konten & Media Sosial"],
      programs: ["Branding Kabinet Samasta Aksa", "Pengelolaan Portal Informasi & Medsos", "Pelayanan Media Partner (SOP & SPS)"],
      instagram: "@bemfastub"
    },
    {
      id: "advokesma",
      group: "Kementerian Pelayanan & Jaringan",
      short: "Advokesma",
      name: "Kementerian Advokesma",
      lead: "Menteri Advokesma",
      tagline: "Mengawal hak akademik, keringanan UKT, beasiswa, dan kesejahteraan mahasiswa FAST UB.",
      units: ["Dirjen Advokasi", "Dirjen Kesma"],
      programs: ["Dialog Kandang 2027", "Kanal Lapor FAST & Banding UKT", "Info Beasiswa & Kesejahteraan Mahasiswa"],
      instagram: "@bemfastub"
    },
    {
      id: "dagri",
      group: "Kementerian Pelayanan & Jaringan",
      short: "Dalam Negeri",
      name: "Kementerian Dalam Negeri",
      lead: "Menteri & Wakil Menteri Dalam Negeri",
      tagline: "Menjaga harmonisasi LSO, komunitas, angkatan, serta ruang kebersamaan di internal FAST UB.",
      units: ["Wakil Menteri"],
      programs: ["Forum Harmonisasi LSO & Komunitas", "Konsolidasi Angkatan FAST UB", "Pekan Kebersamaan Internal"],
      instagram: "@bemfastub"
    },
    {
      id: "lugri",
      group: "Kementerian Pelayanan & Jaringan",
      short: "Luar Negeri",
      name: "Kementerian Luar Negeri",
      lead: "Menteri & Wakil Menteri Luar Negeri",
      tagline: "Membuka jejaring strategis antar-BEM fakultas, BEM Luar Kampus, alumni, hingga mitra industri peternakan.",
      units: ["Wakil Menteri"],
      programs: ["Studi Banding Antar-BEM", "Jejaring Alumni & Mitra Industri Peternakan", "Delegasi Eksternal & ISMAPETI"],
      instagram: "@bemfastub"
    },
    {
      id: "psdm",
      group: "Kementerian Pengembangan & Keagamaan",
      short: "PSDM",
      name: "Kementerian PSDM",
      lead: "Menteri PSDM",
      tagline: "Mencetak kader FAST UB yang unggul secara kepemimpinan, keprofesian, dan berkarakter.",
      units: ["Dirjen Pengembangan Karir", "Dirjen Manajemen Organisasi"],
      programs: ["Open Recruitment & Upgrading Staf", "Sekolah Kepemimpinan & Karier", "BIMTEK Keprofesian Peternakan"],
      instagram: "@bemfastub"
    },
    {
      id: "sosling",
      group: "Kementerian Gerakan & Sosial",
      short: "Sosling",
      name: "Kementerian Sosial dan Lingkungan",
      lead: "Menteri Sosial dan Lingkungan",
      tagline: "Mengimplementasikan tridharma pengabdian masyarakat dan aksi kampus hijau.",
      units: ["Dirjen Sosial Masyarakat", "Dirjen Lingkungan Hidup"],
      programs: ["Desa Binaan Peternakan", "Aksi Kampus Hijau & Bank Sampah", "Tanggap Bencana & Bakti Sosial"],
      instagram: "@bemfastub"
    },
    {
      id: "kastrat",
      group: "Kementerian Gerakan & Sosial",
      short: "Kastrat",
      name: "Kementerian Kajian Aksi dan Strategis",
      lead: "Menteri Kastrat",
      tagline: "Mengkaji isu ketahanan pangan, kebijakan peternakan nasional, dan kebijakan publik kampus secara kritis.",
      units: ["Dirjen Kajian & Riset", "Dirjen Aksi Propaganda"],
      programs: ["Diskusi Publik Ketahanan Pangan", "Rilis Kajian Kebijakan Peternakan", "Propaganda Edukatif Isu Strategis"],
      instagram: "@bemfastub"
    },
    {
      id: "p3",
      group: "Kementerian Gerakan & Sosial",
      short: "Kem. P3",
      name: "Kementerian P3",
      lead: "Menteri & Wakil Menteri P3",
      tagline: "Membangun kampus FAST UB yang aman, nyaman, setara kesetaraan gender.",
      units: ["Wakil Menteri"],
      programs: ["Layanan Ruang Aman & Konselor Sebaya", "Edukasi Pencegahan Kekerasan Seksual", "Kampanye Kampus Setara & Inklusif"],
      instagram: "@bemfastub"
    },
    {
      id: "senora",
      group: "Kementerian Pengembangan & Keagamaan",
      short: "Senora",
      name: "Kementerian Seni, Budaya dan Olahraga",
      lead: "Menteri Seni, Budaya dan Olahraga",
      tagline: "Menghidupkan ruang ekspresi minat bakat seni dan sportivitas mahasiswa FAST UB.",
      units: ["Dirjen Seni & Budaya", "Dirjen Olahraga"],
      programs: ["Pekan Olahraga & Seni FAST", "Dukungan Kontingen Olimpiade Brawijaya", "Pentas Apresiasi Budaya Mahasiswa"],
      instagram: "@bemfastub"
    },
    {
      id: "rispen",
      group: "Kementerian Pengembangan & Keagamaan",
      short: "Rispen",
      name: "Kementerian Riset dan Pendidikan",
      lead: "Menteri & Wakil Menteri Riset & Pendidikan",
      tagline: "Akselerator karya ilmiah, teknologi peternakan cerdas, dan kolaborasi riset lintas disiplin.",
      units: ["Wakil Menteri"],
      programs: ["Klinik PKM & Karya Ilmiah", "Workshop Smart Animal Industry", "Pendampingan Akademik & Riset"],
      instagram: "@bemfastub"
    },
    {
      id: "agama",
      group: "Kementerian Pengembangan & Keagamaan",
      short: "Agama",
      name: "Kementerian Agama",
      lead: "Menteri & Wakil Menteri Agama",
      tagline: "Wadah untuk meningkatkan nilai-nilai spiritual, toleransi, dan kerukunan antarumat beragama di lingkungan fakultas.",
      units: ["Wakil Menteri"],
      programs: ["Peringatan Hari Besar Keagamaan", "Forum Dialog Lintas Iman & Toleransi", "Kajian Spiritual Mahasiswa FAST"],
      instagram: "@bemfastub"
    },
    {
      id: "ekraf",
      group: "Kementerian Pelayanan & Jaringan",
      short: "Ekraf",
      name: "Kementerian Ekonomi Kreatif",
      lead: "Menteri & Wakil Menteri Ekonomi Kreatif",
      tagline: "Menggerakkan kemandirian finansial kabinet dan inkubasi bisnis mahasiswa berbasis produk peternakan dan yang lainnya.",
      units: ["Wakil Menteri"],
      programs: ["Official Merchandise Samasta Aksa", "Bazar Wirausaha Mahasiswa FAST", "Inkubasi Produk Olahan Ternak"],
      instagram: "@bemfastub"
    }
  ],

  lembaga: [
    {
      code: "TC",
      category: "UKM",
      name: "Teater Cowboy",
      focus: "Seni Peran, Dramaturgi & Budaya Nusantara",
      desc: "UKM teater dan kesenian panggung yang melahirkan karya pentas dramaturgi, monolog, serta eksplorasi budaya nusantara di lingkungan kampus.",
      schedule: "Latihan Pentas & Olah Tubuh • Rutin Mingguan",
      contact: "@teatercowboy.ub"
    },
    {
      code: "MFN",
      category: "UKM",
      name: "Mafaterna",
      focus: "Pers Mahasiswa, Fotografi Jurnalistik & Kajian",
      desc: "Lembaga Pers Mahasiswa Fakultas Sains dan Teknologi Peternakan yang menghadirkan pemberitaan independen, fotografi jurnalistik, dan kajian pers kampus.",
      schedule: "Rapat Redaksi & Liputan • Mingguan",
      contact: "@mafaterna"
    },
    {
      code: "KM",
      category: "UKM",
      name: "Kandang Musik",
      focus: "Seni Musik, Homeband & Festival Kampus",
      desc: "Ruang ekspresi musisi dan penggiat seni suara mahasiswa FAST UB yang rutin mengisi acara fakultas, festival musik kampus.",
      schedule: "Studio Latihan Kandang Musik • Selasa & Jumat",
      contact: "@kandangmusik.ub"
    },
    {
      code: "KIM",
      category: "UKM",
      name: "Karya Ilmiah Mahasiswa (KIM)",
      focus: "LKTI, PKM, Debat Ilmiah & Inovasi Peternakan",
      desc: "Bergerak di bidang penalaran ilmiah yang membina mahasiswa dalam penulisan LKTI, Program Kreativitas Mahasiswa (PKM), debat ilmiah, dan kompetisi inovasi peternakan nasional.",
      schedule: "Klinik Riset & Mentoring PKM • Setiap Rabu",
      contact: "@kimfastub"
    },
    {
      code: "BOS",
      category: "UKM",
      name: "Barisan Orang Sukses (BOS)",
      focus: "Wirausaha Peternakan & Pengolahan Hasil Ternak",
      desc: "Unit Kegiatan Mahasiswa yang mewadahi semangat wirausaha mahasiswa melalui manajemen usaha peternakan, pengolahan hasil ternak (susu, daging, telur).",
      schedule: "Sekretariat BOS & Lab Kewirausahaan • Senin–Kamis",
      contact: "@bos_fastub"
    },
    {
      code: "FSC",
      category: "UKM",
      name: "Fapet Sport Community (FASCO)",
      focus: "Pembinaan Atlet & Olimpiade Brawijaya",
      desc: "Komunitas olahraga resmi FAST UB yang membina atlet mahasiswa untuk berlaga di Olimpiade Brawijaya dan kejuaraan antar-fakultas maupun nasional.",
      schedule: "Latihan Rutin Cabang Olahraga • Sore",
      contact: "@fasco_ub"
    },
    {
      code: "EGP",
      category: "UKM",
      name: "English Garden for Prosperity (EGP)",
      focus: "Komunikasi Global, Debat & Pertukaran Pelajar",
      desc: "UKM kebahasaan yang melatih kemampuan komunikasi global mahasiswa FAST UB guna menghadapi konferensi internasional dan pertukaran pelajar.",
      schedule: "English Club & Debate Sparring • Kamis Sore",
      contact: "@egp_fastub"
    },
    {
      code: "BM",
      category: "Komunitas",
      name: "Boer Mania",
      focus: "Suporter Mahasiswa, Solidaritas & Sportivitas",
      desc: "Merupakan wadah pengembangan minat dan kreativitas suporter mahasiswa yang berfokus pada solidaritas, sportivitas, serta dukungan terhadap kegiatan olahraga dan kompetisi FAST UB.",
      schedule: "Aksi Tribun & Konsolidasi Suporter • Jadwal Pertandingan",
      contact: "@boermania.ub"
    },
    {
      code: "DPM",
      category: "Legislatif",
      name: "DPM (Dewan Perwakilan Mahasiswa)",
      focus: "Legislasi, Pengawasan BEM & Serap Aspirasi",
      desc: "Lembaga legislatif tertinggi di lingkungan FAST UB yang merumuskan produk hukum kemahasiswaan, mengawasi kinerja BEM, dan menyerap aspirasi mahasiswa.",
      schedule: "Rapat Paripurna & Komisi Terbuka • Bulanan",
      contact: "@dpmfastub"
    }
  ],

  services: [
    {
      id: "medpart",
      icon: "📣",
      title: "Media Partner",
      desc: "Layanan publikasi poster event, lomba, seminar, dan kegiatan LSO/komunitas melalui kanal Instagram, TikTok, dan papan informasi portal web.",
      sla: "Ajukan maks. H-7 • Jam Operasional 08.00–21.00 WIB",
      hasSop: true,
      spsUrl: "https://docs.google.com/spreadsheets/d/1MZ6HX5jzflGkqWycmQdNLDgXiJmYWdWB/edit?usp=sharing&ouid=113997454653720067565&rtpof=true&sd=true",
      sopSteps: [
        {
          step: "1. Pengajuan Kerja Sama",
          points: [
            "Pihak eksternal mengajukan permohonan media partner kepada Biro KOMINFO.",
            "Pengajuan disertai proposal atau informasi kegiatan yang mencakup nama acara, tanggal pelaksanaan, bentuk kerja sama, dan kebutuhan publikasi.",
            "Permohonan diajukan paling lambat H-7 sebelum publikasi yang diminta."
          ]
        },
        {
          step: "2. Pemeriksaan dan Seleksi",
          points: [
            "Biro KOMINFO memeriksa kelengkapan informasi dan kesesuaian kerja sama dengan identitas serta kebijakan organisasi.",
            "Biro KOMINFO berhak mempertimbangkan atau menolak permohonan yang tidak sesuai."
          ]
        },
        {
          step: "3. Konfirmasi Kerja Sama",
          points: [
            "Biro KOMINFO memberikan konfirmasi persetujuan atau penolakan kepada pihak pemohon.",
            "Jika disetujui, kedua pihak menyepakati bentuk publikasi dan kewajiban masing-masing."
          ]
        },
        {
          step: "4. Pelaksanaan Publikasi",
          points: [
            "Pihak pemohon mengirimkan materi publikasi sesuai format dan tenggat yang disepakati.",
            "Biro KOMINFO melakukan pemeriksaan materi sebelum dipublikasikan.",
            "Publikasi dilakukan melalui media komunikasi resmi organisasi sesuai kesepakatan."
          ]
        },
        {
          step: "5. Evaluasi dan Dokumentasi",
          points: [
            "Biro KOMINFO menyimpan bukti publikasi dan dokumentasi kerja sama.",
            "Pihak pemohon wajib memenuhi kewajiban publikasi timbal balik apabila telah disepakati."
          ]
        }
      ],
      ketentuanUmum: [
        "Seluruh komunikasi publikasi dilakukan melalui narahubung atau grup koordinasi resmi yang telah ditentukan.",
        "Setiap pengajuan publikasi wajib mengikuti tenggat waktu yang telah ditetapkan.",
        "Perubahan informasi kegiatan harus segera disampaikan kepada Biro KOMINFO.",
        "Materi yang mengandung informasi sensitif atau berpotensi menimbulkan kesalahpahaman harus mendapatkan persetujuan pimpinan organisasi.",
        "Biro KOMINFO berhak mengatur jadwal dan teknis publikasi berdasarkan prioritas serta kapasitas kerja."
      ],
      jamOperasional: [
        "Jam operasional pelayanan dan koordinasi KOMINFO berlangsung mulai pukul 08.00–21.00 WIB.",
        "Permintaan publikasi, konsultasi, maupun koordinasi yang masuk setelah pukul 21.00 WIB akan diproses pada hari operasional berikutnya.",
        "Setelah pukul 21.00 WIB, jam operasional KOMINFO dinyatakan tutup, kecuali terdapat keadaan mendesak yang telah dikoordinasikan dan mendapat persetujuan pengurus terkait."
      ],
      ketentuanRevisi: [
        "Pihak media partner diberikan kesempatan revisi maksimal 1–2 kali untuk setiap desain atau konten yang diajukan.",
        "Revisi harus disampaikan secara jelas dan sekaligus, agar perubahan dapat dilakukan secara efektif.",
        "Revisi hanya mencakup perbaikan sesuai kebutuhan awal, seperti kesalahan penulisan, informasi, tata letak, atau elemen desain.",
        "Apabila revisi telah melebihi batas maksimal 2 kali, KOMINFO berhak untuk tidak menerima atau melakukan revisi ulang.",
        "Pastikan seluruh informasi, penulisan, tanggal, tempat, dan detail kegiatan telah diperiksa sebelum mengajukan revisi.",
        "Revisi yang bersifat mendesak atau perubahan informasi penting dapat dikoordinasikan kembali dengan pihak KOMINFO."
      ]
    },
    {
      id: "ruang-aman",
      icon: "🛡️",
      title: "Layanan Ruang Aman dan Konselor Sebaya",
      desc: "Konsultasi rahasia bersama Kementerian P3 terkait kesehatan mental, kekerasan berbasis gender, atau lingkungan belajar inklusif.",
      sla: "Isinya menyusul • Form pengajuan & tiket aktif",
      hasSop: false,
      note: "Detail SOP lengkap menyusul dari Kementerian P3, namun kamu sudah bisa kirim pengajuan & mendapatkan nomor tiket sekarang."
    },
    {
      id: "lapor-fast",
      icon: "⚖️",
      title: "Kanal Lapor FAST dan Advokasi UKT",
      desc: "Pelaporan kendala akademik, jadwal praktikum, fasilitas ruang kuliah, hingga pendampingan banding UKT dan keringanan biaya kuliah.",
      sla: "Isinya menyusul • Form pengajuan & tiket aktif",
      hasSop: false,
      note: "Detail SOP lengkap menyusul dari Kementerian Advokesma, namun kamu sudah bisa membuat laporan & mendapatkan nomor tiket sekarang."
    }
  ],

  spsUrl: "https://docs.google.com/spreadsheets/d/1MZ6HX5jzflGkqWycmQdNLDgXiJmYWdWB/edit?usp=sharing&ouid=113997454653720067565&rtpof=true&sd=true",

  news: [
    {
      id: "dialog-kandang-2027",
      category: "Advokasi",
      ministry: "Kementerian Advokesma",
      date: "14 Februari 2027",
      readTime: "4 menit baca",
      coverTheme: "maroon",
      title: "Dialog Kandang 2027: Jembatan Aspirasi Mahasiswa & Dekanat FAST UB",
      excerpt: "Menghimpun aspirasi seru seputar laboratorium, jadwal praktikum lapang, dan keringanan UKT bareng jajaran Dekanat.",
      content: [
        "Kementerian Advokesma BEM FAST UB Kabinet Samasta Aksa menggelar forum tahunan Dialog Kandang 2027 di Auditorium Lantai 8 Gedung FAST UB.",
        "Acara ini dihadiri jajaran Dekanat, Ketua Departemen, perwakilan DPM, pimpinan UKM/LSO, serta mahasiswa S1 Peternakan dan S1 Industri Peternakan Cerdas.",
        "Kesepakatan strategis yang dicapai meliputi percepatan sinkronisasi jadwal praktikum kandang serta keterbukaan kanal bantuan UKT."
      ],
      tags: ["Dialog Kandang", "Advokesma", "FAST UB"]
    },
    {
      id: "boer-village-2027",
      category: "Pengabdian",
      ministry: "Kementerian Sosling",
      date: "08 Februari 2027",
      readTime: "5 menit baca",
      coverTheme: "gold",
      title: "Boer Village Project: Bikin Pakan Silase Bareng Peternak Desa Binaan",
      excerpt: "Kolaborasi mahasiswa FAST UB mendampingi kelompok ternak membuat pakan fermentasi hemat biaya yang ramah lingkungan.",
      content: [
        "Kementerian Sosial dan Lingkungan menerjunkan 35 relawan mahasiswa dalam program Boer Village Project tahap I tahun 2027.",
        "Pelatihan difokuskan pada pembuatan pakan silase komplit serta Urea Molasses Block (UMB) agar ternak tetap sehat di musim kemarau."
      ],
      tags: ["Pengabdian", "Boer Village", "Sosling"]
    },
    {
      id: "grand-launching-2027",
      category: "Kelembagaan",
      ministry: "Biro Medinfo",
      date: "04 Januari 2027",
      readTime: "3 menit baca",
      coverTheme: "cobalt",
      title: "Grand Launching Samasta Aksa: Menyatukan yang Berbeda, Menguatkan yang Bersama",
      excerpt: "Perkenalan resmi 13 elemen kabinet, warna biru-maroon-emas yang ceria, serta peluncuran portal informasi BEM FAST UB!",
      content: [
        "BEM FAST UB periode 2027 resmi memperkenalkan Kabinet Samasta Aksa dengan tampilan yang lebih hangat, inklusif, dan dekat dengan mahasiswa.",
        "Melalui website interaktif ini, seluruh berita acara, informasi kampus, SOP media partner, dan recap pengajuan tiket bisa diakses terbuka."
      ],
      tags: ["Samasta Aksa", "Grand Launching", "Medinfo"]
    }
  ],

  announcements: [
    {
      id: "ann-1",
      tag: "Pelayanan",
      title: "Alur Baru Pengajuan Media Partner BEM FAST UB (Cek SOP & Langsung Isi SPS!)",
      date: "Aktif 08.00–21.00 WIB",
      desc: "Sebelum mengirim materi acara, pastikan baca SOP & Ketentuan Revisi (maks. 2x) di halaman Layanan, buat tiket, lalu langsung isi link SPS Google Sheets yang tersedia.",
      cta: "Buka SOP & SPS",
      href: "layanan.html#sop-medpart"
    },
    {
      id: "ann-2",
      tag: "Beasiswa",
      title: "Pendataan Keringanan UKT & Informasi Beasiswa Semester Genap",
      date: "Deadline: 25 Februari 2027",
      desc: "Mahasiswa aktif FAST UB yang butuh pendampingan banding UKT atau info beasiswa bisa langsung ajukan tiket ke Kementerian Advokesma.",
      cta: "Ajukan Tiket Advokasi",
      href: "layanan.html#form-layanan"
    },
    {
      id: "ann-3",
      tag: "Rekrutmen",
      title: "Open Recruitment Staf Muda & Magang Kabinet Samasta Aksa 2027",
      date: "Ditutup: 15 Februari 2027",
      desc: "Pilih maksimal 2 kementerian/biro yang paling cocok sama passion kamu! Gak harus pengalaman kok, yang penting niat belajar bareng.",
      cta: "Daftar Oprec",
      href: "recruitment.html"
    }
  ],

  calendar: [
    { month: "Februari 2027", day: "15", mon: "FEB", title: "Penutupan Berkas Open Recruitment Samasta Aksa", place: "Portal Oprec Online", tag: "PSDM" },
    { month: "Februari 2027", day: "20", mon: "FEB", title: "Klinik PKM & Riset Smart Farming (BEM x KIM)", place: "Ruang Seminar Lt. 3 FAST", tag: "Rispen" },
    { month: "Februari 2027", day: "28", mon: "FEB", title: "Dialog Kandang 2027: Forum Aspirasi & Dekanat", place: "Auditorium Lt. 8 FAST UB", tag: "Advokesma" },
    { month: "Maret 2027", day: "07", mon: "MAR", title: "Boer Village Project: Aksi Desa Binaan", place: "Kec. Karangploso, Malang", tag: "Sosling" },
    { month: "April 2027", day: "04", mon: "APR", title: "FAST Smart Farm Expo & Bazar Ekraf", place: "Gazebo Pusat FAST UB", tag: "Ekraf x Rispen" }
  ],

  recruitment: {
    timeline: [
      { step: "01", title: "Isi Form & Kirim Link Berkas", date: "1 – 15 Februari 2027", desc: "Lengkapi biodata, pilih maksimal 2 kementerian/biro, dan sertakan tautan CV/portofolio kamu." },
      { step: "02", title: "Seleksi Berkas Santai", date: "16 – 17 Februari 2027", desc: "Tim PSDM dan BPI meninjau kelengkapan dokumen dan kesesuaian minat kamu." },
      { step: "03", title: "Ngobrol & Wawancara", date: "19 – 22 Februari 2027", desc: "Sesi ngobrol santai bahas motivasi, komitmen, dan studi kasus seru bareng kementerian pilihan." },
      { step: "04", title: "Pengumuman Final", date: "25 Februari 2027", desc: "Cek nama kamu di website dan Instagram resmi @bemfastub!" },
      { step: "05", title: "First Gathering Samasta Aksa", date: "27 Februari 2027", desc: "Kenalan bareng keluarga baru kabinet dan mulai langkah seru periode 2027." }
    ],
    faqs: [
      { q: "Siapa aja yang boleh daftar Oprec Samasta Aksa 2027?", a: "Seluruh mahasiswa aktif Fakultas Sains dan Teknologi Peternakan (FAST UB) dari S1 Peternakan (Malang & PSDKU Kediri) maupun S1 Industri Peternakan Cerdas!" },
      { q: "Wajib punya pengalaman organisasi sebelumnya gak?", a: "Nggak wajib sama sekali! Kami lebih melihat kemauan belajar, kejujuran, dan semangat kolaborasi kamu." },
      { q: "Boleh pilih berapa kementerian atau biro?", a: "Kamu bisa pilih 1 pilihan utama dan 1 pilihan cadangan dari total 13 elemen (BPI, Biro Medinfo, dan 11 Kementerian)." }
    ]
  },

  wallOfStar: [
    {
      name: "Nadia Putri Larasati & Tim",
      prodi: "S1 Industri Peternakan Cerdas '24",
      category: "Research Competition",
      tier: "Internasional",
      award: "Gold Medal — International Agri-Livestock Innovation Fair 2026",
      project: "Sistem Pemantau Kesehatan Sapi Perah Berbasis Sensor IoT Termografi.",
      year: "2026"
    },
    {
      name: "Alya Rahmadhani & Tim",
      prodi: "S1 Peternakan '24",
      category: "Entrepreneurship",
      tier: "Nasional",
      award: "Juara 1 Kompetisi Bisnis Mahasiswa Indonesia",
      project: "Produk yogurt probiotik berbahan ekstrak buah lokal Malang Raya.",
      year: "2026"
    },
    {
      name: "Rizky Pratama Wijaya",
      prodi: "S1 Peternakan '24",
      category: "Performance",
      tier: "Universitas",
      award: "Medali Emas Cabang Futsal Olimpiade Brawijaya",
      project: "Kapten kontingen FASCO FAST UB.",
      year: "2026"
    }
  ]
};

(function bootstrapSamastaData() {
  // Set production Backend URL here when deploying Project 2 (backend) to Vercel
  const DEFAULT_PROD_API_BASE = "";

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeObjects(base, override) {
    if (!override || typeof override !== "object") return base;
    if (Array.isArray(override)) return deepClone(override);
    const result = deepClone(base);
    Object.keys(override).forEach((key) => {
      if (override[key] === undefined) return;
      if (
        override[key] &&
        typeof override[key] === "object" &&
        !Array.isArray(override[key]) &&
        base[key] &&
        typeof base[key] === "object" &&
        !Array.isArray(base[key])
      ) {
        result[key] = mergeObjects(base[key], override[key]);
      } else {
        result[key] = deepClone(override[key]);
      }
    });
    return result;
  }

  const metaApi =
    typeof document !== "undefined"
      ? document.querySelector('meta[name="samasta-api-base"]')?.getAttribute("content")?.trim()
      : "";
  const isLocal =
    typeof window !== "undefined" &&
    (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" ||
      window.location.protocol === "file:");

  window.SAMASTA_API_BASE = String(metaApi || (isLocal ? "http://localhost:3001" : DEFAULT_PROD_API_BASE)).replace(
    /\/+$/,
    ""
  );
  window.SAMASTA_DATA = deepClone(window.SAMASTA_DEFAULT_DATA);

  window.SAMASTA_SYNC_FROM_BACKEND = async function () {
    if (!window.SAMASTA_API_BASE) return false;
    try {
      const resp = await fetch(`${window.SAMASTA_API_BASE}/api/public/content?_ts=${Date.now()}`, {
        method: "GET",
        cache: "no-store",
        headers: { Accept: "application/json" }
      });
      if (!resp.ok) return false;
      const payload = await resp.json();
      if (payload && payload.ok && payload.data) {
        window.SAMASTA_DATA = mergeObjects(window.SAMASTA_DEFAULT_DATA, payload.data);
        window.dispatchEvent(new CustomEvent("samasta:content-synced"));
        return true;
      }
    } catch {
      // Offline or backend not running — keep fallback SAMASTA_DEFAULT_DATA
    }
    return false;
  };

  window.SAMASTA_SYNC_FROM_BACKEND();

  // Auto re-sync when user switches back to the frontend tab after editing in Admin Panel
  if (typeof window !== "undefined") {
    window.addEventListener("focus", () => {
      window.SAMASTA_SYNC_FROM_BACKEND();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        window.SAMASTA_SYNC_FROM_BACKEND();
      }
    });
  }
})();
