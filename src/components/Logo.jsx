export function Logo({ className = 'h-10 w-10', showText = false, textTone = 'dark' }) {
  const titleClass = textTone === 'light' ? 'text-white' : 'text-stone-950';
  const subtitleClass = textTone === 'light' ? 'text-stone-300' : 'text-stone-500';

  return (
    <div className={`inline-flex items-center gap-3 ${showText ? '' : className}`}>
      <svg
        className={showText ? 'h-12 w-14 shrink-0' : 'h-full w-full'}
        viewBox="0 0 120 110"
        fill="none"
        aria-hidden="true"
      >
        <path d="M66 104 45 68h42l-21 36Z" fill="#55BFE4" />
        <path
          d="M31 44c4-27 28-42 54-33 16 6 25 21 24 38-2 20-16 34-34 40 18-19 16-45-2-57-16-11-34-7-42 12Z"
          fill="#67C736"
        />
        <path
          d="M26 44c19-3 37 4 51 22-20 1-37-6-51-22Z"
          fill="#55B82E"
        />
        <path
          d="M31 48c14 4 26 11 36 24"
          stroke="white"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M12 76c15 21 71 17 94-8"
          stroke="#F47716"
          strokeWidth="9"
          strokeLinecap="round"
        />
        <path
          d="M11 71c-6-13-1-27 12-35"
          stroke="#F47716"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M83 13c17 1 28 12 29 28"
          stroke="#F47716"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M18 81c19 13 60 11 88-10"
          stroke="#F47716"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M56 82c14-4 27-10 39-19"
          stroke="#57C4DF"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="20" cy="40" r="6" fill="#FF7A1A" />
        <circle cx="107" cy="32" r="6" fill="#FF7A1A" />
      </svg>

      {showText ? (
        <span className="text-left">
          <span className={`block text-lg font-black leading-5 ${titleClass}`}>Enlace Vital</span>
          <span className={`block text-xs font-semibold ${subtitleClass}`}>Mercado local</span>
        </span>
      ) : null}
    </div>
  );
}
