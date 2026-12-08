// Sets up the members' board database from your computer: creates the tables
// and, on an empty board, adds the Society's opening threads.
//
//   npm run board:setup        (needs DATABASE_URL in .env.local)
//
// You don't normally need this: the board does the same itself the first time
// it runs on Vercel (see api/board.js). Neon's connection string is a
// "sensitive" variable in Vercel, so `vercel env pull` leaves it empty; copy it
// from Vercel > Storage > your database > .env.local tab if you want to run this.

import { loadEnv } from './env.mjs';
import { neonStore } from '../lib/board-store.js';
import { setUpBoard } from '../lib/board-seed.js';

const env = await loadEnv();
if (!env.DATABASE_URL) {
  console.error('DATABASE_URL is missing from .env.local. See the note at the top of this file.');
  process.exit(1);
}
const { seeded } = await setUpBoard(await neonStore(env.DATABASE_URL));
console.log(seeded ? `Tables ready. Added ${seeded} opening threads from The Society.` : 'Tables ready. The board already has threads, so none were added.');
