// Builds the landing page: site/template.html x site/i18n/<lang>.json -> index.html (English, the site root)
// and <lang>/index.html for every other language. Run: node site/build.mjs (fails on a missing or extra text).
// A new language = a new site/i18n/<lang>.json with every key of en.json.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = dirname(fileURLToPath(import.meta.url));
const out = join(site, '..');
const BASE = 'https://joseppages7.github.io/alive-docs/';
const DEFAULT = 'en';
const HERO = 'ceo-dashboard';
const SHOT_WIDTH = {
  'ceo-dashboard': 1120,
  sheet: 1120,
  'query-designer': 1120,
  'workspace-studio': 1120,
  'extension-fields': 1120,
  'financial-report': 1120,
  schedule: 1120,
  templates: 640,
  'script-editor': 640
};
const SHOT_SIZE = {
  'financial-report': [2400, 1454]
};

const template = readFileSync(join(site, 'template.html'), 'utf8');
const css = readFileSync(join(site, 'landing.css'), 'utf8');
const langs = readdirSync(join(site, 'i18n'))
  .filter(f => f.endsWith('.json'))
  .map(f => f.slice(0, -5))
  .sort((a, b) => (a === DEFAULT ? -1 : b === DEFAULT ? 1 : a.localeCompare(b)));
const texts = Object.fromEntries(langs.map(l => [l, JSON.parse(readFileSync(join(site, 'i18n', `${l}.json`), 'utf8'))]));

const errors = [];
for (const l of langs) {
  for (const [k, v] of Object.entries(texts[DEFAULT])) {
    const t = texts[l][k];
    if (typeof t !== 'string' || !t.trim()) {
      errors.push(`${l}.json: missing "${k}"`);
    } else if (t.split('|').length !== v.split('|').length) {
      errors.push(`${l}.json: "${k}" has ${t.split('|').length} items, en has ${v.split('|').length}`);
    } else if (k === 'compare.rows') {
      const badRow = t.split('|').find(r => r.split('::').length !== 4);
      if (badRow) errors.push(`${l}.json: compare.rows entry must have 4 "::" fields: "${badRow}"`);
    }
  }
  for (const k of Object.keys(texts[l])) {
    if (!(k in texts[DEFAULT])) errors.push(`${l}.json: unknown "${k}"`);
  }
}

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pathOf = l => (l === DEFAULT ? '' : `${l}/`);
const check = '<svg class="ico" aria-hidden="true"><use href="#i-check"/></svg>';

function shot(name, captionKey, t, root, defer) {
  const cap = esc(t[captionKey]);
  const zoom = esc(t['ui.zoom']);
  const img = `assets/landing/${name}`;
  const has2400 = existsSync(join(out, `${img}-2400.webp`));
  let body;
  if (has2400 || existsSync(join(out, `${img}-1600.webp`))) {
    const load = name === HERO ? 'fetchpriority="high"' : 'loading="lazy"';
    const sizes = `(max-width: 53.75em) calc(100vw - 32px), ${SHOT_WIDTH[name] ?? 640}px`;
    const full = `${root}${img}-${has2400 ? 2400 : 1600}.webp`;
    const srcset = has2400
      ? `${root}${img}-800.webp 800w, ${root}${img}-1600.webp 1600w, ${full} 2400w`
      : `${root}${img}-800.webp 800w, ${full} 1600w`;
    const [w, h] = SHOT_SIZE[name] ?? (has2400 ? [2400, 1350] : [1600, 900]);
    body = `<button type="button" class="shot-btn" data-lightbox-src="${full}" data-lightbox-srcset="${srcset}" data-lightbox-caption="${cap}" aria-label="${zoom}: ${cap}"><img ${defer ? 'data-' : ''}src="${full}" ${defer ? 'data-' : ''}srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${cap}" ${defer ? '' : load}></button>`;
  } else {
    const ph = join(site, 'placeholders', `${name}.html`);
    body = existsSync(ph) ? readFileSync(ph, 'utf8') : `<div class="shot-ph" role="img" aria-label="${cap}">${esc(t['shot.pending'])}</div>`;
  }
  return `<figure class="shot-fig">${body}<figcaption>${cap}</figcaption></figure>`;
}

function thumb(name, captionKey, t, root) {
  const cap = esc(t[captionKey]);
  const zoom = esc(t['ui.zoom']);
  const img = `assets/landing/${name}`;
  const has2400 = existsSync(join(out, `${img}-2400.webp`));
  const full = `${root}${img}-${has2400 ? 2400 : 1600}.webp`;
  const body = existsSync(join(out, `${img}-1600.webp`))
    ? `<button type="button" class="thumb-btn" data-lightbox-src="${full}" data-lightbox-srcset="${root}${img}-800.webp 800w, ${root}${img}-1600.webp 1600w${has2400 ? `, ${full} 2400w` : ''}" data-lightbox-caption="${cap}" data-lightbox-group="gallery" aria-label="${zoom}: ${cap}"><img src="${root}${img}-800.webp" srcset="${root}${img}-800.webp 800w, ${root}${img}-1600.webp 1600w" sizes="(max-width: 53.75em) 50vw, 270px" width="800" height="450" alt="${cap}" loading="lazy"></button>`
    : `<div class="shot-ph" role="img" aria-label="${cap}">${esc(t['shot.pending'])}</div>`;
  // the question a template answers, under its name (key <caption>.q)
  const q = t[`${captionKey}.q`];
  return `<figure class="shot-fig thumb">${body}<figcaption>${cap}${q ? `<span class="thumb-q">${esc(q)}</span>` : ''}</figcaption></figure>`;
}

function video(name, captionKey, t, root) {
  const cap = esc(t[captionKey]);
  const file = `assets/landing/video/${name}`;
  // a text alternative: what the clip does, step by step (key <caption>.steps, a | list)
  const steps = t[`${captionKey}.steps`];
  const body = existsSync(join(out, `${file}.mp4`))
    ? `<video data-src="${root}${file}.mp4" data-poster="${root}${file}.webp" width="1600" height="900" muted loop playsinline controls preload="none" data-demo-video="${name}" aria-label="${esc(t['ui.video'])}" aria-describedby="cap-${name}${steps ? ` steps-${name}` : ''}"></video>`
    : `<div class="shot-ph" role="img" aria-label="${cap}">${esc(t['video.pending'])}</div>`;
  return `<figure class="shot-fig vid">${body}<figcaption id="cap-${name}">${cap}</figcaption>${steps ? `<details class="vid-steps"><summary>${esc(t['ui.steps'])}</summary><ol id="steps-${name}">${steps.split('|').map(s => `<li>${esc(s)}</li>`).join('')}</ol></details>` : ''}</figure>`;
}

function compareRows(key, t) {
  const cols = ['compare.col.alive', 'compare.col.bi', 'compare.col.excel'].map(k => esc(t[k]));
  return t[key]
    .split('|')
    .map(row => {
      const [dim, alive, bi, excel] = row.split('::').map(s => esc(s.trim()));
      return `<tr role="row"><th scope="row" role="rowheader">${dim}</th><td role="cell" class="col-alive" data-label="${cols[0]}">${alive}</td><td role="cell" class="col-bi" data-label="${cols[1]}">${bi}</td><td role="cell" class="col-excel" data-label="${cols[2]}">${excel}</td></tr>`;
    })
    .join('');
}

const pages = [];
for (const l of langs) {
  const t = texts[l];
  const root = l === DEFAULT ? './' : '../';
  const canonical = BASE + pathOf(l);
  const alternates = langs
    .map(m => `<link rel="alternate" hreflang="${m}" href="${BASE}${pathOf(m)}">`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${BASE}">`)
    .join('\n');
  const langswitch = langs
    .map(m => (m === l
      ? `<span class="lang-current" aria-current="page">${esc(texts[m]['lang.name'])}</span>`
      : `<a href="${root}${pathOf(m)}" hreflang="${m}" lang="${m}">${esc(texts[m]['lang.name'])}</a>`))
    .join(' · ');
  const localealt = langs.filter(m => m !== l).map(m => `<meta property="og:locale:alternate" content="${texts[m]['meta.locale']}">`).join('\n');
  const ogimage = `${BASE}assets/landing/og.jpg`;
  const special = { lang: l, root, canonical, alternates, langswitch, css, localealt, ogimage };
  const html = template.replace(/\{\{([^}]+)\}\}/g, (whole, tag) => {
    if (tag in special) return special[tag];
    const [kind, arg] = tag.includes(':') ? tag.split(/:(.*)/s) : ['text', tag];
    const media = { shot, video, thumb }[kind];
    if (media) {
      const [name, cap, flag] = arg.split('|');
      if (!(cap in t)) { errors.push(`template: unknown text "${cap}"`); return whole; }
      return media(name, cap, t, root, flag === 'defer');
    }
    if (kind === 'count' && arg.includes(',')) {
      const keys = arg.split(',');
      const bad = keys.find(k => !(k in t));
      if (bad) { errors.push(`template: unknown text "${bad}"`); return whole; }
      return String(keys.reduce((n, k) => n + t[k].split('|').length, 0));
    }
    if (!(arg in t)) { errors.push(`template: unknown text "${arg}"`); return whole; }
    if (kind === 'text') return esc(t[arg]);
    if (kind === 'accent') {
      return esc(t[arg]).replace(/\*([^*]+)\*/g, '<span class="hero-accent">$1</span>');
    }
    if (kind === 'count') return String(t[arg].split('|').length);
    if (kind === 'list') return t[arg].split('|').map(i => `<li>${esc(i)}</li>`).join('');
    if (kind === 'checks') {
      return t[arg]
        .split('|')
        .map(i => `<li>${check}<span>${i.startsWith('*') ? `<strong>${esc(i.slice(1))}</strong>` : esc(i)}</span></li>`)
        .join('');
    }
    if (kind === 'compare') return compareRows(arg, t);
    errors.push(`template: unknown tag "${tag}"`);
    return whole;
  });
  pages.push([pathOf(l), html]);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
for (const [dir, html] of pages) {
  mkdirSync(join(out, dir || '.'), { recursive: true });
  writeFileSync(join(out, dir, 'index.html'), html);
  console.log(`wrote ${dir}index.html`);
}
