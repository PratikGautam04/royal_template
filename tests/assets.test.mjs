import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

function filesIn(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  });
}

test('all literal local media references resolve', () => {
  const code = filesIn('src').filter(path => /\.(tsx?|css)$/.test(path))
    .map(path => readFileSync(path, 'utf8')).join('\n');
  const references = new Set([...code.matchAll(/['"]((?:\/)[^'"]+?\.(?:jpg|jpeg|png|webp|mp4|txt|pdf))['"]/gi)].map(match => match[1]));
  assert.ok(references.size > 0);
  for (const reference of references) assert.ok(existsSync('public' + reference), reference);
  for (let i = 1; i <= 21; i++) assert.ok(existsSync(`public/images/clientele/mono/${String(i).padStart(2, '0')}.png`));
});

test('sitemap represents the current catalogue and project routes', () => {
  const data = readFileSync('src/data/royaleData.ts', 'utf8');
  const galleries = readFileSync('src/data/productGallery.ts', 'utf8');
  const legacy = data.split('export const PRODUCTS')[1].split('export const PROJECTS')[0];
  const projects = data.split('export const PROJECTS')[1].split('export const TESTIMONIALS')[0];
  const ids = text => [...text.matchAll(/\bid['"]?\s*:\s*['"]([^'"]+)['"]/g)].map(match => match[1]);
  const expected = ['/', ...new Set([...ids(legacy), ...ids(galleries)].map(id => '/products/' + id)), ...ids(projects).map(id => '/projects/' + id)];
  const actual = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/royaledisplay\.com([^<]+)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(actual.sort(), expected.sort());
});
