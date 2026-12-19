import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import useLockBodyScroll from '../hooks/useLockBodyScroll';
import { toPersianDigits } from '../lib/format';

export default function Lightbox({ images, index, onClose, onPrev, onNext, onSelect }) {
  const reduced = useReducedMotion();
  const closeRef = useRef(null);
  const image = images[index];

  useLockBodyScroll(true);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowLeft') onNext();
      else if (event.key === 'ArrowRight') onPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      className="fixed inset-0 z-[130] flex flex-col bg-coffee/95 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-label="نمایش بزرگ تصویر گالری"
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3 text-sm text-cream/75">
          <span className="rounded-full border border-cream/15 px-3.5 py-1 text-xs">
            {toPersianDigits(index + 1)} از {toPersianDigits(images.length)}
          </span>
          <span className="hidden text-xs text-cream/45 sm:inline">
            با کلیدهای جهت‌دار جابه‌جا شوید
          </span>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="بستن نمایش تصویر"
          className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 bg-cream/10 text-cream transition hover:bg-cream hover:text-coffee"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20 lg:px-28">
        <button
          type="button"
          onClick={onPrev}
          aria-label="تصویر قبلی"
          className="absolute right-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-cream/20 bg-coffee/50 text-cream backdrop-blur transition hover:bg-cream hover:text-coffee sm:right-6 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={image.src}
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full flex-col items-center justify-center gap-4"
          >
            <div className="flex min-h-0 w-full flex-1 items-center justify-center">
              <img
                src={image.src}
                alt={image.alt}
                className="max-h-full max-w-full rounded-2xl object-contain shadow-lift"
              />
            </div>
            <figcaption className="shrink-0 pb-1 text-center">
              <span className="block text-sm font-semibold text-cream sm:text-base">
                {image.title}
              </span>
              <span className="mt-1 block text-xs text-cream/50">{image.caption}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <button
          type="button"
          onClick={onNext}
          aria-label="تصویر بعدی"
          className="absolute left-2 z-10 grid h-10 w-10 place-items-center rounded-full border border-cream/20 bg-coffee/50 text-cream backdrop-blur transition hover:bg-cream hover:text-coffee sm:left-6 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>

      <div className="hidden shrink-0 items-center justify-center gap-2.5 px-4 pb-5 pt-3 sm:flex">
        {images.map((item, itemIndex) => (
          <button
            key={item.src}
            type="button"
            onClick={() => onSelect(itemIndex)}
            aria-label={`نمایش تصویر: ${item.title}`}
            aria-current={itemIndex === index ? 'true' : undefined}
            className={`h-14 w-16 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
              itemIndex === index
                ? 'scale-105 border-gold opacity-100'
                : 'border-transparent opacity-45 hover:opacity-80'
            }`}
          >
            <img src={item.src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </motion.div>
  );
}
