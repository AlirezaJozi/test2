import { Clock, Instagram, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { site } from '../data/site';
import Logo from './Logo';

const socialIcons = {
  instagram: Instagram,
  send: Send,
  message: MessageCircle,
};

export default function Footer() {
  const { footer, contact, nav, services } = site;

  return (
    <footer className="relative overflow-hidden bg-coffee text-cream/70">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-[380px] w-[380px] rounded-full border border-gold/10" />
      </div>

      <div className="h-px w-full bg-gradient-to-l from-transparent via-gold/50 to-transparent" />

      <div className="container-lux relative py-14 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3 text-gold-light" aria-label="بازگشت به ابتدای صفحه">
              <Logo className="h-11 w-11" />
              <span className="flex flex-col leading-tight">
                <span className="text-base font-bold text-cream">{site.name}</span>
                <span className="mt-0.5 text-[11px] font-medium text-cream/45">{site.subbrand}</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-8 text-cream/55">{footer.about}</p>

            <div className="mt-6 flex items-center gap-2.5">
              {contact.socials.map((social) => {
                const Icon = socialIcons[social.icon] ?? Instagram;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-coffee"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-cream">{footer.quickLinksTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-cream/55 transition-colors hover:text-gold-light">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#booking" className="font-medium text-gold-light transition-colors hover:text-cream">
                  رزرو نوبت
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-cream">{footer.servicesTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="text-cream/55 transition-colors hover:text-gold-light">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-cream">{footer.contactTitle}</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-gold-light" />
                <a href="tel:+982100000000" className="text-cream/70 transition-colors hover:text-gold-light" aria-label="تماس تلفنی (نمایشی)">
                  {contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-light" />
                <span className="leading-7 text-cream/55">{contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-gold-light" />
                <span className="space-y-1 leading-7 text-cream/55">
                  {contact.hours.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <p className="mt-5 rounded-xl border border-gold/20 bg-gold/10 px-4 py-2.5 text-[11px] leading-6 text-cream/50">
              {contact.demoNote}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-[11px] leading-6 text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <p className="max-w-xl sm:text-left">{footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
}
