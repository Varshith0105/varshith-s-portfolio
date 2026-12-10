import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PUBLISHED_ARTICLES } from "@/data/writing";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return PUBLISHED_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = PUBLISHED_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.description,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = PUBLISHED_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = PUBLISHED_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <article className="py-16 lg:py-24">
      <div className="editorial-container">
        <Link
          href="/writing"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] hover:text-[#1a1816]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to writing
        </Link>

        <header className="mt-8 border-b border-[#e1dacb] pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f675e]">
            <span className="text-[#7a3318]">{article.category}</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readingTime}</span>
            <span>·</span>
            <span>By {SITE.name}</span>
          </div>

          <h1 className="mt-4 max-w-[920px] font-serif text-[38px] leading-[1.08] text-[#1a1816] sm:text-[50px]">
            {article.title}
          </h1>
          <p className="mt-4 max-w-[740px] text-[18px] leading-[1.6] text-[#6b635a]">
            {article.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="border border-[#e1dacb] bg-[#efeae0]/50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6b635a]"
              >
                {tag}
              </span>
            ))}
            {article.repoUrl && (
              <a
                href={article.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#7a3318] hover:text-[#1a1816]"
              >
                Reference Repository <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          {/* Table of Contents */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-[#e1dacb] bg-[#efeae0]/55 p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6f675e]">
                TABLE OF CONTENTS
              </div>
              <nav className="mt-3 space-y-2.5">
                {article.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block text-[13px] leading-[1.45] text-[#6b635a] transition-colors hover:text-[#7a3318]"
                  >
                    {sec.heading}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Article Body */}
          <div className="max-w-[740px] space-y-12">
            {article.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24">
                <h2 className="text-[24px] font-medium tracking-[-0.015em] text-[#1a1816]">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4 text-[17px] leading-[1.75] text-[#1a1816]">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
                {sec.code && (
                  <div className="mt-6 border border-[#d6cebd] bg-[#1a1816] p-5 text-[#f5f1ea]">
                    <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#98938a]">
                      {sec.code.language}
                    </div>
                    <pre className="overflow-x-auto font-mono text-[13px] leading-[1.6]">
                      <code>{sec.code.snippet}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}

            {/* Related Articles */}
            {related.length > 0 && (
              <div className="border-t border-[#e1dacb] pt-10">
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                  CONTINUE READING
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/writing/${rel.slug}`}
                      className="border border-[#e1dacb] bg-[#efeae0]/45 p-5 transition-colors hover:bg-[#efeae0]"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#7a3318]">
                        {rel.category} · {rel.readingTime}
                      </div>
                      <h3 className="mt-2 font-serif text-[22px] leading-[1.2] text-[#1a1816]">
                        {rel.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
