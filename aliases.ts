// The registry is written with the import paths a project will have after
// `daylight add` (shadcn's conventions); these aliases point them at the
// registry inside this repo. Shared by the docs site and the tests.
import { fileURLToPath } from 'node:url';

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export const aliases = [
  { find: /^@\/components\/ui\/(.*)$/, replacement: at('./registry/ui/') + '$1' },
  { find: /^@\/lib\/(.*)$/, replacement: at('./registry/lib/') + '$1' },
  { find: /^@\/hooks\/(.*)$/, replacement: at('./registry/hooks/') + '$1' },
  { find: /^@\/demos\/(.*)$/, replacement: at('./registry/demos/') + '$1' },
  { find: /^@www\/(.*)$/, replacement: at('./www/src/') + '$1' },
];
