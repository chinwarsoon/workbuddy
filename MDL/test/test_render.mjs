// Revision 1.13 | 2026-12-18 | CodeBuddy (AI) | I-189/I-190 — holiday hints in Help and tooltips; archive cleanup checks.
// Revision 1.12 | 2026-12-18 | CodeBuddy (AI) | I-188 — chooser closes on click-away and Escape.
// Revision 1.11 | 2026-12-18 | CodeBuddy (AI) | I-187 — tooltip and at-risk checks for Code-sheet review durations.
// Revision 1.10 | 2026-12-08 | CodeBuddy (AI) | I-182 — direct probes for spec assertions 2, 5, 6, 20, 29 and 31; chip and workbook hooks for 34.
// Revision 1.9 | 2026-12-04 | CodeBuddy (AI) | I-172 — assert exportTheme() resolves the active header pair and generated S-curve/matrix markup contains no legacy color literals.
// Revision 1.8 | 2026-12-01 | CodeBuddy (AI) | Spec rev 1.121 / I-171 — assert theme text pairs, matched banners and toasts, verified control fills, and theme-resolved SVG text.
// Revision 1.6 | 2026-11-28 | CodeBuddy (AI) | Table-header assertion follows the themed --thead-bg / --thead-fg contract instead of the retired navy literal.
// Revision 1.5 | 2026-11-27 | AWS Quick (AI) | I-165 — top-bar Help test reads the header element; the logo data URI made the fixed 900-character window too short.
// Revision 1.4 | 2026-11-27 | AWS Quick (AI) | I-165 — welcome 1.2.0 two-column markup: Choose may carry btn-primary; footer inside the task panel; Help in the top bar; guide panel with three steps.
// Revision 1.3 | 2026-11-27 | AWS Quick (AI) | I-165 — welcome 1.1.0 markup: drop area class is `cw-box cw-drop`, slot list class may carry a layout modifier.
// Revision 1.2 | 2026-11-26 | CodeBuddy (AI) | C-03 — assert the named group drop area and the current common version.
// Runtime regression test for the built MDL dashboard.
// Loads MDL-Dashboard.html, executes its <script type="module"> bundle under a jsdom
// + node-vm context, renders the real workbook, and asserts key DOM/Spec facts.
// Run from the MDL directory:  node test/test_render.mjs
import { JSDOM } from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const HTML = path.join(ROOT, 'MDL-Dashboard.html');
const XLSX = path.join(ROOT, 'TWRP C3B2 - Master Document List.xlsx');

const html = fs.readFileSync(HTML, 'utf8');
const commonVersion = JSON.parse(fs.readFileSync(new URL('../../common/manifest.json', import.meta.url), 'utf8')).version;
const scriptMatch = html.match(/<script type="module">([\s\S]*?)<\/script>/);
if (!scriptMatch) { console.error('FAIL: no module script found in bundle'); process.exit(1); }
// Expose the internals the test needs (the bundle strips exports during build).
let code = scriptMatch[1] + '\nglobalThis.__rd=renderDashboard; globalThis.__rx=readXlsx; globalThis.__bm=buildModel; globalThis.__dv=deriveView; globalThis.__kth=kpiTipHtml; globalThis.__gf=getFilterDefs; globalThis.__cmp=dsCmp; globalThis.__bw=buildWorkbook; globalThis.__wt=workbookTables; globalThis.__xp=xp; globalThis.__cem=curveExportMarkup; globalThis.__cs=()=>curveState; globalThis.__mrh=matrixReportHTML; globalThis.__setmm=v=>{matrixCurMonth=v;}; globalThis.__et=exportTheme;';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true });
const { window } = dom;
const ctx = {
  window, document: window.document, navigator: window.navigator, localStorage: window.localStorage,
  getComputedStyle: window.getComputedStyle.bind(window),
  HTMLElement: window.HTMLElement, Image: window.Image, XMLSerializer: window.XMLSerializer,
  Blob: window.Blob, URL: window.URL, console,
  requestAnimationFrame: cb => setTimeout(() => cb(Date.now()), 0),
  cancelAnimationFrame: id => clearTimeout(id),
  setTimeout, clearTimeout, TextDecoder, TextEncoder, URL: globalThis.URL, Response: globalThis.Response,
  WritableStream: globalThis.WritableStream, ReadableStream: globalThis.ReadableStream,
};
ctx.DecompressionStream = class {
  constructor() { this._c = []; let ctrl = null;
    this.writable = new globalThis.WritableStream({ write: c => this._c.push(Buffer.from(c)), close: () => { try { ctrl.enqueue(zlib.inflateRawSync(Buffer.concat(this._c))); ctrl.close(); } catch (e) { ctrl.error(e); } } });
    this.readable = new globalThis.ReadableStream({ start: c => { ctrl = c; } });
  }
};
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(code, ctx, { filename: 'bundle.js' });
// boot() rendered the welcome before the test replaces #app with dashboard markup.
const welcomeHtml = window.document.getElementById('app').innerHTML;

const buf = fs.readFileSync(XLSX);
const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const wb = await ctx.__rx(ab);
const model = ctx.__bm(wb, { workbookName: XLSX });
// I-180 fixtures: the frozen workbook has no excluded-stage rows and no chart month range.
// Add one excluded-stage row and one dated active row so the two contracts can be tested.
const seed = model.records.find(r => r.isActive);
if (seed) {
  model.records.push({ ...seed, stage: 'Deleted', isActive: false,
    fields: { ...seed.fields, Stage: 'Deleted' }, sourceTab: seed.sourceTab + '-EXCL', rownum: 900001 });
  model.records.push({ ...seed, stage: seed.stage || 'Process', isActive: true,
    fields: { ...seed.fields, 'Planned 1st Issue Date': '2026-01-15',
      'Forecast 1st Issue Date': '2026-02-15', 'Actual 1st Issue Date': '2026-01-20' },
    sourceTab: seed.sourceTab + '-CHART', rownum: 900002 });
}

ctx.__rd(window.document.getElementById('app'), model);
await new Promise(r => setTimeout(r, 400));

const D = window.document;
const checks = [];
const ok = (name, cond, extra = '') => checks.push({ name, pass: !!cond, extra });

// --- S-curve regression guard (I-48) ---
const curve = D.getElementById('curvePanel');
ok('Issue Progress panel renders an SVG', curve && curve.innerHTML.includes('<svg'));
ok('Issue Progress panel has no error box', curve && !curve.innerHTML.includes('panel-error'));

// --- status bar ---
const status = D.getElementById('statusBar');
ok('status bar shows no render issues', status && !status.textContent.includes('Render issues'));

// --- 8 numbered panels ---
ok('all 8 panels numbered', D.querySelectorAll('.panel[data-panel]').length === 8,
   `count=${D.querySelectorAll('.panel[data-panel]').length}`);

// --- Rev 1.96 shell increment ---
ok('shell markers present', ['titlebar','menubar','left-sidebar','content','statusbar','warnings','filter-area','body'].every(z => !!D.querySelector(`[data-shell="${z}"]`)));
ok('warning area is inside content', !!D.querySelector('[data-shell="content"] #errBanner'));
ok('sidebar toggle and resizer present', !!D.querySelector('[data-shell-toggle="left-sidebar"]') && !!D.querySelector('[data-shell-resize="left-sidebar"]'));
ok('left sidebar has the five MDL pages', ['Overview','Progress','Overdue','Validation','Documents'].every(p => !!D.querySelector(`[data-shell="left-sidebar"] [data-page="${p}"]`)));
ok('Breakdown is not in MDL sidebar', !D.querySelector('[data-shell="left-sidebar"] [data-page="Breakdown"]'));
ok('active page label shown in title bar', D.getElementById('activePageLabel')?.textContent.trim() === 'Overview');
ok('Print / Save PDF control removed', !html.includes('Print / Save PDF') && !D.getElementById('aPrint'));
ok('top menu Export present', !!D.getElementById('exportWorkbook'));
ok('per-page panel membership present', D.querySelectorAll('.panel[data-page]').length === 8,
   `count=${D.querySelectorAll('.panel[data-page]').length}`);
const settingsBtn = D.getElementById('settingsBtn');
if(settingsBtn) settingsBtn.click();
const layoutSel = D.querySelector('[data-setting="layout"]');
ok('Settings layout select has one/two/three', !!layoutSel && [...layoutSel.options].map(o=>o.value).join(',') === 'one,two,three');
const fontScaleSel = D.querySelector('[data-setting="fontScale"]');
ok('Settings font scale select has small/normal/large', !!fontScaleSel && [...fontScaleSel.options].map(o=>o.value).join(',') === 'small,normal,large');
if(fontScaleSel){ fontScaleSel.value='large'; fontScaleSel.dispatchEvent(new window.Event('change')); }
ok('font scale persists and applies to body', D.body.dataset.fontScale==='large' && window.localStorage.getItem('mdl_fontScale')==='large');
if(window.localStorage.getItem('mdl_fontScale')) window.localStorage.removeItem('mdl_fontScale');
if(D.querySelector('.help-modal .close')) D.querySelector('.help-modal .close').click();
ok('download name uses PROJECT_purpose_date', /^[A-Za-z0-9-]+_[A-Za-z0-9-]+_\d{4}-\d{2}-\d{2}$/.test(ctx.__xp('all-tables')), ctx.__xp('all-tables'));
const xlsxBlob = ctx.__bw([{name:'Test',headers:['A','B'],rows:[['1','2']]}]);
ok('workbook writer returns XLSX blob', !!xlsxBlob && xlsxBlob.size > 500 && xlsxBlob.type.includes('spreadsheetml'), `size=${xlsxBlob && xlsxBlob.size}`);
ok('workbook collector finds rendered tables', ctx.__wt().length > 0, `tables=${ctx.__wt().length}`);
const wtAll = ctx.__wt();
const expectedTables = [...D.querySelectorAll('.panel table')]
  .filter(t => !t.classList.contains('vheadtab') && [...t.tBodies].some(tb => tb.rows.length)).length;
ok('workbook collector yields one entry per rendered table', wtAll.length === expectedTables,
   `tables=${wtAll.length}/${expectedTables}`);
const dlAnchor = D.createElement('a');
dlAnchor.setAttribute('download', ctx.__xp('all-tables') + '.xlsx');
ok('Export uses a real .xlsx download attribute detected with hasAttribute',
   html.includes("a.download=xp('all-tables')+'.xlsx'") &&
   dlAnchor.hasAttribute('download') && /\.xlsx$/.test(dlAnchor.getAttribute('download') || ''),
   dlAnchor.getAttribute('download'));

// --- I-43: focus-visible + icon-btn square (spec §7.1) ---
ok('global :focus-visible rule present', html.includes(':focus-visible{outline'));
ok('icon-btn is 26px square (min-height cannot be overridden by .btn)', /\.icon-btn\{[^}]*width:26px;height:26px;min-height:26px/.test(html));
ok('icon buttons use .icon-btn alone, never combined with .btn', D.querySelectorAll('.btn.icon-btn').length === 0, `combined=${D.querySelectorAll('.btn.icon-btn').length}`);
ok('modal close ✕ is A4 — no size/padding override that would break the square', !/help-modal \.box \.close\{[^}]*padding:/.test(html));
ok('icon buttons use spec class .icon-btn', D.querySelectorAll('.icon-btn').length > 0, `count=${D.querySelectorAll('.icon-btn').length}`);
ok('no legacy .btn-mini in bundle', !html.includes('btn-mini'));
ok('A3 text actions use .btn-secondary under the 32px rule',
   html.includes('--btn-h:32px') &&
   /\.btn\{[^}]*min-height:var\(--btn-h\)/.test(html) &&
   /\.btn-secondary\{[^}]*color:var\(--accent\)/.test(html) &&
   D.querySelectorAll('.toolbar .csv, .toolbar .dl, .toolbar .cp').length > 0 &&
   D.querySelectorAll('.toolbar .csv:not(.btn-secondary), .toolbar .dl:not(.btn-secondary), .toolbar .cp:not(.btn-secondary)').length === 0,
   `a3=${D.querySelectorAll('.toolbar .csv, .toolbar .dl, .toolbar .cp').length}`);

// --- I-44: scrollers use spec class .tableScroll (§4.3) ---
ok('scrollers use spec class .tableScroll', D.querySelectorAll('.tableScroll').length >= 3, `count=${D.querySelectorAll('.tableScroll').length}`);
ok('no legacy scroller classes in bundle', !html.includes('"ovt"') && !html.includes('detail-scroll') && !html.includes('tbl-scroll'));

// --- G1/G2/G3: app-bar title from worksheet + meta-left layout (rev spec §3.1) ---
const appHeader = D.querySelector('header.app');
const hdrH1 = appHeader && appHeader.querySelector('h1.ttl');
ok('app title sourced from worksheet Project Title', !!hdrH1 && hdrH1.textContent.trim() === (model.meta.projectTitle || ''), `title=${hdrH1 && hdrH1.textContent.trim()}`);
ok('no hard-coded full dashboard title in app header', !!appHeader && !appHeader.innerHTML.includes('— Master Document List Dashboard'));
ok('meta line sits in left brand block (.ttl-stack)', !!appHeader && !!appHeader.querySelector('.ttl-stack .meta'));
ok('action buttons grouped in right .actions', !!appHeader && appHeader.querySelectorAll('.actions button').length >= 3, `btns=${appHeader && appHeader.querySelectorAll('.actions button').length}`);
ok('dashboard title not hard-coded when absent', (!model.meta.dashboardTitle) ? !appHeader.querySelector('.sub') : !!appHeader.querySelector('.sub'));

// --- I-164: spec-compliant onboarding (§3.7) — shared CommonWelcome module ---
ok('welcome uses the shared .cw-screen', welcomeHtml.includes('class="cw-screen"'));
ok('welcome has one file slot', (welcomeHtml.match(/<li class="cw-slot\b/g) || []).length === 1);
ok('welcome has one heading and one instruction', welcomeHtml.includes('class="cw-title"') && welcomeHtml.includes('class="cw-instr"'));
ok('welcome has no lead-in label', !welcomeHtml.includes('What this does'));
ok('Choose control is inside the drop area', /class="cw-box cw-drop[^"]*"[\s\S]{0,900}class="btn cw-choose[^"]*"/.test(welcomeHtml));
ok('drop area is a named group, not focusable', /class="cw-box cw-drop[^"]*"[^>]*role="group"[^>]*aria-label="[^"]+"/.test(welcomeHtml) && !/class="cw-box cw-drop[^"]*"[^>]*tabindex/.test(welcomeHtml));
ok('Choose control is a native button', /<button[^>]*class="btn cw-choose[^"]*"/.test(welcomeHtml));
ok('slot list is aria-live', /class="cw-slots[^"]*" aria-live="polite"/.test(welcomeHtml));
ok('set-error area uses role=alert', welcomeHtml.includes('class="cw-alert" role="alert"'));
ok('footer is inside the task panel', welcomeHtml.indexOf('class="cw-foot"') > welcomeHtml.indexOf('class="cw-right"') && welcomeHtml.indexOf('class="cw-foot"') < welcomeHtml.indexOf('</section>'));
ok('Help button is in the top bar', ((welcomeHtml.match(/<header class="cw-topbar">[\s\S]*?<\/header>/) || [''])[0]).includes('class="cw-help"'));
ok('guide panel shows three steps, one current', (welcomeHtml.match(/<li class="cw-step\b/g) || []).length === 3 && (welcomeHtml.match(/aria-current="step"/g) || []).length === 1);
ok('guide panel shows the check list', /class="cw-checks"[\s\S]{0,200}<li>/.test(welcomeHtml));
ok('Choose is primary before any file is ready', /class="btn cw-choose btn-primary"/.test(welcomeHtml));
ok('footer has the current year', welcomeHtml.includes(String(new Date().getFullYear())));
ok('shared welcome CSS inlined before MDL code', html.indexOf('shared/welcome/welcome.css') < html.indexOf('/* ===== render.mjs ===== */'));
ok('delivered HTML has no literal common/ path', !html.includes('common/'));
ok('old local .welcome CSS removed', !/\.welcome-screen\{min-height:100vh/.test(html));

// --- Rev 1.120 typography contract ---
const FONT_UI = "'Segoe UI', system-ui, -apple-system, 'Inter', 'Source Sans Pro', Roboto, Helvetica, Arial, sans-serif";
ok('shared --font-ui stack inlined from common', html.includes('--font-ui:'+FONT_UI));
const fsRoles = ['display','title','title-sub','help-heading','section-heading','card-title','body','control','caption','chip','chip-count','tick','meta'];
ok('all 13 role-size tokens are defined', fsRoles.every(r=>html.includes('--fs-'+r+':')));
ok('all scaled role sizes use the font-scale token', html.includes('font-size:calc(var(--fs-body) * var(--font-scale))') && html.includes('font-size:calc(var(--fs-control) * var(--font-scale))') && html.includes('font-size:calc(var(--fs-chip) * var(--font-scale))'));
ok('tick sizes stay fixed', html.includes('font-size:var(--fs-tick)') && !/--fs-tick[^;}]*font-scale/.test(html));
ok('line heights are not scaled', !/line-height:[^;}]*font-scale/.test(html));
ok('no local --font token remains', !/--font\s*:/.test(html));
ok('SVG text resolves the shared font token', html.includes('const F = \'style="font-family:var(--font-ui)"\'') && html.includes('const CURVE_FF=\'style="font-family:var(--font-ui)"\''));
ok('I-169 count badge has one 700-weight rule', /\.tf-btn \.tf-cnt\{[^}]*font-size:calc\(var\(--fs-chip\) \* var\(--font-scale\)\)[^}]*font-weight:700\}/.test(html) && !/\.tf-btn \.tf-cnt\{[^}]*font-weight:600/.test(html));
ok('I-169 select base has weight 600', /select\.inter-sel\{[^}]*font-weight:600/.test(html));
ok('I-169 chip count uses the chip-count role', /\.pchip b\{font-size:calc\(var\(--fs-chip-count\) \* var\(--font-scale\)\);font-weight:700\}/.test(html));
ok('I-170 surface text uses --accent', ['.panel h2{','.kpi .v{','.panel-head h3{','.help-modal .box header h3{','.btn-secondary{','.tf-btn{'].every(sel=>{ const i=html.indexOf(sel); return i>=0 && html.slice(i,i+220).includes('color:var(--accent)'); }));

// --- Spec rev 1.121 / I-171 contrast closure ---
ok('I-171 chrome text uses theme tokens', !html.includes('rgba(255,255,255,.8)') && !html.includes('rgba(232,237,243,.82)') && /\.ttl-stack \.sub\{[^}]*color:var\(--chrome-fg\);opacity:\.85/.test(html) && /\.status-bar \.sb-right\{color:var\(--chrome-fg\);opacity:\.82\}/.test(html));
ok('I-171 status error uses --error-fg', html.includes('.status-bar .sb-err{color:var(--error-fg)}'));
ok('I-171 banners and toasts use matched semantic pairs', /\.sys-banner-item\.warn\{background:var\(--warn-bg\);color:var\(--warn-fg\)\}/.test(html) && /\.sys-banner-item\.fatal\{background:var\(--error-bg\);color:var\(--error-fg\)\}/.test(html) && /\.toast-success\{background:var\(--ok-bg\);color:var\(--ok-fg\)\}/.test(html) && /\.toast-info\{background:var\(--soft\);color:var\(--text2\)\}/.test(html) && /\.toast-warning\{background:var\(--warn-bg\);color:var\(--warn-fg\)\}/.test(html) && /\.toast-error\{background:var\(--error-bg\);color:var\(--error-fg\)\}/.test(html));
ok('I-171 filled controls use --btn-bg with --on-fill', !/background:var\(--blue\);color:var\(--on-fill\)/.test(html) && !/background:var\(--navy\);color:var\(--on-fill\)/.test(html) && /\.btn-primary\{background:var\(--btn-bg\);color:var\(--on-fill\)/.test(html) && /\.seg button\.on\{background:var\(--btn-bg\);color:var\(--on-fill\)/.test(html));
ok('I-171 SVG text uses theme tokens', !/fill="#2b3440"|fill="#68727d"|fill="#C62828"/.test(html) && html.includes("accent:'accent'") && html.includes("text2:'text2'") && html.includes("error:'error-fg'"));

// --- I-58: top-bar filters = two individual dropdowns (Discipline, Stage) ---
const pDisc = D.getElementById('tfPanel_disciplines'), pStg = D.getElementById('tfPanel_stages');
const cntDisc = D.getElementById('tfCnt_disciplines'), cntStg = D.getElementById('tfCnt_stages');
ok('two individual filter buttons in top bar', D.querySelectorAll('header.app .filter-group .tf-wrap button[id^="tfBtn_"]').length === 2, `count=${D.querySelectorAll('header.app .filter-group .tf-wrap button[id^="tfBtn_"]').length}`);
ok('Discipline + Stage triggers exist', !!D.getElementById('tfBtn_disciplines') && !!D.getElementById('tfBtn_stages'));
ok('no single combined Filters button', !html.includes('>Filters ▾<'));
ok('each trigger owns an anchored panel', !!pDisc && !!pStg);
ok('filter panels start closed', !!pDisc && pDisc.hidden && !!pStg && pStg.hidden);
ok('trigger badge is blank at the full baseline selection', !!cntDisc && cntDisc.textContent.trim() === '' && !!cntStg && cntStg.textContent.trim() === '', `disc="${cntDisc && cntDisc.textContent.trim()}" stg="${cntStg && cntStg.textContent.trim()}"`);
ok('master All checkbox + dismiss hint at top of each dropdown (no Clear button)',
   !!pDisc && !!pDisc.querySelector('.tf-all input') && !!pDisc.querySelector('.tf-divider') &&
   !!pStg && !!pStg.querySelector('.tf-all input') && !!pStg.querySelector('.tf-divider') &&
   html.includes('Changes apply when this list is closed.') && !html.includes('data-act="clear"'));
ok('no search box inside dropdown', !html.includes('tf-search'));
ok('no explanation text inside dropdown', !!pDisc && !pDisc.innerHTML.includes('filters-help'));
ok('no bottom filtered-note in dropdown', !html.includes('● filtered —'));
ok('no Clear-all button in the bar', !!appHeader && !appHeader.innerHTML.includes('Clear all'));
const stgBoxes = pStg ? [...pStg.querySelectorAll('input[type=checkbox]')] : [];
const EXCL = ['Deleted','Void','Superseded'];
const exclBoxes = stgBoxes.filter(b => EXCL.includes(b.value));
const cntBoxes  = stgBoxes.filter(b => !EXCL.includes(b.value));
ok('excluded stages are still offered in the Stage filter', exclBoxes.length > 0, `excluded options=${exclBoxes.map(b=>b.value).join(',')}`);
ok('excluded stages load DESELECTED (not counted)', exclBoxes.every(b => !b.checked), `state=${exclBoxes.map(b=>b.value+':'+(b.checked?'on':'off')).join(',')}`);
ok('counted stages load selected', cntBoxes.length > 0 && cntBoxes.every(b => b.checked));
// The three never-counted stages must be offered even when the workbook has NO such rows yet.
const noExclModel = { ...model, records: model.records.filter(r => !EXCL.includes(r.stage)) };
const stgDefNo = (ctx.__gf(noExclModel) || []).find(d => d.key === 'stages');
ok('excluded stages still offered when no row uses them', !!stgDefNo && EXCL.every(s => stgDefNo.items.includes(s)), `items=${stgDefNo && stgDefNo.items.join(',')}`);
ok('those are flagged never-counted too', !!stgDefNo && EXCL.every(s => stgDefNo.noCount.includes(s)));
ok('never-counted rows carry a visible "not counted" hint', !!pStg && (pStg.innerHTML.match(/class="nc"/g) || []).length === exclBoxes.length, `hints=${(pStg && pStg.innerHTML.match(/class="nc"/g) || []).length}`);
ok('include-excluded toggle removed', !D.getElementById('fInc') && !html.includes('includeExcluded'));
ok('authority/approval filters removed', !html.includes("key:'authority'") && !html.includes('state.approval'));

// --- I-58 semantics via the live DOM: AND-combined, empty = zero rows ---
const kpiVal = label => {
  const card = [...D.querySelectorAll('.kpi')].find(el => {
    const l = el.querySelector('.l');
    return l && l.textContent.trim() === label;
  });
  return card ? Number(card.querySelector('.v').textContent.trim()) : NaN;
};
const before = kpiVal('Total Planned');
const tfDisc = D.getElementById('tfBtn_disciplines'), tfStg = D.getElementById('tfBtn_stages');
// Filter changes are committed only when the dropdown is closed (spec §7.5): open, act, then close.
const openDrop = tf => { if(tf.getAttribute('aria-expanded') !== 'true') tf.click(); };
const closeDrop = tf => { if(tf.getAttribute('aria-expanded') === 'true') tf.click(); };
// Empty the Discipline selection by unchecking the master "All Discipline" checkbox (deferred).
openDrop(tfDisc);                                // open Discipline dropdown
let mDisc = pDisc.querySelector('#tfAll_disciplines');
if (mDisc && mDisc.checked) mDisc.click();       // uncheck master → empty selection (deferred)
closeDrop(tfDisc);                               // close → commit re-render
const afterClear = kpiVal('Total Planned');
const badgeAfterClear = (D.getElementById('tfCnt_disciplines') || {}).textContent.trim();
openDrop(tfDisc);                                // open again
mDisc = pDisc.querySelector('#tfAll_disciplines');
if (mDisc) mDisc.click();                        // check master → restore all (deferred)
closeDrop(tfDisc);                               // close → commit re-render
const afterAll = kpiVal('Total Planned');
ok('Total Planned starts at full active set', before > 0, `before=${before}`);
ok('Empty selection (master unchecked) → zero documents', afterClear === 0, `afterClear=${afterClear}`);
ok('badge shows (none) after the master All is unchecked', badgeAfterClear === '(none)', `badge=${badgeAfterClear}`);
ok('All restores the full set (single combined pass)', afterAll === before, `afterAll=${afterAll}`);
// --- I-78: three new approval-derived KPI cards present (gated via approvalCategory) ---
ok('Pending Review KPI card present', !isNaN(kpiVal('Pending Review')), `val=${kpiVal('Pending Review')}`);
ok('Not Submitted KPI card present', !isNaN(kpiVal('Not Submitted')), `val=${kpiVal('Not Submitted')}`);
ok('Record Error KPI card present', !isNaN(kpiVal('Record Error')), `val=${kpiVal('Record Error')}`);
// --- I-80: detail table renders the derived approval-category pills ---
const detailPanel = D.getElementById('detailPanel');
ok('detail table renders Not Submitted pill (p-nsub)', !!detailPanel && detailPanel.innerHTML.includes('p-nsub'), `hasDetail=${!!detailPanel}`);
// Excluded stages are opt-in: ticking one deliberately pulls those rows into the dashboard.
const exclBox = exclBoxes[0];
const basePlanned = kpiVal('Total Planned');
openDrop(tfStg);                                 // open Stage dropdown
if (exclBox) exclBox.click();                    // tick excluded stage (deferred)
closeDrop(tfStg);                                // close → commit re-render
const tickedPlanned = kpiVal('Total Planned');
const badgeTicked = cntStg && cntStg.textContent.trim();
openDrop(tfStg);                                 // open again
if (exclBox) exclBox.click();                    // untick (deferred)
closeDrop(tfStg);                                // close → commit re-render
const untickedPlanned = kpiVal('Total Planned');
ok('ticking an excluded stage adds its documents', !exclBox || tickedPlanned > basePlanned, `base=${basePlanned} ticked=${tickedPlanned}`);
ok('Stage badge reports the ticked stage count', !exclBox || /^(?:\(\d+\)|\d+ of \d+ selected)$/.test(badgeTicked || ''), `badge=${badgeTicked}`);
ok('unticking it restores the baseline count', !exclBox || untickedPlanned === basePlanned, `restored=${untickedPlanned} base=${basePlanned}`);
const searchPanelEl = D.getElementById('searchPanel'), searchCol = D.getElementById('fCol'), searchVal = D.getElementById('fSearch');
ok('search panel is one nowrap row: picker + input + submit/reset',
   !!searchPanelEl && !!searchPanelEl.querySelector('.search-row') &&
   /\.search-panel \.search-row\{[^}]*flex-wrap:nowrap/.test(html) &&
   !!searchCol && !!searchVal && !!D.getElementById('fGo') && !!D.getElementById('fReset') &&
   !!searchCol.querySelector('option[value=""]'),
   searchPanelEl ? `${searchPanelEl.querySelector('.search-row').children.length} children` : 'missing');
const qDoc = model.records.find(r => r.isActive).fields['Document No.'];
const qBefore = kpiVal('Total Planned');
searchVal.value = qDoc; D.getElementById('fGo').click();
ok('Find applies the query and keeps the text', kpiVal('Total Planned') <= qBefore && searchVal.value === qDoc,
   `before=${qBefore} after=${kpiVal('Total Planned')} q="${searchVal.value}"`);
searchCol.selectedIndex = (searchCol.selectedIndex + 1) % searchCol.options.length;
searchCol.dispatchEvent(new window.Event('change'));
ok('picker re-applies the query without clearing it', searchVal.value === qDoc, `q="${searchVal.value}"`);
D.getElementById('fReset').click();
ok('Reset restores the baseline', kpiVal('Total Planned') === qBefore, `after=${kpiVal('Total Planned')}`);
ok('welcome config is inlined from ui_help.json', html.includes('"dashboardTitle":"Master Document List"'));
ok('common version meta matches manifest', html.includes(`<meta name="common-version" content="${commonVersion}">`));

// --- .ds-table adoption (§7.2) ---
const tables = [...D.querySelectorAll('table')];
ok('every on-screen table uses .ds-table', tables.length > 0 && tables.every(t => t.classList.contains('ds-table')), `tables=${tables.length}`);
ok('.ds-table base rule present', html.includes('.ds-table{'));
ok('.ds-table themed sticky header', html.includes('.ds-table thead th{background:var(--thead-bg,var(--navy));color:var(--thead-fg,var(--on-fill))'));
ok('.ds-table single bottom rule', html.includes('.ds-table th,.ds-table td{border-bottom'));
const sevCells = [...D.querySelectorAll('span[class^="sev-"]')];
ok('severity chips use spec .sev-error/.sev-warning/.sev-info and a fixed-size SVG glyph', sevCells.length>0 && sevCells.every(c => /^sev-(error|warning|info)$/.test(c.className) && c.querySelector('svg.sev-svg[role="img"]')), `sev cells=${sevCells.length}`);
ok('no legacy .sev-err/.sev-warn in bundle', !/(sev-err(?!or)|sev-warn(?!ing)|sev-ERR)/.test(html));

// --- I-160: two Validation panels (spec §4.5 / assertion 36) ---
const vRules = D.getElementById('validationRulesPanel');
const vIssues = D.getElementById('validationIssuesPanel');
ok('two independent Validation panels present', !!vRules && !!vIssues,
   `rules=${!!vRules} issues=${!!vIssues}`);
if(vRules){
  const sub = vRules.querySelector('[data-panel-subtitle]');
  ok('rules panel has one chip subtitle row', !!sub && /Loaded rules/.test(sub.textContent) && /Fired rules/.test(sub.textContent),
     sub ? sub.textContent.trim() : 'missing');
  ok('rules panel has no meta note and no card title', !vRules.querySelector('.note') && !vRules.querySelector('h3.tt'));
  ok('rules empty state uses one cell per visible column so header/body widths stay paired',
     !html.includes('class="empty" colspan="5"'), 'no colspan empty row in the rules table');
  const rth = [...vRules.querySelectorAll('#vrHead thead th[data-col], #vrHead thead th:not(.ds-gut)')]
    .map(t => (t.querySelector('.sort-lbl') || t).textContent.trim()).filter(Boolean);
  ok('rules table shows five columns in spec order', rth.join('|') === 'Severity|Code|Group|Description|Count', rth.join('|'));
  const rCsv = vRules.querySelector('#vrCsv');
  ok('rules tool row has CSV and Columns in the right group',
     !!rCsv && !!rCsv.closest('.tool-actions') && !!vRules.querySelector('.tool-actions .cc-btn'));
  const rSev = [...vRules.querySelectorAll('.validation-rules-card td span[class^="sev-"]')];
  ok('rule severity cells carry fixed-size SVG glyphs', rSev.length > 0 && rSev.every(c => c.querySelector('svg.sev-svg[role="img"]')), `rules=${rSev.length}`);
}
if(vIssues){
  const sub = vIssues.querySelector('[data-panel-subtitle]');
  ok('issues panel has one chip row with all count chips and severities',
     !!sub && /All issues/.test(sub.textContent) && /Shown issues/.test(sub.textContent) && /Error/.test(sub.textContent) && /Warning/.test(sub.textContent) && /Info/.test(sub.textContent),
     sub ? sub.textContent.trim() : 'missing');
  ok('data-validation-count hook is unique', D.querySelectorAll('[data-validation-count]').length === 1,
     `hooks=${D.querySelectorAll('[data-validation-count]').length}`);
  ok('issues panel has no details drawer and no meta note', !vIssues.querySelector('.vdetails') && !vIssues.querySelector('.note'));
  const vth = [...vIssues.querySelectorAll('#vHead thead th')].map(t => (t.querySelector('.sort-lbl') || t).textContent.trim());
  ok('issue columns start Severity, Rule, Doc No', vth.slice(0,3).join('|') === 'Severity|Rule|Doc No', vth.join('|'));
  ok('issue tool row splits filters left and actions right',
     !!vIssues.querySelector('.tool-filters #vRule') && !!vIssues.querySelector('.tool-actions #vCsv') && !!vIssues.querySelector('.tool-actions .cc-btn'));
  const vp = [...vIssues.querySelectorAll('[data-vpage]')];
  ok('issue pager uses panel-local data-vpage and page jump', vp.length === 2 && !!vIssues.querySelector('#vPage') && vp.every(b=>!b.hasAttribute('data-page')),
     `pager=${vp.length}`);
  ok('issue DOM materializes at most 200 rows', vIssues.querySelectorAll('#vBody tr').length <= 200,
     `rows=${vIssues.querySelectorAll('#vBody tr').length}`);
  const sevSpans = [...vIssues.querySelectorAll('#vBody td span[class^="sev-"]')];
  ok('per-issue severity cells carry fixed-size SVG glyphs', sevSpans.length > 0 && sevSpans.every(c => c.querySelector('svg.sev-svg[role="img"]')), `rows=${sevSpans.length}`);
}
const subChips = [...D.querySelectorAll('[data-panel-subtitle] .pchip')];
ok('subtitle counts use .pchip with family, title and count',
   subChips.length >= 4 && subChips.every(c => {
     const m = /(?:^|\s)pchip (blue|violet|green|neutral)(?:\s|$)/.exec(c.className);
     return !!m && m[1] === c.dataset.pchip && !!c.querySelector('b');
   }),
   subChips.map(c => c.className + ':' + c.textContent.trim()).join(' | '));
ok('subtitle chips carry no warning or severity colour',
   subChips.length > 0 && !subChips.some(c => /sev-|warn|error/.test(c.className)),
   subChips.map(c => c.className).join(' | '));
ok('subtitle chips show one funnel only when a narrowing filter is active',
   D.querySelectorAll('[data-panel-subtitle] .pchip-funnel').length <= 2,
   `glyphs=${D.querySelectorAll('[data-panel-subtitle] .pchip-funnel').length}`);

// --- I-44: drill accordion a11y + row counts ---
const expand = [...D.querySelectorAll('.expand')];
ok('matrix drill cells exist', expand.length > 0, `count=${expand.length}`);
ok('drill cells expose aria-expanded', expand.length > 0 && expand.every(e => e.getAttribute('aria-expanded') === 'false'));
ok('drill cells are keyboard-operable', expand.length > 0 && expand.every(e => e.tagName === 'BUTTON' && e.type === 'button'), `tags=${[...new Set(expand.map(e=>e.tagName))].join(',')}`);
// accordion behaviour: clicking one opens it and collapses others
if (expand.length) {
  expand[0].click();
  const openAfter = [...D.querySelectorAll('.expand')].filter(e => e.getAttribute('aria-expanded') === 'true');
  ok('clicking a drill opens exactly one row', openAfter.length === 1, `open=${openAfter.length}`);
  ok('opened drill has aria-expanded=true', expand[0].getAttribute('aria-expanded') === 'true');
}
ok('clipped-list row-count chips present', D.querySelectorAll('.cnt').length >= 3, `count=${D.querySelectorAll('.cnt').length}`);

// --- I-45: project-prefixed exports + help-modal a11y ---
ok('no legacy MDL_Overdue.csv literal', !html.includes("'MDL_Overdue.csv'"));
ok('no legacy MDL_issue_list.csv literal', !html.includes("'MDL_issue_list.csv'"));
ok('no legacy MDL_document_list.csv literal', !html.includes("'MDL_document_list.csv'"));
ok('export helper xp() used', html.includes("xp('Overdue')") && html.includes("xp('Issue_Progress')"));
const helpSpan = D.querySelector('.help');
const helpBtn = helpSpan && helpSpan.closest('button');
ok('help trigger present', !!helpBtn);
if (helpBtn) helpBtn.click();
const box = D.querySelector('.help-modal .box[aria-labelledby="helpTitle"]');
ok('help modal labelled by title', !!box, box && box.getAttribute('aria-labelledby'));
const closeBtn = box && box.querySelector('.close');
ok('help close has aria-label', closeBtn && closeBtn.getAttribute('aria-label') === 'Close help');
const accName = el => (el.textContent || '').trim() || el.getAttribute('aria-label') || el.getAttribute('title') ||
  (el.getAttribute('aria-labelledby') && D.getElementById(el.getAttribute('aria-labelledby'))?.textContent.trim()) ||
  (el.closest('label') && el.closest('label').textContent.trim());
const unnamedCtl = [...D.querySelectorAll('button, select, input')].filter(el => !accName(el));
ok('every control has an accessible name', unnamedCtl.length === 0,
   unnamedCtl.map(el => el.id || el.className || el.tagName).join(' | '));

// --- I-75: a formula-error column surfaces as a FATAL item in the top errBanner ---
model.warnings.push({ level:'fatal', code:'W-FORMULA', tab:'Latest Approval Status', message:'test recover instruction' });
ctx.__rd(window.document.getElementById('app'), model);
await new Promise(r => setTimeout(r, 300));
const errBanner = D.getElementById('errBanner');
ok('W-FORMULA fatal warning shows in the top errBanner', !!errBanner && errBanner.innerHTML.includes('W-FORMULA'), (errBanner||{}).innerHTML ? errBanner.innerHTML.slice(0,120) : 'no banner');

// --- I-76: dismissible warning bar (spec §3.5) ---
window.localStorage.removeItem('mdl_hideWarnings');
const warnBtn = D.getElementById('warnBtn');
const barEl = D.getElementById('errBanner');
const nNotices = barEl.querySelectorAll('.sys-banner-item').length;
ok('warn toggle button present and visible (≥1 warning)', !!warnBtn && warnBtn.hidden === false, (warnBtn||{}).hidden);
ok('warn badge shows notice count', !!warnBtn && warnBtn.querySelector('.badge').textContent === String(nNotices), warnBtn && warnBtn.querySelector('.badge').textContent);
ok('warning bar visible by default', !!barEl && barEl.hidden === false);
warnBtn.click();
ok('toggle collapses bar + aria-pressed=true', warnBtn.getAttribute('aria-pressed') === 'true' && barEl.hidden === true);
ok('badge still shows count when collapsed', warnBtn.querySelector('.badge').textContent === String(nNotices));
warnBtn.click();
ok('toggle re-expands bar + aria-pressed=false', warnBtn.getAttribute('aria-pressed') === 'false' && barEl.hidden === false);
ok('collapse preference persisted', window.localStorage.getItem('mdl_hideWarnings') === 'false');

// --- I-83: chart panel owns its board + exactly one border per chart card (spec §4.1 rev 2026-10-13) ---
const cpEl = D.getElementById('chartsPanel');
const cGrid = cpEl && cpEl.querySelector('.charts');
ok('chart panel has its own board (not panel-flat)', !!cpEl && !cpEl.classList.contains('panel-flat'), cpEl && cpEl.className);
ok('chart cards are the grid\'s direct children', !!cGrid && cGrid.children.length === 2 && [...cGrid.children].every(c => c.classList.contains('chart')), cGrid && `children=${cGrid.children.length}`);
ok('no nested chart card (exactly one border per chart)', !!cGrid && cGrid.querySelectorAll('.chart .chart').length === 0, cGrid && `nested=${cGrid.querySelectorAll('.chart .chart').length}`);

// --- I-84: card heading names the view, not the selection (spec §4.1 rev 2026-10-13) ---
const cardTitles = cGrid ? [...cGrid.children].map(c => ((c.querySelector(':scope > h3') || {}).textContent || '').trim()) : [];
ok('chart card titles are the stable group names', cardTitles.length === 2 && cardTitles[0] === 'Documents' && cardTitles[1] === 'Issues', cardTitles.join(' | '));
const firstCard = cGrid && cGrid.children[0];
const dd = firstCard && firstCard.querySelector('select');
if (dd && dd.options.length > 1) {
  dd.selectedIndex = 1;
  if (typeof dd.onchange === 'function') dd.onchange();
  const headAfter = ((firstCard.querySelector(':scope > h3') || {}).textContent || '').trim();
  const picked = dd.options[dd.selectedIndex].textContent.trim();
  ok('card heading does not track the selected breakdown', headAfter.startsWith('Documents') && !headAfter.includes(picked), `heading="${headAfter}" picked="${picked}"`);
}

// --- I-85: S-curve panel structure, notes & absolute cumulative (spec §4.2 / §7.9 rev 2026-10-13) ---
const cv = D.getElementById('curvePanel');
const cvBody = cv && cv.querySelector('.curve-body');
ok('S-curve plot is wrapped in one chart card board inside the panel', !!cvBody && cvBody.querySelectorAll('.chart').length === 1 && cvBody.children[0].classList.contains('chart'), cvBody && cvBody.children[0] && cvBody.children[0].className);
const cvCard = cvBody && cvBody.querySelector('.chart');
ok('period window sits on the card board, not the panel area', !!cvCard && !!cvCard.querySelector('.sc-win') && !cv.querySelector('.panel-head .sc-win'));
ok('period window is not in the panel head', !!cv && !cv.querySelector('.panel-head .sc-win'));
ok('curve card has no sub-title h3', !!cvBody && cvBody.querySelectorAll('h3').length === 0, cvBody && `h3=${cvBody.querySelectorAll('h3').length}`);
const cvNote = cvBody && cvBody.querySelector('.curve-note');
ok('curve-note no longer uses the retired project-start wording', !cvNote || !/Project start:|red dashed line = project start|grey line = today/.test(cvNote.textContent), cvNote && cvNote.textContent.slice(0, 90));
ok('no window-relative explain text (absolute cumulative)', !!cvBody && !/cumulative within period/.test(cvBody.textContent) && !/Reporting period/.test(cvBody.textContent));
const cvSvg = cvBody && cvBody.querySelector('.curve-host svg');
const cvHtml = (cvSvg && cvSvg.outerHTML) || '';
const cvMsg = (cvBody && (cvBody.querySelector('.msg') || {}).textContent) || '';
const monthRange = cvMsg.match(/([A-Z][a-z]{2} \d{4}) – ([A-Z][a-z]{2} \d{4})/);
const monthIndex = s => { const [mon, yr] = s.split(' '); return (+yr) * 12 + ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].indexOf(mon); };
const monthsInWin = monthRange ? monthIndex(monthRange[2]) - monthIndex(monthRange[1]) + 1 : 0;
// I-180/I-88: the current chart exposes month names in point titles, not as x-axis text.
const titleMonths = new Set((cvHtml.match(/<title>[^<]*[A-Z][a-z]{2} \d{4}[^<]*<\/title>/g) || [])
  .map(s => (s.match(/[A-Z][a-z]{2} \d{4}/) || [''])[0]));
ok('the chart point titles cover the month range', monthsInWin > 0 && titleMonths.size >= monthsInWin - 1 && titleMonths.size <= monthsInWin, `months=${monthsInWin} titled=${titleMonths.size}`);
ok('chart width scales with the month count', !!cvSvg && +cvSvg.getAttribute('width') >= Math.max(440, monthsInWin * 64), `w=${cvSvg && cvSvg.getAttribute('width')} months=${monthsInWin}`);

// --- I-86: S-curve appearance parity with PPP (spec §4.2 / §7.4) ---
ok('cumulative lines use PPP dash patterns (6,3 / 2,2)', /stroke-dasharray="6,3"/.test(cvHtml) && /stroke-dasharray="2,2"/.test(cvHtml));
ok('cumulative lines 2.5 weight + round caps', /stroke-width="2.5"/.test(cvHtml) && /stroke-linecap="round"/.test(cvHtml));
ok('point markers r=3 present', /<circle[^>]*\sr="3"/.test(cvHtml));
ok('bar values printed (12 px)', /font-size="12"/.test(cvHtml));
ok('Start marker red dashed 5,3', /#C62828/.test(cvHtml) && /stroke-dasharray="5,3"/.test(cvHtml));
const todayDrawn = /Today<\/text>/.test(cvHtml);
ok('Today marker grey dashed when in range, never navy', !todayDrawn || (/#B8C2CC/.test(cvHtml) && !/#0F2D52/.test(cvHtml)), `todayDrawn=${todayDrawn}`);
const yGridCount = (cvHtml.match(/<line\s[^>]*stroke-width="1"[^>]*>/g) || []).length;
ok('y gridlines use the dynamic 1–8 tick range', yGridCount >= 1 && yGridCount <= 8, `n=${yGridCount}`);
ok('axis / label text uses the 11 px tick role', html.includes('--fs-tick:11px') && /\.curve-c1-ytick\{[^}]*font-size:var\(--fs-tick\)/.test(html));
ok('no HTML legend; in-SVG legend names the Cum. series', !!cvBody && cvBody.querySelectorAll('.legend').length === 0 && /Cum\. Plan/.test(cvHtml) && /Cum\. Forecast/.test(cvHtml) && /Cum\. Actual/.test(cvHtml));

// --- I-86(i) + I-87: Bars toggle + scale-mode guardrail ---
const cvBars = cvBody && cvBody.querySelector('.ctl-bars');
ok('Bars toggle present with aria-pressed', !!cvBars && cvBars.hasAttribute('aria-pressed'), cvBars && cvBars.getAttribute('aria-pressed'));
const barRects = () => (((cvBody.querySelector('.curve-host svg') || {}).outerHTML) || '').match(/<rect[^>]*><title>/g) || [];
if (cvBars && typeof cvBars.onclick === 'function') {
  const before = barRects().length;
  cvBars.onclick();
  const after = barRects().length;
  ok('Bars toggle hides the monthly bars', before > 0 && after === 0, `before=${before} after=${after}`);
  // I-88: dual is detected by the right-axis caption `per mo`, not by text-anchor="start" any more
  // (the rotated bar values now also use text-anchor="start").
  ok('bars hidden forces the shared scale (no right axis, no dual note)', !/right-hand scale/.test(cvBody.textContent) && !/>per mo<\/text>/.test(((cvBody.querySelector('.curve-host svg') || {}).outerHTML) || ''));
  cvBars.onclick();
  ok('Bars toggle restores the monthly bars', barRects().length === before, `n=${barRects().length}`);
}
const cluster = cvCard && cvCard.querySelector('.chart-actions');
ok('controls form one right-aligned cluster on the card board', !!cluster && cluster.parentElement === cvCard);
const clusterKids = cluster ? [...cluster.children].map(c => c.className) : [];
ok('cluster order = Bars -> CSV -> PNG -> Copy', JSON.stringify(clusterKids) === JSON.stringify(['ctl-bars btn btn-secondary','csv btn btn-secondary','dl btn btn-secondary','cp btn btn-secondary']), clusterKids.join(' | '));
const clusterBtns = [...((cluster && cluster.querySelectorAll('button')) || [])];
ok('cluster has no Reset button (removed 2026-10-13)', clusterBtns.length > 0 && !clusterBtns.some(b => /^\s*Reset\s*$/.test(b.textContent)), clusterBtns.map(b => b.textContent.trim()).join(' | '));
ok('every cluster button uses the standard .btn class', clusterBtns.length > 0 && clusterBtns.every(b => b.classList.contains('btn')), clusterBtns.map(b => b.className).join(' | '));
const styleText = (D.querySelector('style') || {}).textContent || '';
ok('CSS contract: .chart-actions right-aligns to the card', /\.chart-actions\{[^}]*justify-content:\s*flex-end/.test(styleText));
ok('CSS contract: .sc-win .msg is muted 12px', /\.sc-win \.msg\{[^}]*font-size:\s*12px[^}]*color:\s*var\(--muted\)/.test(styleText));
ok('CSS contract: .sc-win .msg pushed right', /\.sc-win \.msg\{[^}]*margin-left:\s*auto/.test(styleText));
const icPanel = D.getElementById('chartsPanel');
const icCards = icPanel ? [...icPanel.querySelectorAll('.chart')] : [];
ok('Interactive Chart cards keep controls inside the card and right-aligned (general rule §4.1)', icCards.length === 2 && icCards.every(c => !!c.querySelector('.head-actions.chart-actions')));
const isDual = />per mo<\/text>/.test(((cvBody.querySelector('.curve-host svg') || {}).outerHTML) || '');
ok('scale mode consistent: dual note iff right axis drawn', isDual === /right-hand scale/.test(cvBody.textContent), `dual=${isDual}`);
const cvHtml3 = ((cvBody.querySelector('.curve-host svg') || {}).outerHTML) || '';
const tickNums = [...cvHtml3.matchAll(/text-anchor="end"[^>]*font-size="13" fill="#6b7785">(\d+)<\/text>/g)].map(m => +m[1]);
const barNums = [...cvHtml3.matchAll(/font-size="12" fill="#2b3440">(\d+)<\/text>/g)].map(m => +m[1]);
const axisMax = Math.max(0, ...tickNums), barMax = Math.max(0, ...barNums);
const ratio = barMax > 0 ? axisMax / barMax : 0;
ok('guardrail: separate scales engage only when r = maxCum/maxBar > 10', isDual === (ratio > 10), `r=${ratio.toFixed(2)} dual=${isDual}`);

// --- I-92: L2 sorting (spec §7.2.6) ---
const lbl = t => (t.querySelector('.sort-lbl') || t).textContent.trim();
const sortBtns = [...D.querySelectorAll('.ds-table thead .sort-btn')];
ok('sortable headers are keyboard-reachable <button type="button"> inside a <th>',
   sortBtns.length > 0 && sortBtns.every(b => b.tagName === 'BUTTON' && b.type === 'button' && !!b.closest('th')),
   `buttons=${sortBtns.length}`);
const sortableTh = [...D.querySelectorAll('.ds-table thead th[aria-sort]')];
ok('every sortable header carries aria-sort, and only sortable ones do',
   sortableTh.length === sortBtns.length && sortableTh.length > 0, `th=${sortableTh.length} btns=${sortBtns.length}`);
ok('aria-sort uses only the three spec states',
   sortableTh.every(t => ['none', 'ascending', 'descending'].includes(t.getAttribute('aria-sort'))),
   [...new Set(sortableTh.map(t => t.getAttribute('aria-sort')))].join(','));
// comparator contract
const cmp = ctx.__cmp;
ok('comparator: empty sorts LAST in both directions', cmp('', 'abc', 'text') > 0 && cmp('abc', '', 'text') < 0);
ok('comparator: the em-dash blank placeholder counts as empty (RC-6)', cmp('—', 'BIM', 'text') > 0);
ok('comparator: numbers compare numerically, not lexically', cmp('9', '10', 'num') < 0 && cmp(10, 9, 'num') > 0);
ok('comparator: dates compare chronologically', cmp('2024-01-02', '2024-01-10', 'date') < 0);
ok('comparator: enums use business order, unknown values last',
   cmp('AWC', 'APP', 'enum', ['APP', 'AWC', 'REJ', 'NAP']) > 0 && cmp('ZZZ', 'APP', 'enum', ['APP', 'AWC', 'REJ', 'NAP']) > 0);
// overdue: default Delay (days) descending
const ovDelayTh = sortableTh.find(t => lbl(t) === 'Delay (days)');
ok('Overdue list defaults to Delay (days) descending', !!ovDelayTh && ovDelayTh.getAttribute('aria-sort') === 'descending',
   ovDelayTh ? ovDelayTh.getAttribute('aria-sort') : 'not found');
const ovTbl = ovDelayTh && ovDelayTh.closest('table');
const delays = ovTbl ? [...ovTbl.querySelectorAll('tbody tr')].slice(0, 6).map(r => +r.children[12].textContent.trim()) : [];
const ovBodyRows = D.querySelectorAll('#ovBody > tr').length;
ok('Overdue table materialises rows for the sort contract', ovBodyRows > 0, `rows=${ovBodyRows}`);
// I-151…I-159 — Overdue List panel layout and table contract
const ovCard = D.querySelector('#overduePanel .overdue-card');
const ovTools = ovCard && ovCard.querySelector('.toolbar.overdue-tools');
const ovFilters = ovTools && ovTools.querySelector('.tool-filters');
const ovActions = ovTools && ovTools.querySelector('.tool-actions');
ok('Overdue table and controls share one card', !!ovTools && !!ovTools.nextElementSibling && ovTools.nextElementSibling.classList.contains('splitbox'),
   ovTools ? 'card tool row found' : 'tool row missing');
ok('Overdue Type and count sit in the left filter group', !!ovFilters && ovFilters.contains(D.querySelector('#ovType')) && !!ovFilters.querySelector('#ovCnt'));
ok('CSV and Columns sit in the right action group', !!ovActions && ovActions.contains(D.querySelector('#ovCsv')) && !!ovActions.querySelector('.cc-btn'));
const ovPanelHead = D.querySelector('#overduePanel > .panel-head');
const ovHeadControls = ovPanelHead ? [...ovPanelHead.querySelectorAll('select,input,button')].filter(b => !b.classList.contains('help') && !b.classList.contains('collapse')) : [];
ok('Overdue panel head keeps only Help and Collapse', ovHeadControls.length === 0, `controls=${ovHeadControls.length}`);
ok('Overdue tool row uses token padding', /\.toolbar\.overdue-tools\{padding:var\(--tool-pad\)/.test(styleText));
const ovPagerBtns = [...D.querySelectorAll('#overduePanel [data-ov-page]')];
ok('Overdue pager uses a panel-local page attribute', ovPagerBtns.length === 2 && ovPagerBtns.every(b => !b.hasAttribute('data-page')),
   `pager=${ovPagerBtns.length}`);
ok('Overdue list materializes at most one 200-row page', D.querySelectorAll('#ovBody > tr').length <= 200,
   `rows=${D.querySelectorAll('#ovBody > tr').length}`);
const ovHeaderFragment = D.querySelector('#ovHead');
const ovHeadCols = ovHeaderFragment ? [...ovHeaderFragment.querySelectorAll('thead th[data-col]')].map(th => th.dataset.col) : [];
const ovDocIdx = ovHeadCols.indexOf('Document No.'), ovTitleIdx = ovHeadCols.indexOf('Document Title');
ok('Document No. and Document Title are adjacent', ovTitleIdx === ovDocIdx + 1, `doc=${ovDocIdx} title=${ovTitleIdx}`);
const ovDateH = ovHeaderFragment && ovHeaderFragment.querySelector('th[data-col="Planned 1st Issue Date"]');
const ovStatusH = ovHeaderFragment && ovHeaderFragment.querySelector('th[data-col="Latest Approval Status"]');
ok('Overdue date and status headers use type alignment', !!ovDateH && ovDateH.classList.contains('num') && !!ovStatusH && ovStatusH.classList.contains('enum'),
   `date=${ovDateH && ovDateH.className} status=${ovStatusH && ovStatusH.className}`);
// matrix: sorting removed (2026-10-19, MDL I-110) — headers are static labels, no sort affordance
const mxTbl = D.querySelector('#matrixBody');   // I-110 split-header: the body table (#matrixBody) holds tbody+tfoot; #matrixHead is headers only
const matrixSortBtns = mxTbl ? [...mxTbl.querySelectorAll('thead .sort-btn')] : [];
ok('Matrix has no sortable headers (sorting removed)', matrixSortBtns.length === 0, `btns=${matrixSortBtns.length}`);
const matrixSortableTh = mxTbl ? [...mxTbl.querySelectorAll('thead th[aria-sort]')] : [];
ok('Matrix headers carry no aria-sort', matrixSortableTh.length === 0, `th=${matrixSortableTh.length}`);
ok('Matrix Discipline header is a static label (no sort button)', mxTbl && !mxTbl.querySelector('thead .sort-btn[data-col="discipline"]'));
ok('Matrix TOTAL row stays pinned last', mxTbl && mxTbl.querySelector('tfoot tr td').textContent.trim() === 'TOTAL');
// issue list: severity sorts by tier. The sort button lives in the header fragment.
const issHead = D.querySelector('#vHead');
const issBody = D.querySelector('.vtableWrap table');
const sevBtn = issHead && issHead.querySelector('thead .sort-btn[data-col="severity"]');
ok('Issue-list Severity is sortable', !!sevBtn);
if (sevBtn) {
  sevBtn.click();
  const firstSev = [...issBody.querySelectorAll('#vBody tr')].slice(0, 3).map(r => r.querySelector('span[class^="sev-"]').className);
  ok('ascending Severity puts Error first (tier order, not alphabetical)', firstSev.every(c => c === 'sev-error'), firstSev.join(','));
}
// detail: Source Tab is not sorted, Active is. Read the header fragment.
const dtTbl = D.querySelector('#dHead');
const dtTh = dtTbl ? [...dtTbl.querySelectorAll('thead th:not(.ds-gut)')] : [];
ok('Detail: Source Tab is not sortable, Active is',
   dtTh.length > 2 && !dtTh[0].querySelector('.sort-btn') && !!dtTh[1].querySelector('.sort-btn'),
   `cols=${dtTh.length}`);

// --- §4.3 — Documents now paginates at 200 rows with a tool row below the title. ---
const dPanel = D.querySelector('#detailPanel');
const dTitle = dPanel && dPanel.querySelector('.panel-head h2');
const dCard = dPanel && dPanel.querySelector('.c-card');
const dTools = dPanel && dPanel.querySelector('.toolbar.document-tools');
const dBody = dPanel && dPanel.querySelector('tbody');
const dCntEl = dPanel && dPanel.querySelector('#dCnt');
const dMarkup = dPanel ? dPanel.innerHTML : '';
const dTitleAt = dMarkup.indexOf('<h2>Document Detail Table</h2>');
const dToolsAt = dMarkup.indexOf('toolbar document-tools');
const dTableAt = dMarkup.indexOf('splitbox splitcard');
ok('Documents tool row sits below the title and inside its card',
   !!dTitle && !!dCard && !!dTools && dCard.contains(dTools) &&
   dTitleAt >= 0 && dToolsAt > dTitleAt && dTableAt > dToolsAt,
   `title=${dTitleAt} tools=${dToolsAt} table=${dTableAt}`);
ok('Documents pager uses a panel-local attribute, not page routing',
   !!dPanel && !!dPanel.querySelector('[data-dpage="prev"]') && !!dPanel.querySelector('[data-dpage="next"]') &&
   !dPanel.querySelector('[data-page="prev"]'), 'data-dpage prev/next');
ok('Documents materialises at most 200 rows and reports the full count',
   !!dBody && dBody.querySelectorAll('tr').length > 0 && dBody.querySelectorAll('tr').length <= 200 &&
   !!dCntEl && /docs/.test(dCntEl.textContent) && /Page \d+ \/ \d+/.test(dCntEl.textContent),
   `rows=${dBody ? dBody.querySelectorAll('tr').length : 0} count=${dCntEl ? dCntEl.textContent : ''}`);
const dNext = dPanel && dPanel.querySelector('[data-dpage="next"]');
const dPrev = dPanel && dPanel.querySelector('[data-dpage="prev"]');
if(dNext && dPrev && dCntEl && /Page 1 \/ [2-9]/.test(dCntEl.textContent)){
  const before = dCntEl.textContent;
  dNext.click();
  ok('Documents Next advances one page without changing the sidebar page',
     /Page 2 \/ /.test(dCntEl.textContent) && dCntEl.textContent !== before &&
     D.body.dataset.page !== 'Documents' && dBody.querySelectorAll('tr').length <= 200,
     `${before} -> ${dCntEl.textContent}`);
  dPrev.click();
  ok('Documents Previous returns to page 1', /Page 1 \/ /.test(dCntEl.textContent), dCntEl.textContent);
}

// --- In-panel column filters (I-93) were removed from EVERY panel (Overdue, Validation Issues,
// Document Detail) in the 2026-10-20 cleanup — only the global Discipline/Stage chips (top bar)
// and the Overdue Type dropdown remain as scope/filter controls. So there must be NO in-panel
// filter buttons (tf-btn / cfPanel) anywhere.
ok('no in-panel filter buttons (tf-btn / cfPanel) remain on any panel',
   !D.querySelector('#cfBtn_issue') && !D.querySelector('#cfPanel_issue') &&
   !D.querySelector('#cfBtn_detail') && !D.querySelector('#cfPanel_detail') &&
   !D.querySelector('#cfBtn_overdue_delay') && !D.querySelector('#cfBtn_overdue_sourceTab') && !D.querySelector('#cfBtn_overdue_planned'),
   'issue/detail/overdue filter buttons absent');
// Overdue panel keeps only the Overdue Type dropdown (no per-column filter buttons)
ok('Overdue panel exposes no per-column filter buttons (Delay / Source Tab / Planned removed)',
   !D.querySelector('#cfBtn_overdue_delay') && !D.querySelector('#cfBtn_overdue_sourceTab') && !D.querySelector('#cfBtn_overdue_planned'),
   `delay=${!!D.querySelector('#cfBtn_overdue_delay')} sourceTab=${!!D.querySelector('#cfBtn_overdue_sourceTab')} planned=${!!D.querySelector('#cfBtn_overdue_planned')}`);
const ovT3 = D.querySelector('#ovBody').closest('table');
const ovTypeSel = D.querySelector('#ovType');
const ovBeforeAll = ovT3.querySelectorAll('tbody tr').length;
const ovTypeOpts = [...ovTypeSel.options].map(o => o.value).filter(Boolean);
if (ovTypeOpts.length) {
  ovTypeSel.value = ovTypeOpts[0]; ovTypeSel.dispatchEvent(new window.Event('change'));
  const after = ovT3.querySelectorAll('tbody tr').length;
  const typeColIdx = [...ovT3.querySelectorAll('thead th')].findIndex(th => th.textContent.includes('Overdue Type'));
  const mismatch = typeColIdx >= 0 && [...ovT3.querySelectorAll('tbody tr')].some(tr => {
    const cell = tr.children[typeColIdx]; return cell && cell.textContent.trim() !== ovTypeOpts[0];
  });
  // the dataset may be single-type (so the count need not shrink); what matters is that the dropdown
  // filters to exactly the selected type.
  ok('Overdue Type dropdown filters to the selected type', !mismatch && after > 0, `${ovBeforeAll} -> ${after}, type=${ovTypeOpts[0]}, mismatches=${mismatch}`);
  ok('the Overdue count updates with the selection', /docs/.test(D.querySelector('#ovCnt').textContent), D.querySelector('#ovCnt').textContent.trim());
  ovTypeSel.value = ''; ovTypeSel.dispatchEvent(new window.Event('change'));
  ok('clearing Overdue Type restores the full list', ovT3.querySelectorAll('tbody tr').length === ovBeforeAll, `${ovT3.querySelectorAll('tbody tr').length} vs ${ovBeforeAll}`);
}
ok('Overdue rows use the shared zebra design, not a row-level fill class', D.querySelectorAll('#overduePanel tr.over').length === 0,
   `over=${D.querySelectorAll('#overduePanel tr.over').length}`);
const ovCsvBtn = D.querySelector('#ovCsv');
const ovNoneOpt = D.createElement('option');
ovNoneOpt.value = '__none__'; ovNoneOpt.textContent = '__none__';
ovTypeSel.appendChild(ovNoneOpt);
ovTypeSel.value = '__none__'; ovTypeSel.dispatchEvent(new window.Event('change'));
ok('Overdue CSV is hidden when no rows match', !!ovCsvBtn && ovCsvBtn.hidden, `hidden=${ovCsvBtn && ovCsvBtn.hidden}`);
ok('hidden CSV is a real boolean attribute', !!ovCsvBtn && ovCsvBtn.hasAttribute('hidden'),
   `hidden=${ovCsvBtn && ovCsvBtn.hasAttribute('hidden')}`);
ovNoneOpt.remove(); ovTypeSel.value = ''; ovTypeSel.dispatchEvent(new window.Event('change'));
const csvBtns = [...D.querySelectorAll('.tool-actions .csv, .chart-actions .csv')];
const csvBeforeImages = csvBtns.filter(b => {
  const kids = [...b.parentElement.children];
  return !kids.slice(0, kids.indexOf(b)).some(x => x.classList.contains('dl') || x.classList.contains('cp'));
});
const csvBad = csvBtns.filter(b => !csvBeforeImages.includes(b)).map(b => `${b.id || b.className}@${b.parentElement.className}[${[...b.parentElement.children].map(x => x.className || x.tagName).join('>')}]`);
ok('CSV precedes image actions in every tool row', csvBtns.length > 0 && csvBeforeImages.length === csvBtns.length,
   `csv=${csvBtns.length} bad=${csvBad.join(',')}`);
const tablePanels = [...D.querySelectorAll('.panel')].filter(p => p.querySelector('table'));
const panelsWithCsv = tablePanels.filter(p => p.querySelector('.csv'));
ok('every table panel owns one CSV control', tablePanels.length > 0 && panelsWithCsv.length === tablePanels.length,
   `panels=${tablePanels.length} withCSV=${panelsWithCsv.length}`);

// --- I-114 (a): Overdue Type labels are WORKBOOK DATA (Code!AN -> Code!AO), not hard-coded. ---
ok('Overdue Type options come from the Code sheet block (no hard-coded "1st-submission")',
   ovTypeOpts.length === 3 && !ovTypeOpts.includes('1st-submission'), ovTypeOpts.join(' | '));
ok('Overdue Type labels use the canonical §4A.6 wording',
   ovTypeOpts.includes('Overdue — Submission') && ovTypeOpts.includes('Overdue — Resubmission') && ovTypeOpts.includes('Overdue — Client Review'),
   ovTypeOpts.join(' | '));

// --- I-114 (b): the column-visibility chooser is a LAYOUT control with its own class (§7.10 B7),
// so no data panel may carry the filter-trigger look (.tf-btn) any more. ---
const panelTfBtn = D.querySelectorAll('#overduePanel .tf-btn, #validationPanel .tf-btn, #detailPanel .tf-btn');
ok('no panel head uses the filter-trigger look (.tf-btn) — chooser has its own class',
   panelTfBtn.length === 0, `found=${panelTfBtn.length}`);
const ccBtn = D.querySelector('#ccBtn_overdue');
ok('column chooser uses .cc-btn / .cc-wrap (own class, no filter badge)',
   !!ccBtn && ccBtn.classList.contains('cc-btn') && !ccBtn.classList.contains('tf-btn') &&
   !!D.querySelector('#overduePanel .cc-wrap') && !ccBtn.querySelector('.tf-cnt'),
   ccBtn ? `classes=${ccBtn.className}` : 'chooser button missing');
ok('column chooser panel uses .cc-panel, no longer .tf-panel / .cf-panel',
   !!D.querySelector('#overduePanel .cc-panel') && !D.querySelector('#overduePanel .cf-panel'),
   'chooser panel class ok');
const strayTf = [...D.querySelectorAll('.tf-btn')].filter(b => !b.closest('header.app .filter-group'));
ok('.tf-btn is used only by row-narrowing global filters', strayTf.length === 0,
   strayTf.map(b => b.id || b.className).join(','));
ok('column chooser keeps no filter badge or filter-trigger class',
   !D.querySelector('.cc-btn.tf-btn') && !D.querySelector('.cc-btn .tf-cnt') && !!D.querySelector('.cc-panel'),
   `cc=${D.querySelectorAll('.cc-btn').length}`);

const ccPanel = D.querySelector('#ccPanel_overdue');
ccBtn.click();
ok('I-188 chooser opens on button click', !!ccPanel && ccPanel.hidden === false && ccBtn.getAttribute('aria-expanded') === 'true');
D.body.dispatchEvent(new window.MouseEvent('click', { bubbles:true }));
ok('I-188 chooser closes on click away', !!ccPanel && ccPanel.hidden === true && ccBtn.getAttribute('aria-expanded') === 'false');
ccBtn.click();
D.dispatchEvent(new window.KeyboardEvent('keydown', { key:'Escape', bubbles:true }));
ok('I-188 chooser closes on Escape', !!ccPanel && ccPanel.hidden === true && ccBtn.getAttribute('aria-expanded') === 'false');

// --- I-115 checks live in test_grid.mjs (they only need the grid kit, not the
//     full-workbook render, so they stay runnable on memory-constrained hosts). ---

// --- I-114 (c): panel-local rule-code filter (shared spec §7.10 B6 + §7.2.7 pt 6). ---
const vRule = D.querySelector('#vRule');
ok('Validation Issues panel offers a Rule select in the left tool group', !!vRule && !!vRule.closest('#validationIssuesPanel .tool-filters'),
   vRule ? 'rule select in tool-filters' : '#vRule missing');
if (vRule) {
  const vHeadTbl = D.querySelector('#vHead');
  const ruleOpts = [...vRule.options].map(o => o.value).filter(Boolean);
  ok('Rule options are the codes that actually fired, with counts',
     ruleOpts.length > 0 && /^V-\d+/.test(ruleOpts[0]), ruleOpts.slice(0, 4).join(' | '));
  const beforeRows = D.querySelectorAll('#vBody tr').length;
  const beforeTxt = D.querySelector('#vCnt') ? D.querySelector('#vCnt').textContent.trim() : '';
  const beforeShown = D.querySelector('[data-validation-count]') ? D.querySelector('[data-validation-count]').textContent.trim() : '';
  vRule.value = ruleOpts[0]; vRule.dispatchEvent(new window.Event('change'));
  const afterRows = D.querySelectorAll('#vBody tr').length;
  const afterTxt = D.querySelector('#vCnt') ? D.querySelector('#vCnt').textContent.trim() : '';
  const afterShown = D.querySelector('[data-validation-count]') ? D.querySelector('[data-validation-count]').textContent.trim() : '';
  const codeColIdx = vHeadTbl ? [...vHeadTbl.querySelectorAll('thead th')].findIndex(th => (th.textContent||'').trim() === 'Rule') : -1;
  const bad = codeColIdx >= 0 && [...D.querySelectorAll('#vBody tr')]
    .some(tr => tr.children[codeColIdx] && tr.children[codeColIdx].textContent.trim() !== ruleOpts[0]);
  ok('rule filter narrows the issue table to that code only', afterRows > 0 && !bad,
     `${beforeRows} -> ${afterRows}, code=${ruleOpts[0]}`);
  ok('issue count switches to "N of M issues"', /of \d+ issues/.test(afterTxt), `${beforeTxt} -> ${afterTxt}`);
  ok('Shown issues hook follows the local Rule filter', beforeShown !== afterShown, `${beforeShown} -> ${afterShown}`);
  // locality: a panel-local filter must NOT touch the severity summary chips or any other panel
  ok('severity summary chips still describe the whole run (unchanged)',
     !!(D.querySelector('#vChips') && D.querySelector('#vChips').textContent.length > 0) &&
     /Error|Warning|Info/.test(D.querySelector('#vChips').textContent),
     D.querySelector('#vChips').textContent.trim());
  ok('rule filter leaves the Detail table untouched',
     D.querySelector('#detailPanel #dCnt') && /docs/.test(D.querySelector('#detailPanel #dCnt').textContent),
     D.querySelector('#detailPanel #dCnt') ? D.querySelector('#detailPanel #dCnt').textContent.trim() : 'n/a');
  vRule.value = ''; vRule.dispatchEvent(new window.Event('change'));
  ok('clearing the rule filter restores every issue', D.querySelectorAll('#vBody tr').length === beforeRows,
     `${D.querySelectorAll('#vBody tr').length} vs ${beforeRows}`);
}

// --- I-172: exported images must snapshot the active theme, not the old navy literals. ---
{
  const vars = {
    '--thead-bg':'#123456', '--thead-fg':'#fedcba', '--muted':'#445566', '--surface':'#abcdef',
    '--line':'#334455', '--border':'#223344', '--text':'#111213', '--text2':'#222324',
    '--warn-bg':'#fff0aa', '--warn-fg':'#664400', '--bg':'#eeeeee', '--ds-zebra':'#f0f0f0', '--ds-sub-bg':'#e0e0e0'
  };
  Object.entries(vars).forEach(([k, v]) => D.body.style.setProperty(k, v));
  const et = ctx.__et();
  const curveSt = ctx.__cs();
  const curveSvg = curveSt ? ctx.__cem(curveSt) : '';
  ok('I-172 exportTheme reads the active thead background', et.theadBg === vars['--thead-bg'], et.theadBg);
  ok('I-172 exportTheme reads the active thead foreground', et.theadFg === vars['--thead-fg'], et.theadFg);
  ok('I-172 S-curve export uses theme header fill', !!curveSvg && curveSvg.includes(`fill="${vars['--thead-bg']}"`));
  ok('I-172 S-curve export uses theme header text', !!curveSvg && curveSvg.includes(`fill="${vars['--thead-fg']}"`));
  ok('I-172 S-curve export uses theme muted tick text', !!curveSvg && curveSvg.includes(`fill="${vars['--muted']}"`));
  ok('I-172 S-curve export drops legacy navy literal', !!curveSvg && !curveSvg.includes('#0F2D52'));

  const fakeMatrix = [{ discipline:'BS', Planned:2, Submitted:1, PlanMo:1, FcastMo:1, ActualMo:1,
    Approved:1, AWC:0, REJ:0, NAP:0, ov1:0, ov2:0, ov3:0, stages:[] }];
  ctx.__setmm('2026-12');
  const matrixHtml = ctx.__mrh(fakeMatrix);
  ok('I-172 matrix export uses theme header fill', matrixHtml.includes(`background:${vars['--thead-bg']}`));
  ok('I-172 matrix export uses theme header text', matrixHtml.includes(`color:${vars['--thead-fg']}`));
  ok('I-172 matrix export uses theme warning tint', matrixHtml.includes(`background:${vars['--warn-bg']}`) && matrixHtml.includes(`color:${vars['--warn-fg']}`));
  ok('I-172 matrix export drops legacy literals', !/0F2D52|#FFF9C4|#7a5b12/.test(matrixHtml));
}

console.log('I-187: KPI tooltips and at-risk window follow Code-sheet durations');
{
  const fakeModel = clientDays => ({
    meta: { today:'2026-10-12', projectStartDate:'', listEndRow:4000 },
    contract: { reviewRules:{ firstClientReview:clientDays, resubmissionDuration:14 }, lookups:{ uesh:{ codes:new Set(['Process']) } } },
    records: [{ sourceTab:'Process', rownum:2, docNo:'DOC-1', stage:'NA', isActive:true,
      fields:{'UESH Discipline':'Process','Forecast 1st Issue Date':'2026-11-02','Actual 1st Issue Date':''} }],
    issues: [], warnings: [], completenessGroup: []
  });
  const atRisk = days => {
    const v = ctx.__dv(fakeModel(days), {});
    const row = v.charts.scheduleVariance.find(x => x.name === 'At risk');
    return row ? row.value : -1;
  };
  ok('I-187 16-day forecast is at risk with a 20-day window', atRisk(20) === 1, 'n=' + atRisk(20));
  ok('I-187 16-day forecast is not at risk with a 14-day window', atRisk(14) === 0, 'n=' + atRisk(14));

  const tipResub = ctx.__kth('Overdue – Resub', '', '', { firstClientReview:31, resubmissionDuration:32 });
  const tipClient = ctx.__kth('Overdue – Client', '', '', { firstClientReview:31, resubmissionDuration:32 });
  ok('I-187 resub tooltip uses the Code-sheet resubmission value', tipResub.includes('32 working days'), tipResub);
  ok('I-187 client tooltip uses the Code-sheet client value', tipClient.includes('31 working days'), tipClient);
  const liveTip = D.querySelector('[data-kpi="overdueClientReview"]');
  ok('I-187 live KPI tooltip carries a configured day value', !!liveTip && /more than \d+ working days/.test(liveTip.getAttribute('data-tip') || ''));
}

console.log('I-189/I-190: holiday hints and archive cleanup');
{
  const tipResub = D.querySelector('[data-kpi="overdueResubmission"]');
  const tipClient = D.querySelector('[data-kpi="overdueClientReview"]');
  ok('I-189 resub tooltip states the public-holiday limit', !!tipResub && (tipResub.getAttribute('data-tip') || '').includes('Public holidays are not excluded'));
  ok('I-189 client tooltip states the public-holiday limit', !!tipClient && (tipClient.getAttribute('data-tip') || '').includes('Public holidays are not excluded'));
  const helpBtn = D.querySelector('#helpBtn');
  if (helpBtn) helpBtn.click();
  const helpText = D.querySelector('#helpBody') ? D.querySelector('#helpBody').textContent : '';
  ok('I-189 Help states the working-day holiday limit', /Public holidays are not excluded/.test(helpText));
  const helpClose = D.querySelector('.help-modal:not([hidden]) .close');
  if (helpClose) helpClose.click();
  ok('I-190 root test archived', !fs.existsSync(path.join(ROOT, '_chk.mjs')) && fs.existsSync(path.join(ROOT, 'archive', '_chk.mjs')));
  ok('I-190 old samples archived', !fs.existsSync(path.join(ROOT, 'Arch')) && fs.existsSync(path.join(ROOT, 'archive', 'Arch')));
  ok('I-190 baseline HTML archived', !fs.existsSync(path.join(ROOT, 'workplan', 'reports', 'MDL-I119-I120-I172-2026-12-04', 'MDL-Dashboard.before.html')) && fs.existsSync(path.join(ROOT, 'archive', 'MDL-Dashboard.before.I119-I120-I172.html')));
  ok('I-190 unused legacy tokens removed', !html.includes('--warn:#') && !html.includes('--bad:#'));
}

let pass = 0;
for (const c of checks) { console.log((c.pass ? 'PASS' : 'FAIL') + ' - ' + c.name + (c.extra ? '  [' + c.extra + ']' : '')); if (c.pass) pass++; }
console.log(`\n${pass}/${checks.length} checks passed`);
process.exit(pass === checks.length ? 0 : 1);
