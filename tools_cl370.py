p = '/home/sandbox/khatwa/docs/data/changelog.js'
s = open(p, encoding='utf-8').read()
line = '["3.70","نص قراءة C2 جديد: «طغيان المقاييس» — لغة أكاديمية عن المقاييس اللي بتتحول لهدف، بصوت و٤ أسئلة فهم. نصوص القراءة بقت ٥٢، وC2 بقى ١١ نص."],\n'
assert '"3.69"' in s
if '"3.70"' not in s:
    s = s.replace('["3.69"', line + '["3.69"', 1)
    open(p, 'w', encoding='utf-8').write(s)
print('ok')
