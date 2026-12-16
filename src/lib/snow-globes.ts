import { randomBytes } from "node:crypto";
import { neon } from "@neondatabase/serverless";

/** One snow globe, as its share page shows it. */
export type SnowGlobe = {
  shareToken: string;
  title: string;
  /** The picture inside, or null for the original cabin. */
  pictureUrl: string | null;
  createdAt: string;
};

const TOKEN_PATTERN = /^[A-Za-z0-9_-]{12}$/;

function sql() {
  return neon(process.env.DATABASE_URL!);
}

/** Records a new snow globe and returns its share token. Server only. */
export async function createGlobe(title: string, pictureId: string | null): Promise<string> {
  const shareToken = randomBytes(9).toString("base64url");
  await sql()`
    insert into snow_globes (share_token, title, picture_id)
    values (${shareToken}, ${title}, ${pictureId})
  `;
  return shareToken;
}

/** Looks a globe up by its share token. Unknown or malformed tokens give null. */
export async function getGlobeByToken(token: string): Promise<SnowGlobe | null> {
  if (!TOKEN_PATTERN.test(token)) return null;
  const rows = await sql()`
    select g.share_token, g.title, g.created_at, o.image_url
    from snow_globes g
    left join snow_globe_objects o on o.id = g.picture_id
    where g.share_token = ${token}
  `;
  const row = rows[0];
  if (!row) return null;
  return {
    shareToken: String(row.share_token),
    title: String(row.title),
    pictureUrl: row.image_url === null ? null : String(row.image_url),
    createdAt: new Date(row.created_at as string | Date).toISOString(),
  };
}

/** A globe as the shelf shows it. */
export type ShelfGlobe = SnowGlobe;

/** Every snow globe, newest first. Server only. */
export async function listGlobes(limit = 60): Promise<ShelfGlobe[]> {
  const rows = await sql()`
    select g.share_token, g.title, g.created_at, o.image_url
    from snow_globes g
    left join snow_globe_objects o on o.id = g.picture_id
    order by g.created_at desc
    limit ${limit}
  `;
  return rows.map((row) => ({
    shareToken: String(row.share_token),
    title: String(row.title),
    pictureUrl: row.image_url === null ? null : String(row.image_url),
    createdAt: new Date(row.created_at as string | Date).toISOString(),
  }));
}
