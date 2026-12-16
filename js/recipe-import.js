(()=>{'use strict';
function parseIngredient(raw){
 const line=String(raw||'').trim().replace(/^[-•]\s*/,'');
 const m=line.match(/^(\d+(?:[.,]\d+)?)\s*(kg|g|gram|kilogram)\s+(.+)$/i);
 if(m)return {name:m[3].trim(),g:Number(m[1].replace(',','.'))*(/^(kg|kilogram)$/i.test(m[2])?1000:1),raw:line};
 const end=line.match(/^(.+?)\s+(\d+(?:[.,]\d+)?)\s*(kg|g|gram|kilogram)$/i);
 if(end)return {name:end[1].trim(),g:Number(end[2].replace(',','.'))*(/^(kg|kilogram)$/i.test(end[3])?1000:1),raw:line};
 return {name:line,g:null,raw:line};
}
function parseRecipeText(text){
 let lines=String(text||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean),name='',count=null,unit='portion',notes=[],ingredients=[],mode='ingredients';
 for(const line of lines){let m=line.match(/^(\d+)\s*(porsjoner|porsjon|stykk|stk\.?)$/i);
 if(m){count=+m[1];unit=/stykk|stk/i.test(m[2])?'stk':'portion';continue}
 if(/^(ingredienser|ingredients)\s*:?$/i.test(line)){mode='ingredients';continue}
 if(/^(tilberedning|fremgangsmåte|slik gjør du|instructions)\s*:?$/i.test(line)){mode='notes';continue}
 if(mode==='notes'){notes.push(line);continue}
 if(!name&&!ingredients.length&&!/^[\d•-]/.test(line)&&!/\d\s*(kg|g|gram)\s*$/i.test(line)){name=line;continue}
 ingredients.push(parseIngredient(line));
 }
 return {name,count,unit,ingredients:ingredients.slice(0,100),notes:notes.join('\n')};
}
function structuredRecipe(data){
 const arr=Array.isArray(data.recipeIngredient)?data.recipeIngredient:[];
 let y=Array.isArray(data.recipeYield)?data.recipeYield[0]:data.recipeYield;
 let m=String(y??'').match(/^\s*(\d+)\s*(?:porsjoner?|servings?|stykk|stk\.?|pieces?)?\s*$/i);
 const notes=[];function walk(x){if(typeof x==='string')notes.push(x);else if(Array.isArray(x))x.forEach(walk);else if(x&&typeof x==='object'){if(x.itemListElement)walk(x.itemListElement);else if(typeof x.text==='string')notes.push(x.text)}}
 walk(data.recipeInstructions);return {name:String(data.name||'').slice(0,200),count:m?+m[1]:null,unit:/stykk|stk|pieces/i.test(String(y))?'stk':'portion',ingredients:arr.filter(x=>typeof x==='string').slice(0,100).map(parseIngredient),notes:notes.join('\n').slice(0,20000)};
}

async function fromURL(url){let response=await fetch('./api/recipe-info',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({url})});let data=await response.json();if(!response.ok)throw Error(data.error||'Kunne ikke hente oppskriften.');return structuredRecipe(data.recipe)}

async function fromFiles(files){
 files=Array.from(files||[]);if(!files.length||files.length>2)throw Error('Velg ett dokument eller opptil to bilder.');
 if(files.length===1&&/\.pdf$/i.test(files[0].name))return parseRecipeText(await VCDocumentImport.readPDF(files[0],'recipe'));
 if(files.length===1&&/\.(docx|xlsx)$/i.test(files[0].name))return parseRecipeText(await VCDocumentImport.readOffice(files[0],'recipe'));
 if(files.length===1&&/\.(txt|md|csv)$/i.test(files[0].name)){if(files[0].size>100000)throw Error('Tekstfilen er for stor.');return parseRecipeText(await files[0].text())}
 if(files.some(f=>!f.type.startsWith('image/')&&!/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)))throw Error('Velg bilder, tekstfil, DOCX, XLSX eller PDF.');
 const images=await Promise.all(files.map(f=>VCAILabelTest.imageData(f)));VCAILabelTest.useBudget();
 const response=await fetch('./api/recipe-scan',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({images})});
 const d=await response.json();if(!response.ok)throw Error(d.error||'Kunne ikke lese oppskriften.');return structuredRecipe(d.recipe);
}

window.VCRecipeImport={parseRecipeText,parseIngredient,structuredRecipe,fromURL,fromFiles};})();
