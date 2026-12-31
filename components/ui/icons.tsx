export function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/** The halo H: two navy bars with a gold halo threaded through them. */
export function HaloMark({ size = 28, bars = "#14213D" }: { size?: number; bars?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="5" height="20" rx="2.5" fill={bars} />
      <rect x="19" y="4" width="5" height="20" rx="2.5" fill={bars} />
      <ellipse cx="14" cy="14" rx="11.5" ry="4.25" stroke="#B8963E" strokeWidth="2.2" />
      <rect x="4" y="12.5" width="5" height="4" fill={bars} />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <HaloMark />
      <span className="font-display text-title font-bold whitespace-nowrap">Hieries<span className="text-gold-text">Code</span></span>
    </span>
  );
}
