const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8399);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8399/index.html');await new Promise(r=>setTimeout(r,1500));
await pg.evaluate(()=>{const k='khatwa.v1';const S=JSON.parse(localStorage.getItem(k)||'{}');S.lang='en';S.xp=120;localStorage.setItem(k,JSON.stringify(S))});
await pg.reload();await new Promise(r=>setTimeout(r,1600));
const screens=['lesson/a1-1/practice','lesson/a1-1/quiz','lesson/a1-1/grammar','lesson/a1-1/video','lesson/a1-1/dialogue','exam/A1','standards','backup','mix','write','chal','role','fam','tr','num','speed','week','bed','colloc','fix','phrase','idioms','build','listen','shadow','dict','fav','alphabet','pairs','verbs','news','about'];
const all={};
for(const s of screens){
 await pg.goto('http://localhost:8399/index.html#/'+s);await new Promise(r=>setTimeout(r,900));
 all[s]=await pg.evaluate(()=>{const w=document.createTreeWalker(document.getElementById('app'),NodeFilter.SHOW_TEXT);const a=[];let n;while((n=w.nextNode())){const t=n.nodeValue.trim();if(/[\u0600-\u06FF]/.test(t))a.push(t)}return [...new Set(a)]});
 console.log('==',s,all[s].length,JSON.stringify(all[s].slice(0,10)));
}
fs.writeFileSync('/tmp/enleft3.json',JSON.stringify(all,null,1));
console.log('ERRS',errs.slice(0,3));await b.close();process.exit()})();
