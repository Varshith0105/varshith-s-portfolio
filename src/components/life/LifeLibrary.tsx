"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import {
  LIFE_CATEGORIES,
  LIFE_ENTRIES,
  PHOTO_JOURNAL,
  type LifeCategory,
  type PhotoJournalItem,
} from "@/data/life";
import { SITE } from "@/data/site";

const JOURNAL_GROUPS = [
  "All",
  "Mumbai Trip",
  "South India Trip",
  "VTOPIA & Activities",
] as const;

type JournalGroup = (typeof JOURNAL_GROUPS)[number];

export function LifeLibrary() {
  const [selected, setSelected] = useState<LifeCategory>("All");
  const [journalGroup, setJournalGroup] = useState<JournalGroup>("All");
  const [lightboxItem, setLightboxItem] = useState<PhotoJournalItem | null>(null);

  const filtered = LIFE_ENTRIES.filter((entry) =>
    selected === "All" ? true : entry.category === selected
  );

  const filteredPhotos = PHOTO_JOURNAL.filter((photo) =>
    journalGroup === "All" ? true : photo.group === journalGroup
  );

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  return (
    <div>
      {/* Hero */}
      <section className="py-16 lg:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                LIFE · OUTSIDE THE WORK
              </div>
              <h1 className="mt-4 text-[42px] font-medium leading-[1.03] tracking-[-0.035em] text-[#1a1816] sm:text-[52px] lg:text-[60px]">
                There is more to life than code.
              </h1>
              <p className="mt-5 max-w-[600px] text-[18px] leading-[1.6] text-[#6b635a] lg:text-[20px]">
                Technology is a big part of my world, but trips with friends,
                VTOPIA campus nights, chess, coffee, solo bike rides, and quiet
                mornings shape the way I think.
              </p>

              <div className="mt-7">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#d6cebd] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816] transition-colors hover:bg-[#e7e2d8]"
                >
                  Instagram @_.varshith_.7 <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Featured Trip Story Card */}
            <Link
              href={`/life/${LIFE_ENTRIES[0].slug}`}
              className="group border border-[#e1dacb] bg-[#efeae0] transition-colors hover:border-[#d6cebd]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#e1dacb]">
                <Image
                  src={LIFE_ENTRIES[0].image}
                  alt={LIFE_ENTRIES[0].title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7a3318]">
                  FEATURED STORY · {LIFE_ENTRIES[0].location}
                </div>
                <h2 className="mt-2 font-serif text-[26px] leading-[1.15] text-[#1a1816] group-hover:text-[#7a3318]">
                  {LIFE_ENTRIES[0].title}
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#6b635a]">
                  {LIFE_ENTRIES[0].excerpt}
                </p>
                <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]">
                  Read story →
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Story & Interest Library */}
      <section className="border-t border-[#e1dacb] py-16 lg:py-24">
        <div className="editorial-container">
          {/* Category Filter Links */}
          <div className="mb-10 flex flex-wrap gap-2">
            {LIFE_CATEGORIES.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelected(category)}
                  className={`border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? "border-[#a44224] bg-[#1a1816] text-[#f5f1ea]"
                      : "border-[#e1dacb] bg-[#f5f1ea] text-[#6b635a] hover:border-[#d6cebd] hover:bg-[#e7e2d8] hover:text-[#1a1816]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 2-Column Editorial Card Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {filtered.map((entry) => (
              <Link
                key={entry.slug}
                href={`/life/${entry.slug}`}
                className="group flex flex-col justify-between border border-[#e1dacb] bg-[#efeae0] transition-colors hover:border-[#d6cebd]"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#e1dacb]">
                    <Image
                      src={entry.image}
                      alt={entry.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-[50%_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7">
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                      <span className="text-[#7a3318]">{entry.category}</span>
                      {entry.location && (
                        <span className="text-[#6f675e]">{entry.location}</span>
                      )}
                    </div>
                    <h2 className="mt-3 font-serif text-[28px] leading-[1.15] text-[#1a1816] group-hover:text-[#7a3318] sm:text-[30px]">
                      {entry.title}
                    </h2>
                    <p className="mt-1 text-[13px] text-[#6f675e]">
                      {entry.subtitle}
                    </p>
                    <p className="mt-4 text-[15px] leading-[1.65] text-[#6b635a]">
                      {entry.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]">
                  Read →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Journal with Group Filter & Lightbox */}
      <section className="border-t border-[#e1dacb] bg-[#efeae0]/55 py-16 lg:py-24">
        <div className="editorial-container">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                PHOTO JOURNAL · {filteredPhotos.length} FRAMES
              </div>
              <h2 className="mt-3 text-[28px] font-medium tracking-[-0.02em] text-[#1a1816] lg:text-[36px]">
                Mumbai, South India &amp; VTOPIA.
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a]">
              Click any photograph to enlarge
            </span>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {JOURNAL_GROUPS.map((group) => {
              const active = journalGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setJournalGroup(group)}
                  className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? "border-[#a44224] bg-[#1a1816] text-[#f5f1ea]"
                      : "border-[#d6cebd] bg-[#f5f1ea] text-[#6b635a] hover:bg-[#e7e2d8] hover:text-[#1a1816]"
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          <div className="columns-1 gap-5 space-y-5 sm:columns-2 md:columns-3 lg:columns-4">
            {filteredPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxItem(photo)}
                className="group block w-full break-inside-avoid border border-[#e1dacb] bg-[#f5f1ea] text-left transition-colors hover:border-[#d6cebd]"
              >
                <div className="overflow-hidden border-b border-[#e1dacb]">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={900}
                    height={700}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="h-auto w-full block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-4">
                  <div className="text-[14px] font-medium text-[#1a1816]">
                    {photo.caption}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f675e]">
                    {photo.location}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Image Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1a1816]/90 p-4 backdrop-blur-[2px]"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
        >
          <div
            className="relative w-full max-w-[920px] border border-[#6b635a] bg-[#f5f1ea]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e1dacb] px-4 py-3">
              <div>
                <div className="text-[14px] font-medium text-[#1a1816]">
                  {lightboxItem.caption}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6f675e]">
                  {lightboxItem.location}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="border border-[#e1dacb] p-1.5 text-[#1a1816] hover:bg-[#e7e2d8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="relative aspect-[16/10] w-full bg-[#1a1816]">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                fill
                sizes="920px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
