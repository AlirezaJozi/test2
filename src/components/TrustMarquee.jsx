import { site } from '../data/site';

export default function TrustMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-coffee py-4" dir="rtl">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center gap-8 pl-8"
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {site.marquee.map((text) => (
              <li
                key={text}
                className="flex items-center gap-8 whitespace-nowrap text-[13px] font-light text-cream/80 sm:text-sm"
              >
                {text}
                <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
