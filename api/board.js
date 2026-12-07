import { handleBoard } from '../lib/board.js';
import { neonStore } from '../lib/board-store.js';

let storePromise;
const store = () => (storePromise ??= neonStore(process.env.DATABASE_URL));

export const GET = async (request) => handleBoard(request, process.env, await store());
export const POST = async (request) => handleBoard(request, process.env, await store());
