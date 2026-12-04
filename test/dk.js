const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2];
const srv=http.createServer((q,r)=>{let f=path.join(root,q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8124);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:800,deviceScaleFactor:1});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8124/index.html#/');await new Promise(r=>setTimeout(r,3500));
await pg.evaluate(()=>document.querySelector('#thm').click());await new Promise(r=>setTimeout(r,300));
await pg.screenshot({path:'/downloads/dk1.png'});
for(const h of ['lesson/a1-1/vocab','lesson/a1-1/quiz']){await pg.goto('http://localhost:8124/index.html#/'+h);await new Promise(r=>setTimeout(r,500));await pg.screenshot({path:'/downloads/dk-'+h.split('/')[2]+'.png'})}
console.log(await pg.evaluate(()=>[document.documentElement.className,localStorage.khatwa_dk]),errs);process.exit()})();
