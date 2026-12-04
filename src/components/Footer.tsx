import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Facebook, Instagram, Youtube, HelpCircle, GraduationCap, ArrowRight, ShieldCheck, Globe, Music, ShieldAlert } from 'lucide-react';
import { isSupabaseConfigured } from '../supabase';
import { motion, AnimatePresence } from 'motion/react';
import { Reveal, EASE_OUT_EXPO } from './MotionPrimitives';

interface FooterProps {
  schoolName: string;
  npsn: string;
  alamat: string;
  telepon: string;
  email: string;
  lang: 'id' | 'en';
  logoUrl: string;
  socials: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    website?: string;
  };
  onAdminClick?: () => void;
}

export default function Footer({ schoolName, npsn, alamat, telepon, email, lang, logoUrl, socials, onAdminClick }: FooterProps) {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400) {
        setShowScroll(true);
      } else if (showScroll && window.scrollY <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-white via-brand-bg/40 to-brand-bg/80 dark:from-slate-900 dark:via-slate-950/40 dark:to-slate-950 text-slate-600 dark:text-slate-300 pt-14 pb-24 xl:pb-8 border-t border-brand-light/30 dark:border-white/5 relative z-10">
      <div className="site-container">
        
        {/* Top footer row */}
        <Reveal direction="up" distance={18} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">
          
          {/* Col 1: Profil Singkat (4 span) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/beranda" className="flex items-center space-x-3 cursor-pointer">
              <div className="h-12 w-12 bg-white rounded-xl p-2 shadow-sm border border-slate-100 flex items-center justify-center shrink-0">
                <img src={logoUrl} alt="Logo" className="h-full w-full object-contain" />
              </div>
              <div className="min-w-0">
                <span className="font-display font-extrabold text-base sm:text-lg text-brand-navy dark:text-white tracking-tight uppercase leading-tight block">
                  {schoolName}
                </span>
                <span className="block text-[11px] font-bold text-[#D95D14] dark:text-brand-orange tracking-wider uppercase leading-tight mt-0.5">
                  Kecamatan Jenu
                </span>
                <span
                  aria-label={`NPSN ${(npsn || '20504759').replace(/\D/g, '').split('').join(', ')}`}
                  className="block text-[11px] font-bold text-sky-600 dark:text-brand-primary tracking-wider uppercase leading-tight tabular-nums mt-0.5"
                >
                  NPSN {npsn || '20504759'}
                </span>
              </div>
            </Link>
            
            <p className="text-[13.5px] sm:text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              {lang === 'id'
                ? 'UPT SD Negeri Remen 2 Tuban berkomitmen mengintegrasikan pengajaran karakter dengan sarana prasarana digital demi mencetak generasi emas masa depan.'
                : 'UPT SD Negeri Remen 2 Tuban is committed to integrating characters with digital platforms to raise outstanding students.'
              }
            </p>

            {/* Social media icons */}
            <div className="flex items-center space-x-3 pt-1">
              {socials.website && (
                <a
                  href={socials.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-blue-500 hover:text-white transition-all flex items-center justify-center text-slate-500 dark:text-slate-400 hover:scale-105"
                  title="Website Sekolah"
                >
                  <Globe className="h-5 w-5" />
                </a>
              )}
              {socials.instagram && (
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white transition-all flex items-center justify-center text-slate-500 dark:text-slate-400 hover:scale-105"
                  title="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              )}
              {socials.youtube && (
                <a
                  href={socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-[#FF0000] hover:text-white transition-all flex items-center justify-center text-slate-500 dark:text-slate-400 hover:scale-105"
                  title="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              )}
              {socials.tiktok && (
                <a
                  href={socials.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:bg-black hover:text-white transition-all flex items-center justify-center text-slate-500 dark:text-slate-400 hover:scale-105"
                  title="TikTok"
                >
                  <Music className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>

          {/* Col 2: Link Cepat (2 span) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-display font-bold text-sm text-brand-navy dark:text-white uppercase tracking-wider border-b border-brand-primary/20 dark:border-white/10 pb-2">
              {lang === 'id' ? 'Tautan Cepat' : 'Quick Navigation'}
            </h4>
            <ul className="space-y-2 text-[13.5px] sm:text-sm text-slate-600 dark:text-slate-400 font-normal">
              {[
                { path: '/beranda', label: lang === 'id' ? 'Beranda' : 'Home' },
                { path: '/profil', label: lang === 'id' ? 'Profil Sekolah' : 'School Profile' },
                { path: '/akademik', label: lang === 'id' ? 'Akademik' : 'Academic' },
                { path: '/prestasi/siswa', label: lang === 'id' ? 'Prestasi' : 'Achievements' },
                { path: '/spmb', label: lang === 'id' ? 'Pendaftaran' : 'Admissions' }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="hover:text-brand-primary hover:translate-x-1 transition-all flex items-center space-x-2 cursor-pointer text-left w-full"
                  >
                    <span className="text-brand-primary font-bold">&rsaquo;</span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Layanan Digital (3 span) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="font-display font-bold text-sm text-brand-navy dark:text-white uppercase tracking-wider border-b border-brand-primary/20 dark:border-white/10 pb-2">
              {lang === 'id' ? 'Layanan Akademik' : 'Digital Services'}
            </h4>
            <ul className="space-y-2 text-[13.5px] sm:text-sm text-slate-600 dark:text-slate-400 font-normal">
              {[
                { label: 'Smart Classroom Hub', path: '/akademik' },
                { label: 'E-Learning Portal', path: '/akademik' },
                { label: 'E-Raport Digital', path: '/akademik' },
                { label: 'Perpustakaan Digital', path: '/profil/perpustakaan' },
                { label: 'Unit Kesehatan Sekolah', path: '/profil/uks' },
                { label: 'Dokumen Publik', path: '/profil/dokumen' }
              ].map((serv, idx) => (
                <li key={idx}>
                  <Link
                    to={serv.path}
                    className="hover:text-brand-primary hover:translate-x-1 transition-all flex items-center space-x-1.5"
                  >
                    <span className="text-brand-primary font-bold">&rsaquo;</span>
                    <span>{serv.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Informasi Kontak (3 span) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="font-display font-bold text-sm text-brand-navy dark:text-white uppercase tracking-wider border-b border-brand-primary/20 dark:border-white/10 pb-2">
              {lang === 'id' ? 'Lokasi' : 'Contact Info'}
            </h4>
            <div className="flex flex-col gap-3 text-[13.5px] sm:text-sm text-slate-600 dark:text-slate-400 font-normal leading-relaxed">
              <p className="flex flex-row items-start gap-2 min-w-0">
                <strong className="flex-none text-brand-navy dark:text-white text-[11px] uppercase font-bold tracking-wider pt-0.5">Alamat:</strong>
                <span className="flex-1 min-w-0 break-words">{alamat}</span>
              </p>
              <p className="flex flex-row items-start gap-2 min-w-0">
                <strong className="flex-none text-brand-navy dark:text-white text-[11px] uppercase font-bold tracking-wider pt-0.5">Telepon:</strong>
                <a
                  href={`tel:${telepon.replace(/[^\d+]/g, '')}`}
                  className="flex-1 min-w-0 break-words tabular-nums font-medium text-blue-600 dark:text-sky-400 hover:text-blue-700 dark:hover:text-sky-300 hover:underline underline-offset-2 transition-colors"
                >
                  {telepon}
                </a>
              </p>
              <p className="flex flex-row items-start gap-2 min-w-0">
                <strong className="flex-none text-brand-navy dark:text-white text-[11px] uppercase font-bold tracking-wider pt-0.5">E-mail:</strong>
                <a
                  href={`mailto:${email.trim()}`}
                  className="flex-1 min-w-0 break-all font-medium text-blue-600 dark:text-sky-400 hover:text-blue-700 dark:hover:text-sky-300 hover:underline underline-offset-2 transition-colors"
                >
                  {email}
                </a>
              </p>
            </div>
          </div>
        </Reveal>

        {/* Bottom copyright footer bar */}
        <div className="pt-6 border-t border-brand-light/40 dark:border-white/5 flex flex-col items-center justify-center text-xs text-slate-500 dark:text-slate-400 font-normal gap-3">
          <div className="space-y-1 text-center">
            <p>&copy; {new Date().getFullYear()} {schoolName}. All Rights Reserved.</p>
          </div>
          
          <div className="text-center flex flex-col items-center space-y-2">
            {!isSupabaseConfigured && (
              <div className="flex items-center space-x-1.5 px-2 py-0.5 bg-amber-50 dark:bg-amber-900/20 border border-amber-100 dark:border-amber-900/30 rounded-full text-[9px] font-black text-amber-600 dark:text-amber-500 uppercase tracking-tighter">
                <ShieldAlert className="h-2.5 w-2.5" />
                <span>DB Offline</span>
              </div>
            )}
            <button
              onClick={() => onAdminClick && onAdminClick()}
              className="text-xs font-bold text-brand-navy dark:text-brand-light tracking-wide hover:text-brand-primary transition-colors cursor-pointer flex items-center space-x-1"
            >
              <ShieldCheck className="h-3 w-3" />
              <span>Dev | MeyGa</span>
            </button>
          </div>
        </div>
      </div>

      {/* Back To Top Floating button */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            onClick={scrollToTop}
            className="fixed bottom-24 xl:bottom-6 right-4 sm:right-6 h-12 w-12 bg-brand-primary text-slate-950 hover:bg-brand-orange hover:text-white rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300 hover:-translate-y-1 cursor-pointer z-40"
            title="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}

