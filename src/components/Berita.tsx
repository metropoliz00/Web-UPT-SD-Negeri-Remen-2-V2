import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BeritaItem } from '../types';
import { Calendar, Search, ArrowRight, User, Tag, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, EASE_OUT_EXPO } from './MotionPrimitives';

interface BeritaProps {
  items: BeritaItem[];
  lang: 'id' | 'en';
}

function renderArticleLead(
  text: string,
  boldClassName = 'font-bold text-slate-900 dark:text-white'
) {
  const trimmed = (text || '').trim();
  if (!trimmed) return null;

  // 1. Journalistic dateline prefix (e.g. "Tuban, Berita Sekolah - ..." or "Jenu, Tuban — ...")
  const datelineMatch = trimmed.match(/^([^.!?\n]{2,65}?\s[-–—]\s+)([\s\S]+)$/);
  if (datelineMatch) {
    return (
      <>
        <strong className={boldClassName}>{datelineMatch[1]}</strong>
        {datelineMatch[2]}
      </>
    );
  }

  // 2. Colon prefix (e.g. "Pengumuman: ...")
  const colonMatch = trimmed.match(/^([^.!?\n]{2,50}?:\s+)([\s\S]+)$/);
  if (colonMatch) {
    return (
      <>
        <strong className={boldClassName}>{colonMatch[1]}</strong>
        {colonMatch[2]}
      </>
    );
  }

  // 3. Opening lead phrase (first 2-4 words cleanly)
  const matches = [...trimmed.matchAll(/\S+/g)];
  if (matches.length <= 3) {
    return <strong className={boldClassName}>{trimmed}</strong>;
  }

  const connectors = new Set([
    'dan',
    'atau',
    'di',
    'ke',
    'dari',
    'yang',
    'untuk',
    'dengan',
    'antara',
    'pada',
    'dalam',
    'sebagai',
    'serta',
  ]);

  let leadCount = 3;
  const thirdWord = matches[2][0].toLowerCase().replace(/[.,;:!?]/g, '');
  const fourthWord = matches[3]?.[0] || '';
  if (connectors.has(thirdWord)) {
    leadCount = 2;
  } else if (
    matches.length > 4 &&
    /^[A-Z]/.test(fourthWord) &&
    !connectors.has(fourthWord.toLowerCase().replace(/[.,;:!?]/g, ''))
  ) {
    leadCount = 4;
  }

  const lastToken = matches[leadCount - 1];
  const splitIndex = (lastToken.index ?? 0) + lastToken[0].length;

  return (
    <>
      <strong className={boldClassName}>{trimmed.slice(0, splitIndex)}</strong>
      {trimmed.slice(splitIndex)}
    </>
  );
}

export default function Berita({ items, lang }: BeritaProps) {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeArticle, setActiveArticle] = useState<BeritaItem | null>(null);
  const [imageOrientations, setImageOrientations] = useState<Record<string, 'portrait' | 'landscape'>>({});

  const handleImageLoad = (id: string, e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.naturalWidth || !img.naturalHeight) return;
    const orientation: 'portrait' | 'landscape' =
      img.naturalHeight > img.naturalWidth ? 'portrait' : 'landscape';
    setImageOrientations((prev) =>
      prev[id] === orientation ? prev : { ...prev, [id]: orientation }
    );
  };

  useEffect(() => {
    const state = location.state as { category?: string; articleId?: string } | null;
    if (!state) return;
    if (state.category) {
      setSelectedCategory(state.category);
      setCurrentPage(1);
    }
    if (state.articleId) {
      const target = items.find((item) => item.id === state.articleId);
      if (target) {
        setActiveArticle(target);
      }
    }
  }, [location.state, items]);

  const ITEMS_PER_PAGE = 3;

  // Extract unique categories
  const categories = ['Semua', ...Array.from(new Set(items.map((i) => i.category)))];

  // Filter logic
  const filteredBerita = items.filter((berita) => {
    const matchesCategory = selectedCategory === 'Semua' || berita.category === selectedCategory;
    const matchesSearch = berita.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          berita.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          berita.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredBerita.length / ITEMS_PER_PAGE) || 1;
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentItems = filteredBerita.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <section id="berita" className="py-14 sm:py-16 lg:py-20 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="site-container">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full inline-block">
            {lang === 'id' ? 'Kabar Sekolah' : 'News & Blog'}
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.125rem] text-brand-navy dark:text-white tracking-tight leading-tight text-balance">
            {lang === 'id' ? 'Berita & Pengumuman Terbaru Kami' : 'Latest News & Official Announcements'}
          </h2>
          <div className="h-1 w-20 bg-brand-primary mx-auto rounded-full" />
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
            {lang === 'id'
              ? 'Ikuti perkembangan kegiatan belajar, peluncuran prasarana, serta pencapaian prestasi terhangat.'
              : 'Keep up with learning activities, campus launches, and local achievement highlights.'
            }
          </p>
        </Reveal>

        {/* Filter Toolbar */}
        <Reveal delay={0.12} className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-8 items-center">
          
          {/* Main Filter Tab list */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-brand-primary text-slate-950 shadow-md shadow-brand-primary/20'
                      : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800 hover:border-brand-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Search */}
          <div className="lg:col-span-4 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={lang === 'id' ? 'Cari artikel berita...' : 'Search news articles...'}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-primary"
            />
          </div>
        </Reveal>

        {/* News Grid Column Cards */}
        {currentItems.length > 0 ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-start">
              {currentItems.map((article, idx) => {
                const isPortrait = imageOrientations[article.id] === 'portrait';
                return (
                <Reveal
                  key={`${article.id}-${selectedCategory}-${currentPage}`}
                  direction="up"
                  distance={20}
                  delay={Math.min(idx * 0.12, 0.4)}
                  immediate={searchQuery.length > 0 || selectedCategory !== 'Semua' || currentPage > 1}
                  className="flex"
                >
                  <div
                    className="w-full group bg-slate-50/80 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
                  >
                    {/* Thumbnail header - adapts to portrait or landscape */}
                    <div
                      className={`relative overflow-hidden bg-slate-100 dark:bg-slate-800/80 ${
                        isPortrait
                          ? 'flex items-center justify-center'
                          : 'aspect-video w-full'
                      }`}
                    >
                      <img
                        key={article.thumbnail}
                        src={article.thumbnail}
                        alt={article.title}
                        onLoad={(e) => handleImageLoad(article.id, e)}
                        className={
                          isPortrait
                            ? 'w-full h-auto max-h-[440px] object-contain group-hover:scale-[1.02] transition-transform duration-700'
                            : 'w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700'
                        }
                      />
                      <span className="absolute top-3.5 left-3.5 bg-brand-primary text-slate-950 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                        {article.category}
                      </span>
                    </div>

                    {/* Body Content */}
                    <div className="p-5 sm:p-6 flex-grow flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>{article.date}</span>
                          <span className="mx-1">•</span>
                          <User className="h-3.5 w-3.5" />
                          <span>Admin</span>
                        </div>

                        <h3 className="font-display font-bold text-base sm:text-[17px] text-slate-800 dark:text-white leading-snug group-hover:text-brand-primary transition-colors line-clamp-2">
                          {article.title}
                        </h3>

                        <p className="text-[13px] sm:text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed line-clamp-3 text-justify">
                          {renderArticleLead(article.summary, 'font-bold text-slate-800 dark:text-white')}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-slate-200/70 dark:border-slate-800 flex justify-between items-center">
                        <button
                          onClick={() => setActiveArticle(article)}
                          className="text-xs font-bold uppercase tracking-wider text-brand-primary group-hover:text-brand-orange transition-colors flex items-center space-x-1 cursor-pointer"
                        >
                          <span>{lang === 'id' ? 'Baca Selengkapnya' : 'Read Full Story'}</span>
                          <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                </Reveal>
                );
              })}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 pt-6">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-brand-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                </button>
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePageChange(idx + 1)}
                    className={`h-10 w-10 font-bold text-xs rounded-2xl transition-all ${
                      currentPage === idx + 1
                        ? 'bg-brand-primary text-slate-950 shadow-md shadow-brand-primary/20'
                        : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:border-brand-primary border border-transparent'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 hover:border-brand-primary disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {lang === 'id' ? 'Tidak ada berita yang cocok.' : 'No matching news updates found.'}
            </p>
          </div>
        )}
      </div>

      {/* Article Detail Full Reader Modal */}
      <AnimatePresence>
        {activeArticle && (() => {
          const isModalPortrait = imageOrientations[activeArticle.id] === 'portrait';
          return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.34 }}
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setActiveArticle(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.46, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 max-h-[90vh] overflow-y-auto ${
                isModalPortrait ? 'max-w-4xl' : 'max-w-3xl'
              }`}
            >
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 bg-slate-950/65 hover:bg-slate-950 text-white hover:text-brand-primary rounded-full p-2.5 text-sm font-bold z-20 transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className={isModalPortrait ? 'grid grid-cols-1 md:grid-cols-12' : ''}>
                {/* Thumbnail banner - adapts to portrait or landscape */}
                <div
                  className={
                    isModalPortrait
                      ? 'md:col-span-5 relative bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-4 sm:p-5'
                      : 'relative bg-slate-950 flex items-center justify-center p-2 sm:p-4'
                  }
                >
                  <img
                    key={activeArticle.thumbnail}
                    src={activeArticle.thumbnail}
                    alt={activeArticle.title}
                    onLoad={(e) => handleImageLoad(activeArticle.id, e)}
                    className={
                      isModalPortrait
                        ? 'w-auto max-w-full max-h-[60vh] md:max-h-[75vh] object-contain rounded-xl shadow-md'
                        : 'w-full max-h-[48vh] sm:max-h-[55vh] object-contain rounded-xl'
                    }
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-primary text-slate-950 text-xs font-extrabold px-3 py-1.5 rounded-md uppercase tracking-widest shadow">
                      {activeArticle.category}
                    </span>
                  </div>
                </div>

                {/* Read Content */}
                <div
                  className={`p-5 sm:p-8 space-y-5 ${
                    isModalPortrait ? 'md:col-span-7 flex flex-col justify-between' : ''
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-4 tabular-nums pr-8">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        <span>{activeArticle.date}</span>
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-4 w-4" />
                        <span>Ditulis oleh: Administrator</span>
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-slate-800 dark:text-white leading-tight">
                      {activeArticle.title}
                    </h3>

                    {/* News Body Paragraphs */}
                    <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                      {(activeArticle.content || '')
                        .split(/\n\s*\n|\n/)
                        .map((p) => p.trim())
                        .filter(Boolean)
                        .map((paragraph, idx) => (
                          <p key={idx} className="text-justify">
                            {idx === 0 ? renderArticleLead(paragraph) : paragraph}
                          </p>
                        ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setActiveArticle(null)}
                      className="px-6 py-2.5 bg-brand-primary text-white font-semibold text-xs rounded-xl uppercase tracking-wider transition-all cursor-pointer"
                    >
                      {lang === 'id' ? 'Selesai Membaca' : 'Close Reader'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}
