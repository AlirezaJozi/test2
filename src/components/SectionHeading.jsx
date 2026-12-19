export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'start',
  light = false,
  className = '',
}) {
  const centered = align === 'center';

  return (
    <div className={`${centered ? 'flex flex-col items-center text-center' : 'text-right'} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? 'text-gold-light' : 'text-gold-dark'}`}>{eyebrow}</span>
      )}
      <h2
        className={`mt-4 text-[1.75rem] font-light leading-[1.6] sm:text-4xl sm:leading-[1.55] lg:text-[2.75rem] ${
          light ? 'text-cream' : 'text-coffee'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-sm leading-8 sm:text-base ${
            light ? 'text-cream/65' : 'text-coffee/65'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
