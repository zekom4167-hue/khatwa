const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
const srv=http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8125);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8125/index.html#/');await new Promise(r=>setTimeout(r,3500));
await pg.evaluate(()=>setGoal(100));await new Promise(r=>setTimeout(r,300));
console.log(await pg.evaluate(()=>[Object.values(localStorage).map(v=>{try{return JSON.parse(v).goal}catch(e){}}).filter(Boolean)[0],document.querySelector('.hero p').textContent,document.querySelectorAll('.gchip.on').length]),errs);process.exit()})();
