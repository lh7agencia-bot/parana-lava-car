import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GalleryPhoto } from '../data/businessData';
import ResilientImage from './ResilientImage';

interface PhotoGalleryProps {
  photos: GalleryPhoto[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className="group relative text-left bg-white border border-slate-200 rounded-2xl overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D91] focus-visible:ring-offset-2 transition-colors hover:border-[#0B3D91]/40"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
              <ResilientImage
                src={photo.url}
                alt={`${photo.title} - Paraná Lava Car`}
                fallbackTitle={photo.title}
                className="w-full h-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-200"
                aria-hidden="true"
              />
              <span
                className="absolute top-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#07142B]/80 text-white opacity-90 group-hover:bg-[#0B3D91] transition-colors"
                aria-hidden="true"
              >
                <Expand className="w-4 h-4" />
              </span>
              <div className="absolute bottom-3 left-3.5 right-3.5">
                <p className="text-[11px] font-medium text-slate-200">
                  {photo.category}
                </p>
                <h3 className="text-sm font-semibold text-white mt-0.5 leading-snug">
                  {photo.title}
                </h3>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#050C1B]/95 flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Top bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-white">
              <span className="font-mono text-xs tabular-nums text-[#7FB0FF]">
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(photos.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-xs sm:text-sm text-slate-300 truncate">
                {activePhoto.category}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Fechar visualização"
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Main Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Foto anterior"
              className="absolute left-1 sm:left-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#07142B]/85 hover:bg-[#0B3D91] text-white border border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="w-full h-full flex items-center justify-center overflow-hidden rounded-xl">
              <ResilientImage
                src={activePhoto.url}
                alt={activePhoto.title}
                fallbackTitle={activePhoto.title}
                loading="eager"
                className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Próxima foto"
              className="absolute right-1 sm:right-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#07142B]/85 hover:bg-[#0B3D91] text-white border border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption + Thumbnails */}
          <div
            className="max-w-3xl w-full mx-auto text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="text-base sm:text-lg font-semibold text-white">
              {activePhoto.title}
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {activePhoto.description}
            </p>
            <div className="flex items-center justify-center gap-2 mt-4">
              {photos.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Ver foto ${idx + 1}: ${p.title}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === selectedIndex
                      ? 'w-7 bg-[#4C8DFF]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
