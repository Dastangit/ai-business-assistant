import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import config from '../next.config.mjs';

// Is It Agent Ready baja al nivel 1 sin Content-Signal (pasó en el PR #52)
test('robots.txt mantiene la línea Content-Signal activa', () => {
  const robots = readFileSync(new URL('../app/robots.txt', import.meta.url), 'utf8');
  assert.match(robots, /^Content-Signal:\s*\S/m);
});

// La cabecera Link promete text/markdown para llms.txt: el archivo tiene que servirse así
test('llms.txt se sirve con el mismo tipo que anuncia la cabecera Link', async () => {
  const reglas = await config.headers();
  const tipo = (fuente) => reglas.find((r) => r.source === fuente)?.headers.find((h) => h.key === 'Content-Type')?.value;
  assert.match(tipo('/llms.txt') ?? '', /^text\/markdown/);
  const link = reglas.flatMap((r) => r.headers).find((h) => h.key === 'Link')?.value ?? '';
  assert.match(link, /<\/llms\.txt>; rel="describedby"; type="text\/markdown"/);
});
