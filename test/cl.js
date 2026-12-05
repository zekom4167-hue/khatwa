const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8386);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8386/index.html#/chal');await new Promise(r=>setTimeout(r,2200));
console.log('POOL:',await pg.evaluate(()=>document.querySelector('#app').innerText.match(/(\d+) جملة/)[1]));
await pg.click('#cs');await new Promise(r=>setTimeout(r,1400));
console.log('TIMER:',await pg.evaluate(()=>document.querySelector('#cl').innerText));
console.log('OPTS:',await pg.evaluate(()=>document.querySelectorAll('#co button').length));
await pg.screenshot({path:'/downloads/chal.png'});
for(let k=0;k<9;k++){const n=await pg.evaluate(()=>document.querySelectorAll('#co button').length);if(!n)break;await pg.evaluate(()=>document.querySelectorAll('#co button')[0].click());await new Promise(r=>setTimeout(r,1700))}
await new Promise(r=>setTimeout(r,14000));
console.log('AFTER_WAIT:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,110)));
console.log('ERRS:',errs);await b.close();process.exit()})();
