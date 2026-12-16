/* VitaComp label recognition, using Tesseract.js 6.0.1 (Apache-2.0). */
(()=>{'use strict';
const groups={kcal:'energy|energi|calories|kalorier',protein:'protein(?:er)?',fat:'total fat|fett(?: totalt)?|fat',sat:'saturated(?: fat)?|mettede fettsyrer|mettet fett|hvorav mettede fettsyrer',mono:'monounsaturated(?: fat)?|enumettet(?: fett)?|enumettede fettsyrer',poly:'polyunsaturated(?: fat)?|flerumettet(?: fett)?|flerumettede fettsyrer',carb:'total carbohydrate|carbohydrates?|karbohydrater?',fiber:'dietary fi[bh]er|kostfiber|fiber',o3other:'(?:andre|other) omega[ -]?3(?:[- ]fettsyrer| fatty acids)?|omega[ -]?3(?:[- ]fettsyrer| fatty acids)? (?:andre|other)',epa:'(?:of which |hvorav )?(?:epa|eicosapentaenoic acid|eikosapentaensyre|eicosapentaensyre)',dha:'(?:of which |hvorav )?(?:dha|docosahexaenoic acid|dokosaheksaensyre|docosahexaensyre)',o3:'(?:total |totale )?omega[ -]?3(?: fatty acids|[- ]fettsyrer)?(?: totalt| total)?',o6:'omega[ -]?6(?: fatty acids)?|omega[ -]?6[- ]fettsyrer',a:'vitamin a|retinol',d:'vitamin d[23]?|cholecalciferol|kolekalsiferol',e:'vitamin e',k:'vitamin k[12]?',c:'vitamin c|ascorbic acid|askorbinsyre',b12:'vitamin b[ -]?12|b[ -]?12|cobalamin|kobalamin',b1:'vitamin b[ -]?1|b[ -]?1|thiamin[e]?|tiamin',b2:'vitamin b[ -]?2|b[ -]?2|riboflavin',b3:'vitamin b[ -]?3|b[ -]?3|niacin|niasin|nikotinamid',b5:'vitamin b[ -]?5|b[ -]?5|pantothenic acid|pantotensyre',b6:'vitamin b[ -]?6|b[ -]?6|pyridoxine|pyridoksin',b7:'vitamin b[ -]?7|b[ -]?7|biotin',folate:'folate|folat|folic acid|folsyre|vitamin b[ -]?9',calcium:'calcium|kalsium',magnesium:'magnesium',potassium:'potassium|kalium',sodium:'sodium|natrium',salt:'salt',phosphorus:'phosphorus|fosfor',zinc:'zinc|sink',iron:'iron|jern',selenium:'selenium|selen',copper:'copper|kobber',iodine:'iodine|jod'};
const aliases=Object.entries(groups).map(([k,a])=>[k,new RegExp('^(?:'+a+')(?=$|[\\s:,(\\[])','i')]);
function parse(raw,meta,divisor=1){
 const n={},ambiguous=[],other=[],seen=new Set();
 if(!Number.isFinite(divisor)||divisor<=0)throw Error('Ugyldig mengdegrunnlag');
 const lines=String(raw||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 for(let i=0;i<lines.length;i++){let original=lines[i];
 // A table row may be split into a name followed by a value on its own line.
 const next=lines[i+1]||'', clean=original.replace(/^[\s•*†‡-]+/,'');
 if(aliases.some(([k,re])=>re.test(clean))&&!/\d\s*(?:kcal|kj|mcg|[µμu]g|mg|g|iu|ie)\b/i.test(original)&&/^\s*\d+(?:[.,]\d+)?\s*(?:kcal|kj|mcg|[µμu]g|mg|g|iu|ie)\b/i.test(next)){original+=' '+next;i++;}
  let line=original.replace(/[\u00a0\u202f]/g,' ').replace(/^[\s•*†‡-]+/,'').replace(/[µμ]/g,'u').trim();
  if(!line)continue;
  let hit=aliases.find(([k,re])=>re.test(line));
  if(!hit){if(/\d[\d.,]*\s*(?:mcg|ug|mg|g|iu|ie|kcal)\b/i.test(line)&&!/^(?:serving size|portion|porsjon|dagsdose|per |daily value|%|ingredients|ingredienser)/i.test(line))other.push(original.trim());continue;}
  let [k,re]=hit,tail=line.replace(re,'').replace(/\([^)]*\)/g,' ');
  let values=[...tail.matchAll(/(?:^|[\s:;])(\d+(?:[.,]\d+)?(?: \d{3})*)\s*(kcal|kj|mcg|ug|mg|g|iu|ie)\b/gi)].map(x=>({value:Number(x[1].replace(/ /g,'').replace(',','.')),unit:x[2].toLowerCase()}));
  if(k==='kcal')values=values.filter(v=>v.unit==='kcal');
  if(k==='d'&&values.length===2){let iu=values.find(v=>['iu','ie'].includes(v.unit)),mass=values.find(v=>['ug','mcg','mg','g'].includes(v.unit));if(iu&&mass&&Math.abs(iu.value/40-mass.value*({g:1e6,mg:1000,ug:1,mcg:1}[mass.unit]))<0.001)values=[mass];}
  const key=k==='salt'?'sodium':k;
  if(values.length!==1||seen.has(key)){ambiguous.push(original.trim());if(seen.has(key))delete n[key];seen.add(key);continue;}
  seen.add(key);let {value,unit}=values[0],target=meta[key]?.[1];if(!target||!Number.isFinite(value)){ambiguous.push(original.trim());continue;}
  let x;
  if(k==='kcal'&&unit==='kcal')x=value;
  else if(k==='d'&&['iu','ie'].includes(unit))x=value/40;
  else if(['g','mg','ug','mcg'].includes(unit)){const micro=value*({g:1e6,mg:1000,ug:1,mcg:1}[unit]),factor=target==='g'?1e6:target==='mg'?1000:target==='µg'||target==='μg'?1:0;if(factor)x=micro/factor;if(k==='salt')x/=2.5;}
  if(!Number.isFinite(x)||x<0){ambiguous.push(original.trim());continue;}n[key]=+(x/divisor).toFixed(8);
 }
 return {n:completeOmega3(n),ambiguous,other};
}
function packCount(text){const m=String(text).match(/(?:^|\n|\s)(\d{1,5})\s*(?:kapsler|capsules?|softgels?|tabletter|tablets?|stk)\b/i);return m?+m[1]:null}
function serving(text){const single=String(text).match(/(?:per|pr\.?)\s*(?:capsule|kapsel|tablet|tablett|softgel)\b/i);if(single)return {count:1,unit:/tablet|tablett/i.test(single[0])?'tablett':'kapsel'};const m=String(text).match(/(?:serving size|porsjonsstørrelse|per dagsdose|anbefalt dagsdose|dagsdose|daily serving|per porsjon|per)\s*[:(]?\s*(\d+(?:[.,]\d+)?)\s*(kapsler|kapsel|capsules?|softgels?|tabletter|tablets?|tablet)\b/i);return m?{count:+m[1].replace(',','.'),unit:/tablett|tablet/i.test(m[2])?'tablett':'kapsel'}:null}
function nameHint(text,confidence=100){
 if(confidence<65)return '';
 const candidates=String(text).split(/\r?\n/).map(x=>x.trim().replace(/\s+/g,' ')).filter(x=>x.length>=3&&x.length<=90&&/[\p{L}]{3,}/u.test(x)&&!/^(?:supplement facts|nutrition facts|kosttilskudd$|dietary supplement$|food supplement$|net weight|netto|serving|ingredients|ingredienser|made in|produced|www\.|https?:|anbefalt|suggested use)/i.test(x)&&!/\b\d+\s*(?:capsules?|softgels?|kapsler|tabletter|tablets?|stk)\b/i.test(x)&&!/^[^a-zæøå]*$/i.test(x)&&!/[|~_]{2,}/.test(x)&&!/(?:[^\p{L}\p{N}\s.,&+()'’®™/-]){2,}/u.test(x));
 return candidates.slice(0,2).join(' ').slice(0,100);
}
async function prepareImage(file,contrast=false){
 // Decode on-device, respecting the browser's EXIF orientation.
 let img,release=()=>{};
 if(typeof createImageBitmap==='function'){try{img=await createImageBitmap(file,{imageOrientation:'from-image'});release=()=>img.close?.()}catch{}}
 if(!img){const url=URL.createObjectURL(file);try{img=await new Promise((resolve,reject)=>{let x=new Image();x.onload=()=>resolve(x);x.onerror=()=>reject(Error('Bildet kunne ikke åpnes. Prøv et nytt kamerabilde.'));x.src=url})}finally{URL.revokeObjectURL(url)}}
 try{const w=img.width||img.naturalWidth,h=img.height||img.naturalHeight;if(!w||!h)throw Error('Ugyldig bilde.');
 const scale=Math.min(2,2600/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));const ctx=c.getContext('2d',{willReadFrequently:contrast});if(!ctx)return file;
 ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height);
 if(contrast){const p=ctx.getImageData(0,0,c.width,c.height),a=p.data,hist=new Uint32Array(256);for(let i=0;i<a.length;i+=4){let v=Math.round(.299*a[i]+.587*a[i+1]+.114*a[i+2]);a[i]=a[i+1]=a[i+2]=v;hist[v]++}
 let lo=0,hi=255,count=0,cut=c.width*c.height*.025;while(lo<254&&count+hist[lo]<cut)count+=hist[lo++];count=0;while(hi>lo+20&&count+hist[hi]<cut)count+=hist[hi--];if(hi-lo>=20){for(let i=0;i<a.length;i+=4){let v=Math.max(0,Math.min(255,Math.round((a[i]-lo)*255/(hi-lo))));a[i]=a[i+1]=a[i+2]=v}}ctx.putImageData(p,0,0)}
 return await new Promise(resolve=>c.toBlob(b=>resolve(b||file),'image/png'));
 }finally{release()}
}
let loading=null,running=false;
function load(){if(window.Tesseract?.createWorker)return Promise.resolve(window.Tesseract);if(loading)return loading;loading=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/tesseract.min.js';script.async=true;script.crossOrigin='anonymous';const timeout=setTimeout(()=>{script.remove();reject(Error('Kunne ikke laste tekstgjenkjenning. Kontroller nettforbindelsen.'))},30000);script.onload=()=>{clearTimeout(timeout);window.Tesseract?.createWorker?resolve(window.Tesseract):reject(Error('Tekstgjenkjenning utilgjengelig.'))};script.onerror=()=>{clearTimeout(timeout);script.remove();reject(Error('Kunne ikke laste tekstgjenkjenning. Kontroller nettforbindelsen.'))};document.head.appendChild(script)}).catch(e=>{loading=null;throw e});return loading}
async function recognize(file,progress,kind='label',meta={}){
 if(running)throw Error('En skanning pågår allerede.');running=true;let worker,timer,expired=false;
 try{const api=await load();let work=(async()=>{worker=await api.createWorker(['eng','nor'],1,{workerPath:'https://cdn.jsdelivr.net/npm/tesseract.js@6.0.1/dist/worker.min.js',logger:m=>{if(!expired)progress(m.status==='recognizing text'?'Leser etiketten … '+Math.round((m.progress||0)*100)+' %':'Forbereder tekstgjenkjenning …')}});
 if(expired){await worker.terminate();worker=null;throw Error('Skanningen tok for lang tid.')}
 const run=async (contrast,psm)=>{let image;try{image=await prepareImage(file,contrast)}catch{image=file}await worker.setParameters({tessedit_pageseg_mode:String(psm),preserve_interword_spaces:'1'});let result=await worker.recognize(image);return {text:String(result.data.text||'').trim(),confidence:Number(result.data.confidence)||0}};
 let best=await run(false,kind==='front'?11:6);
 let score=x=>{let p=parse(x.text,meta);return kind==='label'?Object.keys(p.n).length*30+p.other.length*2+x.confidence/10:(nameHint(x.text,x.confidence)?20:0)+x.confidence/10};
 if(!expired&&(best.confidence<72||(kind==='label'&&!Object.keys(parse(best.text,meta).n).length))){progress('Prøver en alternativ bildebehandling …');let alt=await run(true,kind==='front'?6:11);if(score(alt)>score(best))best=alt}
 return best})();return await Promise.race([work,new Promise((_,reject)=>{timer=setTimeout(()=>{expired=true;reject(Error('Skanningen tok for lang tid. Prøv et mindre eller skarpere bilde.'))},120000)})]);}
 finally{clearTimeout(timer);if(worker)try{await worker.terminate()}catch{}running=false;}
}
function guide(){return '<p>Ta to tydelige bilder i godt lys. Hold etiketten mest mulig rett og unngå gjenskinn.</p><ol><li><b>Forsiden:</b> Få med produktnavn, produsent og pakningsstørrelse.</li><li><b>Baksiden:</b> Få med hele næringsdeklarasjonen, enhetene og mengdegrunnlaget (per kapsel, porsjon eller 100 g).</li><li><b>Kontroller:</b> Sammenlign avlest informasjon med etiketten. Alle verdier kan redigeres, og du kan ta bildet på nytt.</li><li><b>Lagre:</b> Produktet legges i ditt eget bibliotek. Det registreres ikke som spist.</li></ol>'}
function markup(supp){return '<section class="cal-card" id="vc-scan-panel"><h3>Skann produktetikett</h3><div id="vc-scan-guide">'+guide()+'<button type="button" class="primary" id="vc-scan-start">Start skanning</button></div><div id="vc-scan-controls" hidden><p class="note">Første skanning krever internett for å laste tekstgjenkjenningen. Bildene leses lokalt på enheten.</p><label class="cal-field">1. Forside<input type="file" id="vc-scan-front" accept="image/*" capture="environment"></label><label class="cal-field">2. Næringsdeklarasjon<input type="file" id="vc-scan-label" accept="image/*" capture="environment"></label><p id="vc-scan-status" role="status" aria-live="polite" class="note"></p><div id="vc-scan-summary" aria-live="polite"></div><details id="vc-scan-raw"><summary>Se eller korriger avlest tekst</summary><label class="cal-field">Forside<textarea id="vc-scan-front-text" rows="3"></textarea></label><label class="cal-field">Næringsdeklarasjon<textarea id="vc-scan-label-text" rows="7"></textarea></label></details>'+(supp?'<label class="cal-field">Deklarasjonen gjelder<select id="vc-scan-basis"><option value="">Velg mengdegrunnlag</option><option value="unit">Kapsler/tabletter – regn om til én</option><option value="serving">Én oppgitt porsjon / dose</option></select></label><label class="cal-field" id="vc-scan-div-wrap" hidden>Antall kapsler/tabletter i deklarasjonen<input id="vc-scan-divisor" type="number" min="0.001" step="any" value="1"></label>':'<label class="cal-field">Deklarasjonen gjelder<select id="vc-scan-basis"><option value="">Velg mengdegrunnlag</option><option value="100g">Per 100 g</option><option value="portion">Per porsjon – regn om til 100 g</option></select></label><label class="cal-field" id="vc-scan-div-wrap" hidden>Porsjonsvekt (g)<input id="vc-scan-divisor" type="number" min="0.001" step="any" value="100"></label>')+'<button type="button" id="vc-scan-apply">Fyll inn fra avlest tekst</button><label><input type="checkbox" id="vc-scan-reviewed"> Jeg har kontrollert avleste verdier mot etiketten.</label></div></section>'}
function bind(form,supp,meta,skipGuide=false){
 const $=id=>form.querySelector('#'+id),front=$('vc-scan-front-text'),label=$('vc-scan-label-text'),status=$('vc-scan-status'),basis=$('vc-scan-basis'),apply=$('vc-scan-apply'),review=$('vc-scan-reviewed'),files=[$('vc-scan-front'),$('vc-scan-label')],summary=$('vc-scan-summary');
 if(!front||!label)return;
 let frontConfidence=0,labelConfidence=0,lastName='',autoValues=new Map(),processing=false;
 const start=()=>{$('vc-scan-guide').hidden=true;$('vc-scan-controls').hidden=false};
 $('vc-scan-start').onclick=start;if(skipGuide)start();
 const setText=(el,value)=>{if(el)el.textContent=value};
 function showRaw(){const raw=$('vc-scan-raw');if(raw)raw.open=true}
 function showBasis(){ $('vc-scan-div-wrap').hidden=!(basis.value==='unit'||basis.value==='portion') }
 function suggest(){let hint=nameHint(front.value,frontConfidence);if((!form.elements.name.value.trim()||form.elements.name.value===lastName)&&hint){form.elements.name.value=hint;lastName=hint} else if(!hint&&lastName&&form.elements.name.value===lastName){form.elements.name.value='';lastName=''}
 if(supp){let count=packCount(front.value);if(count&&!form.elements.packCount.value&&frontConfidence>=55)form.elements.packCount.value=count;let v=serving(label.value);if(v&&!basis.value){basis.value='unit';$('vc-scan-divisor').value=v.count;showBasis()}if(!form.elements.suggestedUse.value){let line=label.value.split(/\r?\n/).find(s=>/^(?:suggested use|recommended use|anbefalt bruk|anbefalt dosering|anbefalt dagsdose|anbefalt døgndose)\b/i.test(s.trim()));if(line&&labelConfidence>=55)form.elements.suggestedUse.value=line.trim()}}
 else if(/\b(?:per|pr\.?)\s*100\s*g\b/i.test(label.value)&&!basis.value){basis.value='100g';showBasis()}}
 function fill(){if(!form.isConnected||processing)return;suggest();review.checked=false;
 // Remove only prior automatic values, never discard a manually corrected field.
 for(const [k,v] of autoValues){let input=form.elements['nut-'+k];if(input&&input.value===v)input.value=''}autoValues.clear();summary.textContent='';
 if(!label.value.trim()){setText(status,'Skann eller lim inn næringsdeklarasjonen først.');return}
 if(!basis.value){setText(status,'Tekst lest. Velg mengdegrunnlag under «Deklarasjonen gjelder». Verdiene fylles da automatisk inn.');basis.focus?.();return}
 let divisor=basis.value==='unit'?Number($('vc-scan-divisor').value):basis.value==='portion'?Number($('vc-scan-divisor').value)/100:1;
 if(!Number.isFinite(divisor)||divisor<=0){setText(status,'Kontroller mengdegrunnlaget.');return}
 let result=parse(label.value,meta,divisor),count=0;
 for(let [k,v] of Object.entries(result.n)){let input=form.elements['nut-'+k];if(input&&!input.value.trim()){input.value=String(v);autoValues.set(k,input.value);count++}}
 if(supp){if(basis.value==='unit')form.elements.doseLabel.value='1 '+(serving(label.value)?.unit||'kapsel/tablett');else form.elements.doseLabel.value='1 porsjon';if(result.other.length&&!form.elements.otherActives.value.trim())form.elements.otherActives.value=result.other.join('\n')}
 form.querySelector('#quick-new details').open=true;
 const items=Object.entries(result.n).map(([k,v])=>meta[k][0]+': '+String(v).replace('.',',')+' '+meta[k][1]);summary.textContent=items.join(' · ');
 if(!Object.keys(result.n).length){showRaw();setText(status,'Ingen sikre næringsverdier funnet. Ta et nærbilde av bare næringsdeklarasjonen, eller korriger den avleste teksten og prøv igjen. '+(result.ambiguous.length?'Uklare linjer: '+result.ambiguous.join(' | '):''));return}
 setText(status,count+' nye næringsverdier fylt inn ('+Object.keys(result.n).length+' tolket). '+(result.ambiguous.length?'Uklare linjer er ikke tolket: '+result.ambiguous.join(' | ')+'. ':'')+'Kontroller og rediger feltene før lagring.');
 }
 basis.onchange=()=>{showBasis();review.checked=false;if(label.value.trim())fill()};
 apply.onclick=fill;front.oninput=()=>{review.checked=false;frontConfidence=100;suggest()};label.oninput=()=>{review.checked=false;labelConfidence=100;suggest()};$('vc-scan-divisor').oninput=()=>{review.checked=false};$('vc-scan-divisor').onchange=()=>{if(label.value.trim())fill()};
 form.addEventListener('input',e=>{if(e.target!==review)review.checked=false});
 files.forEach((input,i)=>input.onchange=async()=>{const file=input.files?.[0];if(!file)return;review.checked=false;processing=true;files.forEach(x=>x.disabled=true);apply.disabled=true;setText(status,'Forbereder skanning …');try{let result=await recognize(file,m=>{if(form.isConnected)setText(status,m)},i===0?'front':'label',meta);if(!form.isConnected)return;if(!result.text)throw Error('Ingen lesbar tekst. Prøv et skarpere bilde.');(i===0?front:label).value=result.text;if(i===0)frontConfidence=result.confidence;else labelConfidence=result.confidence;processing=false;suggest();if(i===1){fill()}else if(!nameHint(front.value,frontConfidence)){showRaw();setText(status,'Produktnavnet kunne ikke leses sikkert. Ta et nærbilde av navnet eller skriv inn riktig navn.')}else setText(status,'Forsiden lest. Kontroller produktnavnet og ta bilde av næringsdeklarasjonen.');}catch(e){if(form.isConnected){showRaw();setText(status,e.message||'Kunne ikke lese bildet.')}}finally{processing=false;if(form.isConnected){files.forEach(x=>x.disabled=false);apply.disabled=false;input.value=''}}});
}
function reviewRequired(form){let panel=form.querySelector('#vc-scan-controls');if(!panel||panel.hidden)return false;let a=form.querySelector('#vc-scan-front-text'),b=form.querySelector('#vc-scan-label-text');return Boolean((a?.value.trim()||b?.value.trim())&&!form.querySelector('#vc-scan-reviewed')?.checked)}
window.VCLabelScan={parse,packCount,serving,nameHint,guide,markup,bind,reviewRequired};
})();