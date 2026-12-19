import { ArrowLeft, Sparkles } from 'lucide-react';
import { site } from '../data/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function WhyUs() {
  const { why } = site;

  return (
    <section id="why" className="section-pad relative overflow-hidden bg-coffee text-cream">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-blush/10 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 h-[560px] w-[560px] rounded-full border border-gold/15" />
        <div className="absolute -top-24 right-1/3 h-[360px] w-[360px] rounded-full border border-cream/10" />
      </div>

      <div className="container-lux relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                align="start"
                light
                eyebrow={why.eyebrow}
                title={
                  <>
                    {why.titleTop}
                    <span className="font-semibold text-gold-light">{why.titleBottom}</span>
                  </>
                }
                description={why.description}
              />
            </Reveal>

            <ol className="mt-9 space-y-3">
              {why.reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <li key={reason.title}>
                    <Reveal
                      delay={index * 0.06}
                      y={20}
                      className="group flex items-start gap-4 rounded-2xl border border-cream/10 bg-cream/[0.035] p-4 transition-all duration-300 hover:border-gold/40 hover:bg-cream/[0.07] sm:gap-5 sm:p-5"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/15 text-gold-light transition-colors duration-300 group-hover:bg-gold group-hover:text-coffee">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-[15px] font-semibold text-cream sm:text-base">
                            {reason.title}
                          </h3>
                          <span
                            className="select-none text-xs font-light text-gold-light/50"
                            aria-hidden="true"
                          >
                            ۰{index + 1}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[13px] leading-7 text-cream/55 sm:text-sm">
                          {reason.description}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>

            <Reveal delay={0.1}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#booking" className="btn-gold group">
                  {why.cta}
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                </a>
                <span className="text-xs leading-6 text-cream/40">
                  مشاوره اولیه، اولین قدم برای انتخابی آگاهانه است.
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="order-first lg:order-none lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:max-w-none">
              <div
                className="absolute -inset-3 rotate-2 rounded-[36px] border border-gold/30"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[28px] shadow-lift">
                <img
                  src={why.image}
                  alt={why.imageAlt}
                  width="1200"
                  height="800"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-[50%_50%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/85 via-coffee/10 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-coffee/55 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold/20 text-gold-light">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <span className="text-[13px] font-medium leading-6 text-cream sm:text-sm">
                      {why.imageBadge}
                    </span>
                  </div>
                </div>
              </div>

              <div
                className="absolute -left-4 -top-4 h-24 w-24 rounded-full border border-gold/40 sm:-left-6 sm:-top-6"
                aria-hidden="true"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
