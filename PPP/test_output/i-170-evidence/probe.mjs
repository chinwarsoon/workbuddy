import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const pwEntry = path.resolve(root, 'harness-layout/node_modules/playwright/index.mjs');
const { chromium } = await import(pathToFileURL(pwEntry).href);
const htmlPath = path.resolve(root, 'PPP/Procurement-Dashboard.html');
const workbookPath = path.resolve(root, 'PPP/TWRP C3B2 - Procurement Package Plan.xlsx');
const outPath = path.resolve(here, 'probe-results.json');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.context().setOffline(true);
const errors = [];
page.on('pageerror', e => errors.push(e.message));

const workbookBytes = Array.from(fs.readFileSync(workbookPath));
const load = async () => {
  await page.evaluate(async bytes => {
    const file = new File([new Uint8Array(bytes).buffer], 'workbook.xlsx',
      { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    await window._loadFile(file);
  }, workbookBytes);
  await page.waitForSelector('#dash:not(.hidden)', { timeout: 20000 });
  await page.waitForTimeout(300);
};
const goto = async name => {
  await page.click(`.sb-item[data-page="${name}"]`).catch(() => {});
  await page.waitForTimeout(160);
};
const visible = async () => page.evaluate(() => {
  const all = [...document.querySelectorAll('#dash button')];
  return all.filter(el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden';
  });
});

await page.goto(pathToFileURL(htmlPath).href);
await load();

const result = { toolVersion: process.version, errors, clauses: {} };

result.clauses['2'] = {};
for (const p of ['schedule', 'overdue', 'quality', 'reference']) {
  await goto(p);
  result.clauses['2'][p] = await page.evaluate(() => [...document.querySelectorAll('#dash button')]
    .filter(el => (el.textContent || '').trim().length > 2 && el.getBoundingClientRect().height > 0)
    .map(el => ({ text: el.textContent.trim().slice(0, 28), height: +el.getBoundingClientRect().height.toFixed(1), disabled: el.disabled === true })));
}
result.clauses['2'].allTextActionsAtLeast32 = Object.values(result.clauses['2'])
  .flat().every(item => item.height >= 32);

result.clauses['5'] = { states: {} };
const nameless = () => page.evaluate(() => {
  const nameOf = el => {
    const labels = el.labels ? [...el.labels].map(l => l.textContent.trim()).join(' ') : '';
    const labelled = el.getAttribute('aria-labelledby')?.split(/\s+/).map(id => document.getElementById(id)?.textContent || '').join(' ').trim();
    return [el.getAttribute('aria-label'), labelled, el.getAttribute('title'), labels, el.getAttribute('placeholder'), (el.textContent || '').trim()]
      .find(v => v && v.trim()) || '';
  };
  return [...document.querySelectorAll('button, input, select, [role="button"]')]
    .filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; })
    .filter(el => !nameOf(el))
    .map(el => ({ tag: el.tagName, cls: el.className, id: el.id }));
});
result.clauses['5'].states.dashboard = await nameless();
await page.click('#settingsBtn').catch(() => {});
await page.waitForTimeout(120);
result.clauses['5'].states.settings = await nameless();
await page.keyboard.press('Escape');
await page.click('#tfBtn').catch(() => {});
await page.waitForTimeout(120);
result.clauses['5'].states.category = await nameless();
await page.keyboard.press('Escape');
result.clauses['5'].namelessTotal = Object.values(result.clauses['5'].states).reduce((n, a) => n + a.length, 0);

await goto('quality');
const kpiBefore = await page.locator('#kpis').innerText();
const issueRowsBefore = await page.locator('#vtable tbody tr').count();
const ruleRowsBefore = await page.locator('#vrefTable tbody tr').count();
const codes = await page.locator('#vCodeFilter option').evaluateAll(opts => opts.map(o => o.value).filter(Boolean));
const filterCode = codes[0] || '';
if (filterCode) {
  await page.evaluate(code => {
    const sel = document.querySelector('#vCodeFilter');
    sel.value = code;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  }, filterCode);
  await page.waitForTimeout(180);
}
const kpiAfter = await page.locator('#kpis').innerText();
const issueRowsAfter = await page.locator('#vtable tbody tr').count();
const ruleRowsAfter = await page.locator('#vrefTable tbody tr').count();
let csvRows = null;
if (filterCode) {
  const [download] = await Promise.all([
    page.waitForEvent('download', { timeout: 10000 }),
    page.evaluate(() => document.querySelector('#vExport')?.click()),
  ]);
  const file = await download.path();
  csvRows = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/).length - 1;
  await page.evaluate(() => {
    const sel = document.querySelector('#vCodeFilter');
    sel.value = '';
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  });
}
result.clauses['8'] = {
  filterCode,
  kpiUnchanged: kpiBefore === kpiAfter,
  ruleTableUnchanged: ruleRowsBefore === ruleRowsAfter,
  issueRowsBefore,
  issueRowsAfter,
  csvRows,
  csvMatchesVisible: csvRows === issueRowsAfter,
};

const splitProbe = async p => {
  await goto(p);
  return page.evaluate(() => {
    const tables = [...document.querySelectorAll('#dash table.ds-table')].filter(t => t.getBoundingClientRect().width > 0);
    return tables.map(t => {
      const heads = [...t.querySelectorAll('thead [data-col-id]')];
      const bodies = [...t.querySelectorAll('tbody [data-col-id]')];
      const byId = new Map(heads.map(h => [h.dataset.colId, h.getBoundingClientRect().width]));
      const deltas = bodies.map(b => {
        const w = byId.get(b.dataset.colId);
        return w === undefined ? null : Math.abs(w - b.getBoundingClientRect().width);
      }).filter(v => v !== null);
      const r = t.getBoundingClientRect();
      return { id: t.id, family: t.className, maxColumnDelta: deltas.length ? +Math.max(...deltas).toFixed(2) : null,
        fitsViewport: r.left >= -1 && r.right <= window.innerWidth + 1 };
    });
  });
};
result.clauses['11'] = {};
for (const p of ['schedule', 'overdue', 'quality', 'reference']) result.clauses['11'][p] = await splitProbe(p);

result.clauses['26'] = {};
for (const p of ['schedule', 'overdue', 'quality', 'reference']) {
  await goto(p);
  result.clauses['26'][p] = await page.evaluate(() => ({
    boards: document.querySelectorAll('#dash .c-card').length,
    plotZones: document.querySelectorAll('#dash .plot-zone').length,
    tables: [...document.querySelectorAll('#dash table.ds-table')].map(t => {
      const s = getComputedStyle(t);
      return { id: t.id, borderWidth: s.borderTopWidth, radius: s.borderTopLeftRadius };
    }),
  }));
}

result.clauses['33'] = {};
result.clauses['34'] = {};
result.clauses['41'] = {};
for (const p of ['schedule', 'overdue', 'quality', 'reference']) {
  await goto(p);
  result.clauses['33'][p] = await page.evaluate(() => [...document.querySelectorAll('#dash .table-tools')].map(row => {
    const r = row.getBoundingClientRect();
    const left = row.querySelector('.tools-left, .tools-l');
    const right = row.querySelector('.tools-right');
    return { panel: row.closest('section')?.id || '', left: left ? +(left.getBoundingClientRect().left - r.left).toFixed(1) : null,
      rightGap: right ? +(r.right - right.getBoundingClientRect().right).toFixed(1) : null };
  }));
  result.clauses['34'][p] = await page.evaluate(() => [...document.querySelectorAll('#dash .pchip')].map(c => c.textContent.trim().replace(/\s+/g, ' ')));
  result.clauses['41'][p] = await page.evaluate(() => [...document.querySelectorAll('#dash .table-tools')]
    .filter(row => {
      const panel = row.closest('section')?.id;
      return row.closest('.c-card')?.querySelector('table') || (panel && document.querySelector('#' + panel + ' table'));
    })
    .map(row => {
      const acts = [...row.querySelectorAll('button')].map(b => b.dataset.act || b.textContent.trim().slice(0, 12));
      const csv = acts.indexOf('csv');
      const image = acts.findIndex(a => /^(png|copy|clipboard)$/i.test(a));
      return { panel: row.closest('section')?.id || '', acts, csvBeforeImage: csv >= 0 && (image < 0 || csv < image) };
    }));
}

await goto('schedule');
result.clauses['37'] = await page.evaluate(() => {
  const svg = document.querySelector('#svg-po');
  const plot = svg?.querySelector('.plot-zone')?.getBoundingClientRect();
  const ticks = [...svg.querySelectorAll('.chart-tick[data-tip]')].map(t => t.getBoundingClientRect());
  const legend = [...svg.querySelectorAll('.po-legend-label')].map(t => t.getBoundingClientRect());
  const overlaps = ticks.slice(1).filter((t, i) => t.left < ticks[i].right).length;
  return { ticks: ticks.length, overlaps,
    leftInset: plot && legend.length ? +(Math.min(...legend.map(r => r.left)) - plot.left).toFixed(1) : null,
    rightInset: plot && legend.length ? +(plot.right - Math.max(...legend.map(r => r.right))).toFixed(1) : null,
    periodText: document.querySelector('#poWinMsg')?.textContent || '' };
});

result.clauses['40'] = {};
for (const p of ['schedule', 'overdue', 'quality', 'reference']) {
  await goto(p);
  result.clauses['40'][p] = await page.evaluate(() => [...document.querySelectorAll('#dash table.ds-table thead th')].slice(0, 4).map(th => {
    const s = getComputedStyle(th);
    return { bg: s.backgroundColor, fg: s.color, size: s.fontSize, weight: s.fontWeight };
  }));
}

result.clauses['55'] = {};
await goto('overdue');
result.clauses['55'].numericBody = await page.evaluate(() => {
  const cells = [...document.querySelectorAll('#dash td')]
    .filter(td => /^-?\d[\d,]*(?:\.\d+)?%?$/.test((td.textContent || '').trim()));
  const cell = cells[0];
  const style = cell ? getComputedStyle(cell) : null;
  return { samples: cells.length, sample: cell?.textContent.trim() || null,
    align: style?.textAlign, variant: style?.fontVariantNumeric };
});
await goto('schedule');
result.clauses['55'].tickSizesByPreset = {};
for (const preset of ['All', '6M']) {
  await page.evaluate(name => document.querySelector(`#poWin [data-c1preset="${name}"]`)?.click(), preset);
  await page.waitForTimeout(120);
  result.clauses['55'].tickSizesByPreset[preset] = await page.evaluate(() =>
    [...new Set([...document.querySelectorAll('#svg-po .chart-tick')].map(t => getComputedStyle(t).fontSize))]);
}

await page.goto(pathToFileURL(htmlPath).href);
await page.waitForSelector('.cw-screen');
result.clauses['45'] = await page.evaluate(async bytes => {
  const heights = [];
  const root = document.getElementById('welcome');
  const obs = new MutationObserver(() => {
    const box = document.querySelector('.cw-box');
    if (box) heights.push(+box.getBoundingClientRect().height.toFixed(1));
  });
  obs.observe(root, { subtree: true, childList: true, attributes: true, characterData: true });
  const before = document.querySelector('.cw-box')?.getBoundingClientRect().height;
  const file = new File([new Uint8Array(bytes).buffer], 'workbook.xlsx',
    { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  window._loadFile(file);
  await new Promise(resolve => setTimeout(resolve, 900));
  obs.disconnect();
  const box = document.querySelector('.cw-box');
  return { before: +before?.toFixed(1), observed: [...new Set(heights)],
    overflow: box ? getComputedStyle(box).overflow : null };
}, workbookBytes);

result.summary = {
  clause2: result.clauses['2'].allTextActionsAtLeast32,
  clause5: result.clauses['5'].namelessTotal,
  clause8: result.clauses['8'].kpiUnchanged && result.clauses['8'].ruleTableUnchanged && result.clauses['8'].csvMatchesVisible,
  clause37: result.clauses['37'].overlaps === 0,
};

fs.writeFileSync(outPath, JSON.stringify(result, null, 2) + '\n');
await browser.close();
console.log(`Wrote ${outPath}`);
console.log(JSON.stringify(result.summary, null, 2));
