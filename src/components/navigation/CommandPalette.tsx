"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, CornerDownLeft, FileDown } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { EXPERIMENTS } from "@/data/experiments";
import { LIFE_ENTRIES } from "@/data/life";

interface CommandItem {
  id: string;
  group: "NAVIGATION" | "DOCUMENTS & LINKS" | "WORK" | "LAB" | "LIFE";
  label: string;
  subtitle?: string;
  href: string;
  external?: boolean;
  download?: boolean;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const allItems = useMemo<CommandItem[]>(() => {
    const navItems: CommandItem[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.href}`,
      group: "NAVIGATION",
      label:
        item.label === "Home"
          ? "Go to Home"
          : item.label === "Work"
            ? "Open Work"
            : item.label === "Lab"
              ? "Open Lab"
              : item.label === "Writing"
                ? "Read Writing"
                : item.label === "Life"
                  ? "Explore Life"
                  : "Contact Varshith",
      subtitle: item.description,
      href: item.href,
    }));

    const links: CommandItem[] = [
      {
        id: "doc-resume-download",
        group: "DOCUMENTS & LINKS",
        label: "Download Resume (PDF)",
        subtitle: "Varshith_Julakanti_Resume.pdf",
        href: SITE.resumePath,
        download: true,
      },
      {
        id: "doc-resume-view",
        group: "DOCUMENTS & LINKS",
        label: "View Resume in New Tab",
        subtitle: "Opens PDF resume directly",
        href: SITE.resumePath,
        external: true,
      },
      {
        id: "link-github",
        group: "DOCUMENTS & LINKS",
        label: "Open GitHub",
        subtitle: "github.com/Varshith0105",
        href: SITE.github,
        external: true,
      },
      {
        id: "link-linkedin",
        group: "DOCUMENTS & LINKS",
        label: "Open LinkedIn",
        subtitle: "linkedin.com/in/varshith-j",
        href: SITE.linkedin,
        external: true,
      },
      {
        id: "link-instagram",
        group: "DOCUMENTS & LINKS",
        label: "Open Instagram",
        subtitle: "@_.varshith_.7",
        href: SITE.instagram,
        external: true,
      },
      {
        id: "link-email",
        group: "DOCUMENTS & LINKS",
        label: "Email Varshith",
        subtitle: SITE.email,
        href: `mailto:${SITE.email}`,
        external: true,
      },
    ];

    const workItems: CommandItem[] = PROJECTS.slice(0, 6).map((p) => ({
      id: `work-${p.slug}`,
      group: "WORK",
      label: p.name,
      subtitle: p.tagline,
      href: `/work/${p.slug}`,
    }));

    const labItems: CommandItem[] = EXPERIMENTS.slice(0, 4).map((e) => ({
      id: `lab-${e.slug}`,
      group: "LAB",
      label: e.title,
      subtitle: e.domain,
      href: `/lab/${e.slug}`,
    }));

    const lifeItems: CommandItem[] = LIFE_ENTRIES.slice(0, 4).map((l) => ({
      id: `life-${l.slug}`,
      group: "LIFE",
      label: l.title,
      subtitle: l.subtitle,
      href: `/life/${l.slug}`,
    }));

    return [...navItems, ...links, ...workItems, ...labItems, ...lifeItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  const grouped = useMemo(() => {
    const groups: Record<string, CommandItem[]> = {};
    for (const item of filtered) {
      if (!groups[item.group]) groups[item.group] = [];
      groups[item.group].push(item);
    }
    return groups;
  }, [filtered]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const executeItem = (item: CommandItem) => {
    onClose();
    if (item.download) {
      const a = document.createElement("a");
      a.href = item.href;
      a.download = "Varshith_Julakanti_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  };

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        executeItem(filtered[selectedIndex]);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!open) return null;

  let flatIndex = -1;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-[#1a1816]/50 px-4 pt-[14vh] backdrop-blur-[4px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-[600px] border border-[#e1dacb] bg-[#f5f1ea] text-[#1a1816]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#e1dacb] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#6b635a]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, projects, resume, experiments, or links..."
            className="w-full bg-transparent text-[14px] text-[#1a1816] placeholder:text-[#6f675e] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="border border-[#e1dacb] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a] hover:bg-[#e7e2d8]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-3 py-8 text-center font-mono text-[12px] text-[#6b635a]">
              No matching commands found.
            </div>
          ) : (
            Object.entries(grouped).map(([groupName, items]) => (
              <div key={groupName} className="mb-3 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#6f675e]">
                  {groupName}
                </div>
                {items.map((item) => {
                  flatIndex += 1;
                  const idx = flatIndex;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => executeItem(item)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors ${
                        active ? "bg-[#e7e2d8]" : "bg-transparent"
                      }`}
                    >
                      <div className="min-w-0 pr-4">
                        <div className="truncate text-[14px] font-medium text-[#1a1816]">
                          {item.label}
                        </div>
                        {item.subtitle && (
                          <div className="truncate text-[12px] text-[#6b635a]">
                            {item.subtitle}
                          </div>
                        )}
                      </div>
                      <span className="shrink-0 text-[#6b635a]">
                        {item.download ? (
                          <FileDown className="h-3.5 w-3.5" />
                        ) : item.external ? (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        ) : active ? (
                          <CornerDownLeft className="h-3.5 w-3.5" />
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e1dacb] bg-[#efeae0] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>Ctrl/⌘K to toggle</span>
        </div>
      </div>
    </div>
  );
}
