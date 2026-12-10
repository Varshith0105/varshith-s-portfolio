"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PUBLISHED_ARTICLES,
  WRITING_CATEGORIES,
  type WritingCategory,
} from "@/data/writing";

export function WritingList() {
  const [selected, setSelected] = useState<WritingCategory>("All");

  const filtered = PUBLISHED_ARTICLES.filter((article) =>
    selected === "All" ? true : article.category === selected
  );

  return (
    <div>
      {/* Hero with Category Filters */}
      <section className="py-16 lg:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                WRITING · NOTES &amp; KNOWLEDGE
              </div>
              <h1 className="mt-4 text-[42px] font-medium leading-[1.03] tracking-[-0.035em] text-[#1a1816] sm:text-[52px] lg:text-[60px]">
                Thoughts worth building on.
              </h1>
              <p className="mt-5 max-w-[600px] text-[18px] leading-[1.6] text-[#6b635a] lg:text-[20px]">
                I write about things I learn while building AI systems,
                experimenting with new technologies and solving engineering
                problems.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 lg:justify-end">
              {WRITING_CATEGORIES.map((category) => {
                const active = selected === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelected(category)}
                    className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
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
          </div>
        </div>
      </section>

      {/* Editorial Article List */}
      <section className="border-t border-[#e1dacb] pb-24">
        <div className="editorial-container">
          {filtered.length === 0 ? (
            <div className="mt-12 border border-[#e1dacb] bg-[#efeae0]/55 p-8 lg:p-12">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#7a3318]">
                {selected === "All"
                  ? "NO PUBLISHED ARTICLES YET"
                  : `NO ARTICLES IN ${selected.toUpperCase()}`}
              </div>
              <h2 className="mt-3 font-serif text-[32px] leading-[1.15] text-[#1a1816]">
                First technical essays are in progress.
              </h2>
              <p className="mt-3 max-w-[620px] text-[16px] leading-[1.65] text-[#6b635a]">
                I prefer publishing notes backed by real builds and experiments
                rather than filler posts. Upcoming drafts cover multi-agent
                LangGraph orchestration, hybrid CV/geospatial pipelines in
                KshetraIQ, and convex optimisation with LLM agents in WealthPilot
                AI.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  href="/lab"
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816] border-b border-[#1a1816] pb-1 hover:text-[#7a3318] hover:border-[#7a3318]"
                >
                  Explore active lab notes →
                </Link>
                <Link
                  href="/work"
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] hover:text-[#1a1816]"
                >
                  Read project case studies →
                </Link>
              </div>
            </div>
          ) : (
            <div>
              {filtered.map((article) => (
                <Link
                  key={article.slug}
                  href={`/writing/${article.slug}`}
                  className="group block border-b border-[#e1dacb] py-9 transition-colors hover:bg-[#efeae0]/35"
                >
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f675e]">
                    <span className="text-[#7a3318]">{article.category}</span>
                    <span>·</span>
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h2 className="mt-3 font-serif text-[30px] leading-[1.15] text-[#1a1816] group-hover:text-[#7a3318] sm:text-[34px]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 max-w-[680px] text-[15px] leading-[1.6] text-[#6b635a]">
                    {article.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#e1dacb] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6b635a]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]">
                      Read article →
                    </span>
                  </div>
                </Link>
              ))}
              <div className="pt-8 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                {filtered.length} ARTICLES · AI, AGENTIC SYSTEMS, ENGINEERING
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
