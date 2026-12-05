const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join(process.argv[2],q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':'text/html'});r.end(d)}})}).listen(8391);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:900});
const routes=['','levels','progress','review','read','about','lesson/a1-1','exam/A1'];
for(const r of routes){
 await pg.goto('http://localhost:8391/index.html#/'+r);await new Promise(x=>setTimeout(x,1200));
 const t=await pg.evaluate(()=>{const out=[];const w=document.createTreeWalker(document.querySelector('#app'),NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const s=n.textContent.trim();if(s&&s.length<60)out.push(s)}const nav=[];document.querySelectorAll('#nav a').forEach(a=>nav.push(a.textContent.trim()));return {out:[...new Set(out)],nav:[...new Set(nav)]}});
 console.log('== /'+r+' NAV:'+JSON.stringify(t.nav));
 console.log(t.out.join(' | '));
}
await b.close();process.exit()})();
