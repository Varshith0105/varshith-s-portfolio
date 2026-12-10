import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { EXPERIMENTS } from "@/data/experiments";
import { AgentPipelineFlow } from "@/components/lab/AgentPipelineFlow";

export function generateStaticParams() {
  return EXPERIMENTS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exp = EXPERIMENTS.find((e) => e.slug === slug);
  if (!exp) return { title: "Experiment Not Found" };
  return {
    title: exp.title,
    description: exp.objective,
  };
}

export default async function ExperimentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = EXPERIMENTS.find((e) => e.slug === slug);
  if (!exp) notFound();

  return (
    <article className="py-16 lg:py-24">
      <div className="editorial-container max-w-[980px]">
        <Link
          href="/lab"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] hover:text-[#1a1816]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Lab
        </Link>

        <div className="mt-8 border-b border-[#e1dacb] pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em]">
            <span className="border border-[#a44224] px-2 py-0.5 text-[#7a3318]">
              {exp.status}
            </span>
            <span className="text-[#6b635a]">{exp.domain}</span>
          </div>

          <h1 className="mt-4 text-[36px] font-medium leading-[1.08] tracking-[-0.025em] text-[#1a1816] sm:text-[46px]">
            {exp.title}
          </h1>
          <p className="mt-4 text-[18px] leading-[1.6] text-[#6b635a]">
            {exp.objective}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {exp.githubUrl && (
              <a
                href={exp.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] items-center gap-1.5 bg-[#1a1816] px-4 text-[13px] font-medium text-[#f5f1ea] hover:bg-[#2f2b27]"
              >
                GitHub Repository <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {exp.liveUrl && (
              <a
                href={exp.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[40px] items-center gap-1.5 border border-[#a44224] px-4 text-[13px] font-medium text-[#7a3318] hover:bg-[#efeae0]"
              >
                Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="mt-10 space-y-8">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              PROBLEM
            </h2>
            <p className="mt-2 text-[16px] leading-[1.7] text-[#1a1816]">
              {exp.problem}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              TECHNICAL APPROACH
            </h2>
            <p className="mt-2 text-[16px] leading-[1.7] text-[#1a1816]">
              {exp.approach}
            </p>
          </div>

          {exp.pipelineSteps && (
            <div>
              <AgentPipelineFlow steps={exp.pipelineSteps} />
            </div>
          )}

          <div className="border-l-2 border-[#a44224] bg-[#efeae0]/50 p-5">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#7a3318]">
              LESSONS LEARNED
            </h2>
            <p className="mt-2 text-[16px] leading-[1.65] text-[#1a1816]">
              {exp.lessons}
            </p>
          </div>

          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              TOOLS &amp; STACK
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-[#e1dacb] bg-[#efeae0]/50 px-3 py-1 font-mono text-[11px] text-[#1a1816]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
