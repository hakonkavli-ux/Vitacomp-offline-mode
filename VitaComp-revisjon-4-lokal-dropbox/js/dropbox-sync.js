(()=>{
'use strict';

const path='/VitaComp-sync-beta.json';
const sessionKey='vitacomp-sync-oauth-v2';
const APP_KEY='hnvzday9zl9xw0f';
const REDIRECT='https://hakonkavli-ux.github.io/Vitacomp-offline-mode/VitaComp-revisjon-4-lokal-dropbox/';
const authKey='vitacomp-dropbox-auth-v2';
const pendingKey='vitacomp-dropbox-pending-v2';

const load=k=>{
  try{return JSON.parse(localStorage.getItem(k)||'null')}
  catch{return null}
};

const save=(k,v)=>v===null
  ?localStorage.removeItem(k)
  :localStorage.setItem(k,JSON.stringify(v));

let auth=load(authKey);
let access=null,renewal=null,callbackBusy=false,authEpoch=0;
let session=load(sessionKey);
let busy=false,epoch=0,lastCheck=0,status='Ikke tilkoblet';

if(session&&session.account!==auth?.account)session=null;

const b64=a=>btoa(String.fromCharCode(...a))
  .replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');

const random=()=>b64(crypto.getRandomValues(new Uint8Array(32)));

async function login(){
  if(!crypto.subtle||location.origin!==new URL(REDIRECT).origin)
    throw Error('Åpne VitaComp på den registrerte GitHub-adressen.');

  const verifier=random(),state=random();
  const challenge=b64(new Uint8Array(
    await crypto.subtle.digest('SHA-256',new TextEncoder().encode(verifier))
  ));

  save(pendingKey,{verifier,state,time:Date.now()});

  const q=new URLSearchParams({
    client_id:APP_KEY,
    response_type:'code',
    redirect_uri:REDIRECT,
    code_challenge:challenge,
    code_challenge_method:'S256',
    token_access_type:'offline',
    state,
    scope:'files.content.read files.content.write'
  });

  location.assign('https://www.dropbox.com/oauth2/authorize?'+q);
}

async function exchange(fields){
  const r=await fetch('https://api.dropboxapi.com/oauth2/token',{
    method:'POST',
    body:new URLSearchParams({client_id:APP_KEY,...fields})
  });

  const x=await r.json();

  if(!r.ok){
    const e=Error('Dropbox-innlogging: '+(x.error_description||x.error||r.status));
    e.reauth=x.error==='invalid_grant';
    throw e;
  }

  if(!x.access_token||!x.expires_in)
    throw Error('Dropbox returnerte ufullstendig tilgang.');

  return x;
}

function setAccess(x){
  access={
    token:x.access_token,
    expires:Date.now()+Number(x.expires_in)*1000
  };
  return access.token;
}

async function token(force=false){
  if(!auth?.refresh)throw Error('Koble til Dropbox først.');

  if(!force&&access&&access.expires>Date.now()+60000)
    return access.token;

  if(renewal)return renewal;

  const a=auth,id=authEpoch;

  renewal=(async()=>{
    const x=await exchange({
      grant_type:'refresh_token',
      refresh_token:a.refresh
    });

    if(id!==authEpoch)throw Error('Tilkoblingen ble endret.');

    return setAccess(x);
  })();

  try{return await renewal}
  finally{renewal=null}
}

async function callback(){
  const q=new URLSearchParams(location.search);

  if(!q.has('code')&&!q.has('error'))return;

  callbackBusy=true;
  const pending=load(pendingKey);

  history.replaceState(null,'',location.pathname+location.hash);

  try{
    if(!pending||q.get('state')!==pending.state||
       Date.now()-pending.time>15*60000)
      throw Error('Innloggingen kunne ikke verifiseres. Start på nytt på samme enhet.');

    save(pendingKey,null);

    if(q.has('error'))throw Error('Dropbox-innlogging ble avbrutt.');

    const x=await exchange({
      grant_type:'authorization_code',
      code:q.get('code'),
      code_verifier:pending.verifier,
      redirect_uri:REDIRECT
    });

    if(!x.refresh_token||!x.account_id)
      throw Error('Dropbox ga ikke varig tilgang.');

    authEpoch++;
    auth={refresh:x.refresh_token,account:x.account_id};

    save(authKey,auth);
    setAccess(x);

    if(session&&session.account!==auth.account)remember(null);

    open();

    if(session)
      message('Tilkoblet. Synkronisering fortsetter når du lukker dialogen.');
    else
      message('Innlogget. Velg Start synkronisering, eller importer originaldata først.');

  }catch(e){
    open();
    message(e.message);
  }finally{
    callbackBusy=false;
  }
}

function remember(s){
  session=s;
  save(sessionKey,s);
}

function message(t){
  status=t;
  const e=document.getElementById('vc-sync-status');
  if(e)e.textContent=t;
}

function disconnect(){
  epoch++;
  authEpoch++;
  remember(null);
  auth=null;
  access=null;
  save(authKey,null);
  save(pendingKey,null);
  message('Ikke tilkoblet. Lokale data beholdes.');
}

function stop(t){
  epoch++;
  remember(null);
  message(t);
  if(typeof toast==='function')toast(t);
}

const snap=()=>VCBackup.exportData();

const canonical=x=>JSON.stringify(
  Object.entries(x.storage).sort(([a],[b])=>a.localeCompare(b))
);

async function hash(x){
  const a=await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(canonical(x))
  );

  return Array.from(new Uint8Array(a),
    b=>b.toString(16).padStart(2,'0')).join('');
}

function strict(x){
  if(x?.format!=='vitacomp-beta1')
    throw Error('Dropbox-filen er ikke en VitaComp-betakopi.');

  const v=VCBackup.validate(x);

  for(const [k,val] of Object.entries(v.storage)){
    if(k!=='vc-beta1-vk-color-mode')JSON.parse(val);
  }

  return v;
}

async function request(op,arg,body){
  const send=t=>fetch(
    'https://content.dropboxapi.com/2/files/'+op,{
      method:'POST',
      headers:{
        Authorization:'Bearer '+t,
        'Dropbox-API-Arg':JSON.stringify(arg),
        ...(body?{'Content-Type':'application/octet-stream'}:{})
      },
      ...(body?{body}:{})
    }
  );

  let r=await send(await token());

  if(r.status===401)r=await send(await token(true));

  return r;
}

async function failure(r){
  let reason='';

  try{
    const x=await r.json();
    reason=x.error_summary||x.error?.['.tag']||'';
  }catch{}

  return Error('Dropbox svarte '+r.status+(reason?' – '+reason:''));
}

async function read(){
  const r=await request('download',{path});

  if(r.status===409){
    const e=await r.json();
    if(e.error_summary?.startsWith('path/not_found'))return null;
  }

  if(!r.ok)throw await failure(r);

  const meta=JSON.parse(r.headers.get('Dropbox-API-Result')||'{}');

  if(!meta.rev)throw Error('Dropbox-revisjon mangler.');

  return {rev:meta.rev,data:strict(await r.json())};
}

async function write(data,rev){
  const r=await request('upload',{
    path,
    mode:rev?{'.tag':'update',update:rev}:'add',
    autorename:false,
    mute:true,
    strict_conflict:true
  },JSON.stringify(data));

  if(r.status===409)
    throw Error('Dropbox-konflikt: ingen data overskrevet.');

  if(!r.ok)throw await failure(r);

  const m=await r.json();

  if(!m.rev)throw Error('Dropbox-revisjon mangler.');

  return m.rev;
}

async function connect(){
  if(busy)throw Error('En synkronisering pågår.');
  if(!auth)throw Error('Logg inn på Dropbox først.');

  if(session){
    message('Allerede tilkoblet.');
    return;
  }

  if(!crypto.subtle)
    throw Error('Synkronisering krever en sikker nettadresse.');

  busy=true;
  const id=++epoch;
  remember(null);

  try{
    const local=snap();
    const base=await hash(local);
    const remote=await read();

    if(id!==epoch)return;

    let rev;

    if(remote){
      const rh=await hash(remote.data);

      if(rh!==base){
        if(!confirm('Det finnes en separat VitaComp-betakopi i Dropbox. Hente den og erstatte lokale betadata? Eksporter lokale data først dersom du vil beholde dem.'))
          throw Error('Avbrutt. Ingen data endret.');

        if(canonical(snap())!==canonical(local)||id!==epoch)
          throw Error('Lokale data ble endret. Prøv igjen.');

        save('vitacomp-before-first-sync-v2',local);
        VCBackup.applyData(remote.data);

        remember({
          account:auth.account,
          rev:remote.rev,
          base:rh
        });

        location.reload();
        return;
      }

      rev=remote.rev;

    }else{

      if(!confirm('Opprette en ny, separat synkroniseringsfil fra denne enheten? Den gamle sikkerhetskopien berøres ikke.'))
        throw Error('Avbrutt.');

      if(id!==epoch)return;

      rev=await write(local,null);
    }

    if(id!==epoch)return;

    remember({account:auth.account,rev,base});

    lastCheck=Date.now();

    message('Tilkoblet. Automatisk synkronisering når appen er åpen.');

  }finally{
    busy=false;
  }
}

async function tick(force=false){

  if(!session||!auth||callbackBusy||busy||
     !navigator.onLine||
     document.visibilityState!=='visible'||
     document.getElementById('dialog')?.open)return;

  if(!force&&Date.now()-lastCheck<60000)return;

  busy=true;
  lastCheck=Date.now();

  const id=epoch,s=session;

  try{
    const local=snap();
    const lh=await hash(local);
    const remote=await read();

    if(id!==epoch)return;

    if(!remote){
      stop('Synkronisering stoppet: Dropbox-filen mangler.');
      return;
    }

    const rh=await hash(remote.data);

    if(id!==epoch)return;

    if(lh!==s.base&&rh!==s.base&&lh!==rh){
      stop('Synkroniseringskonflikt. Begge kopier er beholdt. Eksporter lokale data før ny tilkobling.');
      return;
    }

    if(lh===rh){
      remember({...s,rev:remote.rev,base:lh});
      message('Synkronisert.');
      return;
    }

    if(lh!==s.base){
      if(id!==epoch)return;

      const rev=await write(local,remote.rev);

      if(id!==epoch)return;

      remember({...s,rev,base:lh});
      message('Lagret i Dropbox.');
      return;
    }

    if(rh!==s.base){

      if(document.getElementById('dialog')?.open||
        canonical(snap())!==canonical(local))return;

      VCBackup.applyData(remote.data);

      remember({...s,rev:remote.rev,base:rh});

      location.reload();
    }

  }catch(e){

    if(id!==epoch)return;

    if(e.reauth||/401|403/i.test(e.message)){
      access=null;
      message(e.message+' Logg inn på nytt.');
    }else if(/konflikt/i.test(e.message)){
      stop(e.message+' Kontroller data før ny tilkobling.');
    }else{
      message('Synkronisering utsatt: '+e.message);
    }

  }finally{
    busy=false;
  }
}

async function importLegacy(){

  if(session||busy)
    throw Error('Importer originaldata før du starter synkronisering.');

  busy=true;

  try{
    const r=await request('download',{
      path:'/mitt-liv-sikkerhetskopi.json'
    });

    if(!r.ok)throw await failure(r);

    const data=VCBackup.validate(await r.json());

    if(!confirm('Importer den originale Dropbox-sikkerhetskopien? Nåværende lokale betadata erstattes. Originalfilen endres ikke.'))
      return;

    save('vitacomp-before-legacy-import-v2',snap());

    VCBackup.applyData(data);

    location.reload();

  }finally{
    busy=false;
  }
}

function open(){

  modal('Dropbox-synkronisering',`
    <div class="dash-settings">
      <p class="note">
        Bruk samme Dropbox-konto på begge enheter.
        Synkronisering skjer mens appen er åpen.
        Tilgangen fornyes automatisk og lagres bare
        på denne enheten, ikke i sikkerhetskopien.
        Originalfilen endres ikke.
      </p>

      <p id="vc-sync-status" role="status"></p>

      <button id="vc-sync-login">
        ${auth?'Logg inn på Dropbox på nytt':'Koble til Dropbox'}
      </button>

      <button id="vc-sync-connect"
        ${!auth||session?'disabled':''}>
        Start synkronisering
      </button>

      <button id="vc-sync-legacy"
        ${!auth||session?'disabled':''}>
        Importer original sikkerhetskopi fra Dropbox
      </button>

      <button id="vc-sync-disconnect">
        Koble fra Dropbox
      </button>

      <button onclick="VCBackup.open()">
        Tilbake til sikkerhetskopi
      </button>
    </div>
  `);

  message(session?'Tilkoblet – '+status:
    auth?'Innlogget – '+status:status);

  document.getElementById('vc-sync-login').onclick=
    ()=>login().catch(e=>message(e.message));

  document.getElementById('vc-sync-connect').onclick=
    ()=>connect().catch(e=>message(e.message));

  document.getElementById('vc-sync-legacy').onclick=
    ()=>importLegacy().catch(e=>message(e.message));

  document.getElementById('vc-sync-disconnect').onclick=
    ()=>{disconnect();open()};
}

window.VCSync={open,disconnect,connect,tick};

window.addEventListener('storage',e=>{
  if(session&&(!e.key||e.key.startsWith('vc-beta1-')))
    stop('En annen fane har endret data. Lukk ekstra faner og koble til Dropbox på nytt.');
});

setInterval(tick,15000);

window.addEventListener('online',()=>tick(true));

document.addEventListener('visibilitychange',()=>tick(true));

window.addEventListener('load',async()=>{
  await callback();
  await tick(true);
});

})();
