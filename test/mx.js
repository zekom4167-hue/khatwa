const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8388);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8388/index.html#/mix');await new Promise(r=>setTimeout(r,2200));
await pg.click('#ms');await new Promise(r=>setTimeout(r,700));
console.log('OPTS:',await pg.evaluate(()=>document.querySelectorAll('#mo button').length));
console.log('AREA:',await pg.evaluate(()=>document.querySelectorAll('.chip')[1].innerText));
await pg.screenshot({path:'/downloads/mix.png'});
for(let k=0;k<10;k++){const n=await pg.evaluate(()=>document.querySelectorAll('#mo button').length);if(!n)break;await pg.evaluate(()=>document.querySelectorAll('#mo button')[0].click());await new Promise(r=>setTimeout(r,1900))}
await new Promise(r=>setTimeout(r,800));
console.log('END:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,120)));
console.log('ERRS:',errs);await b.close();process.exit()})();
