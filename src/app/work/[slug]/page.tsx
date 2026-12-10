import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="py-16 lg:py-24">
      <div className="editorial-container">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] transition-colors hover:text-[#1a1816]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Work
        </Link>

        {/* Header */}
        <div className="mt-8 border-b border-[#e1dacb] pb-12">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em]">
            <span className="text-[#7a3318]">{project.category}</span>
            <span className="text-[#6f675e]">·</span>
            <span className="text-[#6b635a]">{project.metricBadge}</span>
          </div>

          <h1 className="mt-4 text-[40px] font-medium leading-[1.05] tracking-[-0.03em] text-[#1a1816] sm:text-[52px] lg:text-[60px]">
            {project.name}
          </h1>
          <p className="mt-3 text-[20px] text-[#6b635a]">{project.tagline}</p>

          <p className="mt-6 max-w-[760px] text-[17px] leading-[1.7] text-[#1a1816]">
            {project.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[42px] items-center gap-1.5 bg-[#1a1816] px-5 text-[13px] font-medium text-[#f5f1ea] transition-colors hover:bg-[#2f2b27]"
              >
                View on GitHub <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[42px] items-center gap-1.5 border border-[#a44224] px-5 text-[13px] font-medium text-[#7a3318] transition-colors hover:bg-[#efeae0]"
              >
                Open Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Body Grid */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          {/* Left Metadata Sidebar */}
          <aside className="space-y-8">
            <div className="border border-[#e1dacb] bg-[#efeae0]/60 p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                KEY HIGHLIGHTS
              </div>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.6] text-[#1a1816]">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="font-mono text-[#a44224]">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#e1dacb] bg-[#f5f1ea] p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                TECHNOLOGY STACK
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#e1dacb] bg-[#efeae0]/50 px-2.5 py-1 font-mono text-[11px] text-[#1a1816]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          {/* Right Case Study Sections */}
          <div className="space-y-10">
            {project.caseStudySections.map((section) => (
              <section
                key={section.title}
                className="border-b border-[#e1dacb] pb-8 last:border-b-0"
              >
                <h2 className="text-[24px] font-medium tracking-[-0.015em] text-[#1a1816]">
                  {section.title}
                </h2>
                <p className="mt-3 text-[16px] leading-[1.7] text-[#6b635a]">
                  {section.content}
                </p>
                {section.bullets && (
                  <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.6] text-[#6b635a]">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="font-mono text-[#a44224]">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
