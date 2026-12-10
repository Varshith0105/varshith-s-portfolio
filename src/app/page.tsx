import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { Reveal } from "@/components/ui/Reveal";
import { FEATURED_PROJECTS } from "@/data/projects";
import { CORE_PILLARS } from "@/data/experience";
import { EXPERIMENTS, LAB_INTERESTS } from "@/data/experiments";
import { LIFE_ENTRIES } from "@/data/life";
import { PUBLISHED_ARTICLES } from "@/data/writing";
import { SITE } from "@/data/site";

export default function HomePage() {
  const featuredLab = EXPERIMENTS.slice(0, 4);

  return (
    <div>
      {/* Section 1 & 2: Hero */}
      <HeroSection />

      {/* Section 3 & 4: Good ideas. Real systems. + Featured Projects */}
      <section className="border-t border-[#e1dacb] py-16 lg:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                  SELECTED WORK &amp; SYSTEMS
                </div>
                <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1a1816] lg:text-[44px]">
                  Good ideas. Real systems.
                </h2>
                <p className="mt-4 max-w-[650px] text-[16px] leading-[1.65] text-[#6b635a]">
                  I enjoy turning complex ideas into practical intelligent
                  systems, combining machine learning, software engineering and
                  autonomous AI agents.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href={SITE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#6b635a] transition-colors hover:text-[#1a1816]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Resume PDF ↗
                </a>
                <Link
                  href="/work"
                  className="inline-flex shrink-0 items-center font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] border-b border-[#1a1816] pb-1 transition-colors hover:text-[#7a3318] hover:border-[#7a3318]"
                >
                  View all work →
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Four Pillar Highlights */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <div className="h-full border border-[#e1dacb] bg-[#efeae0]/55 p-5 transition-colors hover:border-[#d6cebd]">
                  <h3 className="text-[16px] font-medium text-[#1a1816]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#6b635a]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Two Verified Background Cards (Education + Certifications & Leadership) */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="h-full border border-[#e1dacb] bg-[#f5f1ea] p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f675e]">
                  <span>EDUCATION · VIT-AP</span>
                  <span>SEP 2023 – MAY 2027</span>
                </div>
                <h3 className="mt-3 text-[20px] font-medium text-[#1a1816]">
                  B.Tech CSE (Artificial Intelligence &amp; Machine Learning)
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#6b635a]">
                  Undergraduate studies at Vellore Institute Of Technology – AP
                  in Computer Science (AI &amp; ML), alongside leadership roles
                  in IEI, GeeksforGeeks, and Photon Club, plus Adobe Hackathon
                  and Amazon Summer School.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full border border-[#e1dacb] bg-[#f5f1ea] p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6f675e]">
                  <span>CREDENTIALS · SIMULATIONS</span>
                  <span>6 VERIFIED</span>
                </div>
                <h3 className="mt-3 text-[20px] font-medium text-[#1a1816]">
                  AWS, ServiceNow, Oracle GenAI &amp; Industry Simulations
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#6b635a]">
                  AWS Certified Solutions Architect – Associate, ServiceNow
                  Certified System Administrator, Oracle OCI 2025 GenAI
                  Professional &amp; AI Foundations, plus JPMorgan SWE and TCS
                  GenAI Analytics simulations.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Featured Case Study Rows */}
          <div className="mt-14 border-t border-[#e1dacb]">
            {FEATURED_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.04}>
                <div className="group grid grid-cols-1 gap-4 border-b border-[#e1dacb] py-8 transition-colors hover:bg-[#efeae0]/45 lg:grid-cols-[1.1fr_0.8fr_1.6fr_auto] lg:items-center lg:gap-8 lg:px-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7a3318]">
                      {project.category} · {project.year}
                    </div>
                    <Link
                      href={`/work/${project.slug}`}
                      className="mt-1 block text-[22px] font-medium tracking-[-0.015em] text-[#1a1816] transition-colors group-hover:text-[#7a3318]"
                    >
                      {project.name}
                    </Link>
                  </div>

                  <div className="font-mono text-[12px] text-[#6b635a]">
                    {project.metricBadge}
                  </div>

                  <div>
                    <p className="text-[15px] leading-[1.6] text-[#6b635a]">
                      {project.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#e1dacb] bg-[#f5f1ea] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6b635a]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 lg:justify-end">
                    <Link
                      href={`/work/${project.slug}`}
                      className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#1a1816] transition-transform group-hover:translate-x-0.5 hover:text-[#7a3318]"
                    >
                      Case study →
                    </Link>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[12px] uppercase tracking-[0.06em] text-[#6b635a] hover:text-[#1a1816]"
                    >
                      GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[12px] uppercase tracking-[0.06em] text-[#a44224] hover:text-[#7a3318]"
                      >
                        Live <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Things I'm exploring (Lab Preview) */}
      <section className="border-t border-[#e1dacb] bg-[#efeae0] py-16 lg:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                  LAB · ONGOING EXPLORATIONS
                </div>
                <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1a1816] lg:text-[44px]">
                  Things I&apos;m exploring.
                </h2>
              </div>
              <Link
                href="/lab"
                className="inline-flex shrink-0 items-center font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] border-b border-[#1a1816] pb-1 transition-colors hover:text-[#7a3318] hover:border-[#7a3318]"
              >
                Open the lab →
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {LAB_INTERESTS.map((topic) => (
              <span
                key={topic}
                className="border border-[#d6cebd] bg-[#f5f1ea] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#1a1816]"
              >
                {topic}
              </span>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
            {featuredLab.map((exp, idx) => (
              <Reveal key={exp.slug} delay={idx * 0.05}>
                <Link
                  href={`/lab/${exp.slug}`}
                  className="group block h-full border border-[#e1dacb] bg-[#f5f1ea] p-6 transition-colors hover:border-[#d6cebd] hover:bg-[#f5f1ea]/80"
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.1em]">
                    <span className="text-[#7a3318]">{exp.domain}</span>
                    <span className="border border-[#e1dacb] px-2 py-0.5 text-[#6b635a]">
                      {exp.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[21px] font-medium leading-[1.3] text-[#1a1816] group-hover:text-[#7a3318]">
                    {exp.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-[#6b635a]">
                    {exp.objective}
                  </p>
                  <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816] transition-transform duration-200 group-hover:translate-x-1">
                    Inspect experiment →
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: A few things outside engineering (Life Preview) */}
      <section className="border-t border-[#e1dacb] py-16 lg:py-24">
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                  LIFE · OUTSIDE ENGINEERING
                </div>
                <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1a1816] lg:text-[44px]">
                  A few things outside engineering.
                </h2>
              </div>
              <Link
                href="/life"
                className="inline-flex shrink-0 items-center font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] border-b border-[#1a1816] pb-1 transition-colors hover:text-[#7a3318] hover:border-[#7a3318]"
              >
                Explore life →
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LIFE_ENTRIES.slice(0, 4).map((item, idx) => (
              <Reveal key={item.slug} delay={idx * 0.05}>
                <Link
                  href={`/life/${item.slug}`}
                  className="group flex h-full flex-col justify-between border border-[#e1dacb] bg-[#efeae0]/60 transition-colors hover:bg-[#efeae0]"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#e1dacb]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover object-[50%_25%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-5">
                      <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7a3318]">
                        {item.category}
                      </div>
                      <h3 className="mt-2 font-serif text-[25px] leading-[1.18] text-[#1a1816] group-hover:text-[#7a3318]">
                        {item.title.split(" — ")[0]}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.6] text-[#6b635a]">
                        {item.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]">
                    Read story →
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Recent Writing */}
      <section className="border-t border-[#e1dacb] py-16 lg:py-20">
        <div className="editorial-container">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                WRITING · NOTES &amp; KNOWLEDGE
              </div>
              <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1a1816] lg:text-[44px]">
                Recent writing.
              </h2>
            </div>
            <Link
              href="/writing"
              className="inline-flex shrink-0 items-center font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] border-b border-[#1a1816] pb-1 transition-colors hover:text-[#7a3318] hover:border-[#7a3318]"
            >
              View all writing →
            </Link>
          </div>

          {PUBLISHED_ARTICLES.length === 0 ? (
            <div className="mt-10 border border-[#e1dacb] bg-[#efeae0]/50 p-8">
              <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7a3318]">
                PUBLISHING PIPELINE
              </div>
              <p className="mt-2 max-w-[650px] text-[16px] leading-[1.65] text-[#6b635a]">
                No articles have been published yet. Technical notes on
                LangGraph orchestration, multi-agent evaluation, and applied ML
                are currently being drafted.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {PUBLISHED_ARTICLES.slice(0, 2).map((article) => (
                <Link
                  key={article.slug}
                  href={`/writing/${article.slug}`}
                  className="border border-[#e1dacb] p-6 hover:bg-[#efeae0]/50"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a]">
                    {article.category} · {article.date} · {article.readingTime}
                  </div>
                  <h3 className="mt-2 font-serif text-[28px] leading-[1.2] text-[#1a1816]">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#6b635a]">
                    {article.description}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
