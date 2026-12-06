import React, { useState } from 'react';
import {
  Mail,
  Instagram,
  Facebook,
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  X,
  User,
} from 'lucide-react';
import { GuruItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, EASE_OUT_EXPO } from './MotionPrimitives';

interface GuruProps {
  items: GuruItem[];
  lang: 'id' | 'en';
  showHeadmaster?: boolean;
  headmasterName?: string;
  headmasterTitle?: string;
  headmasterSpeech?: string;
  headmasterPhoto?: string;
  schoolName?: string;
}

export default function Guru({
  items,
  lang,
  showHeadmaster = false,
  headmasterName,
  headmasterTitle,
  headmasterSpeech,
  headmasterPhoto,
  schoolName,
}: GuruProps) {
  const [showAll, setShowAll] = useState(false);
  const [isSpeechExpanded, setIsSpeechExpanded] = useState(false);
  const [selectedGuru, setSelectedGuru] = useState<GuruItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  // Prepare headmaster speech paragraphs
  const speechParagraphs = (headmasterSpeech || '')
    .split('\n\n')
    .map((p) => p.trim())
    .filter(Boolean);
  const previewParagraphs = speechParagraphs.slice(0, 2);
  const extraParagraphs = speechParagraphs.slice(2);
  const hasExtraSpeech = extraParagraphs.length > 0;

  // Build seamless marquee track (duplicate enough times so track width exceeds wide viewports)
  const repeatCount = items.length > 0 ? Math.max(2, Math.ceil(8 / items.length)) : 0;
  const halfTrack: GuruItem[] = [];
  for (let i = 0; i < repeatCount; i++) {
    halfTrack.push(...items);
  }
  const marqueeTrack = [...halfTrack, ...halfTrack];
  const marqueeDurationSec = Math.max(24, halfTrack.length * 4.2);

  return (
    <section
      id="guru"
      className="py-10 sm:py-14 lg:py-16 bg-brand-bg/40 dark:bg-slate-950/20 overflow-hidden"
    >
      <div className="site-container space-y-10 sm:space-y-12">
        {/* Optional Top Card: Sambutan Kepala Sekolah (Dashboard GTK style) */}
        {showHeadmaster && headmasterName && (
          <Reveal direction="up" distance={24} className="bg-white dark:bg-slate-900 border border-brand-primary/25 dark:border-slate-800 rounded-2xl p-5 sm:p-7 lg:p-8 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Headmaster Portrait */}
              <div className="md:col-span-4 lg:col-span-3 flex justify-center md:justify-start">
                <div className="w-full max-w-[260px] md:max-w-none aspect-[3/4] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60">
                  {headmasterPhoto && !failedImages['headmaster'] ? (
                    <img
                      src={headmasterPhoto}
                      alt={headmasterName}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError('headmaster')}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                      <User className="h-12 w-12 mb-2" />
                      <span className="text-xs font-medium">{headmasterName}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Speech Content */}
              <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-between space-y-4 min-w-0">
                <div className="space-y-1">
                  <span className="block text-xs sm:text-sm font-semibold text-brand-primary">
                    {lang === 'id' ? 'Sambutan' : 'Welcome Remarks'}
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-brand-navy dark:text-white tracking-tight leading-snug">
                    {lang === 'id' ? 'Kepala Sekolah' : 'Principal'}
                  </h2>
                </div>

                {speechParagraphs.length > 0 && (
                  <div className="space-y-3 text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal max-w-3xl">
                    {previewParagraphs.map((para, idx) => {
                      const isLastPreview = idx === previewParagraphs.length - 1;
                      return (
                        <p key={idx} className="whitespace-pre-line">
                          {isLastPreview && !isSpeechExpanded && hasExtraSpeech
                            ? `${para}...`
                            : para}
                        </p>
                      );
                    })}

                    {hasExtraSpeech && (
                      <>
                        <div
                          className={`grid transition-all duration-300 ease-out ${
                            isSpeechExpanded
                              ? 'grid-rows-[1fr] opacity-100'
                              : 'grid-rows-[0fr] opacity-0'
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="space-y-3 pt-1">
                              {extraParagraphs.map((para, idx) => (
                                <p key={idx} className="whitespace-pre-line">
                                  {para}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsSpeechExpanded((prev) => !prev)}
                          className="inline-block text-sm font-bold text-brand-primary hover:text-brand-orange underline underline-offset-4 transition-colors cursor-pointer pt-1"
                        >
                          {isSpeechExpanded
                            ? lang === 'id'
                              ? 'Tutup'
                              : 'Show less'
                            : lang === 'id'
                              ? 'Selengkapnya'
                              : 'Read more'}
                        </button>
                      </>
                    )}
                  </div>
                )}

                <div className="pt-2 space-y-0.5">
                  <p className="font-display font-bold text-sm sm:text-base text-brand-navy dark:text-white">
                    {headmasterName}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    {headmasterTitle || (schoolName ? `Kepala ${schoolName}` : '')}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Bottom Section: Pendidik dan Tenaga Kependidikan */}
        <div className="space-y-5 sm:space-y-6">
          {/* Header Row */}
          <Reveal className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1 min-w-0">
              <h2 className="font-display font-extrabold text-xl sm:text-2xl lg:text-[1.75rem] text-brand-navy dark:text-white tracking-tight leading-tight text-balance">
                {lang === 'id'
                  ? 'Pendidik dan Tenaga Kependidikan'
                  : 'Educators and Educational Staff'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums">
                {lang === 'id'
                  ? `${items.length} Guru & Tenaga Kependidikan Profesional`
                  : `${items.length} Professional Teachers & Staff`}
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
                    <ArrowLeft className="h-4 w-4 shrink-0" />
                    <span>{lang === 'id' ? 'Kembali' : 'Back'}</span>
                  </>
                ) : (
                  <>
                    <span>{lang === 'id' ? 'Selengkapnya' : 'View All'}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </>
                )}
              </button>
            </div>
          </Reveal>

          {/* Empty State */}
          {items.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {lang === 'id'
                ? 'Data pendidik dan tenaga kependidikan belum tersedia.'
                : 'No educator data available yet.'}
            </div>
          ) : !showAll ? (
            /* Running Carousel Mode */
            <Reveal direction="up" distance={18} delay={0.14} className="space-y-5">
              <div className="gtk-carousel-wrapper relative overflow-hidden py-1">
                {/* Subtle edge fade masks */}
                <div className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-brand-bg/90 dark:from-slate-950/90 to-transparent z-10" />
                <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-brand-bg/90 dark:from-slate-950/90 to-transparent z-10" />

                <div
                  className="animate-gtk-marquee"
                  style={{
                    animationDuration: `${marqueeDurationSec}s`,
                  }}
                >
                  {marqueeTrack.map((guru, index) => {
                    const imgKey = `carousel-${guru.id}-${index}`;
                    return (
                      <article
                        key={imgKey}
                        onClick={() => setSelectedGuru(guru)}
                        className="group mr-4 sm:mr-5 w-max min-w-[270px] sm:min-w-[300px] md:min-w-[330px] shrink-0 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:border-brand-primary/50 transition-all duration-300 cursor-pointer flex flex-col"
                      >
                        <div className="pt-4 sm:pt-5 px-5 flex justify-center">
                          <div className="w-[152px] sm:w-[168px] md:w-[180px] aspect-[2/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700/60 shadow-sm">
                            {guru.photo && !failedImages[guru.id] ? (
                              <img
                                src={guru.photo}
                                alt={guru.name}
                                referrerPolicy="no-referrer"
                                onError={() => handleImageError(guru.id)}
                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              />
                            ) : (
                              <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                                <User className="h-10 w-10 mb-2" />
                                <span className="text-xs font-medium">{guru.name}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="px-5 py-4 sm:px-6 sm:py-4 text-center flex-1 flex flex-col justify-center space-y-1">
                          <h3 className="font-display font-bold text-sm sm:text-[15px] text-slate-900 dark:text-white leading-snug group-hover:text-brand-primary transition-colors whitespace-nowrap">
                            {guru.name}
                          </h3>
                          <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-snug whitespace-nowrap">
                            {guru.role}
                          </p>
                          {guru.subject && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug whitespace-nowrap">
                              {guru.subject}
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-brand-primary/40 dark:border-slate-700 hover:bg-brand-primary hover:text-white hover:border-brand-primary text-brand-navy dark:text-white text-xs sm:text-sm font-bold shadow-sm transition-all duration-200 cursor-pointer"
                >
                  <span>
                    {lang === 'id'
                      ? 'Selengkapnya'
                      : 'View All'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </Reveal>
          ) : (
            /* Expanded Grid Mode: Show All Teachers & Staff */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {items.map((guru, idx) => (
                <Reveal
                  key={guru.id}
                  direction="up"
                  distance={18}
                  delay={Math.min(idx * 0.09, 0.45)}
                  immediate
                  className="flex"
                >
                <article
                  onClick={() => setSelectedGuru(guru)}
                  className="w-full group bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-primary/50 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    {guru.photo && !failedImages[guru.id] ? (
                      <img
                        src={guru.photo}
                        alt={guru.name}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(guru.id)}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-4 text-center">
                        <User className="h-10 w-10 mb-2" />
                        <span className="text-xs font-medium">{guru.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-2.5">
                    <div className="text-center space-y-1">
                      <h3 className="font-display font-bold text-sm sm:text-base text-brand-navy dark:text-white leading-snug group-hover:text-brand-primary transition-colors break-words">
                        {guru.name}
                      </h3>
                      <p className="text-xs font-semibold text-brand-orange leading-snug break-words">
                        {guru.role}
                      </p>
                      {guru.subject && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug break-words">
                          {guru.subject}
                        </p>
                      )}
                      {guru.nip && (
                        <p className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap overflow-hidden text-ellipsis pt-0.5">
                          NIP. {guru.nip}
                        </p>
                      )}
                    </div>

                    {(guru.socials?.instagram ||
                      guru.socials?.facebook ||
                      guru.socials?.email) && (
                      <div
                        className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {guru.socials?.instagram && (
                          <a
                            href={`https://instagram.com/${guru.socials.instagram}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
                            title="Instagram"
                          >
                            <Instagram className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {guru.socials?.facebook && (
                          <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
                            title="Facebook"
                          >
                            <Facebook className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {guru.socials?.email && (
                          <a
                            href={`mailto:${guru.socials.email}`}
                            className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
                            title="Email"
                          >
                            <Mail className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal when clicking any GTK card */}
      <AnimatePresence>
        {selectedGuru && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedGuru(null)}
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
              onClick={() => setSelectedGuru(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-950/65 hover:bg-slate-950 text-white transition-colors cursor-pointer"
              aria-label="Tutup profil"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="bg-slate-950 flex items-center justify-center p-3 sm:p-4 max-h-[50vh]">
              {selectedGuru.photo && !failedImages[selectedGuru.id] ? (
                <img
                  src={selectedGuru.photo}
                  alt={selectedGuru.name}
                  referrerPolicy="no-referrer"
                  onError={() => handleImageError(selectedGuru.id)}
                  className="max-h-[44vh] w-full object-contain rounded-xl"
                />
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-slate-400">
                  <User className="h-14 w-14 mb-2" />
                  <span className="text-xs">{selectedGuru.name}</span>
                </div>
              )}
            </div>

            <div className="p-5 sm:p-6 space-y-3 text-center">
              <h3 className="font-display font-bold text-lg sm:text-xl text-brand-navy dark:text-white leading-snug">
                {selectedGuru.name}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-brand-orange uppercase tracking-wide">
                {selectedGuru.role}
              </p>

              {selectedGuru.subject && (
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  <GraduationCap className="h-4 w-4 text-brand-primary shrink-0" />
                  <span>{selectedGuru.subject}</span>
                </div>
              )}

              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums break-all">
                NIP. {selectedGuru.nip || '-'}
              </p>

              {(selectedGuru.socials?.instagram ||
                selectedGuru.socials?.facebook ||
                selectedGuru.socials?.email) && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-3">
                  {selectedGuru.socials?.instagram && (
                    <a
                      href={`https://instagram.com/${selectedGuru.socials.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-brand-primary transition-colors"
                      title="Instagram"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  )}
                  {selectedGuru.socials?.facebook && (
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-brand-primary transition-colors"
                      title="Facebook"
                    >
                      <Facebook className="h-4 w-4" />
                    </a>
                  )}
                  {selectedGuru.socials?.email && (
                    <a
                      href={`mailto:${selectedGuru.socials.email}`}
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-brand-primary transition-colors"
                      title="Email"
                    >
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
}
