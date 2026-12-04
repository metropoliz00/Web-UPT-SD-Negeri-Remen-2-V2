import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCMS } from '../context/CMSContext';
import { formatIndonesianDate } from './Hero';
import { ArrowRight, FileText, ExternalLink } from 'lucide-react';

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

  // 4. Pustaka / Dokumen Terbaru (top 3)
  const rawDocs =
    content.dokumen && content.dokumen.length > 0
      ? content.dokumen
      : content.perpustakaan?.dokumen || [];
  const latestDocs = rawDocs.slice(0, 3);

  const isValidExternalUrl = (url?: string) => {
    if (!url) return false;
    const trimmed = url.trim();
    return /^https?:\/\//i.test(trimmed);
  };

  return (
    <div className="space-y-5">
      {/* Card 1: Kategori */}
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

      {/* Card 2: Berita Terbaru */}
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

      {/* Card 3: Pengumuman & Agenda */}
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

      {/* Card 4: Pustaka Terbaru */}
      <div className="bg-white dark:bg-slate-900 border border-brand-primary/20 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
        <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy dark:text-white mb-3">
          {lang === 'id' ? 'Pustaka Terbaru' : 'Latest Documents'}
        </h3>

        {latestDocs.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {latestDocs.map((doc) => (
              <div key={doc.id} className="py-2.5 first:pt-1 last:pb-1">
                {isValidExternalUrl(doc.url) ? (
                  <a
                    href={doc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-brand-primary transition-colors leading-snug"
                  >
                    <span className="flex items-start gap-2 min-w-0">
                      <FileText className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                      <span className="break-words">{doc.title}</span>
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-brand-primary shrink-0 mt-1" />
                  </a>
                ) : (
                  <Link
                    to="/profil/dokumen"
                    className="flex items-start gap-2 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:text-brand-primary transition-colors leading-snug"
                  >
                    <FileText className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                    <span className="break-words">{doc.title}</span>
                  </Link>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
            {lang === 'id'
              ? 'Belum ada dokumen pustaka yang dipublikasikan.'
              : 'No public documents published yet.'}
          </p>
        )}

        <div className="pt-3 mt-2 border-t border-slate-100 dark:border-slate-800">
          <Link
            to="/profil/dokumen"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-brand-primary hover:text-brand-orange underline underline-offset-4 transition-colors"
          >
            <span>{lang === 'id' ? 'Semua pustaka' : 'All documents'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
