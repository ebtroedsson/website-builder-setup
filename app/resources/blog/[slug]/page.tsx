import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { BLOG_POSTS, getPostBySlug } from "@/lib/content/blog";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/resources/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.category === post.category && p.slug !== post.slug).slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    url: `${SITE_URL}/resources/blog/${post.slug}`,
    publisher: { "@type": "Organization", name: "FactorNexa" },
  };

  return (
    <>
      <Navbar />
      <JsonLd data={articleJsonLd} />
      <main>
        <PageHero
          eyebrow={post.category}
          title={post.title}
          subtitle={post.excerpt}
          breadcrumbs={[
            { href: "/resources", label: "Resources" },
            { href: "/resources/blog", label: "Blog" },
            { href: `/resources/blog/${post.slug}`, label: post.title },
          ]}
          compact
        />
        <section className="bg-white py-16 md:py-24">
          <div className="container-xl max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {new Date(post.date).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} &middot; {post.readMinutes} min read
            </p>
            <div className="mt-6 space-y-5 text-muted leading-relaxed">
              {post.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="bg-paper py-16 md:py-20">
            <div className="container-xl">
              <h2 className="font-display text-xl font-bold text-navy">More in {post.category}</h2>
              <div className="mt-6 grid sm:grid-cols-3 gap-5">
                {related.map((p) => (
                  <Link key={p.slug} href={`/resources/blog/${p.slug}`} className="block rounded-xl bg-white border border-navy-100 p-5 hover:border-teal-300 transition-colors">
                    <p className="font-display font-bold text-navy text-sm">{p.title}</p>
                    <p className="mt-1 text-xs text-muted">{p.readMinutes} min read</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
