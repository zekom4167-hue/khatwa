p = '/home/sandbox/khatwa/docs/data/changelog.js'
s = open(p, encoding='utf-8').read()
line = '["3.73","نصين قراءة C1 جداد: «اقتصاد السمعة» و«ليه المدن بتكبر» — لغة أكاديمية بصوت و٤ أسئلة فهم لكل نص. نصوص القراءة بقت ٥٤، وC1 بقى ١٠ نصوص."],\n'
assert '"3.72"' in s
if '"3.73"' not in s:
    s = s.replace('["3.72"', line + '["3.72"', 1)
    open(p, 'w', encoding='utf-8').write(s)
print('ok')
