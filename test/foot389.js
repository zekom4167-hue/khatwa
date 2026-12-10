const p=require('puppeteer-core');const http=require('http'),fs=require('fs'),path=require('path');
http.createServer((q,r)=>{let f=path.join('../docs',q.url.split('?')[0]);if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);r.end()}else{r.writeHead(200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.css')?'text/css':f.endsWith('.mp3')?'audio/mpeg':f.endsWith('.png')?'image/png':'text/html'});r.end(d)}})}).listen(8519);
(async()=>{const b=await p.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox'],headless:'new'});
const pg=await b.newPage();await pg.setViewport({width:390,height:844,deviceScaleFactor:2});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('http://localhost:8519/index.html');await new Promise(r=>setTimeout(r,900));
const info=await pg.evaluate(()=>{const a=document.querySelector('#foot .footstore');if(!a)return null;const r=a.getBoundingClientRect();const cs=getComputedStyle(a);
 return {text:a.textContent.trim(),href:a.getAttribute('href'),w:Math.round(r.width),h:Math.round(r.height),vis:r.width>0&&r.height>0,color:cs.color,font:cs.fontSize,overflowX:r.right>window.innerWidth||r.left<0}});
console.log('link',JSON.stringify(info));
// scroll footer into view and shoot the home screen bottom
await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await new Promise(r=>setTimeout(r,500));
console.log('rects',JSON.stringify(await pg.evaluate(()=>{const a=document.querySelector('#foot .footstore').getBoundingClientRect(),n=document.querySelector('nav#nav').getBoundingClientRect();return {linkTop:Math.round(a.top),linkBottom:Math.round(a.bottom),navTop:Math.round(n.top),clear:a.bottom<=n.top}})));
await pg.screenshot({path:'/tmp/f389-home.png'});
// also check on a content-heavy route
await pg.goto('http://localhost:8519/index.html#/about');await new Promise(r=>setTimeout(r,800));
await pg.evaluate(()=>window.scrollTo(0,document.body.scrollHeight));await new Promise(r=>setTimeout(r,500));
console.log('rects',JSON.stringify(await pg.evaluate(()=>{const a=document.querySelector('#foot .footstore').getBoundingClientRect(),n=document.querySelector('nav#nav').getBoundingClientRect();return {linkTop:Math.round(a.top),linkBottom:Math.round(a.bottom),navTop:Math.round(n.top),clear:a.bottom<=n.top}})));
await pg.screenshot({path:'/tmp/f389-about.png'});
console.log('about has link',await pg.evaluate(()=>!!document.querySelector('#foot .footstore')));
console.log('errors',errs.slice(0,3));
await b.close();process.exit(0)})();
