#!/usr/bin/env node
// Screenshot a real article as a "news card": headline + the paragraph holding
// the quoted phrase, with that phrase marked in yellow highlighter.
// Usage: node capture_card.js <url> "<exact phrase>" <out.png> [--full]
// Exit 2 = page loaded but phrase not found (screenshot of headline area still saved).
const { chromium } = require('playwright');

(async () => {
  const [url, phrase, out, flag] = process.argv.slice(2);
  if (!url || !phrase || !out) {
    console.error('usage: node capture_card.js <url> "<phrase>" <out.png> [--full]');
    process.exit(1);
  }
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 540, height: 1100 }, deviceScaleFactor: 2,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
    locale: 'en-IN',
  });
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(3000);
  } catch (e) {
    console.error('load failed:', e.message);
    await browser.close();
    process.exit(3);
  }

  const result = await page.evaluate((phrase) => {
    // Strip overlays: fixed/sticky elements, cookie banners, ads.
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el);
      if ((cs.position === 'fixed' || cs.position === 'sticky') && el.tagName !== 'HTML') el.remove();
    }
    document.querySelectorAll('iframe, [id*="cookie" i], [class*="cookie" i], [class*="consent" i], [id*="ad-" i], [class*="advert" i], ' +
      '[class*="banner" i], [id*="banner" i], [class*="donat" i], [id*="donat" i], [class*="newsletter" i], ' +
      '[class*="subscribe" i], [class*="popup" i], [class*="modal" i], [role="dialog"], [class*="paywall" i], ' +
      '[class*="sitenotice" i], [id*="sitenotice" i], [class*="hatnote" i], aside, nav, header:not(:has(h1))')
      .forEach((el) => { if (el !== document.body && el !== document.documentElement && !el.querySelector('h1')) el.remove(); });
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'auto';

    const norm = (s) => s.replace(/\s+/g, ' ').trim().toLowerCase();
    const target = norm(phrase);
    const h1 = document.querySelector('h1');
    const headline = h1 ? h1.innerText.trim() : document.title;

    // Find smallest block element whose text contains the phrase.
    let best = null;
    for (const el of document.querySelectorAll('p, li, h1, h2, h3, blockquote, div, span, td')) {
      const visible = el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
      if (visible && norm(el.innerText || '').includes(target)) {
        if (!best || (el.innerText.length < best.innerText.length)) best = el;
      }
    }
    if (!best) return { found: false, headline };

    // Wrap the phrase in a highlighter <mark> via a text-node walk.
    const walker = document.createTreeWalker(best, NodeFilter.SHOW_TEXT);
    let nodes = [], full = '';
    while (walker.nextNode()) { nodes.push([walker.currentNode, full.length]); full += walker.currentNode.nodeValue; }
    const idx = full.toLowerCase().replace(/\s/g, ' ').indexOf(phrase.toLowerCase().replace(/\s+/g, ' ').trim());
    if (idx >= 0) {
      const end = idx + phrase.trim().length;
      for (const [node, off] of nodes) {
        const s = Math.max(idx, off), e = Math.min(end, off + node.nodeValue.length);
        if (s >= e) continue;
        const range = document.createRange();
        range.setStart(node, s - off); range.setEnd(node, e - off);
        const mark = document.createElement('mark');
        mark.style.cssText = 'background:#FFE234;color:#111;padding:0;-webkit-box-decoration-break:clone;box-decoration-break:clone;';
        range.surroundContents(mark);
      }
    } else {
      best.style.background = '#FFE234';
    }
    best.setAttribute('data-card-target', '1');
    if (h1) h1.setAttribute('data-card-head', '1');
    return { found: true, headline, paragraph: best.innerText.trim().slice(0, 500) };
  }, phrase);

  if (flag === '--full') {
    await page.screenshot({ path: out, fullPage: true });
  } else {
    // Two crops: the highlighted paragraph (<out>) and the headline (<out>_head.png),
    // so unrelated page furniture between them never ends up in the card.
    const shoot = async (sel, path, padTop, padBottom) => {
      const el = await page.$(sel);
      if (!el) return false;
      await el.scrollIntoViewIfNeeded({ timeout: 5000 }).catch(() => {});
      const b = await el.boundingBox();
      const sy = await page.evaluate(() => window.scrollY);
      if (!b) return false;
      const y = Math.max(0, b.y + sy - padTop);
      await page.screenshot({ path, fullPage: true,
        clip: { x: 0, y, width: 540, height: Math.min(1600, b.height + padTop + padBottom) } });
      return true;
    };
    const ok = await shoot('[data-card-target]', out, 6, 8);
    if (!ok) await page.screenshot({ path: out });
    await shoot('[data-card-head]', out.replace(/\.png$/i, '') + '_head.png', 20, 48);
  }
  console.log(JSON.stringify({ url, out, ...result }, null, 1));
  await browser.close();
  process.exit(result.found ? 0 : 2);
})();
