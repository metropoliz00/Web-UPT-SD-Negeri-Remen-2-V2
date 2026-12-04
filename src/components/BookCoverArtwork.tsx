import React, { useState } from 'react';
import { BookOpen, Compass, Cpu, HeartHandshake, Calculator, Sparkles, Sprout } from 'lucide-react';
import { DigitalBookItem } from '../types';

interface BookCoverArtworkProps {
  book: DigitalBookItem;
  compact?: boolean;
}

const ACCENT_THEMES: Record<
  NonNullable<DigitalBookItem['accentColor']>,
  {
    bg: string;
    spine: string;
    badgeBg: string;
    accentLine: string;
    motifColor: string;
  }
> = {
  sky: {
    bg: 'from-sky-600 via-sky-700 to-blue-900',
    spine: 'bg-blue-950/60',
    badgeBg: 'bg-white/20 text-white border-white/25',
    accentLine: 'bg-amber-300',
    motifColor: 'text-sky-100/20',
  },
  emerald: {
    bg: 'from-emerald-600 via-teal-700 to-emerald-950',
    spine: 'bg-emerald-950/70',
    badgeBg: 'bg-white/20 text-white border-white/25',
    accentLine: 'bg-lime-300',
    motifColor: 'text-emerald-100/20',
  },
  navy: {
    bg: 'from-blue-800 via-indigo-900 to-slate-950',
    spine: 'bg-slate-950/75',
    badgeBg: 'bg-sky-400/20 text-sky-100 border-sky-300/30',
    accentLine: 'bg-sky-300',
    motifColor: 'text-sky-200/20',
  },
  orange: {
    bg: 'from-orange-500 via-amber-600 to-orange-900',
    spine: 'bg-orange-950/65',
    badgeBg: 'bg-white/20 text-white border-white/25',
    accentLine: 'bg-amber-200',
    motifColor: 'text-amber-100/20',
  },
  amber: {
    bg: 'from-amber-500 via-yellow-600 to-amber-900',
    spine: 'bg-amber-950/65',
    badgeBg: 'bg-slate-950/25 text-white border-white/25',
    accentLine: 'bg-white',
    motifColor: 'text-amber-100/20',
  },
  rose: {
    bg: 'from-rose-600 via-pink-700 to-rose-950',
    spine: 'bg-rose-950/70',
    badgeBg: 'bg-white/20 text-white border-white/25',
    accentLine: 'bg-amber-200',
    motifColor: 'text-rose-100/20',
  },
};

function getThemeIcon(category: string, className: string) {
  const lower = category.toLowerCase();
  if (lower.includes('sains') || lower.includes('alam') || lower.includes('toga')) {
    return <Sprout className={className} />;
  }
  if (lower.includes('digital') || lower.includes('coding') || lower.includes('tekno')) {
    return <Cpu className={className} />;
  }
  if (lower.includes('karakter') || lower.includes('moral') || lower.includes('agama')) {
    return <HeartHandshake className={className} />;
  }
  if (lower.includes('numerasi') || lower.includes('matematika')) {
    return <Calculator className={className} />;
  }
  if (lower.includes('budaya') || lower.includes('batik') || lower.includes('seni')) {
    return <Sparkles className={className} />;
  }
  if (lower.includes('cerita') || lower.includes('pesisir')) {
    return <Compass className={className} />;
  }
  return <BookOpen className={className} />;
}

export default function BookCoverArtwork({ book, compact = false }: BookCoverArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = ACCENT_THEMES[book.accentColor || 'navy'] || ACCENT_THEMES.navy;
  const hasCustomCover = Boolean(book.coverUrl && book.coverUrl.trim() !== '' && !imgFailed);

  if (hasCustomCover) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-slate-900 select-none">
        <img
          src={book.coverUrl}
          alt={book.title}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
        {/* Physical spine shadow overlay */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-3.5 w-px bg-white/25" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${theme.bg} text-white overflow-hidden select-none flex flex-col justify-between ${
        compact ? 'p-3.5 sm:p-4' : 'p-5 sm:p-7'
      }`}
    >
      {/* Left hardcover binding spine */}
      <div className={`pointer-events-none absolute inset-y-0 left-0 w-3.5 sm:w-4 ${theme.spine}`} />
      <div className="pointer-events-none absolute inset-y-0 left-3.5 sm:left-4 w-px bg-white/25" />

      {/* Subtle decorative border frame inside cover */}
      <div className="pointer-events-none absolute inset-2.5 sm:inset-3.5 border border-white/20 rounded-lg" />

      {/* Large faint thematic illustration motif */}
      <div className={`pointer-events-none absolute -right-4 top-1/2 -translate-y-1/2 ${theme.motifColor}`}>
        {getThemeIcon(book.category, compact ? 'h-28 w-28' : 'h-44 w-44')}
      </div>

      {/* Top publisher badge */}
      <div className="relative z-10 pl-2 flex items-center justify-between gap-2">
        <span
          className={`inline-block border rounded-md px-2 py-0.5 font-bold uppercase tracking-wider leading-tight ${theme.badgeBg} ${
            compact ? 'text-[9px]' : 'text-[10px] sm:text-[11px]'
          }`}
        >
          {book.category}
        </span>
        {book.gradeLevel && (
          <span
            className={`font-semibold text-white/85 uppercase tracking-wide ${
              compact ? 'text-[9px]' : 'text-[10px]'
            }`}
          >
            {book.gradeLevel}
          </span>
        )}
      </div>

      {/* Center Book Title Block */}
      <div className="relative z-10 pl-2 my-auto space-y-2.5">
        <div className={`h-1 w-10 rounded-full ${theme.accentLine}`} />
        <h4
          className={`font-display font-extrabold tracking-tight leading-snug text-white drop-shadow-sm break-words ${
            compact ? 'text-sm sm:text-[15px] line-clamp-3' : 'text-lg sm:text-2xl lg:text-[1.65rem]'
          }`}
        >
          {book.title}
        </h4>
        <div className="flex items-center gap-1.5 text-white/80">
          {getThemeIcon(book.category, compact ? 'h-3.5 w-3.5 shrink-0' : 'h-4 w-4 shrink-0')}
          <span className={`font-medium truncate ${compact ? 'text-[11px]' : 'text-xs sm:text-sm'}`}>
            {book.author}
          </span>
        </div>
      </div>

      {/* Bottom Footer Imprint */}
      <div className="relative z-10 pl-2 pt-2 border-t border-white/15 flex items-center justify-between gap-2 text-white/80">
        <span className={`font-bold uppercase tracking-widest truncate ${compact ? 'text-[8.5px]' : 'text-[10px]'}`}>
          Remda Pustaka
        </span>
        {book.year && (
          <span className={`font-mono tabular-nums ${compact ? 'text-[9px]' : 'text-[10px]'}`}>
            {book.year}
          </span>
        )}
      </div>
    </div>
  );
}
