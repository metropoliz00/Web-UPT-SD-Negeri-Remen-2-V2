import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Search,
  User,
  Building2,
  Hash,
  Layers,
  GraduationCap,
} from 'lucide-react';
import { DigitalBookItem } from '../types';
import BookCoverArtwork from './BookCoverArtwork';
import FlipbookReaderModal from './FlipbookReaderModal';
import { Reveal } from './MotionPrimitives';

interface DigitalBookshelfProps {
  books: DigitalBookItem[];
  lang: 'id' | 'en';
}

export default function DigitalBookshelf({ books, lang }: DigitalBookshelfProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeBook, setActiveBook] = useState<DigitalBookItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(books.map((b) => b.category).filter(Boolean)));
    return ['Semua', ...unique];
  }, [books]);

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchCat = selectedCategory === 'Semua' || book.category === selectedCategory;
      if (!matchCat) return false;
      if (!query) return true;
      return (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        (book.publisher || '').toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query)
      );
    });
  }, [books, selectedCategory, searchQuery]);

  // Chunk into shelf rows of 3 for realistic bookshelf wooden ledges on desktop
  const shelfRows = useMemo(() => {
    const rows: DigitalBookItem[][] = [];
    for (let i = 0; i < filteredBooks.length; i += 3) {
      rows.push(filteredBooks.slice(i, i + 3));
    }
    return rows;
  }, [filteredBooks]);

  return (
    <div className="mb-14">
      {/* Header */}
      <Reveal className="text-center mb-8 space-y-2">
        <span className="inline-block px-3.5 py-1 rounded-lg bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest">
          {lang === 'id' ? 'Koleksi Buku Digital Interaktif' : 'Interactive Digital Collection'}
        </span>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
          {lang === 'id' ? 'Rak Buku Digital Remda Pustaka' : 'Remda Pustaka Digital Bookshelf'}
        </h2>
        <div className="h-1 w-16 bg-brand-primary rounded-full mx-auto" />
        <p className="max-w-2xl mx-auto text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
          {lang === 'id'
            ? 'Pilih dan klik buku di rak berikut untuk membacanya dalam tampilan buku digital interaktif.'
            : 'Select and click any book on the shelf below to read it in our interactive digital book viewer.'}
        </p>
      </Reveal>

      {/* Filter & Search Toolbar */}
      <Reveal delay={0.12} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 p-4 sm:p-5 mb-7 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-navy text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-200 hover:bg-brand-primary/15 hover:text-brand-navy dark:hover:text-white'
                }`}
              >
                {cat === 'Semua' && lang === 'en' ? 'All' : cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={lang === 'id' ? 'Cari judul atau penulis...' : 'Search title or author...'}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-primary"
          />
        </div>
      </Reveal>

      {/* Wooden Bookshelf Cabinet Frame */}
      {filteredBooks.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
          {lang === 'id'
            ? 'Buku digital yang Anda cari tidak ditemukan di rak saat ini.'
            : 'No digital books match your current filter.'}
        </div>
      ) : (
        <div className="rounded-2xl bg-gradient-to-b from-amber-50/80 via-orange-50/40 to-amber-50/70 dark:from-slate-800/90 dark:via-slate-850/90 dark:to-slate-900/90 border border-amber-200/80 dark:border-slate-700 p-4 sm:p-6 lg:p-7 shadow-inner space-y-8">
          {shelfRows.map((row, rowIdx) => (
            <div key={rowIdx} className="relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 pb-4">
                {row.map((book, idx) => (
                  <Reveal
                    key={`${book.id}-${selectedCategory}`}
                    direction="up"
                    distance={18}
                    delay={Math.min(idx * 0.11, 0.36)}
                    immediate={searchQuery.length > 0 || selectedCategory !== 'Semua'}
                    className="flex"
                  >
                  <article
                    onClick={() => setActiveBook(book)}
                    className="w-full group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-700/70 shadow-sm hover:shadow-xl hover:border-brand-primary/60 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between"
                  >
                    {/* Physical 3D Book Stand Showcase Area */}
                    <div className="bg-gradient-to-b from-slate-100/80 to-amber-50/50 dark:from-slate-800/70 dark:to-slate-900/60 px-6 pt-6 pb-5 flex items-center justify-center relative border-b border-slate-100 dark:border-slate-800">
                      {/* 3D Book Cover + Page Edges Thickness */}
                      <div className="relative w-36 sm:w-40 aspect-[3/4] transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-1">
                        {/* Stacked white paper edge thickness on right */}
                        <div className="absolute top-1.5 bottom-1.5 -right-2 w-2.5 rounded-r bg-gradient-to-r from-amber-100 via-stone-200 to-amber-50 dark:from-slate-600 dark:to-slate-700 border-y border-r border-slate-300/80 dark:border-slate-600 shadow-sm" />
                        <div className="relative w-full h-full rounded-r-xl rounded-l-sm overflow-hidden shadow-lg ring-1 ring-black/10">
                          <BookCoverArtwork book={book} compact />
                        </div>
                      </div>
                    </div>

                    {/* Full Book Identity Metadata */}
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-bold">
                          <span className="text-brand-primary uppercase tracking-wider">
                            {book.category}
                          </span>
                          {book.gradeLevel && (
                            <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                              <GraduationCap className="h-3.5 w-3.5 text-brand-orange" />
                              {book.gradeLevel}
                            </span>
                          )}
                        </div>

                        <h3 className="font-display font-bold text-base text-slate-950 dark:text-white leading-snug group-hover:text-brand-primary transition-colors break-words">
                          {book.title}
                        </h3>

                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                          {book.synopsis}
                        </p>

                        {/* Structured Book Identity List */}
                        <dl className="pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 gap-1.5 text-[11.5px] text-slate-600 dark:text-slate-300">
                          <div className="flex items-center gap-2 min-w-0">
                            <User className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                            <dt className="sr-only">Penulis</dt>
                            <dd className="truncate font-medium">{book.author}</dd>
                          </div>
                          {(book.publisher || book.year) && (
                            <div className="flex items-center gap-2 min-w-0">
                              <Building2 className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              <dt className="sr-only">Penerbit & Tahun</dt>
                              <dd className="truncate tabular-nums">
                                {[book.publisher, book.year].filter(Boolean).join(' · ')}
                              </dd>
                            </div>
                          )}
                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Layers className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                              {book.pagesCount || book.pages.length}{' '}
                              {lang === 'id' ? 'Hal.' : 'Pages'}
                            </span>
                            {book.isbn && (
                              <span className="inline-flex items-center gap-1 font-mono tabular-nums truncate">
                                <Hash className="h-3 w-3 text-slate-400 shrink-0" />
                                {book.isbn}
                              </span>
                            )}
                          </div>
                        </dl>
                      </div>

                      <div className="pt-2">
                        <span className="w-full py-2.5 px-4 rounded-xl bg-brand-navy/5 dark:bg-brand-primary/15 group-hover:bg-brand-primary text-brand-navy dark:text-brand-primary group-hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors">
                          <BookOpen className="h-4 w-4 shrink-0" />
                          <span>{lang === 'id' ? 'BACA' : 'READ'}</span>
                        </span>
                      </div>
                    </div>
                  </article>
                  </Reveal>
                ))}
              </div>

              {/* Realistic Warm Wooden Shelf Plank */}
              <div className="hidden sm:block relative h-3.5 rounded-lg bg-gradient-to-b from-amber-700 via-amber-800 to-amber-950 dark:from-amber-900/90 dark:via-stone-900 dark:to-black shadow-md border-t border-amber-500/40" />
            </div>
          ))}
        </div>
      )}

      {/* Interactive 3D Flipbook Reader Modal */}
      <FlipbookReaderModal
        book={activeBook}
        lang={lang}
        onClose={() => setActiveBook(null)}
      />
    </div>
  );
}
