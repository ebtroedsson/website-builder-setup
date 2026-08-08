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
        d="M16 4H36L50 18V44C50 45.1 49.1 46 48 46H16C14.9 46 14 45.1 14 44V6C14 4.9 14.9 4 16 4Z"
        stroke="#0B2947"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path d="M36 4V15C36 16.1 36.9 17 38 17H50" stroke="#0B2947" strokeWidth="3.2" strokeLinejoin="round" />
      <line x1="19" y1="22" x2="40" y2="22" stroke="#0B2947" strokeWidth="3" strokeLinecap="round" />
      <line x1="19" y1="29" x2="35" y2="29" stroke="#0B2947" strokeWidth="3" strokeLinecap="round" />

      {/* Speed lines trailing into the F, giving the mark forward motion */}
      <line x1="2" y1="40" x2="20" y2="40" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
      <line x1="2" y1="48" x2="16" y2="48" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
      <line x1="2" y1="56" x2="11" y2="56" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />

      {/* Bold F monogram anchored bottom-left, overlapping the document */}
      <path d="M22 34H38V40H28V44H34V50H28V62H22V34Z" fill="#0B2947" />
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
