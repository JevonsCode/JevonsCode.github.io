// Shared by the catalog job, the browser and the cover starter. No project list.
export const MAX_COVER_BYTES = 64 * 1024;
const tags = new Set(['PLAY', 'AI', '3D', 'STUDIO', 'TOOL']);

export function parseCover(html) {
  const head = html.split(/<\/head\s*>|<body\b/i, 1)[0].replace(/<!--[\s\S]*?-->/g, '');
  const props = new Map();
  for (const [meta] of head.matchAll(/<meta\s[^>]*>/gi)) {
    const key = /\sname\s*=\s*["']portal:([a-z]+)["']/i.exec(meta)?.[1]?.toLowerCase();
    const value = /\scontent\s*=\s*(["'])(.*?)\1/i.exec(meta)?.[2]?.trim();
    if (key && value) props.set(key, value);
  }
  if (props.get('cover') !== '1' || !/<canvas\b/i.test(html)) return null;
  const cover = { version: 1 };
  for (const [key, limit] of [['title', 32], ['zh', 100], ['en', 180]]) {
    const value = props.get(key);
    if (value && value.length <= limit && !/[<>\x00-\x1f]/.test(value)) cover[key] = value;
  }
  if (tags.has(props.get('tag'))) cover.tag = props.get('tag');
  if (/^#[\da-f]{6}$/i.test(props.get('accent'))) cover.accent = props.get('accent');
  return cover;
}

// Only read the fixed sibling file. A project cannot supply a URL, script or
// redirect to another site via the catalog. Bound both transfer time and size.
const requests = new Map();
export function readCover(pageHref, revision, fetchImpl = fetch) {
  const url = pageHref + 'cover.html?v=' + encodeURIComponent(revision || '1');
  if (requests.has(url)) return requests.get(url);
  const request = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    try {
      const res = await fetchImpl(url, {
        signal: controller.signal, credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
      });
      if (res.status === 404 || res.status === 410) return null;
      if (!res.ok) throw new Error('cover HTTP ' + res.status);
      if (!res.headers.get('content-type')?.toLowerCase().startsWith('text/html') ||
          Number(res.headers.get('content-length')) > MAX_COVER_BYTES) {
        await res.body?.cancel();
        return null;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let html = '', size = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > MAX_COVER_BYTES) {
          await reader.cancel();
          return null;
        }
        html += decoder.decode(value, { stream: true });
      }
      html += decoder.decode();
      const meta = parseCover(html);
      if (!meta) return null;
      // Only the declared artwork belongs in the frame. Hosting providers
      // can append per-request scripts that break CSP and invalidate hashes.
      const scene = /<canvas\b[^>]*>\s*<\/canvas>\s*<script\s*>[\s\S]*?<\/script\s*>/i.exec(html);
      if (!scene) return null;
      const css = html.match(/<style\s*>[\s\S]*?<\/style\s*>/gi) || [];
      const tags = html.match(/<meta\s+name=["']portal:[a-z]+["'][^>]*>/gi) || [];
      return { html: [...tags, ...css, '<body>', scene[0], '</body>'].join('\n'), meta };
    } finally {
      clearTimeout(timeout);
    }
  })();
  requests.set(url, request);
  request.catch(() => requests.delete(url));
  return request;
}
