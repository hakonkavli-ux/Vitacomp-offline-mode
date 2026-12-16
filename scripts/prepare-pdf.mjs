import {mkdtempSync, mkdirSync, cpSync, rmSync, existsSync, renameSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const version='6.4.299',root='/tmp/vitacomp-public',dest=join(root,'assets','pdfjs-'+version),stage=dest+'.tmp';
let tmp;
try{
 tmp=mkdtempSync(join(tmpdir(),'vitacomp-pdf-'));
 execFileSync('npm',['pack','pdfjs-dist@'+version,'--ignore-scripts','--silent','--fetch-retries=0','--fetch-timeout=45000'],{cwd:tmp,timeout:60000,stdio:'inherit'});
 execFileSync('tar',['-xzf',join(tmp,'pdfjs-dist-'+version+'.tgz'),'-C',tmp],{timeout:30000});
 const src=join(tmp,'package');
 rmSync(stage,{recursive:true,force:true});mkdirSync(stage,{recursive:true});
 for(const p of ['pdf.mjs','pdf.worker.mjs'])cpSync(join(src,'legacy','build',p),join(stage,p));
 for(const p of ['cmaps','standard_fonts','wasm','iccs','LICENSE'])if(existsSync(join(src,p)))cpSync(join(src,p),join(stage,p),{recursive:true});
 rmSync(dest,{recursive:true,force:true});renameSync(stage,dest);
 console.log('VitaComp PDF.js '+version+' prepared.');
}catch(e){rmSync(stage,{recursive:true,force:true});console.warn('Optional PDF import assets unavailable; continuing deployment without PDF support.',e.message)}
finally{if(tmp)rmSync(tmp,{recursive:true,force:true})}
