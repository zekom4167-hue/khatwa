const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8160);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8160/index.html#/shadow');await new Promise(r=>setTimeout(r,3000));
console.log('LIST:',await pg.evaluate(()=>document.querySelectorAll('a[href^="#/shadow/"]').length));
await pg.evaluate(()=>{location.hash='#/shadow/B2'});await new Promise(r=>setTimeout(r,1200));
await pg.screenshot({path:'/downloads/shadow.png'});
for(let i=0;i<10;i++){await pg.evaluate((i)=>{document.querySelector(i%2?'#shn':'#shy').click()},i);await new Promise(r=>setTimeout(r,250))}
console.log('END:',(await pg.evaluate(()=>document.body.innerText)).slice(60,260).replace(/\n/g,' | '));
console.log('SAVED:',await pg.evaluate(()=>JSON.parse(localStorage.getItem('khatwa.v1')).shd));
console.log('HOME:',await pg.evaluate(()=>{location.hash='#/';return 1}));await new Promise(r=>setTimeout(r,800));
console.log('HASCARD:',await pg.evaluate(()=>!!document.querySelector('a[href="#/shadow"]')));
console.log('ERRS:',errs);await b.close();process.exit()})();
