import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts, headings } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { ProgressArticle, ShareButtons } from "@/components/sections/insights/ReadingProgress";
import { Mdx } from "@/components/ui/Mdx";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMeta } from "@/lib/seo";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/utils";

export function generateStaticParams() {
  const params = getPosts().map((p) => ({ slug: p.slug }));
  // A static export needs at least one path; while every post is a draft, emit one that renders the 404 page.
  if (!params.length && process.env.STATIC_EXPORT === "true") return [{ slug: "coming-soon" }];
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return { ...pageMeta({ title: p.title, description: p.excerpt, path: `/insights/${p.slug}` }), robots: p.published ? undefined : { index: false } };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const toc = headings(post.content);
  const related = getPosts().filter((p) => p.slug !== post.slug).sort((a) => (a.category === post.category ? -1 : 1)).slice(0, 3);
  const url = `${siteUrl}/insights/${post.slug}`;
  return (
    <>
      <PageHero eyebrow={`${post.category} · ${post.readingTime} min read`} title={post.title} body={post.excerpt} crumbs={[{ name: "Insights", href: "/insights" }, { name: post.title, href: `/insights/${post.slug}` }]}>
        <div className="flex flex-wrap gap-2">{!post.published && <Badge tone="ph">Draft · hidden in production</Badge>}{post.date && <Badge>{new Date(post.date).toLocaleDateString("en-PK", { year: "numeric", month: "long", day: "numeric" })}</Badge>}</div>
      </PageHero>
      <section className="container-x pb-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              {toc.length > 0 && (
                <nav aria-label="Table of contents">
                  <p className="mono mb-4 text-[var(--muted)]">Contents</p>
                  <ol className="space-y-2 border-l border-[var(--line)] text-[14px]">
                    {toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-[var(--muted)] hover:border-[var(--accent-2)] hover:text-[var(--text)]">{h.text}</a></li>)}
                  </ol>
                </nav>
              )}
              <div className="mt-10"><p className="mono mb-3 text-[var(--muted)]">Share</p><ShareButtons url={url} title={post.title} /></div>
            </div>
          </aside>
          <ProgressArticle className="lg:col-span-9"><Mdx source={post.content} /></ProgressArticle>
        </div>
      </section>
      {related.length > 0 && (
        <section className="container-x pb-24">
          <p className="mono mb-6 text-[var(--muted)]">Related posts</p>
          <div className="grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/insights/${r.slug}`} className="card p-6 hover:border-[var(--line-strong)]">
                <Badge>{r.category}</Badge>
                <p className="mt-4 font-display text-[20px] font-semibold">{r.title}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      <CtaBand title="Get the next guide first." body="Subscribe to the newsletter in the footer, or start your brand today." secondary={{ label: "Subscribe", href: "#site-footer" }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt, datePublished: post.date, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${siteUrl}/icon.svg` } }, mainEntityOfPage: url }} />
    </>
  );
}
