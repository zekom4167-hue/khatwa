const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8129);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8129/index.html#/progress');await new Promise(r=>setTimeout(r,3500));
for(let k=0;k<10;k++){await pg.evaluate(()=>{document.querySelector('#di').value='zzz';document.querySelector('#dk').click();document.querySelector('#dk').click()});await new Promise(r=>setTimeout(r,100))}
console.log(await pg.evaluate(()=>document.querySelector('#app').textContent.slice(0,60)),errs);process.exit()})();
