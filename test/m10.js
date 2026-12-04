const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':'text/html'});r.end(d)}})}).listen(8221);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('http://localhost:8221/index.html#/');await new Promise(r=>setTimeout(r,3000));
console.log('COUNTS:',await pg.evaluate(()=>window.DATA.map(l=>l.id+':'+l.lessons.length).join(' ')));
console.log("AUDIO:",await pg.evaluate(()=>{var m=0,t=0,ids=["a1-17","a2-17","b1-17","b2-17","c1-17","c2-15"];window.DATA.forEach(l=>l.lessons.filter(x=>ids.indexOf(x.id)>=0).forEach(x=>{(window.DLG[x.id]||[]).forEach(d=>{t++;if(!window.AUDIO[d[1]])m++})}));return "missing "+m+"/"+t}));
for(const id of ['a1-17','a2-17','b1-17','b2-17','c1-17','c2-15']){
 for(const st of ['vocab','grammar','dialogue','practice','quiz']){await pg.evaluate((h)=>{location.hash=h},'#/lesson/'+id+'/'+st);await new Promise(r=>setTimeout(r,250))}
}
await pg.evaluate(()=>{location.hash='#/lesson/c1-17/grammar'});await new Promise(r=>setTimeout(r,500));
await pg.screenshot({path:'/downloads/m10.png'});
console.log('H2:',await pg.evaluate(()=>document.querySelector('h2').innerText));
console.log('ERRS:',errs);await b.close();process.exit()})();
