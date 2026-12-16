(()=>{'use strict';
function zipDirectory(bytes){
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),u16=i=>v.getUint16(i,true),u32=i=>v.getUint32(i,true);let end=-1;
 for(let i=bytes.length-22;i>=Math.max(0,bytes.length-65557);i--)if(u32(i)===0x06054b50&&i+22+u16(i+20)===bytes.length){end=i;break}
 if(end<0||u16(end+4)||u16(end+6)||u16(end+8)!==u16(end+10)||u16(end+10)>2000)throw Error('Ugyldig eller for omfattende Office-fil.');
 let at=u32(end+16),limit=at+u32(end+12),entries=new Map();if(limit>end)throw Error('Ugyldig filstruktur.');
 for(let i=0;i<u16(end+10);i++){if(at+46>limit||u32(at)!==0x02014b50)throw Error('Ugyldig filstruktur.');let flags=u16(at+8),method=u16(at+10),compressed=u32(at+20),size=u32(at+24),n=u16(at+28),extra=u16(at+30),comment=u16(at+32),local=u32(at+42);if(at+46+n+extra+comment>limit)throw Error('Ugyldig filstruktur.');let name=new TextDecoder().decode(bytes.subarray(at+46,at+46+n));if(entries.has(name))throw Error('Duplikat i fil.');entries.set(name,{flags,method,compressed,size,local});at+=46+n+extra+comment}
 return entries;
}
async function officeEntry(bytes,entry){
 if(!entry)throw Error('Dokumentinnhold mangler.');if(entry.flags&1||entry.size>2000000||entry.compressed>10000000||![0,8].includes(entry.method))throw Error('Beskyttet eller for stor dokumentdel.');
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),i=entry.local;if(i+30>bytes.length||v.getUint32(i,true)!==0x04034b50)throw Error('Ugyldig filstruktur.');
 const start=i+30+v.getUint16(i+26,true)+v.getUint16(i+28,true),end=start+entry.compressed;if(end>bytes.length)throw Error('Ugyldig filstruktur.');
 let data=bytes.subarray(start,end);
 if(entry.method===8){if(typeof DecompressionStream!=='function')throw Error('Nettleseren støtter ikke denne filtypen. Bruk tekstimport.');const reader=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader();let chunks=[],size=0;try{while(true){let {done,value}=await reader.read();if(done)break;size+=value.length;if(size>entry.size||size>2000000)throw Error('Dokumentdelen er for stor.');chunks.push(value)}}finally{await reader.cancel().catch(()=>{})}data=new Uint8Array(size);let o=0;for(let c of chunks){data.set(c,o);o+=c.length}}
 if(data.length!==entry.size)throw Error('Ugyldig dokumentlengde.');return new TextDecoder().decode(data);
}
function officeXML(text){if(/<!DOCTYPE|<!ENTITY/i.test(text))throw Error('Ustøttet XML.');let doc=new DOMParser().parseFromString(text,'application/xml');if(doc.getElementsByTagName('parsererror').length)throw Error('Ugyldig dokumentinnhold.');return doc}
const nodes=(x,n)=>Array.from(x.getElementsByTagNameNS('*',n));
const textNodes=x=>nodes(x,'t').map(t=>t.textContent).join('');
function wordText(doc){return nodes(doc,'p').map(p=>textNodes(p)).filter(Boolean).join('\n')}
function sheetText(doc,shared){return nodes(doc,'row').map(row=>{let cells=nodes(row,'c').map(c=>{let t=c.getAttribute('t'),v=nodes(c,'v')[0]?.textContent||'';return t==='s'?shared[Number(v)]||'':t==='inlineStr'?textNodes(c):v});return cells.join('\t')}).filter(x=>x.trim()).join('\n')}
function normalizeTable(text,kind){return text.split(/\r?\n/).map(line=>{let a=line.split('\t').map(x=>x.trim()).filter(Boolean);if(kind==='training'&&a.length>=3&&/^\d+$/.test(a[1])&&/^\d+(?:[-–]\d+)?$/.test(a[2]))return a[0]+' '+a[1]+' x '+a[2]+(a.length>3?' '+a.slice(3).join(' '):'');if(kind==='recipe'&&a.length>=3&&/^\d+(?:[.,]\d+)?$/.test(a[1])&&/^(g|kg|gram|kilogram)$/i.test(a[2]))return a[1]+' '+a[2]+' '+a[0];return a.join(' ')}).join('\n')}
async function readOffice(file,kind){
 if(!file||file.size>10000000)throw Error('Velg et dokument under 10 MB.');let bytes=new Uint8Array(await file.arrayBuffer()),entries=zipDirectory(bytes),read=async name=>officeXML(await officeEntry(bytes,entries.get(name))),text='';
 if(/\.docx$/i.test(file.name))text=wordText(await read('word/document.xml'));
 else if(/\.xlsx$/i.test(file.name)){let sheets=[...entries.keys()].filter(x=>/^xl\/worksheets\/sheet\d+\.xml$/.test(x)).sort((a,b)=>Number(a.match(/\d+/)[0])-Number(b.match(/\d+/)[0]));if(sheets.length!==1)throw Error('Bruk en Excel-fil med ett ark om gangen, eller kopier ønsket ark som tekst.');let shared=entries.has('xl/sharedStrings.xml')?nodes(await read('xl/sharedStrings.xml'),'si').map(textNodes):[];text=sheetText(await read(sheets[0]),shared)}else throw Error('Velg DOCX eller XLSX.');
 if(!text.trim())throw Error('Fant ingen lesbar tekst. Bruk bildeimport ved skannede dokumenter.');if(text.length>100000)throw Error('Dokumentet inneholder for mye tekst.');return normalizeTable(text,kind)
}
function pdfLines(items){
 const lines=[];let line='',lastY=null,lastEnd=null;
 for(const item of items||[]){if(typeof item.str!=='string')continue;const t=item.transform||[],y=Number(t[5]),x=Number(t[4]),size=Math.max(Math.abs(Number(t[3]))||0,1);if(line&&lastY!==null&&Number.isFinite(y)&&Math.abs(y-lastY)>Math.max(2,size*.45)){lines.push(line.trim());line='';lastEnd=null}
 if(item.str){const gap=lastEnd!==null&&Number.isFinite(x)?x-lastEnd:0;if(line&&gap>Math.max(10,size*1.5))line+='\t';else if(line&&!/\s$/.test(line)&&!/^\s/.test(item.str)&&gap>size*.12)line+=' ';line+=item.str}
 lastY=Number.isFinite(y)?y:null;lastEnd=Number.isFinite(x)&&Number.isFinite(item.width)?x+item.width:null;
 if(item.hasEOL){if(line.trim())lines.push(line.trim());line='';lastY=null;lastEnd=null}}
 if(line.trim())lines.push(line.trim());return lines.join('\n')
}
async function readPDF(file,kind){
 if(!file||file.size>10000000)throw Error('Velg en PDF under 10 MB.');
 const base=new URL('./assets/pdfjs-6.4.299/',document.baseURI).href;
 let pdfjs;try{pdfjs=await import(base+'pdf.mjs')}catch{throw Error('PDF-leseren er ikke tilgjengelig i denne appversjonen. Bruk tekst- eller bildeimport.')}
 pdfjs.GlobalWorkerOptions.workerSrc=base+'pdf.worker.mjs';
 let task,pdf;
 try{
 task=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),cMapUrl:base+'cmaps/',cMapPacked:true,standardFontDataUrl:base+'standard_fonts/',wasmUrl:base+'wasm/',iccUrl:base+'iccs/',isEvalSupported:false,enableXfa:false,disableFontFace:true,useSystemFonts:false,stopAtErrors:true});
 task.onPassword=()=>{task.destroy().catch(()=>{})};
 pdf=await task.promise;
 if(pdf.numPages>20)throw Error('Velg en PDF med opptil 20 sider.');
 const pages=[];let length=0;
 for(let i=1;i<=pdf.numPages;i++){let page=await pdf.getPage(i);let text=pdfLines((await page.getTextContent()).items);page.cleanup();if(!text.trim())throw Error('Side '+i+' har ingen lesbar tekst. Bruk bildeimport for skannede sider.');length+=text.length;if(length>100000)throw Error('PDF-en inneholder for mye tekst.');pages.push(text)}
 return normalizeTable(pages.join('\n'),kind)
 }catch(e){if(e?.name==='PasswordException'||e?.name==='InvalidPDFException')throw Error('PDF-en er beskyttet eller ugyldig.');throw e}
 finally{if(task)await task.destroy().catch(()=>{})}
}
window.VCDocumentImport={readOffice,readPDF};})();
