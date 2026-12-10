import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileDown, Eye } from "lucide-react";
import {
  CAREER_CHAPTERS,
  CERTIFICATIONS,
  CORE_PILLARS,
  SKILL_GROUPS,
} from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { SITE } from "@/data/site";
import { DisclosureTriangle } from "@/components/ui/DisclosureTriangle";
import { WorkProjectsFilter } from "@/components/work/WorkProjectsFilter";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Education, certifications, technical skills, and all AI/ML & full-stack GitHub projects by Varshith Julakanti.",
};

export default function WorkPage() {
  const caseStudyCount = PROJECTS.filter((p) => p.isCaseStudy).length;

  return (
    <div>
      {/* Section 1: Hero */}
      <section className="py-16 lg:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                WORK · BACKGROUND, CERTIFICATIONS &amp; CASE STUDIES
              </div>
              <h1 className="mt-4 text-[42px] font-medium leading-[1.03] tracking-[-0.035em] text-[#1a1816] sm:text-[52px] lg:text-[60px]">
                Building intelligence.
                <br />
                Engineering real-world solutions.
              </h1>
              <p className="mt-5 max-w-[600px] text-[18px] leading-[1.6] text-[#6b635a] lg:text-[20px]">
                I work across artificial intelligence, machine learning and
                software engineering to transform complex problems into
                practical systems.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex h-[44px] items-center bg-[#1a1816] px-5 text-[13px] font-medium text-[#f5f1ea] transition-colors hover:bg-[#2f2b27]"
                >
                  <span>Discuss an AI role</span>
                  <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[44px] items-center gap-1.5 border border-[#d6cebd] px-5 text-[13px] font-medium text-[#1a1816] transition-colors hover:bg-[#e7e2d8]"
                >
                  GitHub Profile <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex h-[44px] items-center border border-[#d6cebd] px-5 text-[13px] font-medium text-[#1a1816] transition-colors hover:bg-[#e7e2d8]"
                >
                  All projects ↓
                </a>
              </div>
            </div>

            {/* Right: 4 Pillars + Verified Highlights */}
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3">
                {CORE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border border-[#e1dacb] bg-[#efeae0]/55 p-4"
                  >
                    <div className="text-[14px] font-medium text-[#1a1816]">
                      {pillar.title}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-6 border-t border-[#e1dacb] pt-6">
                <div>
                  <div className="text-[28px] font-medium tracking-[-0.02em] text-[#1a1816]">
                    {PROJECTS.length}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a]">
                    GitHub Projects
                  </div>
                </div>
                <div>
                  <div className="text-[28px] font-medium tracking-[-0.02em] text-[#1a1816]">
                    {caseStudyCount}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a]">
                    Deep Case Studies
                  </div>
                </div>
                <div>
                  <div className="text-[28px] font-medium tracking-[-0.02em] text-[#1a1816]">
                    {CERTIFICATIONS.length}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a]">
                    Certifications
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Education, Leadership, Simulations & Certifications Timeline */}
      <section
        id="career"
        className="border-t border-[#e1dacb] bg-[#efeae0] py-20 lg:py-24"
      >
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[320px_1fr] lg:gap-16">
            {/* Sticky Left Sidebar */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                JOURNEY &amp; CREDENTIALS
              </div>
              <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1a1816] lg:text-[44px]">
                Background &amp; milestones.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#6b635a]">
                University education, technical leadership, national hackathons,
                industry simulations, and verified cloud &amp; AI certifications.
              </p>

              <nav className="mt-8 hidden space-y-2 border-t border-[#d6cebd] pt-6 lg:block">
                {CAREER_CHAPTERS.map((chapter) => (
                  <a
                    key={chapter.id}
                    href={`#${chapter.id}`}
                    className="flex items-center gap-3 py-1.5 font-mono text-[12px] text-[#6b635a] transition-colors hover:text-[#7a3318]"
                  >
                    <span className="text-[#7a3318]">{chapter.number}</span>
                    <span>{chapter.organisation}</span>
                  </a>
                ))}
              </nav>
            </div>

            {/* Right Column: Chapters */}
            <div className="space-y-14">
              {CAREER_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.id}
                  id={chapter.id}
                  className="scroll-mt-24 border-t border-[#d6cebd] pt-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em]">
                    <span className="text-[#7a3318]">
                      {chapter.number} · {chapter.type}
                    </span>
                    <span className="text-[#6b635a]">
                      {chapter.period} · {chapter.location}
                    </span>
                  </div>

                  <h3 className="mt-3 text-[28px] font-medium leading-[1.2] tracking-[-0.015em] text-[#1a1816] lg:text-[34px]">
                    {chapter.title}
                  </h3>
                  <div className="mt-1 text-[16px] font-medium text-[#6b635a]">
                    {chapter.organisation}
                  </div>

                  <p className="mt-4 max-w-[680px] text-[16px] leading-[1.65] text-[#6b635a]">
                    {chapter.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {chapter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#d6cebd] bg-[#f5f1ea] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6b635a]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <DisclosureTriangle
                      label={`Details & focus areas · ${chapter.details.length} items`}
                      defaultOpen={chapter.id === "vit-ap" || chapter.id === "certifications"}
                    >
                      <ul className="space-y-2.5 text-[15px] leading-[1.6] text-[#6b635a]">
                        {chapter.details.map((detail) => (
                          <li key={detail} className="flex gap-3">
                            <span className="font-mono text-[#a44224]">—</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </DisclosureTriangle>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Verified Certifications */}
      <section id="certifications" className="border-t border-[#e1dacb] py-16 lg:py-20">
        <div className="editorial-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                VERIFIED CREDENTIALS
              </div>
              <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1a1816] lg:text-[40px]">
                Certifications &amp; simulations.
              </h2>
            </div>
            <a
              href={SITE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7a3318] border-b border-[#7a3318] pb-1 w-fit"
            >
              Verify in Resume PDF ↗
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                className="border border-[#e1dacb] bg-[#efeae0]/45 p-6"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7a3318]">
                  {cert.category}
                </div>
                <h3 className="mt-2.5 text-[18px] font-medium leading-[1.35] text-[#1a1816]">
                  {cert.title}
                </h3>
                <div className="mt-2 font-mono text-[12px] text-[#6b635a]">
                  {cert.issuer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: All GitHub Projects & Case Studies */}
      <section id="projects" className="border-t border-[#e1dacb] py-20 lg:py-24">
        <div className="editorial-container">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                GITHUB REPOSITORIES &amp; CASE STUDIES
              </div>
              <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1a1816] lg:text-[44px]">
                Systems &amp; builds.
              </h2>
            </div>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] uppercase tracking-[0.08em] text-[#1a1816] border-b border-[#1a1816] pb-1 w-fit hover:text-[#7a3318] hover:border-[#7a3318]"
            >
              github.com/Varshith0105 <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <WorkProjectsFilter />
        </div>
      </section>

      {/* Section 5: Technical Skills */}
      <section
        id="skills"
        className="border-t border-[#e1dacb] bg-[#efeae0] py-20 lg:py-24"
      >
        <div className="editorial-container">
          <div className="mb-12">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              CAPABILITIES
            </div>
            <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1a1816] lg:text-[44px]">
              Technical stack.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="border border-[#d6cebd] bg-[#f5f1ea] p-6"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#7a3318]">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-[#e1dacb] bg-[#efeae0]/50 px-2.5 py-1 text-[13px] text-[#1a1816]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Dedicated Resume Section */}
      <section id="resume" className="border-t border-[#e1dacb] py-16 lg:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 border border-[#e1dacb] bg-[#efeae0]/55 p-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:p-12">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#7a3318]">
                CURRICULUM VITAE · PDF
              </div>
              <h2 className="mt-3 text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-[#1a1816] lg:text-[38px]">
                Interested in my experience?
              </h2>
              <p className="mt-3 max-w-[580px] text-[16px] leading-[1.65] text-[#6b635a]">
                Explore my technical background, projects, education and
                professional journey.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={SITE.resumePath}
                download="Varshith_Julakanti_Resume.pdf"
                className="inline-flex h-[44px] items-center gap-2 bg-[#1a1816] px-5 text-[13px] font-medium text-[#f5f1ea] transition-colors hover:bg-[#2f2b27]"
              >
                <FileDown className="h-4 w-4" />
                Download Resume →
              </a>
              <a
                href={SITE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[44px] items-center gap-2 border border-[#d6cebd] bg-[#f5f1ea] px-5 text-[13px] font-medium text-[#1a1816] transition-colors hover:bg-[#e7e2d8]"
              >
                <Eye className="h-4 w-4" />
                View Resume →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
