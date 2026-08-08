"use client";

import { useMemo, useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export function FaqSearch({ items }: { items: FaqItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const categories = useMemo(() => Array.from(new Set(items.map((i) => i.category))), [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesQuery = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      const matchesCategory = !category || item.category === category;
      return matchesQuery && matchesCategory;
    });
  }, [items, query, category]);

  return (
    <div>
      <div className="relative">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (e.g. “documents”, “non-recourse”, “cost”)"
          className="w-full rounded-full border border-navy-100 px-5 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
          aria-label="Search FAQs"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory(null)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            !category ? "bg-navy text-white" : "bg-paper text-navy-700 hover:bg-navy-50"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              category === c ? "bg-navy text-white" : "bg-paper text-navy-700 hover:bg-navy-50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white overflow-hidden">
        {filtered.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
              >
                <span>
                  <span className="font-display font-semibold text-navy">{item.question}</span>
                  <span className="block text-xs text-teal-600 mt-0.5">{item.category}</span>
                </span>
                <span
                  className={`shrink-0 text-teal-600 text-xl leading-none transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              {isOpen && <div className="px-6 pb-5 text-sm text-muted leading-relaxed">{item.answer}</div>}
            </div>
          );
        })}
        {filtered.length === 0 && <p className="px-6 py-10 text-center text-sm text-muted">No questions match your search.</p>}
      </div>
    </div>
  );
}
