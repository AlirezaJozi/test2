import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, Check, Sparkles } from 'lucide-react';
import { site } from '../data/site';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
};

function FloralLine({ className = '' }) {
  return (
    <svg viewBox="0 0 220 260" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 250C64 196 96 150 154 96c26-24 40-50 48-82"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M98 152c-22-8-36-24-42-48 24 4 38 20 42 48Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M128 118c10-22 28-34 52-36-8 22-24 34-52 36Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M64 198c-20 2-36-6-48-24 20-4 36 4 48 24Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="202" cy="14" r="3" fill="currentColor" fillOpacity="0.6" />
      <circle cx="168" cy="54" r="2" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export default function Hero() {
  const { hero } = site;
  const sectionRef = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-24 lg:pt-28"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-28 top-16 h-[420px] w-[420px] rounded-full bg-blush/55 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute left-[44%] top-[14%] hidden h-[540px] w-[540px] rounded-full border border-beige/60 lg:block" />
        <div className="absolute left-[47%] top-[20%] hidden h-[380px] w-[380px] rounded-full border border-gold/20 lg:block" />
        <FloralLine className="absolute bottom-10 left-8 hidden w-40 text-gold/50 md:block lg:w-52" />
        <div className="absolute right-10 top-28 hidden h-24 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent lg:block" />
      </div>

      <div className="container-lux relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          <motion.div
            variants={container}
            initial={reduced ? false : 'hidden'}
            animate="show"
            className="flex flex-col items-center text-center lg:items-start lg:text-right"
          >
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium text-gold-dark"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {hero.eyebrow}
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-6 text-[2.65rem] font-light leading-[1.45] text-coffee sm:text-6xl sm:leading-[1.4] lg:text-[4.25rem] lg:leading-[1.32]"
            >
              <span className="block">{hero.titleTop}</span>
              <span className="relative mt-1 inline-block font-semibold text-gold-dark">
                {hero.titleBottom}
                <svg
                  viewBox="0 0 320 16"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-3 right-0 h-3.5 w-full text-gold/70 sm:-bottom-4"
                >
                  <path
                    d="M4 11C76 4 196 3 316 8"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M48 15c62-4 128-5 196-2"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    opacity=".55"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-8 max-w-xl text-[15px] leading-9 text-coffee/70 sm:text-base sm:leading-9"
            >
              {hero.description}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <a href="#booking" className="btn-dark group">
                {hero.primaryCta}
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </a>
              <a href="#services" className="btn-outline group">
                {hero.secondaryCta}
                <span className="grid h-5 w-5 place-items-center rounded-full bg-coffee/5 transition-transform duration-300 group-hover:translate-y-0.5">
                  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
                    <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            </motion.div>

            <motion.ul
              variants={item}
              className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 lg:justify-start"
            >
              {hero.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-coffee/70">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-gold/15 text-gold-dark">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  {feature}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            style={reduced ? undefined : { y: imageY }}
            className="relative mx-auto w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[460px]"
          >
            <motion.div
              initial={reduced ? false : { opacity: 0, scale: 1.04, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div
                className="absolute -inset-x-5 bottom-6 top-14 rounded-t-[999px] rounded-b-[40px] bg-blush/75"
                aria-hidden="true"
              />
              <div
                className="absolute -inset-x-2 bottom-2 top-8 rounded-t-[999px] rounded-b-[36px] border border-gold/45"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[36px] bg-sand shadow-lift">
                <img
                  src={hero.image}
                  alt={hero.imageAlt}
                  width="1400"
                  height="908"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-[52%_22%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/20 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-5 right-1 flex animate-float items-center gap-3 rounded-2xl border border-white/70 bg-cream/95 p-3.5 pr-4 shadow-card backdrop-blur-md sm:-right-5 lg:-right-8">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/15 text-gold-dark">
                  <Sparkles className="h-5 w-5" />
                </span>
                <span className="text-right">
                  <span className="block text-sm font-bold text-coffee">{hero.floatingTitle}</span>
                  <span className="mt-0.5 block text-[11px] text-coffee/55">{hero.floatingSubtitle}</span>
                </span>
              </div>

              <div className="absolute -left-1 top-8 z-10 hidden h-24 w-24 items-center justify-center rounded-full border border-white/70 bg-cream/95 shadow-card sm:flex lg:-left-8 lg:h-28 lg:w-28">
                <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
                  <defs>
                    <path id="hero-badge-circle" d="M60,60 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
                  </defs>
                  <text
                    textAnchor="end"
                    style={{ fontSize: '9px', fontWeight: 500, fill: 'rgba(48, 41, 35, 0.68)', direction: 'rtl' }}
                  >
                    <textPath href="#hero-badge-circle" startOffset="0">
                      {hero.badgeText}
                    </textPath>
                  </text>
                </svg>
                <Sparkles className="h-6 w-6 text-gold-dark" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] text-coffee/45 transition hover:text-gold-dark lg:flex"
        aria-label="اسکرول به بخش معرفی کلینیک"
      >
        اسکرول کنید
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-coffee/20 pt-1.5">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-gold" />
        </span>
      </a>
    </section>
  );
}
