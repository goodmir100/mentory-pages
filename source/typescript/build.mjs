import { build } from 'vite';
import { resolve } from 'node:path';
const id = process.argv[2];
if (!/^\d{2}$/.test(id ?? '')) throw new Error('Use npm run build -- 01');
const root = resolve(id);
await build({root, base:'./', build:{outDir:resolve('../../typescript',id),emptyOutDir:true}});
