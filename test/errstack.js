const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8401);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});
pg.on('pageerror',e=>console.log('STACK:',(e.stack||e.message).split('\n').slice(0,4).join(' | ')));
await pg.goto('http://localhost:8401/index.html#/phrase');await new Promise(r=>setTimeout(r,2500));
console.log('BADGE:',await pg.evaluate(()=>{var e=document.getElementById('dueBadge');return e?'ok':'MISSING'}));
console.log('APP_HTML_LEN:',await pg.evaluate(()=>document.getElementById('app').innerHTML.length));
await b.close();process.exit()})();
