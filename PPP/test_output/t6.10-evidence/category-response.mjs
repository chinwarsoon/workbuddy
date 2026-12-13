// Revision 1.0 | 2026-12-12 | Codex | Measure category response from the browser change event to paint.
import { writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const here=dirname(fileURLToPath(import.meta.url));
const ppp=resolve(here,'../..');
const { chromium }=await import(pathToFileURL(resolve(ppp,'../harness-layout/node_modules/playwright/index.mjs')).href);
const browser=await chromium.launch();
const samples=[];
try{
  const page=await browser.newPage({offline:true,viewport:{width:1280,height:900}});
  await page.clock.setFixedTime(new Date('2026-12-12T12:00:00+08:00'));
  await page.goto(pathToFileURL(resolve(ppp,'Procurement-Dashboard.html')).href);
  const workbook=resolve(here,'PPP-Mock-Performance-Register-2000.xlsx');
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  for(let load=1;load<=5;load++){
    if(load>1) await page.locator('#loadBtn').click();
    await page.setInputFiles('.cw-input',workbook);
    await page.waitForSelector('#dash:not([hidden])',{state:'visible'});
    await page.locator('#tfBtn').click();
    await page.locator('.tf-cat').first().waitFor({state:'visible'});
    await page.waitForTimeout(250);
    for(let index=0;index<4;index++){
      await page.evaluate(()=>{
        window.categorySample=null;
        document.addEventListener('change',event=>{
          if(!event.target.matches('.tf-cat')) return;
          const started=performance.now();
          requestAnimationFrame(()=>requestAnimationFrame(()=>{
            window.categorySample={elapsed:Math.round(performance.now()-started),
              total:Number(document.querySelector('#kpis .kpi .v').textContent)};
          }));
        },{capture:true,once:true});
      });
      const box=await page.locator('.tf-cat').first().boundingBox();
      await page.mouse.click(box.x+box.width/2,box.y+box.height/2);
      await page.waitForFunction(()=>window.categorySample!==null);
      const measured=await page.evaluate(()=>window.categorySample);
      assert.equal(measured.total,index%2?2000:1750);
      if(index%2===0) samples.push({load,kind:'narrow',ms:measured.elapsed});
      else samples.push({load,kind:'restore',ms:measured.elapsed});
    }
    await page.keyboard.press('Escape');
  }
  const values=samples.map(sample=>sample.ms).sort((a,b)=>a-b);
  const p95=values[Math.ceil(.95*values.length)-1];
  const data={revision:'1.0',date:'2026-12-12',author:'Codex',limitMs:250,p95,pass:p95<=250,errors,samples};
  await writeFile(resolve(here,'category-response-results.json'),JSON.stringify(data,null,2)+'\n');
  console.log(JSON.stringify({p95,min:values[0],max:values.at(-1),errors,samples},null,2));
  assert.equal(errors.length,0);
}finally{
  await browser.close();
}
