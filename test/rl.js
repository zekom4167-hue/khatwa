const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8385);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8385/index.html#/role');await new Promise(r=>setTimeout(r,2200));
console.log('DIALOGUES:',await pg.evaluate(()=>document.querySelectorAll('a[href^="#/role/"]').length));
await pg.goto('http://localhost:8385/index.html#/role/a1-1');await new Promise(r=>setTimeout(r,900));
console.log('SPEAKERS:',await pg.evaluate(()=>document.querySelectorAll('.btn').length));
await pg.goto('http://localhost:8385/index.html#/role/a1-1/1');await new Promise(r=>setTimeout(r,900));
await pg.screenshot({path:'/downloads/role.png'});
let steps=0;
for(let k=0;k<24;k++){
 const st=await pg.evaluate(()=>({n:document.querySelectorAll('#rn').length,o:document.querySelectorAll('#ro button').length,end:document.querySelector('#app').innerText.indexOf('خلصت المحادثة')>=0}));
 if(st.end)break;
 if(st.n){await pg.click('#rn')}
 else if(st.o){await pg.evaluate(()=>document.querySelectorAll('#ro button')[0].click())}
 else break;
 steps++;await new Promise(r=>setTimeout(r,2600));
}
console.log('STEPS:',steps);
console.log('END:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(-120)));
await pg.screenshot({path:'/downloads/role2.png'});
console.log('ERRS:',errs);await b.close();process.exit()})();
