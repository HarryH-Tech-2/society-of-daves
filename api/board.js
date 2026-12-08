import { handleBoard } from '../lib/board.js';
import { neonStore } from '../lib/board-store.js';
import { setUpBoard } from '../lib/board-seed.js';

// One database connection per running instance. The first request on a fresh
// instance makes sure the tables exist (and seeds an empty board), so there's
// no separate setup step. If that fails, the next request tries again.
let storePromise;
function store() {
  storePromise ??= (async () => {
    const s = await neonStore(process.env.DATABASE_URL);
    await setUpBoard(s);
    return s;
  })().catch((err) => { storePromise = undefined; throw err; });
  return storePromise;
}

export const GET = async (request) => handleBoard(request, process.env, await store());
export const POST = async (request) => handleBoard(request, process.env, await store());
