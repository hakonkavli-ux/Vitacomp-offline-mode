(()=>{const root=document.getElementById('health-test'),key='vc-beta1-vk-alpha4-health-2',seed={"records": [], "custom": [], "intervals": {}, "labs": [], "notes": []};let data;try{data=JSON.parse(localStorage.getItem(key))||seed}catch{data=seed}data.labs??=[];const defs=[['weight','Vekt','kg'],['bmi','BMI',''],['restPulse','Hvilepuls','bpm'],['hrv','HRV','ms'],['waist','Midjemål','cm'],['fat','Fettprosent','%'],['muscle','Muskelmasse','kg'],['systolic','Blodtrykk øvre','mmHg'],['diastolic','Blodtrykk nedre','mmHg'],['sleep','Søvn','timer'],['activity','Aktivitet','min'],['energy','Energi','1–10'],['stress','Stress','1–10']];let period='Måned',anchor=new Date().toLocaleDateString('sv-SE'),selected='weight',expanded=false,labExpanded=false,noteExpanded=false;const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fmt=x=>Number(x).toLocaleString('nb-NO',{useGrouping:false,maximumFractionDigits:2}),today=()=>{let d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`},all=()=>defs.concat(data.custom),uid=()=>crypto.randomUUID?.()||String(Date.now()+Math.random());data.schedule ||= {enabled:['weight','bmi','fat','waist','restPulse','hrv','muscle','systolic','diastolic','sleep','activity','energy','stress'],frequency:'month',day:1,weekday:0,manual:['weight','waist','restPulse','hrv'],skip:{},snooze:''};
const sch=data.schedule;const active=()=>all().filter(x=>sch.enabled.includes(x[0]));
function dueDate(){let t=today(),d=new Date(t+'T12:00:00');if(sch.frequency==='week'){d.setDate(d.getDate()-(d.getDay()-Number(sch.weekday)+7)%7)}else{let day=Math.max(1,Math.min(31,Number(sch.day)||1));let last=()=>new Date(d.getFullYear(),d.getMonth()+1,0).getDate();if(d.getDate()<Math.min(day,last()))d.setMonth(d.getMonth()-1,1);d.setDate(Math.min(day,last()))}return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function pending(){let dt=dueDate();return active().filter(([k])=>sch.manual.includes(k)&&k!=='bmi'&&!(k==='fat'&&sch.fatMode!=='manual')&&sch.skip[k]!==dt&&!records(k).some(r=>!r.demo&&r.date>=dt&&r.date<=today()))}
function save(){localStorage.setItem(key,JSON.stringify(data));render();homeBadge()}
function config(){let d=document.getElementById('dialog'),fromSettings=!!window.VCSettingsReturn;modal('Mine målinger',`<form class="fin-form"><label>Fast måledag<select name="frequency"><option value="month" ${sch.frequency==='month'?'selected':''}>Månedlig</option><option value="week" ${sch.frequency==='week'?'selected':''}>Ukentlig</option></select></label><label data-month>Dag i måneden (1–31)<input type="number" min="1" max="31" name="day" value="${sch.day}" required><small>I kortere måneder brukes siste dag i måneden.</small></label><label data-week>Ukedag<select name="weekday">${['Søndag','Mandag','Tirsdag','Onsdag','Torsdag','Fredag','Lørdag'].map((n,i)=>`<option value="${i}" ${+sch.weekday===i?'selected':''}>${n}</option>`).join('')}</select></label><label>Fettprosent<select name="fatMode"><option value="auto" ${sch.fatMode!=='manual'?'selected':''}>Beregnet anslag</option><option value="manual" ${sch.fatMode==='manual'?'selected':''}>Egen måling</option></select></label><div class="hconfig"><b>Måling</b><b>Synlig</b><b>På måledag</b>${all().map(([k,n])=>`<span>${esc(n)}</span><input aria-label="Vis ${esc(n)}" type="checkbox" name="enabled" value="${esc(k)}" ${sch.enabled.includes(k)?'checked':''}><input aria-label="På måledag ${esc(n)}" type="checkbox" name="manual" value="${esc(k)}" ${sch.manual.includes(k)?'checked':''} ${k==='bmi'?'disabled':''}>`).join('')}</div><button class="fin-primary">Lagre</button></form>`);let freq=d.querySelector('[name=frequency]');let toggleDay=()=>{d.querySelector('[data-month]').hidden=freq.value!=='month';d.querySelector('[data-week]').hidden=freq.value!=='week'};freq.onchange=toggleDay;toggleDay();d.querySelector('form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);Object.assign(sch,{frequency:f.get('frequency'),day:+f.get('day'),weekday:+f.get('weekday'),fatMode:f.get('fatMode'),enabled:f.getAll('enabled'),manual:f.getAll('manual')});save();if(fromSettings)VKDashboard.settings();else closeModal()}}
function batch(onlyDue=true){let items=onlyDue?pending():active().filter(([k])=>k!=='bmi'&&!(k==='fat'&&sch.fatMode!=='manual'));let d=document.getElementById('dialog');if(!items.length){toast('Ingen målinger venter');return}d.innerHTML=`<div class="fin-head"><h3>${onlyDue?'Din måledag':'Registrer målinger'}</h3><button type="button" id="hc">×</button></div><form class="fin-form"><small>Fyll inn det du har målt. Målinger som allerede er registrert etter siste måledag vises ikke her. Tomme felt beholdes uendret.</small>${items.map(([k,n,u])=>{let prev=records(k).filter(x=>!x.demo&&x.date<=today()).at(-1);return `<label class="hbatch"><span><b>${esc(n)}</b><small>Forrige: ${prev?fmt(prev.value)+' '+esc(u):'–'}</small></span><input aria-label="${esc(n)}" name="${esc(k)}" type="number" min="${['energy','stress'].includes(k)?1:0}" ${['energy','stress'].includes(k)?'max="10" step="1"':'step="any"'} placeholder="–"><small>${esc(u)}</small></label>`}).join('')}<small>BMI og eventuelt beregnet fettprosent oppdateres automatisk.</small><button class="fin-primary">Lagre målinger</button>${onlyDue?'<button type="button" id="hsnooze">Minn meg i morgen</button><button type="button" id="hskip">Hopp over denne måledagen</button>':''}</form>`;d.showModal();d.querySelector('#hc').onclick=()=>d.close();d.querySelector('form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),dt=today();for(let [k] of items){let v=f.get(k);if(v!==''&&Number.isFinite(Number(v))){data.records=data.records.filter(r=>r.demo||r.metric!==k||r.date!==dt);data.records.push({id:uid(),metric:k,date:dt,value:Number(v)});if(k==='weight'||k==='restPulse'){let p={...profileData(),[k==='weight'?'weight':'restPulse']:Number(v)};saveProfile(p);window.save?.()}}}d.close();save()};if(onlyDue){d.querySelector('#hsnooze').onclick=()=>{sch.snooze=today();d.close();save()};d.querySelector('#hskip').onclick=()=>{for(let [k] of items)sch.skip[k]=dueDate();d.close();save()}}}
function homeBadge(){let el=document.getElementById('health-home-reminder');if(!el)return;let n=pending().length;el.classList.toggle('health-tile-due',n>0);const reminder=el.querySelector('.dash-reminder');if(reminder)reminder.textContent=n?n+' målinger venter':'Ingen planlagte målinger venter'}
let lastPopup='';function homeOpen(){homeBadge();if(pending().length&&sch.snooze!==today()&&lastPopup!==today()&&!document.getElementById('dialog').open){lastPopup=today();batch()}}
function records(k){if(k==='fat'&&sch.fatMode!=='manual'){let p=profileData();if(!p.age||!p.height||!['man','woman'].includes(p.sex))return [];return records('bmi').map(x=>({...x,value:Math.max(0,1.2*x.value+.23*Number(p.age)-10.8*(p.sex==='man'?1:0)-5.4),estimated:true}))}if(k==='bmi'){let h=Number(profileData().height||177)/100;return records('weight').map(x=>({...x,value:x.value/(h*h)}))}return data.records.filter(x=>x.metric===k).sort((a,b)=>a.date.localeCompare(b.date))}function buckets(){let [start,end]=VKCalendar.range(period,anchor), count=period==='Uke'?8:period==='Måned'?6:5;let out=[];for(let i=count-1;i>=0;i--){let d=VKCalendar.shift(period,start,-i),[s,e]=VKCalendar.range(period,d);out.push({s,e,label:period==='Uke'?'U'+VKCalendar.isoWeek(s)[1]:period==='Måned'?new Date(s+'T12:00:00').toLocaleDateString('nb-NO',{month:'short'}):s.slice(0,4)})}return out}
function status(k,r){let real=r.filter(x=>!x.demo),a=real.at(-1),b=real.at(-2),p=profileData();if(!a)return 'neutral';let v=a.value;if(k==='weight'){let target=Number(p.targetWeight);if(!(target>0))return 'neutral';if(Math.abs(v-target)<.5)return 'good';if(!b)return 'neutral';let diff=Math.abs(v-target)-Math.abs(b.value-target);return diff>.5?'bad':diff<-.2?'good':'warn'}if(k==='bmi')return v<18.5||v>=30?'bad':v>=25?'warn':'good';if(k==='restPulse')return v<40||v>100?'bad':v<60?'neutral':'good';if(k==='waist'&&['man','woman'].includes(p.sex)){let limits=p.sex==='man'?[94,102]:[80,88];return v>=limits[1]?'bad':v>=limits[0]?'warn':'good'}if(k==='systolic')return v>=140?'bad':v>=120?'warn':'neutral';if(k==='diastolic')return v>=90?'bad':v>=80?'warn':'neutral';if(k==='hrv'&&real.length>=5){let base=real.slice(-8,-1).reduce((n,x)=>n+x.value,0)/real.slice(-8,-1).length;return v<base*.7?'bad':v<base*.9?'warn':'good'}return 'neutral'}
function chartFrame(ticks){
 const W=labChartWidth(),H=Math.round(Math.min(340,Math.max(230,W*.46)));
 const margin=Math.max(20,Math.min(72,Math.ceil(Math.max(1,...ticks.map(t=>String(t).length))*6.5+8)));
 return {W,H,L:margin,R:W-margin,T:28,B:H-28,C:W/2};
}
function chartScale(min,max){
 const span=max-min||Math.max(Math.abs(max)*.15,.01),base=10**Math.floor(Math.log10(span/4)),step=([1,2,2.5,5,10].find(n=>n*base>=span/4)||10)*base;
 let lo=Math.floor(min/step)*step,hi=Math.ceil(max/step)*step;if(hi<=lo)hi=lo+step;if(min===max&&min>=0)lo=Math.max(0,lo-step);
 const tick=v=>v.toLocaleString('nb-NO',{maximumFractionDigits:Math.min(12,Math.max(0,-Math.floor(Math.log10(step))+1)),useGrouping:false});
 const ticks=Array.from({length:Math.round((hi-lo)/step)+1},(_,i)=>({v:lo+i*step, text:tick(lo+i*step)}));
 return {lo,hi,ticks};
}
function chartGrid(frame,scale,y){
 return scale.ticks.map(t=>'<line x1="'+frame.L+'" x2="'+frame.R+'" y1="'+y(t.v)+'" y2="'+y(t.v)+'" stroke="var(--vk-chart-grid,#ddd)"/><text x="'+(frame.L-5)+'" y="'+(y(t.v)+3)+'" text-anchor="end" font-size="11" fill="var(--vk-chart-text)">'+esc(t.text)+'</text>').join('');
}
let healthChartRenderedWidth=0;
function healthPoints(r,bs){return bs.map(b=>{let a=r.filter(x=>x.date>=b.s&&x.date<b.e);return a.length?{v:a.reduce((n,x)=>n+x.value,0)/a.length,demo:a.some(x=>x.demo),rows:a}:null})}
function healthAxisLayout(bs,frame){const n=bs.length,step=n>1?(frame.R-frame.L)/(n-1):Infinity,maxWidth=Math.max(0,...bs.map(b=>String(b.label).length*6.6+4)),stagger=step<maxWidth;return {stagger,labels:bs.map((b,i)=>({label:b.label,x:n===1?frame.C:frame.L+i*step,y:frame.H-(stagger?(i%2===0?20:7):8)}))}}
function graph(r,bs,unit){
 healthChartRenderedWidth=labChartWidth();
 let points=healthPoints(r,bs),vals=points.filter(Boolean).map(a=>a.v);if(!vals.length)return '<div class="health-empty">Ingen målinger i perioden</div>';
 let lo=Math.min(...vals),hi=Math.max(...vals),pad=Math.max((hi-lo)*.15,Math.abs(hi)*.02,.1);lo-=pad;hi+=pad;
 if(selected==='weight'){let c=(lo+hi)/2;lo=Math.floor(Math.min(lo,c-2.5));hi=Math.ceil(Math.max(hi,c+2.5))}
 if(['energy','stress'].includes(selected)){lo=0;hi=10}if(['sleep','activity'].includes(selected))lo=0;
 const scale=chartScale(lo,hi),frame=chartFrame(scale.ticks.map(t=>t.text)),axis=healthAxisLayout(bs,frame);if(axis.stagger)frame.B=frame.H-40;const {W,H,L,R,T,B,C}=frame;
 const x=i=>bs.length===1?C:L+i*(R-L)/(bs.length-1),y=v=>T+(scale.hi-v)/(scale.hi-scale.lo)*(B-T);
 let path='',prev=false,labels=[];points.forEach((p,i)=>{if(p){path+=(prev?' L':' M')+x(i)+' '+y(p.v);prev=true}});
 const dots=points.map((p,i)=>{if(!p)return '';const px=x(i),py=y(p.v),raw=fmt(p.v),w=Math.max(26,raw.length*6.2+6),lx=Math.max(L+w/2,Math.min(R-w/2,px)),ly=py-13,show=labels.every(o=>Math.abs(lx-o.x)>(w+o.w)/2||Math.abs(ly-o.y)>15);if(show)labels.push({x:lx,y:ly,w});
 const desc=bs[i].label+' · Gjennomsnitt '+raw+' '+unit+(p.demo?' (eksempel)':'');
 return '<g data-healthpoint="'+i+'" tabindex="0" role="button" aria-label="'+esc(desc)+'"><title>'+esc(desc)+'</title><circle cx="'+px+'" cy="'+py+'" r="12" fill="transparent"/><circle cx="'+px+'" cy="'+py+'" r="4.6" fill="'+(p.demo?'var(--vk-chart-demo)':'var(--vk-chart-line,#438c67)')+'" stroke="var(--vk-chart-line,#438c67)" stroke-width=".7"/>'+(show?'<text x="'+lx+'" y="'+ly+'" text-anchor="middle" font-size="11" fill="var(--vk-chart-text)" pointer-events="none">'+esc(raw)+'</text>':'')+'</g>';
 }).join('');
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="group" aria-label="Gjennomsnitt per '+esc(period.toLowerCase())+'">'+chartGrid(frame,scale,y)+'<path d="'+path+'" fill="none" stroke="var(--vk-chart-line,#438c67)" stroke-width="1.8"/>'+dots+axis.labels.map(l=>'<text x="'+l.x+'" y="'+l.y+'" text-anchor="middle" font-size="11" fill="var(--vk-chart-text)">'+esc(l.label)+'</text>').join('')+'</svg>';
}
function healthHistory(metric){
 const m=all().find(a=>a[0]===metric);if(!m)return;const bs=buckets(),rows=records(metric).filter(r=>r.date>=bs[0].s&&r.date<bs.at(-1).e);
 modal('Historikk · '+esc(m[1]),'<div class="health-list vk-lab-history-popup">'+(rows.length?rows.slice().reverse().map(r=>'<button type="button" class="health-row" data-healthhistoryedit="'+esc(r.id)+'"><span>'+esc(labDate(r.date))+(r.demo?' · Eksempel':'')+'</span><b>'+esc(fmt(r.value)+' '+m[2])+' ›</b></button>').join(''):'<small>Ingen registreringer.</small>')+'</div>');
 const dialog=document.getElementById('dialog');dialog.querySelectorAll('[data-healthhistoryedit]').forEach(b=>b.onclick=()=>{closeModal();if(metric==='bmi'){selected='weight';render();return}const row=data.records.find(a=>String(a.id)===b.dataset.healthhistoryedit);if(row)measure(row.metric,row)});
}
function healthPointInfo(index){
 const m=active().find(a=>a[0]===selected)||active()[0]||defs[0],bs=buckets(),b=bs[Number(index)];if(!b)return;
 const p=healthPoints(records(m[0]),[b])[0];if(!p)return;
 modal(esc(m[1]),'<p><b>'+esc(fmt(p.v)+' '+m[2])+'</b></p><p>Gjennomsnitt · '+esc(b.label)+'</p><p>'+p.rows.length+' '+(p.rows.length===1?'måling':'målinger')+'</p><div class="health-list">'+p.rows.map(r=>'<div class="health-row"><span>'+esc(labDate(r.date))+(r.demo?' · Eksempel':'')+'</span><b>'+esc(fmt(r.value)+' '+m[2])+'</b></div>').join('')+'</div>');
}
let labSelected=null,labFilter='all',labCategory=null,labListExpanded=false; data.labFavorites??=[];

// Visningsnavn er kun presentasjon. Original analyse og enhet forblir serienøkkel.
const labCategories=['Blod og immunforsvar','Vitaminer og mineraler','Hormoner og stoffskifte','Organfunksjon','Blodsukker og kolesterol','Øvrige prøver','Allergi'];
const labNames=[
[0,/^basofile(?: granulocytter)?$/i,'Basofile','Hvite blodceller som deltar i allergi og betennelse; prøven teller dem.'],
[0,/^eosinofile(?: granulocytter)?$/i,'Eosinofile','Hvite blodceller involvert i allergiske reaksjoner og parasittforsvar.'],
[0,/^nøytrofile(?: granulocytter)?$/i,'Nøytrofile','Hvite blodceller som bekjemper særlig bakterier.'],
[0,/^lymfocytter$/i,'Lymfocytter','Teller immunceller som blant annet gjenkjenner og bekjemper smitte.'],
[0,/^monocytter$/i,'Monocytter','Hvite blodceller som bidrar til å fjerne fremmedstoffer og skadde celler.'],
[0,/^leukocytter m\/diff\.?$/i,'Differensialtelling','Fordeling av de ulike typene hvite blodceller.'],
[0,/^iga$/i,'IgA','Måler en type antistoff som beskytter blant annet slimhinnene.'],
[0,/^anti-t(tg|ransglutaminase)/i,null,'Ser etter tegn på cøliaki ved å måle bestemte antistoffer i blodet.'],
[0,/anti-deam/i,'Glutenantistoff (IgG)','Brukes ved utredning av cøliaki og måler en reaksjon fra immunforsvaret mot gluten.'],
[0,/^kalprotektin$/i,'Kalprotektin','Måler tegn på betennelse i tarmen.'],
[1,/^kalium$/i,'Kalium','Mineral og elektrolytt viktig for nerve- og muskelfunksjon.'],
[1,/^natrium$/i,'Natrium','Elektrolytt som inngår i regulering av væskebalansen.'],
[1,/^kalsium$/i,'Kalsium','Måler kalsium, som er viktig for skjelett, muskler og nerver.'],
[1,/^kalsium, korrigert$/i,'Korrigert kalsium','Kalsiumverdi justert for albuminkonsentrasjonen.'],
[1,/^magnesium$/i,'Magnesium','Mineral viktig for blant annet nerve- og muskelfunksjon.'],
[1,/^sink$/i,'Sink','Måler sink, et sporstoff i blant annet enzym- og immunfunksjon.'],
[1,/^fosfat(?:, uorganisk)?$/i,'Fosfat','Måler fosfat, viktig for blant annet energiomsetning og skjelett.'],
[2,/^anti-tpo/i,'Anti-TPO','Undersøker om immunforsvaret reagerer mot skjoldbruskkjertelen.'],
[3,/^albumin$/i,'Albumin','Måler et protein som transporterer stoffer og bidrar til væskebalanse.'],
[3,/^bilirubin, total$/i,'Bilirubin (total)','Måler et stoff som dannes når gamle røde blodceller brytes ned.'],
[3,/^gamma gt$/i,'Gamma-GT','Enzym som særlig brukes ved vurdering av lever og galleveier.'],
[3,/^fosfatase, alkalisk$/i,'Alkalisk fosfatase','Måler et enzym som finnes blant annet i lever og skjelett.'],
[3,/^amylase pankreas$/i,'Pankreasamylase','Måler et enzym fra bukspyttkjertelen som bryter ned stivelse.'],
[3,/^ck$/i,'CK','Måler kreatinkinase, et enzym som finnes særlig i muskulatur.'],
[3,/^psa$/i,'PSA','Måler et protein fra prostata.'],
[3,/^urinsyre$/i,'Urinsyre','Måler urinsyre, et avfallsstoff som kroppen vanligvis skiller ut gjennom nyrene.'],
[4,/^glukose/i,null,'Måler blodsukker. Prøvens faste-status beholdes i navnet.'],
[4,/^trigly/i,null,'Måler triglyserider, en type fett i blodet.'],
[6,/^ige$/i,'Total IgE','Måler mengden av en type antistoff som blant annet er involvert i allergi.'],
[6,/^matvarepanel/i,'Matvarepanel','Undersøker om immunforsvaret har dannet allergiantistoffer mot bestemte matvarer.'],
[6,/^inhalasjonspanel/i,null,'Undersøker allergiantistoffer mot for eksempel pollen, dyr eller midd.'],
[6,/^nøttepanel/i,null,'Undersøker allergiantistoffer mot ulike nøtter.'],
[6,/^[a-z]{1,2}\d+\s+\S/i,null,'Måler allergiantistoffer mot det aktuelle stoffet.'],
[5,/\bPCR\b/i,null,'Undersøker om det aktuelle smittestoffet finnes i prøven.'],
[5,/^hla|^dq[28]|^dqb1/i,null,'Undersøker bestemte arvelige trekk i immunforsvaret.'],
[5,/^hepatitt|^anti-hb[cs]|^hbsag|^anti-hcv/i,null,'Undersøker markører knyttet til hepatittvirus; se originalt analysenavn.'],
[5,/^anti-h\.pylori/i,null,'Måler antistoffer mot Helicobacter pylori.'],
[5,/^hiv ag\/as/i,null,'Undersøker antigen og antistoffer knyttet til hiv.'],
[5,/^anti-syfilis/i,null,'Undersøker antistoffer knyttet til syfilis.'],
[5,/^cøliaki$/i,'Cøliaki','Samleprøve knyttet til utredning av cøliaki.'],
[0,/^(hb|hemoglobin)$/i,'Hemoglobin','Hemoglobin er proteinet som frakter oksygen i røde blodceller.'],
[0,/^leukocytter$/i,'Hvite blodceller','Måler antall hvite blodceller.'],
[0,/^trombocytter$/i,'Blodplater','Måler antall blodplater, som medvirker ved koagulasjon.'],
[0,/^mcv$/i,'MCV','Gjennomsnittlig størrelse på røde blodceller.'],
[0,/^mch$/i,'MCH','Gjennomsnittlig mengde hemoglobin i en rød blodcelle.'],
[0,/^crp$/i,'CRP','Måler tegn på betennelse i kroppen.'],
[0,/^mikrocrp$/i,'Mikro-CRP','En følsom prøve som måler også små mengder av betennelsesmarkøren CRP.'],
[1,/^ferritin$/i,'Ferritin','Ferritin gir informasjon om kroppens jernlagre.'],
[1,/^(vitamin b12|kobalamin)$/i,'Vitamin B12','Måler konsentrasjonen av vitamin B12.'],
[1,/^(aktivt[- ]?b12|holotranskobalamin)$/i,'Aktivt B12','Måler den delen av vitamin B12 som er tilgjengelig for kroppens celler.'],
[1,/^folat$/i,'Folat (B9)','Måler folat, også kjent som vitamin B9.'],
[1,/^(vitamin d|25[- ]oh[- ]vitamin d)$/i,'Vitamin D','Viser kroppens vitamin D-status.'],
[2,/^tsh$/i,'TSH','Måler hormonet som styrer skjoldbruskkjertelen og stoffskiftet.'],
[2,/^fritt t4$/i,'Fritt T4','Måler hvor mye tilgjengelig stoffskiftehormon T4 det er i blodet.'],
[2,/^fritt t3$/i,'Fritt T3','Måler hvor mye tilgjengelig stoffskiftehormon T3 det er i blodet.'],
[3,/^alat$/i,'ALAT','Måler et enzym som i hovedsak finnes i leverceller.'],
[3,/^asat$/i,'ASAT','Måler et enzym som finnes blant annet i lever og muskulatur.'],
[3,/^kreatinin$/i,'Kreatinin','Måler kreatinin, som brukes i vurdering av nyrefunksjon.'],
[3,/^egfr/i,null,'Anslår hvor godt nyrene filtrerer blodet.'],
[4,/^hba1c$/i,'Langtidsblodsukker (HbA1c)','Viser gjennomsnittlig blodsukker de siste to til tre månedene.'],
[4,/^hdl[- ]kolesterol$/i,'HDL-kolesterol','Måler kolesterol som fraktes tilbake mot leveren.'],
[4,/^ldl[- ]kolesterol$/i,'LDL-kolesterol','Måler kolesterol som fraktes ut til kroppens vev.'],
[4,/^kolesterol$/i,'Totalkolesterol','Måler total kolesterolkonsentrasjon.'],
];
const labRules=[
[6,/allerg|inhalasjonspanel|matvarepanel|nøttepanel|^ige\b|^specific ige|^spesifikk ige/i],
[0,/leukocyt|basofil|eosinofil|lymfocytt|monocytt|nøytrofil|erytrocytt|hematokrit|mchc|^ig[ae gmd]\b|antistoff|anti-ttg|anti-deam|cøliaki|hla|dqb1|crp|kalprotektin/i],
[1,/vitamin|folat|ferritin|jern|transferrin|sink|magnesium|kalium|kalsium|natrium|fosfat(?!ase)|selen|kobber/i],
[2,/tsh|anti-tpo|fritt t[34]|testosteron|østradiol|progesteron|kortisol|prolaktin|\b(lh|fsh|shbg|pth|acth)\b/i],
[3,/alat|asat|gamma gt|bilirubin|albumin|amylase|lipase|fosfatase|kreatinin|egfr|cystatin|urinsyre|urea|\bpsa\b|\bck\b/i],
[4,/glukose|hba1c|kolesterol|trigly|insulin|c-peptid/i]
];
function labMeta(raw){
 const orig=String(raw||'').trim(),name=orig.replace(/^-\s*/,'').replace(/^(?:f?S|B|P|U|F)-/i,'').trim();
 // Preserve sample type for ambiguous analyses (e.g. faecal haemoglobin).
 if(/^F-Hemoglobin$/i.test(orig))return {cat:5,name:'Hemoglobin i avføring',info:'Påviser hemoglobin i en avføringsprøve.'};
 const hit=labNames.find(e=>e[1].test(name));if(hit)return {cat:hit[0],name:hit[2]||name,info:hit[3]};
 const cat=labRules.find(e=>e[1].test(name))?.[0]??5;
 return {cat,name:orig,info:''};
}

function labUnit(raw){return String(raw||'').trim().replace(/(?:[x×]\s*)?10\^9\s*\/\s*[lL]$/,'mrd./L').replace(/(?:[x×]\s*)?10\^12\s*\/\s*[lL]$/,'bill./L');}
function labDate(raw){const m=String(raw||'').match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+'.'+m[2]+'.'+m[1].slice(2):String(raw||'');}
function labStatus(a){const kind=VCLabImport.classify(a);return {kind,label:{low:'Under referanseområdet',high:'Over referanseområdet',inside:'Innenfor referanseområdet',flag:'Merket av laboratoriet',unknown:''}[kind]}}
function labChartWidth(){return Math.max(260,Math.round((root.clientWidth||352)-32));}
let labChartRenderedWidth=0;
function labGraph(rows){
 labChartRenderedWidth=labChartWidth();
 const dated=rows.map(r=>({r,t:Date.parse(r.date+'T00:00:00Z')})).filter(p=>Number.isFinite(p.t)).sort((a,b)=>a.t-b.t);
 const pts=dated.map(p=>{const raw=String(p.r.value).trim(),lim=raw.match(/^(<=|>=|<|>|≤|≥)\s*([+-]?\d+(?:[.,]\d+)?)$/),v=VCLabImport.numeric(lim?lim[2]:raw);return {...p,v,lim:lim?lim[1]:null,b:VCLabImport.reference(p.r.reference)}}).filter(p=>p.v!==null&&Number.isFinite(p.v));
 if(!pts.length){
 if(!dated.length)return '';
 const {W,H,L,R,T,B,C}=chartFrame([]),first=dated[0].t,last=dated.at(-1).t,x=t=>last===first?C:L+(t-first)/(last-first)*(R-L);
 const dates=first===last?[dated[0]]:[dated[0],dated.at(-1)],used=[],mid=(T+B)/2;
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="group" aria-label="Prøvesvar over tid"><line x1="'+L+'" x2="'+R+'" y1="'+mid+'" y2="'+mid+'" stroke="var(--vk-chart-grid,#ddd)"/>'+dated.map(p=>{const px=x(p.t),raw=String(p.r.value),short=raw.length>19?raw.slice(0,18)+'…':raw,w=Math.max(24,short.length*6.2+6),lx=Math.max(L+w/2,Math.min(R-w/2,px)),show=used.every(o=>Math.abs(lx-o.x)>(w+o.w)/2);if(show)used.push({x:lx,w});return '<g data-labpoint="'+esc(p.r.id)+'" tabindex="0" role="button" aria-label="'+esc(p.r.date+' · '+raw)+'"><circle cx="'+px+'" cy="'+mid+'" r="12" fill="transparent"/><circle cx="'+px+'" cy="'+mid+'" r="4" fill="'+(labBad(p.r)?'#b43b3b':'var(--vk-chart-line,#438c67)')+'"/>'+(show?'<text x="'+lx+'" y="'+(mid-14)+'" text-anchor="middle" font-size="12" fill="var(--vk-chart-text)" pointer-events="none">'+esc(short)+'</text>':'')+'</g>'}).join('')+dates.map((p,i)=>'<text x="'+x(p.t)+'" y="'+(H-8)+'" text-anchor="'+(dates.length===1?'middle':i===0?'start':'end')+'" font-size="11" fill="var(--vk-chart-text)">'+esc(labDate(p.r.date))+'</text>').join('')+'</svg>';
 }
 const first=pts[0].t,last=pts.at(-1).t;
 const vals=pts.flatMap(p=>[p.v,p.b?.lo,p.b?.hi]).filter(Number.isFinite),scale=chartScale(Math.min(...vals),Math.max(...vals)),frame=chartFrame(scale.ticks.map(t=>t.text)),{W,H,L,R,T,B,C}=frame,{lo,hi}=scale;
 const x=t=>last===first?C:L+(t-first)/(last-first)*(R-L),y=v=>T+(hi-v)/(hi-lo)*(B-T);
 const bounds=pts.map((p,i)=>{if(!p.b)return '';const left=i?Math.max(L,(x(pts[i-1].t)+x(p.t))/2):L,right=i<pts.length-1?Math.min(R,(x(p.t)+x(pts[i+1].t))/2):R,top=y(p.b.hi??hi),bottom=y(p.b.lo??lo);return '<rect x="'+left+'" y="'+top+'" width="'+Math.max(0,right-left)+'" height="'+Math.max(0,bottom-top)+'" fill="#438c67" opacity=".12"/>'+[p.b.lo,p.b.hi].filter(Number.isFinite).map(v=>'<line x1="'+left+'" x2="'+right+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#438c67" stroke-dasharray="3 2"/>').join('')}).join('');
 const grid=chartGrid(frame,scale,y);
 const usedLabels=[];
 const markers=pts.map(p=>{
 const px=x(p.t),py=y(p.v),kind=labStatus(p.r).kind,c=['low','high','flag'].includes(kind)?'#b43b3b':kind==='inside'?'#438c67':'var(--vk-chart-line,#438c67)';
 const raw=String(p.r.value),w=Math.max(26,raw.length*6.2+6),lx=Math.max(L+w/2,Math.min(R-w/2,px)),ly=py-13;
 const label=usedLabels.every(o=>Math.abs(lx-o.x)>(w+o.w)/2||Math.abs(ly-o.y)>15);
 if(label)usedLabels.push({x:lx,y:ly,w});
 const desc=p.r.date+' · '+p.r.value+' '+labUnit(p.r.unit)+(p.r.reference?' · Ref. '+p.r.reference:'')+(labStatus(p.r).label?' · '+labStatus(p.r).label:'');
 const mark=p.lim?'<circle cx="'+px+'" cy="'+py+'" r="4.6" fill="var(--vk-surface,#fff)" stroke="'+c+'" stroke-width="1.5"/><path d="M '+(px-3)+' '+(py+(p.lim.startsWith('<')||p.lim==='≤'?5:-5))+' l 3 '+(p.lim.startsWith('<')||p.lim==='≤'?4:-4)+' l 3 '+(p.lim.startsWith('<')||p.lim==='≤'?-4:4)+'" fill="none" stroke="'+c+'" stroke-width="1.1"/>':'<circle cx="'+px+'" cy="'+py+'" r="4.6" fill="'+c+'" stroke="var(--vk-chart-line,#438c67)" stroke-width=".7"/>';
 return '<g data-labpoint="'+esc(p.r.id)+'" tabindex="0" role="button" aria-label="'+esc(desc)+'"><title>'+esc(desc)+'</title><circle cx="'+px+'" cy="'+py+'" r="12" fill="transparent"/>'+mark+(label?'<text x="'+lx+'" y="'+ly+'" text-anchor="middle" font-size="11" fill="var(--vk-chart-text)" pointer-events="none">'+esc(raw)+'</text>':'')+'</g>';
 }).join('');
 const dates=first===last?[pts[0]]:[pts[0],pts.at(-1)];
 const lines=pts.slice(1).map((p,i)=>{const prev=pts[i],uncertain=!!(prev.lim||p.lim);return '<path d="M '+x(prev.t)+' '+y(prev.v)+' L '+x(p.t)+' '+y(p.v)+'" fill="none" stroke="var(--vk-chart-line,#438c67)" stroke-width="1.8"'+(uncertain?' stroke-dasharray="5 4"':'')+'/>'}).join('');
 return '<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="group" aria-label="Prøvehistorikk med oppgitte referanseområder">'+bounds+grid+lines+markers+dates.map((p,i)=>'<text x="'+x(p.t)+'" y="'+(H-8)+'" text-anchor="'+(dates.length===1?'middle':i===0?'start':'end')+'" font-size="11" fill="var(--vk-chart-text)">'+esc(labDate(p.r.date))+'</text>').join('')+'</svg>';
}
function labGroups(){
 const groups=new Map(),ordered=(data.labs||[]).slice().sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 for(const a of ordered){let k=VCLabImport.seriesKey(a);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(a)}
 return groups;
}
const labBad=r=>['low','high','flag'].includes(labStatus(r).kind);
const labFav=k=>Array.isArray(data.labFavorites)&&data.labFavorites.includes(k);
function labKeys(groups,cat,filter=labFilter){
 return [...groups.keys()].filter(k=>{const r=groups.get(k).at(-1);return labMeta(r.name).cat===cat&&(filter==='all'||(filter==='bad'?labBad(r):labFav(k)))}).sort((a,b)=>labMeta(groups.get(a)[0].name).name.localeCompare(labMeta(groups.get(b)[0].name).name,'nb'));
}
function labMove(delta){
 const keys=labKeys(labGroups(),labCategory);if(keys.length<2)return;
 const i=keys.indexOf(labSelected);labSelected=keys[(Math.max(0,i)+delta+keys.length)%keys.length];labExpanded=false;render();
}
function labInfo(k){
 const r=labGroups().get(k)?.at(-1);if(!r)return;
 const m=labMeta(r.name),q=labStatus(r);
 modal(esc(m.name),'<p><b>Originalt analysenavn:</b> '+esc(r.name)+'</p><p>'+esc(m.info||'Se analysehåndboken for forklaring av denne analysen og prøvematerialet.')+'</p>'+(r.reference?'<p><b>Oppgitt referanse:</b> '+esc(r.reference)+' '+esc(r.unit)+'</p>':'')+(q.label?'<p><b>Siste svar:</b> '+esc(q.label)+'</p>':'')+'<p>En åpen sirkel med pil viser en målegrense, ikke en eksakt verdi. Stiplet linje betyr at minst ett av punktene er en målegrense. Heltrukket linje forbinder eksakte målinger. Alle svar finnes i historikken.</p><p>Les om indikasjon og tolkning av høye og lave verdier i <a href="https://www.furst.no/analyse-og-klinikk/alfabetisk-analyseliste/" target="_blank" rel="noopener noreferrer">Fürsts analysehåndbok</a>.</p>');
}
function labPointInfo(id){
 const r=(data.labs||[]).find(a=>String(a.id)===String(id));if(!r)return;
 const q=labStatus(r),m=labMeta(r.name);
 modal(esc(m.name),'<p><b>'+esc(r.value)+' '+esc(labUnit(r.unit))+'</b></p><p>Dato: '+esc(labDate(r.date))+'</p>'+(r.reference?'<p>Referanse: '+esc(r.reference)+' '+esc(labUnit(r.unit))+'</p>':'')+(q.label?'<p>'+esc(q.label)+'</p>':'')+'<p>'+esc(m.info||'')+'</p><p><small>Originalt analysenavn: '+esc(r.name)+'</small></p>');
}
function labHistory(k){
 const rows=labGroups().get(k)||[];if(!rows.length)return;
 modal('Historikk · '+esc(labMeta(rows.at(-1).name).name),'<div class="health-list vk-lab-history-popup">'+rows.slice().reverse().map(a=>{const q=labStatus(a);return '<button type="button" class="health-row vk-lab-record" data-historyedit="'+esc(a.id)+'"><span><b>'+esc(labDate(a.date))+'</b><small>'+esc(a.reference?'Ref. '+a.reference+' '+labUnit(a.unit):'')+'</small></span><span class="vk-lab-value '+(labBad(a)?'bad':q.kind==='inside'?'good':'neutral')+'"><b>'+esc(a.value)+' '+esc(labUnit(a.unit))+' ›</b>'+(q.label?'<small>'+esc(q.label)+'</small>':'')+'</span></button>'}).join('')+'</div>');
 const dialog=document.getElementById('dialog');dialog.querySelectorAll('[data-historyedit]').forEach(b=>b.onclick=()=>{const row=data.labs.find(x=>String(x.id)===b.dataset.historyedit);if(!row)return;closeModal();lab(row)});
}
function labColumns(){
 const width=root.clientWidth||0;
 return width>=600?Math.max(3,Math.min(8,Math.floor((width-30+6)/144))):3;
}
let labRenderColumns=3;
function labSection(){
 const groups=labGroups();
 if(labCategory===null)labCategory=labCategories.findIndex((_,c)=>labKeys(groups,c).length);
 if(labCategory<0)labCategory=0;
 const keys=labKeys(groups,labCategory),bad=labKeys(groups,labCategory,'all').filter(k=>labBad(groups.get(k).at(-1))).length;
 let detail='',tiles='';
 if(!keys.length){labSelected=null;detail='<p class="note vk-lab-empty">Ingen prøver i valgt kategori'+(labFilter==='all'?'.':' for dette filteret.')+'</p>'}
 if(keys.length){
 if(!keys.includes(labSelected)){labSelected=keys[0];labExpanded=false}
 const rows=groups.get(labSelected),r=rows.at(-1),m=labMeta(r.name),q=labStatus(r),fav=labFav(labSelected),graph=labGraph(rows);
 detail='<div class="vk-lab-detail" data-labswipe><div class="vk-lab-detail-head"><div class="vk-lab-heading"><h3>'+esc(m.name)+'</h3><small class="vk-lab-description">'+esc(m.info||'Se informasjonssymbolet for forklaring.')+'</small></div><div class="vk-lab-head-actions"><div><button type="button" class="health-help" data-labinfo="'+esc(labSelected)+'" aria-label="Forklaring av '+esc(m.name)+'">ⓘ</button><button type="button" data-labfav="'+esc(labSelected)+'" aria-label="'+(fav?'Fjern favoritt':'Legg til favoritt')+'" aria-pressed="'+fav+'">'+(fav?'★':'☆')+'</button></div><button type="button" class="vk-lab-history-toggle" data-labhistory="'+esc(labSelected)+'">Vis historikk</button></div></div>'+(graph||'<p class="note">Ingen graf tilgjengelig.</p>')+'<div class="vk-lab-nav"><button type="button" data-labmove="-1" aria-label="Forrige prøve" '+(keys.length<2?'disabled':'')+'>‹</button><small>'+(keys.indexOf(labSelected)+1)+' / '+keys.length+'</small><button type="button" data-labmove="1" aria-label="Neste prøve" '+(keys.length<2?'disabled':'')+'>›</button></div></div>';


 const tileMarkup=k=>{const r=groups.get(k).at(-1),q=labStatus(r),color=labBad(r)?'#b43b3b':q.kind==='inside'?'#438c67':'var(--vk-muted)';return '<button type="button" class="vk-intake-tile vk-lab-tile" data-labseries="'+esc(k)+'" aria-pressed="'+(k===labSelected)+'" style="--lab-color:'+color+'"><span class="vk-intake-name">'+esc(labMeta(r.name).name)+(labFav(k)?' ★':'')+'</span><strong>'+esc(r.value)+' '+esc(labUnit(r.unit))+'</strong><small>'+esc(r.reference?'Ref. '+r.reference:'Uten referanse')+'</small><small class="vk-lab-state">'+esc(q.label||'Uavklart')+'</small></button>'};
 const cols=labColumns();labRenderColumns=cols;const more=keys.length>cols,shown=labListExpanded?keys:keys.slice(0,cols);
 tiles='<div class="vk-lab-tiles-panel '+(labListExpanded?'expanded':'')+'" style="--vk-lab-cols:'+cols+'"><div class="vk-lab-list-head"><b>Prøver ('+keys.length+')</b>'+(more?'<button type="button" data-lablisttoggle aria-expanded="'+labListExpanded+'">'+(labListExpanded?'Vis mindre ⌃':'Vis alle ⌄')+'</button>':'')+'</div><div class="vk-intake-grid vk-lab-grid">'+shown.map(tileMarkup).join('')+'</div>'+(more&&!labListExpanded?'<div class="vk-lab-fade-preview" aria-hidden="true" inert><div class="vk-intake-grid vk-lab-grid">'+keys.slice(cols,cols*2).map(tileMarkup).join('')+'</div></div>':'')+'</div>';
 }
 const options=[0,1,2,3,4,6,5].map(cat=>{const name=labCategories[cat];return '<option value="'+cat+'" '+(cat===labCategory?'selected':'')+'>'+esc(name)+'</option>'}).join('');
 return '<section class="cal-card vk-lab-card"><div class="fin-head vk-lab-title-head"><h3>Blodprøver</h3><div class="vk-lab-actions vk-lab-actions-head"><button type="button" class="fin-primary" data-labimport>Importer prøvesvar</button><button type="button" class="fin-primary" data-lab>+ Registrer</button></div></div><div class="vk-lab-category-select"><select aria-label="Velg prøvekategori" data-labcategoryselect>'+options+'</select>'+(bad?'<strong class="vk-lab-count-bad">'+bad+' avvik</strong>':'')+'</div>'+detail+tiles+'</section>';
}
function labImport(){
 const guide='<details><summary>Hvordan eksportere fra Fürst Pasient?</summary><ol><li>Logg inn på <a href="https://www.furstpasient.no/" target="_blank" rel="noopener noreferrer">Fürst Pasient</a>.</li><li>Trykk på <b>Analyseoversikt</b> i menyen til venstre.</li><li>Trykk på <b>Tabelloversikt</b> øverst i høyre hjørne.</li><li>Velg perioden du ønsker å importere til VitaComp.</li><li>Trykk på <b>Last ned</b> og velg JSON eller CSV. Du trenger bare én av filene.</li><li>Gå tilbake til VitaComp, velg den nedlastede filen nedenfor, kontroller prøvesvarene og trykk <b>Importer</b>.</li></ol></details>';
 modal('Importer prøvesvar',guide+'<label class="cal-field">CSV eller JSON fra Fürst<input id="lab-import-file" type="file" accept=".csv,.json,text/csv,application/json"></label><p class="note">Filen behandles lokalt, uten AI. Lagrede resultater følger appens vanlige private synkronisering dersom den er aktiv.</p><div id="lab-import-preview" role="status"></div><button type="button" class="fin-primary" id="lab-import-save" disabled>Importer</button><button type="button" onclick="closeModal()">Avbryt</button>');
 const d=document.getElementById('dialog'),input=d.querySelector('#lab-import-file'),preview=d.querySelector('#lab-import-preview'),confirm=d.querySelector('#lab-import-save');let parsed=null,token=0;
 function getLatest(){let raw=localStorage.getItem(key);if(!raw)return data;let v=JSON.parse(raw);if(!v||typeof v!=='object'||!Array.isArray(v.labs))throw Error('Kunne ikke lese eksisterende prøvearkiv. Ingen data er endret.');return v}
 function show(summary){const {fresh,duplicates,conflicts}=summary;preview.innerHTML='<p><b>'+fresh.length+' nye prøvesvar</b> · '+duplicates+' allerede registrert</p>'+(conflicts?'<p class="note">'+conflicts+' svar med samme prøve-ID, men endret innhold, beholdes uendret.</p>':'')+(parsed.invalid.length?'<p class="note">'+parsed.invalid.length+' ugyldige rader hoppes over.</p>':'')+(fresh.length?'<details open><summary>Kontroller nye prøvesvar</summary><div class="vk-lab-preview">'+fresh.map(r=>'<div class="health-row"><span><b>'+esc(r.name)+'</b><small>'+esc(r.date)+(r.reference?' · Ref. '+esc(r.reference):'')+'</small></span><b>'+esc(r.value)+' '+esc(r.unit)+'</b></div>').join('')+'</div></details>':'');confirm.disabled=!fresh.length;confirm.textContent=fresh.length?'Importer '+fresh.length+' prøvesvar':'Ingen nye prøvesvar'}
 input.onchange=async()=>{const ticket=++token,file=input.files?.[0];parsed=null;confirm.disabled=true;confirm.textContent='Importer';preview.textContent='';if(!file)return;if(file.size>5*1024*1024){preview.textContent='Filen er for stor. Velg en eksport under 5 MB.';return}try{const result=VCLabImport.parse(await file.text());if(ticket!==token||!d.open||!input.isConnected)return;parsed=result;show(VCLabImport.compare(getLatest().labs||[],parsed.records))}catch(e){if(ticket===token&&input.isConnected){preview.textContent=e.message||'Filen kunne ikke leses.';parsed=null}}};
 confirm.onclick=()=>{if(!parsed)return;try{const latest=getLatest(),summary=VCLabImport.compare(latest.labs||[],parsed.records);if(!summary.fresh.length){show(summary);return}const next={...data,...latest,labs:[...(latest.labs||[]),...summary.fresh]};localStorage.setItem(key,JSON.stringify(next));Object.assign(sch,next.schedule||{});Object.assign(data,next,{schedule:sch});labSelected=null;labCategory=null;labListExpanded=false;labExpanded=false;closeModal();render();homeBadge();toast(summary.fresh.length+' prøvesvar importert.')}catch(e){preview.textContent='Lagring mislyktes. Ingen nye prøvesvar er bekreftet lagret.';confirm.disabled=false}}
}

let healthTilesExpanded=false,healthRenderColumns=4;
function healthTileColumns(){
 const width=root.clientWidth||0;return width>=600?Math.max(4,Math.floor((width+6)/101)):4;
}
function healthTileSection(){
 const items=active(),cols=healthTileColumns();healthRenderColumns=cols;
 const more=items.length>cols,shown=healthTilesExpanded?items:items.slice(0,cols);
 const tile=([k,n,u])=>{let rr=records(k).filter(x=>!x.demo&&x.date<=anchor),a=rr.at(-1),due=pending().some(x=>x[0]===k);return `<button class="health-tile ${selected===k?'chosen':''} ${due?'health-tile-due':''}" data-metric="${esc(k)}" aria-pressed="${selected===k}" ${due?'title="Tid for måling"':''}><span>${esc(n)}${k==='fat'&&sch.fatMode!=='manual'?' · anslag':''}</span><strong class="health-value ${status(k,rr)}">${a?fmt(a.value)+' <small>'+esc(u)+'</small>':'–'}</strong></button>`};
 return '<section class="health-tiles-section" style="--vk-health-cols:'+cols+'"><div class="fin-head vk-health-tiles-head"><h3>Målinger</h3><div class="vk-health-tiles-controls">'+(more?'<button type="button" class="vk-health-list-toggle" data-healthlisttoggle aria-expanded="'+healthTilesExpanded+'">'+(healthTilesExpanded?'Vis mindre ⌃':'Vis alle ⌄')+'</button>':'')+'<button type="button" data-hconfig aria-label="Velg målerubrikker" title="Velg målerubrikker">⚙</button></div></div><div class="health-tiles">'+shown.map(tile).join('')+'</div>'+(more&&!healthTilesExpanded?'<div class="vk-health-fade-preview" aria-hidden="true" inert><div class="health-tiles">'+items.slice(cols,cols*2).map(tile).join('')+'</div></div>':'')+'</section>';
}
function render(){let bs=buckets(),s=bs[0].s,e=bs.at(-1).e,m=active().find(x=>x[0]===selected)||active()[0]||defs[0],r=records(m[0]).filter(x=>x.date>=s&&x.date<e),last=records(m[0]).filter(x=>!x.demo&&x.date<=anchor).at(-1),p=profileData();root.innerHTML=`<div class="cal-title"><h1>Helse</h1><button class="fin-primary" data-batch>+ Målinger</button></div><div class="cal-nav cal-period-nav"><button data-shift="-1">‹</button><label title="${period==='Uke'?'8 uker':period==='Måned'?'6 måneder':'5 år'}"><input aria-label="Velg dato" id="health-date" type="date" value="${anchor}"></label><button data-shift="1">›</button></div><div class="cal-period">${['Uke','Måned','År'].map(a=>`<button data-period="${a}" class="${a===period?'active':''}">${a}</button>`).join('')}</div><section class="cal-card health-graph"><div class="vk-lab-detail-head vk-health-graph-head"><div class="vk-lab-heading"><h3>${esc(m[1])}</h3><strong class="health-value ${status(m[0],records(m[0]).filter(x=>x.date<=anchor))}">${last?fmt(last.value)+' '+esc(m[2]):'–'}</strong>${m[0]==='weight'&&p.targetWeight?`<small class="vk-lab-description">Vektmål: <b>${fmt(p.targetWeight)} kg</b></small>`:''}</div><div class="vk-lab-head-actions"><div><button type="button" class="health-help" data-help="${esc(m[0])}" aria-label="Forklaring av ${esc(m[1])}">ⓘ</button><button type="button" data-config="${esc(m[0])}" aria-label="Måleintervall">⚙</button></div><button type="button" class="vk-lab-history-toggle" data-healthhistory="${esc(m[0])}">Vis historikk</button></div></div>${graph(r,bs,m[2])}${r.some(a=>a.demo)?'<small>Åpne punkter: eksempeldata.</small>':''}</section>${healthTileSection()}${labSection()}<section class="cal-card"><div class="fin-head"><h3>Symptomdagbok</h3><button class="fin-primary" data-notetoggle aria-expanded="${noteExpanded}">${noteExpanded?'Vis mindre ⌃':'Vis alle ⌄'}</button></div><div class="health-list ${noteExpanded?'':'collapsed'}">${data.notes.filter(a=>a.date>=s&&a.date<e).map(a=>`<button class="health-row" data-noteedit="${esc(a.id)}"><span><b>${esc(a.name)}</b><small>${esc(a.date)}</small></span>›</button>`).join('')||'<small>Ingen notater i perioden.</small>'}</div><button class="fin-primary" data-note>+ Notat</button></section><button class="fin-primary" data-custom>+ Egen måling</button>`}function form(title,html,fn,del){let d=document.getElementById('dialog');d.innerHTML=`<div class="fin-head"><h3>${esc(title)}</h3><button type="button" id="hclose">×</button></div><form class="fin-form">${html}<button class="fin-primary">Lagre</button>${del?'<button type="button" id="hdelete">Slett</button>':''}</form>`;d.showModal();d.querySelector('#hclose').onclick=()=>d.close();d.querySelector('form').onsubmit=e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)));d.close();save()};if(del)d.querySelector('#hdelete').onclick=()=>{del();d.close();save()}}const field=(l,n,v='',t='text',extra='')=>`<label>${l}<input name="${n}" value="${esc(v)}" type="${t}" ${extra}></label>`;function measure(k,a){if(k==='bmi'){k='weight';selected=k}let m=all().find(x=>x[0]===k),o=a||{id:uid(),metric:k,date:anchor,value:''};form(m[1],field('Dato','date',o.date,'date','required')+(k==='stress'?'<small>Opplevd stress i dag: 1 = svært lite, 5 = moderat, 10 = svært mye. Egen vurdering, ikke en fysisk måling.</small>'+field('Stress (1–10)','value',o.value,'number','step="1" min="1" max="10" required'):field('Verdi '+m[2],'value',o.value,'number','step="any" min="0" required'))+field('Notat','note',o.note),f=>{data.records=data.records.filter(x=>x.id!==o.id).concat({...o,...f,demo:false,value:Number(f.value)});anchor=f.date;selected=k},a?()=>data.records=data.records.filter(x=>x.id!==o.id):null)}function lab(a){let o=a||{id:uid(),date:anchor};form('Blodprøve',field('Prøvenavn','name',o.name,'text','required')+field('Dato','date',o.date,'date','required')+field('Resultat','value',o.value,'text','required')+field('Enhet','unit',o.unit)+field('Referanseområde','reference',o.reference),f=>data.labs=data.labs.filter(x=>x.id!==o.id).concat({...o,...f}),a?()=>data.labs=data.labs.filter(x=>x.id!==o.id):null)}function note(a){let o=a||{id:uid(),date:anchor};form('Symptomdagbok',field('Dato','date',o.date,'date','required')+field('Symptom','name',o.name,'text','required')+`<label>Notat<textarea name="note">${esc(o.note)}</textarea></label>`,f=>data.notes=data.notes.filter(x=>x.id!==o.id).concat({...o,...f}),a?()=>data.notes=data.notes.filter(x=>x.id!==o.id):null)}root.addEventListener('change',e=>{if(e.target.id==='health-date'&&e.target.value){anchor=e.target.value;render()}else if('labcategoryselect'in e.target.dataset){labCategory=Number(e.target.value);labSelected=null;labExpanded=false;labListExpanded=false;render()}else if('labseries'in e.target.dataset){labSelected=e.target.value;labExpanded=false;render()}});root.addEventListener('click',e=>{let point=e.target.closest('[data-labpoint],[data-healthpoint]');if(point){if('healthpoint'in point.dataset)healthPointInfo(point.dataset.healthpoint);else labPointInfo(point.dataset.labpoint);return}let b=e.target.closest('button');if(!b)return;let d=b.dataset;if(d.help){let m=all().find(x=>x[0]===d.help);if(m){let desc={"weight": "Kroppsvekt i kilogram. Vekten inkluderer blant annet fett, muskler og væske. Utviklingen over tid er mer informativ enn enkeltdager.", "bmi": "BMI (kroppsmasseindeks) er vekten i kg delt på høyden i meter opphøyd i andre. Den beskriver vekt i forhold til høyde, men skiller ikke mellom fett og muskelmasse.", "restPulse": "Antall hjerteslag per minutt i hvile. Mål gjerne om morgenen før du står opp, under like forhold hver gang.", "hrv": "Hjertefrekvensvariabilitet: variasjonen i tidsintervallene mellom hjerteslag, målt i millisekunder. Sammenlign samme målemetode med din egen normalverdi.", "waist": "Omkretsen rundt midjen i centimeter. Mål mellom nederste ribbein og hoftekammen etter en normal utpust, uten å stramme målebåndet.", "fat": "Andelen av kroppsvekten som består av fett. Et beregnet anslag er ikke en direkte måling; en egen målt verdi kan registreres i stedet.", "muscle": "Muskelmasse i kilogram, eksempelvis estimert av en kroppsanalysevekt. Kan ikke beregnes pålitelig fra kroppsvekt alene.", "systolic": "Det øvre blodtrykket, målt i mmHg, er trykket i arteriene når hjertet trekker seg sammen.", "diastolic": "Det nedre blodtrykket, målt i mmHg, er trykket i arteriene mellom hjerteslagene.", "sleep": "Antall timer du har sovet. Registrer estimert faktisk søvntid, ikke bare tiden du har ligget i sengen.", "activity": "Antall minutter med fysisk aktivitet. Bruk samme definisjon av aktivitet fra gang til gang.", "energy": "Din egen vurdering av energinivå på en skala fra 1 til 10, der 1 er svært lavt og 10 er svært høyt.", "stress": "Din egen vurdering av opplevd stress fra 1 til 10, der 1 er svært lite stress og 10 er svært mye. Dette er ikke en direkte fysiologisk måling."};modal(esc(m[1]),'<p class="health-help-text">'+esc(desc[d.help]||('Egen måling registrert i '+(m[2]||'selvvalgt enhet')+'.'))+'</p>');}}else if('hconfig'in d)config();else if('batch'in d)batch(false);else if(d.period){period=d.period;render()}else if(d.shift){anchor=VKCalendar.shift(period,anchor,+d.shift);render()}else if(d.metric){selected=d.metric;expanded=false;render()}else if('toggle'in d){expanded=!expanded;render()}else if(d.add)measure(d.add);else if(d.edit){let a=data.records.find(x=>x.id===d.edit);if(a)measure(a.metric,a)}else if(d.config)form('Måleintervall',field('Dager mellom målinger (0 = av)','days',data.intervals[d.config]||0,'number','min="0" step="1" required'),f=>data.intervals[d.config]=Number(f.days));else if('custom'in d)form('Egen måling',field('Navn','name','','text','required')+field('Måleenhet','unit')+field('Måleintervall i dager','days',0,'number','min="0"'),f=>{let k=uid();data.custom.push([k,f.name,f.unit]);data.intervals[k]=Number(f.days);selected=k;expanded=true});else if('labfilter'in d){labFilter=d.labfilter;labExpanded=false;labListExpanded=false;const groups=labGroups();if(!labKeys(groups,labCategory).length){const next=labCategories.findIndex((_,c)=>labKeys(groups,c).length);if(next>=0)labCategory=next}render()}else if('healthlisttoggle'in d){healthTilesExpanded=!healthTilesExpanded;render()}else if('lablisttoggle'in d){labListExpanded=!labListExpanded;render()}else if('labmove'in d)labMove(+d.labmove);else if('labinfo'in d)labInfo(d.labinfo);else if('labhistory'in d)labHistory(d.labhistory);else if('healthhistory'in d)healthHistory(d.healthhistory);else if('labfav'in d){data.labFavorites=Array.isArray(data.labFavorites)?data.labFavorites:[];data.labFavorites=labFav(d.labfav)?data.labFavorites.filter(k=>k!==d.labfav):[...data.labFavorites,d.labfav];save()}else if('labseries'in d){labSelected=d.labseries;labExpanded=false;render()}else if('labimport'in d)labImport();else if('labtoggle'in d){labExpanded=!labExpanded;render()}else if('notetoggle'in d){noteExpanded=!noteExpanded;render()}else if('lab'in d){labExpanded=true;lab()}else if(d.labedit)lab(data.labs.find(x=>x.id===d.labedit));else if('note'in d){noteExpanded=true;note()}else if(d.noteedit)note(data.notes.find(x=>x.id===d.noteedit))});root.addEventListener('keydown',e=>{let point=e.target.closest('[data-labpoint],[data-healthpoint]');if(point&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if('healthpoint'in point.dataset)healthPointInfo(point.dataset.healthpoint);else labPointInfo(point.dataset.labpoint)}});let labTouch=null;
root.addEventListener('touchstart',e=>{const panel=e.target.closest('[data-labswipe]');if(!panel||e.target.closest('button,a')||e.touches.length!==1){labTouch=null;return}labTouch={x:e.touches[0].clientX,y:e.touches[0].clientY,cat:labCategory}},{passive:true});
root.addEventListener('touchcancel',()=>{labTouch=null},{passive:true});
root.addEventListener('touchend',e=>{if(!labTouch)return;const p=labTouch;labTouch=null;const t=e.changedTouches[0];if(!t||p.cat!==labCategory)return;const dx=t.clientX-p.x,dy=t.clientY-p.y;if(Math.abs(dx)>45&&Math.abs(dx)>1.5*Math.abs(dy))labMove(dx<0?1:-1)},{passive:true});
if(typeof ResizeObserver==='function'){new ResizeObserver(()=>{if(root.clientWidth>0&&((root.querySelector('.health-tiles-section')&&healthRenderColumns!==healthTileColumns())||(root.querySelector('.health-graph>svg')&&Math.abs(healthChartRenderedWidth-labChartWidth())>8)||(root.querySelector('.vk-lab-tiles-panel')&&(labRenderColumns!==labColumns()||Math.abs(labChartRenderedWidth-labChartWidth())>8))))render()}).observe(root)}
window.VKHealth={open:render,config,batch,homeOpen,dashboardOpen:(k,p,a)=>{selected=k;period=p;anchor=a;render()},dashboard:(k,p,a)=>{let m=active().find(x=>x[0]===k)||active()[0]||defs[0],rr=records(m[0]).filter(x=>!x.demo&&x.date<=a),v=rr.at(-1),count=p==='Uke'?8:p==='Måned'?6:5,[start]=VKCalendar.range(p,a),bs=Array.from({length:count},(_,i)=>{let d=VKCalendar.shift(p,start,i-count+1),[s,e]=VKCalendar.range(p,d);return {s,e,label:p==='Uke'?'U'+VKCalendar.isoWeek(s)[1]:p==='Måned'?new Date(s+'T12:00:00').toLocaleDateString('nb-NO',{month:'short'}):s.slice(0,4)}});return {metrics:active(),name:m[1],unit:m[2],last:v?.value??null,status:status(m[0],rr),due:pending().length,labels:bs.map(b=>b.label),values:bs.map(b=>{let r=rr.filter(x=>x.date>=b.s&&x.date<b.e);return r.length?r.reduce((n,x)=>n+x.value,0)/r.length:null})}}};render();homeBadge()})();
