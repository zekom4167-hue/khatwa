files = [
    ('/home/sandbox/khatwa/docs/index.html', '<script src="data/adv2.js"></script>', '<script src="data/adv2.js"></script><script src="data/adv3.js"></script>'),
    ('/home/sandbox/khatwa/docs/sw.js', '"data/adv2.js"', '"data/adv2.js","data/adv3.js"'),
    ('/home/sandbox/khatwa/tools_texts.js', "require('./docs/data/adv2.js')", "require('./docs/data/adv2.js');require('./docs/data/adv3.js')"),
]
for p, old, new in files:
    s = open(p, encoding='utf-8').read()
    if 'adv3' in s:
        print('already', p); continue
    assert old in s, p
    open(p, 'w', encoding='utf-8').write(s.replace(old, new, 1))
    print('patched', p)
