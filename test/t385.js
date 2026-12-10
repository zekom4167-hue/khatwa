const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8511);
const R=[];const ok=(n,v,extra)=>R.push([n,!!v,extra||'']);
(async()=>{
const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
// stand-in for the Android JS bridge so we can test the phone save path in a browser
await pg.evaluateOnNewDocument(()=>{window.__saved=[];window.AndroidSave={save:function(n,d,m){window.__saved.push({n:n,m:m,len:(d||'').length})}}});
await pg.goto('http://localhost:8511/index.html');await new Promise(r=>setTimeout(r,800));
await pg.evaluate(()=>{const a1=window.DATA.find(l=>l.id==='A1');const S=JSON.parse(localStorage.getItem('khatwa.v1')||'{}');
 S.name='محمد ماجد';S.done=S.done||{};a1.lessons.forEach(l=>S.done[l.id]=1);
 S.srs=S.srs||{};const d=Math.floor(Date.now()/864e5);let i=0;
 a1.lessons.forEach(l=>l.v.forEach(w=>{S.srs[w[0]]={box:i%6,due:d+(i%3)};i++}));
 localStorage.setItem('khatwa.v1',JSON.stringify(S))});
await pg.reload();await new Promise(r=>setTimeout(r,900));
// certificate: PNG via bridge
await pg.goto('http://localhost:8511/index.html#/cert/A1');await new Promise(r=>setTimeout(r,1000));
ok('cert page unlocked', /حفظ الشهادة صورة/.test(await pg.evaluate(()=>document.getElementById('app').innerText)));
await pg.click('#cpng');await new Promise(r=>setTimeout(r,1200));
let saved=await pg.evaluate(()=>window.__saved.slice());
ok('PNG went to bridge', saved.length===1 && /^Khatwa-Certificate-A1\.png$/.test(saved[0].n) && saved[0].m==='image/png', JSON.stringify(saved));
// pull full base64 for a real decode check
const png64=await pg.evaluate(()=>new Promise(res=>{const c=document.querySelector('#cpng');const orig=window.AndroidSave.save;window.AndroidSave.save=(n,d,m)=>{res({n:n,m:m,d:d});window.AndroidSave.save=orig};c.click();setTimeout(()=>res(null),2500)}));
ok('PNG base64 decodes to real PNG', png64 && Buffer.from(png64.d,'base64').slice(0,8).toString('hex')==='89504e470d0a1a0a', png64?('bytes='+Buffer.from(png64.d,'base64').length):'none');
// PDF via bridge
await pg.evaluate(()=>{window.__saved=[]});
const pdf64=await pg.evaluate(()=>new Promise(res=>{const orig=window.AndroidSave.save;window.AndroidSave.save=(n,d,m)=>{res({n:n,m:m,d:d});window.AndroidSave.save=orig};document.querySelector('#cpdf').click();setTimeout(()=>res(null),3000)}));
ok('PDF went to bridge as PDF', pdf64 && /\.pdf$/.test(pdf64.n) && pdf64.m==='application/pdf', pdf64?pdf64.n:'none');
ok('PDF base64 decodes to real PDF', pdf64 && Buffer.from(pdf64.d,'base64').slice(0,5).toString()==='%PDF-', pdf64?('bytes='+Buffer.from(pdf64.d,'base64').length):'none');
await pg.screenshot({path:'/tmp/t385-cert.png'});
// CSV export via bridge
await pg.goto('http://localhost:8511/index.html#/progress');await new Promise(r=>setTimeout(r,900));
await pg.evaluate(()=>{window.__saved=[]});
await pg.click('#csv');await new Promise(r=>setTimeout(r,1500));
const csv=await pg.evaluate(()=>window.__saved.slice());
ok('CSV went to bridge', csv.length===1 && /khatwa-words\.csv$/.test(csv[0].n), JSON.stringify(csv));
// flash message shows on web path (bridge removed)
await pg.evaluate(()=>{delete window.AndroidSave});
await pg.click('#csv');await new Promise(r=>setTimeout(r,800));
const fl=await pg.evaluate(()=>{const d=document.getElementById('khflash');return d?d.textContent:''});
ok('web fallback shows a save message', /اتحفظ الملف/.test(fl), fl);
// no leftover Android references break the browser path
ok('no page errors', errs.length===0, errs.slice(0,3).join(' | '));
// back navigation sanity (Android back maps to web history)
await pg.goto('http://localhost:8511/index.html#/levels');await new Promise(r=>setTimeout(r,700));
const hist=await pg.evaluate(()=>history.length);
ok('history grows for in-app navigation', hist>1, 'len='+hist);
console.log(R.map(r=>(r[1]?'PASS':'FAIL')+' — '+r[0]+(r[2]?' ['+r[2]+']':'')).join('\n'));
console.log('FAILS', R.filter(r=>!r[1]).length);
await b.close();process.exit(0)})();
