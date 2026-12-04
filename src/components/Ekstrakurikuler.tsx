import React from 'react';
import * as Icons from 'lucide-react';
import { EkstrakurikulerItem } from '../types';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface EkstrakurikulerProps {
  items: EkstrakurikulerItem[];
  lang: 'id' | 'en';
}

export default function Ekstrakurikuler({ items, lang }: EkstrakurikulerProps) {
  // Map icons
  const renderIcon = (name: string) => {
    const IconComponent = (Icons as any)[name] || Icons.Sparkles;
    return <IconComponent className="h-7 w-7 text-brand-orange group-hover:text-white transition-colors duration-300" />;
  };

  return (
    <section id="ekstra" className="py-14 sm:py-16 lg:py-20 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="site-container">
        
        {/* Section Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-3 py-1 rounded-full inline-block">
            {lang === 'id' ? 'Pengembangan Diri' : 'Extracurriculars'}
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.125rem] text-slate-800 dark:text-white tracking-tight leading-tight text-balance">
            {lang === 'id' ? 'Ekstrakurikuler Guna Mengasah Karakter Unggul' : 'Our Rich & Diverse Extracurricular Activities'}
          </h2>
          <div className="h-1 w-20 bg-brand-orange mx-auto rounded-full" />
          <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
            {lang === 'id'
              ? 'Membekali kepemimpinan, sportivitas, daya kreativitas, dan rasa kemanusiaan siswa di luar jam akademik.'
              : 'Equipping leadership, sportsmanship, creativity, and humanitarian values in students beyond class hours.'
            }
          </p>
        </Reveal>

        {/* Extracurricular grid */}
        <StaggerGroup stagger={0.11} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {items.map((item) => (
            <StaggerItem key={item.id} className="flex">
            <div
              className="w-full group relative bg-slate-50/80 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800/80 rounded-2xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-orange/10 cursor-pointer overflow-hidden flex flex-col justify-between min-h-[180px]"
            >
              {/* Soft Orange Glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div className="space-y-4">
                {/* Icon wrapper */}
                <div className="h-12 w-12 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-md border border-slate-100 dark:border-slate-700 group-hover:bg-brand-orange group-hover:border-brand-orange transition-all duration-300 flex-shrink-0">
                  {renderIcon(item.iconName)}
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display font-bold text-base sm:text-[17px] text-slate-800 dark:text-white group-hover:text-brand-orange transition-colors duration-300 leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-[13px] sm:text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
                    {item.description}
                  </p>
                  <div className="pt-2 text-xs space-y-1">
                    <p className="text-slate-700 dark:text-slate-300 font-medium">Pembina: {item.pembina}</p>
                    <p className="text-brand-orange font-bold">Waktu: {item.waktu}</p>
                  </div>
                </div>
              </div>

              {/* Bottom decorative arrow */}
              <div className="pt-3 text-[11px] font-bold text-brand-orange tracking-wider uppercase opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition-all duration-300">
                {lang === 'id' ? 'Gabung Klub' : 'Join Club'} →
              </div>
            </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
