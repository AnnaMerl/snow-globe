"use client";

import { useState } from "react";
import { SnowGlobe } from "./SnowGlobe";

/**
 * One snow globe on its own page: the picture inside, what was written for
 * it, and the link to share.
 */
export function GlobePage({
  title,
  picture,
  createdAt,
  path,
}: {
  title: string;
  picture: string | null;
  createdAt: string;
  path: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(`${window.location.origin}${path}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <SnowGlobe picture={picture} />

      <section
        aria-label="About this snow globe"
        className="pointer-events-auto absolute left-3 top-3 max-w-[min(20rem,calc(100vw-1.5rem))] rounded-md border border-[#5b7d9c] bg-[#0c2038]/90 p-3 text-[#f4f8fb] shadow-[0_3px_0_#050f1e,0_12px_30px_#030d1c] sm:left-6 sm:top-6"
      >
        <h1 className="text-base font-bold leading-snug">{title}</h1>
        <p className="mt-1 text-xs text-[#9fbcd3]">
          Made {new Date(createdAt).toLocaleString()}
        </p>
        <button
          type="button"
          onClick={() => void copyLink()}
          className="mt-3 rounded bg-[#ffc061] px-3 py-1.5 text-xs font-bold text-[#07182e] outline-none transition-colors hover:bg-[#ffd48f] focus-visible:ring-2 focus-visible:ring-[#ffc061] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c2038]"
        >
          {copied ? "Link copied" : "Copy share link"}
        </button>
      </section>
    </div>
  );
}
