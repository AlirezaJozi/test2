import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, CalendarCheck, Clock, X } from 'lucide-react';
import { site } from '../data/site';
import useLockBodyScroll from '../hooks/useLockBodyScroll';

export default function ServiceModal({ service, onClose, onBook }) {
  const reduced = useReducedMotion();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useLockBodyScroll(Boolean(service));

  useEffect(() => {
    if (!service) return undefined;
    const previouslyFocused = document.activeElement;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = dialogRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;
      const nodes = Array.from(focusable);
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [service, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
    >
      <div className="absolute inset-0 bg-coffee/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        tabIndex={-1}
        initial={reduced ? false : { opacity: 0, y: 36, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[28px] bg-cream shadow-lift focus:outline-none sm:rounded-[28px]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="بستن اطلاعات خدمت"
          className="absolute left-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-cream/90 text-coffee shadow-card backdrop-blur transition hover:bg-coffee hover:text-cream"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="relative h-52 overflow-hidden md:h-auto md:min-h-[460px]">
            <img
              src={service.image}
              alt={service.imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-coffee/30 via-transparent to-transparent md:bg-gradient-to-l" />
            <span className="absolute bottom-4 right-5 text-[3.4rem] font-light leading-none text-cream/80 md:hidden">
              {service.number}
            </span>
          </div>

          <div className="p-7 sm:p-8 md:p-9">
            <span className="hidden text-sm font-medium text-gold-dark md:block">
              خدمت {service.number} از ۰۶
            </span>
            <h3 id="service-modal-title" className="mt-2 text-2xl font-semibold text-coffee sm:text-[1.7rem]">
              {service.title}
            </h3>
            <p className="mt-4 text-sm leading-8 text-coffee/70">{service.description}</p>

            <dl className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              <div className="rounded-xl border border-beige/50 bg-sand/60 p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] text-coffee/50">
                  <Clock className="h-3.5 w-3.5 text-gold-dark" />
                  مدت تقریبی
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-coffee">{service.duration}</dd>
              </div>
              <div className="rounded-xl border border-beige/50 bg-sand/60 p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] text-coffee/50">
                  <CalendarCheck className="h-3.5 w-3.5 text-gold-dark" />
                  نکته مهم
                </dt>
                <dd className="mt-1.5 text-sm font-semibold leading-6 text-coffee">{service.note}</dd>
              </div>
            </dl>

            <p className="mt-4 text-[11px] leading-6 text-coffee/45">{site.serviceModalNote}</p>

            <button type="button" onClick={() => onBook(service)} className="btn-dark mt-6 w-full">
              رزرو این خدمت
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
