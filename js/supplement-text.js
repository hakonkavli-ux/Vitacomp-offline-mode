/* Local, deterministic supplement label text importer. Does not transmit or persist text. */
(()=>{'use strict';
const normalize=s=>String(s??'').trim().toLowerCase().replace(/[µμ]/g,'u').replace(/[–—]/g,'-').replace(/\s+/g,' ');
const names={
 kcal:/^(?:calories|energy|energi|kalorier)$/,protein:/^(?:protein|proteiner)$/,fat:/^(?:total fat|fat|fett)$/,carb:/^(?:total carbohydrate|carbohydrates?|karbohydrater?)$/,fiber:/^(?:dietary fiber|dietary fibre|kostfiber|fiber|fibre)$/,sat:/^(?:saturated fat|mettet fett)$/,mono:/^(?:monounsaturated fat|enumettet(?: fett)?)$/,poly:/^(?:polyunsaturated fat|flerumettet(?: fett)?)$/,
 potassium:/^(?:potassium|kalium)$/,magnesium:/^magnesium$/,calcium:/^(?:calcium|kalsium)$/,phosphorus:/^(?:phosphorus|fosfor)$/,zinc:/^(?:zinc|sink)$/,iron:/^(?:iron|jern)$/,selenium:/^(?:selenium|selen)$/,copper:/^(?:copper|kobber)$/,iodine:/^(?:iodine|jod)$/,sodium:/^(?:sodium|natrium)$/,
 a:/^vitamin a$/,b1:/^(?:vitamin\s*b1|b1|thiamine?|tiamin)$/,b2:/^(?:vitamin\s*b2|b2|riboflavin)$/,b3:/^(?:vitamin\s*b3|b3|niacin|niacinamide|nicotinamide|nikotinamid|nikotinsyre)$/,b5:/^(?:vitamin\s*b5|b5|pantothenic acid|pantotensyre)$/,b6:/^(?:vitamin\s*b6|b6|pyridoxine|pyridoksin)$/,b7:/^(?:vitamin\s*b7|b7|biotin)$/,b12:/^(?:vitamin\s*b12|b12|cobalamin|kobalamin|methylcobalamin|cyanocobalamin)$/,folate:/^(?:vitamin\s*b9|b9|folate|folic acid|folat|folsyre)$/,c:/^vitamin c$/,d:/^vitamin d[23]?$/,e:/^vitamin e$/,k:/^vitamin k[12]?$/,
 o3:/^(?:total\s+)?(?:omega[- ]?3(?: fatty acids|[ -]fettsyrer)?)(?: totalt| total)?$/,epa:/^(?:epa|eicosapentaenoic acid|eikosapentaensyre)$/,dha:/^(?:dha|docosahexaenoic acid|dokosaheksaensyre)$/,o3other:/^(?:other omega[- ]?3(?: fatty acids)?|andre omega[- ]?3(?:-fettsyrer)?)$/,o6:/^(?:omega[- ]?6(?: fatty acids|[ -]fettsyrer)?)$/
};
const extraAliases=[
 [/^(?:fish oil|fiskeolje)$/i,'Fiskeolje'],[/^(?:magnesium bisglycinate|magnesium glycinate|magnesiumbisglysinat)$/i,'Magnesiumbisglysinat'],[/^(?:magnesium citrate|magnesiumsitrat)$/i,'Magnesiumsitrat'],[/^(?:choline|kolin)$/i,'Kolin'],[/^(?:nac|n-acetyl(?: |-)?cysteine|n-acetylcystein)$/i,'NAC'],[/^(?:creatine(?: monohydrate)?|kreatin)$/i,'Kreatin'],[/^(?:glycine|glysin)$/i,'Glysin'],[/^(?:l-theanine|l-teanin)$/i,'L-teanin'],[/^(?:coenzyme q10|coq10|koenzym q10)$/i,'Koenzym Q10'],[/^(?:psyllium(?: husk)?|loppefrøskall)$/i,'Psyllium'],[/^(?:probiotic blend|probiotic complex)$/i,'Probiotikablanding']
];
const numberPattern='(?:\\d{1,3}(?:[ ,.]\\d{3})+|\\d+)(?:[.,]\\d+)?';
const amountRE=new RegExp('^('+numberPattern+')\\s*(mcg|µg|μg|ug|mg|g|iu|ie|kcal|cfu)(?![a-z])','i');
const unitMass={g:1000000,mg:1000,ug:1};
function number(raw,lang){
 let s=String(raw??'').trim().replace(/\u00a0/g,' ').replace(/ /g,'');
 if(!/^\d+(?:[.,]\d+)*$/.test(s))return null;
 if(s.includes(',')&&s.includes('.')){if(lang==='en'&&/^\d{1,3}(?:,\d{3})+\.\d+$/.test(s))s=s.replace(/,/g,'');else if(lang==='no'&&/^\d{1,3}(?:\.\d{3})+,\d+$/.test(s))s=s.replace(/\./g,'').replace(',','.');else return null}
 else if(s.includes(',')||s.includes('.')){let sep=s.includes(',')?',':'.',parts=s.split(sep);if(parts.length>2||parts[1]?.length===3){if((lang==='en'&&sep===',')||(lang==='no'&&sep==='.'&&parts.length>2)){if(!/^\d{1,3}(?:[,.]\d{3})+$/.test(s))return null;s=parts.join('')}else if(parts.length===2&&((lang==='no'&&sep===',')||(lang==='en'&&sep==='.')||sep==='.'&&lang==='no'))s=parts.join('.');else return null}else s=s.replace(',','.')}
 const n=Number(s);return Number.isFinite(n)&&n>=0&&n<=1e12?n:null;
}
function cleanUnit(s){return normalize(s).replace('mcg','ug').replace(/^ie$/,'iu')}
function keyFor(label,meta){let l=normalize(label).replace(/^\s*[-•*]+\s*/,'').replace(/\s*\([^)]*\)\s*/g,' ').replace(/\s+/g,' ').trim();return Object.keys(names).find(k=>meta[k]&&names[k].test(l))||Object.keys(meta).find(k=>normalize(meta[k][0])===l)}
function dose(raw,lang){let s=normalize(raw),m=s.match(/^(\d+)\s*(?:(?:veggie|vegetable|vegetarian|vegetariske?)\s+)?(capsules?|softgels?|tablets?|kaps(?:el|ler|eler)|tablett(?:er)?)(?:\b|$)/i);if(m&&+m[1]>0){let u=/table/.test(m[2])?'tablett':'kapsel';return {label:m[1]+' '+(u==='tablett'?(+m[1]===1?'tablett':'tabletter'):(+m[1]===1?'kapsel':'kapsler')),count:+m[1],unit:u}}
 let mass=s.match(new RegExp('^('+numberPattern+')\\s*(g|mg)(?:\\b|$)','i'))||s.match(new RegExp('\\(\\s*('+numberPattern+')\\s*(g|mg)\\s*\\)','i'));if(mass){let v=number(mass[1],lang);if(v>0)return {label:String(v).replace('.',',')+' '+mass[2],grams:v*(mass[2]==='mg'?.001:1)}}
 m=s.match(/^(\d+(?:[.,]\d+)?|\d+\/\d+)\s*(teaspoons?|tablespoons?|ts|ss|ml)\b/i);if(m){let u=/teaspoon|^ts$/.test(m[2])?'ts':/tablespoon|^ss$/.test(m[2])?'ss':'ml';return {label:m[1]+' '+u}}
 return null;
}
function translateUse(s){return String(s||'').replace(/^take\s+/i,'Ta ').replace(/\b(?:veggie |vegetable )?capsules?\b/gi,m=>/s$/i.test(m)?'kapsler':'kapsel').replace(/\bsoftgels?\b/gi,m=>/s$/i.test(m)?'kapsler':'kapsel').replace(/\btablets?\b/gi,m=>/s$/i.test(m)?'tabletter':'tablett').replace(/\bwith (?:a|an) meal\b/gi,'med et måltid').replace(/\bwith food\b/gi,'med mat').replace(/\bonce daily\b/gi,'én gang daglig').replace(/\btwice daily\b/gi,'to ganger daglig').replace(/\bdaily\b/gi,'daglig')}
function parse(text,meta,override=''){
 const raw=String(text||'').replace(/\r/g,'\n').replace(/\u00a0/g,' ').trim();if(!raw)throw Error('Lim inn produktinformasjon først.');if(raw.length>50000)throw Error('Teksten er for lang. Kopier produktnavn og næringsdeklarasjonen.');
 const lines=raw.split(/\n+/).map(x=>x.trim()).filter(Boolean).slice(0,800),en=/serving size|supplement facts|amount per serving|servings per container/i.test(raw),no=/innhold\s+(?:pr\.?|per)\s+dagsdose|porsjonsstørrelse|mengde per dose|næringsinnhold|doser per pak|dagsdose/i.test(raw),lang=en&&!no?'en':no&&!en?'no':'';
 const warnings=[],notes=[],n={},extras=[],conflicts=new Set(),seenExtra=new Map();
 const find=(re)=>lines.map((l,i)=>{let m=l.match(re);if(!m)return '';return (m[1]||lines[i+1]||'').trim()}).filter(Boolean);
 const declared=find(/^(?:serving size|porsjonsstørrelse|(?:anbefalt )?dagsdose|(?:innhold|mengde|næringsinnhold)\s+(?:per|pr\.?)\s+(?:dagsdose|døgndose|dose|porsjon)|amount per serving|dose(?:størrelse)?)\s*[:\t]?\s*(.*)$/i);
 const bases=declared.map(x=>dose(x,lang)).filter(Boolean),distinct=[...new Map(bases.map(x=>[x.label,x])).values()];
 let basis=override.trim()?dose(override,lang||'no'):distinct.length===1?distinct[0]:null;
 if(override.trim()&&distinct.length===1&&basis?.label!==distinct[0].label){basis=null;warnings.push('Dosegrunnlaget i teksten og feltet er forskjellig. Behold deklarert dose eller kopier riktig deklarasjon.');}
 if(distinct.length>1&&!override.trim())warnings.push('Flere forskjellige dosestørrelser – velg riktig grunnlag.');
 const per100=/(?:per|pr\.?)\s*100\s*g\b/i.test(raw);if(per100){basis=null;warnings.push('Teksten inneholder per 100 g. Kopier bare deklarasjonen per dose, eller registrer manuelt.')}
 if(!basis&&!per100)warnings.push('Dosegrunnlaget mangler eller er uklart. Skriv f.eks. 2 kapsler i feltet for dosegrunnlag.');
 const servings=find(/^(?:servings per container|doser per (?:pakke|pakning)|porsjoner per (?:pakke|pakning))\s*[:\t]?\s*(.*)$/i).map(x=>number(x,lang)).filter(x=>x>0);
 const servingsPerPack=[...new Set(servings)].length===1?servings[0]:null;
 const nameField=find(/^(?:produktnavn|product name|name|navn)\s*[:\t]\s*(.*)$/i);
 const brand=find(/^(?:brand|merke|merkenavn)\s*[:\t]\s*(.*)$/i)[0]||'';
 let name=nameField[0]||'';if(!name){let first=lines[0],candidate=first.match(new RegExp('^(.+?)\\s*[: ]\\s*'+numberPattern+'\\s*(?:mg|g|mcg|µg|μg|ug|iu|ie|kcal|cfu)\\b','i'));if(!(candidate&&keyFor(candidate[1],meta))&&!/^(?:https?:|supplement facts|nutrition facts|næringsinnhold|serving size|porsjonsstørrelse|amount per|mengde per|brand:|merke:|suggested use|price|pris|\d)/i.test(first)&&first.length<=180&&!amountRE.test(first)&&!keyFor(first,meta))name=first}
 if(brand&&name&&!normalize(name).includes(normalize(brand)))name=brand+' – '+name;
 let count=null;const countMatches=[];for(const l of [...nameField,name, ...find(/^(?:pakningsstørrelse|package size|size|antall i pakningen)\s*[:\t]\s*(.*)$/i)]){let m=l.match(/\b(\d+)\s*(?:veggie\s+|vegetable\s+|vegetariske\s+)?(capsules?|softgels?|tablets?|kapsler|tabletter)\b/i);if(m)countMatches.push({count:+m[1],unit:/table/.test(m[2].toLowerCase())?'tablett':'kapsel'})}
 if(basis?.count&&servingsPerPack&&Number.isInteger(basis.count*servingsPerPack))countMatches.push({count:basis.count*servingsPerPack,unit:basis.unit});
 let cs=[...new Map(countMatches.map(x=>[x.count+'|'+x.unit,x])).values()];if(cs.length===1)count=cs[0];else if(cs.length>1)warnings.push('Ulike pakningsstørrelser – kontroller antall manuelt.');
 let grams=null;for(const l of find(/^(?:net weight|nettoinnhold|pakningsvekt|nettovekt)\s*[:\t]\s*(.*)$/i)){let m=l.match(new RegExp('('+numberPattern+')\\s*(kg|g)\\b','i'));if(m){let v=number(m[1],lang);if(v>0&&(!grams||grams===v*(m[2].toLowerCase()==='kg'?1000:1)))grams=v*(m[2].toLowerCase()==='kg'?1000:1);else grams=null}}
 // A strength in a capsule product name is never assumed to be net package weight.
 if(count||basis?.count)grams=null;
 let price=null;const prices=[];for(const l of lines){let m=l.match(new RegExp('^(?:pris|price)?\\s*[:\\t]?\\s*(?:NOK|kr)\\s*('+numberPattern+')\\s*$','i'))||l.match(new RegExp('^(?:pris|price)?\\s*[:\\t]?\\s*('+numberPattern+')\\s*(?:NOK|kr)\\s*$','i'));if(m){let v=number(m[1],lang||'no');if(v!=null)prices.push(v)}}
 if([...new Set(prices)].length===1)price=prices[0];else if(prices.length>1)warnings.push('Flere priser funnet – fyll inn pris manuelt.');
 if(price===null&&/(?:USD|EUR|\$|€)/i.test(raw))warnings.push('Pris i annen valuta er ikke omregnet.');
 const usage=find(/^(?:suggested use|directions|anbefalt bruk|anbefalt dosering|anbefalt daglig dose)\s*[:\t]?\s*(.*)$/i)[0]||'';
 let inTable=false;const hasTable=lines.some(l=>/^(?:supplement facts|nutrition facts|næringsinnhold|næringsdeklarasjon|amount per serving|mengde per (?:dose|porsjon))\b/i.test(l));
 for(let i=0;i<lines.length;i++){
  let line=lines[i];const labelled=line.match(/^(.+?)\s*:\s*(?:prosent av referanseinntak|% daily value)\s*:\s*\d+(?:[.,]\d+)?\s*%\s*;?\s*(?:mengde|amount)\s*:\s*(.+)$/i);if(labelled)line=labelled[1]+' '+labelled[2];else line=line.replace(/^(.+?)\s*:\s*(?:mengde|amount)\s*:\s*(.+?)\s*;\s*(?:prosent av referanseinntak|% daily value)\s*:\s*\d+(?:[.,]\d+)?\s*%\s*$/i,'$1 $2');if(/^(?:supplement facts|nutrition facts|næringsinnhold|næringsdeklarasjon|amount per serving|mengde per (?:dose|porsjon))\b/i.test(line)){inTable=true;continue}
  if(/^(?:other ingredients|ingredients|ingredienser|suggested use|directions|warnings?|advarsel|anbefalt (?:bruk|dosering)|storage|oppbevaring)\b/i.test(line)){inTable=false;continue}
  if(/^(?:serving size|servings per container|porsjonsstørrelse|doser per|porsjoner per|daily value|%|pris|price|brand|merke|product name|produktnavn|dose|paknings|net weight)/i.test(line)||line===name||line===nameField[0])continue;
  let label='',amount='',tail='';
  // Copying tables may produce one tab-separated row or separate lines for each cell.
  let pattern=new RegExp('^(.+?)\\s*[:\\t ]\\s*([<>≤≥]?\\s*'+numberPattern+'\\s*(?:mcg|µg|μg|ug|mg|g|IU|IE|kcal|CFU)(?![a-z]))(.*)$','i'),m=line.replace(/\([^)]*\)/g,x=>' '.repeat(x.length)).match(pattern);
  if(m){label=m[1].trim();amount=m[2].trim();tail=line.slice(line.length-m[3].length).trim()}
  else if(/^(?:calories|kalorier)\s+\d+(?:[.,]\d+)?(?:\s+\d+%)?$/i.test(line)){label=line.split(/\s+/)[0];amount=line.split(/\s+/)[1]+' kcal'}
  else if(i+1<lines.length&&/^[<>≤≥]?\s*\d/.test(lines[i+1])&&amountRE.test(lines[i+1].replace(/^[<>≤≥]\s*/,''))){label=line;let m2=lines[++i].match(/^([<>≤≥]?\s*.+)$/);amount=m2[1];let q=amount.match(amountRE);if(q){tail=amount.slice(q[0].length).trim();amount=q[0]}}
  if(!label||label.length>110||/^\d/.test(label)||hasTable&&!inTable)continue;
  const key=keyFor(label,meta);let extraName=extraAliases.find(x=>x[0].test(normalize(label)))?.[1];
  if(!key&&!extraName&&!inTable)continue;
  if(/[<>≤≥]/.test(amount)){notes.push(label+': '+amount);continue}
  const m3=amount.match(amountRE);if(!m3)continue;let val=number(m3[1],lang),unit=cleanUnit(m3[2]);if(val==null){warnings.push('Uklart tall for '+label+'.');continue}
  if(tail&&new RegExp(numberPattern+'\\s*(?:mcg|µg|μg|ug|mg|g|iu|ie|kcal|cfu)\\b','i').test(tail.replace(/\([^)]*\)/g,''))){warnings.push('Flere mengder for '+label+' – ikke fylt inn.');continue}
  if(key){let target=cleanUnit(meta[key][1]),v=null;
   if(unitMass[unit]&&unitMass[target])v=val*unitMass[unit]/unitMass[target];else if(unit==='kcal'&&target==='kcal')v=val;else if(unit==='iu'&&key==='d'&&target==='ug')v=val/40;
   if(v==null||!Number.isFinite(v)||v>1e10){notes.push(label+': '+amount);continue}
   if(key==='folate'&&/dfe/i.test(tail))notes.push('Folat oppgitt som DFE: '+amount+' '+tail);
   if(conflicts.has(key))continue;if(n[key]!=null&&Math.abs(n[key]-v)>1e-8){delete n[key];conflicts.add(key);warnings.push('Ulike verdier for '+meta[key][0]+' – kontroller manuelt.')}else n[key]=+v.toFixed(8);
  }else if(['g','mg','ug','cfu'].includes(unit)&&!/(?:\bvitamin\b|^omega|^epa\b|^dha\b|daily value|^total|sugars?|sukker)/i.test(label)){let name=extraName||label;if(!name.trim())continue;let k=normalize(name)+'|'+unit,prev=seenExtra.get(k);if(prev&&prev.value!==val){seenExtra.delete(k);conflicts.add(k);warnings.push('Ulike verdier for '+name+'.')}else if(!conflicts.has(k))seenExtra.set(k,{name,value:val,unit})}
 }
 extras.push(...seenExtra.values());
 let perDose=null,packDoses=null;if(basis){if(servingsPerPack&&cs.length<=1)packDoses=servingsPerPack;else if(count&&basis.count&&count.unit===basis.unit&&count.count>=basis.count)packDoses=count.count/basis.count;else if(grams&&basis.grams&&grams>=basis.grams)packDoses=grams/basis.grams;if(price!=null&&packDoses>0)perDose=price/packDoses}
 return {name:name.slice(0,220),basis,n:basis?n:{},extras:basis?extras:[],notes,usage:translateUse(usage),count:count?.count||null,grams,perDose:perDose==null?null:+perDose.toFixed(4),packDoses,warnings,readCount:Object.keys(n).length+extras.length};
}
window.VCSupplementText={parse};
})();
