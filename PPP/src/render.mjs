/* PPP render - extracted from the Procurement-Dashboard.html inline script (I-76, P1).
   Revision 1.20 - 2026-12-12 - Codex: I-185–I-187. Keep row provenance, select busiest overdue stage and report resize failures.
   Revision 1.19 - 2026-12-12 - Codex: I-166. Remove overlapping month labels by measured text bounds.
   Revision 1.18 - 2026-12-12 - Codex: I-177 to I-179. Fix empty CSV actions, split column pairing and chart focus.
   Revision 1.17 - 2026-12-12 - Codex: I-173. Fit the forecast note on one line.
   Revision 1.16 - 2026-12-12 - Codex: I-173. Count forecast sources across filtered packages.
   Revision 1.15 - 2026-12-12 - Codex: I-173. Show the full date range for forecast totals.
   Revision 1.14 - 2026-12-12 - Codex: I-173. Show forecast date sources below the PO Schedule legend.
   Revision 1.13 - 2026-12-12 - Codex: I-172. Clamp the PO look-ahead to the target month.
   Revision 1.12 - 2026-12-11 - Codex: Provide the Welcome Help dialog.
   Revision 1.11 - 2026-12-11 - Codex: Batch 3. Fit the PO Schedule axis and legend.
   Revision 1.10 - 2026-12-11 - Codex: I-161. Apply the shared download name format to XLSX.
   Revision 1.9 - 2026-12-11 - Codex: I-157 to I-159. Share CSV handlers, export full
     table data to XLSX, and apply empty category selection to package views.
   Revision 1.8 - 2026-12-02 - CodeBuddy (AI): I-121 — S-curve panel spec conformance:
     dual-handle range track (data-c1period), preset chips (6M/12M/24M/YTD/All), two-row
     chart head (tool row + time bar row), tick marks (data-c1month), Month – Month period
     text, rotated bold --text2 Y-axis caption, nice-number Y ticks, responsive SVG width,
     aria-label/aria-valuetext on inputs. Closes I-122 through I-131.
   Revision 1.7 - 2026-12-01 - CodeBuddy (AI): I-105 — remove the stray `async` token left above the
     I-103 load-flow state; the module now imports in Node and the browser.
   Revision 1.0 - 2026-10-30 - opencode (AI): first extraction; behaviour unchanged.
   Revision 1.6 - 2026-11-01 - opencode (AI): P7. The split header follows spec 7.2.15:
     one .splitcard container, a .vheadwrap header port, a --ds-sbw gutter column, body-derived
     column widths and a ResizeObserver lock-step, all through syncSplitTable().
   Revision 1.5 - 2026-11-01 - opencode (AI): P6.3. KPI cards carry a status class and two lines only;
     
enderKPIs() writes no sub-line and no inline colour; CSV actions use the shared .btn-secondary.
   Revision 1.4 - 2026-11-01 - opencode (AI): P6.2. Panels conform to spec 4-4.5:
     setupPanels() (DOM-order number, Help/Collapse, persisted collapse), splitTable() for the
     four bounded tables, the drill-down button contract, the validation count strip and Rules
     table, and the benchmark rendered from BENCH_ROWS.
   Revision 1.3 - 2026-10-30 - opencode (AI): P6.1. Shared shell: two-row header, menu bar with
     Load / Export / Search / Warnings / layout, left navigation sidebar, warning area inside the
     content zone. Search is a real S4 filter; Settings holds the theme picker.
   Revision 1.2 - 2026-10-30 - opencode (AI): P3. Absent values (blank or formula error) are
     skipped by every tally, and W-FORMULA notices route to the error banner as fatal strips.
   Revision 1.1 - 2026-10-30 - opencode (AI): P2. One deriveView() step computes every count,
     average and list; each render function paints a part of that view and nothing else. The
     remaining UI state (PO window, bars toggle, overdue stage, look-ahead horizon) lives in
     STATE. STAGES and the stage date helpers are imported from pipeline.mjs. */

import { parseXlsx } from './xlsx-reader.mjs';
import { buildModel, validate, fmt, LOOKUP_HEADERS, STAGES, todayMidnight, stageDue, stageIsOverdue } from './pipeline.mjs';

function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function trunc(s,n){ s=String(s==null?'':s); return s.length>n? s.slice(0,n-1)+'…' : s; }
/* I-25 (cleaned 2026-09-16): the former `normPerson()` helper was dead code —
   defined and never called, so V-12 could never fire. The engineer tally keys on
   the raw trimmed string, so variants like "Dilip/Siva" vs "Dilip / Siva" are
   reported as distinct values by design (the workbook is the place to fix them,
   and V-12 surfaces them when they appear). Removed rather than wired up: adding
   a normaliser here would silently merge genuinely different entries. */
function safeCall(fn, errId){ try{ fn(); }catch(e){ const el=document.getElementById(errId); if(el) el.innerHTML='<div class="empty ds-bad">Chart error: '+esc(e.message)+'</div>'; console.error(e); } }
/** Report a layout failure without replacing the current dashboard view. */
function runLayoutUpdate(operation, apply){
  try{ apply(); return true; }
  catch(err){
    console.error('['+operation+']',err);
    toast(operation+' failed: '+err.message,'error');
    return false;
  }
}
function openBanner(b, ctx){ b.style.display='block'; const h=b.offsetHeight; if(h){ document.documentElement.style.setProperty('--banner-h', h+'px'); document.body.classList.add('banner-open'); document.body.classList.toggle('banner-welcome', ctx==='welcome'); } }
function closeBanner(b){ b.style.display='none'; b.innerHTML=''; document.body.classList.remove('banner-open','banner-welcome'); document.documentElement.style.removeProperty('--banner-h'); }
function showError(msg){
  /* S1/S2 failure: the dashboard is not shown, so the message goes on the welcome card. The
     #errBanner inside the content zone is only for warnings on a loaded dashboard (§3.1). */
  const w=document.getElementById('welcomeErr');
  if(w){ w.hidden=false; w.innerHTML='<b>Load failed.</b> '+esc(msg)+' &nbsp;·&nbsp; press F12 → Console for the full trace.'; }
  const dash=document.getElementById('dash');
  if(dash) dash.style.display='none';
  const welcome=document.getElementById('welcome');
  if(welcome) welcome.style.display='flex';
}
function toast(msg,kind){ const t=document.getElementById('toast'); t.textContent=msg; t.className='toast show'+(kind?' toast-'+kind:''); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('show'),2200); }

/* ============== build ============== */
/* STATE (I-30): single source of truth. The view is a pure function of
   STATE — handlers mutate STATE, then call render(); the DOM is write-only.
   Replaces the old trio DB / LAST_REPORT / SELECTED_CATS + scattered
   localStorage reads. P2 moved the last module-level state into this object:
   the PO period window, the bars toggle, the overdue stage and the look-ahead
   cache all live here (or in the derived view) now. */
export const STATE = {
  model:null,                       // {project, packages, lookups, lookupMeta, statusCanon, codeInfo}
  report:null,                      // validation report
  view:null,                        // S4 output — the only source the renderers paint from
  filter:{ cats:null }, // cats:null = all categories. Stage selection is NOT here — it is the `ovlStage` seg preference (§7.5)
  search:'',                        // menu-bar search text (D12)
  searchField:'all',                // which column the search applies to (B5 picker)
  chartView:{ packages:'status', data:'dqByRule' }, // interactive panel selected breakdowns
  prefs:{ chartType:{}, poBars:true }, // chartType: key -> 'bar' | 'pie' (persisted); poBars is session-only
  poWin:{ from:0, to:0, _n:0 },     // PO period window over month indices
  ui:{ typeFilterBound:false, collapsed:{}, valCols:{ value:true, message:true }, ruleCols:{ group:true, description:true }, valCode:'', valPage:1 } // panel state + one-time DOM wiring guards
};

/* ---- chart-type preference (persisted, I-30) ---- */
function prefKey(k){ return 'ppp-chart-'+k; }
function getPref(k){
  if(STATE.prefs.chartType[k]==null){
    let v='bar'; try{ v=localStorage.getItem(prefKey(k))||'bar'; }catch(e){}
    STATE.prefs.chartType[k]=v;
  }
  return STATE.prefs.chartType[k];
}
function setPref(k,v){ STATE.prefs.chartType[k]=v; try{ localStorage.setItem(prefKey(k),v); }catch(e){} }

function catLabel(k){ return k==='__blank__'?'(blank)':k; }

/* Type filter (Panel 1 chrome). The category list is part of the derived view; the DOM wiring is
   bound once, and later renders only rewrite the panel HTML and the label. */
function buildTypeFilter(cats){
  const allChk=!STATE.filter.cats || STATE.filter.cats.size===cats.length;
  const sel=allChk?cats.length:(STATE.filter.cats?STATE.filter.cats.size:0);
  let html='<div class="tf-head"><label><input type="checkbox" id="tfAll" '+(allChk?'checked':'')+'> <b>All Categories</b></label>';
  html+='<div class="tf-note">Choose one or more categories; every panel follows the selection.</div>';
  html+='<div class="tf-divider"></div></div>';
  html+='<div class="tf-list">';
  cats.forEach(k=>{
    const chk=allChk||STATE.filter.cats.has(k);
    html+='<label title="'+esc(catLabel(k))+'"><input type="checkbox" class="tf-cat" data-cat="'+esc(k)+'" '+(chk?'checked':'')+'><span class="tf-name">'+esc(catLabel(k))+'</span></label>';
  });
  html+='</div>';
  html+='<div class="tf-foot"><span id="tfFoot">'+(allChk?('All '+cats.length+' selected'):(sel+' of '+cats.length+' selected'))+'</span><button type="button" class="tf-reset" id="tfReset">Reset</button></div>';
  const panel=document.getElementById('tfPanel');
  const focused=document.activeElement;
  const focusId=focused && panel.contains?.(focused) ? focused.id : '';
  const focusCat=focused && panel.contains?.(focused) ? focused.getAttribute('data-cat') : null;
  panel.innerHTML=html;
  if(focusId) document.getElementById(focusId)?.focus();
  else if(focusCat!==null) [...panel.querySelectorAll('.tf-cat')].find(input=>input.dataset.cat===focusCat)?.focus();
  updateTfLabel();
  if(STATE.ui.typeFilterBound) return;
  STATE.ui.typeFilterBound=true;

  /* One delegated listener on the panel element. The panel HTML is repainted on every render, so
     listeners attached to the child checkboxes would be discarded with them. */
  document.getElementById('tfPanel').addEventListener('click', e=>{
    const t=e.target||{};
    if(t.id==='tfReset'){
      STATE.filter.cats=null;
      document.querySelectorAll('.tf-cat').forEach(b=>{ b.checked=true; });
      document.getElementById('tfAll').checked=true;
      updateTfLabel(); render();
    }
  });
  document.getElementById('tfPanel').addEventListener('change', e=>{
    const t=e.target||{};
    if(t.id==='tfAll'){
      document.querySelectorAll('.tf-cat').forEach(b=>{ b.checked=t.checked; });
      STATE.filter.cats = t.checked ? null : new Set();
    } else if(t.classList && t.classList.contains('tf-cat')){
      const checked=[...document.querySelectorAll('.tf-cat:checked')].map(b=>b.getAttribute('data-cat'));
      const all=document.querySelectorAll('.tf-cat');
      if(checked.length===all.length){ STATE.filter.cats=null; document.getElementById('tfAll').checked=true; }
      else { STATE.filter.cats=new Set(checked); document.getElementById('tfAll').checked=false; }
    } else return;
    updateTfLabel(); render();
  });
}

function updateTfLabel(){
  const cats=(STATE.view&&STATE.view.catList)||[];
  const allChk=!STATE.filter.cats||STATE.filter.cats.size===cats.length;
  const sel=allChk?cats.length:(STATE.filter.cats?STATE.filter.cats.size:0);
  const btn=document.getElementById('tfBtn');
  const lbl=document.getElementById('tfLabel');
  const badge=document.getElementById('tfCount');
  if(lbl) lbl.textContent='Categories';
  if(btn){
    btn.classList.toggle('is-filtered', !allChk);
    btn.title = allChk ? 'All categories' : sel+' of '+cats.length+' categories selected';
  }
  if(badge){ badge.textContent=String(sel); badge.hidden=allChk; }
  const foot=document.getElementById('tfFoot');
  if(foot) foot.textContent = allChk ? ('All '+cats.length+' selected') : (sel+' of '+cats.length+' selected');
}

/* ============== S4 — the single aggregation step ============== */
/* deriveView() is the ONLY place that counts, averages or groups. Every number the page shows is
   produced here once, from the full model and STATE, and returned as one view object. The render
   functions below paint that view; they never re-filter or re-count (D10, §3.8 S4/S5). */
export function deriveView(model, state){
  const report = state.report;
  const today = todayMidnight();
  const all = model.packages;

  /* I-159: null selects all categories. An empty set selects zero packages. */
  const cats = state.filter.cats;
  const q = String(state.search||'').trim().toLowerCase();
  const inCats = cats ? all.filter(p=>cats.has(p.itemCategory||'__blank__')) : all;
  /* D12: search is one more AND filter over the package record. The picker (B5) narrows the column. */
  const SEARCH_FIELDS={title:p=>p.title,packageNo:p=>p.packageNo,discipline:p=>p.discipline,itemCategory:p=>p.itemCategory,status:p=>p.status};
  const searchField=(state.searchField&&SEARCH_FIELDS[state.searchField])?state.searchField:'all';
  const active = !q ? inCats : inCats.filter(p=>{
    const hay = searchField==='all'
      ? [p.title,p.packageNo,p.discipline,p.itemCategory,p.status].map(v=>String(v==null?'':v).toLowerCase()).join(' ')
      : String(SEARCH_FIELDS[searchField](p)==null?'':SEARCH_FIELDS[searchField](p)).toLowerCase();
    return hay.includes(q);
  });

  const catList = [...new Set(all.map(p=>p.itemCategory||'__blank__'))]
    .sort((a,b)=>{ if(a==='__blank__') return 1; if(b==='__blank__') return -1; return a.localeCompare(b); });

  /* ---- status bar ---- */
  const total = all.length;
  const shown = active.length;
  const started = active.filter(p=>p.status&&p.status!=='Not Start').length;
  /* Absent values are excluded from the denominator (blank status is not a status). */
  const withStatus = active.filter(p=>p.status!=null && String(p.status).trim()!=='').length;
  const pct = withStatus ? Math.round(started/withStatus*100) : 0;
  const filt = !cats ? 'All categories'
    : cats.size+' categor'+(cats.size>1?'ies':'y')+' selected';
  const status = { total, shown, started, withStatus, pct, filt, today, search:q, searchField };

  /* ---- Panel 1: KPI cards ---- */
  const T=active.length;
  const canon=model.statusCanon||(v=>String(v==null?'':v));
  const st=tallyBy(active,p=>canon(p.status));   // absent statuses are skipped
  const notStart=st['Not Start']||0;
  const delivered=active.filter(p=>{ const d=String(canon(p.status)).toLowerCase(); return d.includes('delivered')||d.includes('receive inspection'); }).length;
  const stTotal=Object.values(st).reduce((a,b)=>a+b,0);
  const startedPct=stTotal?Math.round((stTotal-notStart)/stTotal*100):0;
  const lt=active.filter(p=>p.leadTime!=null&&!isNaN(p.leadTime)).length;
  const eng=active.filter(p=>p.engineer!=null&&String(p.engineer).trim()!=='').length;
  const poIssued=active.filter(p=>p.poActual!=null&&p.poActual!=='').length;
  /* Empty view guard: a filter can match nothing, and n/0 must not print NaN. */
  const pctOf=n=>T?Math.round(n/T*100):0;
  /* Spec §5: exactly two lines per card (value + label) and a status class that sets the top strip. */
  const kpis=[
    {v:T,l:'Total Packages',c:'',n:T,den:T,pct:T?100:0,def:'Every package in the current filter.'},
    {v:startedPct+'%',l:'Started (≠ Not Start)',c:startedPct>=60?'ok':startedPct>=40?'amb':'warn',n:stTotal-notStart,den:stTotal,pct:startedPct,def:'At least one procurement stage is started; packages with a blank status are excluded from the share.'},
    {v:poIssued,l:'PO Issued',c:T&&poIssued/T>=0.5?'ok':'warn',n:poIssued,den:T,pct:pctOf(poIssued),def:'A PO Actual date exists, which is the only evidence that a PO is issued.'},
    {v:pctOf(delivered)+'%',l:'Delivered / RI',c:delivered>0?'ok':'warn',n:delivered,den:T,pct:pctOf(delivered),def:'Status is Delivered or Receive Inspection.'},
    {v:lt+'/'+T,l:'Lead-time estimated',c:T&&lt/T>=0.5?'ok':'warn',n:lt,den:T,pct:pctOf(lt),def:'An estimated lead time is recorded for the package.'},
    {v:eng+'/'+T,l:'Engineer assigned',c:'ok',n:eng,den:T,pct:pctOf(eng),def:'An engineer name is recorded for the package.'}
  ];

  const reported=(report&&report.issues)||[];
  const activeIds=new Set(active.map(p=>p.id));
  const activeRows=new Set(active.map(p=>p._row));
  const iss=active.length===total ? reported : reported.filter(i=>i.kind==='system'||
    (i.sourceRows?i.sourceRows.some(row=>activeRows.has(row)):activeIds.has(i.pkg)));
  const viewReport={issues:iss};

  /* ---- Panel 2: interactive chart items (every breakdown, computed once) ---- */
  const interactive = {
    packages: {
      status: statusItems(active, model),
      discipline: tallyItems(active,'discipline',{sort:true}),
      itemCategory: tallyItems(active,'itemCategory',{sort:true, blankLabel:'Unassigned'}),
      criticality: critItems(active, model),
      engineer: tallyItems(active,'engineer',{sort:true, blankLabel:'Unassigned'}),
      supplierBuyerPE: supplierBuyerPEItems(active),
      stageOverdue: stageOverdueItems(active, today),
      scheduleHealth: scheduleHealthItems(active, today)
    },
    data: {
      dqByRule: dqByRuleItems(model, viewReport),
      dqByPackage: dqByPackageItems(active, viewReport),
      dqByDiscipline: dqByDisciplineItems(active, viewReport)
    }
  };

  /* ---- Panel 3: PO plan / forecast / actual ---- */
  /* The DOMAIN is project-level (full package set) so the axis never moves with the category
     filter (I-70); the COUNTS use the filtered set. */
  const domDates=[];
  all.forEach(p=>['poPlan','poForecast','poActual'].forEach(f=>{ const d=p[f]; if(d instanceof Date && !isNaN(d)) domDates.push(d); }));
  let po = null;
  if(domDates.length){
    const psVal=model.project.startDate;
    const projStart=(psVal instanceof Date && !isNaN(psVal))?psVal:null;
    let dataMin=null,maxD=null;
    domDates.forEach(d=>{ if(!dataMin||d<dataMin)dataMin=d; if(!maxD||d>maxD)maxD=d; });
    const tlStart=(projStart&&dataMin&&dataMin<projStart)?dataMin:(projStart||dataMin);
    let end=new Date(maxD.getFullYear(),maxD.getMonth()+1,1);
    if(projStart){ const ps=new Date(projStart.getFullYear(),projStart.getMonth(),1); if(ps>end) end=ps; }
    const months=[]; { let c=new Date(tlStart.getFullYear(),tlStart.getMonth(),1), e=new Date(end.getFullYear(),end.getMonth(),1); while(c<=e){ months.push(ym(c)); c.setMonth(c.getMonth()+1); } }
    const n=months.length;
    const idx=m=>months.indexOf(m);
    const pMonth=Array(n).fill(0), fMonth=Array(n).fill(0), aMonth=Array(n).fill(0);
    let recordedForecastCount=0, planFallbackCount=0;
    active.forEach(r=>{
      let i;
      if(r.poPlan instanceof Date&&!isNaN(r.poPlan)&&(i=idx(ym(r.poPlan)))>=0) pMonth[i]++;
      const f=r.poForecast||r.poPlan;                       // forecast blanks fall back to plan
      if(f instanceof Date&&!isNaN(f)&&(i=idx(ym(f)))>=0){
        fMonth[i]++;
        if(r.poForecast) recordedForecastCount++;
        else planFallbackCount++;
      }
      if(r.poActual instanceof Date&&!isNaN(r.poActual)&&(i=idx(ym(r.poActual)))>=0) aMonth[i]++;
    });
    const pCum=pMonth.slice(), fCum=fMonth.slice(), aCum=aMonth.slice();
    for(let i=1;i<n;i++){
      pCum[i]+=pCum[i-1]; fCum[i]+=fCum[i-1]; aCum[i]+=aCum[i-1];
    }
    const hasForecast=all.some(p=>p.poForecast instanceof Date&&!isNaN(p.poForecast));
    const projStartIdx=projStart?idx(ym(projStart)):-1;
    const todayIdx=idx(ym(today));
    const lastIdxOf=arr=>{ let k=-1; for(let i=0;i<arr.length;i++) if(arr[i]>0) k=i; return k; };
    const lastPlanIdx=lastIdxOf(pMonth), lastForecastIdx=lastIdxOf(fMonth), lastActualIdx=lastIdxOf(aMonth);
    const actualEndIdx=Math.max(lastActualIdx, todayIdx);
    /* Default / reset the window ONLY when the domain month count changes (a new file). */
    const win=state.poWin;
    if(!win||win._n!==n){ state.poWin={from:0,to:n-1,_n:n}; }
    state.poWin.from=Math.min(state.poWin.from,n-1); state.poWin.to=Math.min(state.poWin.to,n-1);
    if(state.poWin.from>state.poWin.to){ const t=state.poWin.from; state.poWin.from=state.poWin.to; state.poWin.to=t; }
    po={months,pNew:pMonth,fNew:fMonth,aNew:aMonth,pCum,fCum,aCum,recordedForecastCount,planFallbackCount,projStartIdx,todayIdx,hasForecast,
        lastPlanIdx,lastForecastIdx,lastActualIdx,actualEndIdx,
        projStartLabel:projStart?fmt(projStart):'', projStart,
        window:{from:state.poWin.from,to:state.poWin.to}};
  }

  /* ---- Panel 4: PO look-ahead ---- */
  const h=lookHorizon();
  const lookEnd=new Date(today.getFullYear(), today.getMonth()+h+1, 0);
  // Start at the last day of the target month so a shorter month cannot overflow.
  lookEnd.setDate(Math.min(today.getDate(), lookEnd.getDate()));
  const isDate=d=>d instanceof Date&&!isNaN(d);
  const lookList=active.filter(p=>isDate(p.poPlan)&&p.poPlan>=today&&p.poPlan<=lookEnd&&!isDate(p.poActual))
    .sort((a,b)=>a.poPlan-b.poPlan);
  const look={list:lookList, end:lookEnd, from:today, h};

  /* ---- Panel 5: overdue by stage ---- */
  /* Collect every overdue row first, then pick the ONE stage to display (§7.5). Counting before
     selecting lets the default land on a stage that actually has rows. */
  const ovlAll=[];
  active.forEach(p=>{
    OVL_STAGES.forEach(([k,lab])=>{
      if(stageIsOverdue(p,k,today)){
        const due=p[k+'Plan'];
        ovlAll.push({p,k,lab,due,days:Math.round((today-due)/86400000)});
      }
    });
  });
  ovlAll.sort((a,b)=>a.due-b.due);
  const ovlCounts={}; OVL_STAGES.forEach(([k])=>ovlCounts[k]=0); ovlAll.forEach(r=>ovlCounts[r.k]++);
  let ovlSel=state.prefs.chartType.ovlStage;
  if(ovlSel==null) ovlSel=getPref('ovlStage');   // honour the saved choice on first render
  if(OVL_KEYS.indexOf(ovlSel)<0){
    ovlSel=OVL_KEYS.reduce((best,key)=>ovlCounts[key]>ovlCounts[best]?key:best);
    state.prefs.chartType.ovlStage=ovlSel;   // resolved once, then kept until the user changes it
  }
  const overdue={ all:ovlAll, counts:ovlCounts, sel:ovlSel, rows:ovlAll.filter(r=>r.k===ovlSel), today };

  /* ---- Panel 7: validation ---- */
  const sys=iss.filter(i=>i.kind==='system');
  const warns=(report&&report.warnings)||[];   // W-FORMULA, §3.8.4
  const data=iss.filter(i=>i.kind==='data');
  const counts={error:0,warning:0,info:0};
  data.forEach(i=>{ if(counts[i.sev]!=null) counts[i.sev]++; });
  const refs=[], refIdx={};
  iss.forEach(i=>{ if(!(i.code in refIdx)){ refIdx[i.code]=refs.length; refs.push({code:i.code,desc:i.desc||'',group:i.group||'',trigger:i.trigger||'',kind:i.kind||'',sev:i.sev||'info'}); } });
  refs.sort((a,b)=>String(a.code).localeCompare(String(b.code)));
  const issues={ sys, warns, banner:sys.concat(warns), data, counts, refs, total:iss.length };

  return { active, catList, status, kpis, issues, panels:{ interactive, po, look, overdue } };
}

/* S4 boundary: a derive failure keeps the dashboard on screen and reports in the banner. */
function stageError(stage, err){
  const b=document.getElementById('errBanner');
  if(b){
    b.innerHTML='<div class="sys-banner-item fatal">⛔ <b>'+esc(stage)+' failed</b> '+esc(err.message)+'</div>';
    openBanner(b,'dash');
  }
  console.error('['+stage+']', err);
}

/* Single render entry (I-30): one derive step, then paint-only renderers. */
export function render(){
  applyFontScale();
  if(!STATE.model) return;
  let v;
  try{ v=deriveView(STATE.model, STATE); }
  catch(e){ stageError('S4 derive', e); return; }
  STATE.view=v;
  safeCall(()=>buildTypeFilter(v.catList), 'tfPanel');
  safeCall(()=>renderValidation(v, STATE.model), 'vcard');
  safeCall(()=>renderKPIs(v.kpis), 'kpis');
  safeCall(()=>renderInteractive(v), 'charts');
  safeCall(()=>renderPOMonthly(v.panels.po), 'poCum');
  safeCall(()=>renderLookAhead(v.panels.look), 'lookahead'); // operational as-of = today; horizon = user-selected calendar months (1/2/3/4/6, default 3)
  safeCall(()=>renderOverdueList(v.panels.overdue), 'ovlList'); // P1 — overdue measured against real TODAY
  safeCall(()=>renderBenchmark(), 'benchmark');
  safeCall(()=>updateStatusBar(v.status), 'statusBar');
  safeCall(()=>paintFilterArea(v), 'filterArea');
  safeCall(()=>paintWarnings(v), 'warnBtn');
  safeCall(()=>setupPanels(), 'panels');
  safeCall(()=>syncAllSplits(), 'split');
  safeCall(()=>assignCrosshairIds(), 'crosshair');
}

/* Active-filter strip inside the content zone (§3.1 data-shell="filter-area"). The strip is
   always visible and summarises the global filters, mirroring the MDL filter strip. */
function paintFilterArea(v){
  const el=document.getElementById('filterArea'); if(!el) return;
  const chips=[];
  const cats=STATE.filter.cats;
  if(cats) chips.push('<span class="fchip">'+esc(cats.size+' of '+v.catList.length+' categories')+'</span>');
  if(v.status.search){ const lab={all:'All columns',title:'Title',packageNo:'Package no.',discipline:'Discipline',itemCategory:'Item category',status:'Status'}[v.status.searchField]||'All columns'; chips.push('<span class="fchip">Search ('+esc(lab)+'): '+esc(v.status.search)+'</span>'); }
  el.innerHTML='Global filters — '+(chips.length?chips.join(''):'<span class="fchip">All packages (no filter applied)</span>');
}

/* Warning toggle: the count is derived; the user controls visibility only. */
function paintWarnings(v){
  const n=(v.issues.banner||[]).length;
  const c=document.getElementById('warnCount'); if(c) c.textContent=String(n);
  const b=document.getElementById('warnBtn');
  if(b){ b.setAttribute('aria-pressed', String(!STATE.ui.warnHidden)); b.classList.toggle('active', n>0); }
}

/* Live status bar (spec §3.6 / AGENTS §18.2): full-width chrome strip. Left group holds the
   current state and the loaded file; the right group holds the version, the page update date
   and the copyright. Counts and filter state are NOT repeated here — they live in the panel
   chips and the global filter strip (§3.1 data-shell="filter-area"). */
const APP_VERSION = '1.59';
function updateStatusBar(s){
  const bar=document.getElementById('statusBar'); if(!bar) return;
  bar.hidden=false;
  const file=STATE.filename?'<span><b>File:</b> '+esc(STATE.filename)+'</span>':'';
  bar.innerHTML='<span class="sb-left"><span class="sb-dot" title="Workbook loaded"></span>'
    +file+'</span>'
    +'<span class="sb-right">PPP Dashboard v'+APP_VERSION
    +' · Updated '+fmt(s.today)+' · © UESH 2026</span>';
}

/* I-31 (Wave 2): split the former buildDashboard() into three single-purpose
   functions so the data layer (03) and logic layer (04) become unit-testable:
     parseWorkbook()  -> locate the PPP + Code sheets
     buildModel()     -> parse contract, map columns, read lookups, build packages
     buildDashboard() -> thin orchestrator: wire the view, validate, render */
export function buildDashboard(result, filename){
  const {model, vctx} = buildModel(result, filename);
  STATE.model = model;
  STATE.filename = filename;

  STATE.filter.cats=null;

  /* S3 boundary: a validation failure does NOT hide the dashboard (§3.8.2 rule 8). The system
     notice goes to #errBanner through the normal validation renderer and the page stays usable. */
  let report;
  try { report = validate(model.packages, vctx); }
  catch(err){
    console.error(err);
    report = { total:1, issues:[{ kind:'system', sev:'error', code:'VALIDATE', pkg:'—', field:'', value:'',
      msg:'Validation failed: '+err.message, desc:'', group:'', trigger:'' }] };
  }
  STATE.report = report;
  STATE.model.warnings = report.warnings || [];

  /* reveal ONLY after validation has run — no empty-dashboard flash */
  document.getElementById('welcome').style.display='none';
  const dashEl=document.getElementById('dash');
  dashEl.style.display='';
  dashEl.classList.remove('hidden');
  const werr=document.getElementById('welcomeErr'); if(werr) werr.hidden=true;
  const dashTitle=(vctx.codeMeta&&vctx.codeMeta['Dashboard Title'])?String(vctx.codeMeta['Dashboard Title']).trim():'';
  document.getElementById('projTitle').textContent=STATE.model.project.title||'—';
  document.getElementById('dashTitle').textContent=dashTitle;
  const ps=STATE.model.project.startDate;
  document.getElementById('metaLine').textContent=(STATE.model.project.client?STATE.model.project.client+' · ':'')+(STATE.model.project.code?STATE.model.project.code+' · ':'')+'Project start '+(ps&&!isNaN(ps)?fmt(ps):'—')+' · As-of '+fmt(todayMidnight());

  render();

  window.scrollTo(0,0);
}

export function renderCodeMap(model){
  const ci=model.codeInfo||{}, LM=model.lookupMeta||{};
  const parts=[];
  parts.push('<b>Code sheet:</b> '+(ci.fieldCount||0)+' field mapping(s) read from A/B');
  parts.push(ci.hasTypes ? ('Data Type (C): '+ci.typeCount+' value(s)') : 'Data Type (C): <span class="ds-warn">empty — all fields default to Text</span>');
  /* I-11: report where the Error table was found, so the rule wording's origin
     is verifiable on screen just like the lookup blocks below. */
  parts.push(ci.errorCodeCol
    ? ('Error table: col '+(ci.errorDescCol||'?')+' · code col '+ci.errorCodeCol+' · '+ci.errorCount+' code(s)'+(ci.errorSeverityCol?' · sev col '+ci.errorSeverityCol:'')+(ci.errorGroupCol?' · group col '+ci.errorGroupCol:''))
    : 'Error table: <span class="ds-warn">not found</span>');
  /* Derived from lookupMeta itself — no hardcoded key list, so a block added or
     removed in one place (LOOKUP_HEADERS) shows up here automatically (I-49).
     Each block reports its description column AND its paired code column, with
     each column's OWN value count — a code column whose header exists but whose
     body is blank renders "(empty)" instead of silently borrowing the
     description column's count, which would claim data that is not in the sheet. */
  const lk=Object.values(LM).map(v=>{
    if(!v.col) return v.title+': <span class="ds-warn">not found</span>';
    let s=v.title+': col '+v.col+' ('+v.n+')';
    if(v.codeCol && v.codeCol!==v.col)
      s+=' · code col '+v.codeCol+(v.codeN ? ' ('+v.codeN+')' : ' <span class="ds-warn">(empty)</span>');
    return s;
  });
  return parts.join(' · ')+'<br>'+lk.join(' · ');
}
/* I-11: one line per rule code that appears in this report, showing the wording
   the business maintains in the Code sheet Error table (Code!Q:V).
   Deduplicated on purpose — the table below can legitimately list the same rule
   100+ times, so repeating the definition on every row would be pure noise.
   P2: the dedupe list comes from deriveView; this function only paints it. */
/* §4.5 rule reference: one row per fired rule code, never one card per rule. */
/* Spec 7.2.4: severity is one flat fixed-size icon per tier, on an inner span. */
function sevIcon(sev){
  const s=sev==='error'?'error':(sev==='warning'?'warning':'info');
  const label=s==='error'?'Error':(s==='warning'?'Warning':'Info');
  const shape = s==='error'
    ? '<circle cx="7" cy="7" r="6" fill="var(--error-fg)"/><path d="M4.3 4.3l5.4 5.4M9.7 4.3l-5.4 5.4" stroke="var(--on-fill)" stroke-width="1.7" stroke-linecap="round"/>'
    : (s==='warning'
      ? '<path d="M7 1.4l6 11.2H1z" fill="#F9A825"/><path d="M7 5v4M7 10.6v1" stroke="#3a2a00" stroke-width="1.5" stroke-linecap="round"/>'
      : '<circle cx="7" cy="7" r="6" fill="#1E88E5"/><path d="M7 6v5M7 3.6v1" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>');
  return '<span class="sev sev-'+s+'"><svg class="sev-svg" width="14" height="14" viewBox="0 0 14 14" role="img" aria-label="'+label+'">'+shape+'</svg></span>';
}
function renderRuleRef(refs, data, cols){
  const el=document.getElementById('vref'); if(!el) return;
  const csv=document.getElementById('vrefExport'); if(csv) csv.hidden = !refs.length;
  if(!refs.length){ el.innerHTML='<div class="empty">No rule fired.</div>'; return; }
  const n={}; (data||[]).forEach(i=>{ n[i.code]=(n[i.code]||0)+1; });
  const heads=[{label:'Sev',w:'56px'},{label:'Code',w:'88px'}]
    .concat(cols.group?[{label:'Group',w:'120px'}]:[])
    .concat(cols.description?[{label:'Description'}]:[])
    .concat([{label:'Count',num:true,w:'72px'}]);
  const body=refs.map(r=>'<tr><td>'+sevIcon(r.sev||'info')+'</td>'
    +'<td class="rulecell"'+(r.desc?' title="'+esc(r.desc)+'"':'')+'><code>'+esc(r.code)+'</code></td>'
    +(cols.group?'<td>'+esc(r.group||'—')+'</td>':'')
    +(cols.description?'<td>'+(r.desc?esc(r.desc):'<span class="ds-warn">not listed in the Error table — the dashboard\u2019s built-in wording is used</span>')+'</td>':'')
    +'<td class="num">'+(n[r.code]||0)+'</td></tr>').join('');
  el.innerHTML=splitTable(heads, '', body);
}
const VAL_COLS=[['value','Value'],['message','Message']];
function splitTable(cols, headRows, bodyRows){
  const cg='<colgroup>'+cols.map((c,i)=>'<col data-split-col="'+i+'"'+(c.w?' style="width:'+c.w+'"':'')+'>').join('')+'</colgroup>';
  const fcg=cg.replace('</colgroup>','<col class="ds-gut" style="width:var(--ds-sbw,0px)"></colgroup>');
  const th=cols.map(c=>'<th scope="col"'+(c.num?' class="num"':'')+(c.align?' style="text-align:'+c.align+'"':'')+'>'+c.label+'</th>').join('');
  return '<div class="ds-split splitcard"><div class="vheadwrap"><table class="ds-table ds-head vheadtab">'+fcg
    +'<thead><tr>'+th+'<th class="ds-gut" aria-hidden="true"></th></tr></thead></table></div>'
    +'<div class="tableScroll"><table class="ds-table">'+cg+'<tbody>'+bodyRows+'</tbody></table></div></div>';
}
/* 7.2.15 (3,5,6) - ONE shared pairing helper: pin the fragment to the body width + scrollbar,
   give every data column the body's real width, hand the remainder to the gutter, keep
   --ds-sbw in sync with a ResizeObserver, and follow the body's horizontal scroll. */
function syncSplitTable(split){
  const hd=split.querySelector('table.ds-head'), sc=split.querySelector('.tableScroll');
  const port=split.querySelector('.vheadwrap');
  if(!hd||!sc||!port) return;
  const bt=sc.querySelector('table.ds-table'); if(!bt) return;
  const bw=bt.offsetWidth||sc.clientWidth, sb=Math.max(0,sc.offsetWidth-sc.clientWidth);
  hd.style.setProperty('--ds-sbw',sb+'px');
  hd.style.width=(bw+sb)+'px';
  const bodyWidths=new Map([...bt.querySelectorAll(':scope > colgroup > col[data-split-col]')]
    .map(col=>[col.dataset.splitCol,col.getBoundingClientRect().width]));
  const gut=hd.querySelector(':scope > colgroup > col.ds-gut');
  let sum=0;
  hd.querySelectorAll(':scope > colgroup > col[data-split-col]').forEach(col=>{
    const width=bodyWidths.get(col.dataset.splitCol);
    if(width>0){ col.style.width=width+'px'; sum+=width; }
  });
  if(gut) gut.style.width=Math.max(0,(bw+sb)-sum)+'px';
  if(port.scrollLeft!==sc.scrollLeft) port.scrollLeft=sc.scrollLeft;
}
function syncAllSplits(){
  document.querySelectorAll('.ds-split.splitcard').forEach(sp=>{
    syncSplitTable(sp);
    if(sp.__ro) return;
    const sc=sp.querySelector('.tableScroll'); if(!sc) return;
    const run=()=>runLayoutUpdate('Split-table resize',()=>syncSplitTable(sp));
    if(typeof ResizeObserver==='function') runLayoutUpdate('Split-table observer',()=>{
      const observer=new ResizeObserver(run);
      observer.observe(sc);
      sp.__ro=observer;
    });
    sc.addEventListener('scroll',()=>{ const port=sp.querySelector('.vheadwrap'); if(port) port.scrollLeft=sc.scrollLeft; },{passive:true});
  });
}
export function renderValidation(view, model){
  const iss=view.issues;
  const pchip=(family,label,n,hook)=>'<span class="pchip '+family+'">'+label+' <b'+(hook?' data-validation-count':'')+'>'+n+'</b></span>';
  renderRuleRef(iss.refs, iss.data, STATE.ui.ruleCols);
  const refChips=document.getElementById('vrefChips');
  if(refChips) refChips.innerHTML=pchip('violet','Loaded rules',(STATE.report&&STATE.report.ruleCount)||0)
    +pchip('neutral','Fired rules',iss.refs.length);
  const dc=iss.counts, all=iss.data.length;
  const code=STATE.ui.valCode||'';
  const shown=shownValidationIssues(iss,code);
  const per=200, pages=Math.max(1,Math.ceil(shown.length/per));
  if(STATE.ui.valPage>pages) STATE.ui.valPage=pages;
  const page=STATE.ui.valPage, rows=shown.slice((page-1)*per,page*per);
  const chips=document.getElementById('vchips');
  if(chips) chips.innerHTML=pchip('green','All issues',all)+pchip('neutral','Shown issues',shown.length,true)
    +'<span class="vchip e">Error '+dc.error+'</span>'
    +'<span class="vchip w">Warning '+dc.warning+'</span>'
    +'<span class="vchip i">Info '+dc.info+'</span>';
  const cf=document.getElementById('vCodeFilter');
  if(cf){
    const codes=[...new Set(iss.refs.map(r=>r.code))];
    cf.innerHTML='<option value="">All rules</option>'+codes.map(c=>'<option value="'+esc(c)+'"'+(c===code?' selected':'')+'>'+esc(c)+'</option>').join('');
    cf.value=code;
  }
  const pager=document.getElementById('vPager');
  if(pager) pager.innerHTML='<button type="button" id="vPrev"'+(page===1?' disabled':'')+'>‹ Prev</button>'
    +'<span>Page '+page+' / '+pages+'</span>'
    +'<select id="vPage" aria-label="Issue page">'+Array.from({length:pages},(_,i)=>'<option value="'+(i+1)+'"'+(i+1===page?' selected':'')+'>'+(i+1)+'</option>').join('')+'</select>'
    +'<button type="button" id="vNext"'+(page===pages?' disabled':'')+'>Next ›</button>';
  const exp=document.getElementById('vExport'); if(exp) exp.hidden=!shown.length;
  const vc=document.getElementById('vCols'); if(vc) vc.setAttribute('aria-pressed', String(!(STATE.ui.valCols.value||STATE.ui.valCols.message)));
  const sb=document.getElementById('errBanner');
  if(sb){
    if(iss.banner.length){
      sb.innerHTML=iss.banner.map(i=>{
        const fatal=(i.level==='fatal'||i.sev==='error');
        const cls=fatal?'fatal':(i.sev==='info'?'info':'warn');
        const ic=fatal?'⛔':(i.sev==='info'?'ℹ️':'⚠️');
        return '<div class="sys-banner-item '+cls+'">'+ic+' <b>'+esc(i.code||'SYSTEM')+'</b> '+esc(i.msg||i.message||'')+'</div>';
      }).join('');
      openBanner(sb,'dash');
      sb.classList.toggle('hidden', !!STATE.ui.warnHidden);
    } else { closeBanner(sb); }
  }
  const cols=[{label:'Sev',w:'56px'},{label:'Rule',w:'88px'},{label:'Package',w:'24%'},{label:'Field',w:'14%'}]
    .concat(STATE.ui.valCols.value?[{label:'Value',w:'130px'}]:[])
    .concat(STATE.ui.valCols.message?[{label:'Message'}]:[]);
  const body=rows.map(i=>'<tr><td class="ds-pinned pin-1">'+sevIcon(i.sev)+'</td>'
    +'<td class="rulecell ds-pinned pin-2"'+(i.desc?' title="'+esc(i.desc)+'"':'')+'>'+esc(i.code)+'</td>'
    +'<td>'+esc(trunc(i.pkg,28))+'</td><td>'+esc(i.field)+'</td>'
    +(STATE.ui.valCols.value?'<td>'+esc(trunc(i.value,26))+'</td>':'')
    +(STATE.ui.valCols.message?'<td>'+esc(i.msg)+'</td>':'')+'</tr>').join('');
  const host=document.getElementById('vtable');
  if(host) host.innerHTML=shown.length?splitTable(cols, null, body):'<div class="empty">No data issues.</div>';
}

/* ============== charts ============== */
const PIE_COLORS=['chart1','chart2','chart3','chart4','chart5','chart6'];
/* Chart geometry + colour palette (I-35 / I-34). Centralised so a dimension
   or colour is changed in one place. Categorical colours name §6 theme chart
   tokens and are resolved through CHART() at paint time; serialized PNG/Copy
   output receives the already-resolved values. */
const CHART_GEOMETRY = {
  W:760, RW:46, padT:12, RH:30, BH:18,
  pie:{ R:100, r:58, cx:130, legendX:290, rowH:24, topN:8 },
  group:{ h:280, padL:34, padR:10, padT:18, padB:48 },
};
const CHART_TOKENS = {
  ink:'text', muted:'text2', grey:'text3', accent:'accent', accentDark:'text',
  goodDark:'ok-fg', axis:'border', grid:'line', white:'surface',
  chart1:'chart-1', chart2:'chart-2', chart3:'chart-3',
  chart4:'chart-4', chart5:'chart-5', chart6:'chart-6',
};
export function CHART(key){
  if (key in CHART_GEOMETRY) return CHART_GEOMETRY[key];
  const token = CHART_TOKENS[key] || key;
  try {
    const value = getComputedStyle(document.body).getPropertyValue('--' + token).trim();
    return value || 'var(--' + token + ')';
  } catch (e) {
    return 'var(--' + token + ')';
  }
}
Object.assign(CHART, CHART_GEOMETRY);
/* The METRICS registry + renderCat + svgStage were replaced by the interactive
   breakdown panel (INTER_BREAK / renderInteractive) — see above. The shared
   providers (statusItems, critItems, tallyItems) and chart helpers (svgHBar,
   svgPie) are still used by that panel. */

function tally(pkgs, field){ const m={}; pkgs.forEach(p=>{ const v=p[field]; if(v==null||String(v).trim()==='') return; m[v]=(m[v]||0)+1; }); return m; }
function tallyBy(pkgs, fn){ const m={}; pkgs.forEach(p=>{ const v=fn(p); if(v==null||String(v).trim()==='') return; const k=String(v); m[k]=(m[k]||0)+1; }); return m; }
function tallyItems(pkgs, field, opts={}){
  const t=tally(pkgs,field);
  let list=Object.entries(t);
  if(opts.order) list=opts.order.filter(k=>t[k]!=null).map(k=>[k,t[k]]);
  else if(opts.sort) list.sort((a,b)=>b[1]-a[1]);
  return list.map(([k,v])=>({label:(opts.label&&opts.label[k])?opts.label[k]:(k==='(blank)'&&opts.blankLabel?opts.blankLabel:k), value:v}));
}
export function svgHBar(items, opts={}){
  const W=CHART("W"), RW=CHART("RW"), padT=CHART("padT"), RH=CHART("RH"), BH=CHART("BH");
  const maxLen=Math.max(8,...items.map(i=>String(i.label).length));
  const LW=opts.LW||Math.min(360, Math.max(160, maxLen*7+16));
  const H=padT+items.length*RH+8;
  const maxV=Math.max(1,...items.map(i=>i.value));
  const plotX=LW, plotW=W-LW-RW;
  const id=opts.svgId||('svg-'+Math.random().toString(36).slice(2));
  let s='<svg id="'+id+'" role="img" aria-label="'+esc(opts.ariaLabel||'bar chart')+'" xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:'+H+'px;display:block">';
  items.forEach((it,idx)=>{
    const y=padT+idx*RH; const bw=Math.max(2,(it.value/maxV)*plotW);
    /* Each bar gets its OWN categorical colour, drawn from the same palette (and the same
       position indexing) the pie uses, so a category keeps one colour across bar ↔ pie.
       A semantic per-item colour (e.g. status counts) still overrides the palette. */
    const col=it.color||CHART(PIE_COLORS[idx%PIE_COLORS.length]);
    const maxChars=Math.floor((LW-16)/7);
    const tot=items.reduce((a,b)=>a+b.value,0)||0;
    const share=tot?Math.round(it.value/tot*100):0;
    const tip='<div class="tt-h">'+esc(it.label)+'</div><div class="tt-r"><span><span class="tt-sw" style="background:'+col+'"></span>'+esc(opts.unit||'Packages')+'</span><b>'+it.value+'</b></div><div class="tt-f"><span>Total '+tot+'</span><b>'+share+'%</b></div>';
    s+='<rect x="'+plotX+'" y="'+y+'" width="'+plotW+'" height="'+RH+'" fill="transparent" data-tip="'+esc(tip)+'"/>';
    s+='<text x="'+(LW-10)+'" y="'+(y+BH-4)+'" text-anchor="end" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))" data-tip="'+esc(tip)+'">'+esc(trunc(it.label,maxChars))+'</text>';
    s+='<rect x="'+plotX+'" y="'+y+'" width="'+bw+'" height="'+BH+'" rx="4" fill="'+col+'" data-label="'+esc(it.label)+'" data-value="'+it.value+'" data-tip="'+esc(tip)+'"/>';
    s+='<text x="'+(plotX+bw+8)+'" y="'+(y+BH-4)+'" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);line-height:1;font-weight:600" data-tip="'+esc(tip)+'">'+it.value+'</text>';
  });
  return s+'</svg>';
}
function polar(cx,cy,r,a){ return [cx+r*Math.cos(a), cy+r*Math.sin(a)]; }
function donutPath(cx,cy,R,r,a0,a1){
  const large=(a1-a0)>Math.PI?1:0;
  const p0=polar(cx,cy,R,a0), p1=polar(cx,cy,R,a1), p2=polar(cx,cy,r,a1), p3=polar(cx,cy,r,a0);
  return 'M'+p0[0].toFixed(2)+' '+p0[1].toFixed(2)+' A'+R+' '+R+' 0 '+large+' 1 '+p1[0].toFixed(2)+' '+p1[1].toFixed(2)+
         ' L'+p2[0].toFixed(2)+' '+p2[1].toFixed(2)+' A'+r+' '+r+' 0 '+large+' 0 '+p3[0].toFixed(2)+' '+p3[1].toFixed(2)+' Z';
}
/* I-26: `topN` collapses the tail into one grey slice. The merged slice now
   carries the labels it swallowed, because otherwise the pie *deletes* them —
   the reader sees "Other (2 categories)" and cannot tell which two.
   `otherLabels` is rendered as a tooltip in svgPie(); the visible label text is
   deliberately left alone (any copy change is a separate approval). */
export function topN(items,n){
  if(items.length<=n) return items.slice();
  const sorted=items.slice().sort((a,b)=>b.value-a.value);
  const top=sorted.slice(0,n), rest=sorted.slice(n);
  const otherVal=rest.reduce((s,i)=>s+i.value,0);
  const out=top.slice();
  if(otherVal>0) out.push({label:'Other ('+rest.length+' categories)',value:otherVal,color:CHART("grey"),otherLabels:rest.map(i=>i.label)});
  return out;
}
export function svgPie(items, opts={}){
  const W=CHART("W");
  /* I-26: the slice cap is a token now (was a literal 8 buried here), so raising
     or lowering it is one edit in CHART. The cap is a LEGIBILITY limit, not a
     data limit — the bar chart shows every value; the pie answers "who are the
     big ones". The trailing `.filter(i=>i.value>0)` that used to follow topN()
     was a no-op: every input already passed the filter above, and topN() only
     appends "Other" when its sum is > 0. Removed rather than left in place as a
     decoration that reads like a guarantee. */
  const data=topN(items.filter(i=>i.value>0),CHART("pie").topN);
  const total=data.reduce((s,i)=>s+i.value,0);
  if(!total) return '<div class="empty">No data to chart.</div>';
  const R=CHART("pie").R, r=CHART("pie").r, cx=CHART("pie").cx, legendX=CHART("pie").legendX, rowH=CHART("pie").rowH;
  const H=Math.max(230, 24+data.length*rowH+20);
  const cy=H/2;
  const id=opts.svgId||('svg-'+Math.random().toString(36).slice(2));
  let s='<svg id="'+id+'" role="img" aria-label="'+esc(opts.ariaLabel||'pie chart')+'" xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:'+H+'px;display:block">';
  let a0=-Math.PI/2;
  data.forEach((it,i)=>{
    const frac=it.value/total; const a1=a0+frac*Math.PI*2;
    const col=it.color||CHART(PIE_COLORS[i%PIE_COLORS.length]);
    /* I-26: a merged slice lists what it swallowed, so the collapse is never
       silent. The visible legend text is still `it.label` — unchanged copy. */
    const ttl=it.label+(it.otherLabels&&it.otherLabels.length?' — '+it.otherLabels.join(', '):'');
    const d = frac>=0.9999 ? (donutPath(cx,cy,R,r,a0,a0+Math.PI)+' '+donutPath(cx,cy,R,r,a0+Math.PI,a0+Math.PI*2)) : donutPath(cx,cy,R,r,a0,a1);
    const tip='<div class="tt-h">'+esc(ttl)+'</div><div class="tt-r"><span><span class="tt-sw" style="background:'+col+'"></span>'+esc(opts.unit||'Packages')+'</span><b>'+it.value+'</b></div><div class="tt-f"><span>Total '+total+'</span><b>'+Math.round(frac*100)+'%</b></div>';
    s+='<path d="'+d+'" fill="'+col+'" stroke="'+CHART("white")+'" stroke-width="1.5" data-label="'+esc(it.label)+'" data-value="'+it.value+'" data-tip="'+esc(tip)+'"/>';
    a0=a1;
  });
  s+='<text x="'+cx+'" y="'+(cy-3)+'" text-anchor="middle" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-display) * var(--font-scale));font-weight:700">'+total+'</text>';
  s+='<text x="'+cx+'" y="'+(cy+15)+'" text-anchor="middle" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);line-height:1;font-weight:600">packages</text>';
  data.forEach((it,i)=>{
    const y=24+i*rowH; const col=it.color||CHART(PIE_COLORS[i%PIE_COLORS.length]);
    const ttl=it.label+(it.otherLabels&&it.otherLabels.length?' — '+it.otherLabels.join(', '):'');
    const share=Math.round(it.value/total*100);
    const tip='<div class="tt-h">'+esc(ttl)+'</div><div class="tt-r"><span><span class="tt-sw" style="background:'+col+'"></span>'+esc(opts.unit||'Packages')+'</span><b>'+it.value+'</b></div><div class="tt-f"><span>Total '+total+'</span><b>'+share+'%</b></div>';
    s+='<rect x="'+legendX+'" y="'+(y-9)+'" width="11" height="11" rx="2.5" fill="'+col+'" data-tip="'+esc(tip)+'"/>';
    s+='<text x="'+(legendX+18)+'" y="'+y+'" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))" data-tip="'+esc(tip)+'">'+esc(trunc(it.label,32))+'</text>';
    s+='<text x="'+(W-10)+'" y="'+y+'" text-anchor="end" fill="'+CHART("muted")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))">'+it.value+' · '+Math.round(it.value/total*100)+'%</text>';
  });
  return s+'</svg>';
}
function svgGrouped(cats, opts, series, lines){
  const id=opts&&opts.svgId?opts.svgId:('svg-'+Math.random().toString(36).slice(2));
  const w=Math.max(380, cats.length*64+50), h=CHART("group").h, padL=CHART("group").padL, padR=CHART("group").padR, padT=CHART("group").padT, padB=CHART("group").padB;
  const plotW=w-padL-padR, plotH=h-padT-padB;
  const maxV=Math.max(1,...series.flatMap(s=>s.values),...(lines||[]).flatMap(l=>l.values));
  let s='<svg id="'+id+'" role="img" aria-label="'+esc((opts&&opts.ariaLabel)||'chart')+'" xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" style="width:100%;height:'+h+'px;display:block">';
  s+='<line x1="'+padL+'" y1="'+padT+'" x2="'+padL+'" y2="'+(padT+plotH)+'" stroke="'+CHART("axis")+'"/>';
  s+='<line x1="'+padL+'" y1="'+(padT+plotH)+'" x2="'+(w-padR)+'" y2="'+(padT+plotH)+'" stroke="'+CHART("axis")+'"/>';
  for(let i=0;i<=4;i++){ const v=Math.round(maxV*i/4), y=padT+plotH-(v/maxV)*plotH; s+='<text x="'+(padL-6)+'" y="'+(y+3)+'" text-anchor="end" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);line-height:1;font-weight:600">'+v+'</text><line x1="'+padL+'" y1="'+y+'" x2="'+(w-padR)+'" y2="'+y+'" stroke="'+CHART("grid")+'"/>'; }
  const gw=plotW/cats.length, n=series.length, bw=Math.min(18,(gw*0.66)/n);
  cats.forEach((c,ci)=>{ const gx=padL+ci*gw+gw/2; series.forEach((ser,si)=>{ const v=ser.values[ci], bh=(v/maxV)*plotH, x=gx-(n*bw)/2+si*bw, y=padT+plotH-bh;
    s+='<rect x="'+x+'" y="'+y+'" width="'+(bw-2)+'" height="'+bh+'" fill="'+ser.color+'" rx="2"><title>'+esc(c)+': '+ser.name+' = '+v+'</title></rect>'; });
    s+='<text x="'+gx+'" y="'+(padT+plotH+15)+'" text-anchor="middle" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);line-height:1;font-weight:600">'+esc(c)+'</text>'; });
  /* overlay lines */
  if(lines&&lines.length){
    lines.forEach(line=>{
      const pts=line.values.map((v,ci)=>{ const gx=padL+ci*gw+gw/2; const y=padT+plotH-(v/maxV)*plotH; return gx+','+y; });
      if(pts.length>1) s+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+line.color+'" stroke-width="2" stroke-dasharray="'+(line.dash||'')+'" stroke-linejoin="round" stroke-linecap="round"/>';
      pts.forEach((pt,ci)=>{ const [cx2,cy2]=pt.split(','); s+='<circle cx="'+cx2+'" cy="'+cy2+'" r="3" fill="'+line.color+'"><title>'+esc(cats[ci])+': '+line.name+' = '+line.values[ci]+'</title></circle>'; });
    });
  }
  let lx=padL;
  series.forEach(ser=>{ s+='<rect x="'+lx+'" y="'+(h-12)+'" width="10" height="10" fill="'+ser.color+'" rx="2"/><text x="'+(lx+14)+'" y="'+(h-3)+'" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))">'+ser.name+'</text>'; lx+=14+ser.name.length*6+18; });
  if(lines&&lines.length) lines.forEach(line=>{ s+='<line x1="'+lx+'" y1="'+(h-7)+'" x2="'+(lx+16)+'" y2="'+(h-7)+'" stroke="'+line.color+'" stroke-width="2" stroke-dasharray="'+(line.dash||'')+'"/><text x="'+(lx+20)+'" y="'+(h-3)+'" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))">'+line.name+'</text>'; lx+=20+line.name.length*6+18; });
  return s+'</svg>';
}

/* ============== Interactive chart panel ==============
   One panel replaces the 5 per-category metric cards + Stage Coverage.
   Pick a breakdown from the dropdown, toggle bar/pie **per card** via
   getPref('inter-<id>') — each chart keeps its own chart type. Card A = Packages (full breakdown list incl.
   Stage Overdue / Schedule Health, both built on the shared stageIsOverdue());
   Card B = Data Quality (by Rule / Package / Discipline). */
const INTER_BREAK = {
  packages: [
    ['status','Status'], ['discipline','Discipline'], ['itemCategory','Item Category'],
    ['criticality','Criticality'], ['engineer','Engineer'],
    ['supplierBuyerPE','Supplier / Buyer / PE'],
    ['stageOverdue','Stage Overdue'], ['scheduleHealth','Schedule Health']
  ],
  data: [
    ['dqByRule','By Rule'], ['dqByPackage','By Package'], ['dqByDiscipline','By Discipline']
  ]
};

/* Items come from the derived view — every breakdown is already computed once in deriveView. */
function interItems(view, card, name){
  const pack=view.panels.interactive[card]||{};
  return pack[name]||[];
}
function interCardBody(view, card, name, mode, svgId){
  const items=interItems(view, card, name);
  if(!items.length) return '<div class="empty">No data for this breakdown.</div>';
  /* No separate HTML legend: bar and pie both label each slice / bar directly inside the SVG,
     so an extra legend below the chart just duplicates it. */
  const unit=(card==='data')?'Issues':'Packages';
  const first='<div class="tt-h">'+esc(name)+'</div><div class="tt-r"><span>'+items.length+' categories</span><b>'+items.reduce((a,b)=>a+b.value,0)+' '+unit.toLowerCase()+'</b></div>';
  return '<div class="chartwrap" tabindex="0" role="group" aria-label="'+esc(name)+' chart; focus or hover a point for detail" data-tip-first="'+esc(first)+'">'
    + (mode==='pie' ? svgPie(items,{svgId, ariaLabel:name+' distribution — pie', unit}) : svgHBar(items,{svgId, ariaLabel:name+' distribution — bar', unit}))
    + '</div>';
}
function supplierBuyerPEItems(pkgs){
  const m={};
  pkgs.forEach(p=>['supplier','buyer','pe'].forEach(f=>{ const v=p[f]; if(v!=null&&String(v).trim()!==''){ const k=String(v).trim(); m[k]=(m[k]||0)+1; } }));
  return Object.entries(m).map(([k,v])=>({label:k,value:v})).sort((a,b)=>b.value-a.value);
}
function stageOverdueItems(pkgs, today){
  return STAGES.map(([k,,lab])=>({label:lab, value:pkgs.filter(p=>stageIsOverdue(p,k,today)).length, color:CHART('chart4')}));
}
function scheduleHealth(p, today){
  if(STAGES.some(([k])=>stageIsOverdue(p,k,today))) return 'Overdue';
  const atRisk=STAGES.some(([k])=>{
    const f=p[k+'Forecast'], pl=p[k+'Plan'];
    if(f&&pl&&f>pl) return true;
    const due=stageDue(p,k);
    return !!(due && (due-today)>=0 && (due-today)<=30*86400000);
  });
  return atRisk ? 'At-risk' : 'On-track';
}
function scheduleHealthItems(pkgs, today){
  const t={'On-track':0,'At-risk':0,'Overdue':0};
  pkgs.forEach(p=>{ t[scheduleHealth(p,today)]++; });
  const col={'On-track':CHART('chart2'),'At-risk':CHART('chart3'),'Overdue':CHART('chart4')};
  return ['On-track','At-risk','Overdue'].map(k=>({label:k,value:t[k],color:col[k]}));
}
function dqByRuleItems(model, report){
  const iss=(report&&report.issues)||[];
  const m={}; iss.forEach(i=>{ const k=i.code||'(none)'; m[k]=(m[k]||0)+1; });
  return Object.entries(m).map(([k,v])=>({label:k,value:v})).sort((a,b)=>b.value-a.value);
}
/** Resolve row-linked issues within the current package set and older issues by display ID. */
function auditIssuePackage(packages){
  const byRow=new Map(packages.map(pkg=>[pkg._row,pkg]));
  const byId=new Map(packages.map(pkg=>[pkg.id,pkg]));
  return issue=>issue.sourceRows
    ? byRow.get(issue.sourceRows.find(row=>byRow.has(row)))
    : byId.get(issue.pkg);
}
function dqByPackageItems(packages, report){
  const iss=(report&&report.issues)||[];
  const resolvePackage=auditIssuePackage(packages);
  const counts=new Map();
  iss.forEach(i=>{
    if(i.pkg==null||i.pkg==='—') return;
    const key=resolvePackage(i)||i.pkg;
    counts.set(key,(counts.get(key)||0)+1);
  });
  let list=[...counts].map(([key,value])=>({label:key.title||('pkg '+key),value})).sort((a,b)=>b.value-a.value);
  if(list.length>20) list=list.slice(0,20);
  return list;
}
function dqByDisciplineItems(packages, report){
  const iss=(report&&report.issues)||[];
  const resolvePackage=auditIssuePackage(packages);
  const m={}; iss.forEach(i=>{ if(i.pkg!=null&&i.pkg!=='—'){ const pkg=resolvePackage(i); const d=pkg?(pkg.discipline||'(blank)'):'(unknown)'; m[d]=(m[d]||0)+1; } });
  return Object.entries(m).map(([k,v])=>({label:k,value:v})).sort((a,b)=>b.value-a.value);
}
/* Panel 2 = "Interactive Chart": a bordered panel that owns the shared controls
   (Help ?, Collapse −/+), exactly like MDL, while each chart card inside keeps only its
   own controls (breakdown select, per-card Bar/Pie, Copy image, Download PNG).
   The collapsed flag is carried as a class on #charts itself, which is NOT replaced when
   renderInteractive() rewrites the innerHTML — so collapse survives every filter change. */
function renderInteractive(view){
  const host=document.getElementById('charts'); if(!host) return;
  const cards=[
    {id:'packages', title:'Packages',     breaks:INTER_BREAK.packages, view:STATE.chartView.packages, svgId:'svg-inter-pkg',  bodyId:'inter-body-pkg'},
    {id:'data',     title:'Data Quality', breaks:INTER_BREAK.data,     view:STATE.chartView.data,     svgId:'svg-inter-data', bodyId:'inter-body-data'}
  ];
  /* §4 / §4.1: the panel head owns Help + Collapse; each chart card owns its own controls,
     right-aligned above its plot. */
  const head='<div class="panel-head"><h2>Interactive Chart</h2><div class="panel-actions"></div></div>';
  host.innerHTML = head + '<div class="grid">' + cards.map(c=>{
    /* I-58: chart type is stored PER CARD (`inter-<id>`) so switching one chart no longer
       flips every other chart on the page. */
    const mode=getPref('inter-'+c.id);
    const sel='<select class="inter-sel" data-card="'+c.id+'" aria-label="'+c.title+' breakdown dimension">'
      + c.breaks.map(([k,l])=>'<option value="'+k+'"'+(k===c.view?' selected':'')+'>'+l+'</option>').join('')
      + '</select>';
    const seg='<div class="seg" data-key="inter-'+c.id+'" role="group" aria-label="'+c.title+' chart type">'
      + '<button type="button" data-t="bar" class="'+(mode==='bar'?'on':'')+'" aria-pressed="'+(mode==='bar')+'">Bar</button>'
      + '<button type="button" data-t="pie" class="'+(mode==='pie'?'on':'')+'" aria-pressed="'+(mode==='pie')+'">Pie</button></div>';
    const tools='<div class="table-tools">'+sel+seg
      + '<button type="button" class="btn-secondary" data-svg="'+c.svgId+'" data-act="dl">⤓ PNG</button>'
      + '<button type="button" class="btn-secondary" data-svg="'+c.svgId+'" data-act="copy">⧉ Copy</button></div>';
    return '<section class="c-card" data-card="'+c.id+'">'
      + '<div class="table-head"><h3 class="tt">'+c.title+'</h3>'+tools+'</div>'
      + '<div class="inter-body" id="'+c.bodyId+'">'+interCardBody(view,c.id,c.view,mode,c.svgId)+'</div>'
      + '</section>';
  }).join('') + '</div>';
  document.querySelectorAll('#charts .inter-sel').forEach(sel=>{
    sel.addEventListener('change',()=>{ const card=sel.getAttribute('data-card'); STATE.chartView[card]=sel.value; render(); });
  });
}

/* ---- categorical providers ---- */
function statusItems(pkgs, model){
  const L=model.lookups||{};
  const descs=(L.status||[]).map(s=>String(s).trim());
  const canon=model.statusCanon||(v=>String(v==null?'':v));
  const t=tally(pkgs,'status');
  const items=[], used=new Set();
  if(descs.length){
    descs.forEach(d=>{
      let n=0;
      Object.entries(t).forEach(([k,v])=>{ if(canon(k)===d){ n+=v; used.add(k); } });
      items.push({label:d,value:n});
    });
  }
  Object.entries(t).forEach(([k,v])=>{
    if(used.has(k)) return;
    if(k==='(blank)'){ items.push({label:'Not Specified (blank)',value:v,color:CHART("grey")}); return; }
    items.push({label:canon(k)||k, value:v});
  });
  return items;
}
function critItems(pkgs, model){
  const L=model.lookups||{};
  const codes=(L.criticalityCode||[]).map(s=>String(s).trim());
  const descs=(L.criticality||[]).map(s=>String(s).trim());
  const keys=codes.length?codes:['0','1','2','3','4'];
  const fb={'0':'Not Applicable','1':'Factory In-house QC','2':'Third Party Inspection','3':'Witness Point','4':'FAT Record Submission'};
  const known=new Set(keys);
  /* I-55: match against BOTH the code (e.g. "2") AND the description (e.g.
     "Third Party Inspection"). Workbooks that store descriptions in column I
     were previously falling into "not in Code list" or blank, making the chart
     silently wrong. Same dual-match pattern as statusItems(). */
  const descSet=new Set(descs.map(d=>d.toLowerCase()));
  const items=keys.map((k,i)=>{
    const d=descs[i]||fb[k]||'';
    const dLower=d.toLowerCase();
    return {label:k+(d?' — '+trunc(d,38):''), value:pkgs.filter(p=>{
      const v=String(p.criticality==null?'':p.criticality).trim();
      return v===k || (dLower && v.toLowerCase()===dLower);
    }).length};
  });
  const extra={};
  pkgs.forEach(p=>{ const v=p.criticality; if(v==null||v==='') return; const s=String(v).trim(); if(!known.has(s) && !descSet.has(s.toLowerCase())) extra[s]=(extra[s]||0)+1; });
  Object.entries(extra).forEach(([k,v])=>items.push({label:k+' (not in Code list)',value:v,color:CHART('chart3')}));
  return items;
}
function leadStats(pkgs){
  const vals=pkgs.map(p=>p.leadTime).filter(v=>v!=null&&!isNaN(v)).map(Number);
  const avg=vals.length?Math.round(vals.reduce((a,b)=>a+b,0)/vals.length):0;
  return {vals,avg,withN:vals.length,blankN:pkgs.length-vals.length};
}
function leadItems(pkgs, mode){
  const st=leadStats(pkgs);
  const b={le90:0,b91_180:0,b181_270:0,gt270:0};
  st.vals.forEach(v=>{ if(v<=90)b.le90++; else if(v<=180)b.b91_180++; else if(v<=270)b.b181_270++; else b.gt270++; });
  const buckets=[{label:'≤ 90 days',value:b.le90},{label:'91 – 180 days',value:b.b91_180},{label:'181 – 270 days',value:b.b181_270},{label:'> 270 days',value:b.gt270}];
  if(mode==='pie') return buckets;
  return [{label:'Estimated',value:st.withN},{label:'Not estimated',value:st.blankN,color:CHART('grey')}].concat(buckets);
}
/* renderCat() and svgStage() were removed with the per-category metric cards;
   the interactive panel (renderInteractive) now owns all categorical charts. */

/* ============== KPI / tables ============== */
/* Paint-only: the six cards and their status classes come from deriveView. Spec §5: two lines,
   no sub-line, no inline colour — the status class carries the 3 px top strip. */
function tipForKPI(k){
  const rows='<div class="tt-r"><span>Value</span><b>'+esc(k.v)+'</b></div>'
    +'<div class="tt-r"><span>Of packages</span><b>'+k.n+' of '+k.den+'</b></div>'
    +'<div class="tt-f"><span>Share</span><b>'+k.pct+'%</b></div>';
  return '<div class="tt-h">'+esc(k.l)+'</div>'+rows+'<div class="tt-r" style="margin-top:4px"><span>'+esc(k.def)+'</span></div>';
}
/* Spec 4.6: ONE floating detail window for chart points and KPI cards. The binder is
   delegated, shows the payload only when the active datum changes, and never re-renders per move. */
let tipEl=null, tipKey=null;
function ensureTip(){
  if(!tipEl){
    tipEl=document.createElement('div'); tipEl.className='chart-tip'; tipEl.setAttribute('role','tooltip');
    (document.body||document.documentElement).appendChild(tipEl);
  }
  return tipEl;
}
function showTip(html,left,top){
  const el=ensureTip();
  if(tipKey!==html){ el.innerHTML=html; tipKey=html; }
  el.classList.add('show');
  const w=el.offsetWidth, h=el.offsetHeight;
  let x=left, y=top;
  if(x+w>window.innerWidth-4) x=window.innerWidth-4-w;
  if(y+h>window.innerHeight-4) y=top-h-28;
  if(x<4) x=4; if(y<4) y=4;
  el.style.left=x+'px'; el.style.top=y+'px';
}
function hideTip(){ if(tipEl) tipEl.classList.remove('show'); }
/* §7.2.16 (I-140) — ONE shared row/column/intersection crosshair for every PPP table.
   Adapted from the MDL reference binder: stable data-col-id per logical column, split-header
   pairing by that explicit id, fine-pointer hover, touch tap, keyboard arrows/focus, Escape,
   and clearing on leave/blur/print/repaint. Nested detail tables scope to themselves. */
let crosshairBound=false, crosshairState=null, crosshairObserver=null;
function assignCrosshairIds(){
  document.querySelectorAll('#dash table.ds-table').forEach(t=>{
    t.setAttribute('data-table-crosshair','');
    t.querySelectorAll('.ds-gut').forEach(c=>c.removeAttribute('data-col-id'));
    const thead=t.querySelector('thead');
    if(thead && !thead.querySelector('[data-col-id]')){
      const rows=[...thead.querySelectorAll('tr')], leaf=rows[rows.length-1];
      if(leaf) [...leaf.children].forEach((c,i)=>{ if(!c.classList.contains('ds-gut')){ c.dataset.colId='c'+i; c.tabIndex=0; } });
    }
    t.querySelectorAll('tbody tr,tfoot tr').forEach(tr=>{
      [...tr.children].forEach((c,i)=>{
        if(c.classList.contains('ds-gut')) return;
        if(!c.dataset.colId) c.dataset.colId='c'+i;
        c.tabIndex=0;
      });
    });
  });
  if(!crosshairObserver && typeof MutationObserver==='function'){
    const dash=document.getElementById('dash');
    if(dash){ crosshairObserver=new MutationObserver(()=>assignCrosshairIds()); crosshairObserver.observe(dash,{childList:true,subtree:true}); }
  }
}
function clearCrosshair(){
  if(!crosshairState) return;
  crosshairState.cell.classList.remove('cell-hover');
  if(crosshairState.row) crosshairState.row.classList.remove('row-hover');
  if(crosshairState.rowHead) crosshairState.rowHead.classList.remove('rowhead-hover');
  crosshairState.cols.forEach(c=>c.classList.remove(crosshairState.linked?'col-active':'col-hover'));
  crosshairState=null;
}
function applyCrosshair(cell){
  const table=cell && cell.closest ? cell.closest('table[data-table-crosshair]') : null;
  const id=cell && cell.dataset ? cell.dataset.colId : null;
  if(!table || !table.closest('#dash') || !id){ clearCrosshair(); return; }
  if(crosshairState && crosshairState.cell===cell) return;
  clearCrosshair();
  /* A nested drill-down table owns its state; it must not highlight the enclosing row. */
  const nested=!!table.parentElement && !!table.parentElement.closest('table');
  const scope=nested?table:(table.closest('.ds-split')||table.closest('.splitcard')||table);
  const cols=[...scope.querySelectorAll('[data-col-id]')].filter(c=>c.dataset.colId===id);
  const row=cell.closest('tr');
  if(row && row.closest('tbody')) row.classList.add('row-hover');
  const rowHead=row ? row.querySelector('th[scope="row"]') : null;
  if(rowHead && rowHead!==cell) rowHead.classList.add('rowhead-hover');
  const linked=table.classList.contains('chart-linked-table');
  if(!linked) cols.forEach(c=>c.classList.add('col-hover'));
  cell.classList.add('cell-hover');
  crosshairState={cell,row,rowHead,cols,linked};
}
function bindTableCrosshair(){
  if(crosshairBound) return;
  crosshairBound=true;
  const finePointer=typeof window.matchMedia!=='function' || window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  document.addEventListener('pointermove',e=>{
    if(!finePointer) return;
    const cell=e.target && e.target.closest ? e.target.closest('[data-col-id]') : null;
    applyCrosshair(cell);
  },{passive:true});
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch') return;
    const cell=e.target && e.target.closest ? e.target.closest('[data-col-id]') : null;
    if(cell){ applyCrosshair(cell); setTimeout(clearCrosshair,400); }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){ clearCrosshair(); hideTip();
      document.querySelectorAll('.chart-snap,.sc-hover-band').forEach(l=>{ l.style.display='none'; }); return; }
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    const cell=e.target && e.target.closest ? e.target.closest('[data-col-id]') : null;
    if(!cell) return;
    const table=cell.closest('table[data-table-crosshair]'); if(!table) return;
    const nested=!!table.parentElement && !!table.parentElement.closest('table');
    const scope=nested?table:(table.closest('.ds-split')||table.closest('.splitcard')||table);
    const cells=[...scope.querySelectorAll('[data-col-id]')];
    let target=null;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      const rowCells=cells.filter(c=>c.parentElement===cell.parentElement);
      const i=rowCells.indexOf(cell);
      if(i>=0) target=rowCells[i+(e.key==='ArrowRight'?1:-1)];
    } else {
      const colCells=cells.filter(c=>c.dataset.colId===cell.dataset.colId);
      const i=colCells.indexOf(cell);
      if(i>=0) target=colCells[i+(e.key==='ArrowDown'?1:-1)];
    }
    if(target){ e.preventDefault(); target.focus(); applyCrosshair(target); }
  });
  document.addEventListener('focusin',e=>{
    const target=e.target;
    const cell=target && target.closest ? (target.closest('[data-col-id]') || (target.matches&&target.matches('tr')?target.querySelector('td[data-col-id]'):null)) : null;
    applyCrosshair(cell);
  });
  document.addEventListener('focusout',e=>{ if(!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('[data-col-id]')) clearCrosshair(); });
  document.addEventListener('pointerleave',clearCrosshair,true);
  window.addEventListener('blur',clearCrosshair);
  window.addEventListener('beforeprint',clearCrosshair);
  document.addEventListener('visibilitychange',()=>{ if(document.hidden) clearCrosshair(); });
}
/* Spec 4.6 snap line: one dashed vertical line in the hovered chart, moved to the datum. */
function setSnap(node, x){
  const svg=node&&node.closest?node.closest('svg'):null;
  const ln=svg?svg.querySelector('.chart-snap'):null;
  const band=svg?svg.querySelector('.sc-hover-band'):null;
  if(x==null){
    if(ln) ln.style.display='none';
    if(band) band.style.display='none';
    return;
  }
  if(ln){ ln.setAttribute('x1',x); ln.setAttribute('x2',x); ln.style.display=''; }
  /* I-138 — C1 crosshair: activate the tokenised column band on the hovered month. */
  if(band && node.dataset && node.dataset.bandX!=null){
    band.setAttribute('x',node.dataset.bandX);
    band.setAttribute('width',node.dataset.bandW);
    band.style.display='';
  }
}
function initTips(){
  let focusRefresh=0;
  const node=e=>e.target&&e.target.closest?e.target.closest('[data-tip]'):null;
  const hover=e=>{
    const t=node(e); if(!t||e.pointerType==='touch') return;
    showTip(t.getAttribute('data-tip'),e.clientX+14,e.clientY+14);
    setSnap(t,t.getAttribute('data-snap'));
  };
  /* I-155 — pointerover catches the first entry when a browser or synthetic probe does not
     deliver a subsequent pointermove; the shared handler remains idempotent. */
  document.addEventListener('pointermove',hover,{passive:true});
  document.addEventListener('pointerover',hover,{passive:true});
  document.addEventListener('pointerout',e=>{
    const t=node(e); if(!t) return;
    if(e.relatedTarget&&t.contains(e.relatedTarget)) return;
    hideTip(); setSnap(t,null);
  });
  document.addEventListener('pointerdown',e=>{
    const t=node(e);
    if(t){ showTip(t.getAttribute('data-tip'),e.clientX+14,e.clientY+14); setSnap(t,t.getAttribute('data-snap')); }
    else hideTip();
  });
  document.addEventListener('focusin',e=>{
    const t=e.target&&e.target.closest?(e.target.closest('[data-tip-first]')||e.target.closest('[data-tip]')):null;
    if(!t) return;
    const svg=t.closest('svg')||t.querySelector('svg');
    const band=svg?.querySelector('.po-band[data-snap]');
    const showFocus=()=>{
      const b=t.getBoundingClientRect();
      showTip(t.getAttribute('data-tip-first')||t.getAttribute('data-tip'),b.left,b.bottom+6);
      if(band) setSnap(band,band.getAttribute('data-snap'));
    };
    showFocus();
    if(!band) return;
    // Let the browser deliver the scroll that brings the newly focused chart into view.
    const target=e.target;
    focusRefresh=requestAnimationFrame(()=>{
      focusRefresh=0;
      if(document.activeElement===target) showFocus();
    });
  });
  const cancelFocusRefresh=()=>{
    if(focusRefresh) cancelAnimationFrame(focusRefresh);
    focusRefresh=0;
  };
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') cancelFocusRefresh(); });
  document.addEventListener('focusout',()=>{ cancelFocusRefresh(); hideTip(); document.querySelectorAll('.chart-snap').forEach(l=>{ l.style.display='none'; }); document.querySelectorAll('.sc-hover-band').forEach(l=>{ l.style.display='none'; }); });
  /* I-141 — scroll clears BOTH transient parts; Escape is handled by bindTableCrosshair(). */
  window.addEventListener('scroll',()=>{ hideTip(); document.querySelectorAll('.chart-snap,.sc-hover-band').forEach(l=>{ l.style.display='none'; }); },true);
}
function renderKPIs(kpis){
  document.getElementById('kpis').innerHTML=kpis.map(k=>'<div class="kpi'+(k.c?' '+k.c:'')+'" tabindex="0" role="group" aria-label="'+esc(k.l)+': '+esc(k.v)+'" data-tip="'+esc(tipForKPI(k))+'"><div class="v">'+k.v+'</div><div class="l">'+k.l+'</div></div>').join('');
}
/* S-Curve panel (mirrors MDL renderCurvePanel): two side-by-side charts —
   cumulative S-curve + monthly bars — over a project-start-anchored month
   range whose end = last PO date + 3 months. Project start (Code!Project Start Date)
   = red dashed vertical line; today = grey line.
   Operational "as-of" is the current date, not the project start date.
   P2: the month domain, the counts and the period window are computed in deriveView; this
   module keeps only the paint step and the slider wiring. */
function ym(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'); }
function mLabel(ymStr){ const a=ymStr.split('-'); return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][(+a[1])-1]+' '+a[0]; }
/* Nice-number Y tick standard (spec §4.2 rev 1.64). Returns {yMax, yStep, intervals}. */
function niceAxisTicks(M, H){
  const maxIntervals=Math.min(7,Math.floor(H/40));
  const steps=[1,2,2.5,5];
  let s=1;
  outer: for(let exp=0;exp<10;exp++){
    for(const base of steps){
      s=base*Math.pow(10,exp-2);
      if(s>=1 && Math.ceil(M/s)<=maxIntervals) break outer;
    }
  }
  if(s<1) s=1;
  const intervals=Math.max(1,Math.ceil(M/s));
  return {yMax:intervals*s, yStep:s, intervals};
}

function renderPOMonthly(po){
  if(!po){
    document.getElementById('poChart').innerHTML='<div class="empty">PO dates are not stored as Excel dates in this file. Update the PO Plan / Forecast / Actual columns to real dates, then reload.</div>';
    document.getElementById('poWinMsg').textContent='';
    return;
  }
  const n=po.months.length;
  /* Sync dual-handle inputs (data-c1period="from"/"to") */
  const wf=document.querySelector('#poWin [data-c1period="from"]');
  const wt=document.querySelector('#poWin [data-c1period="to"]');
  if(wf){ wf.min=0; wf.max=n-1; wf.value=po.window.from;
    wf.setAttribute('aria-valuetext', mLabel(po.months[po.window.from])); }
  if(wt){ wt.min=0; wt.max=n-1; wt.value=po.window.to;
    wt.setAttribute('aria-valuetext', mLabel(po.months[po.window.to])); }
  /* Restore the stored preset (spec §4.2 rev 1.67, I-123) — once per loaded view. */
  const saved=getPref('poPreset');
  if(saved && saved!==po.__presetApplied){ po.__presetApplied=saved;
    if(saved==='6M'||saved==='12M'||saved==='24M'){ const k=saved==='6M'?6:saved==='12M'?12:24;
      STATE.poWin.to=n-1; STATE.poWin.from=Math.max(0,n-1-(k-1)); }
    else if(saved==='YTD'){ applyC1Preset(po,saved); }
    if(wf) wf.value=STATE.poWin.from; if(wt) wt.value=STATE.poWin.to;
  }
  syncPresetChips(po);
  drawPPSCurve();
}
/* C1 time bar paint (spec §4.2 rev 1.101, I-122/I-125): thumb-compensated fill and one subtle
   tick per reporting month — default 1×6px --border, January 1×10px --text2 with its 9px year
   label centred above the track; months inside the window carry the active state and the two
   handle months the near state; both states use --blue. Ticks never take pointer events. */
function paintTimeBar(po){
  const body=document.querySelector('#poWin .c1-ts-body'); if(!body) return;
  const n=po.months.length, a=STATE.poWin.from, b=STATE.poWin.to, denom=Math.max(1,n-1);
  const posPct=i=>'calc(var(--c1-thumb)/2 + (100% - var(--c1-thumb)) * '+(i/denom).toFixed(6)+')';
  const fill=body.querySelector('.c1-ts-fill');
  if(fill){ fill.style.left=posPct(a); fill.style.width='calc((100% - var(--c1-thumb)) * '+((b-a)/denom).toFixed(6)+')'; }
  const ticks=body.querySelector('.c1-ts-ticks');
  if(ticks) ticks.innerHTML=po.months.map((mk,i)=>{
    const isYear=mk.endsWith('-01');
    const cls='c1-ts-tick'+(isYear?' is-year':'')+((i===a||i===b)?' is-near':(i>=a&&i<=b?' is-active':''));
    return '<span class="'+cls+'" data-c1month="'+i+'" style="left:'+posPct(i)+'">'
      +(isYear?'<span class="c1-ts-year">'+esc(mk.slice(0,4))+'</span>':'')+'</span>';
  }).join('');
}
/* Apply a named preset to the window (spec §4.2 rev 1.67, I-123). Month presets select whole
   months ending at the current `to` index clamped at 0; YTD runs from January of the as-of year
   through the last month at or before the as-of month; All selects [0, N-1]. */
function applyC1Preset(po,name){
  const n=po.months.length;
  if(name==='YTD'){
    const today=todayMidnight();
    const jan=today.getFullYear()+'-01', asof=ym(today);
    STATE.poWin.from=Math.max(0,po.months.indexOf(jan));
    let t=po.months.indexOf(asof);
    if(t<0){ t=0; for(let i=0;i<n;i++){ if(po.months[i]<=asof) t=i; } }
    STATE.poWin.to=t;
  } else if(name==='All'||!name){
    STATE.poWin.from=0; STATE.poWin.to=n-1;
  } else {
    const k=name==='6M'?6:name==='12M'?12:24;
    STATE.poWin.to=STATE.poWin.to; STATE.poWin.from=Math.max(0,STATE.poWin.to-(k-1));
  }
}
/* Panel 3 = ONE combined chart sharing a single time axis AND a single y-scale: monthly BARS
   (that month's count) + cumulative S-curve LINES (running total) are plotted against the same
   numbers, so a bar and a curve point with equal value sit at the same height. All three series
   are ALWAYS drawn: when a package has no Forecast date the data already falls back to the Plan
   date, so Forecast can never be "missing" — it mirrors Plan when the column is blank. */
function svgPoCombo(P,a,b,opts){
  const showBars=STATE.prefs.poBars;
  const cats=P.months.slice(a,b+1), m=cats.length;
  if(m<=0) return '<div class="empty">No months in range.</div>';
  const baseHeight=CHART("group").h+34, padL=CHART("group").padL+14, padR=18, padT=CHART("group").padT, padB=CHART("group").padB;
  const w=Math.max(200, Math.floor((opts&&opts.w)||Math.max(440, m*64+padL+padR))), plotW=w-padL-padR, plotH=baseHeight-padT-padB;
  /* I-138 — the three series and their area fills resolve from the theme --chart-1/2/3 tokens
     (§4.2 rev 1.124; PNG/Copy serialize the resolved colours). */
  const bars=[
    {name:'Planned', color:CHART('chart1'),v:P.pNew,cut:P.lastPlanIdx},
    {name:'Forecast',color:CHART('chart3'),v:P.fNew,cut:P.lastForecastIdx},
    {name:'Actual',  color:CHART('chart2'),v:P.aNew,cut:P.lastActualIdx}
  ];
  const lines=[
    {name:'Cum. Plan',    color:CHART('chart1'),v:P.pCum,dash:'6,3',cut:P.lastPlanIdx,grad:'po-area-plan'},
    {name:'Cum. Forecast',color:CHART('chart3'),v:P.fCum,dash:'2,2',cut:P.lastForecastIdx,grad:'po-area-forecast'},
    {name:'Cum. Actual',  color:CHART('chart2'),v:P.aCum,dash:'',   cut:P.actualEndIdx,grad:'po-area-actual'}
  ];
  // Keep each legend row inside the plot-width budget (spec §4.2).
  const labelsPerRow=Math.max(1,Math.floor((plotW-12-12)/132));
  const legendItems=showBars ? [...bars,...lines] : lines;
  const legendTop=Math.max(padT+plotH+36,baseHeight-9);
  const monthLabels=cats.map(mLabel);
  const noteHeading='Forecast dates by package';
  const recorded='PO Forecast entered: '+P.recordedForecastCount;
  const fromPlan='Using PO Plan: '+P.planFallbackCount;
  const noteText='Forecasts: '+P.recordedForecastCount+' entered · '+P.planFallbackCount+' use plan';
  const noteTop=legendTop+(Math.ceil(legendItems.length/labelsPerRow)-1)*18+25;
  const h=noteTop+12;
  const sl=o=>o.v.slice(a,b+1);
  /* SINGLE shared y-scale (§4.2). */
  const M=Math.max(1,...bars.flatMap(sl),...lines.flatMap(sl));
  /* Nice-number Y ticks (spec §4.2 rev 1.64, I-127) */
  const {yMax,yStep,intervals}=niceAxisTicks(M,plotH);
  const gw=plotW/m, cx=i=>padL+i*gw+gw/2;
  // Space visible labels evenly. The mark and hit band for each month stay in the chart.
  const tickSpacing=54; // 11 px month-year label plus clearance
  const tickX=i=>Math.max(36,Math.min(w-36,cx(i)));
  const tickIndexes=new Set([0]);
  let previousTick=tickX(0);
  const lastTick=tickX(m-1);
  for(let i=1;i<m-1;i++){
    const position=tickX(i);
    if(position-previousTick>=tickSpacing && lastTick-position>=tickSpacing){
      tickIndexes.add(i);
      previousTick=position;
    }
  }
  if(lastTick-previousTick>=tickSpacing) tickIndexes.add(m-1);
  const y=v=>padT+plotH-(v/yMax)*plotH;
  /* Responsive SVG: width:100% not a fixed pixel value (spec §4.2 rev 1.60, I-130) */
  let s='<svg id="svg-po" role="img" aria-label="PO plan, forecast and actual: monthly bars with cumulative S-curve" aria-describedby="po-forecast-note" xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" style="width:100%;height:'+h+'px;display:block">';
  /* I-138 — tokenised area fills (one gradient per visible cumulative series) and the C1 column
     band, both behind the grid, bars and curves. Transient hover state is never painted into the
     export: chartToCanvas() serializes a clone with .sc-hover-band and .chart-snap removed. */
  s+='<defs>'+lines.map(se=>'<linearGradient id="'+se.grad+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="'+se.color+'" stop-opacity=".22"/><stop offset="100%" stop-color="'+se.color+'" stop-opacity=".02"/></linearGradient>').join('')+'</defs>';
  /* I-139 — the chart board is the .c-card border around the whole component; no second SVG
     border here. The plot-zone rect below supplies the only in-chart border for PNG/Copy. */
  s+='<rect class="sc-hover-band" x="0" y="'+padT+'" width="0" height="'+plotH+'" fill="'+CHART('accent')+'" fill-opacity=".08" pointer-events="none" style="display:none"/>';
  s+='<line x1="'+padL+'" y1="'+padT+'" x2="'+padL+'" y2="'+(padT+plotH)+'" stroke="'+CHART("axis")+'"/>';
  s+='<line x1="'+padL+'" y1="'+(padT+plotH)+'" x2="'+(padL+plotW)+'" y2="'+(padT+plotH)+'" stroke="'+CHART("axis")+'"/>';
  /* Area paths beneath each cumulative line, drawn behind grid lines and bars. */
  lines.forEach(se=>{
    const pts=[];
    for(let abs=a;abs<=b;abs++){
      if(se.cut!==undefined&&abs>se.cut) break;
      pts.push(cx(abs-a).toFixed(1)+','+y(se.v[abs]).toFixed(1));
    }
    if(pts.length>1) s+='<path class="sc-area" d="M '+pts[0].split(',')[0]+','+(padT+plotH)+' L '+pts.join(' L ')+' L '+pts[pts.length-1].split(',')[0]+','+(padT+plotH)+' Z" fill="url(#'+se.grad+')" stroke="none" pointer-events="none"/>';
  });
  /* Bordered plot zone (§4.2 rev 1.124) — the chart-only board carries its own plot border. */
  s+='<rect class="plot-zone" x="'+padL+'" y="'+padT+'" width="'+plotW+'" height="'+plotH+'" fill="none" stroke="'+CHART('axis')+'" stroke-width="1"/>';
  /* Nice-number grid lines and tick labels (I-127) */
  for(let i=0;i<=intervals;i++){
    const gv=i*yStep, gy=y(gv);
    s+='<text x="'+(padL-6)+'" y="'+(gy+3)+'" text-anchor="end" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);line-height:1;font-weight:700">'+gv+'</text>';
    s+='<line x1="'+padL+'" y1="'+gy+'" x2="'+(padL+plotW)+'" y2="'+gy+'" stroke="'+CHART("grid")+'"/>';
  }
  /* Rotated bold --text2 Y-axis caption (spec §4.2 rev 1.104, I-128) */
  const captionX=padL-28, captionY=padT+plotH/2;
  s+='<text x="'+captionX+'" y="'+captionY+'" text-anchor="middle" fill="'+CHART("muted")+'" style="font-family:var(--font-ui);font-size:var(--fs-tick);font-weight:700" transform="rotate(-90 '+captionX+' '+captionY+')">Pkgs</text>';
  /* I-141 — transparent hit bands are emitted BEFORE the bars/circles so marks keep their
     own nearest-datum tooltip; the reference lines below are pointer-transparent. */
  cats.forEach((c,ci)=>{ const bx=padL+ci*gw; s+='<rect class="po-band" x="'+bx.toFixed(1)+'" y="'+padT+'" width="'+gw.toFixed(1)+'" height="'+plotH+'" fill="transparent" data-snap="'+(bx+gw/2).toFixed(1)+'" data-band-x="'+bx.toFixed(1)+'" data-band-w="'+gw.toFixed(1)+'" data-tip="'+esc(tipForMonth(ci))+'"/>'; });
  cats.forEach((c,ci)=>{
    const ai=a+ci, lab=monthLabels[ci];
    if(showBars){
      const nb=bars.length, bw=Math.min(18,(gw*0.62)/nb);
      bars.forEach((se,si)=>{
        if(se.cut!==undefined && ai>se.cut) return;
        const v=se.v[ai], bh=(v/yMax)*plotH, x=cx(ci)-(nb*bw)/2+si*bw, yb=padT+plotH-bh;
        s+='<rect x="'+x.toFixed(1)+'" y="'+yb.toFixed(1)+'" width="'+Math.max(0.5,bw-2).toFixed(1)+'" height="'+Math.max(0,bh).toFixed(1)+'" fill="'+se.color+'" rx="2" data-month="'+esc(lab)+'" data-series="'+esc(se.name)+'" data-value="'+v+'" data-tip="'+esc(tipForMonth(ci))+'"/>';
        /* I-138 — §4.2: non-zero bar values print vertically, rotated 90° bottom-to-top. */
        if(v>0&&bw>=9){ const tx=(x+(bw-2)/2).toFixed(1), ty=(yb-3).toFixed(1);
          s+='<text class="bar-value" x="'+tx+'" y="'+ty+'" text-anchor="start" transform="rotate(-90 '+tx+' '+ty+')" fill="'+CHART('ink')+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale));font-variant-numeric:tabular-nums">'+v+'</text>'; }
      });
    }
    if(tickIndexes.has(ci)) s+='<text x="'+tickX(ci).toFixed(1)+'" y="'+(padT+plotH+15)+'" text-anchor="middle" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);font-weight:600" data-tip="'+esc(tipForMonth(ci))+'">'+esc(lab)+'</text>';
  });
  lines.forEach(se=>{
    const xs=[],vals=[];
    for(let abs=a;abs<=b;abs++){
      if(se.cut!==undefined && abs>se.cut) break;
      xs.push(abs); vals.push(se.v[abs]);
    }
    if(!vals.length) return;
    const pts=vals.map((v,i)=>cx(xs[i]-a).toFixed(1)+','+y(v).toFixed(1));
    if(pts.length>1) s+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+se.color+'" stroke-width="2.5" stroke-dasharray="'+se.dash+'" stroke-linejoin="round" stroke-linecap="round"/>';
    vals.forEach((v,i)=>{ s+='<circle cx="'+cx(xs[i]-a).toFixed(1)+'" cy="'+y(v).toFixed(1)+'" r="3" fill="'+se.color+'" data-month="'+esc(mLabel(cats[xs[i]-a]))+'" data-series="'+esc(se.name)+'" data-value="'+v+'" data-tip="'+esc(tipForMonth(xs[i]-a))+'"/>'; });
  });
  function vAt(se,ai){ return (se.cut===undefined||ai<=se.cut)?se.v[ai]:0; }
  function grandTotal(){ let g=0; for(let ai=a;ai<=b;ai++) g+=vAt(bars[0],ai)+vAt(bars[1],ai)+vAt(bars[2],ai); return g; }
  function tipForMonth(ci){ const GT=grandTotal(); const ai=a+ci, pv=vAt(bars[0],ai), fv=vAt(bars[1],ai), av=vAt(bars[2],ai), tot=pv+fv+av;
    const sw=c=>'<span class="tt-sw" style="background:'+c+'"></span>';
    const pct=GT?Math.round(tot/GT*100):0;
    return '<div class="tt-h">'+esc(mLabel(cats[ci]))+'</div>'
      +'<div class="tt-r"><span>'+sw(bars[0].color)+'Planned</span><b>'+pv+'</b></div>'
      +'<div class="tt-r"><span>'+sw(bars[1].color)+'Forecast</span><b>'+fv+'</b></div>'
      +'<div class="tt-r"><span>'+sw(bars[2].color)+'Actual</span><b>'+av+'</b></div>'
      +'<div class="tt-f"><span>Month total '+tot+'</span><b>'+pct+'%</b></div>'; }
  /* I-141 — Start/Today guides are pointer-transparent so they cannot steal month hover. */
  const mkY=(idx,color,dash,label)=>{ if(idx<a||idx>b) return ''; const x=cx(idx-a).toFixed(1); return '<line x1="'+x+'" y1="'+padT+'" x2="'+x+'" y2="'+(padT+plotH)+'" stroke="'+color+'" stroke-width="1.5" stroke-dasharray="'+dash+'" pointer-events="none"/><text x="'+x+'" y="'+(padT+11)+'" text-anchor="middle" fill="'+color+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))" pointer-events="none">'+label+'</text>'; };
  s+='<line class="chart-snap" x1="0" x2="0" y1="'+padT+'" y2="'+(padT+plotH)+'" style="display:none"/>';
  if(P.projStartIdx>=0) s+=mkY(P.projStartIdx,CHART('chart4'),'5,3','Start');
  if(P.todayIdx>=0) s+=mkY(P.todayIdx,CHART('grey'),'2,2','Today');
  legendItems.forEach((se,i)=>{
    const lx=padL+12+(i%labelsPerRow)*132;
    const ly=legendTop+Math.floor(i/labelsPerRow)*18;
    if(se.dash===undefined){
      s+='<rect x="'+lx+'" y="'+(ly-9)+'" width="10" height="10" fill="'+se.color+'" rx="2"/>';
    }else{
      s+='<line x1="'+lx+'" y1="'+(ly-4)+'" x2="'+(lx+16)+'" y2="'+(ly-4)+'" stroke="'+se.color+'" stroke-width="2.5" stroke-dasharray="'+se.dash+'"/>';
    }
    s+='<text class="po-legend-label" x="'+(lx+20)+'" y="'+ly+'" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))">'+se.name+'</text>';
  });
  s+='<g id="po-forecast-note" aria-label="'+esc(noteHeading+'. '+recorded+'. '+fromPlan)+
    '" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))">';
  s+='<text x="12" y="'+noteTop+'">'+esc(noteText)+'</text>';
  s+='</g>';
  return s+'</svg>';
}
/* Sync preset chip active state (spec §4.2 rev 1.67, I-123). */
function syncPresetChips(po){
  const a=STATE.poWin.from, b=STATE.poWin.to, n=po.months.length;
  const preset=STATE.prefs.chartType.poPreset;
  document.querySelectorAll('#poWin [data-c1preset]').forEach(btn=>{
    const on=(btn.getAttribute('data-c1preset')===preset);
    btn.classList.toggle('on',on); btn.setAttribute('aria-pressed',String(on));
  });
}
function drawPPSCurve(){
  const P=STATE.view&&STATE.view.panels.po; if(!P) return;
  const a=STATE.poWin.from, b=STATE.poWin.to;
  const host=document.getElementById('poChart');
  const avail=Math.max(200, host&&host.clientWidth?host.clientWidth:760);
  const svg=svgPoCombo(P,a,b,{w:avail});
  if(host && !host.__ro && typeof ResizeObserver==='function'){
    let last=avail;
    host.__ro=new ResizeObserver(()=>{
      const w=host.clientWidth;
      if(Math.abs(w-last)>8) requestAnimationFrame(()=>{
        if(runLayoutUpdate('PO Schedule resize',drawPPSCurve)) last=w;
      });
    });
    host.__ro.observe(host);
  }
  if(!host) return;
  host.setAttribute('tabindex','0'); host.setAttribute('role','group');
  host.setAttribute('aria-label','PO plan, forecast and actual chart; focus or hover a month for detail');
  host.innerHTML=svg;
  const note=host.querySelector('#po-forecast-note text');
  if(note?.getComputedTextLength){
    const noteWidth=note.getComputedTextLength();
    if(noteWidth>avail-24){
      const fontSize=parseFloat(getComputedStyle(note).fontSize);
      note.style.fontSize=(fontSize*(avail-24)/noteWidth)+'px';
    }
  }
  /* I-166 — font scale and theme can make a month label wider than the fixed tick spacing.
     Measure the painted labels. Keep a label only when its box clears the last kept box. */
  const monthTicks=[...host.querySelectorAll('#svg-po .chart-tick[data-tip]')];
  let keptRight=-Infinity;
  monthTicks.forEach((tick,index)=>{
    if(!tick.getBBox) return;
    const box=tick.getBBox();
    if(index>0 && box.x<keptRight+4){ tick.remove(); return; }
    keptRight=box.x+box.width;
  });
  const first=host.querySelector('[data-tip]');
  host.setAttribute('data-tip-first', first ? first.getAttribute('data-tip') : '');
  /* Period text: Month – Month (spec §4.2 rev 1.101, I-126) */
  const msg=document.getElementById('poWinMsg');
  if(msg) msg.textContent=mLabel(P.months[a])+' – '+mLabel(P.months[b]);
  /* Update aria-valuetext on handles */
  const wf=document.querySelector('#poWin [data-c1period="from"]');
  const wt=document.querySelector('#poWin [data-c1period="to"]');
  if(wf) wf.setAttribute('aria-valuetext', mLabel(P.months[a]));
  if(wt) wt.setAttribute('aria-valuetext', mLabel(P.months[b]));
  /* Fill + month ticks (spec §4.2 rev 1.101, I-125) */
  paintTimeBar(P);
}
/* "Bars" toggle and preset chip wiring — from boot() so no DOM side effect on import. */
function wirePoBars(){
  const btn=document.getElementById('poBarsBtn'); if(!btn) return;
  const sync=()=>{ btn.setAttribute('aria-pressed',String(STATE.prefs.poBars)); btn.style.opacity=STATE.prefs.poBars?'1':'.55'; };
  btn.addEventListener('click',()=>{ STATE.prefs.poBars=!STATE.prefs.poBars; sync(); drawPPSCurve(); });
  sync();
}
function svgLine(P,a,b){
  const cats=P.months.slice(a,b+1), m=cats.length;
  if(m<=0) return '<div class="empty">No months in range.</div>';
  const H=CHART("group").h, padL=CHART("group").padL, padR=CHART("group").padR, padT=CHART("group").padT, padB=CHART("group").padB;
  const W=Math.max(380, m*46+padL+padR), plotW=W-padL-padR, plotH=H-padT-padB;
  const maxV=Math.max(1,...P.pCum.slice(a,b+1),...(P.hasForecast?P.fCum.slice(a,b+1):[]),...P.aCum.slice(a,b+1));
  let s='<svg role="img" aria-label="Cumulative PO S-curve" xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block">';
  s+='<line x1="'+padL+'" y1="'+padT+'" x2="'+padL+'" y2="'+(padT+plotH)+'" stroke="'+CHART("axis")+'"/>';
  s+='<line x1="'+padL+'" y1="'+(padT+plotH)+'" x2="'+(W-padR)+'" y2="'+(padT+plotH)+'" stroke="'+CHART("axis")+'"/>';
  for(let i=0;i<=4;i++){ const v=Math.round(maxV*i/4), y=padT+plotH-(v/maxV)*plotH;
    s+='<text x="'+(padL-6)+'" y="'+(y+3)+'" text-anchor="end" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);line-height:1;font-weight:600">'+v+'</text>';
    s+='<line x1="'+padL+'" y1="'+y+'" x2="'+(W-padR)+'" y2="'+y+'" stroke="'+CHART("grid")+'"/>'; }
  const xAt=i=> padL + (m===1?plotW/2: i*plotW/(m-1));
  const yAt=v=> padT+plotH-(v/maxV)*plotH;
  const mk=(absIdx,color,dash,label)=>{ if(absIdx<a||absIdx>b) return ''; const x=xAt(absIdx-a); return '<line x1="'+x+'" y1="'+padT+'" x2="'+x+'" y2="'+(padT+plotH)+'" stroke="'+color+'" stroke-width="1.5" stroke-dasharray="'+dash+'"/><text x="'+x+'" y="'+(padT-5)+'" text-anchor="middle" fill="'+color+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))">'+label+'</text>'; };
  if(P.projStartIdx>=0) s+=mk(P.projStartIdx,CHART('chart4'),'5,3','Start');
  if(P.todayIdx>=0) s+=mk(P.todayIdx,CHART('grey'),'2,2','Today');
  const series=[{name:'Plan',color:CHART("accent"),vals:P.pCum}];
  if(P.hasForecast) series.splice(1,0,{name:'Forecast',color:CHART('chart3'),vals:P.fCum});
  series.push({name:'Actual',color:CHART("goodDark"),vals:P.aCum});
  series.forEach(se=>{
    const pts=se.vals.slice(a,b+1).map((v,i)=>xAt(i)+','+yAt(v)).join(' ');
    s+='<polyline points="'+pts+'" fill="none" stroke="'+se.color+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    s+='<circle cx="'+xAt(m-1)+'" cy="'+yAt(se.vals[b])+'" r="3" fill="'+se.color+'"/>';
  });
  const step=Math.max(1,Math.ceil(m/12));
  cats.forEach((c,i)=>{ if(i%step===0||i===m-1){ s+='<text x="'+xAt(i)+'" y="'+(padT+plotH+15)+'" text-anchor="middle" fill="'+CHART("muted")+'" class="chart-tick" style="font-family:var(--font-ui);font-size:var(--fs-tick);line-height:1;font-weight:600">'+mLabel(c)+'</text>'; } });
  let lx=padL;
  series.forEach(se=>{ s+='<rect x="'+lx+'" y="'+(H-12)+'" width="10" height="10" fill="'+se.color+'" rx="2"/><text x="'+(lx+14)+'" y="'+(H-3)+'" fill="'+CHART("ink")+'" style="font-family:var(--font-ui);font-size:calc(var(--fs-body) * var(--font-scale))">'+se.name+'</text>'; lx+=14+se.name.length*7+18; });
  s+='</svg>';
  return s;
}
/* Panel 4 = PO Look-Ahead: a bounded, scrollable DATA TABLE (§4.3) over a selectable horizon.
   A long package list must never stretch the page, so the rows live in a fixed-height scroller
   with a sticky header. The horizon is a persisted preference, like every other chart control. */
const LOOK_HORIZONS=[1,2,3,4,6];
const LOOK_DEFAULT=3;
function lookHorizon(){
  const v=parseInt(getPref('look'),10);
  return LOOK_HORIZONS.indexOf(v)>=0 ? v : LOOK_DEFAULT;
}
function syncLookSeg(){
  const cur=lookHorizon();
  document.querySelectorAll('#lookWin .seg button').forEach(b=>{
    const on=b.getAttribute('data-t')===String(cur);
    b.classList.toggle('on',on); b.setAttribute('aria-pressed',String(on));
  });
}
/* Paint-only (§4.3 bounded table). The rows, the window and the horizon are in deriveView; the
   CSV export reads the same view.look, so the file always matches the rows on screen.
   §4.3 / §7.2.15: the header table stays outside the scroller (split header). */
function renderLookAhead(look){
  const host=document.getElementById('lookahead'); if(!host) return;
  const list=look.list;
  const csv=document.getElementById('lookExport'); if(csv) csv.hidden=!list.length;
  const sub=document.getElementById('lookSub');
  if(sub) sub.textContent='PO Plan from '+fmt(look.from)+' to '+fmt(look.end)+' ('+list.length+' packages)';
  syncLookSeg();
  const lbl=look.h===1?'month':look.h+' months';
  if(!list.length){ host.innerHTML='<div class="empty">No POs planned in the next '+lbl+'.</div>'; return; }
  const DAY=86400000;
  const cols=[{label:'Package',w:'34%'},{label:'Discipline',w:'16%'},{label:'PO Plan',w:'16%'},{label:'In (days)',num:true,w:'12%'},{label:'Status',w:'22%'}];
  const body=list.map(p=>'<tr><th scope="row">'+esc(p.title)+'</th><td>'+esc(p.discipline||'—')+'</td><td>'+fmt(p.poPlan)+'</td>'
      +'<td class="num">'+Math.max(0,Math.round((p.poPlan-look.from)/DAY))+'</td><td>'+esc(p.status||'—')+'</td></tr>').join('');
  host.innerHTML=splitTable(cols, null, body);
}
/* Canonical overdue test (date-based, measured vs real TODAY):
   OVERDUE IS ANCHORED TO THE PLAN (committed baseline) DATE ONLY — a Forecast is a
   managerial estimate and must NOT clear or re-baseline overdue (product decision
   2026-10-07). Rule: Plan present && Plan < today && Actual absent => overdue. An
   Actual present => stage DONE => NOT overdue. Shared by the Overdue-by-Stage list,
   the Stage-Overdue chart and Schedule Health so all views use the same test.
   P2: todayMidnight / stageDue / stageIsOverdue and STAGES are imported from pipeline.mjs. */


/* ---- P1: Overdue-by-Stage list ----
   Overdue is anchored to the PLAN date (committed baseline), measured against the
   REAL current date (today), not the project snapshot: Plan present && Plan < today &&
   Actual absent. A Forecast estimate does NOT remove a row (only an Actual does) —
   see stageIsOverdue. The inline filter (buildOverdueFilter) lets the user surface
   only the stage(s) they care about (e.g. PO Issue, MR Issue). */
const OVL_STAGES=STAGES.map(s=>[s[0],s[2]]); // overdue-list view uses the "Issue/Approval" wording

/* Stage selector = the standard SEGMENTED CONTROL (§7.5): single-select, ONE stage at a time.
   Options come from the shared STAGES constant, so the stage set can never drift. Behaviour comes
   from the delegated `.seg` handler — no per-button listeners. */
const OVL_KEYS=OVL_STAGES.map(s=>s[0]);
function buildOverdueFilter(sel){
  const el=document.getElementById('ovlFilter'); if(!el) return;
  el.innerHTML=OVL_STAGES.map(([k,lab])=>{
    const on=(k===sel);
    return '<button type="button" data-t="'+k+'" class="'+(on?'on':'')+'" aria-pressed="'+on+'">'+esc(lab)+'</button>';
  }).join('');
}

/* Paint-only: the overdue rows, the per-stage counts and the resolved selection are in
   deriveView. */
function renderOverdueList(ov){
  const sel=ov.sel, rows=ov.rows, counts=ov.counts, today=ov.today;
  const csv=document.getElementById('ovlExport'); if(csv) csv.hidden=!rows.length;
  buildOverdueFilter(sel);   // keep the seg in sync with the resolved selection
  const selLab=(OVL_STAGES.find(([k])=>k===sel)||['',''])[1];
  const sub=document.getElementById('ovlSub');
  const el=document.getElementById('ovlList');
  if(sub) sub.textContent='Overdue by stage — '+OVL_STAGES.map(([k,lab])=>lab+' '+counts[k]).join(' · ')+'  ·  showing '+selLab+' ('+rows.length+' rows)';
  if(!rows.length){ if(el) el.innerHTML='<div class="empty">No overdue packages for '+esc(selLab)+'.</div>'; return; }
  const cols=[{label:'',w:'32px',align:'center'},{label:'Package',w:'24%'},{label:'Discipline',w:'11%'},{label:'Overdue Stage',w:'12%'},
    {label:'Plan',w:'9%'},{label:'Forecast',w:'9%'},{label:'Overdue',num:true,w:'9%'},{label:'Status',w:'14%'}];
  const body=rows.map((r,index)=>{
      const did='ovld-'+index;
      return '<tr class="expandable" data-pkg="'+esc(r.p.id)+'">'
        + '<td class="drill-cell"><button type="button" class="drill-btn" aria-expanded="false" aria-controls="'+did+'" title="Show package detail" aria-label="Show package detail"><span class="drill-chev">▸</span></button></td>'
        + '<td>'+esc(r.p.title)+'</td><td>'+esc(r.p.discipline||'—')+'</td><td>'+esc(r.lab)+'</td>'
        + '<td>'+(r.p[r.k+'Plan']?fmt(r.p[r.k+'Plan']):'—')+'</td><td>'+(r.p[r.k+'Forecast']?fmt(r.p[r.k+'Forecast']):'—')+'</td>'
        + '<td class="num">'+r.days+' d</td><td>'+esc(r.p.status||'—')+'</td></tr>'
        + '<tr class="sub" id="'+did+'" hidden><td colspan="8">'+pkgDetailHTML(r.p, today)+'</td></tr>';
    }).join('');
  if(el) el.innerHTML=splitTable(cols, null, body);
}

/* Inline detail for an expanded overdue row (I-62): full package record,
   the 5-stage Plan/Forecast/Actual grid (overdue cells flagged via the shared
   stageIsOverdue), and this package's own data-quality findings. */
function pkgDetailHTML(p, today){
  const meta=[['Package No.',p.packageNo],['Discipline',p.discipline],['Item Category',p.itemCategory],
              ['Criticality',p.criticality],['Status',p.status],['Lead Time',p.leadTime!=null?p.leadTime+' wk':''],
              ['Engineer',p.engineer],['Supplier',p.supplier],['Buyer',p.buyer],['PE',p.pe]];
  const metaHtml=meta.filter(m=>m[1]!=null&&m[1]!=='').map(m=>'<span class="kv"><b>'+esc(m[0])+':</b> '+esc(m[1])+'</span>').join('');
  const stageRows=STAGES.map(([k,short])=>{
    const od=stageIsOverdue(p,k,today);
    return '<tr'+(od?' class="over"':'')+'><th scope="row">'+esc(short)+'</th><td>'+(p[k+'Plan']?fmt(p[k+'Plan']):'—')+'</td><td>'+(p[k+'Forecast']?fmt(p[k+'Forecast']):'—')+'</td><td>'+(p[k+'Actual']?fmt(p[k+'Actual']):'—')+'</td><td>'+(od?'⚠ overdue':'')+'</td></tr>';
  }).join('');
  const allIss=(STATE.report&&STATE.report.issues)?STATE.report.issues:[];
  const issues=allIss.filter(i=>i.sourceRows?i.sourceRows.includes(p._row):i.pkg===p.id);
  const issueHtml=issues.length
    ? issues.map(i=>'<li><span class="vchip '+(i.sev==='error'?'e':i.sev==='warning'?'w':'i')+'">'+esc(i.sev)+'</span> <b>'+esc(i.code)+'</b> '+esc(i.msg)+'</li>').join('')
    : '<li class="muted">No data-quality issues for this package.</li>';
  /* I-61: surface project-wide data tallies (pkg:'—' && kind:'data': V-05, V-14, V-23, V-25)
     inside the drill-down too, so a package-level reviewer always sees them. System aggregate
     issues (kind:'system') stay in the top banner, not here. */
  const agg=allIss.filter(i=>i.pkg==='—' && i.kind==='data');
  const aggHtml=agg.length
    ? agg.map(i=>'<li><span class="vchip '+(i.sev==='error'?'e':i.sev==='warning'?'w':'i')+'">'+esc(i.sev)+'</span> <b>'+esc(i.code)+'</b> '+esc(i.msg)+'</li>').join('')
    : '';
  return '<div class="sub-inner">'
    + '<div class="ovl-meta">'+metaHtml+'</div>'
    + '<table class="ds-table stage-grid"><thead><tr><th scope="col">Stage</th><th scope="col">Plan</th><th scope="col">Forecast</th><th scope="col">Actual</th><th scope="col">Flag</th></tr></thead><tbody>'+stageRows+'</tbody></table>'
    + '<div class="ovl-v"><div class="ovl-vh">Validation — this package</div><ul class="ovl-vlist">'+issueHtml+'</ul>'
    + (aggHtml?'<div class="ovl-vh">Validation — project-wide</div><ul class="ovl-vlist">'+aggHtml+'</ul>':'')
    + '</div>'
    + '</div>';
}

/* ACCORDION (§4.4): only ONE detail may be open at a time — opening a row closes any
   other open row, so the table never grows into a wall of nested detail. The button is the
   accessible control; the whole row is a pointer shortcut. */
function toggleOvlDetail(row){
  const btn=row.querySelector('.drill-btn');
  const d=btn && document.getElementById(btn.getAttribute('aria-controls'));
  if(!d) return;
  const willOpen=d.hasAttribute('hidden');
  const list=document.getElementById('ovlList');
  if(list) list.querySelectorAll('.sub:not([hidden])').forEach(o=>{
    if(o===d) return;
    o.setAttribute('hidden','');
    const prev=o.previousElementSibling;
    const pb=prev&&prev.querySelector('.drill-btn');
    if(pb) pb.setAttribute('aria-expanded','false');
  });
  d.toggleAttribute('hidden');
  btn.setAttribute('aria-expanded', String(willOpen));
}

const BENCH_ROWS=[['Power transformer','36–78 weeks','252–546'],['MV/HV switchgear','20–40 weeks','140–280'],['Generator (std)','12–20 weeks','84–140'],['Chiller','16–24 weeks','112–168'],['Pump (std)','8–14 weeks','56–98'],['Cooling tower','12–20 weeks','84–140'],['Air handling unit','12–18 weeks','84–126'],['Motor control center','26–40 weeks','182–280'],['SCADA / PLC','20–30 weeks','140–210'],['Structural steel','16–36 weeks','112–252'],['Elevator / escalator','24–40 weeks','168–280'],['Fire & life-safety','16–30 weeks','112–210']];
function renderBenchmark(){
  const host=document.getElementById('benchTable'); if(!host) return;
  const cols=[{label:'Equipment Category',w:'52%'},{label:'Typical Lead Time',num:true,w:'26%'},{label:'Approx Days',num:true,w:'22%'}];
  const body=BENCH_ROWS.map(r=>'<tr><th scope="row">'+r[0]+'</th><td class="num">'+r[1]+'</td><td class="num">'+r[2]+'</td></tr>').join('');
  host.innerHTML=splitTable(cols, '', body);
}
export function benchCsvRows(){
  return [['Equipment Category','Typical Lead Time','Approx Days']].concat(BENCH_ROWS.map(r=>r.slice()));
}


/* ============== chart → image ============== */
async function chartToCanvas(svgEl){
  /* I-138 — serialize a sanitized clone: transient crosshair band/snap and hit bands never
     reach PNG/Copy, even when the export is clicked mid-hover (§4.2 rev 1.124). */
  const clone=svgEl.cloneNode(true);
  clone.querySelectorAll('.chart-snap,.sc-hover-band,.po-band').forEach(el=>el.remove());
  if(svgEl.id==='svg-po'){
    const labels=svgEl.querySelectorAll('text');
    clone.querySelectorAll('text').forEach((label,index)=>{
      const font=getComputedStyle(labels[index]);
      label.style.fontFamily=font.fontFamily;
      label.style.fontSize=font.fontSize;
      label.style.fontWeight=font.fontWeight;
    });
  }
  const xml=new XMLSerializer().serializeToString(clone);
  const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(xml);
  const natW=svgEl.width.baseVal.value||svgEl.viewBox.baseVal.width||760;
  const natH=svgEl.height.baseVal.value||svgEl.viewBox.baseVal.height||280;
  // Clamp the raster size so a long S-curve timeline can't exceed the browser's max canvas
  // dimension (which silently yields a 0-sized / null canvas and breaks export).
  const MAX=16000; let scale=2; while(scale>0.5 && (natW*scale>MAX||natH*scale>MAX)) scale-=0.25;
  const w=Math.max(1,Math.round(natW*scale)), h=Math.max(1,Math.round(natH*scale));
  const img=new Image();
  await new Promise((res,rej)=>{ img.onload=res; img.onerror=()=>rej(new Error('SVG could not be rasterised')); img.src=src; });
  const canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=CHART("white"); ctx.fillRect(0,0,w,h);
  ctx.drawImage(img,0,0,w,h);
  return canvas;
}
/* Accepts either a Blob or a data: URL. The anchor is attached to the document before the
   click so downloads work reliably even when the dashboard is opened directly from disk
   (file:// / opaque origin), where a detached anchor is sometimes ignored. */
function downloadBlob(blobOrUrl,name){
  const a=document.createElement('a');
  a.href=(typeof blobOrUrl==='string')?blobOrUrl:URL.createObjectURL(blobOrUrl);
  a.download=name; a.rel='noopener';
  document.body.appendChild(a); a.click();
  setTimeout(()=>{ a.remove(); if(typeof blobOrUrl!=='string'){ try{ URL.revokeObjectURL(a.href); }catch(e){} } }, 4000);
}
async function copyChart(svgId,name){
  const el=document.getElementById(svgId); if(!el){ toast('Nothing to export','warning'); return; }
  let canvas;
  try{ canvas=await chartToCanvas(el); }catch(e){ toast('Export failed: '+e.message,'error'); return; }
  // Prefer the OS clipboard (image). Fall back to a PNG file download everywhere else.
  try{
    if(navigator.clipboard && window.ClipboardItem && canvas.toBlob){
      const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));
      if(blob){ await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]); toast('Chart copied to clipboard','success'); return; }
    }
  }catch(e){ /* fall through to file download */ }
  try{ downloadBlob(canvas.toDataURL('image/png'), name+'.png'); toast('Copied as PNG download','success'); }
  catch(e2){ toast('Copy failed: '+e2.message,'error'); }
}
/* ============== load flow ============== */
// I-103 — CommonWelcome adoption. `pending` caches the parsed workbook between inspect() and
// load() exactly like MDL's render.mjs, so a file is never parsed twice.
let pending = null;
async function inspectFile(file){
  try{
    if(file.name.toLowerCase().endsWith('.csv')){
      /* I-56: a CSV export carries only the Package Plan, never the Code sheet (column mappings /
         lookups) — reject it up front with an actionable message instead of a cryptic failure later. */
      return { ok:false, reason:'CSV export cannot be re-imported — it contains only the Package Plan, not the Code sheet (column mappings). Please load the original .xlsx workbook.' };
    }
    const buf = await file.arrayBuffer();
    const result = await parseXlsx(buf);
    if(!result || Object.keys(result).length===0) return { ok:false, reason:'No sheets parsed.' };
    const { vctx } = buildModel(result, file.name);
    const dashboardTitle = vctx.codeMeta && vctx.codeMeta['Dashboard Title'] ? String(vctx.codeMeta['Dashboard Title']).trim() : '';
    const want = WELCOME_CONFIG.files[0].dashboardTitle;
    if(dashboardTitle !== want){
      return { ok:false, dashboardTitle, reason:'The Dashboard Title is "'+(dashboardTitle||'blank')+'". Expected "'+want+'".' };
    }
    pending = result;
    return { ok:true, dashboardTitle };
  }catch(err){
    return { ok:false, reason:'"'+file.name+'" could not be read as an Excel workbook. '+(err && err.message ? err.message : '') };
  }
}
async function loadFile(filesByKey, report){
  // common welcome 1.4.3 / spec §3.7.7 rev 1.122 — report(i) returns a Promise enforcing the
  // phaseMinMs floor; MUST await it so a fast parse does not flash each phase invisibly.
  await report(0);
  const file = filesByKey[WELCOME_CONFIG.files[0].key];
  const result = pending || await parseXlsx(await file.arrayBuffer());
  await report(1);
  await report(2);
  pending = null;
  // Mirrors MDL I-165 — return the opener; CommonWelcome calls it after the success hold.
  return () => buildDashboard(result, file.name);
}
/* Phase B: dark-theme toggle (persisted in localStorage) */
function getTheme(){ try{ return localStorage.getItem('ppp-theme'); }catch(e){ return null; } }
const THEMES=['light','dark','sky','ocean','presentation','contrast'];
const FONT_SCALES=['small','normal','large'];
function getFontScale(){ try{ const v=localStorage.getItem(prefKey('fontScale')); return FONT_SCALES.indexOf(v)>=0?v:'normal'; }catch(e){ return 'normal'; } }
function applyFontScale(){ const v=getFontScale(); if(document.body) document.body.dataset.fontScale=v; const s=document.getElementById('fontScaleSel'); if(s) s.value=v; return v; }
function setFontScale(v){ const x=FONT_SCALES.indexOf(v)>=0?v:'normal'; try{ localStorage.setItem(prefKey('fontScale'),x); }catch(e){} applyFontScale(); }
function applyTheme(t){ const d=document.documentElement; const v=THEMES.indexOf(t)>=0?t:'light'; if(v==='light'){ d.removeAttribute('data-theme'); } else { d.setAttribute('data-theme',v); } const b=document.getElementById('themeBtn'); if(b) b.textContent = (v==='light') ? '🌙' : '☀'; }
function toggleTheme(){ const cur = document.documentElement.getAttribute('data-theme')==='dark' ? 'dark' : 'light'; const next = cur==='dark' ? 'light' : 'dark'; try{ localStorage.setItem('ppp-theme', next); }catch(e){} applyTheme(next); }
/* Help modal (MDL pattern): one shared popup opened per-panel via the HELP map */
const HELP = {
  welcome:{title:'Load the Procurement Package Plan',body:`
<p>Choose or drop the original Procurement Package Plan Excel workbook. Keep its Package Plan and Code sheets.</p>
<p>The dashboard opens when the workbook passes the checks. If the welcome page shows an error, read the message and select the correct workbook.</p>`},
  general:{title:'Using this dashboard',body:`
<h4>Getting around</h4>
<p>Pick a page in the left panel. The title bar shows the active page. Load a workbook from the menu bar;
Export downloads either the validation list or the PO look-ahead list as CSV.</p>
<h4>Filtering</h4>
<p><b>Categories</b> narrows the package set. <b>Search</b> filters by the column chosen in its picker (all columns by default), covering package title, package number,
discipline or status. Both combine, and every panel updates.</p>
<h4>Settings and Help</h4>
<p><b>Settings</b> (left panel, bottom) holds the theme and font size. Font size offers Small / Normal /
Large and scales every text role except chart ticks; line heights stay fixed. <b>Help</b> opens this
dialog; each panel also has its own <code>?</code> button.</p>
<h4>Warning area</h4>
<p>Warnings from the loaded workbook appear inside the content area. The menu-bar button shows the count
and hides or shows them.</p>`},
  kpiPanel:{title:'KPI Overview — Panel 1',body:`
<h4>What it shows</h4>
<p>Six headline metrics for the procurement package plan currently in view.</p>
<ul>
  <li><b>Total Packages</b> — every package loaded from the Package Plan sheet.</li>
  <li><b>Started (≠ Not Start)</b> — share progressed beyond "Not Start". Green ≥60% · Amber ≥40% · Red &lt;40%.</li>
  <li><b>PO Issued</b> — packages that have a PO Actual date recorded (PO issued), regardless of due date.
    <ul>
      <li><b>Due date</b> = PO Forecast if present, otherwise PO Plan.</li>
      <li>Counts only when the due date is before today <em>and</em> there is no PO Actual — a PO Actual means the PO is complete, so it is never an issue.</li>
      <li>Packages with <em>no</em> PO Plan/Forecast date are not counted here (cannot determine a due date).</li>
      <li>Red if any, green if none — this is the same number shown in the Overdue-by-Stage "PO Issue" row and the Schedule-Health "Overdue" tally.</li>
    </ul>
  </li>
  <li><b>Delivered / RI</b> — share with status Delivered or Receive Inspection.</li>
  <li><b>Lead-time estimated</b> — packages with an Estimate Lead Time value (coverage %).</li>
  <li><b>Engineer assigned</b> — packages with a Design Engineer filled (coverage %).</li>
</ul>`},
  charts:{title:'Interactive Chart — Panel 2',body:`
<h4>What it shows</h4>
<p>Two chart cards side by side: <b>Packages</b> (any breakdown of the package set) and
<b>Data Quality</b> (open issues by rule / package / discipline).</p>
<h4>Per-card controls</h4>
<ul>
  <li><b>Breakdown</b> dropdown — the dimension each card groups by (status, item category,
      discipline, engineer, lead-time band, …).</li>
  <li><b>Bar / Pie</b> — applies to <em>that chart only</em>; each card keeps its own choice.</li>
  <li><b>⤓ PNG</b> / <b>⧉ Copy</b> — export that single chart (PNG file or clipboard).</li>
</ul>
<h4>Panel-level controls</h4>
<ul>
  <li><b>?</b> — this help popup.</li>
  <li><b>Collapse</b> (<code>−</code>/<code>+</code>) — hides both chart cards.</li>
</ul>`},
  scPanel:{title:'PO Plan vs Actual — Panel 1',body:`
<h4>What it shows</h4>
<p>One combined chart on a single time axis and a <b>single y-scale</b>: <b>monthly bars</b> = POs
due in that month, and <b>cumulative S-curve lines</b> = running totals. Both use the same scale
and the one value axis on the left, so a bar and a curve point with the same value sit at the
same height. Plan, Forecast and Actual are each drawn as both a bar series and a cumulative
line.</p>
<p>Drag the <b>Period window</b> track handles to focus a date range. <b>Bars</b> toggles the
monthly bars off so the cumulative S-curve can be read alone.
Forecast is always shown — a package with no Forecast date falls back to its <b>Plan</b> date, so
the Forecast series mirrors Plan when that column is blank. The note below the legend shows the
number of packages with a recorded PO Forecast date and the number that use PO Plan.
These counts follow the active package filters across all months. Plan and Forecast stop at their last
real date; the cumulative <b>Actual</b> line runs through <b>today</b>, while Actual bars stop at
the latest month with an actual PO. Each bar shows its count above it. The red dashed line marks
project start, the grey line marks today. Use ⤓ PNG / ⧉ Copy to export.</p>
<ul>
  <li>Drag the <b>Period window</b> track handles to focus a date range.</li>
  <li>The red dashed line marks project start; the grey line marks today.</li>
</ul>`},
  lookPanel:{title:'PO Look-Ahead — Panel 2',body:`
<h4>What it shows</h4>
<p>Packages whose <b>PO Plan</b> date falls inside the selected horizon, earliest first, in a
scrollable data table. It is <b>forward-looking only</b>: a package whose PO has already been
issued (it has a PO Actual date) is complete and is not listed.</p>
<h4>Controls</h4>
<ul>
  <li><b>Horizon</b> (<code>1m</code> / <code>2m</code> / <code>3m</code> / <code>4m</code> /
      <code>6m</code>) — how far ahead to look, in <b>calendar months</b> from today. The choice
      is remembered between sessions.</li>
  <li><b>⤓ CSV</b> — download the list exactly as shown (same horizon, same filter, same sort)
      as a CSV file, ready to open in Excel.</li>
</ul>
<h4>Columns</h4>
<ul>
  <li><b>Package</b>, <b>Discipline</b>, <b>PO Plan</b> (the planned PO date).</li>
  <li><b>In (days)</b> — days from today to that PO Plan date; sort the eye by the smallest
      number to see what is most urgent.</li>
  <li><b>Status</b> — current procurement status.</li>
</ul>
<p>The row count is shown next to the horizon control. The table is a fixed-height scroller, so a
long list never stretches the page — scroll inside it to see the rest.</p>`},
  ovlPanel:{title:'Overdue by Stage — Panel 1',body:`
<h4>What it shows</h4>
<p>Packages past their due date, with a drill-down into each package.</p>
<h4>Controls</h4>
<ul>
  <li><b>Stage</b> (<code>MR Issue</code> / <code>PO Issue</code> / <code>VD Approval</code> /
      <code>FAT</code> / <code>ROS</code>) — shows <b>one stage at a time</b>. The choice is
      remembered between sessions. The count for <em>every</em> stage stays visible next to the
      control, so you can see where the overdue work sits without switching.</li>
  <li>Click a row (or press <b>Enter</b> / <b>Space</b>) to expand its detail: the full package
      record, the 5-stage Plan / Forecast / Actual grid, and that package's validation issues.
      <b>Only one row can be open at a time</b> — opening another closes the previous one.</li>
</ul>
<p>The table is a fixed-height scroller, so a long overdue list never stretches the page.</p>`},
  benchPanel:{title:'Lead Time Benchmark — Panel 1',body:`
<h4>What it shows</h4>
<p>External 2026 industry reference lead times for equipment categories, shown on the Reference page. Use to sanity-check the Estimated Lead Time on each package and confirm with the vendor at quotation. Use <b>⤓ CSV</b> to download the full reference list.</p>`},
  vrefPanel:{title:'Validation Rules — Panel 1',body:`
<h4>What it shows</h4>
<p>One row per fired validation rule, de-duplicated, with its severity, code, group, description and fired count. Rule wording comes from the Code sheet Error table; a rule missing there uses the dashboard wording and is marked. <b>Columns</b> hides or shows Group and Description; <b>⤓ CSV</b> downloads every fired rule.</p>
<h4>Code sheet map</h4>
<p><!--CODEMAP--></p>
<p>The actionable per-package rows live in the Validation Issues panel. System / config notices appear in the top warning bar above the dashboard.</p>`},
  vissPanel:{title:'Validation Issues — Panel 2',body:`
<h4>What it shows</h4>
<p>Per-package data issues with severity, rule, package, field, value and message. The chip row reports all issues, the code-filtered shown count and the three severity counts.</p>
<h4>Controls</h4>
<ul>
  <li><b>Prev</b> / <b>Next</b> and the page picker move through the filtered list 200 rows at a time. Only the current page is drawn.</li>
  <li>The rule picker narrows only this table and its <b>Shown issues</b> chip; it never changes the active sidebar page or the Rules panel.</li>
  <li><b>Columns</b> hides or shows Value and Message. <b>⤓ CSV</b> downloads the full filtered set, not just the current page.</li>
</ul>
<p>Fix the source data in Excel and reload to clear per-package issues.</p>`},
};
let helpModalEl=null;
function ensureHelpModal(){
  if(helpModalEl) return helpModalEl;
  const m=document.createElement('div'); m.className='help-modal'; m.hidden=true;
  m.innerHTML='<div class="box" role="dialog" aria-modal="true"><header><h3 id="helpTitle"></h3><button class="close" title="Close" aria-label="Close help">✕</button></header><div class="body" id="helpBody"></div></div>';
  m.addEventListener('click',e=>{ if(e.target===m) m.hidden=true; });
  m.querySelector('.close').onclick=()=>{ m.hidden=true; };
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!m.hidden) m.hidden=true; });
  (document.body||document.documentElement).appendChild(m);
  helpModalEl=m; return m;
}
function openHelp(id){
  const h=HELP[id]; if(!h) return;
  const m=ensureHelpModal();
  m.querySelector('#helpTitle').textContent=h.title;
  const body=h.body.replace('<!--CODEMAP-->', id==='vrefPanel'&&STATE.model
    ? renderCodeMap(STATE.model)
    : 'The Code sheet map is shown after a workbook is loaded.');
  m.querySelector('#helpBody').innerHTML=body;
  m.hidden=false;
}
/* §4 panel chrome for every top-level panel: number from 1 within each page (after render), title row with
   Help `?` left of Collapse `−`, and a collapse state that outlives the re-rendered element. */
function panelCollapsed(id){
  if(STATE.ui.collapsed[id]==null){
    let v=false; try{ v=localStorage.getItem('ppp-pc-'+id)==='1'; }catch(e){}
    STATE.ui.collapsed[id]=v;
  }
  return STATE.ui.collapsed[id];
}
function setupPanels(){
  const body=document.getElementById('dashBody'); if(!body||!body.querySelectorAll) return;
  const panels=[...body.querySelectorAll(':scope > .card')];
  const panelNo={}, byPage={};
  panels.forEach(sec=>{
    const pg=sec.getAttribute('data-page')||'';
    (byPage[pg]=byPage[pg]||[]).push(sec);
  });
  Object.keys(byPage).forEach(pg=>byPage[pg].forEach((sec,i)=>{ panelNo[sec.id]=i+1; }));
  panels.forEach(sec=>{
    if(!sec.id) return;
    sec.setAttribute('data-panel', String(panelNo[sec.id]||1));
    let head=sec.querySelector(':scope > .panel-head');
    if(!head){
      head=document.createElement('div'); head.className='panel-head';
      const h2=sec.querySelector(':scope > h2');
      if(h2){ h2.replaceWith(head); head.appendChild(h2); }
      else sec.insertBefore(head, sec.firstChild);
    }
    let actions=head.querySelector(':scope > .panel-actions');
    if(!actions){ actions=document.createElement('div'); actions.className='panel-actions'; head.appendChild(actions); }
    if(!actions.querySelector('[data-help]')){
      const b=document.createElement('button'); b.type='button'; b.className='icon-btn'; b.textContent='?';
      b.setAttribute('aria-label','Panel help'); b.title='Panel help'; b.setAttribute('data-help',sec.id);
      actions.insertBefore(b, actions.firstChild);
    }
    let tog=actions.querySelector('[data-collapse-panel]');
    if(!tog){
      tog=document.createElement('button'); tog.type='button'; tog.className='icon-btn';
      tog.setAttribute('data-collapse-panel',''); tog.setAttribute('aria-label','Collapse or expand panel');
      tog.title='Collapse / expand';
      actions.appendChild(tog);
    }
    const col=panelCollapsed(sec.id);
    sec.classList.toggle('collapsed', col);
    tog.textContent=col?'+':'−';
    tog.setAttribute('aria-expanded',String(!col));
    tog.setAttribute('aria-controls',sec.id);
  });
}
/* CSV row builders (exported so the tests can assert the exact file content). Pure: no DOM. */
function isoDay(d){ if(!(d instanceof Date)||isNaN(d)) return ''; const p=n=>String(n).padStart(2,'0'); return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate()); }
export function lookCsvRows(look){
  if(!look||!look.list||!look.list.length) return [];
  const from=look.from, DAY=86400000;
  return [['Package','Discipline','PO Plan','In (days)','Status']].concat(
    look.list.map(p=>[p.title,p.discipline||'',isoDay(p.poPlan),Math.max(0,Math.round((p.poPlan-from)/DAY)),p.status||'']));
}
export function overdueCsvRows(ov){
  if(!ov||!ov.rows||!ov.rows.length) return [];
  return [['Package','Discipline','Overdue Stage','Plan','Forecast','Overdue (days)','Status']].concat(
    ov.rows.map(r=>[r.p.title,r.p.discipline||'',r.lab,isoDay(r.p[r.k+'Plan']),isoDay(r.p[r.k+'Forecast']),r.days,r.p.status||'']));
}
export function validationCsvRows(report){
  if(!report||!report.issues||!report.issues.length) return [];
  return [['Severity','Rule','Package','Field','Value','Message']].concat(
    report.issues.map(i=>[i.sev,i.code,i.pkg,i.field,i.value,i.msg]));
}
export function ruleCsvRows(refs, data){
  if(!refs||!refs.length) return [];
  const n={}; (data||[]).forEach(i=>{ n[i.code]=(n[i.code]||0)+1; });
  return [['Severity','Code','Group','Description','Count']].concat(
    refs.map(r=>[r.sev||'info',r.code,r.group||'',r.desc||'',n[r.code]||0]));
}
export function rowsToCsv(rows){
  return rows.map(r=>r.map(v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"').join(',')).join('\r\n');
}

/** Return all data issues matching the optional rule selection before pagination. */
function shownValidationIssues(issues, code){
  return code ? issues.data.filter(issue=>issue.code===code) : issues.data;
}
/** Format a download name from Code sheet metadata and the browser's local date (§4). */
function downloadName(purpose, extension){
  const {title,metadataTitle=title,code}=STATE.model?.project||{};
  const slugify=value=>String(value??'').trim().replace(/[^A-Za-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  const slug=slugify(metadataTitle)||slugify(code)||'project';
  const d=new Date(), pad=n=>String(n).padStart(2,'0');
  return slug+'_'+purpose+'_'+d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())+'.'+extension;
}

/** Return a CSV name for the given table purpose. */
export function csvName(purpose){
  return downloadName(purpose,'csv');
}

/* ============== P6.1 shell wiring ============== */
let settingsModalEl=null;
function ensureSettingsModal(){
  if(settingsModalEl) return settingsModalEl;
  const m=document.createElement('div'); m.className='help-modal'; m.hidden=true;
  m.innerHTML='<div class="box" role="dialog" aria-modal="true"><header><h3>Settings</h3>' +
    '<button class="close" title="Close" aria-label="Close settings">✕</button></header>' +
    '<div class="body"><div class="settings-row"><div><div class="lbl">Theme</div>' +
    '<div class="hint">Applied to this browser and remembered.</div></div>' +
    '<div class="theme-opts">' +
      THEMES.map(x=>'<button type="button" data-theme-opt="'+x+'">'+x.charAt(0).toUpperCase()+x.slice(1)+'</button>').join('') +
      '</div></div>' +
    '<div class="settings-row"><div><label class="lbl" for="fontScaleSel">Font size</label>' +
    '<div class="hint">Scales every text role except chart ticks. Line heights stay fixed.</div></div>' +
    '<select id="fontScaleSel" class="inter-sel" data-setting="fontScale" aria-label="Font size">' +
      FONT_SCALES.map(x=>'<option value="'+x+'">'+x.charAt(0).toUpperCase()+x.slice(1)+'</option>').join('') +
    '</select></div></div></div>';
  m.addEventListener('click',e=>{ if(e.target===m) m.hidden=true; });
  m.querySelector('.close').onclick=()=>{ m.hidden=true; };
  m.querySelectorAll('[data-theme-opt]').forEach(b=>b.onclick=()=>{
    const opt=b.getAttribute('data-theme-opt');
    try{ localStorage.setItem('ppp-theme', opt); }catch(e){}
    applyTheme(opt);
    syncThemeOpts();
  });
  const fs=m.querySelector('#fontScaleSel');
  if(fs) fs.onchange=()=>setFontScale(fs.value);
  applyFontScale();
  (document.body||document.documentElement).appendChild(m);
  settingsModalEl=m; return m;
}
function syncThemeOpts(){
  const cur=THEMES.indexOf(getTheme())>=0?getTheme():'light';
  document.querySelectorAll('[data-theme-opt]').forEach(b=>b.classList.toggle('active', b.getAttribute('data-theme-opt')===cur));
}
/* §4 (assertion 31, I146) — the top-menu Export workbook carries ONE WORKSHEET PER TABLE across
   all data pages, each page in its current view state. Spec I145 — the file name prefixes the
   Project Title (fallback Project Code). The ZIP/XLSX builder mirrors the MDL implementation. */
const CRC32_TABLE=(()=>{ const t=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1); t[n]=c>>>0; } return t; })();
function crc32(u8){ let c=0xFFFFFFFF; for(let i=0;i<u8.length;i++) c=CRC32_TABLE[(c^u8[i])&0xFF]^(c>>>8); return (c^0xFFFFFFFF)>>>0; }
function utf8Bytes(s){
  if(typeof TextEncoder==='function') return new TextEncoder().encode(s);
  const out=[]; for(let i=0;i<s.length;i++){ let c=s.charCodeAt(i); if(c<0x80) out.push(c); else if(c<0x800){ out.push(0xC0|(c>>6),0x80|(c&63)); } else { out.push(0xE0|(c>>12),0x80|((c>>6)&63),0x80|(c&63)); } }
  return new Uint8Array(out);
}
function zipFiles(files){
  const chunks=[], central=[]; let offset=0; const dosTime=0, dosDate=0x21;
  for(const f of files){
    const name=utf8Bytes(f.name), data=utf8Bytes(f.data), crc=crc32(data);
    const lh=new Uint8Array(30); const lv=new DataView(lh.buffer);
    lv.setUint32(0,0x04034b50,true); lv.setUint16(4,20,true); lv.setUint16(6,0x0800,true); lv.setUint16(8,0,true);
    lv.setUint16(10,dosTime,true); lv.setUint16(12,dosDate,true); lv.setUint32(14,crc,true);
    lv.setUint32(18,data.length,true); lv.setUint32(22,data.length,true); lv.setUint16(26,name.length,true); lv.setUint16(28,0,true);
    chunks.push(lh,name,data);
    const ch=new Uint8Array(46); const cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true); cv.setUint16(8,0x0800,true);
    cv.setUint16(10,0,true); cv.setUint16(12,dosTime,true); cv.setUint16(14,dosDate,true); cv.setUint32(16,crc,true);
    cv.setUint32(20,data.length,true); cv.setUint32(24,data.length,true); cv.setUint16(28,name.length,true);
    cv.setUint32(42,offset,true); central.push(ch,name);
    offset += lh.length + name.length + data.length;
  }
  const cdSize=central.reduce((n,p)=>n+p.length,0); const end=new Uint8Array(22); const ev=new DataView(end.buffer);
  ev.setUint32(0,0x06054b50,true); ev.setUint16(8,files.length,true); ev.setUint16(10,files.length,true);
  ev.setUint32(12,cdSize,true); ev.setUint32(16,offset,true);
  return new Blob([...chunks,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function xlsxXmlEsc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;'); }
function xlsxColRef(n){ let s=''; n++; while(n>0){ const m=(n-1)%26; s=String.fromCharCode(65+m)+s; n=Math.floor((n-1)/26); } return s; }
function xlsxSheetXml(t){
  const head=(t.headers&&t.headers.length?[t.headers]:[]);
  const rows=head.concat(t.rows||[]);
  const body=rows.map((r,ri)=>'<row r="'+(ri+1)+'">'+r.map((v,ci)=>'<c r="'+xlsxColRef(ci)+(ri+1)+'" t="inlineStr"><is><t xml:space="preserve">'+xlsxXmlEsc(v)+'</t></is></c>').join('')+'</row>').join('');
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>'+body+'</sheetData></worksheet>';
}
/** Select the five table panels and their complete rows from the current view. */
function workbookTables(view){
  if(!view) return [];
  const issues=view.issues;
  return [
    ['lookPanel','PO Look-Ahead',lookCsvRows(view.panels.look)],
    ['ovlPanel','Overdue by Stage',overdueCsvRows(view.panels.overdue)],
    ['vrefPanel','Validation Rules',ruleCsvRows(issues.refs,issues.data)],
    ['vissPanel','Validation Issues',validationCsvRows({issues:shownValidationIssues(issues,STATE.ui.valCode)})],
    ['benchPanel','Lead Time Benchmark',benchCsvRows()],
  ].filter(([id,,rows])=>rows.length>1 && !panelCollapsed(id))
    .map(([id,fallback,[headers,...rows]])=>({
      name:document.getElementById(id)?.querySelector('.panel-head h2')?.textContent.trim()||fallback,
      headers, rows,
    }));
}
function buildWorkbook(tables){
  const files=[], used=new Set();
  const sheets=tables.map((t,i)=>{ let n=String(t.name||('Sheet '+(i+1))).replace(/[\\/?*\[\]:]/g,'_').slice(0,31)||('Sheet '+(i+1)); if(used.has(n)) n=(n.slice(0,27)+'_'+(i+1)).slice(0,31); used.add(n); return {n,r:'rId'+(i+1)}; });
  files.push({name:'[Content_Types].xml',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'+sheets.map((s,i)=>'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>'});
  files.push({name:'_rels/.rels',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'});
  files.push({name:'xl/workbook.xml',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map((s,i)=>'<sheet name="'+xlsxXmlEsc(s.n)+'" sheetId="'+(i+1)+'" r:id="'+s.r+'"/>').join('')+'</sheets></workbook>'});
  files.push({name:'xl/_rels/workbook.xml.rels',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map((s,i)=>'<Relationship Id="'+s.r+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>').join('')+'<Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'});
  files.push({name:'xl/styles.xml',data:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs></styleSheet>'});
  tables.forEach((t,i)=>files.push({name:'xl/worksheets/sheet'+(i+1)+'.xml',data:xlsxSheetXml(t)}));
  return zipFiles(files);
}
function exportWorkbook(){
  const tables=workbookTables(STATE.view);
  if(!tables.length){ toast('No tables to export.','warning'); return; }
  downloadBlob(buildWorkbook(tables),downloadName('All-Tables','xlsx'));
  toast('Workbook exported: '+tables.length+' worksheets.','success');
}

/** Download a full Look-ahead CSV from the current filtered view. */
function exportLookCsv(){
  const rows=lookCsvRows(STATE.view?.panels.look);
  if(!rows.length){ toast('Nothing to export','warning'); return; }
  downloadBlob(new Blob(['\ufeff'+rowsToCsv(rows)],{type:'text/csv;charset=utf-8'}), csvName('look-ahead'));
  toast('Look-ahead exported ('+(rows.length-1)+' rows)','success');
}

/** Download all validation issues for the current rule selection. */
function exportValidationCsv(){
  const issues=STATE.view?.issues;
  const rows=validationCsvRows({issues:issues?shownValidationIssues(issues,STATE.ui.valCode):[]});
  if(!rows.length){ toast('Nothing to export','warning'); return; }
  downloadBlob(new Blob(['\ufeff'+rowsToCsv(rows)],{type:'text/csv;charset=utf-8'}), csvName('issues'));
  toast('Issues exported ('+(rows.length-1)+' rows)','success');
}

function wireShell(){
  /* left sidebar: toggle (menu bar), resize, navigation */
  const sb=document.getElementById('navSidebar');
  const toggle=document.getElementById('sbToggle');
  if(toggle&&sb) toggle.onclick=()=>{
    const col=sb.classList.toggle('collapsed');
    toggle.setAttribute('aria-expanded',String(!col));
    /* I-119: a resizer-set inline width overrides the .collapsed{width:0} rule (inline style
       beats the class), so the bar stayed open after a resize. Park the inline width while
       collapsed and restore it on reopen, then re-sync the split tables to the new column. */
    if(col){ sb.dataset.w=sb.style.width||''; sb.style.width=''; }
    else if(sb.dataset.w){ sb.style.width=sb.dataset.w; }
    if(typeof syncAllSplits==='function') safeCall(()=>syncAllSplits(),'toggle');
  };
  /* 3.4.1 / 3.2: on a narrow viewport the sidebar starts collapsed (the toggle still opens it),
     so navigation stays reachable at every width without consuming the content column. */
  if(sb && toggle && window.innerWidth<=820){
    sb.classList.add('collapsed');
    toggle.setAttribute('aria-expanded','false');
  }
  const rz=document.getElementById('sbResize');
  if(rz&&sb){
    let startX=0,startW=160,drag=false;
    rz.addEventListener('mousedown',e=>{ drag=true; startX=e.clientX; startW=sb.getBoundingClientRect().width; e.preventDefault(); });
    window.addEventListener('mousemove',e=>{
      if(!drag) return;
      const w=Math.min(320,Math.max(140,startW+(e.clientX-startX)));
      sb.style.width=w+'px';
    });
    window.addEventListener('mouseup',()=>{
      if(!drag) return; drag=false;
      if(sb.classList.contains('collapsed')) return; /* I-119: never park a width on a collapsed bar */
      try{ localStorage.setItem('ppp-sidebar-w',String(Math.round(sb.getBoundingClientRect().width))); }catch(e){}
    });
    try{ const w=parseInt(localStorage.getItem('ppp-sidebar-w'),10); if(w>=140&&w<=320) sb.style.width=w+'px'; }catch(e){}
  }
  const pageName=document.getElementById('pageName');
  const PAGE_LABELS={overview:'Overview',schedule:'PO Schedule',overdue:'Overdue',quality:'Data Quality',reference:'Reference'};
  const dashBody=document.getElementById('dashBody');
  function setPage(p){
    const v=PAGE_LABELS[p]?p:'overview';
    if(dashBody) dashBody.setAttribute('data-page',v);
    document.querySelectorAll('.sb-item[data-page]').forEach(b=>b.classList.toggle('active', b.getAttribute('data-page')===v));
    if(pageName) pageName.textContent=PAGE_LABELS[v];
    try{ localStorage.setItem('ppp-page',v); }catch(e){}
    runLayoutUpdate('Split-table page change',syncAllSplits);
  }
  document.querySelectorAll('.sb-item[data-page]').forEach(btn=>{
    btn.onclick=()=>setPage(btn.getAttribute('data-page'));
  });
  let savedPage='overview'; try{ savedPage=localStorage.getItem('ppp-page')||'overview'; }catch(e){}
  setPage(savedPage);
  initTips();
  assignCrosshairIds();
  bindTableCrosshair();
  const settingsBtn=document.getElementById('settingsBtn');
  if(settingsBtn) settingsBtn.onclick=()=>{ const m=ensureSettingsModal(); syncThemeOpts(); m.hidden=false; };
  const helpBtn=document.getElementById('helpBtn');
  if(helpBtn) helpBtn.onclick=()=>openHelp('general');

  /* menu bar: export, search, warnings */
  /* I-119: the menu-bar Load action (§3.1 highlighted primary) returns to the welcome so a new
     workbook can replace the loaded session. The welcome module owns its own state reset. */
  const loadBtn=document.getElementById('loadBtn');
  if(loadBtn) loadBtn.onclick=()=>{ if(typeof window.__pppReopenWelcome==='function') window.__pppReopenWelcome(); };
  const exportBtn=document.getElementById('exportBtn');
  const exportMenu=document.getElementById('exportMenu');
  if(exportBtn&&exportMenu) exportBtn.onclick=e=>{
    e.stopPropagation();
    const open=exportMenu.classList.toggle('open');
    exportBtn.setAttribute('aria-expanded',String(open));
  };
  document.querySelectorAll('#exportMenu [data-export]').forEach(b=>b.onclick=()=>{
    exportMenu.classList.remove('open'); exportBtn.setAttribute('aria-expanded','false');
    const kind=b.getAttribute('data-export');
    if(kind==='xlsx') exportWorkbook(); else if(kind==='val') exportValidationCsv(); else exportLookCsv();
  });
  const searchBtn=document.getElementById('searchBtn');
  const searchPop=document.getElementById('searchPop');
  const searchInput=document.getElementById('searchInput');
  const searchCol=document.getElementById('searchCol');
  if(searchCol){
    try{ const v=localStorage.getItem('ppp-search-field'); if(v) STATE.searchField=v; }catch(e){}
    const opts=searchCol.options;
    if(opts && opts.length){
      if(![...opts].some(o=>o.value===STATE.searchField)) STATE.searchField='all';
      searchCol.value=STATE.searchField;
    } else if(!searchCol.options){ STATE.searchField=STATE.searchField||'all'; }
    searchCol.addEventListener('change',()=>{
      STATE.searchField=searchCol.value;
      try{ localStorage.setItem('ppp-search-field',STATE.searchField); }catch(e){}
      render();
    });
  }
  if(searchBtn&&searchPop) searchBtn.onclick=e=>{
    e.stopPropagation();
    const open=searchPop.classList.toggle('open');
    searchBtn.setAttribute('aria-expanded',String(open));
    if(open&&searchInput) searchInput.focus();
  };
  const searchGo=document.getElementById('searchGo');
  if(searchGo&&searchInput){
    searchGo.onclick=()=>{ STATE.search=searchInput.value; render(); searchInput.focus(); };
  }
  if(searchInput){
    let timer=null;
    searchInput.value=STATE.search||'';
    searchInput.addEventListener('input',()=>{
      clearTimeout(timer);
      timer=setTimeout(()=>{ STATE.search=searchInput.value; render(); },120);
    });
    searchInput.addEventListener('keydown',e=>{
    if(e.key==='Enter'){ e.preventDefault(); STATE.search=searchInput.value; render(); return; }
    if(e.key==='Escape'){ searchPop.classList.remove('open'); searchBtn.setAttribute('aria-expanded','false'); }
  });
  }
  const warnBtn=document.getElementById('warnBtn');
  if(warnBtn) warnBtn.onclick=()=>{
    STATE.ui.warnHidden=!STATE.ui.warnHidden;
    const b=document.getElementById('errBanner'); if(b) b.classList.toggle('hidden',!!STATE.ui.warnHidden);
    warnBtn.setAttribute('aria-pressed',String(!STATE.ui.warnHidden));
  };
  /* one document click closes the popovers */
  document.addEventListener('click',e=>{
    [['exportMenu','exportBtn'],['searchPop','searchBtn']].forEach(([mid,bid])=>{
      const m=document.getElementById(mid), b=document.getElementById(bid);
      if(!m||!b) return;
      if(!m.contains(e.target) && !b.contains(e.target)){
        m.classList.remove('open'); b.setAttribute('aria-expanded','false');
      }
    });
  });

  /* clear a hidden warning area when new warning content arrives */
  STATE.ui.warnHidden=false;
}

/* S6 - all DOM wiring runs once, from boot(). Importing this module in Node has no DOM side effect. */
export function boot(){
wirePoBars();
document.getElementById('tfBtn').addEventListener('click',e=>{
  e.stopPropagation();
  const panel=document.getElementById('tfPanel');
  const open=panel.classList.toggle('open');
  document.getElementById('tfBtn').setAttribute('aria-expanded', open);
});
document.addEventListener('click',e=>{
  if(!document.getElementById('tfWrap').contains(e.target)){
    document.getElementById('tfPanel').classList.remove('open');
    document.getElementById('tfBtn').setAttribute('aria-expanded','false');
  }
});
document.addEventListener('keydown',e=>{
  const panel=document.getElementById('tfPanel');
  if(e.key!=='Escape'||!panel.classList.contains('open')) return;
  panel.classList.remove('open');
  const trigger=document.getElementById('tfBtn');
  trigger.setAttribute('aria-expanded','false');
  trigger.focus();
});
document.getElementById('ovlList').addEventListener('click', e=>{
  const btn=e.target.closest('.drill-btn');
  if(btn){ const row=btn.closest('.expandable'); if(row) toggleOvlDetail(row); return; }
  const row=e.target.closest('.expandable'); if(row) toggleOvlDetail(row);
});
document.getElementById('ovlList').addEventListener('keydown', e=>{
  if(e.key!=='Enter' && e.key!==' ') return;
  const row=e.target.closest('.expandable'); if(!row) return;
  e.preventDefault(); toggleOvlDetail(row);
});
document.getElementById('dash').addEventListener('click',e=>{
  const hbtn=e.target.closest('[data-help]');
  if(hbtn){ openHelp(hbtn.getAttribute('data-help')); return; }
  const cbtn=e.target.closest('[data-collapse-panel]');
  if(cbtn){
    const sec=cbtn.closest('.card'); if(!sec) return;
    const col=!sec.classList.contains('collapsed');
    STATE.ui.collapsed[sec.id]=col;
    try{ localStorage.setItem('ppp-pc-'+sec.id, col?'1':'0'); }catch(err){}
    sec.classList.toggle('collapsed',col);
    cbtn.textContent=col?'+':'−';
    cbtn.setAttribute('aria-expanded',String(!col));
    return;
  }
  const seg=e.target.closest('.seg');
  if(seg){ const btn=e.target.closest('button'); if(btn){ const key=seg.getAttribute('data-key'), t=btn.getAttribute('data-t');
    /* I-121: the S-curve preset chips are a .seg group without data-key — the period handler
       owns them, so a null key must not reach setPref. */
    if(!key) return;
    if(key==='interactive'||key.indexOf('inter-')===0){ setPref(key,t); render(); }
    else if(key==='look'){ setPref(key,t); render(); }  /* horizon change re-derives and repaints */
    else if(key==='ovlStage'){ setPref(key,t); render(); }  /* stage change re-derives and repaints */
    else { setPref(key,t); } } return; }
  /* I-71: both text actions are now .btn-secondary, so the class no longer discriminates them —
     data-act is the behaviour hook and .btn-secondary is purely the shared A3 presentation class. */
  const copy=e.target.closest('[data-act="copy"]'), dl=e.target.closest('[data-act="dl"]');
  if(copy){ const id=copy.getAttribute('data-svg'); copyChart(id,(document.getElementById('projTitle').textContent||'chart')+' '+(id||'chart')); }
  if(dl){ const id=dl.getAttribute('data-svg'); const el=document.getElementById(id); if(el){ chartToCanvas(el).then(c=>{ downloadBlob(c.toDataURL('image/png'), (document.getElementById('projTitle').textContent||'chart')+' '+(id||'chart')+'.png'); toast('Downloaded PNG','success'); }).catch(err=>toast('Export failed: '+err.message,'error')); } else { toast('Nothing to export','warning'); } }
});
function exportRuleCsv(){
  const iss=STATE.view&&STATE.view.issues;
  const rows=ruleCsvRows(iss&&iss.refs, iss&&iss.data);
  if(!rows.length){ toast('Nothing to export','warning'); return; }
  downloadBlob(new Blob(['\ufeff'+rowsToCsv(rows)],{type:'text/csv;charset=utf-8'}), csvName('rules'));
  toast('Rules exported ('+(rows.length-1)+' rows)','success');
}
function exportOverdueCsv(){
  const ov=STATE.view&&STATE.view.panels.overdue;
  const rows=overdueCsvRows(ov);
  if(!rows.length){ toast('Nothing to export','warning'); return; }
  downloadBlob(new Blob(['\ufeff'+rowsToCsv(rows)],{type:'text/csv;charset=utf-8'}), csvName('overdue'));
  toast('Overdue list exported ('+ov.rows.length+' rows)','success');
}
function exportBenchCsv(){
  const rows=benchCsvRows();
  downloadBlob(new Blob(['\ufeff'+rowsToCsv(rows)],{type:'text/csv;charset=utf-8'}), csvName('benchmark'));
  toast('Benchmark list exported ('+(rows.length-1)+' rows)','success');
}
/* §7.8 — CSV export of the look-ahead list: same UTF-8 BOM rule as the validation report, and
   the exported rows are exactly the rows on screen (same filter, same sort, same horizon). */
const lookExp=document.getElementById('lookExport'); if(lookExp) lookExp.addEventListener('click', exportLookCsv);
const vExp=document.getElementById('vExport'); if(vExp) vExp.addEventListener('click', exportValidationCsv);
const vrefExp=document.getElementById('vrefExport'); if(vrefExp) vrefExp.addEventListener('click', exportRuleCsv);
const ovlExp=document.getElementById('ovlExport'); if(ovlExp) ovlExp.addEventListener('click', exportOverdueCsv);
const benchExp=document.getElementById('benchExport'); if(benchExp) benchExp.addEventListener('click', exportBenchCsv);
const repaintValidation=()=>{ if(!STATE.view) return; safeCall(()=>renderValidation(STATE.view, STATE.model), 'vcard'); syncAllSplits(); };
const vCols=document.getElementById('vCols');
if(vCols) vCols.addEventListener('click', ()=>{
  const cols=STATE.ui.valCols;
  const compact=cols.value||cols.message;   // full → compact (hide Value + Message) → full
  cols.value=!compact; cols.message=!compact;
  vCols.setAttribute('aria-pressed', String(compact));
  repaintValidation();
});
const vrefCols=document.getElementById('vrefCols');
if(vrefCols) vrefCols.addEventListener('click', ()=>{
  const cols=STATE.ui.ruleCols;
  const compact=cols.group||cols.description;
  cols.group=!compact; cols.description=!compact;
  vrefCols.setAttribute('aria-pressed', String(compact));
  repaintValidation();
});
const vCode=document.getElementById('vCodeFilter');
if(vCode) vCode.addEventListener('change', ()=>{
  STATE.ui.valCode=vCode.value||'';
  STATE.ui.valPage=1;
  repaintValidation();
});
const vPager=document.getElementById('vPager');
if(vPager){
  vPager.addEventListener('click', e=>{
    const id=e.target&&e.target.id;
    if(id!=='vPrev'&&id!=='vNext') return;
    const iss=STATE.view&&STATE.view.issues; if(!iss) return;
    const rows=shownValidationIssues(iss,STATE.ui.valCode);
    const pages=Math.max(1,Math.ceil(rows.length/200));
    STATE.ui.valPage=Math.min(pages,Math.max(1,(STATE.ui.valPage||1)+(id==='vNext'?1:-1)));
    repaintValidation();
  });
  vPager.addEventListener('change', e=>{
    if(!e.target||e.target.id!=='vPage') return;
    STATE.ui.valPage=Math.max(1,parseInt(e.target.value,10)||1);
    repaintValidation();
  });
}
const _cpy=document.getElementById('cpyYear'); if(_cpy) _cpy.textContent=new Date().getFullYear();
wireShell();
(function(){
  const win=document.getElementById('poWin'); if(!win) return;
  /* Dual-handle inputs (data-c1period, spec §4.2 rev 1.66, I-122/I-129).
     I-134 — §4.2 drag-and-repaint: `input` updates ONLY the track visuals (fill, tick states,
     period text, both aria-valuetext values, chip states); the `change` event performs the ONE
     full repaint. A crossing handle pushes the other, never inverting the range. */
  const wf=win.querySelector('[data-c1period="from"]'), wt=win.querySelector('[data-c1period="to"]');
  const clearPreset=()=>{ delete STATE.prefs.chartType.poPreset; try{ localStorage.removeItem(prefKey('poPreset')); }catch(e){} };
  const trackOnly=P=>{
    paintTimeBar(P);
    const msg=document.getElementById('poWinMsg');
    if(msg) msg.textContent=mLabel(P.months[STATE.poWin.from])+' – '+mLabel(P.months[STATE.poWin.to]);
    const f=win.querySelector('[data-c1period="from"]'), t=win.querySelector('[data-c1period="to"]');
    if(f) f.setAttribute('aria-valuetext', mLabel(P.months[STATE.poWin.from]));
    if(t) t.setAttribute('aria-valuetext', mLabel(P.months[STATE.poWin.to]));
  };
  const onFrom=()=>{
    if(!STATE.view||!STATE.view.panels.po) return;
    STATE.poWin.from=Math.min(+wf.value, STATE.poWin.to);
    wf.value=STATE.poWin.from;
    clearPreset(); syncPresetChips(STATE.view.panels.po);
    trackOnly(STATE.view.panels.po);
  };
  const onTo=()=>{
    if(!STATE.view||!STATE.view.panels.po) return;
    STATE.poWin.to=Math.max(+wt.value, STATE.poWin.from);
    wt.value=STATE.poWin.to;
    clearPreset(); syncPresetChips(STATE.view.panels.po);
    trackOnly(STATE.view.panels.po);
  };
  if(wf){ wf.addEventListener('input',onFrom); wf.addEventListener('change',()=>{ if(STATE.view&&STATE.view.panels.po) drawPPSCurve(); }); }
  if(wt){ wt.addEventListener('input',onTo); wt.addEventListener('change',()=>{ if(STATE.view&&STATE.view.panels.po) drawPPSCurve(); }); }
  /* Preset chips (spec §4.2 rev 1.67, I-123) — stored as ONE preset name in view state. */
  win.addEventListener('click',e=>{
    const btn=e.target.closest('[data-c1preset]'); if(!btn) return;
    const P=STATE.view&&STATE.view.panels.po; if(!P) return;
    const name=btn.getAttribute('data-c1preset');
    applyC1Preset(P,name);
    STATE.prefs.chartType.poPreset=name;
    try{ localStorage.setItem(prefKey('poPreset'),name); }catch(err){}
    const wf2=win.querySelector('[data-c1period="from"]'), wt2=win.querySelector('[data-c1period="to"]');
    if(wf2){ wf2.value=STATE.poWin.from; wf2.setAttribute('aria-valuetext', mLabel(P.months[STATE.poWin.from])); }
    if(wt2){ wt2.value=STATE.poWin.to; wt2.setAttribute('aria-valuetext', mLabel(P.months[STATE.poWin.to])); }
    drawPPSCurve();
    syncPresetChips(P);
  });
})();
// I-103 — CommonWelcome adoption. applyTheme/getTheme (PPP's own theme persistence) run first so the
// welcome page itself paints in the saved theme, matching MDL's applyShellPrefs()-before-render fix (T1).
applyTheme(getTheme());
applyFontScale();
if (WELCOME_CONFIG.themePicker) WELCOME_CONFIG.themePicker.current = document.documentElement.getAttribute('data-theme') || 'light';
const welcomeRoot = document.getElementById('welcome');
if (welcomeRoot) {
  const welcomeHandlers = {
    inspect: inspectFile,
    load: loadFile,
    onHelp: () => openHelp('welcome'),
    onThemeChange: key => { try{ localStorage.setItem('ppp-theme', key); }catch(e){} applyTheme(key); },
    onStatus: (level, message) => {
      if (level === 'error') console.error(message);
      else if (level === 'warning') console.warn(message);
    },
  };
  let welcome = CommonWelcome.render(welcomeRoot, WELCOME_CONFIG, welcomeHandlers);
  // Expose for harness-layout Tier 3 and Tier 7 injection (§3.8.5) — never called in normal browser use.
  if (typeof window !== 'undefined') window._loadFile = f => welcome.accept([f]);
  /* I-119: menu-bar Load Workbook — destroy the finished welcome, render a fresh one and reveal
     the overlay, so a new workbook can replace the loaded session through the normal §3.7 path. */
  if (typeof window !== 'undefined') window.__pppReopenWelcome = () => {
    try { welcome.destroy(); } catch(e){}
    welcome = CommonWelcome.render(welcomeRoot, WELCOME_CONFIG, welcomeHandlers);
    if (typeof window !== 'undefined') window._loadFile = f => welcome.accept([f]);
    /* I-120: the reload state shows ONLY the welcome (§3.7). The whole shell lives inside #dash —
       menu bar, warning area, content and status bar — so hiding #dash removes all of them until
       the next buildDashboard reveals it again. Any open notice banner is closed first. */
    const dashEl=document.getElementById('dash'); if(dashEl) dashEl.style.display='none';
    const eb=document.getElementById('errBanner'); if(eb) closeBanner(eb);
    const t=document.getElementById('toast'); if(t) t.classList.remove('show');
    welcomeRoot.style.display = 'flex';
  };
}
}


