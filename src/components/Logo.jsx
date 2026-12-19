export default function Logo({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeOpacity="0.35" />
      <path d="M24 9.5c4.4 5.6 5.4 10.3 0 15.5-5.4-5.2-4.4-9.9 0-15.5Z" fill="currentColor" />
      <path
        d="M23.4 25.8c-6.8-.7-11.2-3.6-13.4-8.6 6.2.2 10.7 2.9 13.4 8.6Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
      <path
        d="M24.6 25.8c6.8-.7 11.2-3.6 13.4-8.6-6.2.2-10.7 2.9-13.4 8.6Z"
        fill="currentColor"
        fillOpacity="0.7"
      />
      <path
        d="M23.5 27c-5.2 1.8-8.4 4.8-9.8 9 4.9-.7 8.2-3.4 9.8-9Z"
        fill="currentColor"
        fillOpacity="0.45"
      />
      <path
        d="M24.5 27c5.2 1.8 8.4 4.8 9.8 9-4.9-.7-8.2-3.4-9.8-9Z"
        fill="currentColor"
        fillOpacity="0.45"
      />
      <circle cx="24" cy="26.5" r="1.5" fill="currentColor" />
    </svg>
  );
}
