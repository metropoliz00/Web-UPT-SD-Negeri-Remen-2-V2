import { SchoolContent } from '../types';
import { defaultDigitalBooks } from './defaultBooks';

export const defaultSchoolContent: SchoolContent = {
  schoolName: "UPT SD Negeri Remen 2",
  npsn: "20504759",
  headmasterName: "Nurhariadji, S.Pd",
  headmasterTitle: "Kepala UPT SD Negeri Remen 2",
  logoUrl: "https://www.image2url.com/r2/default/images/1782751130623-046f4c95-a707-4464-a4cc-fa54f78c59e9.png",
  headmasterSpeech: `Assalamu'alaikum Warahmatullahi Wabarakatuh,\n\nSelamat datang di website resmi UPT SD Negeri Remen 2 Tuban. Di era transformasi digital 2026 ini, kami berkomitmen untuk mewujudkan lembaga pendidikan dasar yang unggul berbasis teknologi, literasi, numerasi, serta penanaman karakter mulia berlandaskan Profil Pelajar Pancasila.\n\nSebagai sekolah dasar modern, kami mengintegrasikan teknologi informasi di dalam pembelajaran harian demi membekali peserta didik dengan kecakapan abad ke-21. Mulai dari Smart Classroom, program literasi digital, hingga pengenalan coding dan AI sederhana yang disesuaikan untuk siswa sekolah dasar. Namun, prestasi akademis bukanlah satu-satunya tujuan. Kami senantiasa meyakini bahwa pondasi akhlak yang kokoh, kesadaran lingkungan (Adiwiyata), dan pengembangan minat bakat non-akademis merupakan kunci utama keberhasilan generasi masa depan.\n\nWebsite ini hadir sebagai media komunikasi interaktif, jembatan silaturahmi, sekaligus pusat informasi bagi seluruh orang tua, siswa, alumni, dan masyarakat luas. Mari bersama-sama bersinergi mewujudkan generasi cerdas, berkarakter, dan berprestasi.\n\nWassalamu'alaikum Warahmatullahi Wabarakatuh.`,
  headmasterPhoto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600", // Representative elegant portrait
  heroTitle: "Mewujudkan Generasi Cerdas, Berkarakter dan Berprestasi",
  heroSubtitle: "Sekolah Unggul Berbasis Teknologi, Literasi, Numerasi dan Pendidikan Karakter di Kabupaten Tuban",
  heroVideoUrlOrImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1920", // Stunning modern campus photo
  heroCarousel: [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1920"
  ],
  motto: "RAMAH | Religius - Aktif - Maju - Aman - Humanis",
  visionStatement: "Mewujudkan Generasi Cerdas, Berkarakter dan Berprestasi",
  visi: "Terwujudnya Peserta Didik yang Berakhlak Mulia, Cerdas, Terampil, Berkarakter, dan Berprestasi Berlandaskan Profil Pelajar Pancasila.",
  misi: "1. Menanamkan nilai-nilai religius dan akhlak mulia dalam kehidupan sehari-hari.\n2. Menyelenggarakan pembelajaran yang aktif, kreatif, efektif, dan menyenangkan.\n3. Mengembangkan potensi bakat dan minat siswa secara optimal.\n4. Membangun lingkungan sekolah yang aman, nyaman, dan humanis.\n5. Meningkatkan kompetensi guru dan tenaga kependidikan secara berkelanjutan.",
  tujuan: "1. Menghasilkan lulusan yang taat beribadah dan berakhlak mulia.\n2. Mencapai prestasi akademik dan non-akademik di tingkat kabupaten maupun provinsi.\n3. Mewujudkan budaya literasi dan numerasi yang kuat di lingkungan sekolah.\n4. Menjalin kemitraan yang harmonis antara sekolah, orang tua, dan masyarakat.",
  stats: [
    { id: "stat_1", label: "Siswa Aktif", value: 540, suffix: "+" },
    { id: "stat_2", label: "Guru dan Tenaga Kependidikan", value: 35 },
    { id: "stat_3", label: "Kelas", value: 18 },
    { id: "stat_4", label: "Prestasi Juara", value: 20, suffix: "+" }
  ],
  historyTimeline: [
    {
      id: "hist_1",
      year: "1985",
      title: "Pendirian Sekolah",
      description: "UPT SD Negeri Remen 2 didirikan secara resmi untuk melayani pendidikan dasar bagi masyarakat Desa Remen, Kecamatan Jenu, Tuban."
    },
    {
      id: "hist_2",
      year: "2012",
      title: "Sertifikasi Akreditasi A",
      description: "Meraih predikat Akreditasi 'A' pertama kali berkat peningkatan mutu pengajaran dan sarana prasarana yang signifikan."
    },
    {
      id: "hist_3",
      year: "2018",
      title: "Rintisan Sekolah Adiwiyata",
      description: "Memulai pelestarian lingkungan hidup terpadu dan berhasil dianugerahi predikat Sekolah Adiwiyata Tingkat Kabupaten Tuban."
    },
    {
      id: "hist_4",
      year: "2024",
      title: "Sekolah Berbasis Literasi Digital",
      description: "Instalasi Smart Classroom, peluncuran Perpustakaan Digital, serta inisiasi klub robotik dan coding dasar bagi siswa."
    },
    {
      id: "hist_5",
      year: "2026",
      title: "Sekolah Unggul Berbasis Teknologi",
      description: "Implementasi penuh Kurikulum Merdeka dengan pengayaan kecerdasan buatan (AI) ramah anak dan e-Learning terintegrasi."
    }
  ],
  keunggulan: [
    {
      id: "keung_1",
      title: "Guru Profesional",
      description: "Didukung oleh guru dan tenaga kependidikan bersertifikasi profesional, ramah anak, dan terlatih dalam metode pengajaran berbasis IT.",
      iconName: "Award"
    },
    {
      id: "keung_2",
      title: "Kurikulum Merdeka",
      description: "Pembelajaran terdiferensiasi yang memfasilitasi setiap keunikan minat, bakat, serta kecepatan belajar anak secara dinamis.",
      iconName: "BookOpen"
    },
    {
      id: "keung_3",
      title: "Smart Classroom",
      description: "Ruang kelas modern yang dilengkapi proyektor interaktif, koneksi Wi-Fi kencang, dan tablet edukatif untuk penunjang riset mandiri.",
      iconName: "Monitor"
    },
    {
      id: "keung_4",
      title: "Perpustakaan Digital",
      description: "Akses ke ribuan e-book, jurnal sains anak, audio-book, dan video edukasi yang bisa diakses kapan saja dan di mana saja.",
      iconName: "Library"
    },
    {
      id: "keung_5",
      title: "Ekstrakurikuler Lengkap",
      description: "Dari Pramuka, Drumband, hingga coding robotik, dirancang untuk mengasah soft-skills serta kemandirian sosial siswa.",
      iconName: "Sparkles"
    },
    {
      id: "keung_6",
      title: "Lingkungan Nyaman",
      description: "Sekolah Adiwiyata yang rindang, bersih, asri, berfasilitas toilet higienis, serta zona bermain aman ramah anak.",
      iconName: "Leaf"
    }
  ],
  programs: [
    {
      id: "prog_1",
      title: "Literasi & Numerasi Digital",
      description: "Mengasah kemampuan membaca kritis dan berhitung logis menggunakan aplikasi gamifikasi menyenangkan di Smart Classroom.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800",
      category: "Kecakapan Inti"
    },
    {
      id: "prog_2",
      title: "Coding & AI Dasar (KidCoder)",
      description: "Pengenalan pemrograman blok (Scratch Jr) dan konsep Kecerdasan Buatan (AI) dasar untuk memicu pemecahan masalah kreatif.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      category: "Teknologi"
    },
    {
      id: "prog_3",
      title: "Tahfidz Al-Qur'an & Akhlakul Karimah",
      description: "Bimbingan menghafal Al-Qur'an juz 30 dengan tartil, dikombinasikan dengan pembiasaan karakter luhur sehari-hari.",
      image: "https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&q=80&w=800",
      category: "Karakter"
    },
    {
      id: "prog_4",
      title: "Sains & Robotics Club",
      description: "Eksperimen sains sederhana mingguan dan perakitan robot mini dari modul sensor untuk mengasah cara berpikir saintifik.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
      category: "Sains"
    },
    {
      id: "prog_5",
      title: "English Speaking Club",
      description: "Pembelajaran bahasa Inggris komunikatif melalui lagu, drama, bercerita, dan permainan asyik tanpa rasa takut bersalah.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
      category: "Bahasa"
    },
    {
      id: "prog_6",
      title: "Kewirausahaan Cilik",
      description: "Pameran karya tahunan (Market Day) di mana anak-anak belajar dasar-dasar mengelola uang, bernegosiasi, dan bekerja sama.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
      category: "Kreativitas"
    }
  ],
  prestasi: [
    {
      id: "pres_1",
      title: "Juara 1 Lomba Coding Pemula Tingkat Kabupaten Tuban",
      category: "Siswa",
      date: "Februari 2026",
      achievement: "Medali Emas & Juara Utama",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
      description: "Tim KidCoder SD Negeri Remen 2 memenangkan peringkat pertama dalam ajang visual programming (Scratch) dengan membawakan game simulasi Adiwiyata interaktif."
    },
    {
      id: "pres_2",
      title: "Juara 2 Olimpiade Sains Nasional (OSN) Matematika",
      category: "Siswa",
      date: "Mei 2025",
      achievement: "Peringkat Perak",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800",
      description: "Ananda Rayyan Pratama, siswa kelas 5, mengukir prestasi gemilang dengan membawa pulang medali perak dalam OSN Matematika Tingkat Provinsi Jawa Timur."
    },
    {
      id: "pres_3",
      title: "Juara 1 Pencak Silat Anak Piala Bupati Tuban",
      category: "Siswa",
      date: "Maret 2026",
      achievement: "Medali Emas",
      image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=800",
      description: "Siti Rahmawati meraih podium tertinggi pada kategori Seni Tunggal Putri Pencak Silat Anak se-Karesidenan Bojonegoro."
    },
    {
      id: "pres_4",
      title: "Harapan 1 Drumband Kreatif Festival Bumi Wali",
      category: "Sekolah",
      date: "Oktober 2025",
      achievement: "Piala Penghargaan Utama",
      image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=800",
      description: "Grup Drumband 'Gita Swara Remen' memukau juri dengan aransemen lagu daerah yang dipadu dengan tarian koreografi kolosal."
    },
    {
      id: "pres_5",
      title: "Penghargaan Guru Inspiratif Tingkat Kecamatan",
      category: "Guru",
      date: "November 2025",
      achievement: "Sertifikat Penghargaan & Pin Emas",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800",
      description: "Ibu Dra. Sri Wahyuni terpilih sebagai guru inspiratif berkat inovasi metode pembelajaran sains yang interaktif dan mudah dipahami siswa."
    },
    {
      id: "pres_6",
      title: "Akreditasi Sekolah Predikat A",
      category: "Sekolah",
      date: "Januari 2026",
      achievement: "Sertifikat Akreditasi A",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
      description: "UPT SD Negeri Remen 2 berhasil mempertahankan predikat akreditasi A dengan nilai sangat memuaskan dari BAN-SM."
    }
  ],
  guru: [
    {
      id: "guru_1",
      name: "Nurhariadji, S.Pd",
      nip: "19750812 200501 1 003",
      role: "Kepala UPT SD Negeri Remen 2",
      subject: "Manajemen & Kebijakan Sekolah",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600",
      socials: { instagram: "nurhariadji_spd", email: "nurhariadji@gmail.com" }
    },
    {
      id: "guru_2",
      name: "Dra. Sri Wahyuni",
      nip: "19790415 200802 2 005",
      role: "Wali Kelas 6 & Koordinator Kurikulum",
      subject: "Sains & Pendidikan Pancasila",
      photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600",
      socials: { instagram: "sri_wahyuni_tuban", facebook: "Sri Wahyuni Tuban" }
    },
    {
      id: "guru_3",
      name: "Ahmad Fauzi, S.Pd, Gr",
      nip: "19881123 201503 1 001",
      role: "Guru Kelas 4 & Pembina Coding-AI",
      subject: "Matematika & Literasi Digital",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600",
      socials: { instagram: "fauzi_kidcoder", email: "fauzi@gmail.com" }
    },
    {
      id: "guru_4",
      name: "Rina Kartika, S.Pd",
      nip: "19910512 201908 2 002",
      role: "Guru Agama & Koordinator Tahfidz",
      subject: "Pendidikan Agama Islam",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600",
      socials: { email: "rinakartika@gmail.com" }
    },
    {
      id: "guru_5",
      name: "Budi Santoso, S.Or",
      nip: "19850228 201101 1 004",
      role: "Guru PJOK & Pembina Pencak Silat",
      subject: "Olahraga & Kesehatan",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
      socials: { instagram: "budi_olahraga" }
    }
  ],
  galeri: [
    {
      id: "gal_1",
      title: "Siswa Menggunakan Tablet di Smart Classroom",
      category: "Pembelajaran",
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "gal_2",
      title: "Penyerahan Medali Emas Lomba Coding Tuban",
      category: "Prestasi",
      url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "gal_3",
      title: "Kegiatan Penanaman Pohon Bersama Adiwiyata",
      category: "Kegiatan",
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "gal_4",
      title: "Fasilitas Lab Komputer & Perpustakaan Baru",
      category: "Sarana",
      url: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "gal_5",
      title: "Upacara Peringatan Hari Pendidikan Nasional",
      category: "Kegiatan",
      url: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "gal_6",
      title: "Latihan Drumband Kolosal Sore Hari",
      category: "Kegiatan",
      url: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=800"
    }
  ],
  berita: [
    {
      id: "news_1",
      title: "UPT SD Negeri Remen 2 Tuban Luncurkan Smart Classroom Pertama",
      category: "Akademik",
      summary: "SDN Remen 2 resmi merilis ruang kelas masa depan dengan dukungan papan tulis layar sentuh interaktif dan tablet pintar untuk siswa guna menopang Kurikulum Merdeka.",
      content: "Tuban, Berita Sekolah - Dalam rangka mempercepat akselerasi digitalisasi pendidikan dasar, UPT SD Negeri Remen 2 meluncurkan fasilitas 'Smart Classroom' terpadu. Kepala UPT SD Negeri Remen 2 Nurhariadji, S.Pd menyampaikan bahwa fasilitas ini bertujuan mengikis kesenjangan teknologi sejak dini.\n\nSetiap meja belajar siswa kini terintegrasi dengan pengisi daya nirkabel, tablet belajar bermuatan materi literasi dan numerasi digital, serta sistem papan tulis interaktif yang terkoneksi langsung dengan AI asisten pendidik. Proses pembelajaran kini jauh lebih interaktif, menyenangkan, dan visual-friendly.",
      date: "25 Juni 2026",
      thumbnail: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "news_2",
      title: "Kerja Bakti Akbar Menuju Sekolah Adiwiyata Mandiri 2026",
      category: "Lingkungan",
      summary: "Sinergi hebat antara wali murid, guru, dan para kader cilik Adiwiyata bahu membahu merawat keasrian taman herbal sekolah dan instalasi resapan air.",
      content: "Jenu, Tuban - Mengusung konsep kesadaran ekologis berkelanjutan, UPT SD Negeri Remen 2 mengadakan aksi gotong-royong revitalisasi taman sekolah. Tidak hanya membersihkan sampah, aksi kali ini difokuskan pada penanaman 200 bibit tanaman obat keluarga (TOGA) dan pembuatan lobang biopori baru di sekitar area lapangan basket.\n\nPartisipasi aktif komite sekolah membuktikan kepedulian tinggi masyarakat sekitar dalam menjaga kestabilan lingkungan belajar anak.",
      date: "14 Juni 2026",
      thumbnail: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "news_3",
      title: "Pendaftaran SPMB UPT SD Negeri Remen 2 Tahun Ajaran 2026/2027 Resmi Dibuka",
      category: "Pengumuman",
      summary: "Kuota penerimaan siswa baru tahun ini terbatas hanya untuk 120 siswa dalam 4 rombongan belajar. Simak jalur masuk, syarat, dan jadwal lengkap pendaftaran online.",
      content: "Sistem Penerimaan Murid Baru (SPMB) UPT SD Negeri Remen 2 Tuban resmi dibuka per 1 Juni 2026. Sebagai sekolah dengan peminat tertinggi di Kecamatan Jenu, panitia SPMB mengimbau agar para orang tua segera melakukan pra-registrasi online melalui portal resmi kami.\n\nPendaftaran melingkupi Jalur Zonasi, Afirmasi, serta Perpindahan Tugas Orang Tua. Hubungi Helpdesk via WhatsApp di halaman kontak jika membutuhkan panduan.",
      date: "01 Juni 2026",
      thumbnail: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
    }
  ],
  testimoni: [
    {
      id: "test_1",
      name: "Bapak Setiawan",
      role: "Orang Tua",
      relation: "Orang Tua dari Rayyan (Kelas 5)",
      content: "Luar biasa perkembangan anak saya sejak sekolah di SD Negeri Remen 2. Tidak hanya jago matematika, sekarang dia sudah mulai mengerti logika pemrograman dasar Scratch dan sangat bersemangat menjelaskan idenya tentang teknologi hijau.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "test_2",
      name: "Fatimah Az-Zahra",
      role: "Alumni",
      relation: "Alumni Angkatan 2023",
      content: "Bekal literasi digital, kepercayaan diri berbahasa Inggris, dan didikan disiplin dari guru-guru SDN Remen 2 sangat terasa manfaatnya sekarang saat saya melanjutkan ke SMP Unggulan. Saya selalu kangen dengan taman asri sekolah.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "test_3",
      name: "Ibu Indah Lestari",
      role: "Guru",
      relation: "Guru Kelas 2",
      content: "Bekerja di sini memberikan atmosfer profesional yang mendukung inovasi. Kepala sekolah sangat menghargai ide-ide kreatif guru. Kami difasilitasi berbagai pelatihan mutakhir agar terus relevan mendidik generasi Z.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
    },
    {
      id: "test_4",
      name: "Andi Saputra",
      role: "Siswa",
      relation: "Siswa Kelas 6",
      content: "Belajar di Smart Classroom seru sekali! Kami bisa kuis interaktif pakai tablet dan kalau jam istirahat perpustakaannya adem, banyak buku komik sains seru yang bisa dibaca digital atau cetak.",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200"
    }
  ],
  sarana: [
    { id: "sarana_1", name: "Laboratorium Komputer", description: "Fasilitas lab komputer dengan perangkat modern.", imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800" },
    { id: "sarana_2", name: "Perpustakaan", description: "Perpustakaan nyaman dengan koleksi buku lengkap.", imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800" }
  ],
  ekstrakurikuler: [
    { id: "ekstra_1", name: "Pramuka", iconName: "Compass", description: "Melatih kemandirian, kepemimpinan, dan kedisiplinan.", pembina: "Pembina 1", waktu: "Jumat, 14.00" },
    { id: "ekstra_2", name: "Tongklek", iconName: "Music", description: "Melestarikan seni musik tradisional daerah.", pembina: "Pembina 2", waktu: "Sabtu, 09.00" },
    { id: "ekstra_3", name: "Tari", iconName: "Flame", description: "Mengembangkan bakat seni tari tradisional.", pembina: "Pembina 3", waktu: "Kamis, 15.00" },
    { id: "ekstra_4", name: "Rebana", iconName: "Music", description: "Seni musik islami untuk kesenian daerah.", pembina: "Pembina 4", waktu: "Rabu, 16.00" },
    { id: "ekstra_5", name: "Karate", iconName: "ShieldAlert", description: "Melatih bela diri dan ketangkasan fisik.", pembina: "Pembina 5", waktu: "Senin, 15.00" },
    { id: "ekstra_6", name: "Pencak Silat", iconName: "ShieldAlert", description: "Bela diri warisan budaya bangsa.", pembina: "Pembina 6", waktu: "Selasa, 15.00" },
    { id: "ekstra_7", name: "Tenis Meja", iconName: "Activity", description: "Melatih koordinasi dan fokus.", pembina: "Pembina 7", waktu: "Sabtu, 08.00" },
    { id: "ekstra_8", name: "Menggambar", iconName: "Palette", description: "Menyalurkan kreativitas seni visual.", pembina: "Pembina 8", waktu: "Jumat, 15.00" },
    { id: "ekstra_9", name: "Tahfidz", iconName: "BookOpen", description: "Menghafal Al-Qur'an dengan tartil.", pembina: "Pembina 9", waktu: "Senin, 14.00" },
    { id: "ekstra_10", name: "TIK", iconName: "Monitor", description: "Pengenalan teknologi informasi dan komunikasi.", pembina: "Pembina 10", waktu: "Rabu, 14.00" }
  ],
  ppdb: {
    status: "Open",
    kuota: 120,
    kuotaTerisi: 92,
    jadwal: [
      { phase: "Gelombang 1 (Zonasi & Prestasi)", date: "1 - 20 Juni 2026" },
      { phase: "Gelombang 2 (Afirmasi & Reguler)", date: "22 Juni - 10 Juli 2026" },
      { phase: "Pengumuman Hasil Seleksi", date: "15 Juli 2026" },
      { phase: "Daftar Ulang Siswa Baru", date: "17 - 20 Juli 2026" }
    ],
    persyaratan: [
      "Mengisi formulir pendaftaran online secara lengkap.",
      "Usia minimal 6 tahun pada 1 Juli 2026.",
      "Scan/Fotokopi Akta Kelahiran asli.",
      "Scan/Fotokopi Kartu Keluarga (KK) asli.",
      "Scan/Fotokopi KTP kedua orang tua/wali.",
      "Pasfoto berwarna terbaru anak ukuran 3x4 (2 lembar)."
    ],
    alur: [
      { step: 1, title: "Pra-Registrasi Online", desc: "Mengisi data diri singkat anak dan mengunggah dokumen administrasi dasar lewat web SPMB." },
      { step: 2, title: "Verifikasi Berkas", desc: "Panitia SPMB memverifikasi kecocokan dokumen asli yang dikirimkan secara berkala." },
      { step: 3, title: "Pemetaan Minat Bakat", desc: "Observasi ramah anak untuk memetakan kesiapan belajar, gaya serap, serta kesehatan dasar siswa." },
      { step: 4, title: "Pengumuman & Daftar Ulang", desc: "Siswa yang lolos seleksi melengkapi berkas fisik langsung di sekolah serta mengambil seragam sekolah." }
    ],
    countdownDate: "2026-07-20T23:59:59",
    registrationLink: ""
  },
  faq: [
    { id: "faq_1", question: "Apakah UPT SD Negeri Remen 2 memungut biaya bulanan (SPP)?", answer: "Tidak. Sebagai Sekolah Negeri di bawah naungan Kemendikbudristek, SD Negeri Remen 2 dibebaskan dari biaya bulanan/SPP (Gratis) berkat tunjangan dana BOS (Bantuan Operasional Sekolah)." },
    { id: "faq_2", question: "Berapakah usia minimum anak untuk mendaftar kelas 1?", answer: "Sesuai aturan Kemendikbud, usia minimal adalah 6 tahun pada tanggal 1 Juli tahun berjalan. Anak berusia 7 tahun diprioritaskan penuh dalam zonasi." },
    { id: "faq_3", question: "Apakah ada program komputer atau internet di sekolah ini?", answer: "Ya, kami memiliki laboratorium komputer terpadu dan fasilitas Smart Classroom yang memanfaatkan tablet penunjang materi pelajaran, kuis interaktif, dan pemrograman dasar untuk melatih literasi digital anak sejak dini." },
    { id: "faq_4", question: "Bagaimana dengan kualitas kebersihan toilet dan kantin sekolah?", answer: "Sebagai pemegang predikat Sekolah Adiwiyata, kebersihan adalah prioritas utama kami. Toilet sekolah dibersihkan berkala setiap hari dan kantin sekolah disupervisi ketat untuk menyediakan makanan higienis tanpa pewarna/pengawet berbahaya." },
    { id: "faq_5", question: "Apakah sekolah ini menyediakan kegiatan keagamaan?", answer: "Tentu. Setiap hari diawali dengan pembacaan Juz Amma bersama, sholat dhuha berjamaah di mushola, bimbingan Tahfidz Al-Qur'an teratur, serta kegiatan kerohanian peringatan hari besar keagamaan nasional." },
    { id: "faq_6", question: "Apakah kurikulum yang digunakan saat ini?", answer: "Kami menerapkan Kurikulum Merdeka yang disempurnakan. Kurikulum ini fokus pada materi esensial, pengembangan karakter 8 Dimensi Profil Lulusan, dan pembelajaran kolaboratif berbasis projek (P5)." },
    { id: "faq_7", question: "Bagaimana penanganan bagi siswa yang lambat membaca?", answer: "Kami menyediakan jam remedial khusus bimbingan literasi intensif di luar jam pelajaran kelas, di mana guru kelas melakukan pendekatan personal menggunakan kartu kata edukatif hingga siswa mahir membaca." },
    { id: "faq_8", question: "Apakah ada transportasi antar jemput sekolah?", answer: "Saat ini sekolah tidak mengelola bus jemputan resmi. Namun, terdapat paguyuban orang tua yang mengoordinasikan ojek/kendaraan antar jemput lingkungan desa setempat dengan aman." },
    { id: "faq_9", question: "Apa saja prestasi unggulan non-akademis sekolah?", answer: "Di antaranya adalah Juara Pencak Silat Tingkat Kabupaten, Juara Lomba Coding visual, serta penampilan Drumband Gita Swara Remen yang langganan mengisi parade kepemudaan." },
    { id: "faq_10", question: "Bagaimana cara berkomunikasi dengan wali kelas?", answer: "Sekolah membentuk grup WhatsApp resmi Paguyuban Kelas untuk koordinasi info harian. Selain itu, orang tua dapat menjadwalkan konsultasi tatap muka langsung di hari kerja dengan wali kelas." }
  ],
  contact: {
    alamat: "Desa Remen kecamatan Jenu Kabupaten Tuban, Jawa Timur, Indonesia",
    telepon: "085604431706",
    email: "sdnremen@gmail.com",
    jamOperasional: "Senin - Sabtu: 07:00 - 13:00 WIB",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.5428416049285!2d111.99650077587053!3d-6.825316493172605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e77bf94998ee67b%3A0x868c222ff433bdfc!2sUPT%20SDN%20REMEN%202!5e0!3m2!1sid!2sid!4v1719600000000!5m2!1sid!2sid",
    socials: {
      facebook: "https://facebook.com/sdnremen2",
      instagram: "https://instagram.com/sdnremen2_official",
      tiktok: "https://tiktok.com/@sdnremen2",
      youtube: "https://youtube.com/c/sdnremen2tuban",
      website: "https://sdnremen2.sch.id"
    }
  },
  runningText: "Pendaftaran Penerimaan Siswa Baru (SPMB) Tahun Pelajaran 2026/2027 telah dibuka! Segera daftarkan putra-putri Anda di UPT SD Negeri Remen 2 Tuban. Sekolah Ramah Anak, Berbasis Literasi Digital.",
  runningTextSpeed: 20,
  agenda: [
    {
      id: "agenda_1",
      date: "2026-06-29",
      title: "Masa Pembekalan Murid Baru",
      description: "Sosialisasi sistem kelas Smart Classroom",
      color: "primary"
    },
    {
      id: "agenda_2",
      date: "2026-07-02",
      title: "Kunjungan Adiwiyata Kab. Tuban",
      description: "Peninjauan kader cilik resapan air Remen",
      color: "orange"
    },
    {
      id: "agenda_3",
      date: "2026-07-05",
      title: "Pra-Registrasi SPMB Gelombang II",
      description: "Penuntupan jalur masuk mandiri berbeasiswa",
      color: "light"
    }
  ],
  sebSettings: {
    showLiburNasional: true,
    showCutiBersama: true,
    showHariBesar: true
  },
  kalenderPendidikan: [
    {
      id: "kaldik_1",
      startDate: "2026-07-13",
      endDate: "2026-07-15",
      title: "MPLS (Masa Pengenalan Lingkungan Sekolah)",
      category: "Kegiatan Akademik",
      description: "Pengenalan lingkungan sekolah bagi peserta didik baru Tahun Pelajaran 2026/2027.",
      isHoliday: false
    },
    {
      id: "kaldik_2",
      startDate: "2026-09-21",
      endDate: "2026-09-26",
      title: "Sumatif Tengah Semester (STS) Ganjil",
      category: "Asesmen / Ujian",
      description: "Pelaksanaan asesmen sumatif tengah semester ganjil kelas I s.d. VI.",
      isHoliday: false
    },
    {
      id: "kaldik_3",
      startDate: "2026-12-07",
      endDate: "2026-12-12",
      title: "Sumatif Akhir Semester (SAS) Ganjil",
      category: "Asesmen / Ujian",
      description: "Penilaian sumatif akhir semester ganjil Tahun Pelajaran 2026/2027.",
      isHoliday: false
    },
    {
      id: "kaldik_4",
      startDate: "2026-12-19",
      endDate: "2026-12-19",
      title: "Pembagian Rapor Semester Ganjil",
      category: "Kegiatan Akademik",
      description: "Penyerahan laporan hasil belajar peserta didik semester ganjil kepada orang tua/wali.",
      isHoliday: false
    },
    {
      id: "kaldik_5",
      startDate: "2026-12-21",
      endDate: "2027-01-02",
      title: "Libur Akhir Semester Ganjil",
      category: "Libur Sekolah / Semester",
      description: "Libur semester ganjil sesuai Kalender Pendidikan Provinsi Jawa Timur / Kab. Tuban.",
      isHoliday: true
    },
    {
      id: "kaldik_6",
      startDate: "2027-01-04",
      endDate: "2027-01-04",
      title: "Hari Pertama Masuk Semester Genap",
      category: "Kegiatan Akademik",
      description: "Kegiatan belajar mengajar awal Semester Genap Tahun Pelajaran 2026/2027.",
      isHoliday: false
    }
  ],
  popupBannerUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
  strukturSekolahImageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200",
  strukturKomiteImageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200",
  strukturUKSImageUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200",
  strukturPerpustakaanImageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200",
  strukturEkskulImageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200",
  strukturSekolah: [
    {
      id: "ss_1",
      name: "Drs. H. Mulyono, M.Pd",
      nip: "19680512 199103 1 002",
      role: "Pengawas",
      tugasMengajar: "-",
      tugasTambahan: "Pengawas Bina UPT SDN Remen 2",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300",
      order: 1
    },
    {
      id: "ss_2",
      name: "Nurhariadji, S.Pd",
      nip: "19750812 200501 1 003",
      role: "Kepala Sekolah",
      tugasMengajar: "Manajemen Sekolah",
      tugasTambahan: "Kepala UPT SD Negeri Remen 2",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300",
      order: 2
    },
    {
      id: "ss_3",
      name: "Dra. Sri Wahyuni",
      nip: "19790415 200802 2 005",
      role: "Guru Kelas",
      tugasMengajar: "Guru Kelas VI",
      tugasTambahan: "Koordinator Kurikulum",
      photo: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=300",
      order: 3
    },
    {
      id: "ss_4",
      name: "Ahmad Fauzi, S.Pd, Gr",
      nip: "19881123 201503 1 001",
      role: "Guru Kelas",
      tugasMengajar: "Guru Kelas IV",
      tugasTambahan: "Pembina Coding-AI",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
      order: 4
    },
    {
      id: "ss_5",
      name: "Rina Kartika, S.Pd",
      nip: "19910512 201908 2 002",
      role: "Guru PAI",
      tugasMengajar: "Pendidikan Agama Islam",
      tugasTambahan: "Koordinator Tahfidz",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300",
      order: 5
    },
    {
      id: "ss_6",
      name: "Budi Santoso, S.Or",
      nip: "19850228 201101 1 004",
      role: "Guru PJOK",
      tugasMengajar: "PJOK & Kesehatan",
      tugasTambahan: "Pembina Pencak Silat",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
      order: 6
    },
    {
      id: "ss_7",
      name: "Mei Linda, A.Ma",
      nip: "19950412 202103 2 001",
      role: "Adminitrasi",
      tugasMengajar: "-",
      tugasTambahan: "Operator Sekolah & Administrasi",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
      order: 7
    },
    {
      id: "ss_8",
      name: "Sukarji",
      nip: "-",
      role: "Penjaga Sekolah",
      tugasMengajar: "-",
      tugasTambahan: "Keamanan & Kebersihan Lingkungan",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=300",
      order: 8
    },
    {
      id: "ss_9",
      name: "M. Rayyan Pratama",
      nip: "-",
      role: "Siswa",
      tugasMengajar: "-",
      tugasTambahan: "Ketua Paguyuban Siswa",
      photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300",
      order: 9
    }
  ],
  strukturKomite: [
    {
      id: "sk_1",
      name: "Nurhariadji, S.Pd",
      nip: "19750812 200501 1 003",
      role: "Kepala sekolah",
      tugasMengajar: "-",
      tugasTambahan: "Pelindung & Penasihat Komite",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300",
      order: 1
    },
    {
      id: "sk_2",
      name: "H. Kartono, M.Si",
      nip: "-",
      role: "Ketua Komite",
      tugasMengajar: "-",
      tugasTambahan: "Ketua Umum Komite Sekolah",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300",
      order: 2
    },
    {
      id: "sk_3",
      name: "Drs. Bambang Wijaya",
      nip: "-",
      role: "Wakil Ketua Komite",
      tugasMengajar: "-",
      tugasTambahan: "Wakil Ketua Komite Sekolah",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300",
      order: 3
    },
    {
      id: "sk_4",
      name: "Retno Lestari, S.E",
      nip: "-",
      role: "Sekretaris Bendahara",
      tugasMengajar: "-",
      tugasTambahan: "Sekretaris & Bendahara Komite",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300",
      order: 4
    },
    {
      id: "sk_5",
      name: "Ir. Joko Susilo",
      nip: "-",
      role: "Bidang-Bidang",
      tugasMengajar: "-",
      tugasTambahan: "Koordinator Bidang Pembangunan & Sarpras",
      photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=300",
      order: 5
    },
    {
      id: "sk_6",
      name: "Sri Rahayu, S.Pd",
      nip: "-",
      role: "Anggota",
      tugasMengajar: "-",
      tugasTambahan: "Anggota Komite Perwakilan Guru",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
      order: 6
    },
    {
      id: "sk_7",
      name: "Hj. Sunarsih",
      nip: "-",
      role: "Anggota",
      tugasMengajar: "-",
      tugasTambahan: "Anggota Komite Perwakilan Tokoh Masyarakat",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300",
      order: 7
    }
  ],
  videos: [
    {
      id: "vid_1",
      youtubeId: "dQw4w9WgXcQ",
      title: "Profil Singkat UPT SD Negeri Remen 2 Tuban - Tahun Ajaran 2026",
      duration: "4:15",
      category: "Profil Utama",
      thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "vid_2",
      youtubeId: "dQw4w9WgXcQ",
      title: "Dokumentasi Gelar Karya P5 (Projek Penguatan 8 Dimensi Profil Lulusan)",
      duration: "5:30",
      category: "Kegiatan Siswa",
      thumbnail: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "vid_3",
      youtubeId: "dQw4w9WgXcQ",
      title: "Inovasi Pembelajaran Digital & Penggunaan Tablet Kelas 4 & 5",
      duration: "3:40",
      category: "Smart Classroom",
      thumbnail: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600"
    }
  ],
  perpustakaan: {
    deskripsi: "Perpustakaan 'Remda Pustaka' UPT SD Negeri Remen 2 adalah pusat literasi dan sumber belajar modern yang nyaman bagi seluruh peserta didik. Dengan koleksi lebih dari 2.500 buku cetak, ensiklopedia, dan ribuan akses e-book digital, kami berkomitmen menumbuhkan minat baca anak sejak usia dini dalam mendukung gerakan literasi nasional.",
    foto: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=1200",
    stats: [
      { label: "Total Koleksi Buku", value: "2.500+" },
      { label: "E-Book Terintegrasi", value: "1.200+" },
      { label: "Pengunjung / Bulan", value: "450+ Siswa" },
      { label: "Komputer OPAC & Digital", value: "4 Unit" }
    ],
    fasilitas: [
      { id: "f_lib_1", nama: "Ruang Baca Ber-AC", deskripsi: "Area membaca lesehan yang nyaman, bersih, dingin, dan tenang untuk fokus membaca.", iconName: "Wind" },
      { id: "f_lib_2", nama: "Pojok Literasi Digital", deskripsi: "Akses komputer pencarian buku (OPAC) dan pembacaan e-book secara gratis.", iconName: "Monitor" },
      { id: "f_lib_3", nama: "Area Dongeng & Audio", deskripsi: "Panggung kecil tempat guru mendongeng dan memutar audio-book edukasi.", iconName: "Volume2" },
      { id: "f_lib_4", nama: "Katalog Sistem Digital", deskripsi: "Peminjaman dan pengembalian buku yang cepat dan akurat menggunakan barcode.", iconName: "QrCode" }
    ],
    program: [
      { id: "p_lib_1", nama: "Kunjungan Literasi Kelas", deskripsi: "Jadwal rutin mingguan setiap kelas untuk membaca bersama dan meminjam buku didampingi guru.", jadwal: "Setiap Senin s.d Sabtu" },
      { id: "p_lib_2", nama: "Tantangan Duta Literasi", deskripsi: "Pemilihan siswa pembaca buku terbanyak setiap semester dengan apresiasi piala bintang literasi.", jadwal: "Setiap Akhir Semester" },
      { id: "p_lib_3", nama: "Gerakan Donasi Buku", deskripsi: "Program sukarela dari alumni dan wali murid untuk memperkaya khazanah pustaka sekolah.", jadwal: "Sepanjang Tahun" }
    ],
    dokumen: [
      { id: "doc_lib_1", title: "Panduan Anggota Perpustakaan Remda Pustaka", url: "https://example.com/panduan_pustaka.pdf" },
      { id: "doc_lib_2", title: "Formulir Pendaftaran Anggota Perpustakaan", url: "https://example.com/pendaftaran_perpus.pdf" }
    ],
    koleksiBuku: defaultDigitalBooks
  },
  uks: {
    deskripsi: "Unit Kesehatan Sekolah (UKS) UPT SD Negeri Remen 2 merupakan pusat layanan kesehatan pertama, pencegahan penyakit, dan pendidikan pola hidup bersih dan sehat (PHBS) di lingkungan sekolah. Bekerja sama dengan Puskesmas Jenu, UKS kami senantiasa siap siaga menjaga kesehatan fisik serta mental siswa selama jam sekolah.",
    foto: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200",
    stats: [
      { label: "Kader Dokter Kecil", value: "24 Siswa" },
      { label: "Kapasitas Bed Tidur", value: "4 Bed" },
      { label: "Pemeriksaan Berkala", value: "2x / Tahun" },
      { label: "Kotak P3K Kelas", value: "18 Unit" }
    ],
    fasilitas: [
      { id: "f_uks_1", nama: "Bed Pasien Nyaman", deskripsi: "Ruang istirahat terpisah antara siswa laki-laki dan perempuan dengan standar kebersihan tinggi.", iconName: "Bed" },
      { id: "f_uks_2", nama: "Peralatan Diagnostik Dasar", deskripsi: "Timbangan berat badan digital, alat ukur tinggi badan, tensimeter, termometer infra-merah, dan snellen chart.", iconName: "Activity" },
      { id: "f_uks_3", nama: "Apotek Hidup & Obat Dasar", deskripsi: "Taman obat tradisional (TOGA) di samping ruang UKS serta obat-obatan darurat bersertifikasi BPOM.", iconName: "Shield" },
      { id: "f_uks_4", nama: "Wastafel Higienis", deskripsi: "Fasilitas cuci tangan dengan sabun antiseptik di depan pintu masuk ruang UKS.", iconName: "Sparkles" }
    ],
    program: [
      { id: "p_uks_1", nama: "Pemeriksaan Berkala Siswa", deskripsi: "Skrining kesehatan mata, telinga, kuku, gigi, dan mulut seluruh siswa bekerja sama dengan Puskesmas.", jadwal: "Setiap Awal Semester" },
      { id: "p_uks_2", nama: "Pelatihan Dokter Kecil", deskripsi: "Pendidikan kader kesehatan sekolah dari perwakilan siswa kelas 4 dan 5 tentang P3K dasar.", jadwal: "Bulan Agustus Tahunan" },
      { id: "p_uks_3", nama: "Imunisasi Anak Sekolah (BIAS)", deskripsi: "Pemberian vaksin imunisasi dasar untuk meningkatkan imunitas tubuh anak dari penyakit infeksi.", jadwal: "Sesuai Jadwal Kemenkes" }
    ],
    dokumen: [
      { id: "doc_uks_1", title: "Buku Panduan Pola Hidup Bersih & Sehat (PHBS) Sekolah", url: "https://example.com/phbs_sekolah.pdf" },
      { id: "doc_uks_2", title: "SOP Penanganan Pertama Kecelakaan di Sekolah", url: "https://example.com/sop_p3k.pdf" }
    ]
  },
  komite: {
    deskripsi: "Komite Sekolah UPT SD Negeri Remen 2 adalah lembaga mandiri yang beranggotakan perwakilan orang tua/wali murid, tokoh masyarakat, serta pakar/pemerhati pendidikan di Kecamatan Jenu. Berpedoman pada Permendikbud Nomor 75 Tahun 2016, Komite Sekolah berperan aktif dalam memberikan pertimbangan kebijakan, menggalang dukungan peningkatan mutu layanan pendidikan, serta mengawasi transparansi dan akuntabilitas penyelenggaraan pendidikan.",
    foto: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1200",
    periode: "Masa Bakti 2024 - 2027",
    stats: [
      { label: "Pengurus Aktif", value: "7 Orang" },
      { label: "Rapat Pleno / Tahun", value: "4x / Tahun" },
      { label: "Program Sinergi", value: "6 Program" },
      { label: "Masa Bakti", value: "2024-2027" }
    ],
    peranFungsi: [
      { id: "f_kom_1", nama: "Pertimbangan Kebijakan", deskripsi: "Memberikan masukan dan pertimbangan dalam penyusunan RKAS, kurikulum operasional, dan program peningkatan mutu sekolah.", iconName: "ShieldCheck" },
      { id: "f_kom_2", nama: "Dukungan Sarana & Mutu", deskripsi: "Mendorong partisipasi masyarakat serta mitra pendidikan dalam pengembangan fasilitas belajar dan prestasi siswa.", iconName: "HandHeart" },
      { id: "f_kom_3", nama: "Pengawasan Transparansi", deskripsi: "Mengawal keterbukaan informasi publik, penggunaan anggaran pendidikan, serta standar layanan sekolah ramah anak.", iconName: "Eye" },
      { id: "f_kom_4", nama: "Penghubung Masyarakat", deskripsi: "Menjembatani komunikasi harmonis dan tindak lanjut aspirasi antara wali murid, masyarakat Desa Remen, dan pihak sekolah.", iconName: "Users" }
    ],
    program: [
      { id: "p_kom_1", nama: "Musyawarah Pleno Wali Murid", deskripsi: "Pertemuan berkala evaluasi program pembelajaran, penyampaian laporan kegiatan, dan penyerapan aspirasi orang tua siswa.", jadwal: "Setiap Awal Semester" },
      { id: "p_kom_2", nama: "Gotong Royong Adiwiyata & Sarpras", deskripsi: "Gerakan kerja bakti bersama pemeliharaan taman TOGA, penghijauan halaman, dan peremajaan ruang kelas nyaman.", jadwal: "Triwulan Berkala" },
      { id: "p_kom_3", nama: "Apresiasi Prestasi & Gelar Karya", deskripsi: "Sinergi dukungan kegiatan lomba OSN, FLS2N, O2SN, perkemahan pramuka, serta pameran proyek P5 siswa.", jadwal: "Tahunan & Insidental" }
    ],
    dokumen: [
      { id: "doc_kom_1", title: "SK Kepengurusan Komite Sekolah UPT SD Negeri Remen 2", url: "https://example.com/sk_komite.pdf" },
      { id: "doc_kom_2", title: "Anggaran Dasar & Anggaran Rumah Tangga (AD/ART) Komite", url: "https://example.com/ad_art_komite.pdf" }
    ]
  },
  dokumen: [
    { id: "doc_school_1", title: "Kurikulum Operasional Satuan Pendidikan (KOSP) UPT SD Negeri Remen 2", url: "https://example.com/kosp.pdf" },
    { id: "doc_school_2", title: "Kalender Akademik UPT SD Negeri Remen 2", url: "https://example.com/kalender_akademik.pdf" },
    { id: "doc_school_3", title: "Tata Tertib Siswa dan Kode Etik Warga Sekolah", url: "https://example.com/tata_tertib.pdf" },
    { id: "doc_school_4", title: "Rencana Kegiatan dan Anggaran Sekolah (RKAS)", url: "https://example.com/rkas.pdf" }
  ],
  unduhan: [],
  isTextToSpeechEnabled: true
};
