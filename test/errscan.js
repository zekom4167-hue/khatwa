const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8400);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});
let cur='';pg.on('pageerror',e=>console.log('PAGEERR@'+cur,e.message));
await pg.goto('http://localhost:8400/index.html');await new Promise(r=>setTimeout(r,1400));
for(const lang of ['ar','en']){
 await pg.evaluate(l=>{const k='khatwa.v1';const S=JSON.parse(localStorage.getItem(k)||'{}');S.lang=l;localStorage.setItem(k,JSON.stringify(S))},lang);
 await pg.reload();await new Promise(r=>setTimeout(r,1400));
 const screens=['home','levels','lesson/a1-1','lesson/a1-1/practice','lesson/a1-1/quiz','lesson/a1-1/video','lesson/a1-1/dialogue','lesson/a1-1/grammar','review','progress','exam/A1','plan','cert','adv','read','read/r-c2-7','search','mistakes','grammar','standards','backup','mix','write','chal','role','fam','tr','num','speed','week','bed','colloc','fix','phrase','idioms','build','listen','shadow','dict','fav','alphabet','pairs','verbs','news','about','vocab'];
 for(const s of screens){cur=lang+':'+s;await pg.goto('http://localhost:8400/index.html#/'+s);await new Promise(r=>setTimeout(r,700));}
}
console.log('done');await b.close();process.exit()})();
