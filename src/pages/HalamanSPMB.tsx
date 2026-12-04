import React from 'react';
import SPMB from '../components/SPMB';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import EditSectionOverlay from '../components/EditSectionOverlay';
import PageWithSidebar from '../components/PageWithSidebar';

interface SPMBPageProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function HalamanSPMB({ content, lang }: SPMBPageProps) {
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
          <SPMB config={content.ppdb} lang={lang} />
          <EditSectionOverlay section="ppdb" />
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
