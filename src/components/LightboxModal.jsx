import { useEffect } from 'react';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';

export function LightboxModal({ item, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        aria-label="Close image preview"
      >
        <FiX className="h-6 w-6" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
        aria-label="Previous image"
      >
        <FiChevronLeft className="h-6 w-6" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
        aria-label="Next image"
      >
        <FiChevronRight className="h-6 w-6" />
      </button>

      <div
        className="animate-modal-in max-w-5xl w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-md bg-black shadow-sm">
          <img
            src={item.src}
            alt={item.title}
            className="max-h-[72vh] w-full object-contain mx-auto"
          />
        </div>
        <div className="mt-4 text-center text-white px-4">
          <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
            {item.category}
          </p>
          <h3 className="mt-1 font-serif text-xl font-bold">{item.title}</h3>
          <p className="mt-1 text-sm text-slate-300 max-w-2xl mx-auto">{item.caption}</p>
        </div>
      </div>
    </div>
  );
}
