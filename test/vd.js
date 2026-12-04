const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8166);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8166/index.html#/');await new Promise(r=>setTimeout(r,2500));
for(const id of ['a1-11','a2-12','b1-12','b2-12','c1-11','c2-9','a1-12']){await pg.evaluate(h=>{location.hash=h},'#/lesson/'+id+'/video');await new Promise(r=>setTimeout(r,500));
console.log(id,await pg.evaluate(()=>document.querySelectorAll('#step .vid').length))}
await pg.screenshot({path:'/downloads/vid4.png'});console.log('ERRS',errs);await b.close();process.exit()})();
