"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { NAV_ITEMS, SITE } from "@/data/site";
import { CommandPalette } from "@/components/navigation/CommandPalette";

function formatISTTime(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function Header() {
  const pathname = usePathname();
  const [istTime, setIstTime] = useState<string>("--:--");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setIstTime(formatISTTime(new Date()));
    const interval = setInterval(() => {
      setIstTime(formatISTTime(new Date()));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e1dacb]/70 bg-[#f5f1ea]/95 backdrop-blur-[2px] transition-colors duration-200">
        <div className="editorial-container flex h-[65px] items-center justify-between gap-4">
          {/* Left: Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-[10px] group"
            aria-label="Varshith Julakanti Home"
          >
            <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[#e1dacb] bg-[#f5f1ea]">
              <Image
                src={SITE.avatarPath}
                alt="Varshith Julakanti portrait"
                fill
                sizes="32px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#1a1816] uppercase">
                {SITE.shortName}
              </span>
              <span className="mt-[3px] font-mono text-[10px] tracking-[0.08em] text-[#6b635a] uppercase hidden sm:block">
                {SITE.subtitle}
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5"
            aria-label="Main navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-[14px] py-[8px] text-[14px] transition-colors ${
                    active
                      ? "font-semibold text-[#7a3318]"
                      : "font-normal text-[#6b635a] hover:text-[#1a1816]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: IST Clock + Cmd+K + CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a]">
              {SITE.location} · {istTime} IST
            </span>

            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Search (Ctrl+K or Cmd+K)"
              className="flex h-[34px] items-center gap-1.5 border border-[#e1dacb] bg-[#f5f1ea] px-2.5 font-mono text-[11px] text-[#6b635a] transition-colors hover:border-[#d6cebd] hover:bg-[#e7e2d8] hover:text-[#1a1816]"
            >
              <Search className="h-3.5 w-3.5" />
              <span>⌘K</span>
            </button>

            <Link
              href="/contact"
              className="inline-flex h-[42px] items-center bg-[#1a1816] px-4 text-[13px] font-medium text-[#f5f1ea] transition-colors hover:bg-[#2f2b27]"
            >
              Get in touch →
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command palette"
              className="flex h-9 w-9 items-center justify-center border border-[#e1dacb] text-[#6b635a] hover:bg-[#e7e2d8] hover:text-[#1a1816]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center border border-[#e1dacb] text-[#1a1816] hover:bg-[#e7e2d8]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#e1dacb] bg-[#f5f1ea] lg:hidden">
            <nav
              className="editorial-container flex flex-col py-4"
              aria-label="Mobile navigation"
            >
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`border-b border-[#e1dacb] py-3.5 text-[15px] ${
                      active
                        ? "font-semibold text-[#7a3318]"
                        : "font-normal text-[#6b635a]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="mt-4 flex items-center justify-between pt-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6b635a]">
                  {SITE.location} · {istTime} IST
                </span>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center bg-[#1a1816] px-4 text-[13px] font-medium text-[#f5f1ea]"
                >
                  Get in touch →
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}
