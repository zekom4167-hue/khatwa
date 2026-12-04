const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2];
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.css')?'text/css':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8125);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required'],headless:'new'});
const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('requestfailed',r=>errs.push('fail '+r.url()));
await pg.goto('http://localhost:8125/index.html#/lesson/a1-1/vocab');await pg.click('.ib');
const r=await pg.evaluate(()=>new Promise(res=>{const t=Date.now();window.__speak("hello",{done:()=>res('done '+(Date.now()-t)+'ms')});setTimeout(()=>res('timeout'),5000)}));
const r2=await pg.evaluate(()=>new Promise(res=>{const t=Date.now();window.__speak("How are you?",{rate:.6,done:()=>res('slow done '+(Date.now()-t)+'ms')});setTimeout(()=>res('timeout'),8000)}));
console.log(r,r2,JSON.stringify(errs));await b.close();srv.close()})();
