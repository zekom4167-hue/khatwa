const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8491);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8491/index.html');await new Promise(r=>setTimeout(r,500));
await pg.screenshot({path:'/tmp/v383-splash.png'});
await new Promise(r=>setTimeout(r,2000));
// seed: finish A1 + some srs entries
await pg.evaluate(()=>{
 const a1=window.DATA.find(l=>l.id==='A1');
 const S=JSON.parse(localStorage.getItem('khatwa.v1')||'{}');
 S.name='محمد ماجد';S.done=S.done||{};
 a1.lessons.forEach(l=>S.done[l.id]=1);
 S.srs=S.srs||{};const ws=a1.lessons.flatMap(l=>l.v.map(w=>w[0]));
 const d=Math.floor(Date.now()/864e5);
 ws.forEach((w,i)=>{S.srs[w]={box:i%5,due:d+(i%4===0?-1:i%4===1?0:i%4===2?1:3)}});
 S.xp=240;S.streak=4;
 localStorage.setItem('khatwa.v1',JSON.stringify(S));
});
await pg.reload();await new Promise(r=>setTimeout(r,1200));
for(const h of ['','review','offline','cert','cert/A1','about']){
 await pg.goto('http://localhost:8491/index.html#/'+h);await new Promise(r=>setTimeout(r,900));
 await pg.screenshot({path:'/tmp/v383-'+ (h||'home').replace('/','_') +'.png'});
}
// certificate preview + canvas generation test
await pg.goto('http://localhost:8491/index.html#/cert/A1');await new Promise(r=>setTimeout(r,800));
const info=await pg.evaluate(()=>{
 const out={};const c=document.getElementById('cnv');out.previewName=c&&c.textContent;
 return out});
// generate canvas + pdf without download by calling internals via click interception
const gen=await pg.evaluate(()=>{
 // build canvas through the page's own function by clicking and capturing blob sizes
 return new Promise(res=>{
  const a=document.createElement('a');let orig=HTMLAnchorElement.prototype.click;let got=[];
  HTMLAnchorElement.prototype.click=function(){got.push(this.download||'clicked')};
  document.getElementById('cpng').click();
  setTimeout(()=>{
   const canvasOk=!!document.querySelector('canvas');
   // PDF path
   document.getElementById('cpdf').click();
   setTimeout(()=>{HTMLAnchorElement.prototype.click=orig;res({got})},700);
  },700);
 });
});
console.log(JSON.stringify(info),JSON.stringify(gen));
console.log('errors',JSON.stringify(errs.slice(0,5)));await b.close();process.exit()})();
