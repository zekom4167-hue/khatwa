const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8387);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8387/index.html#/write');await new Promise(r=>setTimeout(r,2200));
const model=await pg.evaluate(()=>{const ar=document.querySelector('.card p[style*="font-weight:800"]').innerText.trim();const it=window.TRANS.find(x=>x.a===ar);return it?it.o[0]:null});
console.log('MODEL:',model);
await pg.type('#wi',model);await pg.click('#wk');await new Promise(r=>setTimeout(r,500));
console.log('EXACT:',await pg.evaluate(()=>document.querySelector('#wr').innerText.replace(/\n+/g,' | ').slice(0,80)));
await pg.screenshot({path:'/downloads/write.png'});
await pg.click('#wn');await new Promise(r=>setTimeout(r,400));
await pg.type('#wi','blah blah');await pg.click('#wk');await new Promise(r=>setTimeout(r,500));
console.log('BAD:',await pg.evaluate(()=>document.querySelector('#wr').innerText.replace(/\n+/g,' | ').slice(0,60)));
for(let k=0;k<7;k++){const n=await pg.evaluate(()=>document.querySelectorAll('#wn').length);if(!n)break;await pg.click('#wn');await new Promise(r=>setTimeout(r,400));const has=await pg.evaluate(()=>document.querySelectorAll('#wk').length);if(!has)break;await pg.evaluate(()=>{document.querySelector('#wi').value='test';document.querySelector('#wk').click()});await new Promise(r=>setTimeout(r,500))}
await new Promise(r=>setTimeout(r,600));
console.log('END:',await pg.evaluate(()=>document.querySelector('#app').innerText.replace(/\n+/g,' | ').slice(0,80)));
console.log('ERRS:',errs);await b.close();process.exit()})();
