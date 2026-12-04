const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8136);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const W=ms=>new Promise(r=>setTimeout(r,ms));
await pg.goto('http://localhost:8136/index.html#/levels');await W(3800);
console.log(await pg.evaluate(()=>document.querySelectorAll('.lvl').length));
await pg.screenshot({path:'/downloads/c2lv.png'});
for(const h of ['level/C2','exam/C2','place','progress','standards']){await pg.goto('http://localhost:8136/index.html#/'+h);await W(300);console.log(h,await pg.evaluate(()=>document.querySelector('#app').textContent.length))}
await pg.goto('http://localhost:8136/index.html#/place');await W(300);
for(let i=0;i<18;i++){await pg.evaluate(()=>{var o=document.querySelector('.opt');if(o)o.click();var n=document.querySelector('#nx,#next');if(n)n.click()});await W(200)}
console.log(await pg.evaluate(()=>document.querySelector('#app').textContent.slice(0,80)),errs);process.exit()})();
