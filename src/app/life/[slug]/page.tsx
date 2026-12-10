import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LIFE_ENTRIES } from "@/data/life";

export function generateStaticParams() {
  return LIFE_ENTRIES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = LIFE_ENTRIES.find((e) => e.slug === slug);
  if (!entry) return { title: "Not Found" };
  return {
    title: entry.title.split(" — ")[0],
    description: entry.excerpt,
  };
}

export default async function LifeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = LIFE_ENTRIES.find((e) => e.slug === slug);
  if (!entry) notFound();

  return (
    <article className="py-16 lg:py-24">
      <div className="editorial-container max-w-[820px]">
        <Link
          href="/life"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] hover:text-[#1a1816]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Life
        </Link>

        <header className="mt-8 border-b border-[#e1dacb] pb-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em]">
            <span className="text-[#7a3318]">{entry.category}</span>
            {entry.location && (
              <>
                <span className="text-[#6f675e]">·</span>
                <span className="text-[#6b635a]">{entry.location}</span>
              </>
            )}
          </div>
          <h1 className="mt-3 font-serif text-[38px] leading-[1.1] text-[#1a1816] sm:text-[48px]">
            {entry.title}
          </h1>
          <p className="mt-2 text-[16px] text-[#6b635a]">{entry.subtitle}</p>
        </header>

        {/* Cover Image */}
        <div className="mt-8 border border-[#e1dacb] bg-[#efeae0]/45">
          <div className="overflow-hidden">
            <Image
              src={entry.image}
              alt={entry.title}
              width={1200}
              height={800}
              sizes="820px"
              className="h-auto max-h-[460px] w-full object-cover object-[50%_20%]"
              priority
            />
          </div>
        </div>

        <div className="mt-8 space-y-6 text-[17px] leading-[1.75] text-[#1a1816]">
          {entry.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Additional Trip Gallery if available */}
        {entry.gallery && entry.gallery.length > 1 && (
          <div className="mt-12 border-t border-[#e1dacb] pt-8">
            <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              TRIP PHOTOGRAPHS
            </div>
            <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
              {entry.gallery.map((photo) => (
                <figure
                  key={photo.src}
                  className="break-inside-avoid border border-[#e1dacb] bg-[#efeae0]/45"
                >
                  <div className="overflow-hidden border-b border-[#e1dacb]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={900}
                      height={700}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 260px"
                      className="h-auto w-full block"
                    />
                  </div>
                  <figcaption className="p-3 font-mono text-[11px] text-[#6b635a]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
