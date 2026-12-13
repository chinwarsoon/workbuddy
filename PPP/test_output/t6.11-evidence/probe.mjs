// Revision 1.0 | 2026-12-12 | Codex | Audit offline operation and persisted browser storage.
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';

const here=dirname(fileURLToPath(import.meta.url));
const ppp=resolve(here,'../..');
const { chromium }=await import(pathToFileURL(resolve(ppp,'../harness-layout/node_modules/playwright/index.mjs')).href);
const { parseXlsx }=await import(pathToFileURL(resolve(ppp,'src/xlsx-reader.mjs')).href);
const html=resolve(ppp,'Procurement-Dashboard.html');
const url=pathToFileURL(html).href;
const fixture=resolve(ppp,'test_output/t6.10-evidence/PPP-Mock-Performance-Register-2000.xlsx');
const workbook=await readFile(fixture);
const profile=await mkdtemp(resolve(tmpdir(),'ppp-t611-profile.'));
const fingerprint='T611-Privacy-Probe.xlsx';
const packageId='MOCK-MR-01000';
const options={headless:true,viewport:{width:1280,height:900},serviceWorkers:'allow'};
const result={revision:'1.0',date:'2026-12-12',author:'Codex',method:'Offline file URL with an isolated Chromium profile, reopened in a new browser process.',
  dashboardSha256:createHash('sha256').update(await readFile(html)).digest('hex'),
  workbookSha256:createHash('sha256').update(workbook).digest('hex'),network:[],pageErrors:[]};
let context;

function track(page,label){
  page.on('request',request=>{
    if(/^(?:https?|wss?):/i.test(request.url())) result.network.push({label,type:request.resourceType(),url:request.url()});
  });
  page.on('websocket',socket=>result.network.push({label,type:'websocket',url:socket.url()}));
  page.on('pageerror',error=>result.pageErrors.push({label,message:error.message}));
}

async function snapshot(page){
  const store=await page.evaluate(async()=>{
    const list=storage=>Object.fromEntries(Object.keys(storage).sort().map(key=>[key,storage.getItem(key)]));
    const registrations=async()=>{
      if(!navigator.serviceWorker) return {count:null,access:'unavailable'};
      try { return {count:(await navigator.serviceWorker.getRegistrations()).length,access:'available'}; }
      catch(error){ return {count:null,access:error.name}; }
    };
    return {
      online:navigator.onLine,
      localStorage:list(localStorage),
      sessionStorage:list(sessionStorage),
      indexedDb:typeof indexedDB?.databases==='function' ? (await indexedDB.databases()).map(db=>db.name) : null,
      cacheStorage:typeof caches!=='undefined' ? await caches.keys() : null,
      serviceWorkers:await registrations(),
      remotePerformanceEntries:performance.getEntriesByType('resource').map(item=>item.name).filter(url=>/^https?:/i.test(url)),
      dashboardVisible:getComputedStyle(document.getElementById('dash')).display!=='none',
      welcomeVisible:[...document.querySelectorAll('.cw-screen')].some(el=>el.getClientRects().length>0),
    };
  });
  return {...store,browserWorkerCount:context.serviceWorkers().length,cookies:(await context.cookies()).map(cookie=>cookie.name)};
}

async function download(page,selector){
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator(selector).click()]);
  assert.equal(await download.failure(),null);
  const bytes=await readFile(await download.path());
  const name=download.suggestedFilename();
  await download.delete();
  return {name,bytes};
}

try{
  context=await chromium.launchPersistentContext(profile,options);
  await context.setOffline(true);
  const page=context.pages()[0] ?? await context.newPage();
  track(page,'initial');
  await page.clock.setFixedTime(new Date('2026-12-12T12:00:00+08:00'));
  await page.goto(url);
  result.before=await snapshot(page);
  await page.locator('.cw-theme-btn').click();
  await page.locator('.cw-theme-menu [data-theme-key="ocean"]').click();
  await page.locator('.cw-input').setInputFiles({name:fingerprint,mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',buffer:workbook});
  await page.waitForSelector('#dash:not([hidden])');
  const kpi=page.locator('#kpis .kpi .v').first();
  assert.equal(await kpi.innerText(),'2000');
  await page.locator('#tfBtn').click();
  await page.locator('.tf-cat').first().uncheck();
  assert.equal(await kpi.innerText(),'1750');
  await page.keyboard.press('Escape');
  await page.locator('#searchBtn').click();
  await page.locator('#searchCol').selectOption('packageNo');
  await page.locator('#searchInput').fill(packageId);
  await page.locator('#searchGo').click();
  const found=await kpi.innerText();
  assert.equal(found,'1');
  await page.locator('#searchInput').fill('');
  await page.locator('#searchGo').click();
  assert.equal(await kpi.innerText(),'1750');
  await page.keyboard.press('Escape');
  await page.locator('.sb-item[data-page="schedule"]').click();
  const csv=await download(page,'#lookExport');
  assert.equal(csv.bytes.subarray(0,3).toString('hex'),'efbbbf');
  assert.match(csv.bytes.toString('utf8'),/Mock /);
  await page.locator('#exportBtn').click();
  const xlsx=await download(page,'#exportMenu [data-export="xlsx"]');
  const exported=await parseXlsx(xlsx.bytes.buffer.slice(xlsx.bytes.byteOffset,xlsx.bytes.byteOffset+xlsx.bytes.byteLength));
  const lookRows=(exported['PO Look-Ahead']||[]).length-1;
  assert.ok(lookRows>0);
  assert.equal(csv.bytes.toString('utf8').trim().split('\r\n').length-1,lookRows);
  result.behavior={allPackages:2000,categoryFiltered:1750,searchResult:found,
    exports:[{name:csv.name,rows:lookRows},{name:xlsx.name,sheets:Object.keys(exported),lookRows}]};
  result.loaded=await snapshot(page);
  await context.close();

  context=await chromium.launchPersistentContext(profile,options);
  await context.setOffline(true);
  const reopened=context.pages()[0] ?? await context.newPage();
  track(reopened,'reopened');
  await reopened.goto(url);
  result.reopened=await snapshot(reopened);
  const allowedPreferences=new Set(['ppp-theme','ppp-search-column','ppp-search-field','ppp-page']);
  for(const sample of [result.before,result.loaded,result.reopened]){
    assert.equal(sample.online,false);
    assert.equal(sample.remotePerformanceEntries.length,0);
    for(const entry of Object.keys(sample.localStorage)) assert.ok(allowedPreferences.has(entry),'Unexpected localStorage key '+entry);
    assert.deepEqual(sample.sessionStorage,{});
    for(const store of [sample.indexedDb,sample.cacheStorage,sample.cookies]){
      if(store!==null) assert.equal(store.length,0);
    }
    assert.ok(sample.serviceWorkers.count===null||sample.serviceWorkers.count===0);
    assert.equal(sample.browserWorkerCount,0);
    assert.doesNotMatch(JSON.stringify(sample),/T611-Privacy-Probe|MOCK-MR-|Mock EPC Procurement/);
  }
  assert.equal(result.loaded.welcomeVisible,false);
  assert.equal(result.reopened.welcomeVisible,true);
  assert.equal(result.reopened.dashboardVisible,false);
  assert.equal(result.reopened.localStorage['ppp-theme'],'ocean');
  assert.equal(result.network.length,0);
  assert.equal(result.pageErrors.length,0);
  result.chromium=context.browser()?.version()??'persistent Chromium';
  await writeFile(resolve(here,'results.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result,null,2));
}finally{
  if(context) await context.close();
  await rm(profile,{force:true,recursive:true});
}
