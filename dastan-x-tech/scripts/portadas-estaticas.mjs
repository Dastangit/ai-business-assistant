// Copia las portadas del blog (/portadas/<slug>.png, que genera una ruta) a archivos estáticos en
// public/img/portadas/. La portada del artículo usa esos archivos porque next/image no optimiza la
// salida de una ruta: la servía en PNG original a cualquier ancho (auditoría del 23-dic-2026).
// Ejecútalo al añadir o cambiar una portada en lib/portadasBlog.js:
//   node scripts/portadas-estaticas.mjs [http://localhost:3000]   (con `npm run dev` abierto)
import { mkdir, writeFile } from 'node:fs/promises';
import { PORTADAS } from '../lib/portadasBlog.js';

const base = process.argv[2] ?? 'http://localhost:3000';
const destino = new URL('../public/img/portadas/', import.meta.url);
await mkdir(destino, { recursive: true });

for (const slug of Object.keys(PORTADAS)) {
  const res = await fetch(`${base}/portadas/${slug}.png`);
  if (!res.ok || res.headers.get('content-type') !== 'image/png') throw new Error(`${slug}: ${res.status}`);
  await writeFile(new URL(`${slug}.png`, destino), Buffer.from(await res.arrayBuffer()));
  console.log(slug);
}
