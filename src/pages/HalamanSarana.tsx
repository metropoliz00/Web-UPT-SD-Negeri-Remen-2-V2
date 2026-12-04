import React from 'react';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import EditSectionOverlay from '../components/EditSectionOverlay';
import PageWithSidebar from '../components/PageWithSidebar';
import { Reveal, StaggerGroup, StaggerItem, EASE_OUT_EXPO } from '../components/MotionPrimitives';

interface Props {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function HalamanSarana({ content, lang }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20 pb-8"
    >
      <PageWithSidebar lang={lang}>
        <div className="relative py-2">
          <Reveal immediate>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight mb-8 text-center">
              {lang === 'id' ? 'Sarana dan Prasarana' : 'Facilities and Infrastructure'}
            </h1>
          </Reveal>
          <StaggerGroup stagger={0.11} delayChildren={0.14} immediate className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
            {content.sarana.map((item) => (
              <StaggerItem key={item.id} className="flex">
                <div className="w-full bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 dark:border-slate-700 group">
                  <div className="overflow-hidden">
                    <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">{item.name}</h3>
                    <p className="text-slate-600 dark:text-slate-300 mt-2 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <EditSectionOverlay section="sarana" />
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
