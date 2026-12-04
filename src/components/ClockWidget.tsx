import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function ClockWidget({ className = "" }: { className?: string }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDay = new Intl.DateTimeFormat('id-ID', { 
    weekday: 'long', 
    timeZone: 'Asia/Jakarta' 
  }).format(time);
  
  const formatDate = new Intl.DateTimeFormat('id-ID', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric', 
    timeZone: 'Asia/Jakarta' 
  }).format(time);
  
  const formatTime = new Intl.DateTimeFormat('id-ID', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit',
    timeZone: 'Asia/Jakarta',
    hour12: false
  }).format(time).replace(/\./g, ':');

  return (
    <div className={`flex items-center space-x-2 text-[11px] sm:text-xs font-semibold text-slate-800 dark:text-slate-100 bg-white/75 dark:bg-slate-900/75 backdrop-blur-sm px-2.5 sm:px-3 py-1.5 rounded-xl border border-white/60 dark:border-slate-800/60 whitespace-nowrap ${className}`}>
      <Clock className="h-4 w-4 text-brand-primary flex-shrink-0" />
      <div className="flex flex-col items-start leading-tight">
        <span>{formatDay}, {formatDate}</span>
        <span className="text-[10px] text-slate-600 dark:text-slate-300 font-bold tracking-wide mt-0.5 tabular-nums">{formatTime} WIB</span>
      </div>
    </div>
  );
}
