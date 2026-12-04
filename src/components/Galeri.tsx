import React, { useState, useRef, useEffect } from 'react';
import { GaleriItem } from '../types';
import { Search, Image as ImageIcon, Filter, ZoomIn, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, EASE_OUT_EXPO } from './MotionPrimitives';

interface GaleriProps {
  items: GaleriItem[];
  lang: 'id' | 'en';
}

export default function Galeri({ items, lang }: GaleriProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | 'Kegiatan' | 'Prestasi' | 'Pembelajaran' | 'Sarana'>('Semua');
  const [activePhoto, setActivePhoto] = useState<GaleriItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Filter photos
  const filteredPhotos = items.filter((photo) => {
    return selectedCategory === 'Semua' || photo.category === selectedCategory;
  });

  // Reset scroll position and active slide index when category changes
  useEffect(() => {
    setActiveIndex(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, behavior: 'instant' as any });
    }
  }, [selectedCategory]);

  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const cardWidth = card.offsetWidth + 24; // card width + gap (gap-6 is 24px)
        const index = Math.round(container.scrollLeft / cardWidth);
        setActiveIndex(index);
      }
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const cardWidth = card.offsetWidth + 24; // card width + gap-6 (24px)
        const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
        container.scrollBy({
          left: scrollAmount,
          behavior: 'smooth'
        });
      }
    }
  };

  const scrollToSlide = (index: number) => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const card = container.firstElementChild as HTMLElement;
      if (card) {
        const cardWidth = card.offsetWidth + 24; // card width + gap-6 (24px)
        container.scrollTo({
          left: index * cardWidth,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section id="galeri" className="py-14 sm:py-16 lg:py-20 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="site-container">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full inline-block">
            {lang === 'id' ? 'Galeri Foto' : 'Media Gallery'}
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.125rem] text-brand-navy dark:text-white tracking-tight leading-tight text-balance">
            {lang === 'id' ? 'Dokumentasi Kegiatan Sekolah' : 'Take a Look inside Our School Activities'}
          </h2>
          <div className="h-1 w-20 bg-brand-orange mx-auto rounded-full" />
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
            {lang === 'id'
              ? 'Melihat keseharian belajar-mengajar, kebersamaan murid, dan ketersediaan sarana penunjang.'
              : 'Witnessing day-to-day teaching, student friendship, and modern teaching infrastructures.'
            }
          </p>
        </Reveal>

        {/* Category Tabs */}
        <Reveal delay={0.12} className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {(['Semua', 'Kegiatan', 'Prestasi', 'Pembelajaran', 'Sarana'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/20'
                  : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/70 dark:border-slate-800 hover:border-brand-orange'
              }`}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        {/* Photo Grid / Carousel depending on count */}
        {filteredPhotos.length > 2 ? (
          <Reveal direction="up" delay={0.16} className="relative group/carousel">
            {/* Carousel Container */}
            <div
              ref={scrollRef}
              onScroll={handleScroll}
              className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory scroll-smooth pb-6"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredPhotos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => setActivePhoto(photo)}
                  className="flex-shrink-0 w-[86%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/70 dark:border-slate-800/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-zoom-in flex flex-col"
                >
                  {/* Image container */}
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={photo.url}
                      alt={photo.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/20 transition-colors" />
                    <div className="absolute top-3.5 right-3.5 bg-white/90 dark:bg-slate-950/80 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ZoomIn className="h-4 w-4 text-brand-orange" />
                    </div>
                  </div>
                  
                  {/* Info section - Always visible labeling */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-brand-orange/10 dark:bg-brand-orange/25 text-brand-orange px-2.5 py-0.5 rounded-md">
                        {photo.category}
                      </span>
                      <h3 className="font-display font-bold text-[15px] sm:text-base text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors duration-300 line-clamp-2 leading-snug">
                        {photo.title}
                      </h3>
                    </div>
                    <div className="flex items-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pt-2.5 border-t border-slate-100 dark:border-slate-800/60">
                      <Eye className="h-3.5 w-3.5 mr-1.5 text-brand-orange" />
                      <span>{lang === 'id' ? 'Lihat Dokumentasi' : 'View Documentation'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Left Control Arrow */}
            <button
              onClick={() => scroll('left')}
              className="absolute left-3 top-1/2 -translate-y-1/2 -translate-x-4 group-hover/carousel:translate-x-0 opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 bg-white/95 dark:bg-slate-900/95 hover:bg-brand-orange hover:text-white dark:hover:bg-brand-orange text-slate-700 dark:text-slate-200 p-3 rounded-full shadow-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-orange z-10 hidden sm:flex items-center justify-center cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Right Control Arrow */}
            <button
              onClick={() => scroll('right')}
              className="absolute right-3 top-1/2 -translate-y-1/2 translate-x-4 group-hover/carousel:translate-x-0 opacity-0 group-hover/carousel:opacity-100 transition-all duration-300 bg-white/95 dark:bg-slate-900/95 hover:bg-brand-orange hover:text-white dark:hover:bg-brand-orange text-slate-700 dark:text-slate-200 p-3 rounded-full shadow-xl border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-orange z-10 hidden sm:flex items-center justify-center cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Indicator Dots */}
            <div className="flex justify-center items-center gap-2 mt-6">
              {filteredPhotos.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx 
                      ? 'w-6 bg-brand-orange' 
                      : 'w-2 bg-slate-200 dark:bg-slate-800 hover:bg-brand-orange/50'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Hint for Swipe */}
            <div className="text-center mt-3 text-slate-400 dark:text-slate-500 text-xs sm:hidden font-medium animate-pulse">
              {lang === 'id' ? '← Geser untuk melihat foto lain →' : '← Swipe to view more photos →'}
            </div>
          </Reveal>
        ) : (
          /* Normal grid layout for 2 or fewer photos */
          <Reveal direction="up" delay={0.14} immediate={selectedCategory !== 'Semua'} className="flex flex-wrap justify-center gap-6">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setActivePhoto(photo)}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200/70 dark:border-slate-800/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-zoom-in flex flex-col"
              >
                {/* Image container */}
                <div className="relative overflow-hidden aspect-video">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/20 transition-colors" />
                  <div className="absolute top-3.5 right-3.5 bg-white/90 dark:bg-slate-950/80 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ZoomIn className="h-4 w-4 text-brand-orange" />
                  </div>
                </div>
                
                {/* Info section - Always visible labeling */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider bg-brand-orange/10 dark:bg-brand-orange/25 text-brand-orange px-2.5 py-0.5 rounded-md">
                      {photo.category}
                    </span>
                    <h3 className="font-display font-bold text-[15px] sm:text-base text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors duration-300 line-clamp-2 leading-snug">
                      {photo.title}
                    </h3>
                  </div>
                  <div className="flex items-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider pt-2.5 border-t border-slate-100 dark:border-slate-800/60">
                    <Eye className="h-3.5 w-3.5 mr-1.5 text-brand-orange" />
                    <span>{lang === 'id' ? 'Lihat Dokumentasi' : 'View Documentation'}</span>
                  </div>
                </div>
              </div>
            ))}
          </Reveal>
        )}
      </div>

      {/* Lightbox zoom modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800"
            >
              {/* Close button */}
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-4 right-4 bg-slate-950/50 hover:bg-slate-950/85 text-white hover:text-brand-primary rounded-full p-2.5 text-sm font-bold z-10 transition-colors cursor-pointer"
              >
                ✕
              </button>
              <div className="bg-slate-950 flex items-center justify-center p-2 sm:p-4 max-h-[65vh] sm:max-h-[75vh]">
                <img
                  src={activePhoto.url}
                  alt={activePhoto.title}
                  className="max-h-[60vh] sm:max-h-[70vh] w-full object-contain mx-auto rounded-lg"
                />
              </div>
              
              {/* Description footer inside modal */}
              <div className="p-6 bg-slate-950/95 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded">
                    {activePhoto.category}
                  </span>
                  <h4 className="text-white font-display font-bold text-sm sm:text-base">{activePhoto.title}</h4>
                </div>
                <button
                  onClick={() => setActivePhoto(null)}
                  className="px-5 py-2.5 bg-brand-primary text-slate-950 text-xs font-bold rounded-xl tracking-wider uppercase transition-all cursor-pointer"
                >
                  {lang === 'id' ? 'Selesai' : 'Close'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
