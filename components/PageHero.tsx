import Link from "next/link";
import type { ReactNode } from "react";

export function Breadcrumbs({ items }: { items: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-navy-300">
      <Link href="/" className="hover:text-teal-300 transition-colors">
        Home
      </Link>
      {items.map((item, i) => (
        <span key={item.href} className="flex items-center gap-1.5">
          <span aria-hidden="true">/</span>
          {i === items.length - 1 ? (
            <span className="text-white font-medium" aria-current="page">
              {item.label}
            </span>
          ) : (
            <Link href={item.href} className="hover:text-teal-300 transition-colors">
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  children,
  compact,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { href: string; label: string }[];
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className={`relative overflow-hidden bg-navy-900 ${compact ? "pt-28 pb-14 md:pt-36 md:pb-16" : "pt-32 pb-16 md:pt-44 md:pb-20"}`}>
      <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
        <div className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full bg-teal-700/30 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[320px] h-[320px] rounded-full bg-navy-600/40 blur-3xl" />
      </div>
      <div className="container-xl relative">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        {eyebrow && (
          <p className={`text-teal-400 font-mono text-sm tracking-widest uppercase ${breadcrumbs ? "mt-5" : ""}`}>{eyebrow}</p>
        )}
        <h1 className={`font-display font-extrabold text-white leading-tight ${compact ? "mt-3 text-3xl md:text-4xl" : "mt-3 text-4xl md:text-5xl"} max-w-3xl`}>
          {title}
        </h1>
        {subtitle && <p className="mt-4 text-lg text-navy-100 max-w-2xl leading-relaxed">{subtitle}</p>}
        {children}
      </div>
    </section>
  );
}
