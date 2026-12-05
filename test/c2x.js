const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8394);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8394/index.html');await new Promise(r=>setTimeout(r,1800));
console.log('COUNTS:',await pg.evaluate(()=>window.DATA.map(l=>l.id+':'+l.lessons.length).join(' ')));
console.log('DLG_UNDEF:',await pg.evaluate(()=>Object.keys(window.DLG||{}).filter(k=>!window.DLG[k]).length));
await pg.goto('http://localhost:8394/index.html#/level/C2');await new Promise(r=>setTimeout(r,1200));
console.log('C2_LIST:',await pg.evaluate(()=>document.querySelectorAll('a[href^="#/lesson/c2-"]').length));
await pg.goto('http://localhost:8394/index.html#/lesson/c2-18');await new Promise(r=>setTimeout(r,1400));
console.log('TITLE:',await pg.evaluate(()=>document.querySelector('#app').innerText.split('\n').slice(0,3).join(' | ')));
console.log('VOCAB:',await pg.evaluate(()=>document.querySelectorAll('#app .w, #app .word, #app [data-w]').length));
console.log('TEXT_HAS:',await pg.evaluate(()=>['notwithstanding','thereby','whereby'].map(w=>document.querySelector('#app').innerText.toLowerCase().indexOf(w)>=0)));
await pg.screenshot({path:'/downloads/c2x.png'});
const au=await pg.evaluate(()=>{const a=document.querySelector('audio');return a?a.src:''});
console.log('AUDIO_SRC:',au);
if(au){const u=au.replace('http://localhost:8394','http://localhost:8394');const r=await fetch(u);console.log('AUDIO_STATUS:',r.status)}
console.log('ERRS:',errs.slice(0,5));await b.close();process.exit()})();
