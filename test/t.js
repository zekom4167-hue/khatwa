const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2];
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8123);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:800,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const shot=async n=>pg.screenshot({path:'/tmp/s-'+n+'.png'});
await pg.goto('http://localhost:8123/index.html#/');await new Promise(r=>setTimeout(r,500));await shot('home');
for(const h of ['level/A1','lesson/a1-1/vocab','lesson/a1-1/grammar','lesson/a1-1/video','lesson/a1-1/practice','lesson/a1-1/quiz','progress','review']){await pg.goto('http://localhost:8123/index.html#/'+h);await new Promise(r=>setTimeout(r,300));await shot(h.replace(/\//g,'_'))}
// run a quiz
await pg.goto('http://localhost:8123/index.html#/lesson/a1-1/quiz');await pg.click('#go');
for(let i=0;i<8;i++){await new Promise(r=>setTimeout(r,150));
 const k=await pg.evaluate(()=>{if(document.querySelector('.opt')){document.querySelector('.opt').click();return 'mcq'}if(document.querySelector('#in')){document.querySelector('#in').value='x';document.querySelector('#chk').click();return 'type'}if(document.querySelector('#pool')){[...document.querySelectorAll('#pool .tok')].forEach(t=>t.click());document.querySelector('#chk').click();return 'order'}return 'none'});
 await new Promise(r=>setTimeout(r,100));await pg.evaluate(()=>{const n=document.querySelector('#nq');if(n)n.click()})}
await new Promise(r=>setTimeout(r,200));await shot('quizend');
const lessons=await pg.evaluate(()=>[...window.DATA].reduce((a,l)=>a+l.lessons.length,0));
console.log('lessons',lessons,'errors',JSON.stringify(errs));
await b.close();srv.close()})();
