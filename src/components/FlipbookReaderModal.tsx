import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Info,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Download,
  User,
  Building2,
  Calendar,
  Hash,
  Layers,
  GraduationCap,
  Loader2,
} from 'lucide-react';
import { DigitalBookItem } from '../types';
import BookCoverArtwork from './BookCoverArtwork';
import { triggerVerifiedDownload } from '../utils/driveDownload';

interface FlipbookReaderModalProps {
  book: DigitalBookItem | null;
  lang: 'id' | 'en';
  onClose: () => void;
}

interface PageData {
  kind: 'front-cover' | 'identity' | 'content' | 'end-note' | 'back-cover';
  pageNumber?: number;
  title?: string;
  content?: string;
}

interface SheetPair {
  sheetIndex: number;
  front: PageData;
  back: PageData;
}

function playPageFlipSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const duration = 0.12;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.25;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1750;
    filter.Q.value = 0.9;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start();
    noise.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export default function FlipbookReaderModal({ book, lang, onClose }: FlipbookReaderModalProps) {
  const [flippedCount, setFlippedCount] = useState(0);
  const [activeFlipSheet, setActiveFlipSheet] = useState<number | null>(null);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [mobileFlipDir, setMobileFlipDir] = useState<'next' | 'prev'>('next');
  const [showInfoPanel, setShowInfoPanel] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const touchStartXRef = useRef<number | null>(null);
  const flipTimerRef = useRef<number | null>(null);

  // Build ordered logical pages and pair them into double-sided physical sheets
  const buildSheetsAndPages = useCallback((): { sheets: SheetPair[]; flatPages: PageData[] } => {
    if (!book) return { sheets: [], flatPages: [] };

    const rawPages = book.pages || [];
    const interiorPages: PageData[] = [
      { kind: 'identity' },
      ...rawPages.map((p, idx) => ({
        kind: 'content' as const,
        pageNumber: idx + 1,
        title: p.title,
        content: p.content,
      })),
    ];

    // Ensure interior pages pair evenly between front-cover back (which is identity) and back-cover
    // Sheet 0: front = front-cover, back = interiorPages[0] ('identity')
    // Remaining interior pages pair 2 per sheet (front = odd index, back = even index)
    // Final page on back-cover is 'back-cover'; if odd number of remaining slots, insert an end-note page.
    const afterIdentity = interiorPages.slice(1);
    const orderedSlots: PageData[] = [
      { kind: 'front-cover' },
      interiorPages[0],
      ...afterIdentity,
    ];

    if (orderedSlots.length % 2 === 1) {
      // Currently odd count -> adding back-cover gives even total -> fits cleanly!
    } else {
      // Currently even count -> add end-note so back-cover sits on back of the last sheet
      orderedSlots.push({ kind: 'end-note' });
    }
    orderedSlots.push({ kind: 'back-cover' });

    const sheets: SheetPair[] = [];
    for (let i = 0; i < orderedSlots.length; i += 2) {
      sheets.push({
        sheetIndex: i / 2,
        front: orderedSlots[i],
        back: orderedSlots[i + 1],
      });
    }

    return { sheets, flatPages: orderedSlots };
  }, [book]);

  const { sheets, flatPages } = buildSheetsAndPages();
  const totalSheets = sheets.length;

  useEffect(() => {
    if (book) {
      setFlippedCount(0);
      setActiveFlipSheet(null);
      setMobilePageIndex(0);
      setZoom(1);
      setShowInfoPanel(false);
      setDownloadError(null);
      setIsDownloadingPdf(false);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
      if (flipTimerRef.current) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, [book]);

  const triggerSound = useCallback(() => {
    if (soundEnabled) {
      playPageFlipSound();
    }
  }, [soundEnabled]);

  const goNextDesktop = useCallback(() => {
    if (flippedCount >= totalSheets) return;
    const sheetTurning = flippedCount;
    setActiveFlipSheet(sheetTurning);
    setFlippedCount((prev) => Math.min(totalSheets, prev + 1));
    triggerSound();

    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    flipTimerRef.current = window.setTimeout(() => {
      setActiveFlipSheet(null);
    }, 840);
  }, [flippedCount, totalSheets, triggerSound]);

  const goPrevDesktop = useCallback(() => {
    if (flippedCount <= 0) return;
    const sheetTurning = flippedCount - 1;
    setActiveFlipSheet(sheetTurning);
    setFlippedCount((prev) => Math.max(0, prev - 1));
    triggerSound();

    if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    flipTimerRef.current = window.setTimeout(() => {
      setActiveFlipSheet(null);
    }, 840);
  }, [flippedCount, triggerSound]);

  const goNextMobile = useCallback(() => {
    if (mobilePageIndex >= flatPages.length - 1) return;
    setMobileFlipDir('next');
    setMobilePageIndex((prev) => Math.min(flatPages.length - 1, prev + 1));
    triggerSound();
  }, [mobilePageIndex, flatPages.length, triggerSound]);

  const goPrevMobile = useCallback(() => {
    if (mobilePageIndex <= 0) return;
    setMobileFlipDir('prev');
    setMobilePageIndex((prev) => Math.max(0, prev - 1));
    triggerSound();
  }, [mobilePageIndex, triggerSound]);

  // Keyboard navigation
  useEffect(() => {
    if (!book) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        if (window.innerWidth >= 768) goNextDesktop();
        else goNextMobile();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (window.innerWidth >= 768) goPrevDesktop();
        else goPrevMobile();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [book, onClose, goNextDesktop, goPrevDesktop, goNextMobile, goPrevMobile]);

  if (!book) return null;

  const isValidExternalUrl = (url?: string) => {
    if (!url) return false;
    return /^https?:\/\//i.test(url.trim());
  };

  const renderPageFace = (page: PageData, side: 'left' | 'right') => {
    if (page.kind === 'front-cover') {
      return (
        <div className="w-full h-full rounded-r-xl overflow-hidden shadow-2xl border border-slate-900/20 relative">
          <BookCoverArtwork book={book} />
          <div className="absolute bottom-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-slate-950/65 backdrop-blur-sm text-white text-[11px] font-bold flex items-center gap-1.5 border border-white/20">
            <span>{lang === 'id' ? 'Klik untuk membuka' : 'Click to open'}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>
      );
    }

    if (page.kind === 'back-cover') {
      return (
        <div className="w-full h-full rounded-l-xl overflow-hidden bg-gradient-to-br from-brand-navy via-slate-900 to-slate-950 text-white p-6 sm:p-8 flex flex-col justify-between border border-slate-800 relative">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-black/35" />
          <div className="space-y-2">
            <span className="inline-block px-2.5 py-0.5 rounded bg-brand-orange/20 text-brand-orange text-[10px] font-bold uppercase tracking-widest border border-brand-orange/30">
              Perpustakaan Remda Pustaka
            </span>
            <h4 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
              {book.title}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">{book.synopsis}</p>
          </div>

          <div className="space-y-3 border-t border-white/15 pt-4 text-xs text-slate-300">
            <p className="font-semibold text-white">UPT SD Negeri Remen 2</p>
            <p className="text-[11px] text-slate-400">
              Kecamatan Jenu, Kabupaten Tuban · Gerakan Literasi Sekolah
            </p>
            {isValidExternalUrl(book.pdfUrl) && (
              <div className="space-y-1.5">
                <button
                  type="button"
                  disabled={isDownloadingPdf}
                  onClick={async (e) => {
                    e.stopPropagation();
                    if (!book.pdfUrl || isDownloadingPdf) return;
                    setIsDownloadingPdf(true);
                    setDownloadError(null);
                    try {
                      const res = await triggerVerifiedDownload({
                        url: book.pdfUrl,
                        title: book.title,
                        fileType: 'pdf',
                      });
                      if (!res.ok) {
                        setDownloadError(res.error || 'Gagal mengunduh berkas PDF.');
                      }
                    } finally {
                      setIsDownloadingPdf(false);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-primary text-slate-950 font-bold text-xs hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>
                    {isDownloadingPdf
                      ? (lang === 'id' ? 'Mengunduh...' : 'Downloading...')
                      : (lang === 'id' ? 'Unduh PDF Asli' : 'Download PDF')}
                  </span>
                  {isDownloadingPdf ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                </button>
                {downloadError && (
                  <p className="text-[11px] text-rose-300 leading-snug">{downloadError}</p>
                )}
              </div>
            )}
          </div>
        </div>
      );
    }

    const paperClass = side === 'left' ? 'flipbook-paper-left rounded-l-lg' : 'flipbook-paper-right rounded-r-lg';
    const cornerCueSide = side === 'left' ? 'left-3 bottom-3' : 'right-3 bottom-3';

    if (page.kind === 'identity') {
      return (
        <div
          className={`w-full h-full ${paperClass} text-slate-800 dark:text-slate-100 p-5 sm:p-7 flex flex-col justify-between border border-amber-900/15 dark:border-slate-700 overflow-y-auto relative`}
        >
          <div className="space-y-4">
            <div className="border-b border-amber-900/15 dark:border-slate-700 pb-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                {lang === 'id' ? 'Identitas Koleksi Buku Digital' : 'Digital Book Identity'}
              </span>
              <h3 className="font-display font-extrabold text-base sm:text-lg text-brand-navy dark:text-white leading-snug mt-1">
                {book.title}
              </h3>
            </div>

            <dl className="grid grid-cols-1 gap-2.5 text-xs sm:text-[13px]">
              <div className="flex items-start gap-2.5">
                <User className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <dt className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                    {lang === 'id' ? 'Penulis' : 'Author'}
                  </dt>
                  <dd className="font-semibold">{book.author}</dd>
                </div>
              </div>
              {book.publisher && (
                <div className="flex items-start gap-2.5">
                  <Building2 className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                      {lang === 'id' ? 'Penerbit' : 'Publisher'}
                    </dt>
                    <dd className="font-semibold">{book.publisher}</dd>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-2">
                {book.year && (
                  <div className="flex items-start gap-2">
                    <Calendar className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                        {lang === 'id' ? 'Tahun Terbit' : 'Year'}
                      </dt>
                      <dd className="font-semibold tabular-nums">{book.year}</dd>
                    </div>
                  </div>
                )}
                {book.gradeLevel && (
                  <div className="flex items-start gap-2">
                    <GraduationCap className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                        {lang === 'id' ? 'Sasaran' : 'Target'}
                      </dt>
                      <dd className="font-semibold">{book.gradeLevel}</dd>
                    </div>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-start gap-2">
                  <Layers className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                      {lang === 'id' ? 'Halaman' : 'Pages'}
                    </dt>
                    <dd className="font-semibold tabular-nums">
                      {book.pagesCount || book.pages.length} {lang === 'id' ? 'Halaman' : 'Pages'}
                    </dd>
                  </div>
                </div>
                {book.isbn && (
                  <div className="flex items-start gap-2">
                    <Hash className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                        ISBN
                      </dt>
                      <dd className="font-mono text-[11px] font-semibold tabular-nums">{book.isbn}</dd>
                    </div>
                  </div>
                )}
              </div>
            </dl>

            <div className="pt-2 border-t border-amber-900/10 dark:border-slate-700/70">
              <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mb-1">
                {lang === 'id' ? 'Sinopsis Singkat' : 'Synopsis'}
              </p>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {book.synopsis}
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-amber-900/10 dark:border-slate-700/70 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
            <span>Remda Pustaka · UPT SDN Remen 2</span>
            <span className="font-mono">i</span>
          </div>
        </div>
      );
    }

    if (page.kind === 'end-note') {
      return (
        <div
          className={`w-full h-full ${paperClass} text-slate-800 dark:text-slate-100 p-6 sm:p-8 flex flex-col items-center justify-center text-center border border-amber-900/15 dark:border-slate-700 space-y-4`}
        >
          <div className="h-12 w-12 rounded-2xl bg-brand-primary/15 text-brand-primary flex items-center justify-center">
            <BookOpen className="h-6 w-6" />
          </div>
          <div className="space-y-1.5 max-w-xs">
            <h4 className="font-display font-bold text-base text-brand-navy dark:text-white">
              {lang === 'id' ? 'Selesai Membaca' : 'Finished Reading'}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'id'
                ? 'Terima kasih telah membaca koleksi digital Perpustakaan Remda Pustaka. Terus tumbuhkan semangat literasi setiap hari!'
                : 'Thank you for reading a digital book from Remda Pustaka Library.'}
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setFlippedCount(0);
              setMobilePageIndex(0);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-navy text-white text-xs font-bold hover:bg-brand-primary transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{lang === 'id' ? 'Baca dari Awal' : 'Read from Start'}</span>
          </button>
        </div>
      );
    }

    // Standard readable content page
    return (
      <div
        className={`w-full h-full ${paperClass} text-slate-800 dark:text-slate-100 p-5 sm:p-7 lg:p-8 flex flex-col justify-between border border-amber-900/15 dark:border-slate-700 relative overflow-hidden`}
      >
        {/* Top running header */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-amber-900/10 dark:border-slate-700/70 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          <span className="truncate">{book.title}</span>
          <span className="shrink-0 tabular-nums">
            {lang === 'id' ? `Hal. ${page.pageNumber}` : `P. ${page.pageNumber}`}
          </span>
        </div>

        {/* Page body */}
        <div className="flex-1 overflow-y-auto py-4 pr-1 space-y-3">
          {page.title && (
            <h4 className="font-display font-extrabold text-base sm:text-lg text-brand-navy dark:text-sky-300 leading-snug">
              {page.title}
            </h4>
          )}
          <div className="text-xs sm:text-[13.5px] lg:text-sm leading-[1.75] text-slate-700 dark:text-slate-200 whitespace-pre-line font-normal">
            {page.content}
          </div>
        </div>

        {/* Bottom folio & subtle turn cue */}
        <div className="pt-2.5 border-t border-amber-900/10 dark:border-slate-700/70 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <span className="font-mono tabular-nums font-bold">{page.pageNumber}</span>
          <span className="text-[10px] italic text-slate-400">
            {side === 'right'
              ? lang === 'id'
                ? 'Klik halaman untuk lanjut →'
                : 'Click page for next →'
              : lang === 'id'
                ? '← Klik untuk kembali'
                : '← Click for previous'}
          </span>
        </div>

        {/* Corner fold affordance cue */}
        <div
          className={`pointer-events-none absolute ${cornerCueSide} w-5 h-5 opacity-25`}
          aria-hidden="true"
        />
      </div>
    );
  };

  // Compute horizontal shift so closed cover / back cover appear centered
  const bookTranslateClass =
    flippedCount === 0
      ? '-translate-x-1/4'
      : flippedCount >= totalSheets
        ? 'translate-x-1/4'
        : 'translate-x-0';

  const currentSpreadLabel =
    flippedCount === 0
      ? lang === 'id'
        ? 'Sampul Depan'
        : 'Front Cover'
      : flippedCount >= totalSheets
        ? lang === 'id'
          ? 'Sampul Belakang'
          : 'Back Cover'
        : `${lang === 'id' ? 'Lembar' : 'Spread'} ${flippedCount} / ${totalSheets - 1}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex flex-col justify-between select-none"
      role="dialog"
      aria-modal="true"
      aria-label={book.title}
    >
      {/* Top Toolbar */}
      <header className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-slate-900/90 border-b border-white/10 text-white z-30">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-9 w-9 rounded-xl bg-brand-primary/20 text-brand-primary flex items-center justify-center shrink-0">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-base text-white truncate">
              {book.title}
            </h3>
            <p className="text-[11px] text-slate-400 truncate">
              {book.author} · {book.category}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowInfoPanel((prev) => !prev)}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              showInfoPanel
                ? 'bg-brand-primary text-slate-950'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            <Info className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{lang === 'id' ? 'Identitas' : 'Book Info'}</span>
          </button>

          <div className="hidden md:flex items-center bg-white/10 rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
              className="p-1.5 rounded hover:bg-white/10 text-white cursor-pointer"
              title="Zoom out"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="px-2 text-[11px] font-mono tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
              className="p-1.5 rounded hover:bg-white/10 text-white cursor-pointer"
              title="Zoom in"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title={soundEnabled ? 'Matikan suara halaman' : 'Aktifkan suara halaman'}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4 text-brand-primary" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-rose-500/20 hover:bg-rose-500 text-rose-200 hover:text-white transition-colors cursor-pointer"
            aria-label={lang === 'id' ? 'Tutup flipbook' : 'Close flipbook'}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Stage */}
      <div className="relative flex-1 flex items-center justify-center p-3 sm:p-6 overflow-hidden">
        {/* Info Popover Drawer */}
        {showInfoPanel && (
          <div className="absolute top-4 right-4 z-40 w-[calc(100%-2rem)] max-w-sm bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-orange">
                  {lang === 'id' ? 'Detail Identitas Buku' : 'Book Details'}
                </span>
                <h4 className="font-display font-bold text-base text-brand-navy dark:text-white leading-snug">
                  {book.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setShowInfoPanel(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="text-xs space-y-1.5 text-slate-600 dark:text-slate-300">
              <p><strong>Penulis:</strong> {book.author}</p>
              {book.publisher && <p><strong>Penerbit:</strong> {book.publisher}</p>}
              {book.year && <p><strong>Tahun Terbit:</strong> <span className="tabular-nums">{book.year}</span></p>}
              <p><strong>Kategori:</strong> {book.category}</p>
              {book.gradeLevel && <p><strong>Sasaran Kelas:</strong> {book.gradeLevel}</p>}
              {book.isbn && <p><strong>ISBN:</strong> <span className="font-mono tabular-nums">{book.isbn}</span></p>}
              <p className="pt-1 border-t border-slate-100 dark:border-slate-800 leading-relaxed">
                {book.synopsis}
              </p>
            </div>
          </div>
        )}

        {/* DESKTOP / TABLET 3D TWO-PAGE FLIPBOOK (>= md) */}
        <div
          className="hidden md:flex items-center justify-center w-full h-full flipbook-stage"
          style={{ transform: `scale(${zoom})`, transition: 'transform 200ms ease-out' }}
        >
          <div className="relative flex items-center gap-4 lg:gap-6">
            {/* Left Floating Arrow */}
            <button
              type="button"
              onClick={goPrevDesktop}
              disabled={flippedCount === 0}
              className="h-11 w-11 rounded-full bg-white/10 hover:bg-brand-primary hover:text-slate-950 disabled:opacity-20 disabled:pointer-events-none text-white flex items-center justify-center transition-all cursor-pointer shrink-0 z-30"
              aria-label={lang === 'id' ? 'Halaman sebelumnya' : 'Previous page'}
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* 3D Book Container */}
            <div
              className={`relative w-[660px] lg:w-[820px] xl:w-[900px] h-[440px] lg:h-[520px] xl:h-[560px] flipbook-book ${bookTranslateClass}`}
            >
              {/* Soft tabletop shadow */}
              <div
                className={`pointer-events-none absolute -bottom-5 left-4 right-4 h-7 bg-black/55 blur-xl rounded-full transition-opacity duration-500 ${
                  flippedCount === 0 || flippedCount >= totalSheets ? 'opacity-60' : 'opacity-90'
                }`}
              />

              {/* Central Spine Shadow when book is open */}
              {flippedCount > 0 && flippedCount < totalSheets && (
                <div className="pointer-events-none absolute inset-y-1 left-1/2 -translate-x-1/2 w-5 bg-gradient-to-r from-black/30 via-black/45 to-black/30 z-40 blur-[1px] rounded-full" />
              )}

              {/* Physical Double-Sided Sheets */}
              {sheets.map((sheet) => {
                const isFlipped = sheet.sheetIndex < flippedCount;
                const isActiveTurning = activeFlipSheet === sheet.sheetIndex;

                // Ensure correct stacking order for both unflipped right stack and flipped left stack
                const zIndex = isActiveTurning
                  ? totalSheets + 20
                  : isFlipped
                    ? sheet.sheetIndex + 1
                    : totalSheets - sheet.sheetIndex;

                return (
                  <div
                    key={sheet.sheetIndex}
                    className="flipbook-sheet"
                    style={{
                      transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                      zIndex,
                    }}
                  >
                    {/* Front side (Right page when sheet is on the right stack) */}
                    <div
                      className="flipbook-face cursor-pointer"
                      onClick={goNextDesktop}
                    >
                      {renderPageFace(sheet.front, 'right')}
                    </div>

                    {/* Back side (Left page when sheet is flipped to the left stack) */}
                    <div
                      className="flipbook-face flipbook-face-back cursor-pointer"
                      onClick={goPrevDesktop}
                    >
                      {renderPageFace(sheet.back, 'left')}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Floating Arrow */}
            <button
              type="button"
              onClick={goNextDesktop}
              disabled={flippedCount >= totalSheets}
              className="h-11 w-11 rounded-full bg-white/10 hover:bg-brand-primary hover:text-slate-950 disabled:opacity-20 disabled:pointer-events-none text-white flex items-center justify-center transition-all cursor-pointer shrink-0 z-30"
              aria-label={lang === 'id' ? 'Halaman berikutnya' : 'Next page'}
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* MOBILE SINGLE-PAGE 3D FLIP VIEW (< md) */}
        <div
          className="md:hidden w-full max-w-[380px] h-[490px] sm:h-[530px] flex items-center justify-center relative"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartXRef.current === null) return;
            const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (deltaX < -45) goNextMobile();
            else if (deltaX > 45) goPrevMobile();
          }}
        >
          <div
            key={mobilePageIndex}
            className={`w-full h-full shadow-2xl rounded-xl ${
              mobileFlipDir === 'next' ? 'animate-single-flip-next' : 'animate-single-flip-prev'
            }`}
            onClick={() => {
              if (mobilePageIndex < flatPages.length - 1) goNextMobile();
            }}
          >
            {renderPageFace(
              flatPages[mobilePageIndex] || { kind: 'front-cover' },
              mobilePageIndex % 2 === 0 ? 'right' : 'left'
            )}
          </div>
        </div>
      </div>

      {/* Bottom Scrubber & Navigation Bar */}
      <footer className="px-4 sm:px-6 py-3 bg-slate-900/95 border-t border-white/10 text-white flex flex-wrap items-center justify-between gap-3 z-30">
        {/* Mobile Controls */}
        <div className="flex md:hidden items-center justify-between w-full gap-3">
          <button
            type="button"
            onClick={goPrevMobile}
            disabled={mobilePageIndex === 0}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{lang === 'id' ? 'Sebelumnya' : 'Prev'}</span>
          </button>

          <span className="text-xs font-mono tabular-nums text-slate-300">
            {mobilePageIndex + 1} / {flatPages.length}
          </span>

          <button
            type="button"
            onClick={goNextMobile}
            disabled={mobilePageIndex >= flatPages.length - 1}
            className="px-3.5 py-2 rounded-xl bg-brand-primary text-slate-950 disabled:opacity-30 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <span>{lang === 'id' ? 'Berikutnya' : 'Next'}</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Spread Scrubber */}
        <div className="hidden md:flex items-center justify-between w-full gap-4">
          <button
            type="button"
            onClick={() => {
              setFlippedCount(0);
              triggerSound();
            }}
            disabled={flippedCount === 0}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{lang === 'id' ? 'Sampul Depan' : 'Front Cover'}</span>
          </button>

          <div className="flex items-center gap-2">
            {Array.from({ length: totalSheets + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setFlippedCount(idx);
                  triggerSound();
                }}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  flippedCount === idx
                    ? 'w-7 bg-brand-primary'
                    : 'w-2.5 bg-white/25 hover:bg-white/50'
                }`}
                aria-label={`Posisi halaman ${idx + 1}`}
              />
            ))}
          </div>

          <div className="text-xs font-mono tabular-nums text-slate-300 min-w-[120px] text-right">
            {currentSpreadLabel}
          </div>
        </div>
      </footer>
    </div>
  );
}
