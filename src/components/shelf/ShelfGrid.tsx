import Link from "next/link";
import type { ShelfGlobe } from "@/lib/snow-globes";

/** The shelf: one card per snow globe, newest first. Shows an empty state when there are none. */
export function ShelfGrid({ globes }: { globes: ShelfGlobe[] }) {
  if (globes.length === 0) {
    return (
      <section
        aria-label="No snow globes yet"
        className="mt-10 rounded-md border border-dashed border-[#5b7d9c] bg-[#0c2038]/60 px-6 py-12 text-center"
      >
        <p className="globe-title text-2xl text-[#f4f8fb]">No snow globes yet</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#9fbcd3]">
          Press <span className="font-bold text-[#ffc061]">Make your own</span> to paint the
          first one. Each globe gets its own link to share.
        </p>
      </section>
    );
  }

  return (
    <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {globes.map((globe) => (
        <li key={globe.shareToken}>
          <Link
            href={`/g/${globe.shareToken}`}
            className="group flex h-full flex-col overflow-hidden rounded-md border border-[#5b7d9c] bg-[#0c2038] shadow-[0_3px_0_#050f1e,0_10px_24px_#030d1c] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#ffc061] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07182e]"
          >
            <span className="flex aspect-square items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#1d4a72,#0a2038_72%)] p-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- a picture from Blob, or the bundled cabin */}
              <img
                src={globe.pictureUrl ?? "/scene/cabin.png"}
                alt=""
                className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </span>
            <span className="flex flex-1 flex-col p-3">
              <span className="line-clamp-2 text-sm font-bold leading-snug text-[#f4f8fb]">
                {globe.title}
              </span>
              <span className="mt-auto pt-2 text-xs text-[#9fbcd3]">
                {new Date(globe.createdAt).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  timeZone: "UTC",
                })}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
