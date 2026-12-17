/* Local import of structured laboratory exports. No network calls. */
(()=>{'use strict';
const clean=x=>typeof x==='string'||typeof x==='number'?String(x).trim():'';
const fields=['proveId','analyse','referanseverdi','enhet','svar','patologisk','dato'];
function csvRows(text){
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<text.length;i++){const c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else quoted=false}else cell+=c}
 else if(c==='"'&&cell==='')quoted=true;
 else if(c===';'){row.push(cell);cell=''}
 else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(x=>x.trim()))rows.push(row);row=[];cell=''}
 else cell+=c}
 if(quoted)throw Error('CSV-filen har et uavsluttet tekstfelt.');
 if(cell||row.length){row.push(cell);if(row.some(x=>x.trim()))rows.push(row)}
 if(!rows.length)throw Error('Filen er tom.');
 const header=rows.shift().map(x=>x.trim());
 if(!fields.every(k=>header.includes(k)))throw Error('CSV-filen har ikke kolonnene fra Fürst analysehistorikk.');
 return rows.map(r=>r.length===header.length?Object.fromEntries(header.map((k,i)=>[k,r[i]])):null);
}
function parseDate(raw){
 const s=clean(raw),m=s.match(/^(\d{2})\.(\d{2})\.(\d{4})$/),iso=m?m[3]+'-'+m[2]+'-'+m[1]:s;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(iso))return '';
 const d=new Date(iso+'T00:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===iso?iso:'';
}
function convert(row){
 if(!row||typeof row!=='object'||!fields.every(k=>Object.hasOwn(row,k)))return null;
 const name=clean(row.analyse),date=parseDate(row.dato),value=clean(row.svar),proof=clean(row.proveId),unit=clean(row.enhet),reference=clean(row.referanseverdi);
 if(!name||!date||!value||!proof)return null;
 const flag=typeof row.patologisk==='boolean'?row.patologisk:clean(row.patologisk).toLowerCase()==='true';
 const sourceKey=JSON.stringify([proof,name,date]);
 return {id:'furst:'+encodeURIComponent(sourceKey),source:'furst',sourceKey,name,date,value,unit,reference,pathological:flag};
}
function parse(text){
 text=String(text).replace(/^\uFEFF/,'').trim();
 if(!text)throw Error('Filen er tom.');
 let raw;
 if(text[0]==='['||text[0]==='{'){
  let data;try{data=JSON.parse(text)}catch{throw Error('JSON-filen kunne ikke leses.')}
  if(!Array.isArray(data)||!data.every(g=>g&&Array.isArray(g.analysesvar)))throw Error('JSON-filen har ikke formatet fra Fürst analysehistorikk.');
  raw=data.flatMap(g=>g.analysesvar);
 }else raw=csvRows(text);
 if(raw.length>20000)throw Error('Filen inneholder for mange rader. Del eksporten før import.');
 const records=[],invalid=[];raw.forEach((r,i)=>{const o=convert(r);if(o)records.push(o);else invalid.push(i+1)});
 return {records,invalid,total:raw.length};
}
function compare(existing,incoming){
 const seen=new Map(existing.filter(r=>r.sourceKey).map(r=>[r.sourceKey,r]));
 const manual=new Set(existing.filter(r=>!r.sourceKey).map(r=>JSON.stringify([clean(r.name).toLowerCase(),r.date,clean(r.unit),clean(r.value)])));
 const fresh=[];let duplicates=0,conflicts=0;
 for(const r of incoming){const same=seen.get(r.sourceKey);
  if(same){if(['name','date','value','unit','reference','pathological'].every(k=>same[k]===r[k]))duplicates++;else conflicts++;continue}
  if(manual.has(JSON.stringify([r.name.toLowerCase(),r.date,r.unit,r.value]))){duplicates++;continue}
  seen.set(r.sourceKey,r);fresh.push(r)
 }return {fresh,duplicates,conflicts};
}
const numeric=s=>{s=clean(s);return /^[+-]?\d+(?:[.,]\d+)?$/.test(s)?Number(s.replace(',','.')):null};
function reference(raw){
 let s=clean(raw).replace(/\u2212/g,'-');if(!s)return null;
 const m=s.match(/^([+-]?\d+(?:[.,]\d+)?)\s*[-–—]\s*([+-]?\d+(?:[.,]\d+)?)$/);
 if(m){const lo=numeric(m[1]),hi=numeric(m[2]);return lo!==null&&hi!==null&&lo<=hi?{lo,hi}:null}
 const q=s.match(/^(<=|>=|<|>|≤|≥)\s*([+-]?\d+(?:[.,]\d+)?)$/);
 if(q){const v=numeric(q[2]);if(v===null)return null;return ['<','<=','≤'].includes(q[1])?{hi:v,strictHi:q[1]==='<'}:{lo:v,strictLo:q[1]==='>'}}
 return null;
}
function classify(row){
 const v=numeric(row.value),b=reference(row.reference);
 if(v!==null&&b){if(b.lo!==undefined&&(v<b.lo||b.strictLo&&v===b.lo))return 'low';if(b.hi!==undefined&&(v>b.hi||b.strictHi&&v===b.hi))return 'high';if(!row.pathological)return 'inside'}
 return row.pathological?'flag':'unknown';
}
function seriesKey(r){return JSON.stringify([clean(r.name).toLowerCase(),clean(r.unit)])}
window.VCLabImport={parse,compare,numeric,reference,classify,seriesKey};
})();