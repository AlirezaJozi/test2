import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Flower2, Sparkles } from 'lucide-react';
import { site } from '../data/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ServiceModal from './ServiceModal';

export default function Services({ onBook }) {
  const { services, servicesIntro } = site;
  const [botox, filler, rejuvenation, laser, facial, hydration] = services;
  const [activeService, setActiveService] = useState(null);

  const openModal = useCallback((service) => setActiveService(service), []);
  const closeModal = useCallback(() => setActiveService(null), []);
  const handleBook = useCallback(
    (service) => {
      setActiveService(null);
      onBook(service);
    },
    [onBook],
  );

  return (
    <section id="services" className="section-pad relative overflow-hidden bg-sand">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 top-24 h-[420px] w-[420px] rounded-full bg-blush/40 blur-3xl" />
        <div className="absolute -left-24 bottom-10 h-[360px] w-[360px] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="container-lux relative">
        <div className="flex items-end justify-between gap-8">
          <Reveal className="max-w-2xl">
            <SectionHeading
              align="start"
              eyebrow={servicesIntro.eyebrow}
              title={
                <>
                  خدمات تخصصی{' '}
                  <span className="font-semibold text-gold-dark">{servicesIntro.titleAccent}</span>
                </>
              }
              description={servicesIntro.description}
            />
          </Reveal>
          <motion.span
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-outline-gold hidden shrink-0 select-none text-[6.5rem] font-light leading-none lg:block"
            aria-hidden="true"
          >
            ۰۶
          </motion.span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-6">
          <Reveal className="md:col-span-2 lg:col-span-7">
            <article className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[28px] bg-coffee p-7 shadow-card sm:p-9 lg:min-h-[510px]">
              <img
                src={botox.image}
                alt={botox.imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coffee via-coffee/60 to-coffee/5" />
              <span
                className="pointer-events-none absolute left-6 top-4 select-none text-[5.5rem] font-light leading-none text-cream/20 sm:text-[7rem]"
                aria-hidden="true"
              >
                {botox.number}
              </span>
              <span className="relative w-fit rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-[11px] font-medium text-gold-light backdrop-blur">
                {botox.badge}
              </span>
              <h3 className="relative mt-4 text-3xl font-semibold text-cream sm:text-4xl">
                {botox.title}
              </h3>
              <p className="relative mt-3 max-w-md text-sm leading-8 text-cream/75 sm:text-[15px]">
                {botox.short}
              </p>
              <button
                type="button"
                onClick={() => openModal(botox)}
                className="btn-glass group/btn relative mt-7 w-fit !px-6 !py-3 text-xs sm:text-sm"
              >
                اطلاعات بیشتر
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <article className="group flex h-full flex-col rounded-[28px] border border-beige/50 bg-cream p-5 shadow-card sm:p-6">
              <div className="relative overflow-hidden rounded-[20px]">
                <img
                  src={filler.image}
                  alt={filler.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-[50%_45%] transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 rounded-full bg-cream/90 px-3.5 py-1 text-[11px] font-medium text-gold-dark backdrop-blur">
                  {filler.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col px-1.5 pb-2 pt-6 sm:px-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-semibold text-coffee">{filler.title}</h3>
                  <span className="select-none text-2xl font-light text-gold/70" aria-hidden="true">
                    {filler.number}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-8 text-coffee/65">{filler.short}</p>
                <button
                  type="button"
                  onClick={() => openModal(filler)}
                  className="group/btn mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-gold-dark transition-colors hover:text-coffee"
                >
                  اطلاعات بیشتر
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
                </button>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-4">
            <article className="group flex h-full flex-col rounded-[28px] bg-blush p-7 shadow-card">
              <div className="flex items-start justify-between">
                <span className="select-none text-2xl font-light text-coffee/35" aria-hidden="true">
                  {rejuvenation.number}
                </span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-cream/60 text-gold-dark">
                  <Sparkles className="h-[18px] w-[18px]" />
                </span>
              </div>
              <h3 className="mt-4 text-[1.4rem] font-semibold leading-snug text-coffee">
                {rejuvenation.title}
              </h3>
              <p className="mt-3 text-sm leading-8 text-coffee/65">{rejuvenation.short}</p>
              <div className="mt-auto pt-7">
                <div className="overflow-hidden rounded-[20px]">
                  <img
                    src={rejuvenation.image}
                    alt={rejuvenation.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => openModal(rejuvenation)}
                  className="group/btn mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-coffee transition-colors hover:text-gold-dark"
                >
                  اطلاعات بیشتر
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
                </button>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4">
            <article className="group flex h-full flex-col items-center rounded-[28px] bg-coffee p-8 text-center text-cream shadow-card">
              <span className="select-none text-2xl font-light text-gold-light/70" aria-hidden="true">
                {laser.number}
              </span>
              <div className="relative mt-5 h-36 w-36">
                <span
                  className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-gold/60"
                  aria-hidden="true"
                />
                <span className="absolute inset-[7px] overflow-hidden rounded-full border border-gold/30">
                  <img
                    src={laser.image}
                    alt={laser.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_40%] transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  />
                </span>
              </div>
              <h3 className="mt-6 text-[1.4rem] font-semibold leading-snug text-cream">{laser.title}</h3>
              <p className="mt-3 text-sm leading-8 text-cream/60">{laser.short}</p>
              <button
                type="button"
                onClick={() => openModal(laser)}
                className="group/btn mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-semibold text-gold-light transition-colors hover:text-white"
              >
                اطلاعات بیشتر
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
              </button>
            </article>
          </Reveal>

          <Reveal delay={0.16} className="md:col-span-2 lg:col-span-4">
            <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-gold/30 bg-cream shadow-card">
              <div className="relative overflow-hidden">
                <img
                  src={facial.image}
                  alt={facial.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 md:aspect-[21/9] lg:aspect-[16/10]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/35 via-transparent to-transparent" />
                <span
                  className="absolute left-5 top-3 select-none text-3xl font-light text-cream/90"
                  aria-hidden="true"
                >
                  {facial.number}
                </span>
                <span className="absolute bottom-4 right-5 grid h-10 w-10 place-items-center rounded-full border border-white/30 bg-cream/90 text-gold-dark backdrop-blur">
                  <Flower2 className="h-[18px] w-[18px]" />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-[1.4rem] font-semibold leading-snug text-coffee">{facial.title}</h3>
                <p className="mt-3 text-sm leading-8 text-coffee/65">{facial.short}</p>
                <button
                  type="button"
                  onClick={() => openModal(facial)}
                  className="group/btn mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-semibold text-gold-dark transition-colors hover:text-coffee"
                >
                  اطلاعات بیشتر
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
                </button>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-2 lg:col-span-12">
            <article className="group grid overflow-hidden rounded-[28px] border border-beige/60 bg-cream shadow-card md:grid-cols-12">
              <div className="relative min-h-[240px] overflow-hidden md:col-span-5 md:min-h-[320px]">
                <img
                  src={hydration.image}
                  alt={hydration.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-cream/15 to-transparent" />
                <span className="absolute right-5 top-4 rounded-full bg-cream/90 px-3.5 py-1 text-[11px] font-medium text-gold-dark backdrop-blur">
                  {hydration.badge}
                </span>
              </div>
              <div className="relative flex flex-col justify-center p-7 sm:p-9 md:col-span-7 lg:p-12">
                <span
                  className="pointer-events-none absolute left-8 top-3 select-none text-[4.5rem] font-light leading-none text-gold/15"
                  aria-hidden="true"
                >
                  {hydration.number}
                </span>
                <h3 className="text-2xl font-semibold text-coffee sm:text-3xl">{hydration.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-8 text-coffee/65 sm:text-[15px]">
                  {hydration.short}
                </p>
                <button
                  type="button"
                  onClick={() => openModal(hydration)}
                  className="group/btn btn-dark mt-7 w-fit !px-6 !py-3 text-xs sm:text-sm"
                >
                  اطلاعات بیشتر
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-x-1" />
                </button>
              </div>
            </article>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {activeService && (
          <ServiceModal service={activeService} onClose={closeModal} onBook={handleBook} />
        )}
      </AnimatePresence>
    </section>
  );
}
