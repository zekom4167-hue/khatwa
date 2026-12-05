const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8384);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8384/index.html#/fam');await new Promise(r=>setTimeout(r,2200));
console.log('FAMS:',await pg.evaluate(()=>document.querySelectorAll('.card h3').length));
console.log('AUDIO:',await pg.evaluate(async()=>{const id=window.AUDIO&&window.AUDIO['decision'];return id?(await fetch('audio/n_'+id+'.mp3')).status:'noid'}));
await pg.screenshot({path:'/downloads/fam.png'});
await pg.goto('http://localhost:8384/index.html#/fam/quiz');await new Promise(r=>setTimeout(r,900));
console.log('OPTS:',await pg.evaluate(()=>document.querySelectorAll('#fo button').length));
for(let k=0;k<8;k++){const n=await pg.evaluate(()=>document.querySelectorAll('#fo button').length);if(!n)break;await pg.evaluate(()=>document.querySelectorAll('#fo button')[0].click());await new Promise(r=>setTimeout(r,2600))}
await new Promise(r=>setTimeout(r,1200));
console.log('FINAL:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,90)));
console.log('ERRS:',errs);await b.close();process.exit()})();
