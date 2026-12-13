// Revision 1.0 | 2026-12-12 | Codex | Record T6.10 offline response times across repeated workbook loads.
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { performance } from 'node:perf_hooks';
import { cpus, totalmem } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const here=dirname(fileURLToPath(import.meta.url));
const project=resolve(here,'../..');
const playwright=resolve(project,'../harness-layout/node_modules/playwright');
const { chromium }=await import(pathToFileURL(resolve(playwright,'index.mjs')).href);
const dashboard=resolve(project,'Procurement-Dashboard.html');
const workbook=resolve(here,'PPP-Mock-Performance-Register-2000.xlsx');
const limitsMs={load:4000,categoryFilter:250,search:250,schedule:350,csv:1000,xlsx:2000};
const samples=[];
const errors=[];
const browser=await chromium.launch();

async function elapsed(action){
  const start=performance.now();
  await action();
  return Math.round(performance.now()-start);
}

function percentile(values,rank){
  return [...values].sort((a,b)=>a-b)[Math.ceil(values.length*rank)-1];
}

try{
  const context=await browser.newContext({offline:true,viewport:{width:1280,height:900}});
  const page=await context.newPage();
  page.setDefaultTimeout(12000);
  page.on('pageerror',error=>errors.push(error.message));
  await page.clock.setFixedTime(new Date('2026-12-12T12:00:00+08:00'));
  await page.goto(pathToFileURL(dashboard).href);

  const waitForKpi=count=>page.waitForFunction(value=>
    document.querySelector('#kpis .kpi .v')?.textContent===String(value),count);
  const nav=route=>page.locator('button[data-page="'+route+'"]').click();
  const download=async selector=>{
    const [file]=await Promise.all([page.waitForEvent('download'),page.locator(selector).click()]);
    assert.equal(await file.failure(),null);
    await file.delete();
  };
  for(let trial=1;trial<=20;trial++){
    if(trial>1){
      await nav('overview');
      await page.locator('#loadBtn').click();
      await page.locator('.cw-screen:not([hidden])').waitFor({state:'visible'});
    }
    const result={trial};
    result.load=await elapsed(async()=>{
      await page.setInputFiles('.cw-input',workbook);
      await page.waitForSelector('#dash:not([hidden])',{state:'visible'});
      await waitForKpi(2000);
    });
    await page.locator('#tfBtn').click();
    const firstCategory=page.locator('.tf-cat').first();
    result.categoryFilter=await elapsed(async()=>{
      await firstCategory.uncheck();
      await waitForKpi(1750);
    });
    await firstCategory.check();
    await waitForKpi(2000);
    await page.keyboard.press('Escape');
    await page.locator('#searchBtn').click();
    await page.locator('#searchInput').fill('MOCK-MR-01000');
    result.search=await elapsed(async()=>{
      await page.locator('#searchGo').click();
      await waitForKpi(1);
    });
    await page.locator('#searchInput').fill('');
    await page.locator('#searchGo').click();
    await waitForKpi(2000);
    await page.keyboard.press('Escape');
    result.schedule=await elapsed(async()=>{
      await nav('schedule');
      await page.locator('#svg-po').waitFor({state:'visible'});
    });
    result.csv=await elapsed(()=>download('#lookExport'));
    await page.locator('#exportBtn').click();
    result.xlsx=await elapsed(()=>download('#exportMenu [data-export="xlsx"]'));
    samples.push(result);
  }
  const summary=Object.fromEntries(Object.entries(limitsMs).map(([key,limit])=>{
    const values=samples.map(sample=>sample[key]);
    const p95=percentile(values,.95);
    return [key,{limit,min:Math.min(...values),max:Math.max(...values),p50:percentile(values,.5),p95,pass:p95<=limit}];
  }));
  const digest=async path=>createHash('sha256').update(await readFile(path)).digest('hex');
  const result={
    revision:'1.0',author:'Codex',date:'2026-12-12',
    method:'20 samples in one offline Chromium context. Sample 1 starts at launch and samples 2–20 use Load Workbook. Nearest-rank p95.',
    measuredAt:new Date().toISOString(),cpu:cpus()[0].model,logicalCpus:cpus().length,memoryBytes:totalmem(),
    chromium:browser.version(),node:process.version,viewport:'1280 × 900',
    dashboardSha256:await digest(dashboard),workbookSha256:await digest(workbook),errors,summary,samples,
  };
  await writeFile(resolve(here,'benchmark-results.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({summary,errors},null,2));
  assert.equal(errors.length,0);
  assert.ok(Object.values(summary).every(metric=>metric.pass));
} finally {
  await browser.close();
}
