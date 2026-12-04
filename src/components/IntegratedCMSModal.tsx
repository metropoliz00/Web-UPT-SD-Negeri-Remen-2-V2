import React, { useState } from 'react';
import { useCMS } from '../context/CMSContext';
import ImageUpload from './ImageUpload';
import { 
  X, Save, Trash, Plus, ImageIcon, Award, BookOpen, Users, HelpCircle, FileText, Settings, GraduationCap, ChevronRight, LayoutGrid, Share2, Play, MonitorPlay
} from 'lucide-react';
import * as Icons from 'lucide-react';
import { KeunggulanItem, ProgramItem, PrestasiItem, GuruItem, GaleriItem, EkstrakurikulerItem, FAQItem, BeritaItem, TestimoniItem, SchoolContent, DigitalBookItem } from '../types';

export default function IntegratedCMSModal() {
  const { 
    activeSection, 
    setActiveSection, 
    content, 
    updateContentField, 
    updateContentListItem, 
    deleteContentListItem, 
    addContentListItem,
    saveChanges,
    isSaving
  } = useCMS();

  const [errorText, setErrorText] = useState<string | null>(null);
  const [editStructSubTab, setEditStructSubTab] = useState<'sekolah' | 'komite'>('sekolah');
  const [structViewMode, setStructViewMode] = useState<'daftar' | 'visual'>('daftar');

  // State variables for Flaticon-style visual Icon Picker
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [iconPickerState, setIconPickerState] = useState<{
    isOpen: boolean;
    onSelect: (iconName: string) => void;
    currentValue: string;
  } | null>(null);

  if (!activeSection) return null;

  // Rich Text Editor component
  const RichTextEditor = ({ label, value, onChange, placeholder }: { label: string, value: string, onChange: (val: string) => void, placeholder?: string }) => (
    <div className="space-y-1.5">
      <label className="text-xs text-slate-500 font-bold uppercase tracking-wider block">{label}</label>
      <textarea
        value={value || ''}
        onChange={e => onChange(e.target.value)}
        className="w-full px-4 py-3 text-sm bg-white border border-slate-200 rounded-xl text-slate-700 font-normal min-h-[140px] focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
        placeholder={placeholder}
      />
      <p className="text-[10px] text-slate-400 italic">Mendukung tag HTML dasar: &lt;b&gt;, &lt;i&gt;, &lt;ul&gt;, &lt;li&gt;, &lt;br&gt;</p>
    </div>
  );

  const getSectionTitle = () => {
    switch(activeSection) {
      case 'hero': return 'Edit Banner Hero & Identitas';
      case 'agenda': return 'Kelola Kalender Pendidikan & Agenda Sekolah';
      case 'profil': return 'Edit Profil & Visi Misi';
      case 'perpustakaan': return 'Kelola Perpustakaan Sekolah';
      case 'uks': return 'Kelola UKS (Unit Kesehatan Sekolah)';
      case 'struktur': return 'Kelola Struktur Organisasi';
      case 'keunggulan': return 'Edit 6 Keunggulan Sekolah';
      case 'programs': return 'Kelola Program Unggulan';
      case 'prestasi': return 'Kelola Prestasi';
      case 'guru': return 'Kelola Dewan Guru';
      case 'galeri': return 'Kelola Galeri Media';
      case 'ekskul': return 'Kelola Ekstrakurikuler';
      case 'sarana': return 'Kelola Sarana & Prasarana';
      case 'ppdb': return 'Kelola Pendaftaran SPMB';
      case 'faq': return 'Kelola Kolom FAQ';
      case 'berita': return 'Kelola Berita Sekolah';
      case 'testimoni': return 'Kelola Testimoni';
      case 'contact': return 'Edit Informasi Kontak & Medsos';
      case 'dokumen': return 'Kelola Dokumen';
      case 'unduhan': return 'Kelola Berkas Unduhan';
      default: return 'Pengaturan Konten';
    }
  };

  const handleClose = () => {
    setActiveSection(null);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100] flex justify-end animate-fade-in font-sans">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col animate-slide-left overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-brand-primary via-[#AFDDFF] to-brand-cream text-slate-900 flex items-center justify-between shadow-md border-b border-brand-primary/20">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-white/60 rounded-xl text-blue-600 shadow-sm">
              <Settings className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-black text-base sm:text-lg leading-tight text-slate-900">{getSectionTitle()}</h3>
              <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Visual Editor Mode</p>
            </div>
          </div>
          <button 
            onClick={handleClose}
            className="p-2 bg-white/50 hover:bg-white/80 text-slate-800 rounded-xl transition-all cursor-pointer shadow-sm border border-brand-primary/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6 bg-slate-50/50">
          
          {/* SECTION: SARANA */}
          {activeSection === 'sarana' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs text-slate-600 font-bold">Total Sarana: {content.sarana ? content.sarana.length : 0}</span>
                <button
                  onClick={() => addContentListItem('sarana', {
                    id: 'sarana_' + Date.now(),
                    name: 'Sarana Baru',
                    description: 'Penjelasan sarana...',
                    imageUrl: '#'
                  })}
                  className="px-3 py-1.5 bg-brand-primary text-white text-xs font-bold rounded-lg hover:bg-brand-primary/90 flex items-center space-x-1 cursor-pointer transition-all shadow-sm shadow-brand-primary/15"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Sarana</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.sarana && content.sarana.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 relative group">
                    <button
                      onClick={() => deleteContentListItem('sarana', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                      title="Hapus sarana"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Nama Sarana</label>
                      <input
                        type="text"
                        value={item.name || ''}
                        onChange={e => updateContentListItem('sarana', item.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all font-bold"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Deskripsi</label>
                      <textarea
                        value={item.description || ''}
                        onChange={e => updateContentListItem('sarana', item.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-600 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                      />
                    </div>

                    <ImageUpload
                      value={item.imageUrl || ''}
                      onChange={val => updateContentListItem('sarana', item.id, 'imageUrl', val)}
                      label="Foto Sarana"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: DOKUMEN */}
          {activeSection === 'dokumen' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs text-slate-600 font-bold">Total Dokumen: {content.dokumen ? content.dokumen.length : 0}</span>
                <button
                  onClick={() => addContentListItem('dokumen', {
                    id: 'doc_' + Date.now(),
                    title: 'Dokumen Baru',
                    url: '#'
                  })}
                  className="px-3 py-1.5 bg-brand-primary text-white text-xs font-bold rounded-lg hover:bg-brand-primary/90 flex items-center space-x-1 cursor-pointer transition-all shadow-sm shadow-brand-primary/15"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Dokumen</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.dokumen && content.dokumen.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 relative group">
                    <button
                      onClick={() => deleteContentListItem('dokumen', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                      title="Hapus dokumen"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Judul Dokumen</label>
                      <input
                        type="text"
                        value={item.title || ''}
                        onChange={e => updateContentListItem('dokumen', item.id, 'title', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all font-bold"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">URL Dokumen</label>
                      <input
                        type="text"
                        value={item.url || ''}
                        onChange={e => updateContentListItem('dokumen', item.id, 'url', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-600 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                        placeholder="Contoh: https://drive.google.com/file/d/.../view"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: UNDUHAN */}
          {activeSection === 'unduhan' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs text-slate-600 font-bold">Total Berkas Unduhan: {content.unduhan ? content.unduhan.length : 0}</span>
                <button
                  type="button"
                  onClick={() => {
                    const newItem = {
                      id: 'dl_' + Date.now(),
                      title: 'File Unduhan Baru',
                      category: 'Akademik',
                      fileType: 'PDF',
                      fileSize: '1.5 MB',
                      url: '',
                      date: new Date().toISOString().split('T')[0]
                    };
                    addContentListItem('unduhan', newItem);
                  }}
                  className="px-3.5 py-1.5 bg-brand-primary text-white text-xs font-bold rounded-xl hover:bg-brand-primary/90 flex items-center space-x-1 cursor-pointer transition-all shadow-md shadow-brand-primary/20 hover:scale-102"
                >
                  <Plus className="h-4 w-4" />
                  <span>Tambah Unduhan</span>
                </button>
              </div>

              <div className="space-y-4">
                {(!content.unduhan || content.unduhan.length === 0) && (
                  <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-6 space-y-3">
                    <p className="text-xs text-slate-500 font-medium">Belum ada file unduhan dalam daftar.</p>
                    <button
                      type="button"
                      onClick={() => {
                        const newItem = {
                          id: 'dl_' + Date.now(),
                          title: 'File Unduhan Baru',
                          category: 'Akademik',
                          fileType: 'PDF',
                          fileSize: '1.5 MB',
                          url: '',
                          date: new Date().toISOString().split('T')[0]
                        };
                        addContentListItem('unduhan', newItem);
                      }}
                      className="px-4 py-2 bg-brand-primary text-white text-xs font-bold rounded-xl hover:bg-brand-primary/90 inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Buat File Unduhan Pertama</span>
                    </button>
                  </div>
                )}
                {content.unduhan && content.unduhan.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 relative group">
                    <button
                      onClick={() => deleteContentListItem('unduhan', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                      title="Hapus berkas"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Judul Berkas</label>
                      <input
                        type="text"
                        value={item.title || ''}
                        onChange={e => updateContentListItem('unduhan', item.id, 'title', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all font-bold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Kategori</label>
                        <input
                          type="text"
                          value={item.category || ''}
                          onChange={e => updateContentListItem('unduhan', item.id, 'category', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Tipe & Ukuran</label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={item.fileType || ''}
                            onChange={e => updateContentListItem('unduhan', item.id, 'fileType', e.target.value)}
                            placeholder="PDF"
                            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg font-mono"
                          />
                          <input
                            type="text"
                            value={item.fileSize || ''}
                            onChange={e => updateContentListItem('unduhan', item.id, 'fileSize', e.target.value)}
                            placeholder="1.5 MB"
                            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">URL Unduhan Langsung / Google Drive</label>
                      <input
                        type="text"
                        value={item.url || ''}
                        onChange={e => updateContentListItem('unduhan', item.id, 'url', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-600 rounded-lg font-mono text-xs"
                        placeholder="Contoh: https://drive.google.com/file/d/.../view"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 1: HERO */}
          {activeSection === 'hero' && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Visi Utama (Headline Hero)</label>
                <textarea
                  value={content.visionStatement || ''}
                  onChange={e => updateContentField('visionStatement', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm font-bold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Motto RAMAH (Slogan)</label>
                <input
                  type="text"
                  value={content.motto || ''}
                  onChange={e => updateContentField('motto', e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-brand-primary rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm font-black"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Judul Sekunder Hero</label>
                <input
                  type="text"
                  value={content.heroTitle || ''}
                  onChange={e => updateContentField('heroTitle', e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Sub-tagline Hero</label>
                <textarea
                  value={content.heroSubtitle || ''}
                  onChange={e => updateContentField('heroSubtitle', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-600 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Running Text (Marquee Pengumuman)</label>
                <textarea
                  value={content.runningText || ''}
                  onChange={e => updateContentField('runningText', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                />
              </div>

              {/* TTS Toggle */}
              <div className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Fitur Aksesibilitas (Text-to-Speech)</h4>
                  <p className="text-[10px] text-slate-500">Aktifkan fitur pembaca teks otomatis saat mouse diarahkan ke elemen.</p>
                </div>
                <button
                  onClick={() => updateContentField('isTextToSpeechEnabled', !content.isTextToSpeechEnabled)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${content.isTextToSpeechEnabled ? 'bg-brand-primary' : 'bg-slate-300'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${content.isTextToSpeechEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              <ImageUpload
                value={content.logoUrl || ''}
                onChange={val => updateContentField('logoUrl', val)}
                label="Logo Sekolah"
              />

              {/* Carousel Image Slider Editor */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Carousel Foto Utama (Slider Beranda)</h4>
                    <p className="text-[10px] text-slate-400">Daftar foto yang akan bergantian tampil di latar belakang header utama.</p>
                  </div>
                  <button
                    onClick={() => {
                      const newCarousel = [...(content.heroCarousel || [])];
                      newCarousel.push("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200");
                      updateContentField('heroCarousel', newCarousel);
                    }}
                    className="px-3 py-1.5 bg-brand-primary text-white text-xs font-bold rounded-lg hover:bg-brand-primary/90 flex items-center space-x-1 cursor-pointer transition-all shadow-sm shadow-brand-primary/15"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Foto</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {(content.heroCarousel || []).map((url, idx) => (
                    <div key={idx} className="p-4 bg-white border border-slate-200 rounded-2xl relative">
                      <button
                        onClick={() => {
                          const newCarousel = (content.heroCarousel || []).filter((_, i) => i !== idx);
                          updateContentField('heroCarousel', newCarousel);
                        }}
                        className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg transition-colors cursor-pointer z-10"
                        title="Hapus foto ini"
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </button>
                      <ImageUpload
                        value={url}
                        onChange={val => {
                          const newCarousel = [...(content.heroCarousel || [])];
                          newCarousel[idx] = val;
                          updateContentField('heroCarousel', newCarousel);
                        }}
                        label={`Foto Slide ${idx + 1}`}
                      />
                    </div>
                  ))}

                  {(!content.heroCarousel || content.heroCarousel.length === 0) && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                      <ImageIcon className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-xs text-slate-500 font-medium">Belum ada foto carousel. Silakan klik "Tambah Foto".</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Stats Item Editing */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Statistik Angka Beranda</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {content.stats.map((stat) => (
                    <div key={stat.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2">
                      <input
                        type="text"
                        value={stat.label || ''}
                        onChange={e => updateContentListItem('stats', stat.id, 'label', e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                        placeholder="Label"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          value={stat.value}
                          onChange={e => updateContentListItem('stats', stat.id, 'value', parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-black text-brand-primary"
                          placeholder="Value"
                        />
                        <input
                          type="text"
                          value={stat.suffix || ''}
                          onChange={e => updateContentListItem('stats', stat.id, 'suffix', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                          placeholder="Suffix (e.g. +)"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION: AGENDA, SEB & KALENDER PENDIDIKAN */}
          {activeSection === 'agenda' && (
            <div className="space-y-7">
              {/* 1. Pengaturan Integrasi SEB */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                  Integrasi Hari Libur Resmi & Cuti Bersama
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    { key: 'showLiburNasional', label: 'Libur Nasional' },
                    { key: 'showCutiBersama', label: 'Cuti Bersama' },
                    { key: 'showHariBesar', label: 'Hari Besar Nasional' },
                  ].map((opt) => {
                    const currentSeb = content.sebSettings || {
                      showLiburNasional: true,
                      showCutiBersama: true,
                      showHariBesar: true,
                    };
                    const checked = currentSeb[opt.key as keyof typeof currentSeb] ?? true;
                    return (
                      <label
                        key={opt.key}
                        className="flex items-center gap-2 p-2.5 bg-white border border-slate-200 rounded-xl cursor-pointer text-xs font-bold text-slate-700"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            updateContentField('sebSettings', {
                              ...currentSeb,
                              [opt.key]: e.target.checked,
                            })
                          }
                          className="h-4 w-4 rounded accent-brand-primary cursor-pointer"
                        />
                        <span>{opt.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 2. Kalender Pendidikan Sekolah */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-100">
                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-navy">
                      Kalender Pendidikan Sekolah ({(content.kalenderPendidikan || []).length})
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Jadwal MPLS, STS, SAS, Pembagian Rapor, hingga Libur Semester.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addContentListItem('kalenderPendidikan', {
                        id: 'kaldik_' + Date.now(),
                        startDate: new Date().toISOString().split('T')[0],
                        endDate: new Date().toISOString().split('T')[0],
                        title: 'Kegiatan Kalender Pendidikan',
                        category: 'Kegiatan Akademik',
                        description: 'Detail pelaksanaan kegiatan...',
                        isHoliday: false,
                      })
                    }
                    className="px-3 py-1.5 bg-brand-navy text-white text-xs font-bold rounded-lg hover:bg-brand-primary hover:text-brand-navy flex items-center space-x-1 cursor-pointer transition-all"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Kaldik</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {(content.kalenderPendidikan || []).map((k) => (
                    <div key={k.id} className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-3 relative">
                      <button
                        type="button"
                        onClick={() => deleteContentListItem('kalenderPendidikan', k.id)}
                        className="absolute top-3.5 right-3.5 p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                        title="Hapus kegiatan kaldik"
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pr-8">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Mulai</label>
                          <input
                            type="date"
                            value={k.startDate || ''}
                            onChange={(e) => updateContentListItem('kalenderPendidikan', k.id, 'startDate', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Selesai</label>
                          <input
                            type="date"
                            value={k.endDate || k.startDate || ''}
                            onChange={(e) => updateContentListItem('kalenderPendidikan', k.id, 'endDate', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Kategori</label>
                          <select
                            value={k.category || 'Kegiatan Akademik'}
                            onChange={(e) => updateContentListItem('kalenderPendidikan', k.id, 'category', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg font-bold"
                          >
                            <option value="Kegiatan Akademik">Kegiatan Akademik</option>
                            <option value="Asesmen / Ujian">Asesmen / Ujian</option>
                            <option value="Libur Sekolah / Semester">Libur Sekolah / Semester</option>
                            <option value="Penerimaan Siswa (SPMB)">Penerimaan Siswa (SPMB)</option>
                            <option value="Peringatan Sekolah">Peringatan Sekolah</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Judul Kegiatan</label>
                          <input
                            type="text"
                            value={k.title || ''}
                            onChange={(e) => updateContentListItem('kalenderPendidikan', k.id, 'title', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg font-bold"
                          />
                        </div>
                        <label className="flex items-center gap-2 px-3 py-2 bg-rose-50 border border-rose-200 rounded-lg cursor-pointer mt-4 sm:mt-4">
                          <input
                            type="checkbox"
                            checked={!!k.isHoliday}
                            onChange={(e) => updateContentListItem('kalenderPendidikan', k.id, 'isHoliday', e.target.checked)}
                            className="h-4 w-4 rounded accent-rose-600 cursor-pointer"
                          />
                          <span className="text-[11px] font-bold text-rose-700">Libur Sekolah</span>
                        </label>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Keterangan</label>
                        <input
                          type="text"
                          value={k.description || ''}
                          onChange={(e) => updateContentListItem('kalenderPendidikan', k.id, 'description', e.target.value)}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 text-slate-600 rounded-lg"
                          placeholder="Detail kegiatan..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Agenda & Kegiatan Pekan Ini */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs text-slate-600 font-bold">Total Agenda Sekolah: {content.agenda ? content.agenda.length : 0}</span>
                  <button
                    onClick={() => addContentListItem('agenda', {
                      id: 'agenda_' + Date.now(),
                      date: new Date().toISOString().split('T')[0],
                      title: 'Agenda Baru',
                      description: 'Penjelasan agenda baru...',
                      color: 'primary'
                    })}
                    className="px-3 py-1.5 bg-brand-primary text-white text-xs font-bold rounded-lg hover:bg-brand-primary/90 flex items-center space-x-1 cursor-pointer transition-all shadow-sm shadow-brand-primary/15"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Tambah Agenda</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {content.agenda && content.agenda.map((item) => (
                    <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-4 relative group">
                      <button
                        onClick={() => deleteContentListItem('agenda', item.id)}
                        className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                        title="Hapus agenda"
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </button>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Tanggal Agenda</label>
                          <input
                            type="date"
                            value={item.date || ''}
                            onChange={e => updateContentListItem('agenda', item.id, 'date', e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all font-bold"
                          />
                        </div>
                        
                        <div className="space-y-1.5">
                          <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Warna Badge</label>
                          <select
                            value={item.color || 'primary'}
                            onChange={e => updateContentListItem('agenda', item.id, 'color', e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all font-bold"
                          >
                            <option value="primary">Indigo/Biru (Utama)</option>
                            <option value="orange">Oranye (Penting)</option>
                            <option value="light">Biru Muda (Kasual)</option>
                            <option value="green">Hijau (Sukses/Selesai)</option>
                            <option value="purple">Ungu (Spesial/Akademik)</option>
                            <option value="rose">Merah Muda (Perayaan/Event)</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Nama Agenda / Kegiatan</label>
                        <input
                          type="text"
                          value={item.title || ''}
                          onChange={e => updateContentListItem('agenda', item.id, 'title', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-800 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all font-bold"
                          placeholder="Contoh: Pembagian Rapor Semester"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Deskripsi Singkat</label>
                        <textarea
                          value={item.description || ''}
                          onChange={e => updateContentListItem('agenda', item.id, 'description', e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 text-slate-600 rounded-lg focus:ring-1 focus:ring-brand-primary outline-none transition-all"
                          placeholder="Keterangan waktu, tempat, atau detail kegiatan..."
                        />
                      </div>
                    </div>
                  ))}

                  {(!content.agenda || content.agenda.length === 0) && (
                    <p className="text-center py-8 text-xs text-slate-400 italic bg-white border border-dashed border-slate-200 rounded-xl">Belum ada agenda pekan ini. Silakan klik "Tambah Agenda" di atas.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: PROFIL */}
          {activeSection === 'profil' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 font-bold block">Nama Lembaga Sekolah</label>
                  <input
                    type="text"
                    value={content.schoolName || ''}
                    onChange={e => updateContentField('schoolName', e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 font-bold block">NPSN Resmi</label>
                  <input
                    type="text"
                    value={content.npsn || ''}
                    onChange={e => updateContentField('npsn', e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 font-bold block">Nama Kepala UPT SD Negeri Remen 2</label>
                  <input
                    type="text"
                    value={content.headmasterName || ''}
                    onChange={e => updateContentField('headmasterName', e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 font-bold block">Jabatan/Gelar</label>
                  <input
                    type="text"
                    value={content.headmasterTitle || ''}
                    onChange={e => updateContentField('headmasterTitle', e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                  />
                </div>
              </div>

              <ImageUpload
                value={content.headmasterPhoto || ''}
                onChange={val => updateContentField('headmasterPhoto', val)}
                label="Foto Kepala UPT SD Negeri Remen 2"
              />

              <RichTextEditor 
                label="Sambutan Kepala UPT SD Negeri Remen 2"
                value={content.headmasterSpeech}
                onChange={val => updateContentField('headmasterSpeech', val)}
              />

              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Visi & Misi & Tujuan</h4>
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-500 font-bold block">Visi</label>
                    <textarea
                      value={content.visi || ''}
                      onChange={e => updateContentField('visi', e.target.value)}
                      rows={2}
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-500 font-bold block">Misi (Pisahkan tiap baris)</label>
                    <textarea
                      value={content.misi || ''}
                      onChange={e => updateContentField('misi', e.target.value)}
                      rows={5}
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-500 font-bold block">Tujuan (Pisahkan tiap baris)</label>
                    <textarea
                      value={content.tujuan || ''}
                      onChange={e => updateContentField('tujuan', e.target.value)}
                      rows={5}
                      className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION: PERPUSTAKAAN */}
          {activeSection === 'perpustakaan' && (
            <div className="space-y-6 font-sans text-left">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Deskripsi Perpustakaan</label>
                <textarea
                  value={content.perpustakaan?.deskripsi || ''}
                  onChange={e => updateContentField('perpustakaan', { ...content.perpustakaan, deskripsi: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                />
              </div>

              <ImageUpload
                value={content.perpustakaan?.foto || ''}
                onChange={val => updateContentField('perpustakaan', { ...content.perpustakaan, foto: val })}
                label="Foto Perpustakaan"
              />

              {/* Stats */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Statistik Perpustakaan</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(content.perpustakaan?.stats || []).map((stat, idx) => (
                    <div key={idx} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2">
                      <input
                        type="text"
                        value={stat.label || ''}
                        onChange={e => {
                          const newStats = [...(content.perpustakaan?.stats || [])];
                          newStats[idx] = { ...newStats[idx], label: e.target.value };
                          updateContentField('perpustakaan', { ...content.perpustakaan, stats: newStats });
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                        placeholder="Label"
                      />
                      <input
                        type="text"
                        value={stat.value || ''}
                        onChange={e => {
                          const newStats = [...(content.perpustakaan?.stats || [])];
                          newStats[idx] = { ...newStats[idx], value: e.target.value };
                          updateContentField('perpustakaan', { ...content.perpustakaan, stats: newStats });
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-black text-brand-primary"
                        placeholder="Value (e.g. 2.500+)"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Fasilitas */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Fasilitas Perpustakaan</h4>
                  <button
                    onClick={() => {
                      const newFas = [...(content.perpustakaan?.fasilitas || [])];
                      newFas.push({ id: 'f_lib_' + Date.now(), nama: 'Fasilitas Baru', deskripsi: 'Penjelasan...', iconName: 'Wind' });
                      updateContentField('perpustakaan', { ...content.perpustakaan, fasilitas: newFas });
                    }}
                    className="px-2.5 py-1 bg-brand-primary/10 text-brand-primary rounded-lg text-[10px] font-black uppercase flex items-center space-x-1"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Fasilitas</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {(content.perpustakaan?.fasilitas || []).map((f, idx) => (
                    <div key={f.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative">
                      <button
                        onClick={() => {
                          const newFas = (content.perpustakaan?.fasilitas || []).filter(item => item.id !== f.id);
                          updateContentField('perpustakaan', { ...content.perpustakaan, fasilitas: newFas });
                        }}
                        className="absolute top-4 right-4 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-bold">Nama Fasilitas</label>
                          <input
                            type="text"
                            value={f.nama || ''}
                            onChange={e => {
                              const newFas = [...(content.perpustakaan?.fasilitas || [])];
                              newFas[idx] = { ...newFas[idx], nama: e.target.value };
                              updateContentField('perpustakaan', { ...content.perpustakaan, fasilitas: newFas });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-500 block font-bold">Ikon (Gaya Flaticon)</label>
                          <button
                            type="button"
                            onClick={() => setIconPickerState({
                              isOpen: true,
                              currentValue: f.iconName || 'Wind',
                              onSelect: (selectedName) => {
                                const newFas = [...(content.perpustakaan?.fasilitas || [])];
                                newFas[idx] = { ...newFas[idx], iconName: selectedName };
                                updateContentField('perpustakaan', { ...content.perpustakaan, fasilitas: newFas });
                              }
                            })}
                            className="w-full flex items-center justify-between px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 text-left cursor-pointer transition-colors"
                          >
                            <div className="flex items-center space-x-2">
                              <div className="h-6 w-6 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                                {React.createElement((Icons as any)[f.iconName] || Icons.Wind, { className: "h-3.5 w-3.5" })}
                              </div>
                              <span className="text-[11px] font-bold text-slate-700">{f.iconName || 'Wind'}</span>
                            </div>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 block font-bold">Deskripsi</label>
                        <textarea
                          value={f.deskripsi || ''}
                          onChange={e => {
                            const newFas = [...(content.perpustakaan?.fasilitas || [])];
                            newFas[idx] = { ...newFas[idx], deskripsi: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, fasilitas: newFas });
                          }}
                          rows={2}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Program Kerja */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Program Kerja & Kegiatan</h4>
                  <button
                    onClick={() => {
                      const newProg = [...(content.perpustakaan?.program || [])];
                      newProg.push({ id: 'p_lib_' + Date.now(), nama: 'Program Baru', deskripsi: 'Penjelasan...', jadwal: 'Hari/Jadwal' });
                      updateContentField('perpustakaan', { ...content.perpustakaan, program: newProg });
                    }}
                    className="px-2.5 py-1 bg-brand-primary/10 text-brand-primary rounded-lg text-[10px] font-black uppercase flex items-center space-x-1"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Program</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {(content.perpustakaan?.program || []).map((p, idx) => (
                    <div key={p.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative">
                      <button
                        onClick={() => {
                          const newProg = (content.perpustakaan?.program || []).filter(item => item.id !== p.id);
                          updateContentField('perpustakaan', { ...content.perpustakaan, program: newProg });
                        }}
                        className="absolute top-4 right-4 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-bold">Nama Program</label>
                          <input
                            type="text"
                            value={p.nama || ''}
                            onChange={e => {
                              const newProg = [...(content.perpustakaan?.program || [])];
                              newProg[idx] = { ...newProg[idx], nama: e.target.value };
                              updateContentField('perpustakaan', { ...content.perpustakaan, program: newProg });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-bold">Jadwal/Waktu</label>
                          <input
                            type="text"
                            value={p.jadwal || ''}
                            onChange={e => {
                              const newProg = [...(content.perpustakaan?.program || [])];
                              newProg[idx] = { ...newProg[idx], jadwal: e.target.value };
                              updateContentField('perpustakaan', { ...content.perpustakaan, program: newProg });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 block font-bold">Deskripsi Kegiatan</label>
                        <textarea
                          value={p.deskripsi || ''}
                          onChange={e => {
                            const newProg = [...(content.perpustakaan?.program || [])];
                            newProg[idx] = { ...newProg[idx], deskripsi: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, program: newProg });
                          }}
                          rows={2}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dokumen Perpustakaan */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dokumen Perpustakaan</h4>
                  <button
                    onClick={() => {
                      const newDocs = [...(content.perpustakaan?.dokumen || [])];
                      newDocs.push({ id: 'doc_lib_' + Date.now(), title: 'Dokumen Baru', url: '#' });
                      updateContentField('perpustakaan', { ...content.perpustakaan, dokumen: newDocs });
                    }}
                    className="px-2.5 py-1 bg-brand-primary/10 text-brand-primary rounded-lg text-[10px] font-black uppercase flex items-center space-x-1 cursor-pointer hover:bg-brand-primary/20 transition-all"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Dokumen</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {(content.perpustakaan?.dokumen || []).map((doc, idx) => (
                    <div key={doc.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative">
                      <button
                        onClick={() => {
                          const newDocs = (content.perpustakaan?.dokumen || []).filter(item => item.id !== doc.id);
                          updateContentField('perpustakaan', { ...content.perpustakaan, dokumen: newDocs });
                        }}
                        className="absolute top-4 right-4 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100 cursor-pointer"
                        title="Hapus dokumen"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 block font-bold">Judul Dokumen</label>
                        <input
                          type="text"
                          value={doc.title || ''}
                          onChange={e => {
                            const newDocs = [...(content.perpustakaan?.dokumen || [])];
                            newDocs[idx] = { ...newDocs[idx], title: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, dokumen: newDocs });
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-1 focus:ring-brand-primary outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 block font-bold">URL Dokumen</label>
                        <input
                          type="text"
                          value={doc.url || ''}
                          onChange={e => {
                            const newDocs = [...(content.perpustakaan?.dokumen || [])];
                            newDocs[idx] = { ...newDocs[idx], url: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, dokumen: newDocs });
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:ring-1 focus:ring-brand-primary outline-none"
                          placeholder="Contoh: https://drive.google.com/file/d/.../view"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Koleksi Rak Buku Digital */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Rak Buku Digital (Flipbook)</h4>
                  <button
                    onClick={() => {
                      const newBooks = [...(content.perpustakaan?.koleksiBuku || [])];
                      const created: DigitalBookItem = {
                        id: 'buku_remda_' + Date.now(),
                        title: 'Buku Digital Baru',
                        author: 'Tim Literasi Remda Pustaka',
                        publisher: 'Remda Pustaka Press',
                        year: '2026',
                        category: 'Literasi Umum',
                        gradeLevel: 'Kelas 1 - 6',
                        pagesCount: 2,
                        isbn: '978-602-2050-00-0',
                        accentColor: 'navy',
                        synopsis: 'Ringkasan singkat isi buku digital.',
                        pages: [
                          { title: 'Bab 1', content: 'Isi halaman pertama...' },
                          { title: 'Bab 2', content: 'Isi halaman kedua...' },
                        ],
                      };
                      newBooks.push(created);
                      updateContentField('perpustakaan', { ...content.perpustakaan, koleksiBuku: newBooks });
                    }}
                    className="px-2.5 py-1 bg-brand-primary/10 text-brand-primary rounded-lg text-[10px] font-black uppercase flex items-center space-x-1 cursor-pointer hover:bg-brand-primary/20 transition-all"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Buku</span>
                  </button>
                </div>

                <div className="space-y-4">
                  {(content.perpustakaan?.koleksiBuku || []).map((book, bIdx) => (
                    <div key={book.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative">
                      <button
                        onClick={() => {
                          const newBooks = (content.perpustakaan?.koleksiBuku || []).filter(item => item.id !== book.id);
                          updateContentField('perpustakaan', { ...content.perpustakaan, koleksiBuku: newBooks });
                        }}
                        className="absolute top-4 right-4 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100 cursor-pointer"
                        title="Hapus buku"
                      >
                        <Trash className="h-3 w-3" />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pr-6">
                        <input
                          type="text"
                          value={book.title || ''}
                          onChange={e => {
                            const next = [...(content.perpustakaan?.koleksiBuku || [])];
                            next[bIdx] = { ...next[bIdx], title: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, koleksiBuku: next });
                          }}
                          placeholder="Judul Buku"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800"
                        />
                        <input
                          type="text"
                          value={book.author || ''}
                          onChange={e => {
                            const next = [...(content.perpustakaan?.koleksiBuku || [])];
                            next[bIdx] = { ...next[bIdx], author: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, koleksiBuku: next });
                          }}
                          placeholder="Penulis"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
                        />
                        <input
                          type="text"
                          value={book.category || ''}
                          onChange={e => {
                            const next = [...(content.perpustakaan?.koleksiBuku || [])];
                            next[bIdx] = { ...next[bIdx], category: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, koleksiBuku: next });
                          }}
                          placeholder="Kategori"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
                        />
                        <input
                          type="text"
                          value={book.gradeLevel || ''}
                          onChange={e => {
                            const next = [...(content.perpustakaan?.koleksiBuku || [])];
                            next[bIdx] = { ...next[bIdx], gradeLevel: e.target.value };
                            updateContentField('perpustakaan', { ...content.perpustakaan, koleksiBuku: next });
                          }}
                          placeholder="Kelas Sasaran"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
                        />
                      </div>

                      <textarea
                        value={book.synopsis || ''}
                        onChange={e => {
                          const next = [...(content.perpustakaan?.koleksiBuku || [])];
                          next[bIdx] = { ...next[bIdx], synopsis: e.target.value };
                          updateContentField('perpustakaan', { ...content.perpustakaan, koleksiBuku: next });
                        }}
                        rows={2}
                        placeholder="Sinopsis singkat..."
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION: UKS */}
          {activeSection === 'uks' && (
            <div className="space-y-6 font-sans text-left">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Deskripsi UKS</label>
                <textarea
                  value={content.uks?.deskripsi || ''}
                  onChange={e => updateContentField('uks', { ...content.uks, deskripsi: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                />
              </div>

              <ImageUpload
                value={content.uks?.foto || ''}
                onChange={val => updateContentField('uks', { ...content.uks, foto: val })}
                label="Foto UKS"
              />

              {/* Stats */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Statistik UKS</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(content.uks?.stats || []).map((stat, idx) => (
                    <div key={idx} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2">
                      <input
                        type="text"
                        value={stat.label || ''}
                        onChange={e => {
                          const newStats = [...(content.uks?.stats || [])];
                          newStats[idx] = { ...newStats[idx], label: e.target.value };
                          updateContentField('uks', { ...content.uks, stats: newStats });
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                        placeholder="Label"
                      />
                      <input
                        type="text"
                        value={stat.value || ''}
                        onChange={e => {
                          const newStats = [...(content.uks?.stats || [])];
                          newStats[idx] = { ...newStats[idx], value: e.target.value };
                          updateContentField('uks', { ...content.uks, stats: newStats });
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-black text-brand-orange"
                        placeholder="Value (e.g. 24 Siswa)"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Fasilitas */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Fasilitas UKS</h4>
                  <button
                    onClick={() => {
                      const newFas = [...(content.uks?.fasilitas || [])];
                      newFas.push({ id: 'f_uks_' + Date.now(), nama: 'Fasilitas Baru', deskripsi: 'Penjelasan...', iconName: 'Bed' });
                      updateContentField('uks', { ...content.uks, fasilitas: newFas });
                    }}
                    className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange rounded-lg text-[10px] font-black uppercase flex items-center space-x-1"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Fasilitas</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {(content.uks?.fasilitas || []).map((f, idx) => (
                    <div key={f.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative">
                      <button
                        onClick={() => {
                          const newFas = (content.uks?.fasilitas || []).filter(item => item.id !== f.id);
                          updateContentField('uks', { ...content.uks, fasilitas: newFas });
                        }}
                        className="absolute top-4 right-4 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-bold">Nama Fasilitas</label>
                          <input
                            type="text"
                            value={f.nama || ''}
                            onChange={e => {
                              const newFas = [...(content.uks?.fasilitas || [])];
                              newFas[idx] = { ...newFas[idx], nama: e.target.value };
                              updateContentField('uks', { ...content.uks, fasilitas: newFas });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-500 block font-bold">Ikon (Gaya Flaticon)</label>
                          <button
                            type="button"
                            onClick={() => setIconPickerState({
                              isOpen: true,
                              currentValue: f.iconName || 'Bed',
                              onSelect: (selectedName) => {
                                const newFas = [...(content.uks?.fasilitas || [])];
                                newFas[idx] = { ...newFas[idx], iconName: selectedName };
                                updateContentField('uks', { ...content.uks, fasilitas: newFas });
                              }
                            })}
                            className="w-full flex items-center justify-between px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 text-left cursor-pointer transition-colors"
                          >
                            <div className="flex items-center space-x-2">
                              <div className="h-6 w-6 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                                {React.createElement((Icons as any)[f.iconName] || Icons.Bed, { className: "h-3.5 w-3.5" })}
                              </div>
                              <span className="text-[11px] font-bold text-slate-700">{f.iconName || 'Bed'}</span>
                            </div>
                            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                          </button>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 block font-bold">Deskripsi</label>
                        <textarea
                          value={f.deskripsi || ''}
                          onChange={e => {
                            const newFas = [...(content.uks?.fasilitas || [])];
                            newFas[idx] = { ...newFas[idx], deskripsi: e.target.value };
                            updateContentField('uks', { ...content.uks, fasilitas: newFas });
                          }}
                          rows={2}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Program Kerja */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Program Kerja & Kegiatan</h4>
                  <button
                    onClick={() => {
                      const newProg = [...(content.uks?.program || [])];
                      newProg.push({ id: 'p_uks_' + Date.now(), nama: 'Program Baru', deskripsi: 'Penjelasan...', jadwal: 'Hari/Jadwal' });
                      updateContentField('uks', { ...content.uks, program: newProg });
                    }}
                    className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange rounded-lg text-[10px] font-black uppercase flex items-center space-x-1"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Program</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {(content.uks?.program || []).map((p, idx) => (
                    <div key={p.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative">
                      <button
                        onClick={() => {
                          const newProg = (content.uks?.program || []).filter(item => item.id !== p.id);
                          updateContentField('uks', { ...content.uks, program: newProg });
                        }}
                        className="absolute top-4 right-4 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-bold">Nama Program</label>
                          <input
                            type="text"
                            value={p.nama || ''}
                            onChange={e => {
                              const newProg = [...(content.uks?.program || [])];
                              newProg[idx] = { ...newProg[idx], nama: e.target.value };
                              updateContentField('uks', { ...content.uks, program: newProg });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 block font-bold">Jadwal/Waktu</label>
                          <input
                            type="text"
                            value={p.jadwal || ''}
                            onChange={e => {
                              const newProg = [...(content.uks?.program || [])];
                              newProg[idx] = { ...newProg[idx], jadwal: e.target.value };
                              updateContentField('uks', { ...content.uks, program: newProg });
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 block font-bold">Deskripsi Kegiatan</label>
                        <textarea
                          value={p.deskripsi || ''}
                          onChange={e => {
                            const newProg = [...(content.uks?.program || [])];
                            newProg[idx] = { ...newProg[idx], deskripsi: e.target.value };
                            updateContentField('uks', { ...content.uks, program: newProg });
                          }}
                          rows={2}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dokumen UKS */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dokumen UKS</h4>
                  <button
                    onClick={() => {
                      const newDocs = [...(content.uks?.dokumen || [])];
                      newDocs.push({ id: 'doc_uks_' + Date.now(), title: 'Dokumen Baru', url: '#' });
                      updateContentField('uks', { ...content.uks, dokumen: newDocs });
                    }}
                    className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange rounded-lg text-[10px] font-black uppercase flex items-center space-x-1 cursor-pointer hover:bg-brand-orange/20 transition-all"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Dokumen</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {(content.uks?.dokumen || []).map((doc, idx) => (
                    <div key={doc.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative">
                      <button
                        onClick={() => {
                          const newDocs = (content.uks?.dokumen || []).filter(item => item.id !== doc.id);
                          updateContentField('uks', { ...content.uks, dokumen: newDocs });
                        }}
                        className="absolute top-4 right-4 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100 cursor-pointer"
                        title="Hapus dokumen"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 block font-bold">Judul Dokumen</label>
                        <input
                          type="text"
                          value={doc.title || ''}
                          onChange={e => {
                            const newDocs = [...(content.uks?.dokumen || [])];
                            newDocs[idx] = { ...newDocs[idx], title: e.target.value };
                            updateContentField('uks', { ...content.uks, dokumen: newDocs });
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800 focus:ring-1 focus:ring-brand-orange outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] text-slate-400 block font-bold">URL Dokumen</label>
                        <input
                          type="text"
                          value={doc.url || ''}
                          onChange={e => {
                            const newDocs = [...(content.uks?.dokumen || [])];
                            newDocs[idx] = { ...newDocs[idx], url: e.target.value };
                            updateContentField('uks', { ...content.uks, dokumen: newDocs });
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600 focus:ring-1 focus:ring-brand-orange outline-none"
                          placeholder="Contoh: https://drive.google.com/file/d/.../view"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION: KOMITE */}
          {activeSection === 'komite' && (
            <div className="space-y-6 font-sans text-left">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Deskripsi Komite Sekolah</label>
                <textarea
                  value={content.komite?.deskripsi || ''}
                  onChange={e => updateContentField('komite', { ...content.komite, deskripsi: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ImageUpload
                  value={content.komite?.foto || ''}
                  onChange={val => updateContentField('komite', { ...content.komite, foto: val })}
                  label="Foto Komite Sekolah"
                />
                <ImageUpload
                  value={content.strukturKomiteImageUrl || ''}
                  onChange={val => updateContentField('strukturKomiteImageUrl', val)}
                  label="Gambar Bagan Struktur Komite"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 font-bold block">Periode Kepengurusan</label>
                <input
                  type="text"
                  value={content.komite?.periode || ''}
                  onChange={e => updateContentField('komite', { ...content.komite, periode: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-slate-200 text-slate-800 rounded-xl font-bold"
                  placeholder="Masa Bakti 2024 - 2027"
                />
              </div>

              {/* Susunan Pengurus Komite */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Susunan Pengurus Komite</h4>
                  <button
                    onClick={() => {
                      const next = [...(content.strukturKomite || [])];
                      next.push({
                        id: 'sk_' + Date.now(),
                        name: 'Nama Pengurus Baru',
                        nip: '-',
                        role: 'Anggota',
                        tugasMengajar: '-',
                        tugasTambahan: 'Perwakilan Wali Murid',
                        photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
                        order: next.length + 1
                      });
                      updateContentField('strukturKomite', next);
                    }}
                    className="px-2.5 py-1 bg-brand-primary/10 text-brand-primary rounded-lg text-[10px] font-black uppercase flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Pengurus</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {(content.strukturKomite || []).map((member, idx) => (
                    <div key={member.id} className="p-3.5 bg-white border border-slate-200 rounded-2xl space-y-2.5 relative">
                      <button
                        onClick={() => {
                          const filtered = (content.strukturKomite || []).filter(item => item.id !== member.id);
                          updateContentField('strukturKomite', filtered);
                        }}
                        className="absolute top-3.5 right-3.5 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100 cursor-pointer"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pr-6">
                        <input
                          type="text"
                          value={member.name || ''}
                          onChange={e => {
                            const next = [...(content.strukturKomite || [])];
                            next[idx] = { ...next[idx], name: e.target.value };
                            updateContentField('strukturKomite', next);
                          }}
                          placeholder="Nama Pengurus"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                        />
                        <input
                          type="text"
                          value={member.role || ''}
                          onChange={e => {
                            const next = [...(content.strukturKomite || [])];
                            next[idx] = { ...next[idx], role: e.target.value };
                            updateContentField('strukturKomite', next);
                          }}
                          placeholder="Jabatan Komite"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-brand-orange font-bold"
                        />
                        <input
                          type="text"
                          value={member.tugasTambahan || ''}
                          onChange={e => {
                            const next = [...(content.strukturKomite || [])];
                            next[idx] = { ...next[idx], tugasTambahan: e.target.value };
                            updateContentField('strukturKomite', next);
                          }}
                          placeholder="Bidang / Keterangan"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                        />
                        <input
                          type="text"
                          value={member.photo || ''}
                          onChange={e => {
                            const next = [...(content.strukturKomite || [])];
                            next[idx] = { ...next[idx], photo: e.target.value };
                            updateContentField('strukturKomite', next);
                          }}
                          placeholder="URL Foto"
                          className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-mono"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dokumen Komite */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Dokumen Komite Sekolah</h4>
                  <button
                    onClick={() => {
                      const newDocs = [...(content.komite?.dokumen || [])];
                      newDocs.push({ id: 'doc_kom_' + Date.now(), title: 'Dokumen Baru', url: '#' });
                      updateContentField('komite', { ...content.komite, dokumen: newDocs });
                    }}
                    className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange rounded-lg text-[10px] font-black uppercase flex items-center space-x-1 cursor-pointer"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Tambah Dokumen</span>
                  </button>
                </div>
                <div className="space-y-3">
                  {(content.komite?.dokumen || []).map((doc, idx) => (
                    <div key={doc.id} className="p-3.5 bg-white border border-slate-200 rounded-2xl space-y-2 relative">
                      <button
                        onClick={() => {
                          const newDocs = (content.komite?.dokumen || []).filter(item => item.id !== doc.id);
                          updateContentField('komite', { ...content.komite, dokumen: newDocs });
                        }}
                        className="absolute top-3.5 right-3.5 p-1 bg-red-50 text-red-500 rounded hover:bg-red-100 cursor-pointer"
                      >
                        <Trash className="h-3 w-3" />
                      </button>
                      <input
                        type="text"
                        value={doc.title || ''}
                        onChange={e => {
                          const newDocs = [...(content.komite?.dokumen || [])];
                          newDocs[idx] = { ...newDocs[idx], title: e.target.value };
                          updateContentField('komite', { ...content.komite, dokumen: newDocs });
                        }}
                        placeholder="Judul Dokumen"
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold pr-8"
                      />
                      <input
                        type="text"
                        value={doc.url || ''}
                        onChange={e => {
                          const newDocs = [...(content.komite?.dokumen || [])];
                          newDocs[idx] = { ...newDocs[idx], url: e.target.value };
                          updateContentField('komite', { ...content.komite, dokumen: newDocs });
                        }}
                        placeholder="URL Dokumen (Contoh: https://drive.google.com/...)"
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: KEUNGGULAN */}
          {activeSection === 'keunggulan' && (
            <div className="space-y-6">
              {content.keunggulan.map((item, idx) => (
                <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                    <span className="text-[10px] font-black text-brand-primary bg-brand-primary/10 px-2.5 py-0.5 rounded">Pilar Keunggulan {idx + 1}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-500 font-bold uppercase block">Ikon (Gaya Flaticon)</label>
                      <button
                        type="button"
                        onClick={() => setIconPickerState({
                          isOpen: true,
                          currentValue: item.iconName || 'Award',
                          onSelect: (selectedName) => {
                            updateContentListItem('keunggulan', item.id, 'iconName', selectedName);
                          }
                        })}
                        className="w-full flex items-center justify-between px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl hover:bg-slate-100 text-left cursor-pointer transition-colors"
                      >
                        <div className="flex items-center space-x-2">
                          <div className="h-6 w-6 rounded-full bg-brand-primary/10 text-brand-primary flex items-center justify-center">
                            {React.createElement((Icons as any)[item.iconName] || Icons.Award, { className: "h-3.5 w-3.5" })}
                          </div>
                          <span className="text-[11px] font-bold text-slate-700">{item.iconName || 'Award'}</span>
                        </div>
                        <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                      </button>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">Judul Pilar</label>
                      <input
                        type="text"
                        value={item.title || ''}
                        onChange={e => updateContentListItem('keunggulan', item.id, 'title', e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase block">Penjelasan Singkat</label>
                    <textarea
                      value={item.description || ''}
                      onChange={e => updateContentListItem('keunggulan', item.id, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SECTION 4: PROGRAMS */}
          {activeSection === 'programs' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total program: {content.programs.length}</span>
                <button
                  onClick={() => addContentListItem('programs', {
                    id: 'prog_' + Date.now(),
                    title: 'Program Baru',
                    description: 'Penjelasan program baru...',
                    category: 'Teknologi',
                    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Program</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.programs.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm relative">
                    <button
                      onClick={() => deleteContentListItem('programs', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2 space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Judul Program</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={e => updateContentListItem('programs', item.id, 'title', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Kategori</label>
                        <input
                          type="text"
                          value={item.category}
                          onChange={e => updateContentListItem('programs', item.id, 'category', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold block">Deskripsi Lengkap</label>
                      <textarea
                        value={item.description}
                        onChange={e => updateContentListItem('programs', item.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <ImageUpload
                      value={item.image}
                      onChange={val => updateContentListItem('programs', item.id, 'image', val)}
                      label="Foto Cover Program"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 5: PRESTASI */}
          {activeSection === 'prestasi' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total Prestasi: {content.prestasi.length}</span>
                <button
                  onClick={() => addContentListItem('prestasi', {
                    id: 'pres_' + Date.now(),
                    title: 'Prestasi Baru',
                    category: 'Akademik',
                    achievement: 'Juara 1 Lomba Baru',
                    date: 'Juni 2026',
                    description: 'Penjelasan prestasi baru...',
                    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Prestasi</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.prestasi.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm relative">
                    <button
                      onClick={() => deleteContentListItem('prestasi', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Nama Lomba / Event</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={e => updateContentListItem('prestasi', item.id, 'title', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Pencapaian (ex: Medali Emas)</label>
                        <input
                          type="text"
                          value={item.achievement}
                          onChange={e => updateContentListItem('prestasi', item.id, 'achievement', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold text-brand-orange"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Tanggal Pelaksanaan</label>
                        <input
                          type="text"
                          value={item.date}
                          onChange={e => updateContentListItem('prestasi', item.id, 'date', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Kategori Utama</label>
                        <select
                          value={item.category}
                          onChange={e => {
                              updateContentListItem('prestasi', item.id, 'category', e.target.value);
                              if (e.target.value !== 'Siswa') {
                                 updateContentListItem('prestasi', item.id, 'subCategory', undefined);
                              }
                          }}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                        >
                          <option value="Siswa">Siswa</option>
                          <option value="Guru">Guru</option>
                          <option value="Sekolah">Sekolah</option>
                        </select>
                      </div>
                      {item.category === 'Siswa' && (
                        <div className="space-y-1">
                          <label className="text-[10px] text-slate-400 font-bold block">Sub Kategori</label>
                          <select
                            value={item.subCategory || ''}
                            onChange={e => updateContentListItem('prestasi', item.id, 'subCategory', e.target.value)}
                            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                          >
                            <option value="">-- Pilih --</option>
                            <option value="Akademik">Akademik</option>
                            <option value="Non akademik">Non akademik</option>
                          </select>
                        </div>
                      )}
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold block">Rincian Cerita Singkat</label>
                      <textarea
                        value={item.description}
                        onChange={e => updateContentListItem('prestasi', item.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                      />
                    </div>
                    <ImageUpload
                      value={item.image}
                      onChange={val => updateContentListItem('prestasi', item.id, 'image', val)}
                      label="Foto Dokumentasi Prestasi"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 6: GURU */}
          {activeSection === 'guru' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total Guru: {content.guru.length}</span>
                <button
                  onClick={() => addContentListItem('guru', {
                    id: 'guru_' + Date.now(),
                    name: 'Guru Baru, S.Pd',
                    nip: '-',
                    role: 'Guru Wali Kelas',
                    subject: 'Mata Pelajaran',
                    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600',
                    socials: { email: 'guru@sdnremen2.sch.id' }
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Guru</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.guru.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm relative">
                    <button
                      onClick={() => deleteContentListItem('guru', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                    <div className="flex items-center space-x-3 border-b border-slate-100 pb-2">
                      <img src={item.photo} alt={item.name} className="h-10 w-10 rounded-full object-cover" />
                      <div className="truncate pr-8">
                        <h4 className="font-bold text-xs">{item.name}</h4>
                        <p className="text-[10px] text-slate-400">{item.role}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Nama Lengkap & Gelar</label>
                          <input
                            type="text"
                            value={item.name}
                            onChange={e => updateContentListItem('guru', item.id, 'name', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">NIP (Nomor Induk Pegawai)</label>
                          <input
                            type="text"
                            value={item.nip || ''}
                            onChange={e => updateContentListItem('guru', item.id, 'nip', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-mono font-bold"
                            placeholder="NIP. 19..."
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Jabatan/Wali Kelas</label>
                          <input
                            type="text"
                            value={item.role}
                            onChange={e => updateContentListItem('guru', item.id, 'role', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-brand-primary font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Mata Pelajaran</label>
                          <input
                            type="text"
                            value={item.subject}
                            onChange={e => updateContentListItem('guru', item.id, 'subject', e.target.value)}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <ImageUpload
                          value={item.photo}
                          onChange={val => updateContentListItem('guru', item.id, 'photo', val)}
                          label="Foto Profil Guru"
                        />
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">E-mail</label>
                          <input
                            type="email"
                            value={item.socials?.email || ''}
                            onChange={e => {
                              const s = { ...(item.socials || {}), email: e.target.value };
                              updateContentListItem('guru', item.id, 'socials', s);
                            }}
                            className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 7: GALERI */}
          {activeSection === 'galeri' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total Foto: {content.galeri.length}</span>
                <button
                  onClick={() => addContentListItem('galeri', {
                    id: 'gal_' + Date.now(),
                    title: 'Foto Kegiatan Baru',
                    category: 'Kegiatan',
                    url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Foto</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.galeri.map((photo) => (
                  <div key={photo.id} className="p-3 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm relative">
                    <img src={photo.url} alt={photo.title} className="w-full aspect-video rounded-xl object-cover" />
                    <button
                      onClick={() => deleteContentListItem('galeri', photo.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="col-span-2 space-y-1">
                          <label className="text-[9px] text-slate-400 font-bold uppercase block">Judul / Keterangan Dokumentasi</label>
                          <input
                            type="text"
                            value={photo.title}
                            onChange={e => updateContentListItem('galeri', photo.id, 'title', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-800"
                            placeholder="Judul / Keterangan Dokumentasi"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] text-slate-400 font-bold uppercase block">Jenis / Kategori</label>
                          <select
                            value={photo.category}
                            onChange={e => updateContentListItem('galeri', photo.id, 'category', e.target.value)}
                            className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-brand-orange font-bold focus:outline-none"
                          >
                            <option value="Kegiatan">Kegiatan</option>
                            <option value="Prestasi">Prestasi</option>
                            <option value="Pembelajaran">Pembelajaran</option>
                            <option value="Sarana">Sarana</option>
                          </select>
                        </div>
                      </div>
                      <ImageUpload
                        value={photo.url}
                        onChange={val => updateContentListItem('galeri', photo.id, 'url', val)}
                        label="Foto Dokumentasi Galeri"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: VIDEOS */}
          {activeSection === 'videos' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total Video: {(content.videos || []).length}</span>
                <button
                  onClick={() => addContentListItem('videos', {
                    id: 'vid_' + Date.now(),
                    youtubeId: 'dQw4w9WgXcQ',
                    title: 'Video Baru Sekolah',
                    duration: '5:00',
                    category: 'Kegiatan Siswa',
                    thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=600'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Video</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(content.videos || []).map((video) => (
                  <div key={video.id} className="p-3 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm relative">
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-100">
                      <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <div className="bg-red-600 text-white p-2 rounded-full shadow-lg">
                          <Play className="h-4 w-4 fill-white" />
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteContentListItem('videos', video.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer z-10"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                    <div className="space-y-2">
                      <div>
                        <label className="text-[9px] text-slate-400 uppercase font-black block mb-1">Judul Video</label>
                        <input
                          type="text"
                          value={video.title}
                          onChange={e => updateContentListItem('videos', video.id, 'title', e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                          placeholder="Judul Video"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black block mb-1">YouTube ID</label>
                          <input
                            type="text"
                            value={video.youtubeId}
                            onChange={e => updateContentListItem('videos', video.id, 'youtubeId', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-mono"
                            placeholder="Contoh: dQw4w9WgXcQ"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black block mb-1">Durasi (Menit)</label>
                          <input
                            type="text"
                            value={video.duration}
                            onChange={e => updateContentListItem('videos', video.id, 'duration', e.target.value)}
                            className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                            placeholder="Contoh: 4:15"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black block mb-1 font-bold">Kategori</label>
                          <select
                            value={video.category}
                            onChange={e => updateContentListItem('videos', video.id, 'category', e.target.value)}
                            className="w-full px-2 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-brand-orange font-bold focus:outline-none"
                          >
                            <option value="Profil Utama">Profil Utama</option>
                            <option value="Kegiatan Siswa">Kegiatan Siswa</option>
                            <option value="Smart Classroom">Smart Classroom</option>
                            <option value="Sains & Teknologi">Sains & Teknologi</option>
                            <option value="Kesenian & Budaya">Kesenian & Budaya</option>
                          </select>
                        </div>
                        <ImageUpload
                          value={video.thumbnail}
                          onChange={val => updateContentListItem('videos', video.id, 'thumbnail', val)}
                          label="Cover / Gambar Mini Video"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 8: EKSKUL */}
          {activeSection === 'ekskul' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total Ekskul: {content.ekstrakurikuler.length}</span>
                <button
                  onClick={() => addContentListItem('ekstrakurikuler', {
                    id: 'ek_' + Date.now(),
                    name: 'Ekstrakurikuler Baru',
                    description: 'Pembinaan karakter dan minat baru...',
                    iconName: 'Sparkles'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Ekskul</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.ekstrakurikuler.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2 relative">
                    <button
                      onClick={() => deleteContentListItem('ekstrakurikuler', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                    <div className="grid grid-cols-2 gap-2 pr-6">
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-400 block font-bold">Nama Kegiatan</label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={e => updateContentListItem('ekstrakurikuler', item.id, 'name', e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] text-slate-500 block font-bold">Ikon (Gaya Flaticon)</label>
                        <button
                          type="button"
                          onClick={() => setIconPickerState({
                            isOpen: true,
                            currentValue: item.iconName || 'Sparkles',
                            onSelect: (selectedName) => {
                              updateContentListItem('ekstrakurikuler', item.id, 'iconName', selectedName);
                            }
                          })}
                          className="w-full flex items-center justify-between px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 text-left cursor-pointer transition-colors"
                        >
                          <div className="flex items-center space-x-2">
                            <div className="h-6 w-6 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                              {React.createElement((Icons as any)[item.iconName] || Icons.Sparkles, { className: "h-3.5 w-3.5" })}
                            </div>
                            <span className="text-[11px] font-bold text-slate-700">{item.iconName || 'Sparkles'}</span>
                          </div>
                          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 block font-bold">Deskripsi</label>
                      <textarea
                        value={item.description}
                        onChange={e => updateContentListItem('ekstrakurikuler', item.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-600 font-light"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 9: PPDB / Admissions */}
          {activeSection === 'ppdb' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 block font-bold">Status Pendaftaran</label>
                  <select
                    value={content.ppdb.status}
                    onChange={e => updateContentField('ppdb', { ...content.ppdb, status: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-900 rounded-xl font-bold"
                  >
                    <option value="Open">Buka (Open)</option>
                    <option value="Closed">Tutup (Closed)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 block font-bold">Total Kuota Kursi</label>
                  <input
                    type="number"
                    value={content.ppdb.kuota}
                    onChange={e => updateContentField('ppdb', { ...content.ppdb, kuota: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 text-slate-900 rounded-xl font-bold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 block font-bold">Siswa Terdaftar</label>
                  <input
                    type="number"
                    value={content.ppdb.kuotaTerisi}
                    onChange={e => updateContentField('ppdb', { ...content.ppdb, kuotaTerisi: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 text-brand-primary rounded-xl font-black"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 block font-bold">Batas Tanggal Hitung Mundur</label>
                <input
                  type="datetime-local"
                  value={content.ppdb.countdownDate ? content.ppdb.countdownDate.substring(0, 16) : ''}
                  onChange={e => updateContentField('ppdb', { ...content.ppdb, countdownDate: e.target.value })}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-brand-orange rounded-xl font-bold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 block font-bold">Link Pendaftaran SPMB Online (Opsional)</label>
                <input
                  type="url"
                  value={content.ppdb.registrationLink || ''}
                  onChange={e => updateContentField('ppdb', { ...content.ppdb, registrationLink: e.target.value })}
                  placeholder="Contoh: https://spmb.tubankab.go.id (kosongkan untuk memakai halaman SPMB Online)"
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-900 rounded-xl font-medium"
                />
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Jika diisi, tombol <b>Daftar SPMB Online</b> akan langsung membuka link tersebut. Jika dikosongkan, tombol akan menuju ke halaman SPMB Online website sekolah.
                </p>
              </div>

              {/* Requirements editing */}
              <div className="space-y-3">
                <label className="text-xs text-slate-500 block font-bold">Persyaratan Berkas</label>
                {content.ppdb.persyaratan.map((req, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={req}
                      onChange={e => {
                        const newReqs = [...content.ppdb.persyaratan];
                        newReqs[idx] = e.target.value;
                        updateContentField('ppdb', { ...content.ppdb, persyaratan: newReqs });
                      }}
                      className="flex-grow px-3 py-2 text-xs bg-white border border-slate-200 text-slate-700 rounded-xl"
                    />
                    <button
                      onClick={() => {
                        const newReqs = content.ppdb.persyaratan.filter((_, i) => i !== idx);
                        updateContentField('ppdb', { ...content.ppdb, persyaratan: newReqs });
                      }}
                      className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newReqs = [...content.ppdb.persyaratan, 'Persyaratan baru...'];
                    updateContentField('ppdb', { ...content.ppdb, persyaratan: newReqs });
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-600 rounded-lg flex items-center space-x-1"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Berkas</span>
                </button>
              </div>

              {/* Jadwal Penting update */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="text-xs text-slate-500 block font-bold">Jadwal Penting SPMB</label>
                {(content.ppdb.jadwal || []).map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row gap-2 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                    <div className="flex-grow grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 block font-semibold">Nama Tahapan / Jalur</span>
                        <input
                          type="text"
                          value={item.phase}
                          onChange={e => {
                            const newJadwal = [...(content.ppdb.jadwal || [])];
                            newJadwal[idx] = { ...newJadwal[idx], phase: e.target.value };
                            updateContentField('ppdb', { ...content.ppdb, jadwal: newJadwal });
                          }}
                          placeholder="Contoh: Gelombang 1"
                          className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 block font-semibold">Waktu Pelaksanaan</span>
                        <input
                          type="text"
                          value={item.date}
                          onChange={e => {
                            const newJadwal = [...(content.ppdb.jadwal || [])];
                            newJadwal[idx] = { ...newJadwal[idx], date: e.target.value };
                            updateContentField('ppdb', { ...content.ppdb, jadwal: newJadwal });
                          }}
                          placeholder="Contoh: 1 - 20 Juni 2026"
                          className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        const newJadwal = (content.ppdb.jadwal || []).filter((_, i) => i !== idx);
                        updateContentField('ppdb', { ...content.ppdb, jadwal: newJadwal });
                      }}
                      className="p-1.5 self-end sm:self-center bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer flex-shrink-0"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newJadwal = [...(content.ppdb.jadwal || []), { phase: 'Tahapan Baru', date: 'Tanggal Pelaksanaan' }];
                    updateContentField('ppdb', { ...content.ppdb, jadwal: newJadwal });
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-600 rounded-lg flex items-center space-x-1"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Jadwal</span>
                </button>
              </div>

              {/* Alur & Prosedur Pendaftaran update */}
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <label className="text-xs text-slate-500 block font-bold">Alur & Prosedur Pendaftaran</label>
                {(content.ppdb.alur || []).map((item, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row gap-2 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl border border-slate-100 dark:border-slate-850">
                    <div className="flex-shrink-0 flex items-center justify-center bg-brand-primary/10 h-7 w-7 rounded-full text-brand-navy dark:text-white font-extrabold text-xs">
                      {idx + 1}
                    </div>
                    <div className="flex-grow grid grid-cols-1 gap-2">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 block font-semibold">Judul Alur</span>
                        <input
                          type="text"
                          value={item.title}
                          onChange={e => {
                            const newAlur = [...(content.ppdb.alur || [])];
                            newAlur[idx] = { ...newAlur[idx], title: e.target.value };
                            updateContentField('ppdb', { ...content.ppdb, alur: newAlur });
                          }}
                          placeholder="Contoh: Pengisian Formulir"
                          className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg"
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 block font-semibold">Deskripsi Alur</span>
                        <textarea
                          value={item.desc}
                          onChange={e => {
                            const newAlur = [...(content.ppdb.alur || [])];
                            newAlur[idx] = { ...newAlur[idx], desc: e.target.value };
                            updateContentField('ppdb', { ...content.ppdb, alur: newAlur });
                          }}
                          placeholder="Keterangan alur..."
                          rows={2}
                          className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg"
                        />
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        const newAlur = (content.ppdb.alur || []).filter((_, i) => i !== idx)
                          .map((val, i) => ({ ...val, step: i + 1 }));
                        updateContentField('ppdb', { ...content.ppdb, alur: newAlur });
                      }}
                      className="p-1.5 self-end sm:self-center bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer flex-shrink-0"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const nextStep = (content.ppdb.alur || []).length + 1;
                    const newAlur = [...(content.ppdb.alur || []), { step: nextStep, title: 'Langkah Baru', desc: 'Penjelasan detail langkah pendaftaran...' }];
                    updateContentField('ppdb', { ...content.ppdb, alur: newAlur });
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-600 rounded-lg flex items-center space-x-1"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Alur</span>
                </button>
              </div>

              {/* SPMB Student Management Callout */}
              <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Manajemen Calon Siswa SPMB</h4>
                  <span className="text-[10px] bg-brand-primary/10 text-brand-primary px-2.5 py-1 rounded-full font-bold">
                    Otomatis
                  </span>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Semua siswa yang mendaftar online akan tercatat dan dihitung secara real-time. Anda dapat mengedit detail (nama, NIK, status diterima/tidak diterima) atau menghapus siswa tersebut langsung pada tabel halaman <b>SPMB Online</b> di website ini saat mode edit aktif.
                </p>
                <button
                  onClick={() => {
                    setActiveSection(null); // Close the CMS modal
                    setTimeout(() => {
                      window.location.href = '/spmb#daftar-siswa-diterima';
                    }, 100);
                  }}
                  className="px-4 py-2 bg-brand-primary hover:bg-brand-primary/90 text-slate-950 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                >
                  Lihat & Kelola Daftar Siswa di Halaman SPMB
                </button>
              </div>
            </div>
          )}

          {/* SECTION 10: FAQ */}
          {activeSection === 'faq' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total FAQ: {content.faq.length}</span>
                <button
                  onClick={() => addContentListItem('faq', {
                    id: 'faq_' + Date.now(),
                    question: 'Pertanyaan baru?',
                    answer: 'Jawaban detail...'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah FAQ</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.faq.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-2 relative">
                    <button
                      onClick={() => deleteContentListItem('faq', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-3.5 w-3.5" />
                    </button>
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Pertanyaan</label>
                        <input
                          type="text"
                          value={item.question}
                          onChange={e => updateContentListItem('faq', item.id, 'question', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Jawaban</label>
                        <textarea
                          value={item.answer}
                          onChange={e => updateContentListItem('faq', item.id, 'answer', e.target.value)}
                          rows={2}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 11: BERITA */}
          {activeSection === 'berita' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total Artikel: {content.berita.length}</span>
                <button
                  onClick={() => addContentListItem('berita', {
                    id: 'berita_' + Date.now(),
                    title: 'Berita Sekolah Terbaru',
                    category: 'Akademik',
                    summary: 'Penjelasan ringkas berita...',
                    content: 'Tulis isi konten berita selengkapnya...',
                    date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
                    thumbnail: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tulis Berita Baru</span>
                </button>
              </div>

              <div className="space-y-6">
                {content.berita.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm relative">
                    <button
                      onClick={() => deleteContentListItem('berita', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Judul Berita</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={e => updateContentListItem('berita', item.id, 'title', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Kategori</label>
                        <input
                          type="text"
                          value={item.category}
                          onChange={e => updateContentListItem('berita', item.id, 'category', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Tanggal Terbit</label>
                        <input
                          type="text"
                          value={item.date}
                          onChange={e => updateContentListItem('berita', item.id, 'date', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        />
                      </div>
                      <ImageUpload
                        value={item.thumbnail}
                        onChange={val => updateContentListItem('berita', item.id, 'thumbnail', val)}
                        label="Gambar Cover Berita"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold block">Ringkasan Berita</label>
                      <textarea
                        value={item.summary}
                        onChange={e => updateContentListItem('berita', item.id, 'summary', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-600"
                      />
                    </div>
                    <RichTextEditor 
                      label="Konten Artikel Lengkap"
                      value={item.content}
                      onChange={val => updateContentListItem('berita', item.id, 'content', val)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION 12: TESTIMONI */}
          {activeSection === 'testimoni' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-brand-navy/5 p-4 rounded-2xl">
                <span className="text-xs text-slate-600 font-bold">Total Testimoni: {content.testimoni.length}</span>
                <button
                  onClick={() => addContentListItem('testimoni', {
                    id: 'test_' + Date.now(),
                    name: 'Bapak / Ibu Wali',
                    role: 'Orang Tua',
                    relation: 'Orang Tua dari Siswa Kelas 2',
                    content: 'Testimoni positif seputar pelayanan sekolah...',
                    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
                  })}
                  className="px-3 py-1.5 bg-brand-orange text-white text-xs font-bold rounded-xl flex items-center space-x-1 hover:bg-brand-orange/90 transition-colors cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Tambah Testimoni</span>
                </button>
              </div>

              <div className="space-y-4">
                {content.testimoni.map((item) => (
                  <div key={item.id} className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-sm relative">
                    <button
                      onClick={() => deleteContentListItem('testimoni', item.id)}
                      className="absolute top-4 right-4 p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Nama Lengkap</label>
                        <input
                          type="text"
                          value={item.name}
                          onChange={e => updateContentListItem('testimoni', item.id, 'name', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Hubungan / Peran (ex: Wali Kelas 3)</label>
                        <input
                          type="text"
                          value={item.relation}
                          onChange={e => updateContentListItem('testimoni', item.id, 'relation', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold block">Peran Kategori</label>
                        <select
                          value={item.role}
                          onChange={e => updateContentListItem('testimoni', item.id, 'role', e.target.value)}
                          className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none font-bold"
                        >
                          <option value="Orang Tua">Orang Tua</option>
                          <option value="Alumni">Alumni</option>
                          <option value="Guru">Guru</option>
                          <option value="Siswa">Siswa</option>
                        </select>
                      </div>
                      <ImageUpload
                        value={item.avatar}
                        onChange={val => updateContentListItem('testimoni', item.id, 'avatar', val)}
                        label="Foto Avatar"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold block">Komentar Testimoni</label>
                      <textarea
                        value={item.content}
                        onChange={e => updateContentListItem('testimoni', item.id, 'content', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-600 font-light"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION: STRUKTUR ORGANISASI */}
          {activeSection === 'struktur' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200 pb-4">
                <h4 className="font-display font-bold text-slate-800 text-sm">Kelola Link Gambar Bagan Struktur</h4>
                <p className="text-xs text-slate-500">
                  Unggah gambar bagan struktur organisasi sekolah, komite, UKS, perpustakaan, atau ekstrakurikuler ke hosting gambar Anda (seperti ImgBB, Postimages, Canva, dsb), lalu masukkan link langsung (Direct Link) gambarnya di sini.
                </p>
              </div>

              <div className="space-y-5">
                {/* 1. Struktur Sekolah */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-display font-black text-slate-800 text-xs uppercase tracking-tight">Struktur Organisasi Sekolah</span>
                  </div>
                  <ImageUpload
                    value={content.strukturSekolahImageUrl || ''}
                    onChange={val => updateContentField('strukturSekolahImageUrl', val)}
                    label="Bagan Struktur Organisasi Sekolah"
                  />
                </div>

                {/* 2. Struktur Komite */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-display font-black text-slate-800 text-xs uppercase tracking-tight">Struktur Komite Sekolah</span>
                  </div>
                  <ImageUpload
                    value={content.strukturKomiteImageUrl || ''}
                    onChange={val => updateContentField('strukturKomiteImageUrl', val)}
                    label="Bagan Struktur Komite Sekolah"
                  />
                </div>

                {/* 3. Struktur UKS */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-500">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-display font-black text-slate-800 text-xs uppercase tracking-tight">Struktur Organisasi UKS</span>
                  </div>
                  <ImageUpload
                    value={content.strukturUKSImageUrl || ''}
                    onChange={val => updateContentField('strukturUKSImageUrl', val)}
                    label="Bagan Struktur Organisasi UKS"
                  />
                </div>

                {/* 4. Struktur Perpustakaan */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-display font-black text-slate-800 text-xs uppercase tracking-tight">Struktur Organisasi Perpustakaan</span>
                  </div>
                  <ImageUpload
                    value={content.strukturPerpustakaanImageUrl || ''}
                    onChange={val => updateContentField('strukturPerpustakaanImageUrl', val)}
                    label="Bagan Struktur Organisasi Perpustakaan"
                  />
                </div>

                {/* 5. Struktur Ekstrakurikuler */}
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="h-8 w-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-500">
                      <Users className="h-4.5 w-4.5" />
                    </div>
                    <span className="font-display font-black text-slate-800 text-xs uppercase tracking-tight">Struktur Organisasi Ekstrakurikuler</span>
                  </div>
                  <ImageUpload
                    value={content.strukturEkskulImageUrl || ''}
                    onChange={val => updateContentField('strukturEkskulImageUrl', val)}
                    label="Bagan Struktur Organisasi Ekstrakurikuler"
                  />
                </div>
              </div>

              {/* Instructions Box */}
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex items-start space-x-2.5 text-amber-800 text-xs">
                <HelpCircle className="h-4.5 w-4.5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <h5 className="font-bold uppercase tracking-wider">Petunjuk Link Gambar:</h5>
                  <ul className="list-disc pl-4 space-y-1 text-amber-700 font-medium">
                    <li>Upload gambar bagan Anda ke situs gratis seperti <a href="https://imgbb.com/" target="_blank" rel="noreferrer" className="underline font-bold hover:text-amber-900 font-bold">ImgBB</a> atau <a href="https://postimages.org/" target="_blank" rel="noreferrer" className="underline font-bold hover:text-amber-900 font-bold">Postimages</a>.</li>
                    <li>Gunakan <strong>Direct Link / Link Langsung</strong> yang berakhiran dengan ekstensi gambar (misal <code>.jpg</code>, <code>.png</code>).</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 13: CONTACT */}
          {activeSection === 'contact' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 block font-bold">Nomor Telepon Sekretariat</label>
                  <input
                    type="text"
                    value={content.contact.telepon || ''}
                    onChange={e => updateContentField('contact', { ...content.contact, telepon: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-900 rounded-xl"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-500 block font-bold">Email Resmi Sekolah</label>
                  <input
                    type="email"
                    value={content.contact.email || ''}
                    onChange={e => updateContentField('contact', { ...content.contact, email: e.target.value })}
                    className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-900 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 block font-bold">Alamat Fisik Sekolah</label>
                <textarea
                  value={content.contact.alamat || ''}
                  onChange={e => updateContentField('contact', { ...content.contact, alamat: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-900 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 block font-bold">Jam Operasional</label>
                <input
                  type="text"
                  value={content.contact.jamOperasional || ''}
                  onChange={e => updateContentField('contact', { ...content.contact, jamOperasional: e.target.value })}
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-200 text-slate-900 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-500 block font-bold">Google Maps Embed URL</label>
                <input
                  type="text"
                  value={content.contact.mapsEmbedUrl || ''}
                  onChange={e => updateContentField('contact', { ...content.contact, mapsEmbedUrl: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-white border border-slate-200 font-mono text-slate-500 rounded-xl"
                />
              </div>

              {/* Medsos URLs */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Tautan Media Sosial</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">Instagram</label>
                    <input
                      type="text"
                      value={content.contact.socials?.instagram || ''}
                      onChange={e => updateContentField('contact', { 
                        ...content.contact, 
                        socials: { ...content.contact.socials, instagram: e.target.value } 
                      })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">YouTube</label>
                    <input
                      type="text"
                      value={content.contact.socials?.youtube || ''}
                      onChange={e => updateContentField('contact', { 
                        ...content.contact, 
                        socials: { ...content.contact.socials, youtube: e.target.value } 
                      })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">TikTok</label>
                    <input
                      type="text"
                      value={content.contact.socials?.tiktok || ''}
                      onChange={e => updateContentField('contact', { 
                        ...content.contact, 
                        socials: { ...content.contact.socials, tiktok: e.target.value } 
                      })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block">Facebook</label>
                    <input
                      type="text"
                      value={content.contact.socials?.facebook || ''}
                      onChange={e => updateContentField('contact', { 
                        ...content.contact, 
                        socials: { ...content.contact.socials, facebook: e.target.value } 
                      })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Actions */}
        <div className="px-6 py-4 bg-slate-100 border-t border-slate-200 flex flex-col space-y-3">
          {errorText && (
            <div className="text-xs bg-red-100 text-red-700 font-bold px-4 py-2 rounded-xl border border-red-200 animate-pulse">
              ⚠️ {errorText}
            </div>
          )}
          <div className="flex items-center justify-between">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Perubahan langsung tampil di web!</p>
            <div className="flex space-x-3">
              <button
                onClick={handleClose}
                className="px-5 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer shadow-sm"
              >
                Tutup
              </button>
              <button
                onClick={async () => {
                  try {
                    setErrorText(null);
                    await saveChanges();
                    handleClose();
                  } catch (err: any) {
                    setErrorText('Gagal menyimpan ke server: ' + (err.message || err));
                  }
                }}
                disabled={isSaving}
                className="px-5 py-2.5 bg-brand-primary text-white hover:bg-brand-primary/90 text-xs font-bold rounded-xl shadow-md shadow-brand-primary/20 transition-all flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
              >
                <Save className="h-4 w-4" />
                <span>{isSaving ? 'Menyimpan...' : 'Simpan & Tutup'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* FLATICON STYLE ICON PICKER DIALOG */}
      {iconPickerState && iconPickerState.isOpen && (
        <div className="fixed inset-0 bg-slate-950/75 backdrop-blur-md z-[200] flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 flex flex-col max-h-[85vh] overflow-hidden animate-scale-up">
            {/* Picker Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-brand-primary/10 via-[#AFDDFF]/10 to-brand-cream/10 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-blue-500 text-white rounded-2xl shadow-md">
                  <LayoutGrid className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display font-black text-slate-900 text-base leading-tight">Pilih Ikon Gaya Flaticon</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Visual Flat Icon Browser</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIconPickerState(null);
                  setSearchQuery('');
                }}
                className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-xl transition-all cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search Input */}
            <div className="p-4 bg-slate-50/50 border-b border-slate-100">
              <input
                type="text"
                placeholder="Cari ikon... (contoh: Buku, Piala, Laptop, AC...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
                className="w-full px-4 py-2.5 text-sm bg-white border border-slate-200 text-slate-800 rounded-xl focus:ring-2 focus:ring-brand-primary outline-none transition-all shadow-sm font-medium"
              />
            </div>

            {/* Grid of Icons categorized */}
            <div className="flex-grow p-6 overflow-y-auto space-y-6">
              {CATEGORIZED_ICONS.map((cat) => {
                const filteredItems = cat.items.filter(item => 
                  item.name.toLowerCase().includes(searchQuery) || 
                  item.label.toLowerCase().includes(searchQuery) ||
                  item.tags.some(t => t.includes(searchQuery))
                );

                if (filteredItems.length === 0) return null;

                return (
                  <div key={cat.category} className="space-y-3">
                    <h5 className="text-[10px] text-slate-400 font-black uppercase tracking-widest block border-b border-slate-100 pb-1">
                      {cat.category}
                    </h5>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
                      {filteredItems.map((item) => {
                        const Icon = (Icons as any)[item.name] || Icons.Sparkles;
                        const isSelected = iconPickerState.currentValue === item.name;
                        
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => {
                              iconPickerState.onSelect(item.name);
                              setIconPickerState(null);
                              setSearchQuery('');
                            }}
                            className={`group relative flex flex-col items-center justify-center p-3 rounded-2xl border transition-all cursor-pointer hover:-translate-y-1 ${
                              isSelected 
                                ? 'bg-brand-primary/10 border-brand-primary shadow-md shadow-brand-primary/10' 
                                : 'bg-white border-slate-200/60 hover:bg-slate-50 hover:border-brand-primary/30'
                            }`}
                            title={item.label}
                          >
                            <div className={`h-11 w-11 rounded-full flex items-center justify-center transition-transform group-hover:scale-105 shadow-sm ${item.colorClass} ${isSelected ? 'scale-105' : ''}`}>
                              <Icon className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-[9px] font-bold text-slate-700 mt-2 text-center truncate w-full group-hover:text-brand-primary">
                              {item.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
              {CATEGORIZED_ICONS.every(cat => cat.items.filter(item => 
                item.name.toLowerCase().includes(searchQuery) || 
                item.label.toLowerCase().includes(searchQuery) ||
                item.tags.some(t => t.includes(searchQuery))
              ).length === 0) && (
                <div className="text-center py-12">
                  <HelpCircle className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-xs font-bold text-slate-500">Ikon tidak ditemukan</p>
                  <p className="text-[10px] text-slate-400 mt-1">Coba gunakan kata kunci pencarian yang lain.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

const CATEGORIZED_ICONS = [
  {
    category: 'Pendidikan & Belajar',
    items: [
      { name: 'BookOpen', label: 'Buku Buka', tags: ['buku', 'baca', 'perpustakaan', 'book', 'read'], colorClass: 'bg-indigo-500' },
      { name: 'GraduationCap', label: 'Toga Wisuda', tags: ['toga', 'wisuda', 'kelulusan', 'graduation', 'cap', 'alumni'], colorClass: 'bg-blue-600' },
      { name: 'Award', label: 'Sertifikat', tags: ['piagam', 'penghargaan', 'sertifikat', 'award', 'medal', 'juara'], colorClass: 'bg-yellow-500' },
      { name: 'Trophy', label: 'Piala Emas', tags: ['juara', 'piala', 'trophy', 'prestasi', 'win', 'gold'], colorClass: 'bg-amber-500' },
      { name: 'Medal', label: 'Medali Juara', tags: ['medali', 'juara', 'piala', 'prestasi', 'medal'], colorClass: 'bg-amber-600' },
      { name: 'Crown', label: 'Mahkota Juara', tags: ['mahkota', 'utama', 'juara', 'prestasi', 'crown'], colorClass: 'bg-yellow-600' },
      { name: 'Brain', label: 'Kecerdasan', tags: ['otak', 'cerdas', 'pikir', 'brain', 'smart', 'ipa'], colorClass: 'bg-pink-500' },
      { name: 'School', label: 'Gedung Sekolah', tags: ['sekolah', 'gedung', 'school', 'building', 'kelas'], colorClass: 'bg-sky-500' },
      { name: 'Presentation', label: 'Papan Tulis', tags: ['mengajar', 'kelas', 'papan', 'presentation', 'board', 'guru'], colorClass: 'bg-teal-600' },
      { name: 'Compass', label: 'Kompas', tags: ['arah', 'petualang', 'pramuka', 'compass', 'guide'], colorClass: 'bg-teal-500' },
      { name: 'Pencil', label: 'Pensil', tags: ['tulis', 'gambar', 'pensil', 'pencil', 'write'], colorClass: 'bg-orange-400' },
      { name: 'Palette', label: 'Palet Lukis', tags: ['seni', 'gambar', 'lukis', 'art', 'palette'], colorClass: 'bg-purple-500' },
      { name: 'Sparkles', label: 'Kreativitas', tags: ['kreatif', 'bintang', 'magis', 'sparkles', 'magic'], colorClass: 'bg-yellow-400' },
      { name: 'Lightbulb', label: 'Ide Cerdas', tags: ['ide', 'lampu', 'pikir', 'idea', 'bulb'], colorClass: 'bg-amber-400' },
      { name: 'Book', label: 'Buku Tertutup', tags: ['buku', 'pelajaran', 'kitab', 'book', 'studi'], colorClass: 'bg-indigo-600' },
      { name: 'Library', label: 'Rak Buku', tags: ['perpustakaan', 'rak', 'baca', 'library', 'bookshelf'], colorClass: 'bg-violet-600' },
      { name: 'Notebook', label: 'Buku Catatan', tags: ['buku', 'catat', 'tulis', 'notes', 'notebook'], colorClass: 'bg-blue-500' },
      { name: 'Calculator', label: 'Kalkulator', tags: ['matematika', 'hitung', 'angka', 'calculator', 'math'], colorClass: 'bg-neutral-700' },
      { name: 'Microscope', label: 'Mikroskop', tags: ['sains', 'lab', 'penelitian', 'microscope', 'science', 'biologi'], colorClass: 'bg-cyan-600' },
      { name: 'Globe', label: 'Bola Dunia', tags: ['bumi', 'peta', 'geografi', 'globe', 'dunia', 'ips'], colorClass: 'bg-sky-600' },
      { name: 'Languages', label: 'Multi Bahasa', tags: ['bahasa', 'inggris', 'terjemah', 'languages', 'translate'], colorClass: 'bg-rose-500' },
      { name: 'FileBadge', label: 'Lencana Dokumen', tags: ['dokumen', 'ijazah', 'lencana', 'sk', 'file', 'badge'], colorClass: 'bg-blue-700' },
      { name: 'Backpack', label: 'Tas Sekolah', tags: ['tas', 'ransel', 'sekolah', 'backpack', 'bag'], colorClass: 'bg-orange-500' },
      { name: 'Clipboard', label: 'Papan Ujian', tags: ['tugas', 'ujian', 'soal', 'papan', 'clipboard'], colorClass: 'bg-emerald-600' },
      { name: 'FileText', label: 'File Dokumen', tags: ['dokumen', 'materi', 'tugas', 'file', 'pdf'], colorClass: 'bg-blue-500' },
    ]
  },
  {
    category: 'Fasilitas & Penunjang',
    items: [
      { name: 'Building', label: 'Gedung Kelas', tags: ['ruangan', 'kelas', 'gedung', 'building'], colorClass: 'bg-slate-500' },
      { name: 'Building2', label: 'Gedung Utama', tags: ['sekolah', 'kantor', 'utama', 'gedung', 'building'], colorClass: 'bg-slate-600' },
      { name: 'Laptop', label: 'Komputer', tags: ['lab', 'komputer', 'laptop', 'it', 'tech', 'ict'], colorClass: 'bg-blue-500' },
      { name: 'Tablet', label: 'Tablet Belajar', tags: ['gawai', 'it', 'tablet', 'screen', 'ipad'], colorClass: 'bg-cyan-500' },
      { name: 'Wifi', label: 'Internet Cepat', tags: ['wifi', 'sinyal', 'internet', 'network', 'hotspot'], colorClass: 'bg-sky-400' },
      { name: 'Wind', label: 'Pendingin AC', tags: ['ac', 'udara', 'dingin', 'kipas', 'wind', 'cooler'], colorClass: 'bg-cyan-400' },
      { name: 'Monitor', label: 'Layar Proyektor', tags: ['layar', 'tv', 'monitor', 'display', 'proyektor'], colorClass: 'bg-slate-600' },
      { name: 'Bed', label: 'Tempat Tidur UKS', tags: ['uks', 'tidur', 'kasur', 'bed', 'rest', 'klinik'], colorClass: 'bg-emerald-500' },
      { name: 'TreePine', label: 'Taman Hijau', tags: ['pohon', 'taman', 'hijau', 'pinus', 'tree', 'kebun'], colorClass: 'bg-emerald-600' },
      { name: 'ChefHat', label: 'Kantin Sehat', tags: ['kantin', 'makan', 'koki', 'chef', 'food', 'jajan'], colorClass: 'bg-orange-500' },
      { name: 'Printer', label: 'Mesin Cetak', tags: ['cetak', 'kertas', 'printer', 'copy', 'fotokopi'], colorClass: 'bg-slate-400' },
      { name: 'Tv', label: 'Televisi Kelas', tags: ['tv', 'layar', 'video', 'television'], colorClass: 'bg-red-500' },
      { name: 'Database', label: 'Pusat Data', tags: ['server', 'data', 'it', 'database'], colorClass: 'bg-zinc-600' },
      { name: 'Shield', label: 'Pos Satpam', tags: ['satpam', 'aman', 'pos', 'shield', 'security'], colorClass: 'bg-indigo-700' },
      { name: 'Key', label: 'Kunci Ruangan', tags: ['kunci', 'loker', 'pintu', 'key'], colorClass: 'bg-amber-400' },
      { name: 'Utensils', label: 'Alat Makan', tags: ['sendok', 'garpu', 'makan', 'piring', 'utensils'], colorClass: 'bg-amber-600' },
      { name: 'Coffee', label: 'Ruang Guru', tags: ['kopi', 'teh', 'guru', 'istirahat', 'coffee', 'tea'], colorClass: 'bg-yellow-800' },
      { name: 'Trash2', label: 'Tempat Sampah', tags: ['sampah', 'bersih', 'buang', 'trash', 'dustbin'], colorClass: 'bg-rose-600' },
      { name: 'Car', label: 'Parkir Mobil', tags: ['mobil', 'parkir', 'kendaraan', 'car'], colorClass: 'bg-blue-600' },
      { name: 'Bus', label: 'Bus Sekolah', tags: ['bus', 'jemputan', 'mobil', 'kendaraan'], colorClass: 'bg-amber-500' },
      { name: 'Volume2', label: 'Sound System', tags: ['speaker', 'suara', 'audio', 'mic', 'volume'], colorClass: 'bg-violet-600' },
      { name: 'Briefcase', label: 'Kantor Staf', tags: ['kantor', 'tas', 'kerja', 'briefcase', 'office'], colorClass: 'bg-neutral-600' },
    ]
  },
  {
    category: 'Olahraga, Seni & Karakter',
    items: [
      { name: 'Flame', label: 'Semangat', tags: ['api', 'semangat', 'pramuka', 'flame', 'fire'], colorClass: 'bg-red-500' },
      { name: 'Bike', label: 'Olahraga Sepeda', tags: ['sepeda', 'olahraga', 'sehat', 'bike', 'sport'], colorClass: 'bg-emerald-500' },
      { name: 'Dumbbell', label: 'Kebugaran Jasmani', tags: ['gym', 'olahraga', 'otot', 'dumbbell', 'fitness'], colorClass: 'bg-slate-700' },
      { name: 'Music', label: 'Seni Musik', tags: ['musik', 'lagu', 'rebana', 'music', 'song', 'pianika'], colorClass: 'bg-violet-500' },
      { name: 'Music2', label: 'Rebana / Hadroh', tags: ['rebana', 'musik', 'islami', 'music', 'religius'], colorClass: 'bg-rose-600' },
      { name: 'Mic', label: 'Seni Suara / Pidato', tags: ['suara', 'mic', 'paduan', 'singing', 'speak', 'karaoke'], colorClass: 'bg-rose-500' },
      { name: 'Camera', label: 'Klub Fotografi', tags: ['foto', 'kamera', 'dokumentasi', 'camera'], colorClass: 'bg-neutral-600' },
      { name: 'Clapperboard', label: 'Klub Multimedia', tags: ['film', 'video', 'kamera', 'clapper', 'cinema'], colorClass: 'bg-red-600' },
      { name: 'Puzzle', label: 'Kerjasama Kelompok', tags: ['game', 'puzzle', 'pikir', 'logika', 'team', 'kelompok'], colorClass: 'bg-orange-500' },
      { name: 'Target', label: 'Fokus Target', tags: ['panah', 'target', 'fokus', 'goal', 'panahan'], colorClass: 'bg-rose-600' },
      { name: 'Tent', label: 'Perkemahan Pramuka', tags: ['pramuka', 'kemah', 'tenda', 'tent', 'camp', 'persami'], colorClass: 'bg-amber-600' },
      { name: 'Activity', label: 'Kesehatan UKS', tags: ['jantung', 'uks', 'sehat', 'activity', 'pulse'], colorClass: 'bg-red-500' },
      { name: 'Stethoscope', label: 'Klinik / Dokter', tags: ['uks', 'dokter', 'obat', 'stethoscope', 'sakit'], colorClass: 'bg-rose-500' },
      { name: 'Swords', label: 'Pencak Silat', tags: ['silat', 'pencak', 'bela diri', 'pedang', 'swords', 'martial'], colorClass: 'bg-red-700' },
      { name: 'UserCheck', label: 'Absensi / Disiplin', tags: ['absen', 'kehadiran', 'disiplin', 'murid', 'attendance'], colorClass: 'bg-teal-500' },
      { name: 'Footprints', label: 'Penjelajahan Alam', tags: ['kaki', 'jalan', 'pramuka', 'outdoor', 'footprints'], colorClass: 'bg-yellow-600' },
      { name: 'Hourglass', label: 'Manajemen Waktu', tags: ['waktu', 'jam', 'pasir', 'hourglass'], colorClass: 'bg-zinc-500' },
      { name: 'Flag', label: 'Upacara Bendera', tags: ['bendera', 'upacara', 'flag', 'paskibra'], colorClass: 'bg-red-600' },
      { name: 'Trees', label: 'Adiwiyata Hijau', tags: ['adiwiyata', 'hijau', 'pohon', 'lingkungan', 'trees'], colorClass: 'bg-green-600' },
      { name: 'Gamepad2', label: 'E-Sports', tags: ['game', 'komputer', 'main', 'gamepad', 'ps'], colorClass: 'bg-pink-600' },
      { name: 'Brush', label: 'Seni Lukis', tags: ['gambar', 'kuas', 'lukis', 'brush', 'art'], colorClass: 'bg-purple-600' },
      { name: 'Scissors', label: 'Kerajinan Tangan', tags: ['gunting', 'kreatif', 'prakarya', 'craft', 'scissors'], colorClass: 'bg-teal-500' },
      { name: 'Apple', label: 'Nutrisi & Gizi', tags: ['apel', 'buah', 'sehat', 'makan', 'apple'], colorClass: 'bg-emerald-500' },
    ]
  },
  {
    category: 'Sosial & Komunikasi',
    items: [
      { name: 'Users', label: 'Komunitas Sekolah', tags: ['guru', 'murid', 'orangtua', 'users', 'people', 'siswa'], colorClass: 'bg-blue-500' },
      { name: 'Heart', label: 'Kasih Sayang', tags: ['cinta', 'kasih', 'peduli', 'heart', 'love', 'karakter'], colorClass: 'bg-rose-500' },
      { name: 'Smile', label: 'Sikap Sopan', tags: ['senyum', 'ramah', 'sopan', 'smile', 'happy', 'karakter'], colorClass: 'bg-yellow-500' },
      { name: 'HeartHandshake', label: 'Budi Pekerti', tags: ['jabat', 'damai', 'pekerti', 'handshake', 'komite'], colorClass: 'bg-indigo-500' },
      { name: 'MessageSquare', label: 'Layanan Konsultasi', tags: ['chat', 'tanya', 'komentar', 'message', 'hubungi'], colorClass: 'bg-teal-500' },
      { name: 'Mail', label: 'E-Mail Surat', tags: ['surel', 'email', 'pesan', 'mail', 'surat'], colorClass: 'bg-blue-400' },
      { name: 'Phone', label: 'WhatsApp / Telp', tags: ['telp', 'wa', 'kontak', 'phone', 'whatsapp'], colorClass: 'bg-emerald-400' },
      { name: 'MapPin', label: 'Lokasi Map', tags: ['alamat', 'peta', 'lokasi', 'map', 'pin', 'jalan'], colorClass: 'bg-red-400' },
      { name: 'Share2', label: 'Bagikan Berita', tags: ['share', 'bagikan', 'sosmed'], colorClass: 'bg-sky-500' },
      { name: 'Instagram', label: 'Instagram', tags: ['ig', 'instagram', 'sosmed'], colorClass: 'bg-pink-600' },
      { name: 'Youtube', label: 'YouTube Video', tags: ['yt', 'youtube', 'video'], colorClass: 'bg-red-600' },
      { name: 'Facebook', label: 'Facebook', tags: ['fb', 'facebook', 'sosmed'], colorClass: 'bg-blue-700' },
      { name: 'Globe2', label: 'Situs Resmi', tags: ['web', 'situs', 'online', 'website', 'globe'], colorClass: 'bg-emerald-500' },
      { name: 'Rss', label: 'Sindikasi Berita', tags: ['berita', 'kabar', 'rss', 'pengumuman'], colorClass: 'bg-orange-500' },
      { name: 'Send', label: 'Telegram Kirim', tags: ['kirim', 'pesan', 'telegram', 'send'], colorClass: 'bg-sky-500' },
      { name: 'Megaphone', label: 'Pengumuman Utama', tags: ['info', 'pengumuman', 'suara', 'megaphone', 'pemberitahuan'], colorClass: 'bg-amber-500' },
      { name: 'Bell', label: 'Bel Masuk Kelas', tags: ['bel', 'lonceng', 'alarm', 'notif', 'bell'], colorClass: 'bg-amber-400' },
      { name: 'ThumbsUp', label: 'Apresiasi & Like', tags: ['jempol', 'bagus', 'like', 'thumbs', 'apresiasi'], colorClass: 'bg-blue-500' },
      { name: 'Gift', label: 'Beasiswa & Kado', tags: ['beasiswa', 'hadiah', 'gift', 'box'], colorClass: 'bg-pink-500' },
      { name: 'Clock', label: 'Disiplin Waktu', tags: ['jam', 'waktu', 'disiplin', 'clock'], colorClass: 'bg-slate-500' },
    ]
  }
];
