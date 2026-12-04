import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCMS } from '../context/CMSContext';
import { formatIndonesianDate } from './Hero';
import { ArrowRight, FileText, ExternalLink, BookOpen } from 'lucide-react';
import { Reveal } from './MotionPrimitives';

interface PageSidebarProps {
  lang: 'id' | 'en';
}

export default function PageSidebar({ lang }: PageSidebarProps) {
  const { content } = useCMS();
  const navigate = useNavigate();

  // 1. Categories with counts from content.berita
  const beritaList = content.berita || [];
  const categoryMap = new Map<string, number>();
  beritaList.forEach((item) => {
    const cat = (item.category || 'Berita Sekolah').trim();
    categoryMap.set(cat, (categoryMap.get(cat) || 0) + 1);
  });
  const categories = Array.from(categoryMap.entries()).sort((a, b) => b[1] - a[1]);

  // 2. Latest Berita (top 3)
  const latestBerita = beritaList.slice(0, 3);

  // 3. Pengumuman / Agenda Terbaru (top 3)
  const agendaList = (content.agenda || []).slice(0, 3);

  // 4. Pustaka / Buku Digital Terbaru (top 3)
  const latestBooks = (content.perpustakaan?.koleksiBuku || []).slice(0, 3);

  const isValidExternalUrl = (url?: string) => {
    if (!url) return false;
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed);
  };

  return (
    <div className="space-y-5">
      {/* Card 1: Kategori */}
      <Reveal direction="right" distance={14} delay={0.1}>
      <div className="bg-white dark:bg-slate-900 border border-brand-primary/20 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy dark:text-white mb-3.5">
          {lang === 'id' ? 'Kategori' : 'Categories'}
        </h3>

        {categories.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {categories.map(([cat, count]) => (
              <button
                key={cat}
                type="button"
                onClick={() => navigate('/berita', { state: { category: cat } })}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:border-brand-primary hover:text-brand-primary text-xs sm:text-[13px] font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer tabular-nums"
              >
                {cat} ({count})
              </button>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Belum ada kategori berita.' : 'No categories yet.'}
          </p>
        )}
      </div>
      </Reveal>

      {/* Card 2: Berita Terbaru */}
      <Reveal direction="right" distance={14} delay={0.2}>
      <div className="bg-white dark:bg-slate-900 border border-brand-primary/20 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy dark:text-white mb-3">
          {lang === 'id' ? 'Berita Terbaru' : 'Latest News'}
        </h3>

        {latestBerita.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {latestBerita.map((item) => (
              <div key={item.id} className="py-3 first:pt-1 last:pb-1">
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mb-1">
                  {item.date}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/berita', { state: { articleId: item.id } })}
                  className="text-left text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-brand-primary transition-colors leading-snug line-clamp-2 cursor-pointer"
                >
                  {item.title}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
            {lang === 'id' ? 'Belum ada berita terbaru.' : 'No recent news.'}
          </p>
        )}

        <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800">
          <Link
            to="/berita"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-orange underline underline-offset-4 transition-colors"
          >
            <span>{lang === 'id' ? 'Semua berita' : 'All news'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      </Reveal>

      {/* Card 3: Pengumuman & Agenda */}
      <Reveal direction="right" distance={14} delay={0.3}>
      <div className="bg-white dark:bg-slate-900 border border-brand-primary/20 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy dark:text-white mb-3">
          {lang === 'id' ? 'Pengumuman' : 'Announcements'}
        </h3>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {agendaList.length > 0 ? (
            agendaList.map((item) => (
              <div key={item.id} className="py-3 first:pt-1 last:pb-1">
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mb-1">
                  {formatIndonesianDate(item.date)}
                </p>
                <Link
                  to="/akademik/kalender"
                  className="block text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-brand-primary transition-colors leading-snug"
                >
                  {item.title}
                </Link>
              </div>
            ))
          ) : (
            <div className="py-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'id'
                  ? 'Belum ada pengumuman terjadwal.'
                  : 'No scheduled announcements.'}
              </p>
            </div>
          )}
        </div>

        <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800">
          <Link
            to="/akademik/kalender"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-orange underline underline-offset-4 transition-colors"
          >
            <span>{lang === 'id' ? 'Semua pengumuman' : 'All announcements'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      </Reveal>

      {/* Card 4: Pustaka Terbaru / Buku Digital Remda Pustaka */}
      <Reveal direction="right" distance={14} delay={0.4}>
      <div className="bg-white dark:bg-slate-900 border border-brand-primary/20 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy dark:text-white mb-3">
          {lang === 'id' ? 'Pustaka Terbaru' : 'Latest Library Books'}
        </h3>

        {latestBooks.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {latestBooks.map((book) => (
              <div key={book.id} className="py-2.5 first:pt-1 last:pb-1">
                <Link
                  to="/profil/perpustakaan"
                  className="group flex items-start justify-between gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-brand-primary transition-colors leading-snug"
                >
                  <span className="flex items-start gap-2 min-w-0">
                    <BookOpen className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                    <span className="break-words">
                      {book.title} <span className="text-[11px] font-normal text-slate-500">({book.author})</span>
                    </span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-brand-primary shrink-0 mt-1" />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
            {lang === 'id'
              ? 'Belum ada buku digital pustaka yang dipublikasikan.'
              : 'No digital library books published yet.'}
          </p>
        )}

        <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800">
          <Link
            to="/profil/perpustakaan"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-orange underline underline-offset-4 transition-colors"
          >
            <span>{lang === 'id' ? 'Semua buku digital' : 'All digital books'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
      </Reveal>
    </div>
  );
}
