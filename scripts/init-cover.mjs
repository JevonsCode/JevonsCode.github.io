#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseCover } from '../portal/data/page-cover.js';

const [, , destination, category = 'STUDIO'] = process.argv;
if (!destination) throw new Error('Usage: node scripts/init-cover.mjs ../project [PLAY|3D|AI|TOOL|STUDIO]');
const index = await readFile(resolve(destination, 'index.html'), 'utf8');
const title = /<title\b[^>]*>([^<>]{1,32})<\/title>/i.exec(index)?.[1].trim();
const accent = /<meta\s+name=["']theme-color["']\s+content=["'](#[a-f0-9]{6})["']/i.exec(index)?.[1];
const template = await readFile(new URL('../templates/cover.html', import.meta.url), 'utf8');
const html = template
  .replace('content="STUDIO"', () => 'content="' + category + '"')
  .replace('#498CFE', accent || '#498CFE')
  .replace('  <!-- Optional', () => title && !/["&\r\n]/.test(title)
    ? '  <meta name="portal:title" content="' + title + '">\n  <!-- Optional' : '  <!-- Optional');
if (parseCover(html)?.tag !== category) throw new Error('Choose PLAY, 3D, AI, TOOL or STUDIO.');
const target = resolve(destination, 'cover.html');
await writeFile(target, html, { flag: 'wx' });
console.log('Created', target);
