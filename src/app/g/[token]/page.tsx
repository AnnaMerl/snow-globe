import { notFound } from "next/navigation";
import { Suspense } from "react";
import { GlobePage } from "@/components/snow-globe/GlobePage";
import { getGlobeByToken } from "@/lib/snow-globes";

/** One snow globe, by its share link. The database is read on the server only. */
export default function SharedGlobe({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense fallback={<div className="h-dvh w-full bg-background" />}>
      <LoadGlobe params={params} />
    </Suspense>
  );
}

async function LoadGlobe({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const globe = await getGlobeByToken(token);
  if (!globe) notFound();

  return (
    <main>
      <GlobePage
        title={globe.title}
        picture={globe.pictureUrl}
        createdAt={globe.createdAt}
        path={`/g/${globe.shareToken}`}
      />
    </main>
  );
}
