const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8139);
const W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8139/index.html#/lesson/a1-1/quiz');await W(3800);await pg.evaluate(()=>document.querySelector('#go').click());
for(let i=0;i<8;i++){await W(150);await pg.evaluate(()=>{var o=[...document.querySelectorAll('.opt')];if(o.length){o.filter(x=>!x.classList.contains('ok'))[0].click()}else if(document.querySelector('#in')){document.querySelector('#in').value='zz';document.querySelector('#chk').click()}else if(document.querySelector('#pool')){document.querySelector('#chk').click()}});await W(100);await pg.evaluate(()=>{var n=document.querySelector('#nq');if(n)n.click()})}
await pg.goto('http://localhost:8139/index.html#/mistakes');await W(500);
console.log(await pg.evaluate(()=>[document.querySelector('h2').textContent,document.querySelectorAll('#app .card').length]));
await pg.evaluate(()=>document.querySelector('#mp')&&document.querySelector('#mp').click());await W(300);
for(let i=0;i<10;i++){await pg.evaluate(()=>{var o=document.querySelector('.opt');if(o)o.click()});await W(100);await pg.evaluate(()=>{var n=document.querySelector('#nq');if(n)n.click()});await W(100)}
console.log(await pg.evaluate(()=>document.querySelector('#app').textContent.slice(0,100)),errs);await pg.screenshot({path:'/downloads/miss.png'});process.exit()})();
