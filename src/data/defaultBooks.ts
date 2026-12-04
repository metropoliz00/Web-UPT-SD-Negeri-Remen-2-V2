import { DigitalBookItem } from '../types';

export const defaultDigitalBooks: DigitalBookItem[] = [
  {
    id: 'buku_remda_1',
    title: 'Kisah Pesisir Jenu & Sahabat Penyu',
    author: 'Tim Literasi Remda Pustaka',
    publisher: 'Pustaka Remen 2',
    year: '2026',
    category: 'Cerita Rakyat & Alam',
    gradeLevel: 'Kelas 1 - 3',
    pagesCount: 6,
    isbn: '978-602-2050-01-4',
    accentColor: 'sky',
    synopsis:
      'Petualangan Dira dan teman-teman siswa SD Negeri Remen 2 menjaga kelestarian pantai pesisir utara Tuban dan menyelamatkan tukik penyu kembali ke laut.',
    pages: [
      {
        title: 'Bab 1: Pagi Cerah di Pesisir Jenu',
        content:
          'Matahari terbit perlahan di ufuk timur Desa Remen. Semilir angin laut membawa aroma segar pagi hari. Dira, siswa kelas 3 UPT SD Negeri Remen 2, berjalan riang bersama Bima dan Sinta menyusuri jalan setapak menuju tepi pantai sebelum bel masuk sekolah berbunyi.\n\nDi balik deburan ombak Laut Jawa yang tenang, mereka melihat jejak-jejak kecil di atas pasir putih yang masih lembap. Jejak apakah itu?',
      },
      {
        title: 'Bab 2: Tamu Mungil di Pasir Pantai',
        content:
          'Bima berjongkok dengan hati-hati. Ternyata di dekat rimbunan pandan laut terdapat beberapa ekor tukik—bayi penyu hijau—yang baru saja menetas dari sarangnya! Satu ekor tampak kebingungan karena tersangkut ranting kering dan plastik bekas bungkus jajanan.\n\n"Ayo kita bantu bersihkan jalannya pelan-pelan, jangan langsung dipegang tubuhnya," bisik Sinta mengingat pesan Ibu Guru saat pelajaran lingkungan Adiwiyata.',
      },
      {
        title: 'Bab 3: Aksi Gotong Royong',
        content:
          'Dengan penuh kasih sayang, mereka bertiga menyingkirkan ranting dan memungut sampah plastik di sekitar sarang pasir ke dalam kantong bawaan mereka. Jalan menuju laut pun kembali terbuka lebar.\n\nPerlahan tapi pasti, bayi-bayi penyu kecil itu merangkak kompak menuju deburan ombak biru yang menunggu.',
      },
      {
        title: 'Bab 4: Pelajaran di Kelas',
        content:
          'Sesampainya di sekolah, Dira, Bima, dan Sinta menceritakan pengalaman luar biasa tersebut kepada Ibu Guru dan seluruh teman kelas. Semua anak mendengarkan dengan mata berbinar kagum.\n\nIbu Guru memuji kepedulian mereka dan mengajak seluruh siswa untuk rutin menjaga kebersihan pantai serta tidak membuang sampah sembarangan.',
      },
      {
        title: 'Bab 5: Janji Sahabat Penyu',
        content:
          'Sejak hari itu, siswa kelas 3 membentuk regu kecil bernama "Sahabat Penyu Remen". Setiap Jumat bersih, mereka ikut merawat taman sekolah, memilah sampah plastik, dan membuat poster ajakan menjaga laut.\n\nMereka belajar bahwa tindakan kecil yang tulus mampu menjaga kehidupan besar di alam semesta.',
      },
      {
        title: 'Pesan Moral & Refleksi',
        content:
          '1. Alam dan laut di sekitar Kecamatan Jenu adalah titipan berharga yang wajib kita jaga bersama.\n2. Memilah dan membuang sampah pada tempatnya dapat menyelamatkan banyak makhluk hidup.\n3. Keberanian dan kepedulian sejak usia dini menjadikan kita anak Indonesia yang RAMAH (Religius, Aktif, Maju, Aman, Humanis).',
      },
    ],
  },
  {
    id: 'buku_remda_2',
    title: 'Menjelajah Sains di Taman TOGA Sekolah',
    author: 'Dewi Kusuma, S.Pd.',
    publisher: 'Remda Pustaka Press',
    year: '2026',
    category: 'Sains & Lingkungan',
    gradeLevel: 'Kelas 4 - 6',
    pagesCount: 6,
    isbn: '978-602-2050-02-1',
    accentColor: 'emerald',
    synopsis:
      'Mengenal manfaat ilmiah tanaman obat keluarga (jahe, kunyit, serai, lidah buaya, dan sirih) yang tumbuh subur di halaman asri UPT SD Negeri Remen 2.',
    pages: [
      {
        title: 'Mengapa Kita Punya Taman TOGA?',
        content:
          'Di sudut halaman UPT SD Negeri Remen 2 yang teduh, berjajar rapi pot-pot hijau berlabel nama Latin dan manfaat tanaman. Inilah Taman TOGA (Tanaman Obat Keluarga) sekolah kita!\n\nBukan sekadar penghias halaman, Taman TOGA adalah laboratorium alam terbuka bagi siswa untuk belajar biologi tumbuhan, fotosintesis, serta kearifan pengobatan herbal Nusantara.',
      },
      {
        title: '1. Jahe Merah & Kunyit Emas',
        content:
          'Jahe (Zingiber officinale) menyimpan rimpang di dalam tanah yang kaya akan gingerol. Senyawa alami ini membuat minuman wedang jahe terasa hangat di tenggorokan dan membantu meredakan masuk angin.\n\nDi sebelahnya tumbuh kunyit (Curcuma longa) yang berwarna jingga cerah berkat zat kurkumin—antioksidan alami yang melindungi daya tahan tubuh.',
      },
      {
        title: '2. Lidah Buaya & Daun Sirih',
        content:
          'Tahukah kamu mengapa daging daun lidah buaya (Aloe vera) terasa sejuk saat disentuh? Gel bening di dalamnya mengandung 99% air serta vitamin E yang menenangkan luka bakar ringan dan melembapkan kulit.\n\nSementara daun sirih mengandung zat antiseptik alami yang sejak dulu dimanfaatkan bersama kader Dokter Kecil UKS.',
      },
      {
        title: 'Percobaan Sains: Mengamati Akar & Batang',
        content:
          'Ayo lakukan pengamatan sederhana di sekolah:\n• Amati perbedaan tulang daun sejajar pada serai dan tulang daun menyirip pada daun jambu biji.\n• Catat tinggi pertumbuhan tanaman TOGA setiap minggu selama satu bulan di buku catatan IPA.\n• Buktikan pengaruh cahaya matahari dan penyiraman teratur terhadap kesegaran daun.',
      },
      {
        title: 'Membuat Pupuk Kompos Sendiri',
        content:
          'Agar tanaman TOGA tumbuh subur tanpa bahan kimia berlebih, siswa memanfaatkan daun-daun kering yang gugur di halaman sekolah. Daun dimasukkan ke dalam lubang biopori dan wadah komposter.\n\nDalam beberapa minggu, mikroorganisme tanah menguraikannya menjadi kompos hitam kaya hara!',
      },
      {
        title: 'Rangkuman Peneliti Muda',
        content:
          'Belajar IPA tidak harus selalu dari layar atau papan tulis. Lingkungan sekitar kita adalah buku sains terbaik!\n\nMari rawat setiap tunas tanaman di halaman sekolah dan jadikan Remda Pustaka sebagai pusat referensi proyek Adiwiyata sekolah.',
      },
    ],
  },
  {
    id: 'buku_remda_3',
    title: 'Panduan Cerdas Bermain Coding Anak SD',
    author: 'Ahmad Fauzi, S.Kom.',
    publisher: 'Smart Classroom Remen 2',
    year: '2026',
    category: 'Literasi Digital',
    gradeLevel: 'Kelas 4 - 6',
    pagesCount: 6,
    isbn: '978-602-2050-03-8',
    accentColor: 'navy',
    synopsis:
      'Pengenalan logika pemrograman visual (algoritma, perulangan, dan percabangan) dengan cara seru membuat animasi dan gim edukasi ramah anak.',
    pages: [
      {
        title: 'Apa Itu Coding & Algoritma?',
        content:
          'Bayangkan kamu memberi petunjuk kepada robot untuk membuat teh manis: (1) Ambil gelas, (2) Masukkan teh dan gula, (3) Tuangkan air hangat, (4) Aduk rata.\n\nUrutan langkah yang jelas dan terstruktur itulah yang disebut ALGORITMA! Sedangkan coding adalah cara kita menuliskan algoritma tersebut dengan bahasa yang dimengerti komputer.',
      },
      {
        title: 'Berkenalan dengan Blok Visual',
        content:
          'Di Smart Classroom UPT SD Negeri Remen 2, anak-anak belajar coding memakai blok warna-warni yang disusun seperti kepingan puzzle:\n• Blok Biru (Gerakan): menggerakkan karakter maju atau berputar.\n• Blok Ungu (Tampilan): mengubah kostum dan memunculkan balon dialog.\n• Blok Kuning (Kejadian): menjalankan perintah saat tombol spasi atau bendera diklik.',
      },
      {
        title: 'Konsep Ajaib: Perulangan (Loop)',
        content:
          'Jika kamu ingin karakter kucing berjalan 10 langkah sebanyak 20 kali, apakah kamu harus menumpuk 20 blok yang sama? Tidak perlu!\n\nCukup gunakan blok "Ulangi 20 kali" (Loop). Komputer sangat hebat melakukan tugas berulang dengan cepat, rapi, dan tanpa pernah lelah.',
      },
      {
        title: 'Logika Keputusan (Jika - Maka)',
        content:
          'Dalam permainan pemilah sampah Adiwiyata buatan siswa Remen 2, gim memakai logika percabangan:\n\n"JIKA botol plastik masuk ke tong kuning, MAKA skor bertambah +10. JIKA salah masuk tong, MAKA munculkan pesan pengingat!"\n\nIni melatih otak kita berpikir runtut dan memecahkan masalah dengan kreatif.',
      },
      {
        title: 'Etika & Keamanan Berinternet',
        content:
          'Anak cerdas digital bukan hanya pandai membuat program, tetapi juga bijak memakai internet:\n1. Jangan pernah membagikan kata sandi atau alamat rumah kepada orang asing.\n2. Gunakan bahasa yang sopan dan santun saat berdiskusi online.\n3. Batasi waktu layar dan seimbangkan dengan bermain bersama teman di dunia nyata.',
      },
      {
        title: 'Tantangan Proyek Mini',
        content:
          'Siap berkarya di laboratorium komputer sekolah?\n\nCobalah rancang cerita animasi pendek berdurasi 30 detik bertema "Salam Pagi di Sekolahku" dengan minimal 2 karakter yang saling menyapa sopan. Tunjukkan karyamu kepada guru pembina ekstrakurikuler KidCoder!',
      },
    ],
  },
  {
    id: 'buku_remda_4',
    title: 'Aku Anak RAMAH: Kisah Kejujuran',
    author: 'Siti Aminah, S.Pd.I.',
    publisher: 'Remda Pustaka Press',
    year: '2025',
    category: 'Karakter & Moral',
    gradeLevel: 'Kelas 1 - 6',
    pagesCount: 6,
    isbn: '978-602-2050-04-5',
    accentColor: 'orange',
    synopsis:
      'Kumpulan cerita pendek penguatan karakter Profil Pelajar Pancasila dan nilai RAMAH (Religius, Aktif, Maju, Aman, Humanis) dalam keseharian siswa.',
    pages: [
      {
        title: 'Dompet Kecil di Kantin Kejujuran',
        content:
          'Bel istirahat kedua berbunyi nyaring. Raka hendak membeli susu kedelai di koperasi sekolah. Saat melangkah di dekat bangku taman, matanya tertuju pada sebuah dompet biru kecil tergeletak di bawah kursi kayu.\n\nDi dalamnya ada uang jajan sepuluh ribu rupiah dan kartu pelajar bertuliskan nama adik kelas satu.',
      },
      {
        title: 'Suara Hati yang Baik',
        content:
          'Tidak ada siapa-siapa di sekitar bangku taman saat itu. Namun Raka teringat pesan pagi saat doa bersama: Tuhan Maha Melihat setiap perbuatan baik maupun buruk manusia, sekecil apa pun itu.\n\nHati Raka mantap. Ia segera berlari menuju ruang guru piket untuk menitipkan dompet tersebut.',
      },
      {
        title: 'Senyum Kelegaan Adik Kelas',
        content:
          'Beberapa menit kemudian, seorang siswa kelas 1 tampak menangis cemas karena kehilangan uang jajannya. Betapa bahagianya anak itu ketika Guru Piket memanggil Raka dan menyerahkan kembali dompet biru yang utuh!\n\n"Terima kasih banyak, Kak Raka!" ucapnya sambil tersenyum lebar.',
      },
      {
        title: 'Lima Huruf Bermakna: R-A-M-A-H',
        content:
          'UPT SD Negeri Remen 2 menanamkan budaya RAMAH dalam setiap langkah:\n• Religius: Mengawali dan mengakhiri kegiatan dengan doa serta menjaga kejujuran.\n• Aktif: Berani bertanya, berdiskusi, dan berkarya di kelas.\n• Maju: Terus belajar hal baru termasuk literasi dan teknologi.',
      },
      {
        title: 'Aman & Humanis untuk Semua',
        content:
          '• Aman: Menjaga keselamatan diri serta menciptakan sekolah bebas perundungan.\n• Humanis: Saling menghormati perbedaan, membantu teman yang kesulitan, dan menyayangi warga sekolah seperti keluarga sendiri.\n\nBila nilai RAMAH tumbuh subur, sekolah menjadi rumah kedua yang paling membahagiakan.',
      },
      {
        title: 'Catatan Harian Kebaikanku',
        content:
          'Tantangan pekan ini untuk seluruh sahabat Remda Pustaka:\nLakukan minimal satu kebaikan tanpa diminta setiap hari—seperti merapikan sepatu di rak, menolong teman yang jatuh, atau mengembalikan buku pustaka tepat waktu!',
      },
    ],
  },
  {
    id: 'buku_remda_5',
    title: 'Matematika Asyik di Pasar Tradisional',
    author: 'Budi Santoso, S.Pd.',
    publisher: 'Pustaka Remen 2',
    year: '2025',
    category: 'Numerasi',
    gradeLevel: 'Kelas 3 - 5',
    pagesCount: 6,
    isbn: '978-602-2050-05-2',
    accentColor: 'amber',
    synopsis:
      'Memahami pecahan, perkalian, satuan berat, dan transaksi uang Rupiah melalui kisah seru menemani ibu berbelanja di pasar desa.',
    pages: [
      {
        title: 'Daftar Belanja Minggu Pagi',
        content:
          'Minggu pagi ini, Tari diajak Ibu berbelanja bahan dapur di pasar tradisional dekat Desa Remen. Ibu membawa tas belanja kain ramah lingkungan dan menyerahkan catatan kecil kepada Tari.\n\n"Hari ini Tari jadi asisten akuntan Ibu, ya! Hitung berat belanjaan dan uang kembaliannya," canda Ibu ramah.',
      },
      {
        title: 'Menghitung Berat & Pecahan',
        content:
          'Di lapak sayuran segar, Ibu membeli:\n• 1/2 kg cabai merah\n• 1/4 kg bawang putih\n• 2 kg kentang segar\n\nTari langsung menghitung dalam kepala: "1/2 kg sama dengan 500 gram, dan 1/4 kg sama dengan 250 gram! Jadi total cabai dan bawang adalah 750 gram!" Ibu pun mengacungkan jempol bangga.',
      },
      {
        title: 'Perkalian Cepat Harga Buah',
        content:
          'Selanjutnya mereka singgah di kios buah jeruk manis. Harga 1 kg jeruk adalah Rp14.000.\n\nIbu membeli 3 kg untuk dibagikan kepada nenek. Berapa yang harus dibayar? Tari menghitung: 3 × 10.000 = 30.000, lalu 3 × 4.000 = 12.000. Totalnya Rp42.000!',
      },
      {
        title: 'Mengenal Uang Kembalian yang Tepat',
        content:
          'Ibu menyerahkan selembar uang Rp50.000 kepada penjual jeruk.\n\nBerapa kembalian yang seharusnya diterima? 50.000 − 42.000 = Rp8.000. Penjual buah tersenyum ramah memberikan satu lembar Rp5.000 dan tiga lembar Rp1.000. Tari menghitungnya dengan teliti sebelum dimasukkan ke dompet.',
      },
      {
        title: 'Diskon & Perbandingan Harga',
        content:
          'Di kios jajanan tradisional, kue klepon dijual Rp5.000 per bungkus isi 10 biji. Jika membeli paket keluarga seharga Rp9.000 mendapat 20 biji, mana yang lebih hemat?\n\nTentu paket keluarga lebih hemat Rp1.000! Berhitung membuat kita menjadi pembeli yang cermat dan bijak.',
      },
      {
        title: 'Latihan Numerasi Ceria',
        content:
          'Coba pecahkan soal tantangan ini di buku tulismu:\nJika Ibu membawa uang Rp100.000 dan total belanjaan sayur, ikan segar, dan buah berjumlah Rp76.500, berapakah sisa uang belanja Ibu sekarang?\n\nTuliskan caramu menghitung dan diskusikan di kelas bersama teman sebangkumu!',
      },
    ],
  },
  {
    id: 'buku_remda_6',
    title: 'Mengenal Batik Gedog & Budaya Tuban',
    author: 'Rina Kartika, S.Pd.',
    publisher: 'Remda Pustaka Press',
    year: '2026',
    category: 'Budaya Lokal',
    gradeLevel: 'Kelas 4 - 6',
    pagesCount: 6,
    isbn: '978-602-2050-06-9',
    accentColor: 'rose',
    synopsis:
      'Mengenal sejarah, filosofi motif, proses tenun tradisional, dan pelestarian warisan budaya Batik Gedog khas Kabupaten Tuban bagi generasi muda.',
    pages: [
      {
        title: 'Warisan Kebanggaan Bumi Wali',
        content:
          'Kabupaten Tuban tidak hanya terkenal dengan keindahan pantai pesisirnya, tetapi juga memiliki warisan wastra yang sangat istimewa bernama Batik Tulis Tenun Gedog.\n\nMengapa disebut "Gedog"? Nama ini berasal dari suara khas "dog... dog... dog..." yang terdengar saat pengrajin menenun benang kapas secara tradisional menggunakan alat tenun bukan mesin (ATBM).',
      },
      {
        title: 'Dari Kapas Menjadi Kain Pusaka',
        content:
          'Keunikan utama Batik Gedog terletak pada bahan bakunya yang alami. Para pengrajin memetik kapas lokal, memintalnya menjadi benang, lalu menenunnya hingga menjadi selembar kain berserat kuat.\n\nSetelah kain selesai ditenun, barulah pengrajin membatiknya menggunakan canting dan malam (lilin lebah panas).',
      },
      {
        title: 'Ragam Motif Penuh Makna',
        content:
          'Setiap goresan motif Batik Gedog Tuban menyimpan doa dan filosofi luhur:\n• Motif Lok Can (burung hong & bunga): melambangkan ketenangan, keteguhan hati, dan keindahan.\n• Motif Panji Konang & Sekar Randu: menggambarkan kecintaan pada alam dan kesederhanaan masyarakat desa.',
      },
      {
        title: 'Warna Alami dari Alam Sekitar',
        content:
          'Dahulu pewarnaan Batik Gedog memanfaatkan bahan-bahan dari alam:\n• Warna biru nila dihasilkan dari rendaman daun pohon tarum (Indigofera).\n• Warna cokelat hangat dan merah bata diambil dari kulit kayu tingi dan akar mengkudu.\n\nProses pewarnaan alami ini sangat ramah lingkungan.',
      },
      {
        title: 'Bangga Memakai Batik di Sekolah',
        content:
          'Setiap minggu pada hari tertentu, siswa dan guru UPT SD Negeri Remen 2 mengenakan seragam batik dengan penuh rasa bangga.\n\nPada mata pelajaran Seni Budaya dan Prakarya (SBdP), siswa juga belajar menggambar pola geometris motif batik khas Tuban di atas kertas gambar.',
      },
      {
        title: 'Menjaga Budaya Tetap Hidup',
        content:
          'Budaya daerah akan tetap lestari bila generasi muda mengenalnya, mencintainya, dan bangga melestarikannya.\n\nMari kunjungi pojok literasi budaya di Perpustakaan Remda Pustaka untuk membaca lebih banyak koleksi tentang sejarah dan tradisi Kabupaten Tuban!',
      },
    ],
  },
];
