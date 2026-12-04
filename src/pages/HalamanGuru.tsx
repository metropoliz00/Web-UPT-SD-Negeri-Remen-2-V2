import React from 'react';
import Guru from '../components/Guru';
import { SchoolContent } from '../types';
import { motion } from 'motion/react';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import EditSectionOverlay from '../components/EditSectionOverlay';
import PageWithSidebar from '../components/PageWithSidebar';

interface HalamanGuruProps {
  content: SchoolContent;
  lang: 'id' | 'en';
}

export default function HalamanGuru({ content, lang }: HalamanGuruProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="pt-20 relative"
    >
      <PageWithSidebar lang={lang}>
        <div className="relative">
          <Guru
            items={content.guru}
            lang={lang}
            showHeadmaster={true}
            headmasterName={content.headmasterName}
            headmasterTitle={content.headmasterTitle}
            headmasterSpeech={content.headmasterSpeech}
            headmasterPhoto={content.headmasterPhoto}
            schoolName={content.schoolName}
          />
          <EditSectionOverlay section="guru" />
        </div>
      </PageWithSidebar>
    </motion.div>
  );
}
