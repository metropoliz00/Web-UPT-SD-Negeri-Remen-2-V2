import React, { useState } from 'react';
import { Eye, Download, Loader2 } from 'lucide-react';
import { Dokumen } from '../types';
import { triggerVerifiedDownload } from '../utils/driveDownload';
import { Reveal } from './MotionPrimitives';
import Toast from './Toast';

interface Props {
  dokumen?: Dokumen[];
  title: string;
}

export default function DocumentTable({ dokumen = [], title }: Props) {
  const hasDocuments = dokumen && dokumen.length > 0;
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: 'error' | 'info' | 'success' }>({
    visible: false,
    message: '',
    type: 'info',
  });

  const handleDownload = async (doc: Dokumen) => {
    const rawUrl = (doc.url || '').trim();
    if (!rawUrl || rawUrl === '#' || downloadingId) return;

    setDownloadingId(doc.id);
    try {
      const result = await triggerVerifiedDownload({
        url: rawUrl,
        title: doc.title,
      });

      if (!result.ok) {
        setToast({
          visible: true,
          message: result.error || 'Berkas gagal diunduh. Pastikan tautan dapat diakses secara publik.',
          type: 'error',
        });
      }
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="space-y-6 mt-12">
      <Reveal className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950 dark:text-white uppercase tracking-tight">
          {title}
        </h2>
        <div className="h-1 w-16 bg-brand-primary rounded-full mx-auto mt-3"></div>
      </Reveal>
      <Reveal delay={0.08} className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-700/60 shadow-sm bg-white dark:bg-slate-800">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider border-b border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40">
              <th className="py-3.5 px-5 w-16">No</th>
              <th className="py-3.5 px-5">Judul Dokumen</th>
              <th className="py-3.5 px-5 w-32">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {!hasDocuments ? (
              <tr>
                <td colSpan={3} className="py-12 px-5 text-center text-slate-400 dark:text-slate-500 font-medium text-sm">
                  Belum ada dokumen yang tersedia untuk bagian ini.
                </td>
              </tr>
            ) : (
              dokumen.map((doc, idx) => {
                const rawUrl = (doc.url || '').trim();
                const hasValidUrl = Boolean(rawUrl && rawUrl !== '#');
                const isDownloading = downloadingId === doc.id;

                return (
                  <tr key={doc.id} className="text-sm hover:bg-slate-50/60 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-4 px-5 text-slate-500 tabular-nums font-medium">{idx + 1}</td>
                    <td className="py-4 px-5 text-slate-900 dark:text-slate-100 font-bold">{doc.title}</td>
                    <td className="py-4 px-5 flex space-x-2">
                      <a
                        href={hasValidUrl ? rawUrl : undefined}
                        target={hasValidUrl ? '_blank' : undefined}
                        rel={hasValidUrl ? 'noopener noreferrer' : undefined}
                        aria-disabled={!hasValidUrl}
                        onClick={hasValidUrl ? undefined : (e) => e.preventDefault()}
                        className={`p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg transition-colors ${hasValidUrl ? 'hover:bg-blue-100 dark:hover:bg-blue-900/40' : 'opacity-40 pointer-events-none'}`}
                        title="Lihat Dokumen"
                      >
                        <Eye className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        disabled={!hasValidUrl || isDownloading}
                        onClick={() => handleDownload(doc)}
                        className={`p-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg transition-colors cursor-pointer ${hasValidUrl && !isDownloading ? 'hover:bg-green-100 dark:hover:bg-green-900/40' : 'opacity-40 pointer-events-none'}`}
                        title="Unduh Dokumen"
                        aria-label={`Unduh ${doc.title}`}
                      >
                        {isDownloading ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Download className="h-4 w-4" />
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </Reveal>

      <Toast
        isVisible={toast.visible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
        duration={5000}
      />
    </div>
  );
}
