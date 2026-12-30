import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseCover, readCover, MAX_COVER_BYTES } from '../portal/data/page-cover.js';
import { loadLivePagesCatalog, mergePagesCatalog } from '../portal/data/pages-catalog.js';

const demo = await readFile(new URL('../templates/cover.html', import.meta.url), 'utf8');
const html = (body) => new Response(body, { headers: { 'content-type': 'text/html' } });
const hostname = '有点.意思.com';

test('a new opt-in page needs no curated entry and cannot choose a new URL', () => {
  const cover = parseCover(demo.replace('STUDIO', 'PLAY').replace('</head>',
    '<meta name="portal:title" content="新夏天"><meta name="portal:zh" content="画一道弧"></head>'));
  const [page] = mergePagesCatalog([{ slug: 'future', cover }], [], { hostname });
  assert.equal(page.tag, 'PLAY');
  assert.equal(page.href, '/future/');
  assert.equal(page.displayTitle, '新夏天');
  assert.equal(page.blurb.en, '画一道弧');
  assert.equal(page.accent, '#498CFE');
  assert.equal(mergePagesCatalog([{ slug: '../test', cover }]).length, 0);
});

test('only the canvas program is mounted, ignoring dynamic host markup', async () => {
  const first = await readCover('/game/', '1', async () => html(demo));
  const wrapped = demo.replace('</body>', '<script>console.log("host-added-code")</script></body>');
  const second = await readCover('/game/', '2', async () => html(wrapped));
  assert.ok(first.html.includes('function draw('));
  assert.equal(first.html, second.html);
});

test('stale, missing or oversized covers leave the original card available', async () => {
  assert.equal(parseCover('<title>404</title>'), null);
  assert.equal(parseCover(demo.replace('content="1"', 'content="2"')), null);
  assert.equal(parseCover(demo.replace('STUDIO', 'VAULT')).tag, undefined);
  assert.equal(await readCover('/missing/', 'r', async () => new Response('', { status: 404 })), null);
  assert.equal(await readCover('/large/', 'r', async () => html(demo + ' '.repeat(MAX_COVER_BYTES))), null);
  const [card] = mergePagesCatalog([{slug: 'new-tool'}], [], { hostname });
  assert.equal(card.artKey, 'procedural');
  assert.equal(card.cover, null);
});

test('new and updated repos are discovered between scheduled builds, unchanged projects need no probe', async () => {
  const requests = [];
  const fetchImpl = async (url, options) => {
    if (url.startsWith('./portal/')) return Response.json({ items: [
      { slug: 'unchanged', pushedAt: '2026-01-01' },
      { slug: 'updated', pushedAt: '2026-01-01', cover: { version: 1, revision: 'old', tag: 'AI' } },
    ] });
    if (url.startsWith('https://api.github.com/')) {
      return Response.json(['unchanged', 'updated', 'brand-new'].map(name => ({
        name, has_pages: true, pushed_at: name === 'unchanged' ? '2026-01-01' : '2026-01-02',
      })));
    }
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    requests.push(url);
    return html(demo.replace('STUDIO', 'PLAY'));
  };
  const pages = await loadLivePagesCatalog({ hostname, fetchImpl });
  assert.equal(pages.filter(item => item.tag === 'PLAY').length, 2);
  assert.equal(pages.find(item => item.slug === 'updated').cover.revision, '2026-01-02');
  await readCover('/updated/', '2026-01-02', fetchImpl);
  assert.deepEqual(requests.sort(), ['/brand-new/cover.html?v=2026-01-02', '/updated/cover.html?v=2026-01-02']);
});
