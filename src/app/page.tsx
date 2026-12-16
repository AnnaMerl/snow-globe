import { Suspense } from "react";
import { ShelfHeader } from "@/components/shelf/ShelfHeader";
import { ShelfList } from "@/components/shelf/ShelfList";
import { ShelfSkeleton } from "@/components/shelf/ShelfSkeleton";

/** The home page is a shelf of every snow globe, newest first. */
export default function Home() {
  return (
    <main className="min-h-dvh px-4 pb-16 pt-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <ShelfHeader />
        <Suspense fallback={<ShelfSkeleton />}>
          <ShelfList />
        </Suspense>
      </div>
    </main>
  );
}
