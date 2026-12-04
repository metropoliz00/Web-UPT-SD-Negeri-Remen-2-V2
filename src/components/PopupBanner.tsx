import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface PopupBannerProps {
  imageUrl?: string;
  onClose: () => void;
}

export default function PopupBanner({ imageUrl, onClose }: PopupBannerProps) {
  if (!imageUrl) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg max-h-[88vh] bg-slate-950 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex items-center justify-center">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/75 text-white rounded-full transition-colors z-10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <img src={imageUrl} alt="Popup Banner" className="w-full max-h-[85vh] object-contain" />
      </div>
    </div>
  );
}
