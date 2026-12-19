import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { site } from '../data/site';
import { toPersianDigits } from '../lib/format';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction >= 0 ? -36 : 36 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction >= 0 ? 36 : -36 }),
};

export default function Testimonials() {
  const { testimonials } = site;
  const total = testimonials.items.length;
  const reduced = useReducedMotion();
  const [[index, direction], setSlide] = useState([0, 0]);
  const [paused, setPaused] = useState(false);

  const paginate = useCallback(
    (step) => {
      setSlide(([current]) => [(current + step + total) % total, step]);
    },
    [total],
  );

  const goTo = useCallback((target) => {
    setSlide(([current]) => [target, target >= current ? 1 : -1]);
  }, []);

  useEffect(() => {
    if (paused || reduced) return undefined;
    const timer = window.setInterval(() => paginate(1), 7000);
    return () => window.clearInterval(timer);
  }, [paused, reduced, paginate]);

  const item = testimonials.items[index];

  return (
    <section id="testimonials" className="section-pad relative overflow-hidden bg-blush-soft">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 top-10 h-[400px] w-[400px] rounded-full bg-blush/50 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute right-10 top-16 hidden h-40 w-40 rounded-full border border-gold/25 lg:block" />
      </div>

      <div className="container-lux relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={testimonials.eyebrow}
            title={
              <>
                {testimonials.titleTop}
                <span className="font-semibold text-gold-dark">{testimonials.titleBottom}</span>
              </>
            }
            description={testimonials.description}
            className="mx-auto max-w-2xl"
          />
        </Reveal>

        <Reveal delay={0.08} className="relative mx-auto mt-10 max-w-4xl lg:mt-14">
          <div
            className="relative rounded-[32px] border border-white/70 bg-cream p-7 shadow-soft sm:p-10 lg:p-14"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            aria-roledescription="اسلایدر"
            aria-label="نظرات مراجعان"
          >
            <Quote className="h-10 w-10 rotate-180 text-gold/35" aria-hidden="true" />

            <div className="relative mt-4 min-h-[280px] sm:min-h-[220px] lg:min-h-[190px]">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={index}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                  drag={reduced ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.12}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) paginate(1);
                    else if (info.offset.x > 60) paginate(-1);
                  }}
                  className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
                >
                  <div className="flex items-center gap-1" role="img" aria-label="امتیاز ۵ از ۵ (نمایشی)">
                    {Array.from({ length: 5 }, (_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>

                  <p className="mt-5 text-lg font-light leading-[2.1] text-coffee/85 sm:text-xl lg:text-[1.4rem] lg:leading-[2.05]">
                    «{item.quote}»
                  </p>

                  <div className="mt-6 flex items-center gap-3.5">
                    <img
                      src={item.avatar}
                      alt={`تصویر ${item.name} (نمایشی)`}
                      width="240"
                      height="360"
                      loading="lazy"
                      decoding="async"
                      className="h-14 w-14 rounded-full object-cover object-top ring-2 ring-gold/30 ring-offset-2 ring-offset-cream"
                    />
                    <div>
                      <div className="text-sm font-bold text-coffee sm:text-base">{item.name}</div>
                      <div className="mt-0.5 text-xs text-coffee/50">{item.service}</div>
                    </div>
                    <span className="mr-auto hidden rounded-full bg-sand px-3.5 py-1.5 text-[11px] text-coffee/55 sm:inline-block">
                      نظر نمایشی
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="نظر قبلی"
              className="grid h-11 w-11 place-items-center rounded-full border border-coffee/15 bg-cream text-coffee transition hover:border-gold hover:bg-gold hover:text-cream"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.items.map((entry, dotIndex) => (
                <button
                  key={entry.name}
                  type="button"
                  onClick={() => goTo(dotIndex)}
                  aria-label={`نمایش نظر ${toPersianDigits(dotIndex + 1)}`}
                  aria-current={dotIndex === index ? 'true' : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    dotIndex === index ? 'w-7 bg-gold-dark' : 'w-2 bg-coffee/20 hover:bg-coffee/40'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="نظر بعدی"
              className="grid h-11 w-11 place-items-center rounded-full border border-coffee/15 bg-cream text-coffee transition hover:border-gold hover:bg-gold hover:text-cream"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>

          <p className="mx-auto mt-5 max-w-xl text-center text-[11px] leading-6 text-coffee/45">
            {testimonials.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
