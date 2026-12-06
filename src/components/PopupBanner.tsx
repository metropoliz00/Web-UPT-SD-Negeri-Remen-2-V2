import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface PopupBannerProps {
  imageUrl?: string;
  onClose: () => void;
}

export default function PopupBanner({ imageUrl, onClose }: PopupBannerProps) {
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('landscape');

  useEffect(() => {
    setOrientation('landscape');
  }, [imageUrl]);

  if (!imageUrl) return null;

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.naturalWidth || !img.naturalHeight) return;
    setOrientation(img.naturalHeight > img.naturalWidth ? 'portrait' : 'landscape');
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[88vh] bg-slate-950 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex items-center justify-center ${
          orientation === 'portrait' ? 'w-auto max-w-md' : 'w-full max-w-3xl'
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-2 bg-black/50 hover:bg-black/75 text-white rounded-full transition-colors z-10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
        <img
          key={imageUrl}
          src={imageUrl}
          alt="Popup Banner"
          onLoad={handleLoad}
          className="w-auto max-w-full max-h-[85vh] object-contain"
        />
      </div>
    </div>
  );
}
