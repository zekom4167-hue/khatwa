const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8379);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8379/index.html#/num');await new Promise(r=>setTimeout(r,2200));
console.log('TYPES:',await pg.evaluate(()=>document.querySelectorAll('.card h3').length));
console.log('ROWS:',await pg.evaluate(()=>document.querySelectorAll('.vw').length));
console.log('AUDIO:',await pg.evaluate(async()=>{const xs=window.NUMS.slice(0,4);let out=[];for(const x of xs){const id=window.AUDIO&&window.AUDIO[x[1]];out.push(id?(await fetch('audio/n_'+id+'.mp3')).status:'noid')}return out.join(',')}));
await pg.screenshot({path:'/downloads/num.png'});
await pg.goto('http://localhost:8379/index.html#/num/quiz');await new Promise(r=>setTimeout(r,1000));
console.log('OPTS:',await pg.evaluate(()=>document.querySelectorAll('#no button').length));
await pg.screenshot({path:'/downloads/num_q.png'});
for(let k=0;k<10;k++){const n=await pg.evaluate(()=>document.querySelectorAll('#no button').length);if(!n)break;await pg.evaluate(()=>document.querySelectorAll('#no button')[0].click());await new Promise(r=>setTimeout(r,2100))}
await new Promise(r=>setTimeout(r,1200));
console.log('FINAL:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,90)));
console.log('ERRS:',errs);await b.close();process.exit()})();
