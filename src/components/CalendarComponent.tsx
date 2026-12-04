import React, { useState, useEffect, useMemo } from 'react';
import {
  format,
  isSameDay,
  parseISO,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  isSameMonth,
  getDay,
} from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import {
  AgendaItem,
  KalenderPendidikanItem,
  SEBCalendarSettings,
} from '../types';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Calendar as CalendarIcon,
  Loader2,
  BookOpen,
  Flag,
  Sparkles,
  CalendarCheck,
  ListFilter,
} from 'lucide-react';
import { getAgendas, addAgenda, deleteAgenda, isSupabaseConfigured } from '../supabase';
import { useCMS } from '../context/CMSContext';
import { getSEBEventsForYear, SEBEvent } from '../data/indonesianHolidaysSEB';

interface CalendarComponentProps {
  lang: 'id' | 'en';
  agenda: AgendaItem[];
  kalenderPendidikan?: KalenderPendidikanItem[];
  sebSettings?: SEBCalendarSettings;
}

interface DayComputedEvents {
  liburNasional: SEBEvent[];
  cutiBersama: SEBEvent[];
  hariBesar: SEBEvent[];
  kalenderPendidikan: KalenderPendidikanItem[];
  agendas: AgendaItem[];
}

export default function CalendarComponent({
  lang,
  agenda: initialAgenda,
  kalenderPendidikan: propKalenderPendidikan,
  sebSettings: propSebSettings,
}: CalendarComponentProps) {
  const { isLoggedIn, content, updateContentField } = useCMS();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [nagerHolidays, setNagerHolidays] = useState<SEBEvent[]>([]);
  const [dbAgendas, setDbAgendas] = useState<AgendaItem[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newAgenda, setNewAgenda] = useState({ title: '', description: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [detailTab, setDetailTab] = useState<'date' | 'month'>('date');

  const kalenderPendidikan =
    propKalenderPendidikan ?? content.kalenderPendidikan ?? [];
  const sebSettings = propSebSettings ??
    content.sebSettings ?? {
      showLiburNasional: true,
      showCutiBersama: true,
      showHariBesar: true,
    };

  // Fetch DB agendas if Supabase is configured
  const fetchAgendas = async () => {
    if (!isSupabaseConfigured) return;
    setIsLoading(true);
    try {
      const rows = await getAgendas();
      const formatted: AgendaItem[] = rows.map((a) => ({
        id: a.id,
        date: a.date,
        title: a.title,
        description: a.description || '',
        color: a.color || 'primary',
      }));
      setDbAgendas(formatted);
    } catch (err) {
      console.error('Failed to fetch agendas:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAgendas();
  }, []);

  // Merge CMS agenda + Supabase agenda table cleanly (deduplicated by date + title)
  const mergedAgendas = useMemo<AgendaItem[]>(() => {
    const map = new Map<string, AgendaItem>();
    [...(initialAgenda || []), ...dbAgendas].forEach((item) => {
      if (!item || !item.date) return;
      const key = `${item.date}::${(item.title || '').trim().toLowerCase()}`;
      if (!map.has(key)) {
        map.set(key, item);
      }
    });
    return Array.from(map.values()).sort((a, b) => a.date.localeCompare(b.date));
  }, [initialAgenda, dbAgendas]);

  // Optional live enrichment for years outside 2025-2027 without blocking offline or SEB data
  const currentYear = currentDate.getFullYear();
  useEffect(() => {
    if (currentYear >= 2025 && currentYear <= 2027) {
      setNagerHolidays([]);
      return;
    }
    let active = true;
    fetch(`https://date.nager.at/api/v3/PublicHolidays/${currentYear}/ID`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data: { date: string; localName: string }[]) => {
        if (!active || !Array.isArray(data)) return;
        setNagerHolidays(
          data.map((h) => ({
            date: h.date,
            title: h.localName,
            type: 'libur_nasional',
            sourceLabel: 'Libur Nasional (Nager API)',
          }))
        );
      })
      .catch(() => {
        if (active) setNagerHolidays([]);
      });
    return () => {
      active = false;
    };
  }, [currentYear]);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 }); // Starts Monday
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const calendarDays = useMemo(
    () => eachDayOfInterval({ start: startDate, end: endDate }),
    [startDate.getTime(), endDate.getTime()]
  );

  // Collect SEB events for all years visible on the calendar grid (e.g. Dec/Jan overlap)
  const sebEventsMap = useMemo(() => {
    const years = new Set<number>([
      startDate.getFullYear(),
      currentDate.getFullYear(),
      endDate.getFullYear(),
      selectedDate.getFullYear(),
    ]);
    const combined: SEBEvent[] = [];
    years.forEach((yr) => {
      combined.push(...getSEBEventsForYear(yr, sebSettings));
    });
    if (sebSettings.showLiburNasional) {
      nagerHolidays.forEach((nh) => {
        if (!combined.some((c) => c.date === nh.date && c.type === 'libur_nasional')) {
          combined.push(nh);
        }
      });
    }

    const byDate = new Map<string, SEBEvent[]>();
    combined.forEach((ev) => {
      const list = byDate.get(ev.date) || [];
      list.push(ev);
      byDate.set(ev.date, list);
    });
    return byDate;
  }, [
    startDate,
    currentDate,
    endDate,
    selectedDate,
    sebSettings.showLiburNasional,
    sebSettings.showCutiBersama,
    sebSettings.showHariBesar,
    nagerHolidays,
  ]);

  const getEventsForDateStr = (dateStr: string): DayComputedEvents => {
    const sebList = sebEventsMap.get(dateStr) || [];
    const liburNasional = sebList.filter((e) => e.type === 'libur_nasional');
    const cutiBersama = sebList.filter((e) => e.type === 'cuti_bersama');
    const hariBesar = sebList.filter((e) => e.type === 'hari_besar');

    const kaldik = kalenderPendidikan.filter((item) => {
      if (!item.startDate) return false;
      const end = item.endDate && item.endDate >= item.startDate ? item.endDate : item.startDate;
      return dateStr >= item.startDate && dateStr <= end;
    });

    const dayAgendas = mergedAgendas.filter((item) => {
      try {
        return format(parseISO(item.date), 'yyyy-MM-dd') === dateStr;
      } catch {
        return item.date === dateStr;
      }
    });

    return {
      liburNasional,
      cutiBersama,
      hariBesar,
      kalenderPendidikan: kaldik,
      agendas: dayAgendas,
    };
  };

  const selectedDateStr = format(selectedDate, 'yyyy-MM-dd');
  const selectedEvents = getEventsForDateStr(selectedDateStr);

  // Monthly chronological summary for the "Ringkasan Bulan Ini" tab
  const monthlySummary = useMemo(() => {
    const mStart = format(monthStart, 'yyyy-MM-dd');
    const mEnd = format(monthEnd, 'yyyy-MM-dd');

    const sebItems: {
      date: string;
      title: string;
      kind: 'libur_nasional' | 'cuti_bersama' | 'hari_besar';
      badge: string;
    }[] = [];

    sebEventsMap.forEach((list, dateStr) => {
      if (dateStr >= mStart && dateStr <= mEnd) {
        list.forEach((ev) => {
          sebItems.push({
            date: dateStr,
            title: ev.title,
            kind: ev.type,
            badge:
              ev.type === 'libur_nasional'
                ? 'Libur Nasional'
                : ev.type === 'cuti_bersama'
                ? 'Cuti Bersama'
                : 'Hari Besar',
          });
        });
      }
    });

    const kaldikItems = kalenderPendidikan.filter((k) => {
      const end = k.endDate && k.endDate >= k.startDate ? k.endDate : k.startDate;
      return k.startDate <= mEnd && end >= mStart;
    });

    const agendaItems = mergedAgendas.filter(
      (a) => a.date >= mStart && a.date <= mEnd
    );

    sebItems.sort((a, b) => a.date.localeCompare(b.date));

    return { sebItems, kaldikItems, agendaItems };
  }, [monthStart, monthEnd, sebEventsMap, kalenderPendidikan, mergedAgendas]);

  const handleAddAgenda = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgenda.title.trim()) return;

    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const localItem: AgendaItem = {
      id: `agenda_${Date.now()}`,
      date: dateStr,
      title: newAgenda.title.trim(),
      description: newAgenda.description.trim(),
      color: 'primary',
    };

    try {
      setIsLoading(true);
      updateContentField('agenda', [...(content.agenda || []), localItem]);

      if (isSupabaseConfigured) {
        try {
          await addAgenda({
            date: localItem.date,
            title: localItem.title,
            description: localItem.description,
            color: 'primary',
          });
          await fetchAgendas();
        } catch (err) {
          console.warn('Supabase agenda insert skipped/failed, kept in CMS state:', err);
        }
      }

      setNewAgenda({ title: '', description: '' });
      setIsAdding(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAgenda = async (item: AgendaItem) => {
    if (!confirm(lang === 'id' ? 'Hapus agenda ini?' : 'Delete this agenda?')) return;

    try {
      setIsLoading(true);
      const nextCmsAgendas = (content.agenda || []).filter(
        (a) =>
          a.id !== item.id &&
          !(a.date === item.date && a.title.trim().toLowerCase() === item.title.trim().toLowerCase())
      );
      updateContentField('agenda', nextCmsAgendas);
      setDbAgendas((prev) => prev.filter((a) => a.id !== item.id));

      if (isSupabaseConfigured && !item.id.startsWith('agenda_')) {
        try {
          await deleteAgenda(item.id);
        } catch (err) {
          console.warn('Supabase deleteAgenda warning:', err);
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  const formatDateShort = (iso: string) => {
    try {
      return format(parseISO(iso), 'd MMM yyyy', {
        locale: lang === 'id' ? idLocale : undefined,
      });
    } catch {
      return iso;
    }
  };

  const hasAnySelectedEvent =
    selectedEvents.liburNasional.length > 0 ||
    selectedEvents.cutiBersama.length > 0 ||
    selectedEvents.hariBesar.length > 0 ||
    selectedEvents.kalenderPendidikan.length > 0 ||
    selectedEvents.agendas.length > 0;

  return (
    <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 lg:p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 w-full">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Month Calendar Grid */}
        <div className="xl:col-span-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                aria-label={lang === 'id' ? 'Bulan sebelumnya' : 'Previous month'}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 text-slate-700 dark:text-slate-200" />
              </button>
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-brand-navy dark:text-white min-w-[175px] text-center capitalize tabular-nums">
                {format(currentDate, 'MMMM yyyy', { locale: lang === 'id' ? idLocale : undefined })}
              </h2>
              <button
                type="button"
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
                aria-label={lang === 'id' ? 'Bulan berikutnya' : 'Next month'}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 text-slate-700 dark:text-slate-200" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const now = new Date();
                  setCurrentDate(now);
                  setSelectedDate(now);
                }}
                className="ml-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-primary hover:text-brand-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                {lang === 'id' ? 'Hari Ini' : 'Today'}
              </button>
            </div>

            {isLoggedIn && (
              <button
                type="button"
                onClick={() => {
                  setIsAdding(!isAdding);
                  setDetailTab('date');
                }}
                className="flex items-center justify-center gap-2 px-4 py-2 bg-brand-primary text-brand-navy rounded-xl hover:bg-brand-orange hover:text-white transition-colors font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>{lang === 'id' ? 'Tambah Agenda' : 'Add Agenda'}</span>
              </button>
            )}
          </div>

          {/* Color Legend Icons */}
          <div className="mb-4 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center gap-3">
            <span
              className="inline-flex items-center justify-center p-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/40 cursor-default"
              title={lang === 'id' ? 'Libur Nasional' : 'National Holiday'}
            >
              <span className="h-3 w-3 rounded-full bg-rose-500 inline-block" />
            </span>
            <span
              className="inline-flex items-center justify-center p-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/40 cursor-default"
              title={lang === 'id' ? 'Cuti Bersama' : 'Joint Leave'}
            >
              <span className="h-3 w-3 rounded-full bg-amber-500 inline-block" />
            </span>
            <span
              className="inline-flex items-center justify-center p-1.5 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 border border-teal-200 dark:border-teal-900/40 cursor-default"
              title={lang === 'id' ? 'Hari Besar Nasional' : 'National Day'}
            >
              <span className="h-3 w-3 rounded-full bg-teal-500 inline-block" />
            </span>
            <span
              className="inline-flex items-center justify-center p-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border border-sky-200 dark:border-sky-900/40 cursor-default"
              title={lang === 'id' ? 'Kalender Pendidikan' : 'Academic Calendar'}
            >
              <span className="h-3 w-3 rounded-full bg-sky-500 inline-block" />
            </span>
            <span
              className="inline-flex items-center justify-center p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/40 cursor-default"
              title={lang === 'id' ? 'Agenda Sekolah' : 'School Agenda'}
            >
              <span className="h-3 w-3 rounded-full bg-indigo-500 inline-block" />
            </span>
          </div>

          {isLoggedIn && (
            <div className="mb-4 p-3 bg-brand-bg dark:bg-slate-800/70 border border-brand-primary/30 rounded-xl text-xs font-semibold text-brand-navy dark:text-brand-light">
              {lang === 'id'
                ? 'Mode Edit Aktif: Klik tanggal di kalender untuk menambah Agenda Sekolah. Untuk mengatur Kalender Pendidikan & libur nasional, buka menu Sunting di bilah admin.'
                : 'Edit Mode Active: Click any date to add a School Agenda. Configure Education Calendar & holidays in the admin editor.'}
            </div>
          )}

          {isAdding && (
            <div className="mb-5 p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-brand-primary/30">
              <h3 className="font-bold text-brand-navy dark:text-white mb-3 flex items-center gap-2 text-sm sm:text-base">
                <CalendarIcon className="w-4 h-4 text-brand-primary" />
                <span>
                  {lang === 'id' ? 'Agenda Baru untuk' : 'New Agenda for'}{' '}
                  {format(selectedDate, 'd MMMM yyyy', {
                    locale: lang === 'id' ? idLocale : undefined,
                  })}
                </span>
              </h3>
              <form onSubmit={handleAddAgenda} className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1 block">
                    {lang === 'id' ? 'Judul Agenda' : 'Agenda Title'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={
                      lang === 'id' ? 'Contoh: Rapat Wali Murid' : 'Example: Parent Meeting'
                    }
                    value={newAgenda.title}
                    onChange={(e) => setNewAgenda({ ...newAgenda, title: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-primary outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase mb-1 block">
                    {lang === 'id' ? 'Deskripsi (Opsional)' : 'Description (Optional)'}
                  </label>
                  <textarea
                    placeholder={
                      lang === 'id' ? 'Tulis detail kegiatan...' : 'Write activity details...'
                    }
                    value={newAgenda.description}
                    onChange={(e) =>
                      setNewAgenda({ ...newAgenda, description: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-primary outline-none h-20 text-sm"
                  />
                </div>
                <div className="flex justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold text-xs sm:text-sm text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                  >
                    {lang === 'id' ? 'Batal' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="px-4 py-2 rounded-xl bg-brand-primary text-brand-navy font-bold text-xs sm:text-sm hover:bg-brand-orange hover:text-white transition-colors flex items-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isLoading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>{lang === 'id' ? 'Simpan Agenda' : 'Save Agenda'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day, idx) => (
              <div
                key={day}
                className={`text-center text-[11px] sm:text-xs font-bold uppercase py-2 ${
                  idx === 6
                    ? 'text-rose-500 dark:text-rose-400'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {day}
              </div>
            ))}

            {calendarDays.map((day, idx) => {
              const dateStr = format(day, 'yyyy-MM-dd');
              const events = getEventsForDateStr(dateStr);
              const isSelected = isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              const isCurrentMonth = isSameMonth(day, monthStart);
              const isSunday = getDay(day) === 0;

              const hasLiburNasional = events.liburNasional.length > 0;
              const hasCutiBersama = events.cutiBersama.length > 0;
              const hasKaldikHoliday = events.kalenderPendidikan.some((k) => k.isHoliday);
              const hasKaldikRegular = events.kalenderPendidikan.some((k) => !k.isHoliday);
              const hasHariBesar = events.hariBesar.length > 0;
              const hasAgenda = events.agendas.length > 0;

              const isSemesterHoliday = events.kalenderPendidikan.some(
                (k) => k.category === 'Libur Sekolah / Semester' && k.isHoliday
              );
              const isGeneralHoliday = (hasLiburNasional || hasKaldikHoliday) && !isSemesterHoliday;

              const isDayOff = hasLiburNasional || hasKaldikHoliday;

              // Determine cell surface & border priority
              let cellTheme =
                'bg-slate-50/70 dark:bg-slate-800/30 border-slate-100 dark:border-slate-800 hover:border-brand-primary/50';
              if (isSelected) {
                cellTheme =
                  'bg-brand-primary/15 dark:bg-brand-primary/20 border-brand-primary ring-2 ring-brand-primary/30';
              } else if (isSemesterHoliday) {
                cellTheme =
                  'bg-slate-200/80 dark:bg-slate-800/80 border-slate-300 dark:border-slate-700 hover:border-slate-400';
              } else if (isGeneralHoliday) {
                cellTheme =
                  'bg-rose-50/90 dark:bg-rose-950/35 border-rose-200 dark:border-rose-900/50 hover:border-rose-400';
              } else if (hasCutiBersama) {
                cellTheme =
                  'bg-amber-50/90 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50 hover:border-amber-400';
              } else if (hasKaldikRegular) {
                cellTheme =
                  'bg-sky-50/90 dark:bg-sky-950/30 border-sky-200 dark:border-sky-900/50 hover:border-sky-400';
              } else if (hasAgenda) {
                cellTheme =
                  'bg-indigo-50/80 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-900/50 hover:border-indigo-400';
              } else if (hasHariBesar) {
                cellTheme =
                  'bg-teal-50/70 dark:bg-teal-950/25 border-teal-200 dark:border-teal-900/40 hover:border-teal-400';
              } else if (isSunday) {
                cellTheme =
                  'bg-rose-50/30 dark:bg-rose-950/10 border-slate-100 dark:border-slate-800 hover:border-brand-primary/40';
              }

              // Stack compact badges (up to 2 visible chips per day cell on desktop)
              const cellTags: { label: string; cls: string }[] = [];
              events.liburNasional.forEach((h) =>
                cellTags.push({
                  label: h.title,
                  cls: 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300',
                })
              );
              events.cutiBersama.forEach((c) =>
                cellTags.push({
                  label: c.title,
                  cls: 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300',
                })
              );
              events.kalenderPendidikan.forEach((k) => {
                const isSem = k.category === 'Libur Sekolah / Semester' && k.isHoliday;
                cellTags.push({
                  label: k.title,
                  cls: isSem
                    ? 'bg-slate-300 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
                    : k.isHoliday
                    ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                    : 'bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300',
                });
              });
              events.hariBesar.forEach((hb) =>
                cellTags.push({
                  label: hb.title,
                  cls: 'bg-teal-100 dark:bg-teal-950/70 text-teal-800 dark:text-teal-300',
                })
              );
              events.agendas.forEach((ag) =>
                cellTags.push({
                  label: ag.title,
                  cls: 'bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300',
                })
              );

              return (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedDate(day);
                    setDetailTab('date');
                    if (isLoggedIn) {
                      setIsAdding(true);
                    }
                  }}
                  className={`relative h-20 sm:h-24 lg:h-28 p-1.5 sm:p-2 rounded-xl border transition-colors cursor-pointer group flex flex-col justify-between ${
                    !isCurrentMonth ? 'opacity-35' : ''
                  } ${cellTheme}`}
                >
                  <div className="flex justify-between items-start w-full">
                    <span
                      className={`text-xs sm:text-sm font-bold tabular-nums leading-none ${
                        isToday
                          ? 'inline-flex items-center justify-center h-6 w-6 rounded-full bg-brand-navy dark:bg-brand-primary text-white dark:text-slate-950 font-extrabold'
                          : isSelected
                          ? 'text-brand-primary font-extrabold'
                          : isDayOff || isSunday
                          ? 'text-rose-600 dark:text-rose-400 font-extrabold'
                          : hasCutiBersama
                          ? 'text-amber-700 dark:text-amber-400 font-extrabold'
                          : hasKaldikRegular
                          ? 'text-sky-700 dark:text-sky-400 font-extrabold'
                          : hasAgenda
                          ? 'text-indigo-700 dark:text-indigo-400 font-extrabold'
                          : 'text-slate-800 dark:text-slate-100'
                      }`}
                    >
                      {format(day, 'd')}
                    </span>

                    {/* Mobile compact indicators */}
                    <div className="flex gap-0.5 sm:hidden pt-0.5">
                      {(hasLiburNasional || hasKaldikHoliday) && (
                        <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                      )}
                      {hasCutiBersama && (
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                      )}
                      {hasKaldikRegular && (
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                      )}
                      {hasHariBesar && (
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                      )}
                      {hasAgenda && (
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      )}
                    </div>
                  </div>

                  {/* Desktop Event Labels */}
                  <div className="mt-1 space-y-1 hidden sm:block overflow-hidden flex-1 w-full select-none">
                    {cellTags.slice(0, 2).map((tag, tIdx) => (
                      <div
                        key={tIdx}
                        className={`text-[10px] leading-tight font-bold px-1.5 py-0.5 rounded truncate ${tag.cls}`}
                        title={tag.label}
                      >
                        {tag.label}
                      </div>
                    ))}
                    {cellTags.length > 2 && (
                      <div className="text-[10px] text-slate-600 dark:text-slate-300 font-bold px-1 tabular-nums">
                        +{cellTags.length - 2} {lang === 'id' ? 'lainnya' : 'more'}
                      </div>
                    )}
                  </div>

                  {/* Hover Tooltip */}
                  {cellTags.length > 0 && (
                    <div className="absolute z-30 hidden group-hover:block w-60 p-3 bg-white dark:bg-slate-800 shadow-xl rounded-xl border border-slate-200 dark:border-slate-700 -top-2 left-1/2 -translate-x-1/2 -translate-y-full pointer-events-none">
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 tabular-nums">
                        {format(day, 'd MMMM yyyy', {
                          locale: lang === 'id' ? idLocale : undefined,
                        })}
                      </p>
                      <div className="space-y-1.5">
                        {events.liburNasional.map((e, i) => (
                          <p key={`ln-${i}`} className="text-xs font-bold text-rose-600 dark:text-rose-400">
                            Libur Nasional: {e.title}
                          </p>
                        ))}
                        {events.cutiBersama.map((e, i) => (
                          <p key={`cb-${i}`} className="text-xs font-bold text-amber-700 dark:text-amber-400">
                            Cuti Bersama: {e.title}
                          </p>
                        ))}
                        {events.kalenderPendidikan.map((k, i) => (
                          <p
                            key={`kd-${i}`}
                            className={`text-xs font-bold ${
                              k.isHoliday
                                ? 'text-rose-600 dark:text-rose-400'
                                : 'text-sky-700 dark:text-sky-400'
                            }`}
                          >
                            {k.category}: {k.title}
                          </p>
                        ))}
                        {events.hariBesar.map((e, i) => (
                          <p key={`hb-${i}`} className="text-xs font-bold text-teal-700 dark:text-teal-400">
                            Hari Besar: {e.title}
                          </p>
                        ))}
                        {events.agendas.map((a, i) => (
                          <p key={`ag-${i}`} className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                            Agenda: {a.title}
                          </p>
                        ))}
                      </div>
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white dark:bg-slate-800 border-r border-b border-slate-200 dark:border-slate-700 rotate-45" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detail Panel (Selected Date + Monthly Summary) */}
        <div className="xl:col-span-4 xl:sticky xl:top-24 border-t xl:border-t-0 xl:border-l border-slate-200 dark:border-slate-800 pt-6 xl:pt-0 xl:pl-7 space-y-4">
          {/* Segmented Tab Switcher */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button
              type="button"
              onClick={() => setDetailTab('date')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                detailTab === 'date'
                  ? 'bg-white dark:bg-slate-900 text-brand-navy dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-brand-navy dark:hover:text-white'
              }`}
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>{lang === 'id' ? 'Detail Tanggal' : 'Date Detail'}</span>
            </button>
            <button
              type="button"
              onClick={() => setDetailTab('month')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                detailTab === 'month'
                  ? 'bg-white dark:bg-slate-900 text-brand-navy dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-brand-navy dark:hover:text-white'
              }`}
            >
              <ListFilter className="h-3.5 w-3.5" />
              <span>{lang === 'id' ? 'Ringkasan Bulan' : 'Month Summary'}</span>
            </button>
          </div>

          {detailTab === 'date' ? (
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {lang === 'id' ? 'Tanggal Dipilih' : 'Selected Date'}
                </p>
                <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy dark:text-white capitalize tabular-nums mt-0.5">
                  {format(selectedDate, 'EEEE, d MMMM yyyy', {
                    locale: lang === 'id' ? idLocale : undefined,
                  })}
                </h3>
              </div>

              {isLoading && mergedAgendas.length === 0 ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-7 h-7 text-brand-primary animate-spin" />
                </div>
              ) : hasAnySelectedEvent ? (
                <div className="space-y-3">
                  {/* 1. Libur Nasional SEB */}
                  {selectedEvents.liburNasional.map((item, i) => (
                    <div
                      key={`det-ln-${i}`}
                      className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-900/50 space-y-1"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                        <Flag className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.sourceLabel}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}

                  {/* 2. Cuti Bersama SEB */}
                  {selectedEvents.cutiBersama.map((item, i) => (
                    <div
                      key={`det-cb-${i}`}
                      className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 space-y-1"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                        <CalendarIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.sourceLabel}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}

                  {/* 3. Kalender Pendidikan CMS */}
                  {selectedEvents.kalenderPendidikan.map((item) => (
                    <div
                      key={`det-kd-${item.id}`}
                      className={`p-4 rounded-xl border space-y-1.5 ${
                        item.isHoliday
                          ? 'bg-rose-50/70 dark:bg-rose-950/25 border-rose-200 dark:border-rose-900/40'
                          : 'bg-sky-50 dark:bg-sky-950/30 border-sky-200 dark:border-sky-900/50'
                      }`}
                    >
                      <div
                        className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${
                          item.isHoliday
                            ? 'text-rose-600 dark:text-rose-400'
                            : 'text-sky-700 dark:text-sky-400'
                        }`}
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          Kalender Pendidikan · {item.category}
                        </span>
                      </div>
                      <h4 className="font-bold text-brand-navy dark:text-white text-sm sm:text-base">
                        {item.title}
                      </h4>
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                        {formatDateShort(item.startDate)}
                        {item.endDate && item.endDate !== item.startDate
                          ? ` s.d. ${formatDateShort(item.endDate)}`
                          : ''}
                      </p>
                      {item.description && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}

                  {/* 4. Hari Besar Nasional / Pendidikan */}
                  {selectedEvents.hariBesar.map((item, i) => (
                    <div
                      key={`det-hb-${i}`}
                      className="p-4 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900/40 space-y-1"
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.sourceLabel}</span>
                      </div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}

                  {/* 5. Agenda Sekolah */}
                  {selectedEvents.agendas.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 group relative"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="flex-1 min-w-0 space-y-1">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 block">
                            {lang === 'id' ? 'Agenda Sekolah' : 'School Agenda'}
                          </span>
                          <h4 className="font-bold text-brand-navy dark:text-white text-sm sm:text-base leading-snug">
                            {item.title}
                          </h4>
                          {item.description && (
                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {item.description}
                            </p>
                          )}
                        </div>
                        {isLoggedIn && (
                          <button
                            type="button"
                            onClick={() => handleDeleteAgenda(item)}
                            title={lang === 'id' ? 'Hapus agenda' : 'Delete agenda'}
                            className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-9 px-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700">
                  <CalendarIcon className="w-9 h-9 text-slate-300 dark:text-slate-600 mx-auto mb-2.5" />
                  <p className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                    {getDay(selectedDate) === 0
                      ? lang === 'id'
                        ? 'Hari Minggu (Akhir Pekan).'
                        : 'Sunday (Weekend).'
                      : lang === 'id'
                      ? 'Kegiatan belajar mengajar efektif berjalan normal sesuai jadwal.'
                      : 'Regular effective learning schedule.'}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {lang === 'id'
                      ? 'Tidak ada hari libur nasional atau agenda khusus tercatat pada tanggal ini.'
                      : 'No holiday or special agenda recorded on this date.'}
                  </p>
                  {isLoggedIn && (
                    <button
                      type="button"
                      onClick={() => setIsAdding(true)}
                      className="mt-4 text-brand-primary font-bold text-xs sm:text-sm hover:underline cursor-pointer"
                    >
                      + {lang === 'id' ? 'Tambah agenda pada tanggal ini' : 'Add agenda on this date'}
                    </button>
                  )}
                </div>
              )}
            </div>
          ) : (
            /* Monthly Summary Tab */
            <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'id'
                    ? 'Libur Nasional, Cuti Bersama & Hari Besar'
                    : 'Holidays & National Days'}{' '}
                  ({monthlySummary.sebItems.length})
                </h4>
                {monthlySummary.sebItems.length > 0 ? (
                  <div className="space-y-2">
                    {monthlySummary.sebItems.map((ev, i) => (
                      <button
                        key={`ms-${i}`}
                        type="button"
                        onClick={() => {
                          setSelectedDate(parseISO(ev.date));
                          setDetailTab('date');
                        }}
                        className="w-full text-left p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-primary transition-colors cursor-pointer bg-slate-50/70 dark:bg-slate-800/40"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                          <span
                            className={
                              ev.kind === 'libur_nasional'
                                ? 'text-rose-600 dark:text-rose-400'
                                : ev.kind === 'cuti_bersama'
                                ? 'text-amber-700 dark:text-amber-400'
                                : 'text-teal-700 dark:text-teal-400'
                            }
                          >
                            {ev.badge}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                            {formatDateShort(ev.date)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-brand-navy dark:text-white mt-0.5">
                          {ev.title}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-1">
                    {lang === 'id'
                      ? 'Tidak ada libur nasional, cuti bersama, atau hari besar bulan ini.'
                      : 'No holidays this month.'}
                  </p>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'id' ? 'Kalender Pendidikan (CMS)' : 'Education Calendar'} (
                  {monthlySummary.kaldikItems.length})
                </h4>
                {monthlySummary.kaldikItems.length > 0 ? (
                  <div className="space-y-2">
                    {monthlySummary.kaldikItems.map((k) => (
                      <button
                        key={`mk-${k.id}`}
                        type="button"
                        onClick={() => {
                          setSelectedDate(parseISO(k.startDate));
                          setDetailTab('date');
                        }}
                        className="w-full text-left p-3 rounded-xl border border-sky-200/80 dark:border-sky-900/50 hover:border-brand-primary transition-colors cursor-pointer bg-sky-50/50 dark:bg-sky-950/20"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                          <span
                            className={
                              k.isHoliday
                                ? 'text-rose-600 dark:text-rose-400'
                                : 'text-sky-700 dark:text-sky-400'
                            }
                          >
                            {k.category}
                          </span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                            {formatDateShort(k.startDate)}
                            {k.endDate && k.endDate !== k.startDate
                              ? ` – ${formatDateShort(k.endDate)}`
                              : ''}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-brand-navy dark:text-white mt-0.5">
                          {k.title}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-1">
                    {lang === 'id'
                      ? 'Belum ada kegiatan Kalender Pendidikan bulan ini.'
                      : 'No education calendar events this month.'}
                  </p>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {lang === 'id' ? 'Agenda Sekolah' : 'School Agenda'} (
                  {monthlySummary.agendaItems.length})
                </h4>
                {monthlySummary.agendaItems.length > 0 ? (
                  <div className="space-y-2">
                    {monthlySummary.agendaItems.map((ag) => (
                      <button
                        key={`ma-${ag.id}`}
                        type="button"
                        onClick={() => {
                          setSelectedDate(parseISO(ag.date));
                          setDetailTab('date');
                        }}
                        className="w-full text-left p-3 rounded-xl border border-indigo-200/80 dark:border-indigo-900/50 hover:border-brand-primary transition-colors cursor-pointer bg-indigo-50/40 dark:bg-indigo-950/20"
                      >
                        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                          <span className="text-indigo-700 dark:text-indigo-400">Agenda</span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                            {formatDateShort(ag.date)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-brand-navy dark:text-white mt-0.5">
                          {ag.title}
                        </p>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 py-1">
                    {lang === 'id'
                      ? 'Belum ada agenda khusus bulan ini.'
                      : 'No custom agendas this month.'}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
