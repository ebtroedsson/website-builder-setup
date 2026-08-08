import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { BLOG_CATEGORIES, getPostsByCategory } from "@/lib/content/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Cash flow, small business finance, trucking, construction, healthcare, manufacturing, working capital, and growth — the FactorNexa blog.",
  alternates: { canonical: "/resources/blog" },
};

export default async function BlogIndexPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const activeCategory = category && (BLOG_CATEGORIES as readonly string[]).includes(category) ? category : null;
  const posts = getPostsByCategory(activeCategory);

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Resources"
          title="The FactorNexa Blog"
          subtitle="Practical thinking on cash flow, working capital, and industry-specific finance — no fluff."
          breadcrumbs={[
            { href: "/resources", label: "Resources" },
            { href: "/resources/blog", label: "Blog" },
          ]}
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl">
            <div className="flex flex-wrap gap-2">
              <Link
                href="/resources/blog"
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  !activeCategory ? "bg-navy text-white" : "bg-paper text-navy-700 hover:bg-navy-50"
                }`}
              >
                All
              </Link>
              {BLOG_CATEGORIES.map((c) => (
                <Link
                  key={c}
                  href={`/resources/blog?category=${encodeURIComponent(c)}`}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    activeCategory === c ? "bg-navy text-white" : "bg-paper text-navy-700 hover:bg-navy-50"
                  }`}
                >
                  {c}
                </Link>
              ))}
            </div>

            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/resources/blog/${post.slug}`}
                  className="block h-full rounded-2xl border border-navy-100 p-6 hover:border-teal-300 hover:shadow-card transition-all"
                >
                  <span className="inline-flex items-center rounded-full bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1">
                    {post.category}
                  </span>
                  <h2 className="mt-3 font-display font-bold text-navy leading-snug">{post.title}</h2>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{post.excerpt}</p>
                  <p className="mt-4 text-xs text-muted">
                    {new Date(post.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} &middot;{" "}
                    {post.readMinutes} min read
                  </p>
                </Link>
              ))}
            </div>
            {posts.length === 0 && <p className="mt-10 text-muted">No posts in this category yet.</p>}
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
