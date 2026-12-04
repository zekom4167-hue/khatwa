const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8144);
const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8144/index.html#/listen');await W(3800);console.log(await pg.evaluate(()=>document.querySelectorAll('.lvl').length));
for(const lv of ['A1','C2']){await pg.goto('http://localhost:8144/index.html#/listen/'+lv);await W(400);
 for(let i=0;i<10;i++){await pg.evaluate(()=>{var o=document.querySelector('.opt');if(o)o.click()});await W(80);await pg.evaluate(()=>{var n=document.querySelector('#nq');if(n)n.click()});await W(80)}
 console.log(lv,await pg.evaluate(()=>document.querySelector('#lq').textContent.slice(0,40)))}
await pg.goto('http://localhost:8144/index.html#/listen/A2');await W(400);await pg.screenshot({path:'/downloads/listen.png'});console.log(errs);process.exit()})();
