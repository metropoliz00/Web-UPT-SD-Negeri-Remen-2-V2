import React, { useState } from 'react';
import { FAQItem } from '../types';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface FAQProps {
  items: FAQItem[];
  lang: 'id' | 'en';
}

export default function FAQ({ items, lang }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-14 sm:py-16 lg:py-20 bg-slate-50 dark:bg-slate-900/35 overflow-hidden">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Section Header */}
          <Reveal direction="left" distance={22} className="lg:col-span-4 lg:sticky lg:top-24 space-y-3.5 text-center lg:text-left">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
              FAQ
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-[2.15rem] text-slate-800 dark:text-white tracking-tight leading-tight text-glow">
              {lang === 'id' ? 'Pertanyaan yang Sering Diajukan' : 'Frequently Asked Questions'}
            </h2>
            <div className="h-1 w-16 bg-brand-primary mx-auto lg:mx-0 rounded-full" />
            <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-xl mx-auto lg:mx-0">
              {lang === 'id'
                ? 'Membantu memberikan jawaban praktis seputar registrasi SPMB, seragam, kurikulum, dan pembiayaan.'
                : 'Providing practical answers regarding admissions, uniforms, curriculum, and pricing.'
              }
            </p>
          </Reveal>

          {/* Accordion Stack list */}
          <StaggerGroup stagger={0.1} className="lg:col-span-8 space-y-3.5">
            {items.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <StaggerItem
                  key={faq.id}
                  distance={16}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden transition-all duration-300"
                >
                  {/* Trigger Button bar */}
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full text-left p-5 sm:px-6 sm:py-5 flex items-center justify-between space-x-4 focus:outline-none cursor-pointer group"
                  >
                    <div className="flex items-center space-x-3.5">
                      <HelpCircle className={`h-5 w-5 flex-shrink-0 transition-colors ${
                        isOpen ? 'text-brand-primary' : 'text-slate-400 group-hover:text-brand-primary'
                      }`} />
                      <span className={`text-sm sm:text-[15px] font-bold transition-colors leading-snug ${
                        isOpen ? 'text-brand-primary' : 'text-slate-800 dark:text-slate-100 group-hover:text-brand-primary'
                      }`}>
                        {faq.question}
                      </span>
                    </div>

                    <div className={`h-8 w-8 rounded-full flex items-center justify-center bg-slate-50 dark:bg-slate-800 group-hover:bg-brand-primary/15 transition-all flex-shrink-0 ${
                      isOpen ? 'rotate-180 bg-brand-primary/10 text-brand-primary' : 'text-slate-400'
                    }`}>
                      <ChevronDown className="h-4.5 w-4.5 transition-transform" />
                    </div>
                  </button>

                  {/* Collapsible content container with grid height animation */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 border-t border-slate-100 dark:border-slate-800/80' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="p-5 sm:px-6 sm:py-5 text-slate-600 dark:text-slate-300 text-sm sm:text-[15px] font-normal leading-relaxed whitespace-pre-line">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
