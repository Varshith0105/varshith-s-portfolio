import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Varshith Julakanti via email, phone, WhatsApp, GitHub, LinkedIn, Instagram, or the structured intake form.",
};

export default function ContactPage() {
  return (
    <section className="py-16 lg:py-24">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.95fr_1.15fr] lg:gap-20">
          {/* Left Column */}
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
              CONTACT · START A CONVERSATION
            </div>

            <h1 className="mt-4 text-[44px] font-medium leading-[0.98] tracking-[-0.035em] text-[#1a1816] sm:text-[58px] lg:text-[72px]">
              Have an interesting problem?
              <br />
              Let&apos;s talk about it.
            </h1>

            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.6] text-[#6b635a]">
              I&apos;m open to conversations around AI engineering, Generative
              AI, Agentic AI, software development and meaningful
              collaborations.
            </p>

            {/* Profile Mini Card */}
            <div className="mt-8 flex items-center gap-4 border border-[#e1dacb] bg-[#efeae0]/55 p-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#d6cebd] bg-[#f5f1ea]">
                <Image
                  src={SITE.avatarPath}
                  alt="Varshith Julakanti"
                  fill
                  sizes="56px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="text-[15px] font-medium text-[#1a1816]">
                  {SITE.name}
                </div>
                <div className="font-mono text-[11px] text-[#6b635a]">
                  {SITE.city}
                </div>
              </div>
            </div>

            {/* Direct Contact & Social Rows */}
            <div className="mt-8 border-t border-[#e1dacb]">
              {/* Email Row */}
              <div className="flex items-center justify-between gap-4 border-b border-[#e1dacb] px-2 py-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="group flex items-center gap-3"
                >
                  <Mail className="h-4 w-4 text-[#6b635a]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                      EMAIL
                    </div>
                    <div className="mt-0.5 text-[15px] text-[#1a1816] group-hover:text-[#7a3318]">
                      {SITE.email}
                    </div>
                  </div>
                </a>
                <CopyEmailButton email={SITE.email} />
              </div>

              {/* Phone & WhatsApp Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e1dacb] px-2 py-4">
                <a
                  href={SITE.phoneHref}
                  className="group flex items-center gap-3"
                >
                  <Phone className="h-4 w-4 text-[#6b635a]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                      PHONE
                    </div>
                    <div className="mt-0.5 text-[15px] text-[#1a1816] group-hover:text-[#7a3318]">
                      {SITE.phoneDisplay}
                    </div>
                  </div>
                </a>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#e1dacb] bg-[#f5f1ea] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#1a1816] transition-colors hover:border-[#1a1816]"
                >
                  <MessageCircle className="h-3 w-3" /> WhatsApp ↗
                </a>
              </div>

              {/* LinkedIn Row */}
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-[#e1dacb] px-2 py-4 transition-colors hover:bg-[#efeae0]/50"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                    LINKEDIN
                  </div>
                  <div className="mt-0.5 text-[15px] text-[#1a1816]">
                    linkedin.com/in/varshith-j
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#6b635a]" />
              </a>

              {/* GitHub Row */}
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-[#e1dacb] px-2 py-4 transition-colors hover:bg-[#efeae0]/50"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                    GITHUB
                  </div>
                  <div className="mt-0.5 text-[15px] text-[#1a1816]">
                    github.com/Varshith0105
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#6b635a]" />
              </a>

              {/* Instagram Row */}
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border-b border-[#e1dacb] px-2 py-4 transition-colors hover:bg-[#efeae0]/50"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6f675e]">
                    INSTAGRAM
                  </div>
                  <div className="mt-0.5 text-[15px] text-[#1a1816]">
                    @_.varshith_.7
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#6b635a]" />
              </a>
            </div>
          </div>

          {/* Right Column: Terminal Intake Form */}
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
