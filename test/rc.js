global.window={};var fs=require('fs'),vm=require('vm');
['reading','reading2','reading3','reading4'].forEach(f=>vm.runInThisContext(fs.readFileSync('/home/sandbox/khatwa/docs/data/'+f+'.js','utf8')));
var d={};window.READ.forEach(r=>r[5].forEach(q=>{d[q[2]]=(d[q[2]]||0)+1}));console.log(JSON.stringify(d));
var r=window.READ.filter(x=>x[0]==='r-c1-5')[0];console.log(r[5].map(q=>q[1][q[2]]).join(' || '));
