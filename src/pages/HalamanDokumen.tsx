import React from 'react';
import { useCMS } from '../context/CMSContext';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import DocumentTable from '../components/DocumentTable';
import PageWithSidebar from '../components/PageWithSidebar';

export default function HalamanDokumen({ lang }: { lang: 'id' | 'en' }) {
  const { content } = useCMS();

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20 pb-8 min-h-screen bg-slate-50 dark:bg-slate-950"
    >
      <PageWithSidebar lang={lang}>
        <DocumentTable dokumen={content.dokumen} title={lang === 'id' ? 'Dokumen Sekolah' : 'School Documents'} />
      </PageWithSidebar>
    </motion.div>
  );
}
