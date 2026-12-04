import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import PageSidebar from '../components/PageSidebar';
import { Download, FileText, Search, FolderDown, Plus, Edit3, Loader2 } from 'lucide-react';
import EditSectionOverlay from '../components/EditSectionOverlay';
import { triggerVerifiedDownload } from '../utils/driveDownload';
import { motion } from 'motion/react';
import { Reveal, EASE_OUT_EXPO } from '../components/MotionPrimitives';
import Toast from '../components/Toast';

interface HalamanUnduhanProps {
  lang: 'id' | 'en';
}

export default function HalamanUnduhan({ lang }: HalamanUnduhanProps) {
  const { content, isLoggedIn, setActiveSection, addContentListItem } = useCMS();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ visible: boolean; message: string; type: 'error' | 'info' | 'success' }>({
    visible: false,
    message: '',
    type: 'info',
  });

  const unduhanList = content.unduhan || [];

  const handleOpenAdd = () => {
    if (!content.unduhan || content.unduhan.length === 0) {
      addContentListItem('unduhan', {
        id: 'dl_' + Date.now(),
        title: 'File Unduhan Baru',
        category: 'Akademik',
        fileType: 'PDF',
        fileSize: '1.5 MB',
        url: '',
        date: new Date().toISOString().split('T')[0]
      });
    }
    setActiveSection('unduhan');
  };

  const categories = ['Semua', ...Array.from(new Set(unduhanList.map(item => item.category).filter(Boolean)))];

  const filteredItems = unduhanList.filter(item => {
    const matchCat = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchQuery = !searchQuery || item.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchQuery;
  });

  const handleDownload = async (id: string, url: string, title: string, fileType?: string) => {
    if (!url || downloadingId) return;

    setDownloadingId(id);
    try {
      const result = await triggerVerifiedDownload({ url, title, fileType });
      if (!result.ok) {
        setToast({
          visible: true,
          message:
            result.error ||
            (lang === 'id'
              ? 'Berkas gagal diunduh. Pastikan tautan dapat diakses publik.'
              : 'Failed to download file. Please ensure the link is publicly accessible.'),
          type: 'error',
        });
      }
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-20"
    >
      <EditSectionOverlay section="unduhan" />
      
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-brand-navy via-slate-900 to-brand-primary text-white py-14 mb-10 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <Reveal immediate direction="up" distance={16} className="site-container relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-brand-orange text-xs font-bold uppercase tracking-widest">
            <FolderDown className="h-4 w-4" />
            {lang === 'id' ? 'Pusat Unduhan Resmi' : 'Official Downloads Center'}
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-black tracking-tight uppercase">
            {lang === 'id' ? 'Unduhan Berkas & Formulir' : 'Files & Forms Downloads'}
          </h1>
          <p className="max-w-2xl text-slate-300 text-sm sm:text-base leading-relaxed">
            {lang === 'id'
              ? 'Unduh dokumen resmi sekolah, panduan akademik, formulir pendaftaran, dan arsip administrasi UPT SD Negeri Remen 2 dengan cepat dan aman.'
              : 'Download official school documents, academic guidelines, application forms, and administrative records.'}
          </p>
          {isLoggedIn && (
            <div className="pt-2">
              <button
                type="button"
                onClick={handleOpenAdd}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-orange text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:bg-brand-orange/90 cursor-pointer transition-all"
              >
                <Edit3 className="h-4 w-4" />
                <span>{lang === 'id' ? 'Sunting / Tambah File Unduhan' : 'Edit / Add Downloads'}</span>
              </button>
            </div>
          )}
        </Reveal>
      </div>

      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6">
            {/* Search & Filter Toolbar */}
            <Reveal delay={0.14} immediate className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                {categories.map((cat) => (
                  <button
                    key={cat as string}
                    type="button"
                    onClick={() => setSelectedCategory(cat as string)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-brand-navy text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-brand-primary/10 hover:text-brand-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={lang === 'id' ? 'Cari file unduhan...' : 'Search downloads...'}
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                  />
                </div>
                {isLoggedIn && (
                  <button
                    type="button"
                    onClick={handleOpenAdd}
                    className="px-3.5 py-2 rounded-xl bg-brand-primary text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer hover:bg-brand-primary/90 shrink-0 whitespace-nowrap shadow-sm"
                    title="Tambah / Kelola Berkas Unduhan"
                  >
                    <Plus className="h-4 w-4" />
                    <span className="hidden sm:inline">{lang === 'id' ? 'Tambah File' : 'Add File'}</span>
                  </button>
                )}
              </div>
            </Reveal>

            {/* File Items List / Empty State */}
            {filteredItems.length > 0 ? (
              <div className="space-y-3.5">
                {filteredItems.map((item, idx) => {
                  const hasValidUrl = !!(item.url && item.url.trim() && item.url.trim() !== '#');
                  return (
                  <Reveal
                    key={`${item.id}-${selectedCategory}`}
                    direction="up"
                    distance={16}
                    delay={Math.min(idx * 0.1, 0.45)}
                    immediate={searchQuery.length > 0 || selectedCategory !== 'Semua' || idx < 4}
                  >
                  <div
                    className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-brand-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                  >
                    <div className="flex items-start space-x-3.5 min-w-0">
                      <div className="p-3 bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary rounded-2xl shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          {item.category && (
                            <span className="px-2.5 py-0.5 rounded-md bg-brand-orange/10 text-brand-orange text-[10px] font-black uppercase tracking-wider">
                              {item.category}
                            </span>
                          )}
                          {item.fileType && (
                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold font-mono">
                              {item.fileType}
                            </span>
                          )}
                          {item.fileSize && (
                            <span className="text-[11px] text-slate-400 font-mono">
                              {item.fileSize}
                            </span>
                          )}
                        </div>
                        <h3 className="font-display font-bold text-base text-slate-950 dark:text-white group-hover:text-brand-primary transition-colors leading-snug">
                          {item.title}
                        </h3>
                        {item.date && (
                          <p className="text-xs text-slate-400">
                            Dipublikasikan: {item.date}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        disabled={!hasValidUrl || downloadingId === item.id}
                        onClick={() => handleDownload(item.id, item.url, item.title, item.fileType)}
                        className="w-full sm:w-auto px-4 py-2.5 bg-brand-primary hover:bg-brand-primary/90 disabled:opacity-40 disabled:pointer-events-none text-white rounded-xl text-xs font-bold shadow-md hover:scale-102 transition-all flex items-center justify-center gap-2 cursor-pointer"
                        title={hasValidUrl ? (lang === 'id' ? 'Unduh File Langsung' : 'Download File') : (lang === 'id' ? 'Tautan belum tersedia' : 'Link not available')}
                      >
                        {downloadingId === item.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Download className="h-4 w-4" />
                        )}
                        <span>
                          {downloadingId === item.id
                            ? (lang === 'id' ? 'MENGUNDUH...' : 'DOWNLOADING...')
                            : (lang === 'id' ? 'UNDUH' : 'DOWNLOAD')}
                        </span>
                      </button>
                    </div>
                  </div>
                  </Reveal>
                  );
                })}
              </div>
            ) : (
              /* Empty State when no files available */
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4 shadow-sm">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 text-slate-400 rounded-full flex items-center justify-center mx-auto">
                  <FolderDown className="h-8 w-8" />
                </div>
                <div className="space-y-1 max-w-sm mx-auto">
                  <h3 className="font-display font-bold text-base text-slate-800 dark:text-slate-200">
                    {lang === 'id' ? 'Belum Ada File Unduhan' : 'No Downloadable Files Yet'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {lang === 'id'
                      ? 'Administrator belum menambahkan berkas atau file unduhan ke dalam website.'
                      : 'The administrator has not added any downloadable files to the website yet.'}
                  </p>
                </div>
                {isLoggedIn && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleOpenAdd}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-primary text-white text-xs font-bold shadow-md hover:bg-brand-primary/90 cursor-pointer transition-all"
                    >
                      <Plus className="h-4 w-4" />
                      <span>{lang === 'id' ? 'Tambah File Unduhan Pertama' : 'Add First Download File'}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="lg:col-span-4">
            <PageSidebar lang={lang} />
          </div>
        </div>
      </div>
      <Toast
        isVisible={toast.visible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, visible: false }))}
        duration={5000}
      />
    </motion.div>
  );
}
