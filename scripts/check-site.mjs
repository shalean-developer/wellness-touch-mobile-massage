// Checks the built site in dist/: links, anchors, headings, metadata, images and contact links.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'dist';
const origin = 'https://www.mobilewellnesstouch.co.za';
const files = readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const problems = [];
const pages = new Map(files.map((f) => [`/${f.replaceAll('\\', '/')}`.replace(/index\.html$/, ''), readFileSync(join(root, f), 'utf8')]));
const ids = (html) => [...html.matchAll(/<[^>]+\sid="([^"]+)"/g)].map((m) => m[1]);
const attr = (html, re) => html.match(re)?.[1];
const titles = new Map();
const descriptions = new Map();
let links = 0;

for (const [path, html] of pages) {
  const bad = (m) => problems.push(`${path}: ${m}`);
  const own = ids(html);
  for (const id of new Set(own)) if (own.filter((x) => x === id).length > 1) bad(`duplicate id "${id}"`);

  const heads = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (heads.filter((h) => h === 1).length !== 1) bad('needs exactly one h1');
  heads.forEach((h, i) => { if (i && h > heads[i - 1] + 1) bad(`heading jumps from h${heads[i - 1]} to h${h}`); });

  for (const [, tag] of html.matchAll(/<img([^>]*)>/g)) {
    if (!/\salt="[^"]+"/.test(tag)) bad('image without alt text');
    if (!/\swidth=/.test(tag) || !/\sheight=/.test(tag)) bad('image without dimensions');
  }

  const refs = [...html.matchAll(/\s(?:href|src|action)="([^"]+)"/g)].map((m) => m[1]);
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g)) refs.push(...set.split(',').map((s) => s.trim().split(' ')[0]));
  for (const raw of refs) {
    const ref = raw.replaceAll('&amp;', '&').replaceAll('&#38;', '&');
    links++;
    if (ref.includes('#') && ref !== '#main') bad(`address with # in it: ${ref}`);
    if (ref.startsWith('tel:')) { if (ref !== 'tel:+27754481780') bad(`wrong phone link ${ref}`); continue; }
    if (ref.startsWith('mailto:')) { if (ref !== 'mailto:info@mobilewellnesstouch.co.za') bad(`wrong email link ${ref}`); continue; }
    if (ref.startsWith('https://wa.me/')) { if (!ref.startsWith('https://wa.me/27754481780?text=')) bad(`wrong WhatsApp link ${ref}`); continue; }
    const url = new URL(ref, origin + path);
    if (url.origin !== origin) { bad(`unexpected outside link ${ref}`); continue; }
    if (pages.has(url.pathname)) {
      if (url.hash && !ids(pages.get(url.pathname)).includes(url.hash.slice(1))) bad(`missing anchor ${ref}`);
    } else if (!existsSync(join(root, url.pathname)) || statSync(join(root, url.pathname)).isDirectory()) bad(`broken link ${ref}`);
  }

  if (path === '/404.html') continue;
  const title = attr(html, /<title>([^<]+)</);
  const description = attr(html, /name="description" content="([^"]+)"/);
  if (!title || title.length > 70) bad(`title length ${title?.length}`);
  if (!description || description.length < 70 || description.length > 170) bad(`description length ${description?.length}`);
  if (titles.has(title)) bad('duplicate title');
  if (descriptions.has(description)) bad('duplicate description');
  titles.set(title, path); descriptions.set(description, path);
  if (attr(html, /rel="canonical" href="([^"]+)"/) !== origin + path) bad('wrong canonical');
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image']) if (!html.includes(`property="${p}"`)) bad(`missing ${p}`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
}

const sitemap = readFileSync(join(root, 'sitemap-0.xml'), 'utf8');
for (const path of pages.keys()) {
  const listed = sitemap.includes(`<loc>${origin}${path}</loc>`);
  if (listed === (path === '/404.html')) problems.push(`sitemap is wrong for ${path}`);
}
if (!readFileSync(join(root, 'robots.txt'), 'utf8').includes(`${origin}/sitemap-index.xml`)) problems.push('robots.txt does not name the sitemap');

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log(`Checked ${pages.size} pages and ${links} links and assets. No problems found.`);
