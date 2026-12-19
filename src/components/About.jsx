import { Check } from 'lucide-react';
import { site } from '../data/site';
import Counter from './Counter';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  const { about } = site;

  return (
    <section id="about" className="section-pad relative overflow-hidden">
      <div className="container-lux">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative mx-auto mb-10 max-w-[400px] pl-6 sm:pl-10 lg:mx-0 lg:mb-0">
              <div
                className="absolute -bottom-5 -right-5 left-1 top-6 rounded-[32px] border border-gold/40 sm:left-5"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[32px] bg-coffee shadow-card">
                <img
                  src={about.portrait}
                  alt={about.portraitAlt}
                  width="1000"
                  height="1250"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-[50%_22%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/35 via-transparent to-transparent" />
                <span className="absolute right-5 top-5 rounded-full border border-white/25 bg-cream/90 px-4 py-1.5 text-[11px] font-medium text-gold-dark backdrop-blur">
                  {about.badge}
                </span>
              </div>

              <div className="absolute -bottom-8 left-0 w-32 overflow-hidden rounded-2xl border-[5px] border-cream bg-sand shadow-lift sm:w-40">
                <img
                  src={about.detail}
                  alt={about.detailAlt}
                  width="700"
                  height="1050"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>

              <div
                className="absolute -left-1 top-10 hidden h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-cream/80 backdrop-blur sm:flex lg:-left-4"
                aria-hidden="true"
              >
                <svg viewBox="0 0 80 80" fill="none" className="h-9 w-9 text-gold-dark">
                  <path d="M40 18c6 8 6 14 0 20-6-6-6-12 0-20Z" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M38 40c-10-1-16-5-19-12 9 0 16 4 19 12Z" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M42 40c10-1 16-5 19-12-9 0-16 4-19 12Z" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M40 42v20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <Reveal>
              <SectionHeading
                align="start"
                eyebrow={about.eyebrow}
                title={
                  <>
                    {about.titleTop}{' '}
                    <span className="font-semibold text-gold-dark">{about.titleBottom}</span>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.08}>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-5 text-[15px] leading-9 text-coffee/70">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.14}>
              <ul className="mt-7 grid max-w-xl grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                {about.values.map((value) => (
                  <li
                    key={value}
                    className="flex items-center gap-2.5 rounded-xl border border-beige/60 bg-sand/40 px-4 py-3 text-sm font-medium text-coffee/80"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-dark">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    {value}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-beige/70 pt-7 sm:gap-6">
                {about.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={index > 0 ? 'border-r border-beige/70 pr-4 sm:pr-6' : ''}
                  >
                    <div className="text-[1.7rem] font-semibold leading-none text-coffee sm:text-4xl">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="mt-2.5 text-xs text-coffee/60 sm:text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-[11px] leading-6 text-coffee/40">{about.statsNote}</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
