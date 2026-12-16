"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { MakeYourOwn } from "@/components/snow-globe/MakeYourOwn";

/** The shelf's heading, with the Make your own button and its panel. */
export function ShelfHeader() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="globe-title text-[clamp(2.2rem,5.7vw,3.4rem)] leading-none text-[#f4f8fb] text-shadow-[0_3px_16px_#07182e]">
            Snow Globes
          </h1>
          <p className="mt-3 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[#c0d9ea] sm:text-xs">
            Newest first
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="rounded bg-[#ffc061] px-4 py-2.5 text-sm font-bold text-[#07182e] outline-none transition-colors hover:bg-[#ffd48f] focus-visible:ring-2 focus-visible:ring-[#ffc061] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07182e]"
        >
          Make your own
        </button>
      </div>

      <div className="mt-6">
        <MakeYourOwn
          open={open}
          placement="inline"
          onClose={() => setOpen(false)}
          onPicture={() => {}}
          onFlurry={() => {}}
          onSaved={() => router.refresh()}
        />
      </div>
    </header>
  );
}
