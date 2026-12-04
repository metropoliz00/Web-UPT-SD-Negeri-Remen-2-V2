import React from 'react';
import CalendarComponent from '../components/CalendarComponent';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import PageWithSidebar from '../components/PageWithSidebar';

interface KalenderProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function Kalender({ content, lang }: KalenderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20 pb-8"
    >
      <PageWithSidebar lang={lang}>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold mb-6 text-brand-navy dark:text-white tracking-tight">
          {lang === 'id' ? 'Kalender Agenda Sekolah' : 'School Agenda Calendar'}
        </h1>
        <CalendarComponent lang={lang} agenda={content.agenda} />
      </PageWithSidebar>
    </motion.div>
  );
}
