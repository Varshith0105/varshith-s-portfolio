import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERIMENTS, LAB_INTERESTS } from "@/data/experiments";
import { DisclosureTriangle } from "@/components/ui/DisclosureTriangle";
import { AgentPipelineFlow } from "@/components/lab/AgentPipelineFlow";

export const metadata: Metadata = {
  title: "Lab",
  description:
    "AI experiments, multi-agent systems, technical explorations, and engineering lessons by Varshith Julakanti.",
};

export default function LabPage() {
  const published = EXPERIMENTS.filter((e) => e.status === "Published");
  const active = EXPERIMENTS.filter((e) => e.status === "Active");
  const research = EXPERIMENTS.filter((e) => e.status === "Research");

  return (
    <div>
      {/* Section 1: Hero & Overview */}
      <section className="py-16 lg:py-20">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                LAB · EXPERIMENTS &amp; SYSTEMS
              </div>
              <h1 className="mt-4 text-[42px] font-medium leading-[1.03] tracking-[-0.035em] text-[#1a1816] sm:text-[52px] lg:text-[60px]">
                Ideas start here.
              </h1>
              <p className="mt-5 max-w-[620px] text-[18px] leading-[1.6] text-[#6b635a] lg:text-[20px]">
                This is where I experiment with AI, explore new technologies,
                test architectures and turn interesting ideas into working
                prototypes.
              </p>
            </div>

            {/* 3-Column Jump Nav with Real Counts */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#e1dacb] pt-6 lg:border-t-0 lg:pt-0">
              <a
                href="#published"
                className="border border-[#e1dacb] bg-[#efeae0]/50 p-4 transition-colors hover:bg-[#efeae0]"
              >
                <div className="font-mono text-[22px] font-medium text-[#1a1816]">
                  0{published.length}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a]">
                  Published Systems
                </div>
              </a>
              <a
                href="#active"
                className="border border-[#e1dacb] bg-[#efeae0]/50 p-4 transition-colors hover:bg-[#efeae0]"
              >
                <div className="font-mono text-[22px] font-medium text-[#1a1816]">
                  0{active.length}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a]">
                  Active Bench
                </div>
              </a>
              <a
                href="#research"
                className="border border-[#e1dacb] bg-[#efeae0]/50 p-4 transition-colors hover:bg-[#efeae0]"
              >
                <div className="font-mono text-[22px] font-medium text-[#1a1816]">
                  0{research.length}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a]">
                  Research Notes
                </div>
              </a>
            </div>
          </div>

          {/* Exploration Topics */}
          <div className="mt-10 flex flex-wrap gap-2 border-t border-[#e1dacb] pt-8">
            {LAB_INTERESTS.map((topic) => (
              <span
                key={topic}
                className="border border-[#e1dacb] bg-[#efeae0]/55 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#1a1816]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Published Systems on the Bench */}
      <section
        id="published"
        className="border-t border-[#e1dacb] bg-[#efeae0] py-20 lg:py-24"
      >
        <div className="editorial-container">
          <div className="mb-14">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              PUBLISHED EXPERIMENTS &amp; SYSTEMS
            </div>
            <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1a1816] lg:text-[44px]">
              Systems on the bench.
            </h2>
          </div>

          <div className="space-y-16">
            {published.map((exp) => (
              <article
                key={exp.slug}
                className="grid grid-cols-1 gap-8 border-t border-[#d6cebd] pt-10 lg:grid-cols-[300px_1fr] lg:gap-16"
              >
                {/* Left Metadata Column */}
                <div>
                  <div className="inline-block border border-[#a44224] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#7a3318]">
                    {exp.status}
                  </div>
                  <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a]">
                    {exp.domain}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#d6cebd] bg-[#f5f1ea] px-2 py-0.5 font-mono text-[10px] text-[#6b635a]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-4">
                    <Link
                      href={`/lab/${exp.slug}`}
                      className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816] hover:text-[#7a3318]"
                    >
                      Experiment page →
                    </Link>
                    {exp.githubUrl && (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] hover:text-[#1a1816]"
                      >
                        GitHub <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#a44224] hover:text-[#7a3318]"
                      >
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Content Column */}
                <div>
                  <h3 className="text-[28px] font-medium leading-[1.15] tracking-[-0.02em] text-[#1a1816] lg:text-[32px]">
                    {exp.title}
                  </h3>
                  <p className="mt-3 text-[16px] leading-[1.65] text-[#1a1816]">
                    {exp.objective}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6f675e]">
                        PROBLEM
                      </div>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#6b635a]">
                        {exp.problem}
                      </p>
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6f675e]">
                        TECHNICAL APPROACH
                      </div>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#6b635a]">
                        {exp.approach}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-l-2 border-[#a44224] pl-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7a3318]">
                      KEY LESSON
                    </div>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#1a1816]">
                      {exp.lessons}
                    </p>
                  </div>

                  {exp.pipelineSteps && (
                    <div className="mt-6">
                      <DisclosureTriangle label="Open pipeline walkthrough +">
                        <AgentPipelineFlow steps={exp.pipelineSteps} />
                      </DisclosureTriangle>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Active Experiments & Research */}
      <section id="active" className="border-t border-[#e1dacb] py-20 lg:py-24">
        <div className="editorial-container">
          <div className="mb-12">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              ACTIVE &amp; RESEARCH BENCH
            </div>
            <h2 className="mt-3 text-[34px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1a1816] lg:text-[44px]">
              Ongoing explorations.
            </h2>
          </div>

          <div
            id="research"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {[...active, ...research].map((exp) => (
              <Link
                key={exp.slug}
                href={`/lab/${exp.slug}`}
                className="group flex flex-col justify-between border border-[#e1dacb] bg-[#f5f1ea] p-6 transition-colors hover:bg-[#efeae0]/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                    <span className="text-[#7a3318]">{exp.domain}</span>
                    <span className="border border-[#e1dacb] px-2 py-0.5 text-[#6b635a]">
                      {exp.status}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[20px] font-medium leading-[1.25] text-[#1a1816] group-hover:text-[#7a3318]">
                    {exp.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#6b635a]">
                    {exp.objective}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#e1dacb] pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816]">
                  Read lab notes →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
