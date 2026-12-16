/* Three-way merge against last common snapshot. IDs are stable record identities. */
(()=>{'use strict';
const MISSING=Symbol('missing'), own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k), get=(o,k)=>own(o,k)?o[k]:MISSING;
const obj=x=>x!==MISSING&&x!==null&&typeof x==='object'&&!Array.isArray(x);
function equal(a,b){if(a===b)return true;if(a===MISSING||b===MISSING||typeof a!==typeof b||a===null||b===null)return false;if(Array.isArray(a)&&Array.isArray(b))return a.length===b.length&&a.every((v,i)=>equal(v,b[i]));if(obj(a)&&obj(b)){const k=Object.keys(a);return k.length===Object.keys(b).length&&k.every(x=>own(b,x)&&equal(a[x],b[x]));}return false;}
const records=a=>Array.isArray(a)&&a.every(x=>obj(x)&&(typeof x.id==='string'||typeof x.id==='number'))&&new Set(a.map(x=>String(x.id))).size===a.length;
function merge(base,local,remote,choice){const conflicts=[];
 function walk(b,l,r,path){if(equal(l,r))return l;if(equal(l,b))return r;if(equal(r,b))return l;
 if(obj(l)&&obj(r)&&(obj(b)||b===MISSING)){const before=b===MISSING?{}:b,out=Object.create(null);for(const k of new Set([...Object.keys(before),...Object.keys(l),...Object.keys(r)])){const v=walk(get(before,k),get(l,k),get(r,k),[...path,k]);if(v!==MISSING)out[k]=v;}return out;}
 if(records(l)&&records(r)&&(records(b)||b===MISSING)){const map=a=>Object.fromEntries(a.map(x=>[String(x.id),x])),bm=map(b===MISSING?[]:b),lm=map(l),rm=map(r),out=[];for(const k of new Set([...r.map(x=>String(x.id)),...l.map(x=>String(x.id)),...Object.keys(bm)])){const v=walk(get(bm,k),get(lm,k),get(rm,k),[...path,k]);if(v!==MISSING)out.push(v);}return out;}
 // Enabled areas are a set, not an ordered list of records.
 if(path.length===1&&path[0]==='vc-beta1-vk-enabled-areas-v1'&&[b,l,r].every(a=>Array.isArray(a)&&a.every(x=>typeof x==='string'))){return [...new Set([...r,...l])].filter(k=>b.includes(k)?l.includes(k)&&r.includes(k):l.includes(k)||r.includes(k));}
 conflicts.push(path.join(' / '));return choice==='local'?l:r;
 }
 const out=Object.create(null);for(const k of new Set([...Object.keys(base.storage),...Object.keys(local.storage),...Object.keys(remote.storage)])){const raw=o=>get(o.storage,k),b=raw(base),l=raw(local),r=raw(remote);let v;if(l===r)v=l;else if(l===b)v=r;else if(r===b)v=l;else{try{const parse=x=>x===MISSING?x:JSON.parse(x),b0=parse(b),l0=parse(l),r0=parse(r);const result=walk(b0,l0,r0,[k]);v=result===MISSING?MISSING:JSON.stringify(result);}catch{v=walk(b,l,r,[k]);}}if(v!==MISSING)out[k]=v;}

 return {data:{format:'vitacomp-beta1',version:1,storage:out},conflicts};
}
window.VCMerge={merge,equal};
})();
