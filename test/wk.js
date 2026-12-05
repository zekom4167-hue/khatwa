const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8382);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8382/index.html');await new Promise(r=>setTimeout(r,1800));
await pg.evaluate(()=>{const k='khatwa.v1';const S=JSON.parse(localStorage.getItem(k)||'{}');S.xp=340;S.streak=6;S.daily={};const d=new Date();for(let i=0;i<7;i++){const x=new Date(d.getTime()-i*86400000);const key=x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2);S.daily[key]=[0,45,60,20,80,35,50][i]}S.done=S.done||{};S.done['a1-1']={score:90,date:new Date().toISOString().slice(0,10)};localStorage.setItem(k,JSON.stringify(S))});
await pg.reload();await new Promise(r=>setTimeout(r,1500));
await pg.goto('http://localhost:8382/index.html#/week');await new Promise(r=>setTimeout(r,900));
console.log('BARS:',await pg.evaluate(()=>document.querySelectorAll('.card div[style*="height"]').length));
console.log('TXT:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,120)));
await pg.screenshot({path:'/downloads/week.png'});
await pg.evaluate(()=>{window.__url='';const o=HTMLCanvasElement.prototype.toDataURL;HTMLCanvasElement.prototype.toDataURL=function(){const r=o.apply(this,arguments);window.__url=r;return r}});
await pg.click('#wdl');await new Promise(r=>setTimeout(r,600));
const u=await pg.evaluate(()=>window.__url||'');if(u){fs.writeFileSync('/downloads/week_card.png',Buffer.from(u.split(',')[1],'base64'));console.log('SAVED',u.length)}
console.log('ERRS:',errs);await b.close();process.exit()})();
