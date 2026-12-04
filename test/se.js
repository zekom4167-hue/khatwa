const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8169);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8169/index.html#/search');await new Promise(r=>setTimeout(r,2500));
for(const q of ['doctor','مدرسه','ماء','zzzz','']){await pg.evaluate(q=>{var i=document.querySelector('#qs');i.value=q;i.dispatchEvent(new Event('input'))},q);
console.log(JSON.stringify(q),(await pg.evaluate(()=>document.querySelector('#qr').innerText.slice(0,90))).replace(/\n/g,' | '))}
await pg.evaluate(()=>{var i=document.querySelector('#qs');i.value='doctor';i.dispatchEvent(new Event('input'))});await pg.screenshot({path:'/downloads/search.png'});
console.log('HOMECARD',await pg.evaluate(()=>{location.hash='#/';return 1}));await new Promise(r=>setTimeout(r,700));console.log(await pg.evaluate(()=>!!document.querySelector('a[href="#/search"]')));console.log('ERRS',errs);await b.close();process.exit()})();
