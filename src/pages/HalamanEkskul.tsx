import React from 'react';
import Ekstrakurikuler from '../components/Ekstrakurikuler';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import EditSectionOverlay from '../components/EditSectionOverlay';
import PageWithSidebar from '../components/PageWithSidebar';
import { Reveal, EASE_OUT_EXPO } from '../components/MotionPrimitives';

interface Props {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function HalamanEkskul({ content, lang }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20"
    >
      <PageWithSidebar lang={lang}>
        <div className="relative space-y-6">
          <Ekstrakurikuler items={content.ekstrakurikuler} lang={lang} />
          {/* Ekstrakurikuler Structure Section */}
          <Reveal className="pb-4">
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
                {lang === 'id' ? 'Struktur Organisasi Ekstrakurikuler' : 'Extracurricular Organization Structure'}
              </h2>
              <div className="h-1 w-16 bg-brand-orange rounded-full mx-auto mt-3"></div>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-5 sm:p-6 border border-slate-100 dark:border-slate-700/60">
               <img 
                src={content.strukturEkskulImageUrl || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200'}
                alt="Struktur Ekstrakurikuler"
                className="w-full rounded-xl object-contain"
                referrerPolicy="no-referrer"
               />
            </div>
          </Reveal>
          <EditSectionOverlay section="ekskul" />
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
