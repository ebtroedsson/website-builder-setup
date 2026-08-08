export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Document with folded corner */}
      <path
        d="M14 6H37L50 19V50C50 51.1 49.1 52 48 52H14C12.9 52 12 51.1 12 50V8C12 6.9 12.9 6 14 6Z"
        stroke="#0B2947"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M37 6V17C37 18.1 37.9 19 39 19H50" stroke="#0B2947" strokeWidth="3.2" strokeLinejoin="round" />
      <line x1="19" y1="26" x2="38" y2="26" stroke="#0B2947" strokeWidth="3" strokeLinecap="round" />
      <line x1="19" y1="33" x2="34" y2="33" stroke="#0B2947" strokeWidth="3" strokeLinecap="round" />

      {/* Speed lines / motion under the document, feeding into an F */}
      <line x1="2" y1="42" x2="20" y2="42" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
      <line x1="2" y1="50" x2="16" y2="50" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
      <line x1="2" y1="58" x2="12" y2="58" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />

      {/* F monogram anchored bottom-left, overlapping the document */}
      <path
        d="M22 40H35V45H27V49.5H33.5V54.5H27V62H22V40Z"
        fill="#0B2947"
      />
    </svg>
  );
}

export function Logo({ size = 32, wordmark = true, dark = false }: { size?: number; wordmark?: boolean; dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <LogoMark size={size} />
      {wordmark && (
        <span className="font-display font-bold tracking-tight" style={{ fontSize: size * 0.62 }}>
          <span className={dark ? "text-white" : "text-navy"}>Factor</span>
          <span className="text-teal">Nexa</span>
        </span>
      )}
    </span>
  );
}
