// Revision 1.0 | 2026-12-12 | Codex | T6.9 source and standalone regression reproductions.
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const root=resolve(process.argv[2]);
const load=name=>import(pathToFileURL(resolve(root,'PPP/src',name)).href);
const source={...await load('xlsx-reader.mjs'),...await load('pipeline.mjs'),...await load('render.mjs')};
const html=await fs.readFile(resolve(root,'PPP/Procurement-Dashboard.html'),'utf8');
const script=html.match(/<script>([\s\S]*)<\/script>/)[1];
const end=script.lastIndexOf('})();');
const entry=script.lastIndexOf('boot();',end);
const ctx=vm.createContext({Date,document:{readyState:'loading',addEventListener(){}}, console, TextDecoder, TextEncoder, DecompressionStream});
vm.runInContext(script.slice(0,entry)+script.slice(entry+7,end)+'globalThis.audit={parseXlsx,buildModel,validate,deriveView,validationCsvRows,fmt};'+script.slice(end),ctx);
const buffer=async file=>{const b=await fs.readFile(file);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength);};
const workbook=await buffer(resolve(root,'PPP/TWRP C3B2 - Procurement Package Plan.xlsx'));
const textWorkbook=await buffer(new URL('./inline-text.xlsx',import.meta.url));
const state=(report,cats=null)=>({report,filter:{cats},search:'',chartView:{packages:'status',data:'dqByRule'},prefs:{chartType:{},poBars:true},poWin:{from:0,to:0,_n:0}});
const cutoff=new Date(); cutoff.setDate(cutoff.getDate()-10);
const next=new Date(); next.setDate(next.getDate()+2);
const results={};
for(const [name,api] of [['source',source],['standalone',ctx.audit]]){
 const wb=await api.parseXlsx(workbook);
 const clean=api.buildModel(wb,'audit.xlsx');
 const result={};
 result.baseline={packages:clean.model.packages.length,issued:api.deriveView(clean.model,state(api.validate(clean.model.packages,clean.vctx))).kpis.find(k=>k.l==='PO Issued')?.v};
 const fieldIndex=label=>[...wb.Code.find(r=>r[0]===label)[1].split('-').at(-1)].reduce((n,c)=>n*26+c.charCodeAt(0)-64,0)-1;
 const packageIndex=clean.model.packages.findIndex(pkg=>!pkg.poActual);
 const row=clean.model.packages[packageIndex]._row-1;
 wb.PPP[row][fieldIndex('PO Plan Date')]=next.toISOString().slice(0,10);
 wb.PPP[row][fieldIndex('PO Actual Date')]='2026-02-30';
 const edited=api.buildModel(wb,'audit.xlsx');
 const tested=edited.model.packages[packageIndex];
 const editedReport=api.validate(edited.model.packages,edited.vctx);
 const editedView=api.deriveView(edited.model,state(editedReport));
 result.impossibleDate={
  input:'2026-02-30', accepted:api.fmt(tested.poActual),
  dateError:editedReport.issues.some(x=>x.code==='V-03' && x.pkg===tested.id && x.field==='poActual'),
  issued:editedView.kpis.find(k=>k.l==='PO Issued')?.v,
  presentInLookAhead:editedView.panels.look.list.some(x=>x._row===tested._row)
 };
 const a={...tested,title:'Package in selected category',id:'T6.9-DUP',packageNo:'T6.9-DUP',itemCategory:'Selected',
   poPlan:next,poActual:undefined,poNo:undefined,_raw:{},_row:2};
 const b={...a,title:'Package outside selected category',itemCategory:'Other',poActual:cutoff,_row:3};
 const twins=[a,b];
 const twinReport=api.validate(twins,edited.vctx);
 const twinView=api.deriveView({...edited.model,packages:twins},state(twinReport,new Set(['Selected'])));
 result.duplicateFilter={selected:twinView.active.map(p=>[p.title,p._row]),
   warningRows:api.validationCsvRows({issues:twinView.issues.data.filter(i=>i.code==='V-26')}),
   duplicateWarning:twinView.issues.data.some(i=>i.code==='V-11')};
 const blankStages=Object.fromEntries(['mr','po','vd','fat','ros'].flatMap(stage=>['Plan','Actual','Forecast'].map(name=>[stage+name,undefined])));
 const make=(id,attrs)=>({...a,...blankStages,id,title:id,_raw:{},...attrs});
 const stages=[make('First',{mrPlan:cutoff}),make('Second',{poPlan:cutoff}),make('Third',{poPlan:cutoff})];
 const stageView=api.deriveView({...edited.model,packages:stages},state(null));
 result.defaultOverdue={counts:stageView.panels.overdue.counts,selected:stageView.panels.overdue.sel};
 const inline=await api.parseXlsx(textWorkbook);
 result.inlineText={sheetCell:inline.PPP[1][2],packageTitle:api.buildModel(inline,'inline-text.xlsx').model.packages[0].title};
 results[name]=result;
}
console.log(JSON.stringify(results,null,2));
