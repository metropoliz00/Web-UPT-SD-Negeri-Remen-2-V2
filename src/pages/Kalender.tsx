import React from 'react';
import CalendarComponent from '../components/CalendarComponent';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import PageWithSidebar from '../components/PageWithSidebar';
import EditSectionOverlay from '../components/EditSectionOverlay';
import { Reveal, EASE_OUT_EXPO } from '../components/MotionPrimitives';

interface KalenderProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function Kalender({ content, lang }: KalenderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20 pb-8"
    >
      <PageWithSidebar lang={lang}>
        <div className="relative space-y-4">
          <Reveal immediate className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight">
                {lang === 'id' ? 'Kalender & Agenda Kegiatan Sekolah' : 'School Calendar & Agenda'}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                {lang === 'id'
                  ? 'Jadwal kegiatan akademik, hari libur nasional, cuti bersama, dan agenda penting sekolah.'
                  : 'Schedule of academic activities, national holidays, and school events.'}
              </p>
            </div>
          </Reveal>

          <Reveal immediate delay={0.14}>
            <CalendarComponent
              lang={lang}
              agenda={content.agenda}
              kalenderPendidikan={content.kalenderPendidikan}
              sebSettings={content.sebSettings}
            />
          </Reveal>
          <EditSectionOverlay section="agenda" />
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
