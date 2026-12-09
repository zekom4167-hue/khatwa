const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8503);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});const errs=[];pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
await pg.goto('http://localhost:8503/index.html');await new Promise(r=>setTimeout(r,700));
await pg.evaluate(()=>{const S={srs:{},done:{},acc:{}};const d=Math.floor(Date.now()/864e5);['hello','hi','please','sorry','yes'].forEach(w=>S.srs[w]={box:1,due:d});localStorage.setItem('khatwa.v1',JSON.stringify(S))});
console.log('seeded',await pg.evaluate(()=>localStorage.getItem('khatwa.v1').slice(0,80)));
await pg.goto('http://localhost:8503/index.html#/review/5');await new Promise(r=>setTimeout(r,900));
console.log('page',await pg.evaluate(()=>document.getElementById('app').innerText.slice(0,120)));
for(let i=0;i<40;i++){
 const state=await pg.evaluate(()=>({done:/big-score/.test(document.getElementById('app').innerHTML),q:(document.querySelector('.q')||{}).textContent||'',kinds:{opt:document.querySelectorAll('.opt').length,inp:!!document.querySelector('#in'),pool:!!document.querySelector('#pool'),chk:!!document.querySelector('#chk'),nq:!!document.querySelector('#nq')}}));
 if(state.done){console.log('finished at',i);break}
 await pg.evaluate(()=>{const o=document.querySelector('.opt');if(o){o.click();return}const inp=document.querySelector('#in');if(inp){inp.value='zzz';document.querySelector('#chk').click();return}if(document.querySelector('#pool')){document.querySelector('#chk').click()}});
 await new Promise(r=>setTimeout(r,200));
 await pg.evaluate(()=>{const n=document.getElementById('nq');if(n)n.click()});
 await new Promise(r=>setTimeout(r,200));
}
console.log('storage',await pg.evaluate(()=>{const v=localStorage.getItem('khatwa.v1');return v?v.slice(0,200):'NULL'}));
console.log('errs',JSON.stringify(errs.slice(0,6)));await b.close();process.exit()})();
