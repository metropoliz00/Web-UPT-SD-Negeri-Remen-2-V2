import React, { useState } from 'react';
import { PrestasiItem } from '../types';
import { Search, Trophy, Calendar, Award, ZoomIn, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, EASE_OUT_EXPO } from './MotionPrimitives';

interface PrestasiProps {
  items: PrestasiItem[];
  lang: 'id' | 'en';
  defaultCategory?: 'Semua' | 'Siswa' | 'Guru' | 'Sekolah';
}

export default function Prestasi({ items, lang, defaultCategory = 'Semua' }: PrestasiProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | 'Siswa' | 'Guru' | 'Sekolah'>(defaultCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxItem, setLightboxItem] = useState<PrestasiItem | null>(null);

  // Filtering Logic
  const filteredItems = items.filter((item) => {
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.achievement.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="prestasi" className="py-14 sm:py-16 lg:py-20 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="site-container">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full inline-block">
            {lang === 'id' ? 'Galeri Juara' : 'Hall of Fame'}
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.125rem] text-brand-navy dark:text-white tracking-tight leading-tight">
            {lang === 'id' ? 'Prestasi' : 'Achievements'}
          </h2>
          <div className="h-1 w-20 bg-brand-orange mx-auto rounded-full" />
        </Reveal>

        {/* Filters and Search Bar Row */}
        <Reveal delay={0.12} className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-slate-50 dark:bg-slate-900 rounded-2xl p-3.5 sm:p-4 border border-slate-200/70 dark:border-slate-800/80">
          {/* Category Tabs */}
          <div className="flex items-center space-x-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {(['Semua', 'Siswa', 'Guru', 'Sekolah'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/25'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:max-w-xs flex-shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari prestasi...' : 'Search achievements...'}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-orange"
            />
          </div>
        </Reveal>

        {/* Achievements Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
            {filteredItems.map((item, idx) => (
              <Reveal
                key={`${item.id}-${selectedCategory}`}
                direction="up"
                distance={18}
                delay={Math.min(idx * 0.11, 0.45)}
                immediate={searchQuery.length > 0 || selectedCategory !== defaultCategory}
                className="flex"
              >
              <div
                onClick={() => setLightboxItem(item)}
                className="w-full group relative bg-white/70 dark:bg-slate-900 border border-slate-200/70 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:bg-white dark:hover:bg-slate-900/95 transition-all duration-500 cursor-pointer flex flex-col sm:flex-row"
              >
                {/* Photo portion */}
                <div className="relative w-full sm:w-5/12 aspect-[16/10] sm:aspect-auto sm:min-h-[240px] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Category Pill Tag */}
                  <span className={`absolute top-3.5 left-3.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md text-white ${
                    item.category === 'Siswa' ? 'bg-brand-primary' : item.category === 'Guru' ? 'bg-emerald-500' : 'bg-brand-orange'
                  }`}>
                    {item.category}
                  </span>
                </div>

                {/* Info portion */}
                <div className="p-5 sm:p-6 sm:w-7/12 flex flex-col justify-between space-y-3 min-w-0">
                  <div className="space-y-2.5">
                    <div className="flex items-center space-x-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      <Calendar className="h-3.5 w-3.5 shrink-0" />
                      <span>{item.date}</span>
                    </div>

                    <h3 className="font-display font-bold text-base sm:text-[17px] text-brand-navy dark:text-white leading-snug group-hover:text-brand-orange transition-colors">
                      {item.title}
                    </h3>

                    <div className="inline-flex items-start sm:items-center space-x-1.5 text-xs font-bold text-brand-orange bg-brand-orange/10 px-2.5 py-1 rounded-md max-w-full">
                      <Trophy className="h-3.5 w-3.5 shrink-0 mt-0.5 sm:mt-0" />
                      <span className="break-words leading-snug">{item.achievement}</span>
                    </div>

                    <p className="text-[13px] sm:text-sm text-slate-600 dark:text-slate-300 font-normal line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-500 group-hover:text-brand-orange transition-all uppercase tracking-wider pt-2">
                    <ZoomIn className="h-4 w-4" />
                    <span>{lang === 'id' ? 'Perbesar Info' : 'Zoom Details'}</span>
                  </div>
                </div>
              </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {lang === 'id' ? 'Tidak ada prestasi yang sesuai kriteria.' : 'No achievements match your search criteria.'}
            </p>
          </div>
        )}
      </div>

      {/* Modern Lightbox Modal Container */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto"
            >
              {/* Close button */}
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 bg-slate-950/60 hover:bg-slate-950/90 text-white rounded-full p-2.5 text-sm font-bold z-30 transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Image Col */}
                <div className="md:col-span-6 relative bg-slate-100 dark:bg-slate-950 flex items-center justify-center p-3 sm:p-4">
                  <img
                    src={lightboxItem.image}
                    alt={lightboxItem.title}
                    className="max-h-[45vh] md:max-h-[75vh] w-full object-contain rounded-xl"
                  />
                  <span className={`absolute top-4 left-4 text-xs font-extrabold uppercase tracking-widest px-3 py-1 text-white rounded-md ${
                    lightboxItem.category === 'Siswa' ? 'bg-brand-primary' : lightboxItem.category === 'Guru' ? 'bg-emerald-500' : 'bg-brand-orange'
                  }`}>
                    {lightboxItem.category}
                  </span>
                </div>

                {/* Data Content Col */}
                <div className="md:col-span-6 p-5 sm:p-8 space-y-4 flex flex-col justify-center min-w-0">
                  <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <Calendar className="h-4 w-4 shrink-0" />
                    <span>{lightboxItem.date}</span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-800 dark:text-white leading-tight">
                    {lightboxItem.title}
                  </h3>

                  <div className="inline-flex items-start space-x-1.5 text-sm font-bold text-brand-orange bg-brand-orange/10 px-3 py-1.5 rounded-lg w-fit max-w-full">
                    <Trophy className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                    <span className="break-words leading-snug">{lightboxItem.achievement}</span>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-xs font-extrabold uppercase tracking-widest text-slate-400">Deskripsi Prestasi:</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                      {lightboxItem.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                      onClick={() => setLightboxItem(null)}
                      className="px-6 py-2.5 bg-brand-orange text-white font-semibold text-xs rounded-xl uppercase tracking-wider transition-all shadow-md hover:bg-brand-orange/90 w-full cursor-pointer"
                    >
                      {lang === 'id' ? 'Selesai' : 'Close'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
