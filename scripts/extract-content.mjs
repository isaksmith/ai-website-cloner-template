import { chromium } from 'playwright';
import { writeFileSync } from 'fs';
import { join } from 'path';

const URL = 'https://devin.ai/';
const OUT = join(process.cwd(), 'docs/research/devin.ai/content.json');

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(3000);

const content = await page.evaluate(() => {
  const getText = (sel) => document.querySelector(sel)?.textContent?.trim() || '';
  
  const useCaseCards = [...document.querySelectorAll('.home-use-cases__bento-card')].map(card => ({
    title: card.querySelector('.home-use-cases__bento-card-title')?.textContent?.trim(),
    description: card.querySelector('.home-use-cases__bento-card-description')?.textContent?.trim(),
    link: card.querySelector('a')?.textContent?.trim(),
    href: card.querySelector('a')?.href,
    hasImage: !!card.querySelector('img'),
    imageSrc: card.querySelector('img')?.src,
  }));

  const bentoItems = [...document.querySelectorAll('.home-bento__item')].map(item => ({
    title: item.querySelector('.home-bento__item-title')?.textContent?.trim(),
    description: item.querySelector('.home-bento__item-description')?.textContent?.trim(),
    imageSrc: item.querySelector('img')?.src,
  }));

  const navItems = [...document.querySelectorAll('#site-header nav a, #site-header .site-header__nav-item')].map(el => ({
    text: el.textContent?.trim(),
    href: el.href,
  }));

  const logoGrid = [...document.querySelectorAll('.logo-grid-item')].map(item => ({
    alt: item.querySelector('img')?.alt || item.querySelector('svg')?.getAttribute('aria-label') || '',
    hasSvg: !!item.querySelector('svg'),
  }));

  const integrationSlides = [...document.querySelectorAll('.home-integration__slide')].map(slide => ({
    title: slide.querySelector('h4, .home-integration__slide-title')?.textContent?.trim(),
    description: slide.querySelector('p')?.textContent?.trim(),
    imageSrc: slide.querySelector('img')?.src,
  }));

  return {
    heroBadge: getText('#home-hero .home-hero__badge, #home-hero [class*="badge"]'),
    heroTitle: getText('#home-hero__title'),
    heroSubtitle: getText('#home-hero__subtitle'),
    ctaTitle: getText('#home-cta__title'),
    ctaSubtitle: getText('#home-cta__subtitle'),
    ctaButton: getText('#home-cta button, #home-cta .o-button'),
    useCasesTitle: getText('#home-use-cases__title'),
    useCasesSubtitle: getText('#home-use-cases__subtitle, #home-use-cases p'),
    useCaseCards,
    bentoTitle: getText('#home-bento__title'),
    bentoSubtitle: getText('#home-bento__subtitle, #home-bento p'),
    bentoItems,
    integrationTitle: getText('#home-integration__title'),
    integrationSlides,
    footerTitle: getText('#site-footer__top-left-title'),
    footerButton: getText('#site-footer .o-button'),
    footerEnterprise: getText('#site-footer__top-right'),
    navItems,
    logoGrid,
    footerLinks: [...document.querySelectorAll('#site-footer a')].map(a => ({
      text: a.textContent?.trim(),
      href: a.href,
    })),
  };
});

writeFileSync(OUT, JSON.stringify(content, null, 2));
console.log('Content extracted:', Object.keys(content));
await browser.close();
