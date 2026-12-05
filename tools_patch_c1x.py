files = [
    ('/home/sandbox/khatwa/docs/index.html', '<script src="data/c2w.js"></script>', '<script src="data/c2w.js"></script><script src="data/c1x.js"></script>'),
    ('/home/sandbox/khatwa/docs/sw.js', '"data/c2w.js"', '"data/c2w.js","data/c1x.js"'),
    ('/home/sandbox/khatwa/tools_texts.js', "require('./docs/data/c2w.js')", "require('./docs/data/c2w.js');require('./docs/data/c1x.js')"),
]
for p, old, new in files:
    s = open(p, encoding='utf-8').read()
    if 'c1x' in s:
        print('already', p)
        continue
    assert old in s, p
    open(p, 'w', encoding='utf-8').write(s.replace(old, new, 1))
    print('patched', p)
