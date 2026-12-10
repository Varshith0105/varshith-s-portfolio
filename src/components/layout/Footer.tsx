"use client";

import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { FEATURED_PROJECTS } from "@/data/projects";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#e1dacb] bg-[#efeae0] pt-20 pb-12 lg:pt-24">
      <div className="editorial-container">
        {/* Top CTA Grid */}
        <div className="mb-16 grid grid-cols-1 gap-12 lg:mb-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1a1816] sm:text-[40px] lg:text-[44px]">
              Have an interesting problem?
              <br />
              Let&apos;s build something.
            </h2>
            <p className="mt-4 max-w-[540px] text-[16px] leading-[1.65] text-[#6b635a]">
              I&apos;m always open to conversations around AI engineering,
              Generative AI, Agentic systems, and meaningful software builds.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex h-[44px] items-center bg-[#1a1816] px-5 text-[13px] font-medium text-[#f5f1ea] transition-colors hover:bg-[#2f2b27]"
              >
                <span>Get in touch</span>
                <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex h-[44px] items-center border border-[#d6cebd] px-5 font-mono text-[12px] text-[#1a1816] transition-colors hover:bg-[#e7e2d8]"
              >
                {SITE.email}
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 lg:items-end">
            <div className="flex flex-wrap gap-6 lg:gap-8">
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-[#d6cebd] pb-1 font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] transition-colors hover:border-[#1a1816]"
              >
                GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-[#d6cebd] pb-1 font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] transition-colors hover:border-[#1a1816]"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-[#d6cebd] pb-1 font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] transition-colors hover:border-[#1a1816]"
              >
                Instagram <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-1.5 border-b border-[#d6cebd] pb-1 font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] transition-colors hover:border-[#1a1816]"
              >
                Email <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex w-fit items-center gap-1.5 border border-[#d6cebd] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] transition-colors hover:border-[#1a1816] hover:bg-[#e7e2d8] hover:text-[#1a1816]"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom 4-column Links Grid */}
        <div className="grid grid-cols-2 gap-8 border-t border-[#e1dacb] pt-8 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#1a1816]">
              © {year} {SITE.shortName}
            </div>
            <p className="mt-2 text-[14px] text-[#6b635a]">{SITE.subtitle}</p>
            <p className="mt-1 text-[13px] text-[#6f675e]">
              Built in Hyderabad, India with curiosity and code.
            </p>
          </div>

          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              NAVIGATION
            </div>
            <ul className="space-y-2 text-[14px] text-[#6b635a]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#1a1816]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              SELECTED WORK
            </div>
            <ul className="space-y-2 text-[14px] text-[#6b635a]">
              {FEATURED_PROJECTS.slice(0, 5).map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors hover:text-[#1a1816]"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              CONNECT
            </div>
            <ul className="space-y-2 text-[14px] text-[#6b635a]">
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#1a1816]"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#1a1816]"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#1a1816]"
                >
                  Instagram ↗
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="transition-colors hover:text-[#1a1816]"
                >
                  Email ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
