"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrainCircuit, Compass, Laptop, Sparkles } from "lucide-react";
import { SITE } from "@/data/site";

const HERO_MODES = [
  {
    word: "AI Engineer.",
    icon: Sparkles,
    caption:
      "Engineering end-to-end Machine Learning, Generative AI, and Agentic AI systems.",
  },
  {
    word: "Builder.",
    icon: Laptop,
    caption:
      "Shipping multi-agent architectures from FastAPI backends to Next.js.",
  },
  {
    word: "Thinker.",
    icon: BrainCircuit,
    caption:
      "Designing applied ML, computer vision, and reasoning-driven pipelines.",
  },
  {
    word: "Explorer.",
    icon: Compass,
    caption:
      "Experimenting with LangGraph, local LLMs, and reinforcement learning.",
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Left Column */}
          <div className="order-2 lg:order-1">
            {/* Staggered Line-by-Line Sliding Interactive Headline */}
            <h1 className="flex flex-col items-start text-[46px] font-medium leading-[1.06] tracking-[-0.04em] sm:text-[62px] lg:text-[74px]">
              {HERO_MODES.map((mode, idx) => {
                const isActive = idx === activeIndex;
                const Icon = mode.icon;
                return (
                  <motion.button
                    key={mode.word}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.48,
                      delay: 0.06 + idx * 0.08,
                      ease,
                    }}
                    className={`relative flex items-center text-left transition-colors duration-200 ${
                      isActive ? "text-[#a44224]" : "text-[#1a1816]"
                    }`}
                  >
                    {/* Left Symbol Slot — renders cleanly only when active */}
                    <span
                      className="inline-flex w-0 items-center justify-start overflow-visible"
                      aria-hidden="true"
                    >
                      {isActive && (
                        <motion.span
                          key={`icon-${mode.word}`}
                          initial={
                            prefersReduced
                              ? false
                              : { opacity: 0, x: -8, scale: 0.85 }
                          }
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{ duration: 0.22, ease }}
                          className="inline-flex items-center text-[#a44224]"
                        >
                          <Icon className="h-7 w-7 stroke-[1.6] sm:h-9 sm:w-9 lg:h-10 lg:w-10" />
                        </motion.span>
                      )}
                    </span>

                    {/* Sliding Word */}
                    <motion.span
                      animate={
                        prefersReduced
                          ? undefined
                          : { x: isActive ? 48 : 0 }
                      }
                      transition={{ duration: 0.24, ease }}
                      className="inline-block"
                    >
                      {mode.word}
                    </motion.span>
                  </motion.button>
                );
              })}
            </h1>

            {/* Dynamic Mode Caption */}
            <div className="mt-4 min-h-[24px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeIndex}
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease }}
                  className="font-mono text-[12px] text-[#7a3318]"
                >
                  {HERO_MODES[activeIndex].caption}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.36, ease }}
              className="mt-6 max-w-[560px] text-[17px] leading-[1.65] text-[#6b635a]"
            >
              I&apos;m Varshith. I bring Artificial Intelligence, Generative AI
              and engineering together to build things that solve real-world
              problems.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.44, ease }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex h-[44px] items-center bg-[#1a1816] px-5 text-[13px] font-medium text-[#f5f1ea] transition-colors hover:bg-[#2f2b27]"
              >
                <span>Let&apos;s build something</span>
                <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="/work"
                className="group inline-flex h-[44px] items-center border border-[#d6cebd] bg-transparent px-5 text-[13px] font-medium text-[#1a1816] transition-colors hover:bg-[#e7e2d8]"
              >
                <span>Explore my work</span>
                <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.54, ease }}
              className="mt-7 flex items-center gap-2.5 border-t border-[#e1dacb] pt-5"
            >
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#a44224]"
                aria-hidden="true"
              />
              <p className="text-[13px] leading-[1.5] text-[#6b635a]">
                {SITE.availability}
              </p>
            </motion.div>
          </div>

          {/* Right Column: Graphite Portrait Sketch */}
          <motion.div
            initial={
              prefersReduced ? false : { opacity: 0, y: 18, scale: 0.975 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18, ease }}
            className="order-1 flex justify-center lg:order-2 lg:justify-end"
          >
            <div className="relative w-full max-w-[440px] lg:max-w-[540px]">
              <Image
                src={SITE.portraitPath}
                alt="Hand-drawn black-and-white graphite portrait illustration of Varshith Julakanti"
                width={1080}
                height={960}
                priority
                className="h-auto w-full object-contain mix-blend-multiply select-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
