const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8451);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8451/index.html');await new Promise(r=>setTimeout(r,900));
await pg.goto('http://localhost:8451/index.html#/about');await new Promise(r=>setTimeout(r,600));
await pg.screenshot({path:'/tmp/id380-about.png'});
await pg.evaluate(()=>window.scrollTo(0,0));await pg.goto('http://localhost:8451/index.html#/');await new Promise(r=>setTimeout(r,700));
await pg.screenshot({path:'/tmp/id380-home.png'});
// footer visible? measure
console.log(JSON.stringify(await pg.evaluate(()=>{const f=document.getElementById('foot');const r=f.getBoundingClientRect();const n=document.getElementById('nav').getBoundingClientRect();return {foot:{top:Math.round(r.top),bottom:Math.round(r.bottom),h:Math.round(r.height)},navTop:Math.round(n.top),txt:f.innerText.trim(),overflowX:document.documentElement.scrollWidth>document.documentElement.clientWidth}})));
// english mode + dark mode about
await pg.evaluate(()=>{const k='khatwa.v1';const S=JSON.parse(localStorage.getItem(k)||'{}');S.lang='en';localStorage.setItem(k,JSON.stringify(S));localStorage.setItem('khatwa_dk','1')});
await pg.reload();await new Promise(r=>setTimeout(r,900));
await pg.goto('http://localhost:8451/index.html#/about');await new Promise(r=>setTimeout(r,700));
await pg.screenshot({path:'/tmp/id380-about-en-dark.png'});
console.log('en-dark idline', await pg.evaluate(()=>document.querySelector('.about .idline').textContent));
await pg.goto('http://localhost:8451/index.html#/');await new Promise(r=>setTimeout(r,600));
await pg.screenshot({path:'/tmp/id380-home-en-dark.png'});
console.log('errors',JSON.stringify(errs));await b.close();process.exit()})();
