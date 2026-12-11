// Revision 1.0 | 2026-12-11 | Codex | Measure focus, chart labels, and visible toast colors.
// Revision 1.1 | 2026-12-11 | Codex | Measure overlaps for X-axis month labels only.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';

const ppp = path.resolve('PPP');
const browser = await chromium.launch();
const result = { started: new Date().toISOString(), toast: {}, chartLabels: {} };
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, timezoneId: 'Asia/Singapore' });
  await page.clock.setFixedTime(new Date('2026-12-11T12:00:00+08:00'));
  await page.goto(pathToFileURL(path.join(ppp, 'Procurement-Dashboard.html')).href);
  await page.locator('.cw-input').setInputFiles(path.join(ppp, 'TWRP C3B2 - Procurement Package Plan.xlsx'));
  await page.locator('#dash').waitFor({ state: 'visible' });
  const first = page.locator('#kpis .kpi').first();
  await first.focus();
  result.kpi = await page.evaluate(() => {
    const tip = document.querySelector('.chart-tip');
    const cards = [...document.querySelectorAll('#kpis .kpi')];
    return { focused: document.activeElement === cards[0], shown: tip?.classList.contains('show'),
      liveText: tip?.textContent, descriptions: cards.map(card => ({ name: card.getAttribute('aria-label'), text: card.dataset.tip.replace(/<[^>]+>/g, ' ') })) };
  });
  await page.locator('.sb-item[data-page="schedule"]').click();
  for (const width of [1440, 1024, 430]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(250);
    result.chartLabels[width] = await page.locator('#svg-po').evaluate(svg => {
      const ticks = [...svg.querySelectorAll('.chart-tick[data-tip]')].map(label => label.getBoundingClientRect());
      const intersections = ticks.slice(1).filter((tick, i) => tick.left < ticks[i].right
        && tick.right > ticks[i].left && tick.top < ticks[i].bottom && tick.bottom > ticks[i].top).length;
      const x = svg.getBoundingClientRect();
      return { ticks: ticks.length, adjacentOverlaps: intersections, width: x.width,
        parentWidth: svg.parentElement.clientWidth };
    });
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const theme of ['light', 'dark', 'sky', 'ocean', 'presentation', 'contrast']) {
    await page.evaluate(theme => {
      if (theme === 'light') document.documentElement.removeAttribute('data-theme');
      else document.documentElement.dataset.theme = theme;
    }, theme);
    await page.waitForTimeout(350);
    result.toast[theme] = {};
    for (const kind of ['info', 'warning', 'error', 'success']) {
      await page.evaluate(kind => {
        const node = document.querySelector('#toast');
        node.className = `toast show toast-${kind}`;
        node.textContent = 'Audit sample';
      }, kind);
      await page.waitForTimeout(300);
      result.toast[theme][kind] = await page.locator('#toast').evaluate(node => {
        const state = getComputedStyle(node);
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const context = canvas.getContext('2d');
        const luminance = color => {
          context.clearRect(0, 0, 1, 1);
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          const channels = [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255);
          const linear = channels.map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
          return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
        };
        const colors = [luminance(state.color), luminance(state.backgroundColor)].sort((a, b) => a - b);
        return { ratio: (colors[1] + 0.05) / (colors[0] + 0.05), opacity: state.opacity };
      });
    }
  }
} finally {
  result.finished = new Date().toISOString();
  await browser.close();
  console.log(JSON.stringify(result, null, 2));
}
