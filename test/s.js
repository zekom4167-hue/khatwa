const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8134);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8134/index.html#/');await pg.evaluate(()=>{var d={};['a1-1','a1-2','a1-3','a1-4','a1-5','a1-6','a1-7','a1-8','a1-9','a2-1','a2-2','a2-3'].forEach(i=>d[i]={score:90});localStorage.setItem('khatwa.v1',JSON.stringify({xp:300,streak:2,last:'2026-12-04',done:d}))});
await pg.goto('http://localhost:8134/index.html#/standards');await pg.reload();await new Promise(r=>setTimeout(r,3800));
console.log(await pg.evaluate(()=>[document.querySelectorAll('.cd').length,document.querySelectorAll('.cd.ok').length,document.querySelector('h2').textContent]),errs);
await pg.screenshot({path:'/downloads/std.png',fullPage:false});process.exit()})();
