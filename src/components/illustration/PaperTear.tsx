export function PaperTear({ className = "" }: { className?: string }) {
  return (
    <div className={`paper-tear ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 74" preserveAspectRatio="none" focusable="false">
        <path
          d="M0 44 C74 36 142 50 228 38 C322 24 388 40 472 34 C560 28 630 10 716 22 C808 36 884 26 966 16 C1052 6 1128 26 1214 24 C1300 22 1368 10 1440 18 L1440 74 L0 74 Z"
          fill="var(--color-paper)"
        />
        <path
          d="M0 44 C74 36 142 50 228 38 C322 24 388 40 472 34 C560 28 630 10 716 22 C808 36 884 26 966 16 C1052 6 1128 26 1214 24 C1300 22 1368 10 1440 18"
          fill="none"
          stroke="rgba(255, 251, 239, 0.42)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
