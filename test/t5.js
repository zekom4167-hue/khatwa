const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2],hash=process.argv[3]||'place',n=+process.argv[4]||15;
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8124);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:800,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto("http://localhost:8124/index.html#/"+hash);if(process.argv[5])await pg.evaluate(s=>document.querySelector(s).click(),process.argv[5]);
for(let i=0;i<n;i++){await new Promise(r=>setTimeout(r,80));
 await pg.evaluate(()=>{if(document.querySelector('.opt:not([disabled])'))document.querySelector('.opt').click();else if(document.querySelector('#in')){document.querySelector('#in').value='x';document.querySelector('#chk').click()}else if(document.querySelector('#pool')){[...document.querySelectorAll('#pool .tok')].forEach(t=>t.click());document.querySelector('#chk').click()}});
 await new Promise(r=>setTimeout(r,60));await pg.evaluate(()=>{const n=document.querySelector('#nq');if(n)n.click()})}
await new Promise(r=>setTimeout(r,200));await pg.screenshot({path:'/tmp/t2.png'});
console.log(await pg.evaluate(()=>document.body.innerText.slice(0,300)),JSON.stringify(errs));await b.close();srv.close()})();
