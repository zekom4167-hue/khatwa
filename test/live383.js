const p=require('puppeteer-core');const fs=require('fs');
const U='https://zekom4167-hue.github.io/khatwa/';
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto(U,{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1500));
const info=await pg.evaluate(()=>({v:window.APPV,hasOffline:typeof window.__none==='undefined'?document.documentElement.innerHTML.indexOf('ownbrand')>=0:0}));
console.log('APPV',info.v,'headerMM',info.hasOffline);
await pg.screenshot({path:'/tmp/live383-home.png'});
// seed a completed level so cert unlocks, then reload
await pg.evaluate(()=>{const a1=window.DATA.find(l=>l.id==='A1');const S=JSON.parse(localStorage.getItem('khatwa.v1')||'{}');S.name='محمد ماجد';S.done=S.done||{};a1.lessons.forEach(l=>S.done[l.id]=1);S.srs=S.srs||{};const ws=a1.lessons.flatMap(l=>l.v.map(w=>w[0]));const d=Math.floor(Date.now()/864e5);ws.forEach((w,i)=>{S.srs[w]={box:i%5,due:d+(i%4===0?-1:i%4===1?0:i%4===2?1:3)}});localStorage.setItem('khatwa.v1',JSON.stringify(S))});
await pg.reload({waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1200));
const out={};
for(const h of ['review','offline','cert','cert/A1','about']){
 await pg.goto(U+'#/'+h,{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1200));
 out[h]=await pg.evaluate(()=>document.getElementById('app').innerText.replace(/\n+/g,' | ').slice(0,180));
 await pg.screenshot({path:'/tmp/live383-'+h.replace('/','_')+'.png'});
}
console.log(JSON.stringify(out,null,1));
// certificate download from the live site
const cl=await pg.target().createCDPSession();fs.mkdirSync('/tmp/dllive',{recursive:true});await cl.send('Page.setDownloadBehavior',{behavior:'allow',downloadPath:'/tmp/dllive'});
await pg.goto(U+'#/cert/A1',{waitUntil:'networkidle2'});await new Promise(r=>setTimeout(r,1000));
await pg.click('#cpdf');await new Promise(r=>setTimeout(r,2500));
console.log('pdf',JSON.stringify(fs.existsSync('/tmp/dllive')?fs.readdirSync('/tmp/dllive').map(f=>[f,fs.statSync('/tmp/dllive/'+f).size]):[]));
console.log('errors',JSON.stringify(errs.slice(0,5)));await b.close();process.exit()})();
