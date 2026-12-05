import path from 'node:path';
import { openDashboard } from './browser-helper.mjs';

const workbook = path.resolve('TWRP C3B2 - Master Document List.xlsx');
const { browser, page, errors } = await openDashboard(workbook, { width: 1440, height: 900 });
const rows = [];

for (const vp of [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1000, height: 900 },
  { name: 'tablet', width: 880, height: 900 },
  { name: 'mobile', width: 390, height: 844 }
]) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.waitForTimeout(100);
  rows.push(await page.evaluate(vp => {
    const grid = document.querySelector('#kpiPanel .kpis');
    const card = grid?.querySelector('.kpi');
    const value = card?.querySelector('.v');
    const cs = card ? getComputedStyle(card) : null;
    const vs = value ? getComputedStyle(value) : null;
    return {
      section: 'kpi',
      viewport: vp.name,
      columns: grid ? getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length : null,
      valueFontSize: vs ? vs.fontSize : null,
      borderTopWidth: cs ? cs.borderTopWidth : null,
      childCount: grid ? grid.children.length : null,
      cardWidth: card ? Math.round(card.getBoundingClientRect().width) : null,
      cardHeight: card ? Math.round(card.getBoundingClientRect().height) : null,
      boxShadow: cs ? cs.boxShadow : null
    };
  }, vp));
}

await page.setViewportSize({ width: 1440, height: 900 });
const content = await page.evaluate(() => {
  const c = document.querySelector('[data-shell="content"]');
  if (!c) return null;
  const s = getComputedStyle(c);
  return { paddingTop: s.paddingTop, paddingLeft: s.paddingLeft, gap: s.rowGap };
});
rows.push({ section: 'panel-gap', ...content });

const filterLabels = await page.evaluate(() => [...document.querySelectorAll('.tf-btn')].map(b => b.textContent.replace(/\s+/g, ' ').trim()));
rows.push({ section: 'filter-dimensions', labels: filterLabels, unique: new Set(filterLabels).size === filterLabels.length });

console.log(JSON.stringify({ rows, errors }, null, 2));
await browser.close();
