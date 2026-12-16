(()=>{'use strict';
const defs={"food":{"name":"Kosthold","steps":[{"title":"Start med matvarene dine","text":"I Bibliotek kan du velge fra Matvaretabellen eller registrere egne matvarer og tilskudd. Ved registrering kan du bruke en støttet nettbutikklenke, produktbilder eller fylle inn informasjonen selv. Kontroller alltid næringsverdiene før du lagrer.","action":"foodLibrary"},{"title":"Oppskrifter du allerede bruker","text":"Under Bibliotek → Oppskrifter kan du opprette en oppskrift eller importere fra en støttet oppskriftslenke, tekst eller bilder. Kontroller ingrediensene, mengdene og antall porsjoner. Word, Excel og tekstbasert PDF har også importvalg, men dokumentlesingen er foreløpig ikke ferdig testet."},{"title":"Matplan og personlige mål","text":"Legg matvarer og oppskrifter inn i matplanen. Registrer det du faktisk spiser, for eksempel to stykker av en oppskrift. Næringsmål kan angis i profilen; du kan bruke matplanen også uten å ha satt mål.","action":"profile"}]},"training":{"name":"Trening","steps":[{"title":"Bruk et program du har fra før","text":"Åpne Programmer og velg Importer treningsprogram. Du kan lime inn tekst, velge bilder eller en tekstfil. Importer én økt om gangen og kontroller sett og repetisjoner. Word, Excel og PDF har også filvalg, men dokumentlesingen er foreløpig ikke ferdig testet.","action":"programs"},{"title":"Bygg ditt eget øvelsesbibliotek","text":"Under Øvelser kan du finne eksisterende øvelser, registrere egne eller importere en liste. Gjenbruk en passende øvelse fremfor å lage duplikater.","action":"exercises"},{"title":"Planlegg og registrer","text":"Velg treningsprogram for hver ukedag i Programmer. Under Treningsdag registrerer du faktisk belastning, repetisjoner eller sekunder. Du trenger ikke å angi et personlig mål for å komme i gang."}]},"health":{"name":"Helse","steps":[{"title":"Velg det du vil følge","text":"Innstillingene for målinger lar deg velge hvilke målinger du ønsker og hvor ofte de skal registreres. Du trenger ikke fylle inn alle.","action":"healthConfig"},{"title":"Registrer målinger","text":"Bruk + Målinger for å registrere nye verdier. Velg en måling for å se graf og historikk. Måleverdier kan registreres selv om du ikke har definert et mål.","action":"healthBatch"},{"title":"Personlige mål","text":"I profilen kan du legge inn eller endre personlige mål og grunnopplysninger. Helsefanen fungerer også uten disse.","action":"profile"}]},"finance":{"name":"Økonomi","steps":[{"title":"Start med inntektene","text":"Trykk på Inntekter for å registrere eller redigere inntekten din. Fyll inn det du kjenner til; du trenger ikke et komplett budsjett for å starte."},{"title":"Legg inn utgifter","text":"Trykk på Utgifter for å registrere faste og variable beløp. Matkostnader fra matplanen vises i budsjettet når priser er kjent. Ufullstendige beløp markeres i oversikten."},{"title":"Følg utviklingen","text":"Velg dag, uke, måned eller år for å se budsjettet. Du kan også registrere sparing og lån. Oppdater opplysningene etter hvert som du får dem."}]}};

const key='vc-beta1-vk-guide-v1',ids={food:'cal-content',training:'training-test',health:'health-test',finance:'finance-test'};
let active=null,pending=null;
function load(){try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}
function status(area){const v=load()[area];return v&&typeof v==='object'?v:{step:0,state:'new'}}
function write(area,state,step){try{let x=load();x[area]={state,step};localStorage.setItem(key,JSON.stringify(x))}catch{}}
function stepIndex(area,n){return Math.max(0,Math.min(defs[area].steps.length-1,Number.isInteger(n)?n:0))}
function visibleArea(){return Object.keys(ids).find(k=>!document.getElementById(ids[k])?.hidden&&document.getElementById(ids[k]))||null}
function canOpen(area){return defs[area]&&VKAreas.has(area)&&visibleArea()===area&&!document.getElementById('dialog').open}
function closeGuide(state='paused'){if(!active)return;write(active.area,state,active.step);active=null;closeModal()}
function action(k){
 closeGuide('paused');
 if(k==='profile')VKProfile.open(false);
 else if(k==='programs')VKTraining.tab(1);
 else if(k==='exercises')VKTraining.tab(2);
 else if(k==='foodLibrary')VKCalendar.dashboardProducts();
 else if(k==='healthConfig')VKHealth.config();
 else if(k==='healthBatch')VKHealth.batch(false);
}
const actionNames={profile:'Åpne profil',programs:'Åpne programmer',exercises:'Åpne øvelser',foodLibrary:'Åpne bibliotek',healthConfig:'Velg målinger',healthBatch:'Registrer målinger'};
function render(){
 if(!active)return;const {area,step}=active,d=defs[area],s=d.steps[step],last=step===d.steps.length-1;
 write(area,'paused',step);
 modal('Kom i gang med '+d.name,'<div id="vc-guide-panel" class="vc-guide-panel"><small class="vc-guide-progress">Trinn '+(step+1)+' av '+d.steps.length+'</small><progress max="'+d.steps.length+'" value="'+(step+1)+'" aria-label="Fremdrift"></progress><h3>'+s.title+'</h3><p>'+s.text+'</p>'+(s.action?'<button type="button" id="vc-guide-action">'+actionNames[s.action]+'</button>':'')+'<div class="vc-guide-buttons"><button type="button" id="vc-guide-skip">Hopp over</button>'+(step?'<button type="button" id="vc-guide-prev">Tilbake</button>':'')+'<button type="button" class="fin-primary" id="vc-guide-next">'+(last?'Ferdig':'Neste')+'</button></div><button type="button" class="vc-guide-restart" id="vc-guide-restart">Start på nytt</button></div>');
 const $=id=>document.getElementById(id);
 $('vc-guide-skip').onclick=()=>closeGuide('skipped');
 $('vc-guide-next').onclick=()=>{if(last)closeGuide('done');else{active.step++;render()}};
 if($('vc-guide-prev'))$('vc-guide-prev').onclick=()=>{active.step--;render()};
 $('vc-guide-restart').onclick=()=>{active.step=0;render()};
 if(s.action)$('vc-guide-action').onclick=()=>action(s.action);
}
function open(area,manual=false){
 if(!canOpen(area))return false;const s=status(area);if(!manual&&s.state!=='new')return false;
 active={area,step:manual&&s.state==='paused'?stepIndex(area,s.step):0};render();return true
}
function entered(area){if(pending)clearTimeout(pending);if(!defs[area])return;pending=setTimeout(()=>{pending=null;open(area,false)},0)}
function attach(){
 const area=visibleArea();if(!area||!VKAreas.has(area))return;const root=document.getElementById(ids[area]),heading=root.querySelector('.cal-title h1');if(!heading||heading.parentElement.querySelector('[data-vc-guide]'))return;
 const b=document.createElement('button');b.type='button';b.className='vc-guide-help';b.dataset.vcGuide=area;b.textContent='?';b.title='Veiledning: '+defs[area].name;b.setAttribute('aria-label',b.title);b.onclick=()=>open(area,true);heading.insertAdjacentElement('afterend',b)
}
function menu(){
 const d=document.getElementById('dialog');if(d.open)closeModal();
 const area=visibleArea();if(area){open(area,true);return}
 modal('Veiledning','<div id="vc-guide-menu" class="dash-settings">'+Object.keys(defs).filter(VKAreas.has).map(k=>'<button type="button" data-guide-area="'+k+'">'+defs[k].name+' ›</button>').join('')+'</div>');
 document.getElementById('vc-guide-menu').querySelectorAll('[data-guide-area]').forEach(b=>b.onclick=()=>{let k=b.dataset.guideArea;closeModal();switchTest(k);if(pending){clearTimeout(pending);pending=null}if(!open(k,true))toast('Åpne veiledningen med spørsmålstegnet i fanen.')})
}
function init(){
 const root=document.querySelector('main');if(root){new MutationObserver(attach).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});attach()}
 document.getElementById('dialog').addEventListener('close',()=>{if(active&&!document.getElementById('dialog').open){write(active.area,'paused',active.step);active=null}});
}
window.VCGuide={entered,open,menu,init};

})();
