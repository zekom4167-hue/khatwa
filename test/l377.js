const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8421);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:800,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8421/index.html');await new Promise(r=>setTimeout(r,800));
console.log(await pg.evaluate(()=>{const c=window.DATA.find(l=>l.id==='C2');const L=c.lessons.find(x=>x.id==='c2-27');const miss=[];L.v.forEach(w=>{if(!window.AUDIO[w[0]])miss.push(w[0])});L.g.ex.forEach(e=>{if(!window.AUDIO[e[0]])miss.push(e[0])});return JSON.stringify({total:window.DATA.reduce((a,l)=>a+l.lessons.length,0),c2:c.lessons.length,miss})}));
for(const h of ['lesson/c2-27/vocab','lesson/c2-27/grammar','lesson/c2-27/quiz']){await pg.goto('http://localhost:8421/index.html#/'+h);await new Promise(r=>setTimeout(r,400));await pg.screenshot({path:'/tmp/s377-'+h.split('/')[2]+'.png'})}
console.log('errors',JSON.stringify(errs));await b.close();process.exit()})();
