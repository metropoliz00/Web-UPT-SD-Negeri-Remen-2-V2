import React from 'react';
import Berita from '../components/Berita';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import EditSectionOverlay from '../components/EditSectionOverlay';
import PageWithSidebar from '../components/PageWithSidebar';

interface BeritaProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function HalamanBerita({ content, lang }: BeritaProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20"
    >
      <PageWithSidebar lang={lang}>
        <div className="relative">
          <Berita items={content.berita} lang={lang} />
          <EditSectionOverlay section="berita" />
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
