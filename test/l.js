const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8142);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});const pg=await b.newPage();await pg.setViewport({width:390,height:800});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8142/index.html#/');await new Promise(r=>setTimeout(r,3500));
console.log(await pg.evaluate(()=>{var LS2=[].concat(...DATA.map(l=>l.lessons));return [LS2.length,DATA.map(l=>l.lessons.length).join(),LS2.filter(x=>x.v.some(w=>!window.AUDIO[w[0]])).length,LS2.filter(x=>x.g.ex.some(w=>!window.AUDIO[w[0]])).length,['a1-10','c2-7'].map(i=>(window.DLG[i]||[]).filter(l=>!window.AUDIO[l[1]]).length).join()]}));
for(const id of ['a1-10','a2-10','b1-10','b2-10','c1-10','c2-7'])for(const st of ['vocab','grammar','dialog','video','practice','quiz']){await pg.goto('http://localhost:8142/index.html#/lesson/'+id+'/'+st);await new Promise(r=>setTimeout(r,150))}
await pg.goto('http://localhost:8142/index.html#/lesson/c1-7/grammar');await new Promise(r=>setTimeout(r,300));await pg.screenshot({path:'/downloads/c17.png'});
console.log(errs);process.exit()})();
