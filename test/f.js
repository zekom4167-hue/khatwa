const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8126);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8126/index.html#/lesson/a1-1/vocab');await new Promise(r=>setTimeout(r,3500));
await pg.evaluate(()=>{document.querySelectorAll('.fv')[0].click();document.querySelectorAll('.fv')[2].click()});
await pg.goto('http://localhost:8126/index.html#/fav');await new Promise(r=>setTimeout(r,500));
console.log(await pg.evaluate(()=>[document.querySelector('h2').textContent,document.querySelectorAll('.rm').length]));
await pg.evaluate(()=>document.querySelector('.rm').click());await new Promise(r=>setTimeout(r,300));
console.log(await pg.evaluate(()=>document.querySelectorAll('.rm').length),errs);process.exit()})();
