"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/projects";

const CATEGORIES: ProjectCategory[] = [
  "Case studies",
  "All projects",
  "AI & Agents",
  "Machine Learning",
  "Generative AI",
  "Engineering",
  "Open Source & Contributions",
];

export function WorkProjectsFilter() {
  const [selected, setSelected] = useState<ProjectCategory>("All projects");

  const filtered = PROJECTS.filter((project) => {
    if (selected === "Case studies") return project.isCaseStudy;
    if (selected === "All projects") return true;
    return project.category === selected;
  });

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-10 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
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

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="flex flex-col justify-between border border-[#e1dacb] bg-[#f5f1ea] p-6 transition-colors hover:border-[#d6cebd] hover:bg-[#efeae0]/45"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em]">
                <span className="text-[#7a3318]">{project.category}</span>
                <span className="text-[#6f675e]">
                  {project.visibility ? `${project.visibility} · ` : ""}
                  {project.year}
                </span>
              </div>

              <Link
                href={`/work/${project.slug}`}
                className="mt-3 block text-[22px] font-medium leading-[1.2] tracking-[-0.015em] text-[#1a1816] hover:text-[#7a3318]"
              >
                {project.name}
              </Link>

              <p className="mt-1 text-[13px] font-medium text-[#6b635a]">
                {project.tagline}
              </p>

              <p className="mt-3 text-[14px] leading-[1.6] text-[#6b635a]">
                {project.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#e1dacb] bg-[#efeae0]/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#6b635a]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#e1dacb] pt-4">
              <Link
                href={`/work/${project.slug}`}
                className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#1a1816] hover:text-[#7a3318]"
              >
                {project.isCaseStudy ? "Read case study →" : "View details →"}
              </Link>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a] hover:text-[#1a1816]"
              >
                GitHub <ArrowUpRight className="h-3 w-3" />
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#a44224] hover:text-[#7a3318]"
                >
                  Live demo <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
