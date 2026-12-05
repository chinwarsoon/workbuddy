// xlsx-reader.mjs — zero-dependency .xlsx reader (ZIP + XML).
// Runs in Node (v18+) and modern browsers (DecompressionStream + Response are global).
// Reads: sharedStrings, workbook sheet map, and any worksheet as { rows:[ {A:val,...} ] , maxRow }.
// Dates are returned as Excel serial numbers; the pipeline converts them using the Code column-map "Date" type.

const EOCD = 0x06054b50;
const CDH  = 0x02014b50;
const LFH  = 0x04034b50;

export function colToNum(letters){ let n=0; for(const ch of letters.toUpperCase()) n=n*26+(ch.charCodeAt(0)-64); return n; }
export function numToCol(n){ let s=''; while(n>0){ const r=(n-1)%26; s=String.fromCharCode(65+r)+s; n=Math.floor((n-1)/26); } return s; }

async function inflateRaw(bytes){
  const ds = new DecompressionStream('deflate-raw');
  const w = ds.writable.getWriter();
  w.write(bytes); w.close();
  const buf = await new Response(ds.readable).arrayBuffer();
  return new Uint8Array(buf);
}

async function unzip(buf){
  const bytes = new Uint8Array(buf);
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  // locate End Of Central Directory — scan BACKWARD from the tail so the LAST
  // occurrence is found, as required by the ZIP spec (a comment or data earlier
  // in the file can contain the magic bytes; only the last match is the real EOCD).
  let eocd = -1;
  const min = Math.max(0, bytes.length - 65557);
  for(let i=bytes.length-22; i>=min; i--){
    if(dv.getUint32(i, true) === EOCD){ eocd = i; break; }
  }
  if(eocd < 0) throw new Error('Not a valid ZIP/XLSX (EOCD not found)');
  const cdOffset = dv.getUint32(eocd+16, true);
  const total = dv.getUint16(eocd+10, true);
  const files = {};
  let p = cdOffset;
  for(let i=0; i<total; i++){
    if(dv.getUint32(p, true) !== CDH) break;
    const method = dv.getUint16(p+10, true);
    const compSize = dv.getUint32(p+20, true);
    const nameLen = dv.getUint16(p+28, true);
    const extraLen = dv.getUint16(p+30, true);
    const commentLen = dv.getUint16(p+32, true);
    const lho = dv.getUint32(p+42, true);
    const next = p + 46 + nameLen + extraLen + commentLen;
    // The local file header must carry the LFH signature. If it doesn't, the
    // offset recorded in the central directory is bogus, and reading
    // nameLen/extraLen from it would silently slice the wrong bytes — skip
    // this entry rather than trusting it (and keep walking the directory).
    if(lho + 30 > bytes.length || dv.getUint32(lho, true) !== LFH){ p = next; continue; }
    const nameBytes = bytes.subarray(p+46, p+46+nameLen);
    const name = new TextDecoder().decode(nameBytes);
    // local header: nameLen/extraLen at +26/+28
    const lNameLen = dv.getUint16(lho+26, true);
    const lExtraLen = dv.getUint16(lho+28, true);
    const dataStart = lho + 30 + lNameLen + lExtraLen;
    let data = bytes.subarray(dataStart, dataStart + compSize);
    if(method === 8) data = await inflateRaw(data);
    files[name] = data;
    p = next;
  }
  return files;
}

function decodeUtf8(bytes){ return new TextDecoder().decode(bytes); }

// minimal attribute extractor for a single tag's attribute string
function attrs(str){
  const out = {};
  const re = /([\w:]+)\s*=\s*"([^"]*)"/g; let m;
  while((m = re.exec(str))) out[m[1]] = m[2];
  return out;
}

function unescXml(s){
  // XML entity decode — must run on every string extracted from raw XML text.
  // Without this, any cell value containing & < > ' " arrives as &amp; &lt; etc.
  return s.replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'");
}

function parseSharedStrings(xmlBytes){
  const xml = decodeUtf8(xmlBytes || new Uint8Array());
  const list = [];
  const siRe = /<si>([\s\S]*?)<\/si>/g; let m;
  while((m = siRe.exec(xml))){
    const inner = m[1];
    let text = '', t;
    const tRe = /<t[^>]*>([\s\S]*?)<\/t>/g;
    while((t = tRe.exec(inner))) text += unescXml(t[1]);
    list.push(text);
  }
  return list;
}

function parseWorkbook(xmlBytes){
  const xml = decodeUtf8(xmlBytes || new Uint8Array());
  const sheets = {}; // name -> rId
  const sRe = /<sheet\b([^>]*)>/g; let m;
  while((m = sRe.exec(xml))){
    const a = attrs(m[1]);
    if(a.name && a['r:id']) sheets[a.name] = a['r:id'];
  }
  return sheets;
}

function parseRels(xmlBytes){
  const xml = decodeUtf8(xmlBytes || new Uint8Array());
  const map = {}; // Id -> Target
  const rRe = /<Relationship\b([^>]*)>/g; let m;
  while((m = rRe.exec(xml))){
    const a = attrs(m[1]);
    if(a.Id && a.Target) map[a.Id] = a.Target;
  }
  return map;
}

function cellInfo(tagInner, shared){
  // tagInner is the text of a <c ...>...</c> block. A formula cell can carry a
  // cached <v> result. Excel sometimes stores <f> with <v/> (or no <v>) when the
  // cache has not been populated. Keep that distinction so the pipeline can warn
  // instead of silently treating the value as an intentional blank (I-119).
  const a = attrs(tagInner);
  const t = a.t || '';
  const hasFormula = /<f\b/.test(tagInner);
  const isMatch = /<is>([\s\S]*?)<\/is>/.exec(tagInner);
  let vText = '';
  if(isMatch){
    const tRe = /<t[^>]*>([\s\S]*?)<\/t>/g; let tm;
    while((tm = tRe.exec(isMatch[1]))) vText += unescXml(tm[1]);
  } else {
    const vMatch = /<v>([\s\S]*?)<\/v>/.exec(tagInner);
    if(vMatch) vText = vMatch[1];
  }
  const v = vText.trim();
  if(v === '') return { value: undefined, hasFormula, cacheEmpty: hasFormula };
  let value;
  if(t === 's') value = shared[parseInt(v,10)] ?? v;
  else if(t === 'inlineStr' || t === 'str') value = v;
  else if(t === 'b') value = v === '1' || v === 'true';
  // default: number (also covers date serials — pipeline converts by column type)
  else if(/^-?\d+(\.\d+)?$/.test(v)) value = parseFloat(v);
  else value = v;
  return { value, hasFormula, cacheEmpty: false };
}

function parseSheet(xmlBytes, shared){
  const xml = decodeUtf8(xmlBytes || new Uint8Array());
  const rows = []; // 1-based; rows[0] unused
  const formulaCacheEmpty = [];
  // find each <c ...>...</c> OR self-closing (Excel never self-closes <c> with content, but be safe)
  const cRe = /<c\b([\s\S]*?)<\/c>/g; let m;
  while((m = cRe.exec(xml))){
    const block = m[1] + '</c>'; // ensure we have closing for attrs+inner
    const open = /<c\b([^>]*)>/.exec(m[1].split('>')[0] + '>');
    const a = attrs(open ? open[1] : m[1]);
    const ref = a.r; if(!ref) continue;
    const col = ref.replace(/\d+$/, '');
    const rowNum = parseInt(ref.match(/\d+$/)[0], 10);
    const info = cellInfo(block, shared);
    if(info.cacheEmpty) formulaCacheEmpty.push({ row: rowNum, col, ref });
    if(info.value === undefined) continue;
    if(!rows[rowNum]) rows[rowNum] = {};
    rows[rowNum][col] = info.value;
  }
  let maxRow = 0;
  for(let i=1;i<rows.length;i++) if(rows[i]) maxRow = i;
  return { rows, maxRow, formulaCacheEmpty };
}

export async function readXlsx(buffer){
  const files = await unzip(buffer);
  const shared = parseSharedStrings(files['xl/sharedStrings.xml']);
  const sheetRid = parseWorkbook(files['xl/workbook.xml']);
  const rels = parseRels(files['xl/_rels/workbook.xml.rels']);
  const sheets = {};
  const formulaCacheEmpty = [];
  for(const name of Object.keys(sheetRid)){
    const rid = sheetRid[name];
    let target = rels[rid] || '';
    target = target.replace(/^\//, '');
    const key = (target.startsWith('xl/') ? target : 'xl/' + target);
    const data = files[key];
    const sheet = data ? parseSheet(data, shared) : { rows: [], maxRow: 0, formulaCacheEmpty: [] };
    sheets[name] = sheet;
    sheet.formulaCacheEmpty.forEach(c => formulaCacheEmpty.push({ ...c, sheet: name }));
  }
  return { sheets, sharedStrings: shared, formulaCacheEmpty };
}
