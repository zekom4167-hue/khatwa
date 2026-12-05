files = [
    ('/home/sandbox/khatwa/docs/index.html', '<script src="data/reading8.js"></script>', '<script src="data/reading8.js"></script><script src="data/reading9.js"></script>'),
    ('/home/sandbox/khatwa/docs/sw.js', '"data/reading8.js"', '"data/reading8.js","data/reading9.js"'),
]
for p, old, new in files:
    s = open(p, encoding='utf-8').read()
    if 'reading9' in s:
        print('already', p); continue
    assert old in s, p
    open(p, 'w', encoding='utf-8').write(s.replace(old, new, 1))
    print('patched', p)
