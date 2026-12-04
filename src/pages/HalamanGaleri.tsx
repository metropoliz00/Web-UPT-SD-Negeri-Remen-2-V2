import React from 'react';
import Galeri from '../components/Galeri';
import VideoSekolah from '../components/VideoSekolah';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import EditSectionOverlay from '../components/EditSectionOverlay';
import PageWithSidebar from '../components/PageWithSidebar';

interface GaleriProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function HalamanGaleri({ content, lang }: GaleriProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20"
    >
      <PageWithSidebar lang={lang}>
        <div className="space-y-6">
          <div className="relative">
            <Galeri items={content.galeri} lang={lang} />
            <EditSectionOverlay section="galeri" />
          </div>
          <div className="relative">
            <VideoSekolah lang={lang} />
            <EditSectionOverlay section="videos" />
          </div>
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
