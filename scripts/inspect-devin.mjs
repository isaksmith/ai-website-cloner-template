import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const URL = 'https://devin.ai/';
const RESEARCH = join(ROOT, 'docs/research/devin.ai');
const DESIGN_REFS = join(ROOT, 'docs/design-references/devin.ai');

mkdirSync(RESEARCH, { recursive: true });
mkdirSync(DESIGN_REFS, { recursive: true });

const STYLE_PROPS = [
  'fontSize', 'fontWeight', 'fontFamily', 'lineHeight', 'letterSpacing', 'color',
  'textTransform', 'textDecoration', 'backgroundColor', 'background',
  'padding', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
  'margin', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
  'width', 'height', 'maxWidth', 'minWidth', 'maxHeight', 'minHeight',
  'display', 'flexDirection', 'justifyContent', 'alignItems', 'gap',
  'gridTemplateColumns', 'gridTemplateRows',
  'borderRadius', 'border', 'borderTop', 'borderBottom', 'borderLeft', 'borderRight',
  'boxShadow', 'overflow', 'overflowX', 'overflowY',
  'position', 'top', 'right', 'bottom', 'left', 'zIndex',
  'opacity', 'transform', 'transition', 'cursor',
  'objectFit', 'objectPosition', 'mixBlendMode', 'filter', 'backdropFilter',
  'whiteSpace', 'textOverflow', 'WebkitLineClamp'
];

async function extractPageData(page) {
  return page.evaluate((props) => {
    function extractStyles(element) {
      const cs = getComputedStyle(element);
      const styles = {};
      props.forEach(p => {
        const v = cs[p];
        if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)') {
          styles[p] = v;
        }
      });
      return styles;
    }

    const images = [...document.querySelectorAll('img')].map(img => ({
      src: img.src || img.currentSrc,
      alt: img.alt,
      width: img.naturalWidth,
      height: img.naturalHeight,
      parentClasses: img.parentElement?.className?.toString?.() || '',
      position: getComputedStyle(img).position,
      zIndex: getComputedStyle(img).zIndex,
    }));

    const videos = [...document.querySelectorAll('video')].map(v => ({
      src: v.src || v.querySelector('source')?.src,
      poster: v.poster,
      autoplay: v.autoplay,
      loop: v.loop,
      muted: v.muted,
    }));

    const backgroundImages = [...document.querySelectorAll('*')].filter(el => {
      const bg = getComputedStyle(el).backgroundImage;
      return bg && bg !== 'none';
    }).slice(0, 100).map(el => ({
      url: getComputedStyle(el).backgroundImage,
      element: el.tagName + '.' + (el.className?.toString?.().split(' ')[0] || ''),
    }));

    const fonts = [...new Set([...document.querySelectorAll('*')].slice(0, 300).map(el => getComputedStyle(el).fontFamily))];

    const favicons = [...document.querySelectorAll('link[rel*="icon"]')].map(l => ({
      href: l.href,
      sizes: l.sizes?.toString?.() || '',
      rel: l.rel,
    }));

    const fontLinks = [...document.querySelectorAll('link[rel="stylesheet"], link[as="font"], link[href*="font"]')].map(l => ({
      href: l.href,
      rel: l.rel,
    }));

    const svgs = [...document.querySelectorAll('svg')].slice(0, 50).map((svg, i) => ({
      index: i,
      classes: svg.className?.baseVal || svg.getAttribute('class') || '',
      viewBox: svg.getAttribute('viewBox'),
      outerHTML: svg.outerHTML.slice(0, 500),
    }));

    // Section detection via headings and major containers
    const sections = [];
    const headings = [...document.querySelectorAll('h1, h2, h3, section, [data-section]')];
    headings.forEach((el, i) => {
      const rect = el.getBoundingClientRect();
      sections.push({
        index: i,
        tag: el.tagName.toLowerCase(),
        text: el.textContent?.trim().slice(0, 100),
        classes: el.className?.toString?.().slice(0, 100) || '',
        top: rect.top + window.scrollY,
        height: rect.height,
        id: el.id || null,
      });
    });

    // Check for smooth scroll libraries
    const scrollLibs = {
      lenis: !!document.querySelector('.lenis'),
      locomotive: !!document.querySelector('.locomotive-scroll'),
      bodyClasses: document.body.className,
      htmlClasses: document.documentElement.className,
    };

    // Color palette from key elements
    const colorSamples = {};
    const sampleSelectors = ['body', 'h1', 'h2', 'h3', 'p', 'a', 'button', 'nav', 'header', 'footer'];
    sampleSelectors.forEach(sel => {
      const el = document.querySelector(sel);
      if (el) {
        const cs = getComputedStyle(el);
        colorSamples[sel] = {
          color: cs.color,
          backgroundColor: cs.backgroundColor,
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
        };
      }
    });

    // Nav/header extraction
    const header = document.querySelector('header, nav, [role="banner"]');
    let headerData = null;
    if (header) {
      headerData = {
        tag: header.tagName.toLowerCase(),
        classes: header.className?.toString?.() || '',
        styles: extractStyles(header),
        links: [...header.querySelectorAll('a')].map(a => ({
          text: a.textContent?.trim(),
          href: a.href,
        })),
        buttons: [...header.querySelectorAll('button')].map(b => ({
          text: b.textContent?.trim(),
        })),
      };
    }

    return {
      title: document.title,
      images,
      videos,
      backgroundImages,
      fonts,
      favicons,
      fontLinks,
      svgCount: document.querySelectorAll('svg').length,
      svgs,
      sections,
      scrollLibs,
      colorSamples,
      headerData,
      pageHeight: document.documentElement.scrollHeight,
      metaDescription: document.querySelector('meta[name="description"]')?.content || '',
    };
  }, STYLE_PROPS);
}

async function extractStylesForSelector(page, selector) {
  return page.evaluate(({ selector, props }) => {
    const el = document.querySelector(selector);
    if (!el) return { error: 'Element not found: ' + selector };

    function extractStyles(element) {
      const cs = getComputedStyle(element);
      const styles = {};
      props.forEach(p => {
        const v = cs[p];
        if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)') {
          styles[p] = v;
        }
      });
      return styles;
    }

    function walk(element, depth) {
      if (depth > 5) return null;
      const children = [...element.children];
      return {
        tag: element.tagName.toLowerCase(),
        classes: element.className?.toString?.().split(' ').slice(0, 8).join(' ') || '',
        text: element.childNodes.length === 1 && element.childNodes[0].nodeType === 3
          ? element.textContent.trim().slice(0, 200) : null,
        styles: extractStyles(element),
        images: element.tagName === 'IMG' ? {
          src: element.src,
          alt: element.alt,
          naturalWidth: element.naturalWidth,
          naturalHeight: element.naturalHeight,
        } : null,
        childCount: children.length,
        children: children.slice(0, 25).map(c => walk(c, depth + 1)).filter(Boolean),
      };
    }

    return walk(el, 0);
  }, { selector, props: STYLE_PROPS });
}

async function scrollAndCaptureBehaviors(page) {
  const behaviors = [];

  // Initial header state
  const headerInitial = await page.evaluate(() => {
    const header = document.querySelector('header, nav, [role="banner"]');
    if (!header) return null;
    const cs = getComputedStyle(header);
    return {
      scrollY: window.scrollY,
      backgroundColor: cs.backgroundColor,
      boxShadow: cs.boxShadow,
      backdropFilter: cs.backdropFilter,
      position: cs.position,
      transform: cs.transform,
      opacity: cs.opacity,
    };
  });

  // Scroll through page in steps
  const pageHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const viewportHeight = await page.evaluate(() => window.innerHeight);
  const steps = Math.ceil(pageHeight / (viewportHeight * 0.5));

  for (let i = 0; i <= steps; i++) {
    const scrollY = Math.min(i * viewportHeight * 0.5, pageHeight);
    await page.evaluate(y => window.scrollTo(0, y), scrollY);
    await page.waitForTimeout(300);

    const state = await page.evaluate(() => {
      const header = document.querySelector('header, nav, [role="banner"]');
      const visibleSections = [...document.querySelectorAll('h2, h3')].filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.top >= 0 && rect.top < window.innerHeight;
      }).map(el => el.textContent?.trim().slice(0, 80));

      return {
        scrollY: window.scrollY,
        header: header ? {
          backgroundColor: getComputedStyle(header).backgroundColor,
          boxShadow: getComputedStyle(header).boxShadow,
          backdropFilter: getComputedStyle(header).backdropFilter,
          transform: getComputedStyle(header).transform,
        } : null,
        visibleSections,
      };
    });

    behaviors.push(state);
  }

  // Reset scroll
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);

  return { headerInitial, scrollBehaviors: behaviors };
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to', URL);
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2000);

  // Desktop screenshot
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: join(DESIGN_REFS, 'full-page-desktop-1440.png'),
    fullPage: true,
  });
  console.log('Desktop screenshot saved');

  // Mobile screenshot
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2000);
  await page.screenshot({
    path: join(DESIGN_REFS, 'full-page-mobile-390.png'),
    fullPage: true,
  });
  console.log('Mobile screenshot saved');

  // Back to desktop for extraction
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(2000);

  const pageData = await extractPageData(page);
  writeFileSync(join(RESEARCH, 'page-data.json'), JSON.stringify(pageData, null, 2));
  console.log('Page data extracted');

  const behaviors = await scrollAndCaptureBehaviors(page);
  writeFileSync(join(RESEARCH, 'behaviors-raw.json'), JSON.stringify(behaviors, null, 2));
  console.log('Behaviors captured');

  // Try common selectors for major sections
  const selectors = ['header', 'nav', 'main', 'footer', 'section', '[class*="hero"]', '[class*="Hero"]'];
  const sectionStyles = {};
  for (const sel of selectors) {
    const count = await page.locator(sel).count();
    if (count > 0) {
      sectionStyles[sel] = await extractStylesForSelector(page, sel);
    }
  }
  writeFileSync(join(RESEARCH, 'section-styles.json'), JSON.stringify(sectionStyles, null, 2));

  // Get HTML structure summary
  const htmlSummary = await page.evaluate(() => {
    function summarize(el, depth = 0) {
      if (depth > 3) return null;
      const children = [...el.children].map(c => summarize(c, depth + 1)).filter(Boolean);
      return {
        tag: el.tagName.toLowerCase(),
        id: el.id || undefined,
        classes: el.className?.toString?.().slice(0, 80) || undefined,
        childCount: el.children.length,
        textPreview: depth <= 1 ? el.textContent?.trim().slice(0, 100) : undefined,
        children: children.length ? children : undefined,
      };
    }
    return summarize(document.body);
  });
  writeFileSync(join(RESEARCH, 'dom-summary.json'), JSON.stringify(htmlSummary, null, 2));

  await browser.close();
  console.log('Inspection complete');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
