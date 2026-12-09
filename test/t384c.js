const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8504);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8504/index.html');await new Promise(r=>setTimeout(r,700));
// --- A) finish a review session and check accuracy logged
await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1')||'{}');S.srs=S.srs||{};
 const d=Math.floor(Date.now()/864e5);['hello','hi','please','sorry','yes'].forEach(w=>S.srs[w]={box:1,due:d});
 localStorage.setItem('khatwa.v1',JSON.stringify(S))});
await pg.reload();await new Promise(r=>setTimeout(r,900));
await pg.goto('http://localhost:8504/index.html#/review/5');await new Promise(r=>setTimeout(r,900));
for(let i=0;i<40;i++){
 const done=await pg.evaluate(()=>/big-score/.test(document.getElementById('app').innerHTML));
 if(done)break;
 await pg.evaluate(()=>{const o=document.querySelector('.opt');if(o){o.click();return}const inp=document.querySelector('#in');if(inp){inp.value='zzz';document.querySelector('#chk').click();return}if(document.querySelector('#pool')){document.querySelector('#chk').click()}});
 await new Promise(r=>setTimeout(r,180));
 await pg.evaluate(()=>{const n=document.getElementById('nq');if(n)n.click()});
 await new Promise(r=>setTimeout(r,180));
}
const acc=await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1'));const t=new Date();const k=t.getFullYear()+'-'+('0'+(t.getMonth()+1)).slice(-2)+'-'+('0'+t.getDate()).slice(-2);return S.acc&&S.acc[k]||null});
console.log('A accuracy',JSON.stringify(acc));
// --- B) lesson quiz: wrong words -> SRS today
await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1'));delete S.done['a2-1'];localStorage.setItem('khatwa.v1',JSON.stringify(S))});
await pg.reload();await new Promise(r=>setTimeout(r,900));
await pg.goto('http://localhost:8504/index.html#/lesson/a2-1/quiz');await new Promise(r=>setTimeout(r,800));
await pg.click('#go');await new Promise(r=>setTimeout(r,500));
for(let i=0;i<40;i++){
 const done=await pg.evaluate(()=>/big-score/.test(document.getElementById('app').innerHTML));
 if(done)break;
 await pg.evaluate(()=>{const o=[...document.querySelectorAll('.opt')];if(o.length){o[o.length-1].click();return}const inp=document.querySelector('#in');if(inp){inp.value='zzz';document.querySelector('#chk').click();return}if(document.querySelector('#pool')){document.querySelector('#chk').click()}});
 await new Promise(r=>setTimeout(r,180));
 await pg.evaluate(()=>{const n=document.getElementById('nq');if(n)n.click()});
 await new Promise(r=>setTimeout(r,180));
}
const res=await pg.evaluate(()=>{const S=JSON.parse(localStorage.getItem('khatwa.v1'));const t=new Date();const k=Math.floor(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/864e5);
 const a2=window.DATA.find(l=>l.id==='A2');const ws=a2.lessons.find(l=>l.id==='a2-1').v.map(w=>w[0]);
 return {today:ws.filter(w=>S.srs[w]&&S.srs[w].due===k).length,total:ws.length,txt:document.getElementById('app').innerText.replace(/\n+/g,' | ').slice(0,260)}});
console.log('B',JSON.stringify(res));
console.log('errs',JSON.stringify(errs.slice(0,3)));await b.close();process.exit()})();
