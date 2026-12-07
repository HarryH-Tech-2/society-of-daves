// Reads .env.local for the command-line scripts. Real environment variables win.

import { readFile } from 'node:fs/promises';

export async function loadEnv() {
  let fromFile = {};
  try {
    const text = await readFile(new URL('../.env.local', import.meta.url), 'utf8');
    fromFile = Object.fromEntries(text.split(/\r?\n/)
      .map((l) => l.trim()).filter((l) => l && !l.startsWith('#') && l.includes('='))
      .map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"(.*)"$/, '$1')]));
  } catch { /* no .env.local */ }
  const env = { ...fromFile };
  for (const [k, v] of Object.entries(process.env)) if (v) env[k] = v;
  return env;
}
