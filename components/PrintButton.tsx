"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full border border-navy-100 px-4 py-2 text-sm font-semibold text-navy-700 hover:bg-paper transition-colors"
    >
      Print / Save as PDF
    </button>
  );
}
