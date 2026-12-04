import { SchoolContent } from '../types';
import { defaultDigitalBooks } from '../data/defaultBooks';

export interface DirectSearchResult {
  id: string;
  title: string;
  categoryLabel: string;
  subtitle?: string;
  to: string;
  state?: Record<string, unknown>;
  externalUrl?: string;
  keywords: string;
  priorityBoost?: number;
}

const isValidExternalUrl = (url?: string) => {
  if (!url) return false;
  return /^https?:\/\//i.test(url.trim());
};

export function buildDirectSearchIndex(
  content: SchoolContent,
  lang: 'id' | 'en'
): DirectSearchResult[] {
  const items: DirectSearchResult[] = [
    {
      id: 'nav-beranda',
      title: lang === 'id' ? 'Beranda' : 'Home',
      categoryLabel: lang === 'id' ? 'Halaman' : 'Page',
      subtitle: content.schoolName,
      to: '/beranda',
      keywords: `beranda home utama sambutan kepala sekolah ${content.headmasterName} ${content.heroTitle}`,
      priorityBoost: 20,
    },
    {
      id: 'nav-profil',
      title: lang === 'id' ? 'Profil Sekolah' : 'School Profile',
      categoryLabel: lang === 'id' ? 'Profil' : 'Profile',
      subtitle: lang === 'id' ? 'Visi, misi, tujuan, sejarah & NPSN' : 'Vision, mission, history & NPSN',
      to: '/profil',
      keywords: `profil sekolah visi misi tujuan sejarah akreditasi npsn ${content.npsn} ${content.visi} ${content.misi}`,
      priorityBoost: 20,
    },
    {
      id: 'nav-struktur',
      title: lang === 'id' ? 'Struktur Organisasi' : 'Organization Structure',
      categoryLabel: lang === 'id' ? 'Profil' : 'Profile',
      subtitle: lang === 'id' ? 'Bagan & tata kelola sekolah' : 'School governance chart',
      to: '/profil/struktur',
      keywords: 'struktur organisasi bagan tata kelola pengawas kepala sekolah',
      priorityBoost: 20,
    },
    {
      id: 'nav-komite',
      title: lang === 'id' ? 'Komite Sekolah' : 'School Committee',
      categoryLabel: lang === 'id' ? 'Profil' : 'Profile',
      subtitle: content.komite?.periode || (lang === 'id' ? 'Pengurus & program komite' : 'Committee board & programs'),
      to: '/profil/komite',
      keywords: `komite sekolah pengurus ketua komite wali murid peran fungsi ${content.komite?.deskripsi || ''}`,
      priorityBoost: 20,
    },
    {
      id: 'nav-guru',
      title: lang === 'id' ? 'GTK (Guru & Tenaga Kependidikan)' : 'Teachers & Staff (GTK)',
      categoryLabel: lang === 'id' ? 'Profil' : 'Profile',
      subtitle: lang === 'id' ? `${content.guru?.length || 0} pendidik & staf` : `${content.guru?.length || 0} teachers & staff`,
      to: '/profil/guru',
      keywords: 'gtk guru pendidik tenaga kependidikan wali kelas operator nip staf pengajar',
      priorityBoost: 20,
    },
    {
      id: 'nav-perpustakaan',
      title: lang === 'id' ? 'Perpustakaan Remda Pustaka' : 'Remda Pustaka Library',
      categoryLabel: lang === 'id' ? 'Layanan' : 'Service',
      subtitle: lang === 'id' ? 'Rak buku digital flipbook & literasi' : 'Digital bookshelf & literacy',
      to: '/profil/perpustakaan',
      keywords: 'perpustakaan remda pustaka buku digital flipbook rak buku literasi baca',
      priorityBoost: 20,
    },
    {
      id: 'nav-uks',
      title: lang === 'id' ? 'UKS (Unit Kesehatan Sekolah)' : 'School Health Unit (UKS)',
      categoryLabel: lang === 'id' ? 'Layanan' : 'Service',
      subtitle: lang === 'id' ? 'Layanan kesehatan & dokter kecil' : 'Health unit & student care',
      to: '/profil/uks',
      keywords: 'uks unit kesehatan sekolah p3k dokter kecil puskesmas phbs sakit obat',
      priorityBoost: 20,
    },
    {
      id: 'nav-sarana',
      title: lang === 'id' ? 'Sarana dan Prasarana' : 'Facilities',
      categoryLabel: lang === 'id' ? 'Profil' : 'Profile',
      subtitle: lang === 'id' ? 'Ruang kelas, lab & fasilitas sekolah' : 'Classrooms, labs & facilities',
      to: '/profil/sarana',
      keywords: 'sarana prasarana fasilitas ruang kelas laboratorium lapangan mushola gedung',
      priorityBoost: 20,
    },
    {
      id: 'nav-akademik',
      title: lang === 'id' ? 'Program Akademik' : 'Academic Program',
      categoryLabel: lang === 'id' ? 'Akademik' : 'Academic',
      subtitle: lang === 'id' ? 'Kurikulum, pembelajaran & keunggulan' : 'Curriculum & flagship programs',
      to: '/akademik',
      keywords: 'akademik kurikulum merdeka pembelajaran pelajaran kelas',
      priorityBoost: 20,
    },
    {
      id: 'nav-ekskul',
      title: lang === 'id' ? 'Ekstrakurikuler' : 'Extracurricular',
      categoryLabel: lang === 'id' ? 'Akademik' : 'Academic',
      subtitle: lang === 'id' ? 'Kegiatan minat & bakat siswa' : 'Student talent clubs',
      to: '/akademik/ekstrakurikuler',
      keywords: 'ekstrakurikuler ekskul pramuka bakat minat olahraga seni drumband',
      priorityBoost: 20,
    },
    {
      id: 'nav-kalender',
      title: lang === 'id' ? 'Agenda & Kalender Sekolah' : 'School Agenda & Calendar',
      categoryLabel: lang === 'id' ? 'Akademik' : 'Academic',
      subtitle: lang === 'id' ? 'Libur nasional, cuti bersama & kalender pendidikan' : 'Holidays, schedule & academic calendar',
      to: '/akademik/kalender',
      keywords: 'agenda kalender pendidikan jadwal pengumuman kegiatan ujian sumatif sas libur nasional cuti bersama seb skb hari besar',
      priorityBoost: 20,
    },
    {
      id: 'nav-dokumen',
      title: lang === 'id' ? 'Dokumen Sekolah' : 'School Documents',
      categoryLabel: lang === 'id' ? 'Administrasi' : 'Administration',
      subtitle: lang === 'id' ? 'Unduhan & arsip dokumen resmi' : 'Official downloads & files',
      to: '/profil/dokumen',
      keywords: 'dokumen berkas file unduh download pdf sk tata tertib administrasi',
      priorityBoost: 20,
    },
    {
      id: 'nav-prestasi-siswa',
      title: lang === 'id' ? 'Prestasi Siswa' : 'Student Achievements',
      categoryLabel: lang === 'id' ? 'Prestasi' : 'Achievements',
      subtitle: lang === 'id' ? 'Kejuaraan akademik & non-akademik' : 'Academic & non-academic awards',
      to: '/prestasi/siswa',
      keywords: 'prestasi siswa murid juara lomba piala penghargaan',
      priorityBoost: 20,
    },
    {
      id: 'nav-prestasi-guru',
      title: lang === 'id' ? 'Prestasi Guru' : 'Teacher Achievements',
      categoryLabel: lang === 'id' ? 'Prestasi' : 'Achievements',
      subtitle: lang === 'id' ? 'Penghargaan & karya pendidik' : 'Educator awards',
      to: '/prestasi/guru',
      keywords: 'prestasi guru pendidik inovasi lomba guru',
      priorityBoost: 18,
    },
    {
      id: 'nav-prestasi-sekolah',
      title: lang === 'id' ? 'Prestasi Sekolah' : 'School Achievements',
      categoryLabel: lang === 'id' ? 'Prestasi' : 'Achievements',
      subtitle: lang === 'id' ? 'Penghargaan kelembagaan & Adiwiyata' : 'Institutional awards',
      to: '/prestasi/sekolah',
      keywords: 'prestasi sekolah lembaga adiwiyata akreditasi penghargaan',
      priorityBoost: 18,
    },
    {
      id: 'nav-galeri',
      title: lang === 'id' ? 'Galeri Foto & Video' : 'Photo & Video Gallery',
      categoryLabel: lang === 'id' ? 'Dokumentasi' : 'Gallery',
      subtitle: lang === 'id' ? 'Dokumentasi kegiatan sekolah' : 'School activity gallery',
      to: '/galeri',
      keywords: 'galeri foto video dokumentasi kegiatan gambar youtube',
      priorityBoost: 20,
    },
    {
      id: 'nav-spmb',
      title: lang === 'id' ? 'SPMB / Pendaftaran Murid Baru' : 'SPMB / Admissions',
      categoryLabel: lang === 'id' ? 'Pendaftaran' : 'Admissions',
      subtitle:
        content.ppdb?.status === 'Open'
          ? lang === 'id'
            ? 'Pendaftaran dibuka · Jadwal, syarat & kuota'
            : 'Registration open · Schedule & requirements'
          : lang === 'id'
          ? 'Informasi penerimaan siswa baru'
          : 'Admissions information',
      to: '/spmb',
      keywords: 'spmb ppdb daftar pendaftaran siswa baru murid baru syarat alur kuota zonasi',
      priorityBoost: 22,
    },
    {
      id: 'nav-berita',
      title: lang === 'id' ? 'Berita Sekolah' : 'School News',
      categoryLabel: lang === 'id' ? 'Publikasi' : 'News',
      subtitle: lang === 'id' ? 'Artikel & kabar terbaru sekolah' : 'Latest school news',
      to: '/berita',
      keywords: 'berita kabar artikel informasi terbaru pengumuman',
      priorityBoost: 20,
    },
    {
      id: 'nav-faq',
      title: 'FAQ / Tanya Jawab',
      categoryLabel: lang === 'id' ? 'Bantuan' : 'Help',
      subtitle: lang === 'id' ? 'Pertanyaan yang sering diajukan' : 'Frequently asked questions',
      to: '/faq',
      keywords: 'faq tanya jawab pertanyaan bantuan informasi',
      priorityBoost: 20,
    },
    {
      id: 'nav-kontak',
      title: lang === 'id' ? 'Kontak & Lokasi' : 'Contact & Location',
      categoryLabel: lang === 'id' ? 'Kontak' : 'Contact',
      subtitle: `${content.contact?.telepon || ''} · ${content.contact?.email || ''}`,
      to: '/kontak',
      keywords: `kontak telepon email surel whatsapp wa alamat peta lokasi maps ${content.contact?.alamat || ''} ${content.contact?.telepon || ''} ${content.contact?.email || ''}`,
      priorityBoost: 20,
    },
    {
      id: 'nav-unduhan',
      title: lang === 'id' ? 'Unduhan' : 'Downloads',
      categoryLabel: lang === 'id' ? 'Unduhan' : 'Downloads',
      subtitle: lang === 'id' ? 'Pusat unduhan file, berkas & formulir resmi' : 'Official files & forms download center',
      to: '/unduhan',
      keywords: 'unduhan download file berkas formulir surat pdf dokumen arsip',
      priorityBoost: 20,
    },
  ];

  // Dynamic CMS entries -> each points directly to its corresponding page
  (content.berita || []).forEach((b) => {
    items.push({
      id: `berita-${b.id}`,
      title: b.title,
      categoryLabel: lang === 'id' ? 'Berita' : 'News',
      subtitle: `${b.category} · ${b.date}`,
      to: '/berita',
      state: { articleId: b.id },
      keywords: `${b.category} ${b.summary} ${b.content} ${b.date}`,
    });
  });

  (content.agenda || []).forEach((a) => {
    items.push({
      id: `agenda-${a.id}`,
      title: a.title,
      categoryLabel: lang === 'id' ? 'Agenda' : 'Agenda',
      subtitle: a.description,
      to: '/akademik/kalender',
      keywords: `${a.date} ${a.description} agenda jadwal pengumuman`,
    });
  });

  (content.kalenderPendidikan || []).forEach((k) => {
    items.push({
      id: `kaldik-${k.id}`,
      title: k.title,
      categoryLabel: lang === 'id' ? 'Kalender Pendidikan' : 'Academic Calendar',
      subtitle: `${k.category} · ${k.startDate}`,
      to: '/akademik/kalender',
      keywords: `${k.category} ${k.startDate} ${k.endDate || ''} ${k.description || ''} kalender pendidikan`,
    });
  });

  (content.guru || []).forEach((g) => {
    items.push({
      id: `guru-${g.id}`,
      title: g.name,
      categoryLabel: 'GTK',
      subtitle: `${g.role}${g.subject ? ` · ${g.subject}` : ''}`,
      to: '/profil/guru',
      keywords: `${g.role} ${g.subject} ${g.nip || ''} guru pendidik gtk`,
    });
  });

  (content.strukturKomite || []).forEach((k) => {
    items.push({
      id: `komite-${k.id}`,
      title: k.name,
      categoryLabel: lang === 'id' ? 'Komite' : 'Committee',
      subtitle: k.role,
      to: '/profil/komite',
      keywords: `${k.role} ${k.tugasMengajar || ''} ${k.tugasTambahan || ''} komite`,
    });
  });

  (content.prestasi || []).forEach((p) => {
    const to =
      p.category === 'Guru'
        ? '/prestasi/guru'
        : p.category === 'Sekolah'
        ? '/prestasi/sekolah'
        : '/prestasi/siswa';
    items.push({
      id: `prestasi-${p.id}`,
      title: p.title,
      categoryLabel: `Prestasi ${p.category}`,
      subtitle: `${p.achievement} · ${p.date}`,
      to,
      keywords: `${p.achievement} ${p.description} ${p.category} ${p.subCategory || ''} lomba juara`,
    });
  });

  const books =
    content.perpustakaan?.koleksiBuku && content.perpustakaan.koleksiBuku.length > 0
      ? content.perpustakaan.koleksiBuku
      : defaultDigitalBooks;
  books.forEach((book) => {
    items.push({
      id: `book-${book.id}`,
      title: book.title,
      categoryLabel: 'Remda Pustaka',
      subtitle: `${book.author} · ${book.category}`,
      to: '/profil/perpustakaan',
      keywords: `${book.author} ${book.category} ${book.gradeLevel || ''} ${book.synopsis} buku digital flipbook perpustakaan`,
    });
  });

  (content.ekstrakurikuler || []).forEach((ek) => {
    items.push({
      id: `ekskul-${ek.id}`,
      title: ek.name,
      categoryLabel: lang === 'id' ? 'Ekstrakurikuler' : 'Extracurricular',
      subtitle: `${ek.pembina} · ${ek.waktu}`,
      to: '/akademik/ekstrakurikuler',
      keywords: `${ek.description} ${ek.pembina} ${ek.waktu} ekskul`,
    });
  });

  (content.sarana || []).forEach((s) => {
    items.push({
      id: `sarana-${s.id}`,
      title: s.name,
      categoryLabel: lang === 'id' ? 'Sarana' : 'Facility',
      subtitle: s.description,
      to: '/profil/sarana',
      keywords: `${s.description} sarana prasarana fasilitas`,
    });
  });

  (content.faq || []).forEach((f) => {
    items.push({
      id: `faq-${f.id}`,
      title: f.question,
      categoryLabel: 'FAQ',
      subtitle: f.answer,
      to: '/faq',
      keywords: `${f.answer} faq tanya jawab`,
    });
  });

  (content.dokumen || []).forEach((d) => {
    items.push({
      id: `doc-${d.id}`,
      title: d.title,
      categoryLabel: lang === 'id' ? 'Dokumen' : 'Document',
      subtitle: lang === 'id' ? 'Dokumen Resmi Sekolah' : 'Official Document',
      to: '/profil/dokumen',
      externalUrl: isValidExternalUrl(d.url) ? d.url : undefined,
      keywords: 'dokumen file unduh pdf resmi',
    });
  });

  (content.unduhan || []).forEach((u) => {
    items.push({
      id: `unduhan-${u.id}`,
      title: u.title,
      categoryLabel: lang === 'id' ? 'Unduhan' : 'Download',
      subtitle: [u.category, u.fileType, u.fileSize].filter(Boolean).join(' · ') || (lang === 'id' ? 'Berkas Unduhan' : 'Downloadable File'),
      to: '/unduhan',
      externalUrl: isValidExternalUrl(u.url) ? u.url : undefined,
      keywords: `${u.title} ${u.category || ''} ${u.fileType || ''} unduh download berkas file`,
    });
  });

  return items;
}

export function searchDirectTargets(
  index: DirectSearchResult[],
  rawQuery: string,
  limit = 7
): DirectSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];

  const terms = q.split(/\s+/).filter(Boolean);

  const scored: { item: DirectSearchResult; score: number }[] = [];

  for (const item of index) {
    const titleLower = item.title.toLowerCase();
    const subtitleLower = (item.subtitle || '').toLowerCase();
    const keywordsLower = item.keywords.toLowerCase();
    const categoryLower = item.categoryLabel.toLowerCase();
    const haystack = `${titleLower} ${subtitleLower} ${keywordsLower} ${categoryLower}`;

    if (!terms.every((t) => haystack.includes(t))) continue;

    let score = item.priorityBoost || 0;
    if (titleLower === q) score += 120;
    else if (titleLower.startsWith(q)) score += 75;
    else if (titleLower.includes(q)) score += 50;

    for (const term of terms) {
      if (titleLower.includes(term)) score += 25;
      if (keywordsLower.split(/\s+/).includes(term)) score += 30;
      else if (keywordsLower.includes(term)) score += 12;
      if (subtitleLower.includes(term)) score += 8;
    }

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.item);
}
