import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown, ChevronUp, Search, ArrowRight, ExternalLink } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { buildDirectSearchIndex, searchDirectTargets, DirectSearchResult } from '../utils/siteSearch';

interface HeaderProps {
  lang: 'id' | 'en';
  setLang: (val: 'id' | 'en') => void;
  schoolName: string;
  logoUrl: string;
}

export default function Header({ lang, setLang, schoolName, logoUrl }: HeaderProps) {
  const { isLoggedIn, content } = useCMS();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [expandedMobileMenus, setExpandedMobileMenus] = useState<Set<string>>(new Set());
  const [navSearchQuery, setNavSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeResultIdx, setActiveResultIdx] = useState(0);
  const searchWrapperRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const searchIndex = useMemo(
    () => buildDirectSearchIndex(content, lang),
    [content, lang]
  );

  const searchResults = useMemo(
    () => searchDirectTargets(searchIndex, navSearchQuery, 7),
    [searchIndex, navSearchQuery]
  );

  useEffect(() => {
    setActiveResultIdx(0);
  }, [navSearchQuery]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const goToTarget = (target: DirectSearchResult) => {
    setIsSearchFocused(false);
    setIsOpen(false);
    setNavSearchQuery('');
    if (target.externalUrl) {
      window.open(target.externalUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    navigate(target.to, { state: target.state });
  };

  const handleNavSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!navSearchQuery.trim()) {
      setIsSearchFocused(true);
      return;
    }
    const target = searchResults[activeResultIdx] || searchResults[0];
    if (target) {
      goToTarget(target);
    } else {
      setIsSearchFocused(true);
    }
  };

  const handleDesktopSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && searchResults.length > 0) {
      e.preventDefault();
      setIsSearchFocused(true);
      setActiveResultIdx((prev) => (prev + 1) % searchResults.length);
    } else if (e.key === 'ArrowUp' && searchResults.length > 0) {
      e.preventDefault();
      setIsSearchFocused(true);
      setActiveResultIdx((prev) => (prev - 1 + searchResults.length) % searchResults.length);
    } else if (e.key === 'Escape') {
      setIsSearchFocused(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  interface MenuItem {
    path: string;
    labelId: string;
    labelEn: string;
    isExternal?: boolean;
    children?: {
      path: string;
      labelId: string;
      labelEn: string;
      isExternal?: boolean;
    }[];
  }

  const menuItems: MenuItem[] = [
    { path: '/beranda', labelId: 'Beranda', labelEn: 'Home' },
    { 
      path: '/profil', 
      labelId: 'Profil', 
      labelEn: 'Profile',
      children: [
        { path: '/profil', labelId: 'Profil Sekolah', labelEn: 'School Profile' },
        { path: '/profil/struktur', labelId: 'Struktur Organisasi', labelEn: 'Structure' },
        { path: '/profil/komite', labelId: 'Komite', labelEn: 'Committee' },
        { path: '/profil/guru', labelId: 'GTK', labelEn: 'GTK' },
        { path: '/profil/perpustakaan', labelId: 'Perpustakaan', labelEn: 'Library' },
        { path: '/profil/uks', labelId: 'UKS', labelEn: 'UKS' },
        { path: '/profil/sarana', labelId: 'Sarana dan Prasarana', labelEn: 'Facilities' },
      ]
    },
    { 
      path: '/akademik', 
      labelId: 'Akademik', 
      labelEn: 'Academic',
      children: [
        { path: '/akademik', labelId: 'Program Akademik', labelEn: 'Academic Program' },
        { path: '/akademik/ekstrakurikuler', labelId: 'Ekstrakurikuler', labelEn: 'Extracurricular' },
        { path: '/akademik/kalender', labelId: 'Agenda Sekolah', labelEn: 'School Agenda' },
      ]
    },
    { 
      path: '/administrasi', 
      labelId: 'Administrasi', 
      labelEn: 'Administration',
      children: [
        { path: '/profil/dokumen', labelId: 'Dokumen', labelEn: 'Documents' },
        { path: 'https://sagara.uptsdnremen2.sch.id', labelId: 'Sagara', labelEn: 'Sagara', isExternal: true },
      ]
    },
    { 
      path: '/prestasi', 
      labelId: 'Prestasi', 
      labelEn: 'Achievements',
      children: [
        { path: '/prestasi/siswa', labelId: 'Prestasi Siswa', labelEn: 'Student Achievements' },
        { path: '/prestasi/guru', labelId: 'Prestasi Guru', labelEn: 'Teacher Achievements' },
        { path: '/prestasi/sekolah', labelId: 'Prestasi Sekolah', labelEn: 'School Achievements' },
      ]
    },
    { path: '/galeri', labelId: 'Galeri', labelEn: 'Gallery' },
    { path: '/spmb', labelId: 'SPMB', labelEn: 'Admissions' },
    { path: '/berita', labelId: 'Berita', labelEn: 'News' },
    { path: '/faq', labelId: 'FAQ', labelEn: 'FAQ' },
    { path: '/kontak', labelId: 'Kontak', labelEn: 'Contact' },
    { path: '/unduhan', labelId: 'Unduhan', labelEn: 'Downloads' },
  ];

  return (
    <header
      id="main-header"
      className={`fixed ${isLoggedIn ? 'top-14' : 'top-0'} left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl shadow-lg border-b border-white/40 dark:border-white/10 py-2.5'
          : 'bg-transparent py-3.5'
      }`}
    >
      <div className="site-container">
        <div className="flex justify-between items-center gap-2 xl:gap-4">
          {/* Logo / Brand */}
          <Link 
            to="/beranda"
            onClick={() => setIsOpen(false)}
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer group min-w-0 shrink xl:shrink-0"
          >
            <div className="h-10 w-10 sm:h-12 sm:w-12 bg-white rounded-xl shadow-md p-1.5 flex items-center justify-center group-hover:scale-105 transition-all duration-300 border border-slate-100 shrink-0">
              <img src={logoUrl} alt="Logo" className="h-full w-full object-contain" />
            </div>
            <div className="min-w-0">
              <span className="font-display font-extrabold text-[13px] sm:text-[15px] text-brand-navy dark:text-white tracking-tight uppercase leading-tight block sm:whitespace-nowrap break-words">
                {schoolName}
              </span>
              <span className="block text-[10px] sm:text-[11px] font-bold text-[#D95D14] dark:text-brand-orange tracking-wider uppercase leading-tight mt-0.5">
                Kecamatan Jenu
              </span>
              <span
                aria-label={`NPSN ${(content?.npsn || '20504759').replace(/\D/g, '').split('').join(', ')}`}
                className="block text-[10px] sm:text-[10.5px] font-bold text-sky-600 dark:text-brand-primary tracking-wider uppercase leading-tight tabular-nums mt-0.5"
              >
                NPSN {content?.npsn || '20504759'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation - Right Aligned */}
          <nav className="hidden xl:flex items-center justify-end gap-0.5 2xl:gap-1 xl:ml-auto">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path || (item.children && item.children.some(child => child.path === location.pathname));
              if (item.isExternal) {
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative px-1.5 2xl:px-2.5 py-1.5 text-[11px] 2xl:text-[12px] font-bold uppercase tracking-wide text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors duration-300 whitespace-nowrap shrink-0"
                  >
                    {lang === 'id' ? item.labelId : item.labelEn}
                  </a>
                );
              }
              if (item.children) {
                return (
                  <div key={item.path} className="relative group shrink-0">
                    <button
                      className={`relative px-1.5 2xl:px-2.5 py-1.5 text-[11px] 2xl:text-[12px] font-bold uppercase tracking-wide transition-colors duration-300 flex items-center whitespace-nowrap ${
                        isActive
                          ? 'text-brand-primary border-b-2 border-brand-primary'
                          : 'text-slate-600 dark:text-slate-300 hover:text-brand-primary'
                      }`}
                    >
                      {lang === 'id' ? item.labelId : item.labelEn}
                      <ChevronDown className="h-3.5 w-3.5 ml-0.5 shrink-0" />
                    </button>
                    <div className="absolute top-full right-0 mt-2 w-52 bg-white dark:bg-slate-800 shadow-xl rounded-xl border border-slate-100 dark:border-slate-700 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                      {item.children.map(child => {
                        if (child.isExternal) {
                          return (
                            <a
                              key={child.path}
                              href={child.path}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300 hover:text-brand-primary hover:bg-slate-50 dark:hover:bg-slate-700"
                            >
                              {lang === 'id' ? child.labelId : child.labelEn}
                            </a>
                          );
                        }
                        return (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300 hover:text-brand-primary hover:bg-slate-50 dark:hover:bg-slate-700"
                          >
                            {lang === 'id' ? child.labelId : child.labelEn}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-1.5 2xl:px-2.5 py-1.5 text-[11px] 2xl:text-[12px] font-bold uppercase tracking-wide transition-colors duration-300 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-brand-primary border-b-2 border-brand-primary'
                      : 'text-slate-600 dark:text-slate-300 hover:text-brand-primary'
                  }`}
                >
                  {lang === 'id' ? item.labelId : item.labelEn}
                </Link>
              );
            })}

            {/* Search Capsule right next to Kontak - direct route jump with instant dropdown */}
            <div ref={searchWrapperRef} className="relative ml-1.5 2xl:ml-2 shrink-0">
              <form
                onSubmit={handleNavSearchSubmit}
                role="search"
                className="flex items-center w-44 2xl:w-56 rounded-full border border-brand-primary/45 dark:border-brand-primary/35 bg-white/95 dark:bg-slate-900/85 pl-3.5 pr-1 py-1 shadow-sm focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/25 transition-all"
              >
                <input
                  type="text"
                  enterKeyHint="go"
                  value={navSearchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => {
                    setNavSearchQuery(e.target.value);
                    setIsSearchFocused(true);
                  }}
                  onKeyDown={handleDesktopSearchKeyDown}
                  placeholder={lang === 'id' ? 'Cari informasi...' : 'Search info...'}
                  aria-label={lang === 'id' ? 'Cari informasi' : 'Search information'}
                  autoComplete="off"
                  className="w-full min-w-0 bg-transparent text-xs font-medium text-brand-navy dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-400 focus:outline-none"
                />
                {navSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setNavSearchQuery('')}
                    aria-label={lang === 'id' ? 'Bersihkan pencarian' : 'Clear search'}
                    className="p-1 text-slate-400 hover:text-brand-navy dark:hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label={lang === 'id' ? 'Buka hasil pencarian' : 'Go to result'}
                  className="h-7 w-7 rounded-full bg-brand-primary hover:bg-brand-orange text-brand-navy hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer shadow-xs ml-1"
                >
                  <Search className="h-3.5 w-3.5 stroke-[2.25]" />
                </button>
              </form>

              {/* Live Direct-Route Results Dropdown */}
              {isSearchFocused && navSearchQuery.trim().length > 0 && (
                <div className="absolute top-full right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-brand-primary/25 dark:border-slate-700 overflow-hidden z-50">
                  {searchResults.length > 0 ? (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-[70vh] overflow-y-auto">
                      {searchResults.map((result, idx) => {
                        const isHighlighted = idx === activeResultIdx;
                        return (
                          <button
                            key={result.id}
                            type="button"
                            onMouseEnter={() => setActiveResultIdx(idx)}
                            onClick={() => goToTarget(result)}
                            className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                              isHighlighted
                                ? 'bg-brand-bg/90 dark:bg-slate-800'
                                : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-[11px] font-semibold text-[#D95D14] dark:text-brand-orange truncate">
                                {result.categoryLabel}
                                {result.subtitle ? ` · ${result.subtitle}` : ''}
                              </p>
                              <p className="text-xs sm:text-[13px] font-bold text-brand-navy dark:text-white truncate mt-0.5">
                                {result.title}
                              </p>
                            </div>
                            <span className="shrink-0 text-slate-400">
                              {result.externalUrl ? (
                                <ExternalLink className="h-3.5 w-3.5" />
                              ) : (
                                <ArrowRight className="h-3.5 w-3.5" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                      <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/60 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                        <span>
                          {lang === 'id'
                            ? 'Tekan Enter untuk langsung menuju halaman'
                            : 'Press Enter to open selected page'}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 py-5 text-center space-y-1">
                      <p className="text-xs font-bold text-brand-navy dark:text-white">
                        {lang === 'id'
                          ? `Tidak ditemukan hasil untuk "${navSearchQuery.trim()}"`
                          : `No matching page for "${navSearchQuery.trim()}"`}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {lang === 'id'
                          ? 'Coba kata seperti SPMB, Komite, Guru, Perpustakaan, Berita, atau Kontak.'
                          : 'Try keywords like SPMB, Committee, Teachers, Library, News, or Contact.'}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Widgets */}
          <div className="hidden xl:flex items-center space-x-2 shrink-0">
            {/* Multi Language */}
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="px-2.5 py-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title={lang === 'id' ? 'Switch to English' : 'Ubah ke Bahasa Indonesia'}
            >
              <div className="flex items-center space-x-1.5 text-xs font-bold">
                <Globe className="h-4 w-4 text-brand-primary" />
                <span className="uppercase">{lang}</span>
              </div>
            </button>
          </div>

          {/* Mobile Menu Trigger & Options */}
          <div className="xl:hidden flex items-center space-x-1 sm:space-x-2 shrink-0">
            <button
              onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={lang === 'id' ? 'Switch to English' : 'Ubah ke Bahasa Indonesia'}
            >
              <Globe className="h-5 w-5 text-brand-primary" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`xl:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 transition-all duration-300 shadow-xl ${
          isOpen ? 'max-h-[calc(100vh-5rem)] py-4 px-5 border-b overflow-y-auto' : 'max-h-0 overflow-hidden'
        }`}
      >
        <div className="flex flex-col space-y-3">
          {menuItems.map((item) => {
            if (item.isExternal) {
              return (
                <a
                  key={item.path}
                  href={item.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="text-left py-2 text-base font-medium text-slate-600 dark:text-slate-300 hover:text-brand-primary transition-colors"
                >
                  {lang === 'id' ? item.labelId : item.labelEn}
                </a>
              );
            }
            if (item.children) {
              const isExpanded = expandedMobileMenus.has(item.path);
              return (
                <div key={item.path} className="flex flex-col">
                  <button 
                    onClick={() => {
                        const next = new Set(expandedMobileMenus);
                        if (isExpanded) next.delete(item.path);
                        else next.add(item.path);
                        setExpandedMobileMenus(next);
                    }}
                    className="flex justify-between items-center text-left py-2 text-base font-bold text-slate-800 dark:text-white"
                  >
                    <span>{lang === 'id' ? item.labelId : item.labelEn}</span>
                    {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </button>
                  {isExpanded && (
                    <div className="flex flex-col pl-4 border-l-2 border-slate-200 dark:border-slate-700 ml-1 space-y-2 animate-in slide-in-from-top-2">
                        {item.children.map(child => {
                          if (child.isExternal) {
                            return (
                              <a
                                key={child.path}
                                href={child.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsOpen(false)}
                                className="text-left py-1 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-brand-primary"
                              >
                                {lang === 'id' ? child.labelId : child.labelEn}
                              </a>
                            );
                          }
                          return (
                            <Link
                              key={child.path}
                              to={child.path}
                              onClick={() => setIsOpen(false)}
                              className={`text-left py-1 text-sm font-medium ${
                                location.pathname === child.path
                                  ? 'text-brand-primary'
                                  : 'text-slate-600 dark:text-slate-300 hover:text-brand-primary'
                              }`}
                            >
                              {lang === 'id' ? child.labelId : child.labelEn}
                            </Link>
                          );
                        })}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`text-left py-2 text-base font-medium transition-colors ${
                  location.pathname === item.path
                    ? 'text-brand-primary pl-2 border-l-2 border-brand-primary'
                    : 'text-slate-600 dark:text-slate-300 hover:text-brand-primary'
                }`}
              >
                {lang === 'id' ? item.labelId : item.labelEn}
              </Link>
            );
          })}
          {/* Mobile Search Bar + Live Direct Page Results */}
          <div className="mt-1 space-y-2">
            <form
              onSubmit={handleNavSearchSubmit}
              role="search"
              className="flex items-center w-full rounded-full border border-brand-primary/45 dark:border-brand-primary/35 bg-brand-bg/60 dark:bg-slate-800/80 pl-4 pr-1.5 py-1.5 focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/25 transition-all"
            >
              <input
                type="text"
                enterKeyHint="go"
                value={navSearchQuery}
                onChange={(e) => setNavSearchQuery(e.target.value)}
                placeholder={lang === 'id' ? 'Cari informasi...' : 'Search info...'}
                aria-label={lang === 'id' ? 'Cari informasi' : 'Search information'}
                autoComplete="off"
                className="w-full min-w-0 bg-transparent text-sm font-medium text-brand-navy dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
              />
              {navSearchQuery && (
                <button
                  type="button"
                  onClick={() => setNavSearchQuery('')}
                  aria-label={lang === 'id' ? 'Bersihkan pencarian' : 'Clear search'}
                  className="p-1.5 text-slate-400 hover:text-brand-navy dark:hover:text-white cursor-pointer shrink-0"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                aria-label={lang === 'id' ? 'Buka hasil pencarian' : 'Go to result'}
                className="h-8 w-8 rounded-full bg-brand-primary hover:bg-brand-orange text-brand-navy hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer ml-1.5"
              >
                <Search className="h-4 w-4 stroke-[2.25]" />
              </button>
            </form>

            {navSearchQuery.trim().length > 0 && (
              <div className="rounded-xl border border-brand-primary/25 dark:border-slate-700 bg-white dark:bg-slate-950 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
                {searchResults.length > 0 ? (
                  searchResults.map((result) => (
                    <button
                      key={`mob-${result.id}`}
                      type="button"
                      onClick={() => goToTarget(result)}
                      className="w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-brand-bg/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold text-[#D95D14] dark:text-brand-orange truncate">
                          {result.categoryLabel}
                          {result.subtitle ? ` · ${result.subtitle}` : ''}
                        </p>
                        <p className="text-sm font-bold text-brand-navy dark:text-white truncate">
                          {result.title}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                    </button>
                  ))
                ) : (
                  <p className="px-3.5 py-3 text-xs text-slate-500 dark:text-slate-400 text-center">
                    {lang === 'id'
                      ? `Tidak ditemukan hasil untuk "${navSearchQuery.trim()}"`
                      : `No matching page for "${navSearchQuery.trim()}"`}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

