const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8127);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();await pg.setViewport({width:390,height:800});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8127/index.html#/read');await new Promise(r=>setTimeout(r,3500));
console.log(await pg.evaluate(()=>document.querySelectorAll('.lvl').length));
await pg.goto('http://localhost:8127/index.html#/read/r-b1-1');await new Promise(r=>setTimeout(r,500));
await pg.evaluate(()=>{document.querySelectorAll('.rq').forEach(b=>{if(b.dataset.j==="1")b.click()})});await new Promise(r=>setTimeout(r,300));
console.log(await pg.evaluate(()=>document.querySelector('#rres').textContent),await pg.evaluate(()=>{var t=window.READ[4][4];return !!window.AUDIO[t]}),errs);
await pg.screenshot({path:'/downloads/read1.png',fullPage:true});process.exit()})();
