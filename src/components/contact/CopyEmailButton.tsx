"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label="Copy email address"
      className="inline-flex items-center gap-1.5 border border-[#e1dacb] bg-[#f5f1ea] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#6b635a] transition-colors hover:border-[#1a1816] hover:text-[#1a1816]"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-[#7a3318]" /> Copied
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" /> Copy
        </>
      )}
    </button>
  );
}
