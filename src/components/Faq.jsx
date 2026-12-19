import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Minus, Plus } from 'lucide-react';
import { site } from '../data/site';
import { toPersianDigits } from '../lib/format';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Faq() {
  const { faq } = site;
  const reduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-pad relative overflow-hidden bg-sand">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-28 top-20 h-[380px] w-[380px] rounded-full bg-blush/40 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="container-lux relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                align="start"
                eyebrow={faq.eyebrow}
                title={
                  <>
                    {faq.titleTop}
                    <span className="font-semibold text-gold-dark">{faq.titleBottom}</span>
                  </>
                }
                description={faq.description}
              />
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 rounded-[26px] border border-beige/70 bg-cream/80 p-6 shadow-card">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold/15 text-gold-dark">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                      <path
                        d="M21 11.5a8.4 8.4 0 0 1-8.5 8.4 8.8 8.8 0 0 1-3.9-.9L3 20.5l1.6-5a8.1 8.1 0 0 1-1.1-4A8.4 8.4 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinejoin="round"
                      />
                      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-coffee">جواب سوال‌تان را پیدا نکردید؟</h3>
                    <p className="mt-2 text-sm leading-8 text-coffee/60">
                      سوال خود را در فرم رزرو مشاوره بنویسید؛ در نسخه نهایی کلینیک، کارشناسان ما پاسخ
                      شما را بررسی می‌کنند.
                    </p>
                    <a
                      href="#booking"
                      className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-dark transition-colors hover:text-coffee"
                    >
                      {faq.cta}
                      <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[28px] border border-beige/60 bg-cream/70 px-5 sm:px-8">
              <ol>
                {faq.items.map((entry, index) => {
                  const isOpen = openIndex === index;
                  const buttonId = `faq-button-${index}`;
                  const panelId = `faq-panel-${index}`;
                  return (
                    <li
                      key={entry.question}
                      className={index === 0 ? 'border-b border-coffee/10' : 'border-b border-coffee/10'}
                    >
                      <h3>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? -1 : index)}
                          className="flex w-full items-center gap-4 py-6 text-right"
                        >
                          <span className="w-6 shrink-0 text-xs font-medium text-gold-dark" aria-hidden="true">
                            {toPersianDigits(index + 1).padStart(2, '۰')}
                          </span>
                          <span className="flex-1 text-[15px] font-semibold leading-8 text-coffee sm:text-base">
                            {entry.question}
                          </span>
                          <span
                            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                              isOpen
                                ? 'border-gold bg-gold text-cream'
                                : 'border-coffee/15 text-coffee/55'
                            }`}
                          >
                            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                          </span>
                        </button>
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="pb-6 pr-10 text-sm leading-8 text-coffee/65">{entry.answer}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
