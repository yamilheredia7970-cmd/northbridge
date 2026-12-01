#!/usr/bin/env node
// Builds Elementor import files into elementor/dist/.
//
//   npm run elementor:build
//   HERO_IMAGE_URL=https://example.com/hero.webp npm run elementor:build
//
// Each section → dist/sections/<name>.json  (import and insert anywhere)
// Each page    → dist/pages/<name>.json     (all its sections in order)

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { template } from './src/helpers.mjs';
import { buildHero } from './src/sections/hero.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');

// Register new sections here as the site grows (services, about, contact…).
const sections = {
  hero: {
    title: 'Northbridge — Hero',
    build: () =>
      buildHero({
        imageUrl: process.env.HERO_IMAGE_URL ?? '',
        imageId: process.env.HERO_IMAGE_ID ?? '',
      }),
  },
};

const pages = {
  home: { title: 'Northbridge — Home', sections: ['hero'] },
};

// ── Validation: catches the mistakes that make Elementor reject or garble an import ──
function validate(elements, seen = new Set(), path = '') {
  for (const el of elements) {
    const where = `${path}/${el.settings?._title ?? el.id}`;
    if (!/^[0-9a-f]{7}$/.test(el.id)) throw new Error(`Bad id at ${where}`);
    if (seen.has(el.id)) throw new Error(`Duplicate id ${el.id} at ${where}`);
    seen.add(el.id);
    if (!['container', 'widget'].includes(el.elType)) throw new Error(`Bad elType at ${where}`);
    if (el.elType === 'widget' && !el.widgetType) throw new Error(`Missing widgetType at ${where}`);
    if (el.elType === 'widget' && el.elements.length) throw new Error(`Widget with children at ${where}`);
    validate(el.elements, seen, where);
  }
}

const write = (file, data) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
  console.log('✓', file.replace(root + '/', 'elementor/'));
};

const built = Object.fromEntries(Object.entries(sections).map(([name, s]) => [name, s.build()]));

for (const [name, s] of Object.entries(sections)) {
  const content = [built[name]];
  validate(content);
  write(join(dist, 'sections', `${name}.json`), template({ title: s.title, type: 'section', content }));
}

for (const [name, p] of Object.entries(pages)) {
  const content = p.sections.map((s) => built[s]);
  validate(content);
  write(
    join(dist, 'pages', `${name}.json`),
    template({ title: p.title, type: 'page', content, pageSettings: { hide_title: 'yes' } }),
  );
}
