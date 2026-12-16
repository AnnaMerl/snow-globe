/** What the shelf looks like while its globes load: empty cards in the same grid. */
export function ShelfSkeleton() {
  return (
    <div role="status" aria-live="polite" className="mt-10">
      <span className="sr-only">Loading your snow globes…</span>
      <ul aria-hidden="true" className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <li key={index}>
            <div className="flex h-full animate-pulse flex-col overflow-hidden rounded-md border border-[#5b7d9c]/60 bg-[#0c2038]">
              <div className="aspect-square bg-[#15345a]" />
              <div className="space-y-2 p-3">
                <div className="h-3.5 w-4/5 rounded bg-[#1b3c5d]" />
                <div className="h-3 w-1/3 rounded bg-[#1b3c5d]" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
