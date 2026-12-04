import React, { useState } from 'react';
import { X, Plus, BookOpen, Trash2, Edit3, Layers, Check, ChevronLeft } from 'lucide-react';
import { DigitalBookItem } from '../types';
import BookCoverArtwork from './BookCoverArtwork';

interface DigitalBookManagementModalProps {
  isOpen: boolean;
  books: DigitalBookItem[];
  onSaveBooks: (books: DigitalBookItem[]) => void;
  onClose: () => void;
}

export default function DigitalBookManagementModal({
  isOpen,
  books,
  onSaveBooks,
  onClose,
}: DigitalBookManagementModalProps) {
  const [bookList, setBookList] = useState<DigitalBookItem[]>(books);
  const [editingBook, setEditingBook] = useState<DigitalBookItem | null>(null);

  if (!isOpen) return null;

  const handleAddBook = () => {
    const newBook: DigitalBookItem = {
      id: 'buku_remda_' + Date.now(),
      title: 'Judul Buku Digital Baru',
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
        { title: 'Bab 1: Pendahuluan', content: 'Tuliskan isi halaman pertama di sini...' },
        { title: 'Bab 2: Penutup', content: 'Tuliskan isi halaman kedua di sini...' },
      ],
    };
    const updated = [newBook, ...bookList];
    setBookList(updated);
    setEditingBook(newBook);
  };

  const handleUpdateBook = (updatedBook: DigitalBookItem) => {
    const updatedList = bookList.map(b => (b.id === updatedBook.id ? updatedBook : b));
    setBookList(updatedList);
  };

  const handleDeleteBook = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus buku digital ini dari rak?')) {
      const updated = bookList.filter(b => b.id !== id);
      setBookList(updated);
      if (editingBook?.id === id) {
        setEditingBook(null);
      }
    }
  };

  const handleSaveAll = () => {
    onSaveBooks(bookList);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-brand-primary/20 text-brand-primary rounded-xl">
              <BookOpen className="h-5 w-5 text-brand-orange" />
            </div>
            <div>
              <h3 className="font-display font-black text-base uppercase tracking-wider">
                Manajemen Buku Digital Flipbook Remda Pustaka
              </h3>
              <p className="text-xs text-slate-400">
                Atur koleksi buku digital, sampul 3D, dan isi halaman flipbook dengan mudah.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {editingBook ? (
            /* Book Editor View */
            <div className="space-y-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <button
                  type="button"
                  onClick={() => setEditingBook(null)}
                  className="px-3 py-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Kembali ke Daftar Buku
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Sedang Mengedit:</span>
                  <span className="text-xs font-black text-brand-navy truncate max-w-xs">{editingBook.title}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Book Cover Preview */}
                <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
                  <div className="w-40 aspect-[3/4] rounded-r-xl rounded-l-sm overflow-hidden shadow-xl ring-1 ring-black/10">
                    <BookCoverArtwork book={editingBook} />
                  </div>
                  <span className="text-[11px] text-slate-500 text-center">Pratinjau Sampul 3D Otomatis</span>
                </div>

                {/* Right: Metadata Inputs */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[11px] font-black uppercase text-slate-600">Judul Buku</label>
                      <input
                        type="text"
                        value={editingBook.title}
                        onChange={e => {
                          const updated = { ...editingBook, title: e.target.value };
                          setEditingBook(updated);
                          handleUpdateBook(updated);
                        }}
                        className="w-full px-3 py-2 text-xs font-bold bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-black uppercase text-slate-600">Penulis</label>
                      <input
                        type="text"
                        value={editingBook.author}
                        onChange={e => {
                          const updated = { ...editingBook, author: e.target.value };
                          setEditingBook(updated);
                          handleUpdateBook(updated);
                        }}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-black uppercase text-slate-600">Penerbit</label>
                      <input
                        type="text"
                        value={editingBook.publisher || ''}
                        onChange={e => {
                          const updated = { ...editingBook, publisher: e.target.value };
                          setEditingBook(updated);
                          handleUpdateBook(updated);
                        }}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-black uppercase text-slate-600">Kategori</label>
                      <input
                        type="text"
                        value={editingBook.category}
                        onChange={e => {
                          const updated = { ...editingBook, category: e.target.value };
                          setEditingBook(updated);
                          handleUpdateBook(updated);
                        }}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[11px] font-black uppercase text-slate-600">Kelas Sasaran</label>
                      <input
                        type="text"
                        value={editingBook.gradeLevel || ''}
                        onChange={e => {
                          const updated = { ...editingBook, gradeLevel: e.target.value };
                          setEditingBook(updated);
                          handleUpdateBook(updated);
                        }}
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <label className="text-[11px] font-black uppercase text-slate-600">Tahun</label>
                        <input
                          type="text"
                          value={editingBook.year || ''}
                          onChange={e => {
                            const updated = { ...editingBook, year: e.target.value };
                            setEditingBook(updated);
                            handleUpdateBook(updated);
                          }}
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[11px] font-black uppercase text-slate-600">Tema Sampul</label>
                        <select
                          value={editingBook.accentColor || 'navy'}
                          onChange={e => {
                            const updated = { ...editingBook, accentColor: e.target.value };
                            setEditingBook(updated);
                            handleUpdateBook(updated);
                          }}
                          className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                        >
                          <option value="navy">Biru Navy</option>
                          <option value="sky">Biru Langit</option>
                          <option value="emerald">Hijau Sains</option>
                          <option value="orange">Oranye Hangat</option>
                          <option value="amber">Kuning Emas</option>
                          <option value="rose">Merah Budaya</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-black uppercase text-slate-600">Sinopsis Buku</label>
                    <textarea
                      value={editingBook.synopsis}
                      onChange={e => {
                        const updated = { ...editingBook, synopsis: e.target.value };
                        setEditingBook(updated);
                        handleUpdateBook(updated);
                      }}
                      rows={2}
                      className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* Pages Management Section */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    <Layers className="h-4 w-4 text-brand-primary" />
                    <h4 className="font-display font-bold text-sm text-slate-800">
                      Kelola Halaman Flipbook ({editingBook.pages.length} Halaman)
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextPages = [...editingBook.pages, { title: `Halaman ${editingBook.pages.length + 1}`, content: 'Tuliskan isi halaman di sini...' }];
                      const updated = { ...editingBook, pages: nextPages, pagesCount: nextPages.length };
                      setEditingBook(updated);
                      handleUpdateBook(updated);
                    }}
                    className="px-3 py-1.5 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Tambah Halaman
                  </button>
                </div>

                <div className="space-y-3">
                  {editingBook.pages.map((pg, pIdx) => (
                    <div key={pIdx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-slate-500 w-16">Hal. {pIdx + 1}</span>
                        <input
                          type="text"
                          value={pg.title || ''}
                          onChange={e => {
                            const nextPages = [...editingBook.pages];
                            nextPages[pIdx] = { ...nextPages[pIdx], title: e.target.value };
                            const updated = { ...editingBook, pages: nextPages };
                            setEditingBook(updated);
                            handleUpdateBook(updated);
                          }}
                          placeholder={`Judul Halaman ${pIdx + 1}`}
                          className="flex-1 px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-xl font-bold"
                        />
                        {editingBook.pages.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const nextPages = editingBook.pages.filter((_, idx) => idx !== pIdx);
                              const updated = { ...editingBook, pages: nextPages, pagesCount: nextPages.length };
                              setEditingBook(updated);
                              handleUpdateBook(updated);
                            }}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                            title="Hapus Halaman"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <textarea
                        value={pg.content}
                        onChange={e => {
                          const nextPages = [...editingBook.pages];
                          nextPages[pIdx] = { ...nextPages[pIdx], content: e.target.value };
                          const updated = { ...editingBook, pages: nextPages };
                          setEditingBook(updated);
                          handleUpdateBook(updated);
                        }}
                        rows={3}
                        placeholder="Tuliskan isi teks halaman buku digital di sini..."
                        className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-xl"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Books List View */
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-display font-bold text-slate-900 text-sm">
                    Daftar Koleksi Rak Buku Digital ({bookList.length} Buku)
                  </h4>
                  <p className="text-xs text-slate-500">
                    Klik tombol di bawah untuk menambah buku baru atau edit/hapus buku yang ada di rak perpustakaan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddBook}
                  className="px-4 py-2 bg-brand-primary text-white rounded-xl text-xs font-bold hover:bg-brand-primary/90 transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Tambah Buku Digital Baru
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bookList.map((book) => (
                  <div
                    key={book.id}
                    className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-3 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-16 aspect-[3/4] rounded shadow-sm shrink-0 overflow-hidden">
                        <BookCoverArtwork book={book} compact />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase tracking-wider">
                          {book.category}
                        </span>
                        <h5 className="font-display font-bold text-sm text-slate-900 truncate">
                          {book.title}
                        </h5>
                        <p className="text-xs text-slate-500 truncate">{book.author}</p>
                        <p className="text-[11px] text-slate-400">{book.pages.length} Halaman · {book.year || '2026'}</p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setEditingBook(book)}
                        className="px-3 py-1.5 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Kelola & Halaman
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteBook(book.id)}
                        className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg cursor-pointer"
                        title="Hapus Buku"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-white border-t border-slate-200 flex justify-between items-center shrink-0">
          <span className="text-xs text-slate-500 font-bold">
            Total {bookList.length} Buku Digital aktif di Remda Pustaka
          </span>
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={handleSaveAll}
              className="px-5 py-2 bg-brand-primary text-white hover:bg-brand-primary/90 rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Check className="h-4 w-4" />
              Simpan & Terapkan ke Situs
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
