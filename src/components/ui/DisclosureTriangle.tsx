"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

interface DisclosureTriangleProps {
  label: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function DisclosureTriangle({
  label,
  defaultOpen = false,
  children,
}: DisclosureTriangleProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-[#e1dacb]">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 py-3.5 text-left font-mono text-[12px] uppercase tracking-[0.06em] text-[#1a1816] transition-colors hover:text-[#7a3318]"
      >
        <ChevronRight
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
            open ? "rotate-90 text-[#a44224]" : "text-[#6b635a]"
          }`}
        />
        <span>{label}</span>
      </button>
      {open && <div className="pb-6 pt-2">{children}</div>}
    </div>
  );
}
