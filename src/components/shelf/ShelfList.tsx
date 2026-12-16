import { listGlobes, type ShelfGlobe } from "@/lib/snow-globes";
import { ShelfGrid } from "./ShelfGrid";

/** Loads the shelf from the database on the server. */
export async function ShelfList() {
  let globes: ShelfGlobe[] | null = null;
  try {
    globes = await listGlobes();
  } catch (error) {
    console.error("Loading the shelf failed", error);
  }

  if (globes === null) {
    return (
      <p role="alert" className="mt-10 rounded-md border border-[#5b7d9c] bg-[#0c2038] p-6 text-sm text-[#ffb4a8]">
        Your snow globes could not be loaded. Refresh the page to try again.
      </p>
    );
  }
  return <ShelfGrid globes={globes} />;
}
