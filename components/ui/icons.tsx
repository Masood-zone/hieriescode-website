export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/** The official symbol: an H under a broken halo and a star. */
export function LogoMark({ size = 36, bars = "currentColor" }: { size?: number; bars?: string }) {
  return (
    <svg width={size} height={size} viewBox="16 14.5 96 92" fill="none" aria-hidden="true">
      <path d="M64 18Q65.3 24.7 71 26Q65.3 27.3 64 34Q62.7 27.3 57 26Q62.7 24.7 64 18Z" fill="#E9B549" />
      <path d="M50 33.8A23 8.5 0 0 0 47.5 46.4M78 33.8A23 8.5 0 0 1 80.5 46.4" stroke="#E9B549" strokeWidth="6.5" strokeLinecap="round" />
      <g fill={bars}>
        <rect x="41.25" y="53" width="11.75" height="50" rx="3" />
        <rect x="75" y="53" width="11.75" height="50" rx="3" />
        <rect x="52" y="71.75" width="24" height="10.75" />
      </g>
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-1.5">
      <LogoMark />
      <span className="font-display text-title font-bold whitespace-nowrap">Hieries<span className="text-gold-text">Code</span></span>
    </span>
  );
}
