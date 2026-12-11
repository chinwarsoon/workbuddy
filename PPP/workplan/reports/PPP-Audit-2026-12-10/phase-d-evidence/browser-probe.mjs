// Revision 1.0 | 2026-12-11 | Codex | Check PPP states missed by the layout harness.
// Revision 1.1 | 2026-12-11 | Codex | Record DOM row parity and wait for theme transitions.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from '../../../../../harness-layout/node_modules/playwright/index.mjs';

const ppp = path.resolve('PPP');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  await page.goto(pathToFileURL(path.join(ppp, 'Procurement-Dashboard.html')).href);
  await page.evaluate(() => {
    window.auditWelcome = [];
    new MutationObserver(() => {
      const root = document.querySelector('#welcome');
      const help = root?.querySelector('.cw-help');
      if (!help || !root.getClientRects().length) return;
      const disabled = [...root.querySelectorAll('button:disabled')].filter(button => button.getClientRects().length);
      if (disabled.length && !help.disabled) {
        window.auditWelcome.push({ enabledHelp: true, disabledButtons: disabled.map(button => button.textContent.trim()) });
      }
    }).observe(document.querySelector('#welcome'), { subtree: true, childList: true, attributes: true });
  });
  await page.locator('.cw-input').setInputFiles(path.join(ppp, 'TWRP C3B2 - Procurement Package Plan.xlsx'));
  await page.locator('#dash').waitFor({ state: 'visible' });
  const result = await page.evaluate(() => ({
    welcomeObserved: window.auditWelcome.slice(0, 3),
    genericNavigation: document.querySelectorAll('.nav-item[data-page]').length,
    pppNavigation: [...document.querySelectorAll('.sb-item[data-page]')].map(node => node.dataset.page),
  }));

  result.zebra = [];
  for (const id of result.pppNavigation) {
    await page.locator(`.sb-item[data-page="${id}"]`).click();
    const tables = await page.evaluate(() => {
      const probe = document.createElement('div');
      probe.style.background = 'var(--ds-zebra)';
      document.body.append(probe);
      const expected = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return [...document.querySelectorAll('table.ds-table')].filter(table => table.offsetHeight && table.tBodies.length)
        .flatMap(table => {
          const rows = [...table.tBodies[0].rows].filter(row => row.offsetHeight && !row.classList.contains('sub') && !row.querySelector('td.empty'));
          const cell = rows[1]?.querySelector('td:not(.ds-pinned):not(.col-active):not(.cell-hover)');
          if (!cell) return [];
          let actual = 'transparent';
          for (let node = cell; node && node !== document.body; node = node.parentElement) {
            const bg = getComputedStyle(node).backgroundColor;
            if (bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') { actual = bg; break; }
          }
          const evenRow = rows.find(row => row.matches(':nth-child(even)'));
          const evenStyle = evenRow ? getComputedStyle(evenRow).backgroundColor : null;
          return [{ panel: table.closest('section')?.id, expected, actual, matches: actual === expected,
            eligibleRowIndex: rows[1].sectionRowIndex, evenRowIndex: evenRow?.sectionRowIndex ?? null, evenStyle }];
        });
    });
    result.zebra.push({ page: id, tables });
  }

  result.toast = [];
  for (const theme of ['light', 'dark', 'sky', 'ocean', 'presentation', 'contrast']) {
    await page.evaluate(theme => {
      if (theme === 'light') document.documentElement.removeAttribute('data-theme');
      else document.documentElement.dataset.theme = theme;
    }, theme);
    await page.waitForTimeout(350);
    await page.locator('#exportBtn').click();
    await Promise.all([
      page.waitForEvent('download'),
      page.locator('#exportMenu [data-export="xlsx"]').click(),
    ]);
    await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('#toast.show')).opacity) >= 0.99);
    const measured = await page.locator('#toast').evaluate(toast => {
      const style = getComputedStyle(toast);
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 1;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      const luminance = color => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 1, 1);
        const rgb = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).map(v => v / 255);
        const linear = rgb.map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
      };
      const pair = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => a - b);
      return { text: toast.textContent, className: toast.className, foreground: style.color, background: style.backgroundColor,
        opacity: style.opacity, ratio: (pair[1] + 0.05) / (pair[0] + 0.05) };
    });
    result.toast.push({ theme, ...measured });
  }
  console.log(JSON.stringify(result, null, 2));
} finally {
  await browser.close();
}
