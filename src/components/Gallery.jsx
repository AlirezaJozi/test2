import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { site } from '../data/site';
import Lightbox from './Lightbox';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Gallery() {
  const { gallery } = site;
  const [activeIndex, setActiveIndex] = useState(null);
  const total = gallery.images.length;

  const close = useCallback(() => setActiveIndex(null), []);
  const next = useCallback(() => {
    setActiveIndex((current) => (current === null ? current : (current + 1) % total));
  }, [total]);
  const prev = useCallback(() => {
    setActiveIndex((current) => (current === null ? current : (current - 1 + total) % total));
  }, [total]);
  const select = useCallback((index) => setActiveIndex(index), []);

  return (
    <section id="gallery" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-1/3 h-[420px] w-[420px] rounded-full bg-blush/35 blur-3xl" />
        <div className="absolute -right-28 bottom-10 h-[360px] w-[360px] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="container-lux relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={gallery.eyebrow}
            title={
              <>
                {gallery.titleTop}
                <span className="font-semibold text-gold-dark">{gallery.titleBottom}</span>
              </>
            }
            description={gallery.description}
            className="mx-auto max-w-2xl"
          />
        </Reveal>

        <div className="mt-10 columns-2 gap-3 sm:gap-4 lg:mt-16 lg:columns-3 lg:gap-5">
          {gallery.images.map((image, index) => (
            <Reveal
              key={image.src}
              delay={(index % 3) * 0.06}
              className="mb-3 break-inside-avoid sm:mb-4 lg:mb-5"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`مشاهده بزرگ‌تر: ${image.title}`}
                className="group relative block w-full overflow-hidden rounded-[18px] bg-sand text-right shadow-card transition-shadow duration-500 hover:shadow-lift sm:rounded-[22px]"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-[1.06]"
                />
                <span
                  className="absolute inset-0 bg-gradient-to-t from-coffee/85 via-coffee/15 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95"
                  aria-hidden="true"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 sm:p-5">
                  <span className="min-w-0">
                    <span className="hidden text-[11px] text-gold-light sm:block">
                      {image.caption}
                    </span>
                    <span className="block text-[13px] font-semibold leading-6 text-cream sm:text-base">
                      {image.title}
                    </span>
                  </span>
                  <span className="hidden h-9 w-9 shrink-0 translate-y-1 place-items-center rounded-full border border-white/30 bg-cream/15 text-cream opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:grid">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] text-coffee/40">{gallery.note}</p>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <Lightbox
            images={gallery.images}
            index={activeIndex}
            onClose={close}
            onPrev={prev}
            onNext={next}
            onSelect={select}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
