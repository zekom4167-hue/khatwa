const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8372);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8372/index.html#/fix');await new Promise(r=>setTimeout(r,2200));
console.log('OPTS:',await pg.evaluate(()=>document.querySelectorAll('#fo button').length));
console.log('WRONG:',await pg.evaluate(()=>document.querySelector('#fw').innerText));
await pg.screenshot({path:'/downloads/fix.png'});
for(let k=0;k<10;k++){
 const st=await pg.evaluate(()=>{const el=document.querySelector('#fw');if(!el)return null;const w=el.innerText.trim();const it=window.FIXES.find(x=>x.w===w);return it?it.o[0]:null});
 if(!st){console.log('stopped at',k);break}
 const clicked=await pg.evaluate((c)=>{const bs=[].slice.call(document.querySelectorAll('#fo button'));const b=bs.find(x=>x.textContent===c);if(b){b.click();return 'clicked'}return 'miss:'+bs.map(x=>x.textContent).join('/')},st);
 if(clicked!=='clicked')console.log('k',k,clicked,'want',st);
 await new Promise(r=>setTimeout(r,k===0?700:1800));
 if(k===0){console.log('EXPL:',await pg.evaluate(()=>{const e=document.querySelector('#fe');return e?e.innerText.replace(/\n/g,' | ').slice(0,90):'none'}));await pg.screenshot({path:'/downloads/fix2.png'})}
}
await new Promise(r=>setTimeout(r,600));
console.log('END:',await pg.evaluate(()=>document.querySelector('.big-score')?document.querySelector('.big-score').innerText:'none'));
console.log('ENDTXT:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,120)));
await pg.screenshot({path:'/downloads/fix3.png'});
console.log('ERRS:',errs);await b.close();process.exit()})();
