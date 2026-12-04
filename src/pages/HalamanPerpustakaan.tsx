import React from 'react';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import EditSectionOverlay from '../components/EditSectionOverlay';
import * as Icons from 'lucide-react';
import DocumentTable from '../components/DocumentTable';
import NumberCounter from '../components/NumberCounter';
import PageWithSidebar from '../components/PageWithSidebar';
import DigitalBookshelf from '../components/DigitalBookshelf';
import { defaultDigitalBooks } from '../data/defaultBooks';
import { Reveal, StaggerGroup, StaggerItem, EASE_OUT_EXPO } from '../components/MotionPrimitives';

interface PerpustakaanProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

const getIcon = (name: string) => {
  const IconComponent = (Icons as any)[name];
  return IconComponent ? <IconComponent className="h-6 w-6 text-brand-primary" /> : <Icons.BookOpen className="h-6 w-6 text-brand-primary" />;
};

export default function HalamanPerpustakaan({ content, lang }: PerpustakaanProps) {
  const rawLibrary = content.perpustakaan || {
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
    ]
  };

  const library = {
    ...rawLibrary,
    deskripsi: (rawLibrary.deskripsi || '').replace(/Widya Pustaka/gi, 'Remda Pustaka'),
  };

  const libraryDocuments = (content.perpustakaan?.dokumen || []).map((doc) => ({
    ...doc,
    title: doc.title.replace(/Widya Pustaka/gi, 'Remda Pustaka'),
  }));

  const booksCollection =
    content.perpustakaan?.koleksiBuku && content.perpustakaan.koleksiBuku.length > 0
      ? content.perpustakaan.koleksiBuku
      : defaultDigitalBooks;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20 pb-8 min-h-screen bg-slate-50 dark:bg-slate-900"
    >
      <PageWithSidebar lang={lang}>
        <div className="relative">
          <EditSectionOverlay section="perpustakaan" />

        {/* Hero Section */}
        <Reveal immediate className="text-center mb-10 lg:mb-12">
          <span className="px-4 py-1.5 bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary rounded-full text-xs font-bold uppercase tracking-widest inline-block mb-3">
            {lang === 'id' ? 'Fasilitas Literasi' : 'Literacy Facilities'}
          </span>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-navy dark:text-white tracking-tight uppercase leading-tight mb-3">
            {lang === 'id' ? 'Perpustakaan Remda Pustaka' : 'Remda Pustaka Library'}
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {lang === 'id' 
              ? 'Menumbuhkan budaya membaca dan eksplorasi ilmu pengetahuan tanpa batas melalui ekosistem literasi fisik dan digital.' 
              : 'Fostering a culture of reading and boundless scientific exploration through physical and digital literacy ecosystems.'}
          </p>
        </Reveal>

        {/* Main Content Card */}
        <Reveal immediate delay={0.14} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700/60 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image */}
            <div className="lg:col-span-5 aspect-[16/10] sm:aspect-video lg:aspect-auto lg:h-full lg:min-h-[340px] relative">
              <img 
                src={library.foto} 
                alt="Perpustakaan" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent"></div>
            </div>

            {/* Right Details */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-950 dark:text-white mb-3">
                  {lang === 'id' ? 'Tentang Remda Pustaka' : 'About Remda Pustaka'}
                </h3>
                <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {library.deskripsi}
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 pt-4 border-t border-slate-100 dark:border-slate-700">
                {library.stats.map((stat, idx) => (
                  <div key={idx} className="p-3.5 sm:p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100/60 dark:border-slate-700/40 min-w-0">
                    <span className="block text-lg sm:text-2xl font-extrabold text-brand-primary tracking-tight tabular-nums break-words">
                      <NumberCounter value={stat.value} />
                    </span>
                    <span className="block text-[10px] sm:text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1 break-words">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Digital Bookshelf Section (Rak Buku & Flipbook Reader) */}
        <DigitalBookshelf books={booksCollection} lang={lang} />

        {/* Perpustakaan Structure Section */}
        <Reveal className="mb-14">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
              {lang === 'id' ? 'Struktur Organisasi Perpustakaan' : 'Library Organization Structure'}
            </h2>
            <div className="h-1 w-16 bg-brand-primary rounded-full mx-auto mt-3"></div>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-5 sm:p-6 border border-slate-100 dark:border-slate-700/60">
             <img 
              src={content.strukturPerpustakaanImageUrl || 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200'}
              alt="Struktur Perpustakaan"
              className="w-full rounded-xl object-contain"
              referrerPolicy="no-referrer"
             />
          </div>
        </Reveal>

        {/* Facilities Section */}
        <div className="mb-14">
          <Reveal className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
              {lang === 'id' ? 'Fasilitas & Sarana' : 'Facilities & Resources'}
            </h2>
            <div className="h-1 w-16 bg-brand-primary rounded-full mx-auto mt-3"></div>
          </Reveal>

          <StaggerGroup stagger={0.11} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
            {library.fasilitas.map((f) => (
              <StaggerItem key={f.id} className="flex">
                <div className="w-full p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-all">
                  <div className="p-3 bg-brand-primary/10 dark:bg-brand-primary/20 rounded-xl w-fit mb-4">
                    {getIcon(f.iconName)}
                  </div>
                  <h4 className="text-base font-bold text-slate-950 dark:text-white mb-2">{f.nama}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.deskripsi}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Programs / Agenda Section */}
        <div>
          <Reveal className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
              {lang === 'id' ? 'Program Kerja & Kegiatan' : 'Work Programs & Activities'}
            </h2>
            <div className="h-1 w-16 bg-brand-primary rounded-full mx-auto mt-3"></div>
          </Reveal>

          <StaggerGroup stagger={0.11} className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            {library.program.map((p, idx) => (
              <StaggerItem key={p.id} className="flex">
                <div className="w-full relative p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
                  <div>
                    <span className="absolute top-6 right-6 text-4xl font-black text-brand-primary/10 tabular-nums">0{idx + 1}</span>
                    <span className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange rounded-lg text-[11px] font-bold uppercase tracking-wider block w-fit mb-4">
                      {p.jadwal}
                    </span>
                    <h4 className="text-lg font-bold text-slate-950 dark:text-white mb-2">{p.nama}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{p.deskripsi}</p>
                  </div>
                  <div className="border-t border-slate-100 dark:border-slate-700/40 pt-4 flex items-center text-xs font-bold text-brand-primary">
                    <Icons.Calendar className="h-4 w-4 mr-2" />
                    <span>{lang === 'id' ? 'Terjadwal rutin' : 'Regularly scheduled'}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        <DocumentTable dokumen={libraryDocuments} title={lang === 'id' ? 'Dokumen Perpustakaan' : 'Library Documents'} />
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
