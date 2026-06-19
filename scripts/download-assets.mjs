import { mkdirSync, createWriteStream, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { pipeline } from 'stream/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const PUBLIC = join(ROOT, 'public');

const ASSETS = [
  // Hero
  'https://devin.ai/assets/images/home-hero/hero_new.webp',
  // Use cases
  'https://devin.ai/assets/images/home-hero/hero_usecase_1.webp',
  'https://devin.ai/assets/images/home-hero/hero_usecase_2.webp',
  'https://devin.ai/assets/images/home-hero/hero_usecase_3.webp',
  // Bento
  'https://devin.ai/_astro/card01.jj8teAfb.png',
  'https://devin.ai/_astro/bento-mobile01.CYhdgRBV.png',
  'https://devin.ai/_astro/card03-line.DAtBnR3W.png',
  'https://devin.ai/_astro/work-team-collaborate.DUTTDeCn.png',
  'https://devin.ai/_astro/card03-line-03.B6ZD_32F.png',
  'https://devin.ai/_astro/bento03.BnRibJnj.png',
  'https://devin.ai/_astro/bento-mobile03.C3gKoWhi.png',
  // Integrations
  'https://devin.ai/assets/images/integration01.png',
  'https://devin.ai/assets/images/integration02.png',
  'https://devin.ai/assets/images/integration03.png',
  'https://devin.ai/assets/images/home-integration-mobile-1.png',
  'https://devin.ai/assets/images/home-integration-mobile-2.png',
  'https://devin.ai/assets/images/home-integration-mobile-3.png',
  // SEO
  'https://devin.ai/favicon.ico',
  'https://devin.ai/icon.png',
  'https://devin.ai/apple-icon.png',
];

async function download(url, dest) {
  if (existsSync(dest)) {
    console.log('Skip (exists):', dest);
    return;
  }
  mkdirSync(dirname(dest), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  await pipeline(res.body, createWriteStream(dest));
  console.log('Downloaded:', dest);
}

async function runBatch(items, concurrency = 4) {
  const queue = [...items];
  const workers = Array.from({ length: concurrency }, async () => {
    while (queue.length) {
      const item = queue.shift();
      if (item) await download(item.url, item.dest);
    }
  });
  await Promise.all(workers);
}

const items = ASSETS.map(url => {
  const urlObj = new URL(url);
  let localPath = urlObj.pathname.replace(/^\//, '');
  if (localPath.startsWith('_astro/')) {
    localPath = `images/astro/${localPath.replace('_astro/', '')}`;
  } else if (localPath.startsWith('assets/')) {
    localPath = localPath;
  } else {
    localPath = `seo/${localPath.split('/').pop()}`;
  }
  return { url, dest: join(PUBLIC, localPath) };
});

await runBatch(items);
console.log('Done');
