// One-off: gives every saved picture that has no snow globe its own globe and
// share link. Safe to run again: pictures that already have a globe are skipped.
// Run with: node --env-file=.env.local scripts/backfill-globes.mjs
import { neon } from '@neondatabase/serverless';
import { randomBytes } from 'node:crypto';

const sql = neon(process.env.DATABASE_URL);
const pictures = await sql`
  select o.id, o.description
  from snow_globe_objects o
  where not exists (select 1 from snow_globes g where g.picture_id = o.id)
  order by o.created_at
`;

for (const picture of pictures) {
  const shareToken = randomBytes(9).toString('base64url');
  await sql`
    insert into snow_globes (share_token, title, picture_id)
    values (${shareToken}, ${picture.description}, ${picture.id})
  `;
  console.log('globe for', picture.id, '->', `/g/${shareToken}`);
}
console.log(`done: ${pictures.length} globe(s) created`);
