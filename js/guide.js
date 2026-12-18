(()=>{'use strict';
const defs={"food":{"name":"Kosthold","steps":[["[data-food-view=\"plan\"]","Planlegg og registrer måltider."],["[data-food-view=\"library\"]","Finn matvarer, oppskrifter og tilskudd."]]},"food.plan":{"name":"Matplan","steps":[["[data-add]","Legg til et måltid."],["[data-plan-menu]","Her finner du gjentakelse og kopiering."],["[data-food-view=\"library\"]","Åpne biblioteket."]]},"food.library":{"name":"Bibliotek","steps":[["[data-library-kind=\"food\"]","Finn og registrer matvarer."],["[data-library-kind=\"recipe\"]","Opprett eller importer oppskrifter."],["[data-library-kind=\"templates\"]","Gjenbruk måltidsmaler."],["[data-library-kind=\"supp\"]","Registrer kosttilskudd."]]},"food.food":{"name":"Matvarer","steps":[["#library-new","Registrer med nettlenke, bilde eller manuelt."],["#library-search","Søk etter en matvare."]]},"food.recipe":{"name":"Oppskrifter","steps":[["#library-new","Opprett eller importer en oppskrift."],["#library-search","Finn lagrede oppskrifter."]]},"food.supp":{"name":"Tilskudd","steps":[["#library-new","Registrer et tilskudd med lenke eller bilde."],["#library-search","Finn lagrede tilskudd."]]},"food.templates":{"name":"Måltidsmaler","steps":[["#library-new","Lag en måltidsmal."],["#library-search","Finn en lagret mal."]]},"training":{"name":"Trening","steps":[[".vkt-tabs button:nth-child(1)","Registrer dagens treningsøkt."],[".vkt-tabs button:nth-child(2)","Opprett eller importer treningsprogrammer."],[".vkt-tabs button:nth-child(3)","Finn og registrer øvelser."]]},"training.day":{"name":"Treningsdag","steps":[["button[onclick=\"VKTraining.changeDay()\"]","Velg dagens treningsprogram."],["button[onclick=\"VKTraining.finish()\"]","Lagre gjennomført trening."]]},"training.programs":{"name":"Programmer","steps":[["button[onclick=\"VKTraining.importProgram()\"]","Importer tekst, bilde eller dokument."],["button[onclick^=\"VKTraining.editPlan(\"]","Rediger øvelser og sett."],[".vkt-schedule select","Velg faste treningsdager."]]},"training.exercises":{"name":"Øvelser","steps":[["button[onclick=\"VKTraining.newExercise()\"]","Registrer en egen øvelse."],["button[onclick=\"VKTraining.importProgram(true)\"]","Importer øvelser fra en liste."],["input[placeholder=\"Søk etter øvelse\"]","Finn en øvelse i biblioteket."]]},"health":{"name":"Helse","steps":[["[data-hconfig]","Velg målinger og måleintervaller."],["[data-batch]","Registrer nye målinger."],["[data-metric]","Se utviklingen for en måling."]]},"finance":{"name":"Økonomi","steps":[["[data-action=\"income-menu\"]","Registrer inntekter."],["[data-action=\"expense-menu\"]","Registrer utgifter."],["[data-action=\"saving\"]","Opprett et sparemål."]]}};

const key='vc-beta1-vk-guide-v2',ids={food:'cal-content',training:'training-test',health:'health-test',finance:'finance-test'};
let active=null,layer=null,pending=0,observed=null,frame=0,manualArea=null,previousFocus=null;const openedThisPage=new Set();
function load(){try{const x=JSON.parse(localStorage.getItem(key)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}
function write(k,state,step){try{const x=load();x[k]={state,step};localStorage.setItem(key,JSON.stringify(x))}catch{}}
function visibleArea(){return Object.keys(ids).find(k=>{let e=document.getElementById(ids[k]);return e&&!e.hidden})||null}
function view(area){let root=document.getElementById(ids[area]);if(!root)return area;if(area==='training'){let i=[...root.querySelectorAll('.vkt-tabs button')].findIndex(b=>b.classList.contains('active'));return ['training.day','training.programs','training.exercises'][i]||area}if(area==='food'){if(root.querySelector('[data-food-view="library"].active')){let k=root.querySelector('[data-library-kind].active')?.dataset.libraryKind;return k?'food.'+k:'food.library'}return 'food.plan'}return area}
function available(k){const area=k.split('.')[0],root=document.getElementById(ids[area]);if(!root||root.hidden)return [];return defs[k].steps.map(([sel,text])=>({sel,text,target:[...root.querySelectorAll(sel)].find(e=>e.getClientRects().length&&!e.closest('[hidden]'))})).filter(s=>s.target)}
function canOpen(k){let area=k.split('.')[0];return !!defs[k]&&visibleArea()===area&&VKAreas.has(area)&&!document.getElementById('dialog').open&&!active}
function removeLayer(){if(layer){layer.remove();layer=null}document.body.classList.remove('vc-guide-running');if(previousFocus?.isConnected)previousFocus.focus({preventScroll:true});previousFocus=null}
function finish(state='done'){if(!active)return;write(active.k,state,active.i);active=null;removeLayer()}
function scrollTarget(el){const r=el.getBoundingClientRect(),h=window.visualViewport?.height||innerHeight;if(r.top<12||r.bottom>h-(layer?.querySelector('.vc-guide-nav')?.getBoundingClientRect().height||120)-32)el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'})}
function layout(){
 frame=0;if(!active||!layer)return;if(document.getElementById('dialog').open||visibleArea()!==active.k.split('.')[0])return finish('paused');
 const steps=available(active.k);if(!steps.length)return finish('paused');let step=steps[Math.min(active.i,steps.length-1)],r=step.target.getBoundingClientRect();
 const w=window.visualViewport?.width||innerWidth,h=window.visualViewport?.height||innerHeight,ox=window.visualViewport?.offsetLeft||0,oy=window.visualViewport?.offsetTop||0;
 const left=Math.max(0,r.left-4),top=Math.max(0,r.top-4),right=Math.min(w,r.right+4),bottom=Math.min(h,r.bottom+4);
 const hole=layer.querySelector('.vc-guide-hole');Object.assign(hole.style,{left:left+'px',top:top+'px',width:Math.max(0,right-left)+'px',height:Math.max(0,bottom-top)+'px'});
 const bubble=layer.querySelector('.vc-guide-bubble');bubble.textContent=step.text;bubble.style.width=Math.min(w-24,Math.max(106,Math.min(164,r.width+12)))+'px';
 const bar=layer.querySelector('.vc-guide-nav'),app=document.querySelector('main'),ar=app?.getBoundingClientRect();const nl=Math.max(0,ar?.left??0),nr=Math.min(w,ar?.right??w);bar.style.setProperty('--guide-nav-left',nl+'px');bar.style.setProperty('--guide-nav-width',Math.max(0,nr-nl)+'px');const bh=bar.getBoundingClientRect().height;
 const bw=bubble.offsetWidth,bheight=bubble.offsetHeight,cx=(r.left+r.right)/2,bx=Math.max(12,Math.min(w-bw-12,cx-bw/2));
 let below=bottom+10+bheight<h-bh-20,by=below?bottom+10:top-bheight-10;
 by=Math.max(8,Math.min(h-bh-bheight-18,by));bubble.classList.toggle('above',!below);bubble.style.left=bx+'px';bubble.style.top=by+'px';bubble.style.setProperty('--arrow-x',Math.max(9,Math.min(bw-9,cx-bx))+'px');
 layer.querySelector('[data-guide-count]').textContent=(Math.min(active.i,steps.length-1)+1)+' / '+steps.length;
 layer.querySelector('[data-guide-next]').textContent=active.i>=steps.length-1?'Ferdig':'Neste';
 layer.querySelector('[data-guide-prev]').disabled=active.i===0;
}
function queueLayout(){if(!frame)frame=requestAnimationFrame(layout)}
function showStep(){let steps=available(active.k);if(!steps.length)return finish('paused');active.i=Math.max(0,Math.min(active.i,steps.length-1));write(active.k,'paused',active.i);scrollTarget(steps[active.i].target);layout();queueLayout()}
function autoEligible(k){const old=load()[k];return !openedThisPage.has(k)&&(!old||old.state==='paused')}
function open(k,manual=false){
 if(!canOpen(k))return false;let steps=available(k);if(!steps.length)return false;let old=load()[k];if(!manual&&!autoEligible(k))return false;openedThisPage.add(k);
 previousFocus=document.activeElement;active={k,i:old?.state==='paused'?Math.max(0,Math.min(Number(old.step)||0,steps.length-1)):0};
 layer=document.createElement('div');layer.className='vc-guide-layer';layer.setAttribute('role','dialog');layer.setAttribute('aria-label','Veiledning: '+defs[k].name);layer.innerHTML='<div class="vc-guide-hole"></div><div class="vc-guide-bubble" role="status" aria-live="polite"></div><div class="vc-guide-nav"><div class="vc-guide-meta"><button type="button" data-guide-prev aria-label="Forrige trinn">‹</button><span data-guide-count></span><button type="button" data-guide-restart aria-label="Start på nytt">↺</button></div><div class="vc-guide-actions"><button type="button" data-guide-skip>Hopp over</button><button type="button" data-guide-next>Neste</button></div></div>';
 document.body.append(layer);document.body.classList.add('vc-guide-running');
 layer.querySelector('[data-guide-skip]').onclick=()=>finish('skipped');
 layer.querySelector('[data-guide-prev]').onclick=()=>{active.i--;showStep()};
 layer.querySelector('[data-guide-restart]').onclick=()=>{active.i=0;showStep()};
 layer.querySelector('[data-guide-next]').onclick=()=>{if(active.i>=available(k).length-1)finish();else{active.i++;showStep()}};
 showStep();layer?.querySelector('[data-guide-next]')?.focus({preventScroll:true});return true
}
function attach(){let area=visibleArea();if(!area)return;let root=document.getElementById(ids[area]),heading=root.querySelector('.cal-title h1');if(!heading||heading.parentElement.querySelector('[data-vc-guide]'))return;let b=document.createElement('button');b.type='button';b.className='vc-guide-help';b.dataset.vcGuide=area;b.textContent='?';b.setAttribute('aria-label','Åpne veiledning');b.onclick=()=>open(view(area),true)||open(area,true);const group=document.createElement('span');group.className='vc-guide-heading';heading.insertAdjacentElement('beforebegin',group);group.append(heading,b)}
function check(){
 attach();let area=visibleArea(),v=area?view(area):null,previous=observed;observed=v;
 if(active){queueLayout();return}
 if(!area||document.getElementById('dialog').open)return;
 if(manualArea===area){manualArea=null;open(area,true);return}
 if(autoEligible(area)&&open(area))return;
 if(v!==area&&defs[v]&&load()[v]?.state==='paused'&&autoEligible(v)&&open(v))return;
 if(previous&&previous!==v&&previous.split('.')[0]===area){
 if(area==='food'&&previous==='food.plan'&&v!=='food.plan'&&autoEligible('food.library')){open('food.library');return}
 if(defs[v]&&autoEligible(v))open(v);
 }
}
function schedule(){clearTimeout(pending);pending=setTimeout(check,60)}
function entered(area){if(active&&area!==active.k.split('.')[0])finish('paused');schedule()}
function menu(){if(active)finish('paused');let d=document.getElementById('dialog');if(d.open)closeModal();modal('Veiledning','<div id="vc-guide-menu" class="dash-settings">'+Object.keys(ids).filter(VKAreas.has).map(k=>'<button type="button" data-guide-area="'+k+'">'+defs[k].name+' ›</button>').join('')+'</div>');document.querySelectorAll('[data-guide-area]').forEach(b=>b.onclick=()=>{let k=b.dataset.guideArea;closeModal();manualArea=k;switchTest(k);schedule()})}
function init(){let root=document.querySelector('main');if(root)new MutationObserver(schedule).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});document.getElementById('dialog').addEventListener('close',schedule);window.addEventListener('resize',queueLayout);window.addEventListener('scroll',queueLayout,{passive:true,capture:true});window.visualViewport?.addEventListener('resize',queueLayout);window.visualViewport?.addEventListener('scroll',queueLayout);document.addEventListener('keydown',e=>{if(!active)return;if(e.key==='Escape'){e.preventDefault();finish('paused')}else if(e.key==='Tab'&&layer){const a=[...layer.querySelectorAll('button:not(:disabled)')],i=a.indexOf(document.activeElement);e.preventDefault();a[(i+(e.shiftKey?-1:1)+a.length)%a.length]?.focus()}});schedule()}
window.VCGuide={entered,open,menu,init};

})();
