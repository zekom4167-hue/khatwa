const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8413);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.goto('http://localhost:8413/index.html');await new Promise(r=>setTimeout(r,1000));
await pg.evaluate(()=>{const k='khatwa.v1';const S=JSON.parse(localStorage.getItem(k)||'{}');S.lang='en';localStorage.setItem(k,JSON.stringify(S))});
await pg.reload();await new Promise(r=>setTimeout(r,1200));
await pg.goto('http://localhost:8413/index.html#/num');await new Promise(r=>setTimeout(r,900));
console.log(JSON.stringify(await pg.evaluate(()=>{const w=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);let n,a=[];while(n=w.nextNode()){const t=n.nodeValue;if(/audio items|اختبر/.test(t))a.push([t,[...t].filter(c=>c.charCodeAt(0)>127&&c.charCodeAt(0)<0x600).length, window.ENRULES.filter(r=>r[0].test(t.trim())).length])}return a})));
await b.close();process.exit()})();
