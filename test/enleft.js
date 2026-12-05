const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8396);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8396/index.html');await new Promise(r=>setTimeout(r,1500));
await pg.evaluate(()=>{const k='khatwa.v1';const S=JSON.parse(localStorage.getItem(k)||'{}');S.lang='en';S.xp=120;localStorage.setItem(k,JSON.stringify(S))});await pg.reload();await new Promise(r=>setTimeout(r,1500));
const screens=['home','levels','lesson/a1-1','review','progress','exam/A1','adv','read','plan','cert','grammar','search','mistakes','vocab'];
for(const s of screens){
 await pg.goto('http://localhost:8396/index.html#/'+s);await new Promise(r=>setTimeout(r,1100));
 const out=await pg.evaluate(()=>{const w=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);const a=[];let n;while((n=w.nextNode())){const t=n.nodeValue.trim();if(/[\u0600-\u06FF]/.test(t))a.push(t)}return a});
 const uniq=[...new Set(out)];
 console.log('==',s,'arabic_nodes='+out.length,'uniq='+uniq.length);
 console.log(JSON.stringify(uniq.slice(0,40)));
}
console.log('ERRS',errs.slice(0,3));await b.close();process.exit()})();
