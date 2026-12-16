// Applies every SQL file in migrations/, in name order. Safe to run again:
// the migrations use "create table if not exists".
// Run with: node --env-file=.env.local scripts/migrate.mjs
import { neon } from '@neondatabase/serverless';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const sql = neon(process.env.DATABASE_URL);
const dir = path.join(import.meta.dirname, '..', 'migrations');
const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort();

for (const file of files) {
  await sql.query(await readFile(path.join(dir, file), 'utf8'));
  console.log('applied', file);
}
