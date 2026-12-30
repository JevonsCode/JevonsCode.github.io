#!/usr/bin/env node
// Syncs all live GitHub Pages repositories of JevonsCode + verified root subpaths into portal/data/pages-manifest.json.

import { writeFile, mkdir, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PORTAL_OWNER, PORTAL_REPO, ORIGIN_PUNYCODE } from '../portal/data/pages-catalog.js';
import { MAX_COVER_BYTES, readCover } from '../portal/data/page-cover.js';

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = resolve(ROOT_DIR, 'portal/data/pages-manifest.json');
const LOCAL_SUBPATHS = ['jianxiang', 'postmessagetest'];

async function fetchPageTitle(url) {
  try {
    const resp = await fetch(url, { signal: AbortSignal.timeout(7000) });
    if (!resp.ok) return { reachable: false, gone: [404, 410].includes(resp.status) };
    const html = await resp.text();
    const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const pageTitle = match ? match[1].replace(/\s+/g, ' ').trim() : '';
    return { reachable: true, pageTitle };
  } catch {
    return { reachable: false, pageTitle: '' };
  }
}

async function fetchGithubPagesRepos() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'ydys-portal-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const repos = [];
  for (let page = 1; page <= 5; page += 1) {
    const url = `https://api.github.com/users/${PORTAL_OWNER}/repos?per_page=100&page=${page}&sort=pushed`;
    const resp = await fetch(url, { headers });
    if (!resp.ok) {
      throw new Error(`GitHub API HTTP ${resp.status}`);
    }
    const batch = await resp.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    repos.push(...batch);
    if (batch.length < 100) break;
  }

  return repos.filter(
    (repo) => repo && repo.has_pages && !repo.archived && repo.name.toLowerCase() !== PORTAL_REPO.toLowerCase()
  );
}

async function main() {
  const pagesRepos = await fetchGithubPagesRepos();
  const previous = existsSync(MANIFEST_PATH)
    ? JSON.parse(await readFile(MANIFEST_PATH, 'utf8')).items : [];
  const prior = new Map(previous.map((item) => [item.slug, item]));

  const repoEntries = await Promise.all(
    pagesRepos.map(async (repo) => {
      const probe = await fetchPageTitle(`${ORIGIN_PUNYCODE}/${repo.name}/`);
      if (!probe.reachable && !probe.gone && prior.has(repo.name)) return { ...prior.get(repo.name) };
      return {
        slug: repo.name,
        pageTitle: probe.pageTitle,
        reachable: probe.reachable,
        description: repo.description || '',
        language: repo.language || '',
        topics: Array.isArray(repo.topics) ? repo.topics : [],
        stars: repo.stargazers_count || 0,
        pushedAt: repo.pushed_at || '',
        repoUrl: repo.html_url,
        localSubpath: false,
      };
    })
  );

  const subpathEntries = [];
  for (const sub of LOCAL_SUBPATHS) {
    if (!existsSync(resolve(ROOT_DIR, sub, 'index.html'))) continue;
    const probe = await fetchPageTitle(`${ORIGIN_PUNYCODE}/${sub}/`);
    subpathEntries.push({
      slug: sub,
      pageTitle: probe.pageTitle,
      reachable: true,
      language: 'JavaScript',
      topics: [],
      stars: 0,
      pushedAt: '2026-10-08T20:47:01Z',
      repoUrl: `https://github.com/${PORTAL_OWNER}/${PORTAL_REPO}/tree/master/${sub}`,
      localSubpath: true,
    });
  }

  const items = [...repoEntries.filter((e) => e.reachable), ...subpathEntries].sort((a, b) =>
    a.slug.localeCompare(b.slug)
  );

  // Keep one slow site from blocking the others. Disconnects retain the last
  // known cover. An intentional 404 or missing opt-in removes only the cover.
  for (let i = 0; i < items.length; i += 6) {
    await Promise.all(items.slice(i, i + 6).map(async (item) => {
      const old = prior.get(item.slug)?.cover;
      try {
        const source = await readCover(`${ORIGIN_PUNYCODE}/${item.slug}/`, 'sync');
        delete item.cover;
        if (source) {
          const bytes = Buffer.byteLength(source.html);
          if (bytes > MAX_COVER_BYTES * 0.875) console.warn(`Large cover for ${item.slug}: ${bytes} bytes`);
          const revision = createHash('sha256').update(source.html).digest('hex').slice(0, 16);
          item.cover = { ...source.meta, revision };
        }
      } catch (err) {
        if (old) item.cover = old;
        console.warn(`Cover unavailable for ${item.slug} (${err.message})`);
      }
    }));
  }
  if (JSON.stringify(items) === JSON.stringify(previous)) {
    console.log('Pages and covers unchanged.');
    return;
  }
  await mkdir(dirname(MANIFEST_PATH), { recursive: true });
  await writeFile(
    MANIFEST_PATH,
    `${JSON.stringify(
      {
        owner: PORTAL_OWNER,
        domain: '有点.意思.com',
        syncedAt: new Date().toISOString(),
        count: items.length,
        items,
      },
      null,
      2
    )}\n`,
    'utf8'
  );

  console.log(`Synced ${items.length} live Pages entries -> ${MANIFEST_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
