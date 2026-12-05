const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8395);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8395/index.html');await new Promise(r=>setTimeout(r,1800));
console.log('READ_TOTAL:',await pg.evaluate(()=>window.READ.length));
console.log('BY_LV:',await pg.evaluate(()=>{const o={};window.READ.forEach(r=>o[r[1]]=(o[r[1]]||0)+1);return JSON.stringify(o)}));
await pg.goto('http://localhost:8395/index.html#/read');await new Promise(r=>setTimeout(r,1200));
console.log('CARDS:',await pg.evaluate(()=>document.querySelectorAll('a[href^="#/read/"]').length));
await pg.goto('http://localhost:8395/index.html#/read/r-c2-7');await new Promise(r=>setTimeout(r,1200));
console.log('QS:',await pg.evaluate(()=>document.querySelectorAll('.card[data-i]').length));
console.log('AUDIO_BTN:',await pg.evaluate(()=>!!document.querySelector('button[data-s]')));
// answer all with option 0 and check result
await pg.evaluate(()=>{document.querySelectorAll('button.opt[data-j="0"]').forEach(b=>b.click())});
await new Promise(r=>setTimeout(r,700));
console.log('RESULT:',await pg.evaluate(()=>{const e=document.getElementById('rres');return e?(e.style.display+' | '+e.innerText.replace(/\n+/g,' ')):'none'}));
await pg.screenshot({path:'/downloads/rd8.png'});
console.log('ERRS:',errs.slice(0,5));await b.close();process.exit()})();
