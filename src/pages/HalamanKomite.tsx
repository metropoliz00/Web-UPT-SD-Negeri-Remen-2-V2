import React, { useState } from 'react';
import { SchoolContent, StrukturItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import EditSectionOverlay from '../components/EditSectionOverlay';
import * as Icons from 'lucide-react';
import DocumentTable from '../components/DocumentTable';
import NumberCounter from '../components/NumberCounter';
import PageWithSidebar from '../components/PageWithSidebar';
import { Reveal, StaggerGroup, StaggerItem, EASE_OUT_EXPO } from '../components/MotionPrimitives';

interface KomiteProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

const getIcon = (name: string) => {
  const IconComponent = (Icons as any)[name];
  return IconComponent ? (
    <IconComponent className="h-6 w-6 text-brand-primary" />
  ) : (
    <Icons.Users className="h-6 w-6 text-brand-primary" />
  );
};

export default function HalamanKomite({ content, lang }: KomiteProps) {
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [selectedMember, setSelectedMember] = useState<StrukturItem | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const komite = content.komite || {
    deskripsi:
      'Komite Sekolah UPT SD Negeri Remen 2 adalah lembaga mandiri yang beranggotakan perwakilan orang tua/wali murid, tokoh masyarakat, serta pakar/pemerhati pendidikan di Kecamatan Jenu. Berpedoman pada Permendikbud Nomor 75 Tahun 2016, Komite Sekolah berperan aktif memberikan pertimbangan kebijakan, dukungan sarana pendidikan, serta pengawasan transparansi layanan sekolah.',
    foto: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1200',
    periode: 'Masa Bakti 2024 - 2027',
    stats: [
      { label: 'Pengurus Aktif', value: '7 Orang' },
      { label: 'Rapat Pleno / Tahun', value: '4x / Tahun' },
      { label: 'Program Sinergi', value: '6 Program' },
      { label: 'Masa Bakti', value: '2024-2027' },
    ],
    peranFungsi: [
      {
        id: 'f_kom_1',
        nama: 'Pertimbangan Kebijakan',
        deskripsi:
          'Memberikan masukan dalam penyusunan RKAS, kurikulum operasional, dan program peningkatan mutu sekolah.',
        iconName: 'ShieldCheck',
      },
      {
        id: 'f_kom_2',
        nama: 'Dukungan Sarana & Mutu',
        deskripsi:
          'Mendorong partisipasi masyarakat dan mitra pendidikan dalam pengembangan fasilitas belajar siswa.',
        iconName: 'HandHeart',
      },
      {
        id: 'f_kom_3',
        nama: 'Pengawasan Transparansi',
        deskripsi:
          'Mengawal keterbukaan informasi publik, akuntabilitas anggaran, serta standar layanan sekolah ramah anak.',
        iconName: 'Eye',
      },
      {
        id: 'f_kom_4',
        nama: 'Penghubung Masyarakat',
        deskripsi:
          'Menjembatani komunikasi harmonis serta tindak lanjut aspirasi antara wali murid, warga Desa Remen, dan sekolah.',
        iconName: 'Users',
      },
    ],
    program: [
      {
        id: 'p_kom_1',
        nama: 'Musyawarah Pleno Wali Murid',
        deskripsi:
          'Pertemuan berkala evaluasi pembelajaran, penyampaian laporan program, dan penyerapan aspirasi orang tua.',
        jadwal: 'Setiap Awal Semester',
      },
      {
        id: 'p_kom_2',
        nama: 'Gotong Royong Adiwiyata & Sarpras',
        deskripsi:
          'Kerja bakti bersama pemeliharaan taman TOGA, penghijauan halaman, dan peremajaan ruang kelas nyaman.',
        jadwal: 'Triwulan Berkala',
      },
      {
        id: 'p_kom_3',
        nama: 'Apresiasi Prestasi & Gelar Karya',
        deskripsi:
          'Dukungan kegiatan lomba akademik/non-akademik, kepramukaan, dan gelar karya P5 siswa.',
        jadwal: 'Tahunan & Insidental',
      },
    ],
  };

  const pengurusList: StrukturItem[] = [...(content.strukturKomite || [])].sort(
    (a, b) => (a.order || 99) - (b.order || 99)
  );

  // Build seamless marquee track matching GTK carousel
  const repeatCount = pengurusList.length > 0 ? Math.max(2, Math.ceil(8 / pengurusList.length)) : 0;
  const halfTrack: StrukturItem[] = [];
  for (let i = 0; i < repeatCount; i++) {
    halfTrack.push(...pengurusList);
  }
  const marqueeTrack = [...halfTrack, ...halfTrack];
  const marqueeDurationSec = Math.max(24, halfTrack.length * 4.2);

  const chartUrl =
    content.strukturKomiteImageUrl ||
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200';

  const handlePhotoError = (id: string) => {
    setFailedPhotos((prev) => ({ ...prev, [id]: true }));
  };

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
          <EditSectionOverlay section="komite" />

          {/* Hero Section */}
          <Reveal immediate className="text-center mb-10 lg:mb-12">
            <span className="px-4 py-1.5 bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary rounded-lg text-xs font-bold uppercase tracking-widest inline-block mb-3">
              {lang === 'id' ? 'Mitra Sekolah & Masyarakat' : 'School & Community Partner'}
            </span>
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-brand-navy dark:text-white tracking-tight uppercase leading-tight mb-3">
              {lang === 'id' ? 'Komite Sekolah' : 'School Committee'}
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
              {lang === 'id'
                ? 'Bersinergi bersama orang tua, tokoh masyarakat, dan pihak sekolah mewujudkan pendidikan dasar yang bermutu, transparan, dan berkarakter di UPT SD Negeri Remen 2.'
                : 'Partnering with parents and the local community to foster transparent, high-quality basic education at UPT SD Negeri Remen 2.'}
            </p>
          </Reveal>

          {/* Main Overview Card */}
          <Reveal immediate delay={0.14} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-100 dark:border-slate-700/60 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Image */}
              <div className="lg:col-span-5 aspect-[16/10] sm:aspect-video lg:aspect-auto lg:h-full lg:min-h-[340px] relative">
                <img
                  src={komite.foto}
                  alt="Komite Sekolah UPT SD Negeri Remen 2"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                {komite.periode && (
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 rounded-lg bg-white/95 dark:bg-slate-900/90 text-brand-navy dark:text-white text-xs font-bold shadow-sm">
                      {komite.periode}
                    </span>
                  </div>
                )}
              </div>

              {/* Right Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-950 dark:text-white mb-3">
                    {lang === 'id' ? 'Tentang Komite Sekolah' : 'About the School Committee'}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal whitespace-pre-line">
                    {komite.deskripsi}
                  </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 pt-4 border-t border-slate-100 dark:border-slate-700">
                  {(komite.stats || []).map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100/60 dark:border-slate-700/40 min-w-0"
                    >
                      <span className="block text-base sm:text-xl font-extrabold text-brand-primary tracking-tight tabular-nums break-words">
                        <NumberCounter value={stat.value} />
                      </span>
                      <span className="block text-[10px] sm:text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1 break-words">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Struktur Organisasi Komite Section */}
          <div className="mb-14 space-y-8">
            <Reveal className="text-center">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
                {lang === 'id'
                  ? 'Struktur Organisasi Komite Sekolah'
                  : 'School Committee Organization Structure'}
              </h2>
              <div className="h-1 w-16 bg-brand-orange rounded-full mx-auto mt-3" />
            </Reveal>

            {/* Bagan Struktur Image Card */}
            <Reveal delay={0.12} className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-5 sm:p-6 border border-slate-100 dark:border-slate-700/60">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100 dark:border-slate-700">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                    {lang === 'id'
                      ? 'Bagan Struktur Kepengurusan Komite'
                      : 'Committee Organization Chart'}
                  </h3>
                  {komite.periode && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {komite.periode} · {content.schoolName}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsZoomOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-brand-primary/15 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Icons.ZoomIn className="h-4 w-4 text-brand-primary" />
                    <span>{lang === 'id' ? 'Perbesar' : 'Zoom'}</span>
                  </button>
                  <a
                    href={chartUrl}
                    target="_blank"
                    rel="noreferrer"
                    download="struktur_komite_sekolah.jpg"
                    className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-brand-orange/15 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
                  >
                    <Icons.Download className="h-4 w-4 text-brand-orange" />
                    <span className="hidden sm:inline">{lang === 'id' ? 'Unduh' : 'Download'}</span>
                  </a>
                </div>
              </div>

              <div
                onClick={() => setIsZoomOpen(true)}
                className="relative rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 cursor-zoom-in group"
              >
                <img
                  src={chartUrl}
                  alt="Bagan Struktur Komite Sekolah"
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[520px] object-contain mx-auto transition-transform duration-300 group-hover:scale-[1.01]"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200';
                  }}
                />
              </div>
            </Reveal>

            {/* Daftar Pengurus & Anggota Komite */}
            {pengurusList.length > 0 && (
              <div className="space-y-5 sm:space-y-6">
                <Reveal className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-brand-navy dark:text-white">
                      {lang === 'id'
                        ? 'Susunan Pengurus & Anggota Komite'
                        : 'Committee Board & Members'}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                      {pengurusList.length}{' '}
                      {lang === 'id' ? 'Pengurus & Anggota Komite' : 'Committee Members'}
                    </p>
                  </div>

                  <div className="flex items-center shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy dark:text-brand-primary hover:text-brand-orange underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap py-2 px-1"
                    >
                      {showAll ? (
                        <>
                          <Icons.ArrowLeft className="h-4 w-4 shrink-0" />
                          <span>{lang === 'id' ? 'Kembali' : 'Back'}</span>
                        </>
                      ) : (
                        <>
                          <span>{lang === 'id' ? 'Selengkapnya' : 'View All'}</span>
                          <Icons.ArrowRight className="h-4 w-4 shrink-0" />
                        </>
                      )}
                    </button>
                  </div>
                </Reveal>

                {!showAll ? (
                  /* Running Carousel Mode (matching GTK style) */
                  <Reveal direction="up" distance={18} delay={0.14} className="space-y-5">
                    <div className="gtk-carousel-wrapper relative overflow-hidden py-1">
                      <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-slate-50/90 dark:from-slate-900/90 to-transparent z-10" />
                      <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-slate-50/90 dark:from-slate-900/90 to-transparent z-10" />

                      <div
                        className="animate-gtk-marquee"
                        style={{
                          animationDuration: `${marqueeDurationSec}s`,
                        }}
                      >
                        {marqueeTrack.map((member, index) => {
                          const imgKey = `komite-carousel-${member.id}-${index}`;
                          return (
                            <article
                              key={imgKey}
                              onClick={() => setSelectedMember(member)}
                              className="group mr-4 sm:mr-5 w-max min-w-[270px] sm:min-w-[300px] md:min-w-[330px] shrink-0 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/70 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-brand-primary/50 transition-all duration-300 cursor-pointer flex flex-col"
                            >
                              <div className="pt-4 sm:pt-5 px-5 flex justify-center">
                                <div className="w-[152px] sm:w-[168px] md:w-[180px] aspect-[2/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-700 border border-slate-200/70 dark:border-slate-600/50 shadow-sm">
                                  {member.photo && !failedPhotos[member.id] ? (
                                    <img
                                      src={member.photo}
                                      alt={member.name}
                                      referrerPolicy="no-referrer"
                                      onError={() => handlePhotoError(member.id)}
                                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                                      <Icons.User className="h-10 w-10 mb-2" />
                                      <span className="text-xs font-medium">{member.name}</span>
                                    </div>
                                  )}
                                </div>
                              </div>

                              <div className="px-5 py-4 sm:px-6 sm:py-4 text-center flex-1 flex flex-col justify-center space-y-1">
                                <h4 className="font-display font-bold text-sm sm:text-[15px] text-slate-900 dark:text-white leading-snug group-hover:text-brand-primary transition-colors whitespace-nowrap">
                                  {member.name}
                                </h4>
                                <p className="text-xs font-semibold text-brand-orange leading-snug whitespace-nowrap">
                                  {member.role}
                                </p>
                                {member.tugasTambahan && member.tugasTambahan !== '-' && (
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug whitespace-nowrap">
                                    {member.tugasTambahan}
                                  </p>
                                )}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAll(true)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-brand-primary/40 dark:border-slate-700 hover:bg-brand-primary hover:text-white hover:border-brand-primary text-brand-navy dark:text-white text-xs sm:text-sm font-bold shadow-sm transition-all duration-200 cursor-pointer"
                      >
                        <span>{lang === 'id' ? 'Selengkapnya' : 'View All'}</span>
                        <Icons.ArrowRight className="h-4 w-4 shrink-0" />
                      </button>
                    </div>
                  </Reveal>
                ) : (
                  /* Expanded Grid Mode */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                    {pengurusList.map((member, idx) => (
                      <Reveal
                        key={member.id}
                        direction="up"
                        distance={18}
                        delay={Math.min(idx * 0.09, 0.45)}
                        immediate
                        className="flex"
                      >
                        <article
                          onClick={() => setSelectedMember(member)}
                          className="w-full group bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/70 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-primary/50 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                        >
                          <div className="pt-5 px-5 flex justify-center">
                            <div className="w-[160px] sm:w-[176px] aspect-[2/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-700 border border-slate-200/70 dark:border-slate-600/50 shadow-sm">
                              {member.photo && !failedPhotos[member.id] ? (
                                <img
                                  src={member.photo}
                                  alt={member.name}
                                  referrerPolicy="no-referrer"
                                  onError={() => handlePhotoError(member.id)}
                                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                />
                              ) : (
                                <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                                  <Icons.User className="h-10 w-10 mb-2" />
                                  <span className="text-xs font-medium">{member.name}</span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-center text-center space-y-1">
                            <h4 className="font-display font-bold text-sm sm:text-base text-brand-navy dark:text-white leading-snug group-hover:text-brand-primary transition-colors break-words">
                              {member.name}
                            </h4>
                            <p className="text-xs font-semibold text-brand-orange leading-snug break-words">
                              {member.role}
                            </p>
                            {member.tugasTambahan && member.tugasTambahan !== '-' && (
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug break-words">
                                {member.tugasTambahan}
                              </p>
                            )}
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Peran & Fungsi Section */}
          <div className="mb-14">
            <Reveal className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
                {lang === 'id' ? 'Peran & Fungsi Komite' : 'Committee Roles & Functions'}
              </h2>
              <div className="h-1 w-16 bg-brand-primary rounded-full mx-auto mt-3" />
            </Reveal>

            <StaggerGroup stagger={0.11} className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {(komite.peranFungsi || []).map((f) => (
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
                {lang === 'id' ? 'Program Kerja & Kolaborasi' : 'Work Programs & Collaboration'}
              </h2>
              <div className="h-1 w-16 bg-brand-orange rounded-full mx-auto mt-3" />
            </Reveal>

            <StaggerGroup stagger={0.11} className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
              {(komite.program || []).map((p, idx) => (
                <StaggerItem key={p.id} className="flex">
                  <div className="w-full relative p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="absolute top-6 right-6 text-4xl font-black text-brand-primary/10 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange rounded-lg text-[11px] font-bold uppercase tracking-wider block w-fit mb-4">
                        {p.jadwal}
                      </span>
                      <h4 className="text-lg font-bold text-slate-950 dark:text-white mb-2">{p.nama}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                        {p.deskripsi}
                      </p>
                    </div>
                    <div className="border-t border-slate-100 dark:border-slate-700/40 pt-4 flex items-center text-xs font-bold text-brand-primary">
                      <Icons.Handshake className="h-4 w-4 mr-2" />
                      <span>{lang === 'id' ? 'Sinergi Sekolah & Wali Murid' : 'School & Parent Synergy'}</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          <DocumentTable
            dokumen={komite.dokumen}
            title={lang === 'id' ? 'Dokumen Komite Sekolah' : 'School Committee Documents'}
          />
        </div>
      </PageWithSidebar>

      {/* Lightbox Zoom Modal for Organization Chart */}
      <AnimatePresence>
        {isZoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6"
            onClick={() => setIsZoomOpen(false)}
          >
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10 text-white">
              <span className="text-xs sm:text-sm font-bold bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 uppercase tracking-widest">
                {lang === 'id' ? 'Struktur Komite Sekolah' : 'School Committee Structure'}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                className="h-10 w-10 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer border border-white/10"
              >
                <Icons.X className="h-5 w-5" />
              </button>
            </div>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-6xl max-h-[85vh] w-full h-full flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={chartUrl}
                alt="Struktur Komite Sekolah"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl border border-white/10"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Detail Modal when clicking any Komite member card */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-950/65 hover:bg-slate-950 text-white transition-colors cursor-pointer"
                aria-label="Tutup profil"
              >
                <Icons.X className="h-4 w-4" />
              </button>

              <div className="bg-slate-950 flex items-center justify-center p-4 sm:p-5">
                {selectedMember.photo && !failedPhotos[selectedMember.id] ? (
                  <img
                    src={selectedMember.photo}
                    alt={selectedMember.name}
                    referrerPolicy="no-referrer"
                    onError={() => handlePhotoError(selectedMember.id)}
                    className="max-h-[44vh] w-full object-contain rounded-xl"
                  />
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-slate-400">
                    <Icons.User className="h-14 w-14 mb-2" />
                    <span className="text-xs">{selectedMember.name}</span>
                  </div>
                )}
              </div>

              <div className="p-5 sm:p-6 space-y-2.5 text-center">
                <h3 className="font-display font-bold text-lg sm:text-xl text-brand-navy dark:text-white leading-snug">
                  {selectedMember.name}
                </h3>
                <p className="text-xs sm:text-sm font-bold text-brand-orange uppercase tracking-wide">
                  {selectedMember.role}
                </p>
                {selectedMember.tugasTambahan && selectedMember.tugasTambahan !== '-' && (
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    {selectedMember.tugasTambahan}
                  </p>
                )}
                {selectedMember.nip && selectedMember.nip !== '-' && (
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums break-all">
                    NIP. {selectedMember.nip}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
