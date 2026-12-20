import { build } from 'esbuild';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const result = await build({
  entryPoints: ['src/app.jsx'],
  bundle: true,
  minify: true,
  sourcemap: false,
  outfile: 'Asset/dist/app.js',
  loader: { '.jsx': 'jsx' },
  jsx: 'automatic',
  target: ['es2020'],
  define: { 'process.env.NODE_ENV': '"production"' },
  metafile: true,
});

const outputs = Object.keys(result.metafile.outputs);
for (const required of ['Asset/dist/app.js', 'Asset/dist/app.css']) {
  if (!existsSync(resolve(required))) {
    throw new Error(`Expected build output missing: ${required}`);
  }
}

console.log(`Portfolio built successfully: index.html + ${outputs.join(' + ')}`);
