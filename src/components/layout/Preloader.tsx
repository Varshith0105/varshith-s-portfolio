"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE } from "@/data/site";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const alreadySeen = sessionStorage.getItem("vj_preloader_seen");
    if (alreadySeen) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";

    const duration = 1350;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic curve from 0 to 100
      const eased = 1 - Math.pow(1 - t, 3);
      const nextValue = Math.round(eased * 100);
      setProgress(nextValue);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("vj_preloader_seen", "1");
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "";
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#f5f1ea] px-6 py-8 text-[#1a1816] sm:px-12 sm:py-12"
          aria-live="polite"
          aria-label={`Loading portfolio ${progress} percent`}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-[#6b635a]">
            <span>{SITE.shortName}</span>
            <span>{SITE.subtitle}</span>
          </div>

          {/* Center Counter + Progress Hairline */}
          <div className="mx-auto w-full max-w-[540px]">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#7a3318]">
                INITIALIZING SYSTEM
              </span>
              <span className="font-mono text-[56px] font-medium leading-none tracking-[-0.04em] text-[#1a1816] sm:text-[76px]">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>

            <div className="mt-5 h-[2px] w-full bg-[#e1dacb]">
              <div
                className="h-full bg-[#1a1816] transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
            <span>AI ENGINEER · GENERATIVE AI · AGENTIC AI</span>
            <span>INDIA</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
