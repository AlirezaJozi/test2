import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Clock, Menu, Phone, X } from 'lucide-react';
import { site } from '../data/site';
import useLockBodyScroll from '../hooks/useLockBodyScroll';
import useScrollSpy from '../hooks/useScrollSpy';
import Logo from './Logo';

function MobileMenu({ open, onClose }) {
  const reduced = useReducedMotion();
  const { contact } = site;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          className="fixed inset-0 z-[95] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.25 }}
        >
          <div
            className="absolute inset-0 bg-coffee/45 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="منوی موبایل"
            className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-cream shadow-lift"
            initial={reduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={reduced ? { duration: 0 } : { type: 'spring', damping: 30, stiffness: 280 }}
          >
            <div className="flex items-center justify-between border-b border-beige/50 px-6 py-5">
              <a href="#home" onClick={onClose} className="flex items-center gap-2.5 text-gold-dark">
                <Logo className="h-9 w-9" />
                <span className="flex flex-col leading-tight">
                  <span className="text-sm font-bold text-coffee">{site.name}</span>
                  <span className="text-[10px] font-medium text-coffee/50">{site.subbrand}</span>
                </span>
              </a>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="بستن منو"
                className="grid h-10 w-10 place-items-center rounded-full border border-coffee/10 text-coffee transition hover:border-gold hover:bg-gold/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-6" aria-label="منوی موبایل">
              <ul className="space-y-1.5">
                {site.nav.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={reduced ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduced ? 0 : 0.08 + index * 0.055, duration: 0.4 }}
                  >
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-medium text-coffee/80 transition hover:bg-gold/10 hover:text-coffee"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-xs font-normal text-gold-dark">
                          ۰{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowLeft className="h-4 w-4 -translate-x-1 text-gold-dark opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-beige/50 px-6 py-6">
              <a href="#booking" onClick={onClose} className="btn-dark w-full">
                رزرو نوبت
                <ArrowLeft className="h-4 w-4" />
              </a>
              <div className="mt-5 space-y-2.5 text-xs text-coffee/60">
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-gold-dark" />
                  {contact.phone} <span className="text-coffee/35">(نمایشی)</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-gold-dark" />
                  شنبه تا پنجشنبه، ۱۰:۰۰ تا ۲۰:۰۰
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const sectionIds = useMemo(() => {
    const ids = site.nav.map((item) => item.href.slice(1));
    const faqIndex = ids.indexOf('faq');
    ids.splice(faqIndex === -1 ? ids.length : faqIndex, 0, 'booking');
    return ids;
  }, []);
  const active = useScrollSpy(sectionIds);

  useLockBodyScroll(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`container-lux transition-all duration-500 ${scrolled ? 'pt-3' : 'pt-5'}`}>
        <div
          className={`flex items-center justify-between gap-4 rounded-full border px-4 transition-all duration-500 sm:px-5 ${
            scrolled
              ? 'h-14 border-beige/70 bg-cream/90 shadow-card backdrop-blur-xl'
              : 'h-16 border-white/50 bg-cream/60 backdrop-blur-md'
          }`}
        >
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 text-gold-dark"
            aria-label={`${site.name} — بازگشت به ابتدای صفحه`}
          >
            <Logo className="h-9 w-9" />
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-bold text-coffee">{site.name}</span>
              <span className="hidden text-[10px] font-medium text-coffee/50 sm:block">
                {site.subbrand}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="منوی اصلی">
            {site.nav.map((item) => {
              const id = item.href.slice(1);
              const isActive = active === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-gold/15 text-coffee'
                      : 'text-coffee/60 hover:bg-coffee/5 hover:text-coffee'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a href="#booking" className="btn-dark !px-5 !py-2.5 text-xs">
              رزرو نوبت
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="باز کردن منو"
              aria-expanded={open}
              className="grid h-10 w-10 place-items-center rounded-full border border-coffee/10 text-coffee transition hover:border-gold hover:bg-gold/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
