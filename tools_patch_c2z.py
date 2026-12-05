import re
p = '/home/sandbox/khatwa/docs/index.html'
s = open(p, encoding='utf-8').read()
if 'c2z.js' not in s:
    s = s.replace('<script src="data/c2y.js"></script>', '<script src="data/c2y.js"></script><script src="data/c2z.js"></script>', 1)
    open(p, 'w', encoding='utf-8').write(s)
p = '/home/sandbox/khatwa/docs/sw.js'
s = open(p, encoding='utf-8').read()
if 'c2z.js' not in s:
    s = s.replace('"data/c2y.js"', '"data/c2y.js","data/c2z.js"', 1)
    open(p, 'w', encoding='utf-8').write(s)
p = '/home/sandbox/khatwa/tools_texts.js'
s = open(p, encoding='utf-8').read()
if 'c2z' not in s:
    s = s.replace("require('./docs/data/c2y.js')", "require('./docs/data/c2y.js');require('./docs/data/c2z.js')", 1)
    open(p, 'w', encoding='utf-8').write(s)
print('patched all')
