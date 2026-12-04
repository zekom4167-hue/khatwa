const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2];
const srv=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8127);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8127/index.html#/');await new Promise(r=>setTimeout(r,1000));await pg.screenshot({path:'/downloads/khatwa-splash.png'});
await new Promise(r=>setTimeout(r,1500));await pg.goto('http://localhost:8127/index.html#/about');await new Promise(r=>setTimeout(r,400));await pg.screenshot({path:'/downloads/khatwa-about.png'});
await pg.goto('http://localhost:8127/index.html#/');await new Promise(r=>setTimeout(r,400));await pg.screenshot({path:'/downloads/khatwa-home.png'});
console.log(JSON.stringify(errs));await b.close();srv.close()})();
