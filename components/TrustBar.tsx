const STATS = [
  "No credit check on your business",
  "$2.4B+ funded through our network",
  "Funded within 24 hours",
  "4,200+ businesses served",
  "No monthly minimums",
];

export function TrustBar() {
  return (
    <div className="bg-navy-800 border-y border-navy-700 py-4 overflow-hidden">
      <div className="container-xl">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-sm font-medium text-navy-100">
          {STATS.map((stat, i) => (
            <span key={stat} className="inline-flex items-center gap-2">
              {i !== 0 && <span className="hidden sm:inline text-teal-500">&middot;</span>}
              {stat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
