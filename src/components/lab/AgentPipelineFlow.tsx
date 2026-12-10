"use client";

import { useState } from "react";
import type { ExperimentStep } from "@/data/experiments";

interface AgentPipelineFlowProps {
  steps: ExperimentStep[];
}

export function AgentPipelineFlow({ steps }: AgentPipelineFlowProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!steps.length) return null;

  return (
    <div className="border border-[#d6cebd] bg-[#f5f1ea] p-5">
      <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6f675e]">
        INTERACTIVE ARCHITECTURE WALKTHROUGH
      </div>

      <div className="flex flex-wrap gap-1.5">
        {steps.map((s, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                active
                  ? "border-[#a44224] bg-[#1a1816] text-[#f5f1ea]"
                  : "border-[#e1dacb] bg-[#efeae0]/50 text-[#6b635a] hover:bg-[#e7e2d8] hover:text-[#1a1816]"
              }`}
            >
              {s.step}. {s.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 border-t border-[#e1dacb] pt-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#7a3318]">
          STAGE {steps[activeIdx].step} · {steps[activeIdx].label}
        </div>
        <p className="mt-2 text-[15px] leading-[1.6] text-[#1a1816]">
          {steps[activeIdx].detail}
        </p>
      </div>
    </div>
  );
}
